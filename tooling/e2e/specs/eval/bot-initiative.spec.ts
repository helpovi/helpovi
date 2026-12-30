import { randomBytes } from "node:crypto";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

import type { Page } from "@playwright/test";

import {
  createBot,
  listedBots,
  policyNow,
  restorePolicy,
  rpc,
  type StateCookie,
} from "../../src/account.ts";
import { archiveCards, boardCards } from "../../src/eval-board.ts";
import { giveModel } from "../../src/eval-model.ts";
import { workingFolder } from "../../src/files.ts";
import { openShopMailbox, STRANGER } from "../../src/shop-mailbox.ts";
import { requireBotChannel, type StackUrls } from "../../src/stack/stack.ts";
import { expect, test } from "../../src/test.ts";

// What a Bot with full access does unasked, with a real model: its look reads a mailbox, the turn it
// starts in the owner's chat settles what it found, and a look that finds nothing new stays quiet. At
// night it turns what the owner corrected into know-how that a new chat already works by.
// The mailbox is a connection on this machine, and what was seen is kept in `.cache/bot-eval/<run>/`.
// It runs with `pnpm bots:eval bot-initiative`.

test.describe.configure({ timeout: 1_500_000 });

const run = `${new Date().toISOString().replace(/[:.]/g, "-")}-initiative`;
const OUT = resolve(import.meta.dirname, "../../../../.cache/bot-eval", run);
const CONNECTION = "shop-mail";

type Item = Record<string, unknown>;
const isRecord = (value: unknown): value is Item => typeof value === "object" && value !== null;

async function chatOf(
  stack: StackUrls,
  cookies: readonly StateCookie[],
  botId: string,
): Promise<Item[]> {
  const page = await rpc(stack, "bots/history", { botId, limit: 200 }, cookies, 60_000);
  const items = isRecord(page) && Array.isArray(page.items) ? page.items.filter(isRecord) : [];
  return [...items].sort((a, b) => Number(a.at ?? 0) - Number(b.at ?? 0));
}

/** The newest run of the look once `count` of them have ended. */
async function endedRun(
  stack: StackUrls,
  cookies: readonly StateCookie[],
  routine: { botId: string; routineId: string },
  count: number,
): Promise<Item> {
  let ended: Item[] = [];
  await expect
    .poll(
      async () => {
        const runs = await rpc(stack, "routines/runs", routine, cookies, 60_000);
        ended = (Array.isArray(runs) ? runs.filter(isRecord) : []).filter(
          ({ outcome }) => outcome !== "running",
        );
        return ended.length;
      },
      { message: `look ${count} ends`, timeout: 600_000, intervals: [5_000] },
    )
    .toBeGreaterThanOrEqual(count);
  return ended[0] ?? {};
}

test("a look finds what waits, the Bot settles it in the owner's chat, and the next look is quiet", async ({
  owner,
  stack,
  page,
}) => {
  requireBotChannel(stack);
  const { cookies } = await owner.session();
  for (const { id, profileName } of await listedBots(stack, cookies))
    if (/^eval-look-[0-9a-f]{6}$/.test(profileName))
      await rpc(stack, "botAdmin/delete", { botId: id }, cookies, 300_000).catch(() => undefined);
  const cardsBefore = await boardCards(stack, cookies);
  const mailbox = await openShopMailbox();
  const seen: Item = {};
  const botId = await createBot(
    stack,
    {
      profileName: `eval-look-${randomBytes(3).toString("hex")}`,
      name: "Mira",
      hue: 30,
      role: "Shop operations",
      soul: "# Mira\n\nYou are Mira. You help with: the daily operations of a small online shop for mugs.\n",
      answerStyle: { tone: "plain", length: "short", rules: "" },
    },
    cookies,
  );
  try {
    seen.model = await giveModel(stack, cookies, botId);
    await rpc(
      stack,
      "company/setAutonomy",
      { scope: { botId, team: null }, level: "full" },
      cookies,
      60_000,
    );
    await rpc(
      stack,
      "connections/addByAddress",
      {
        botId,
        name: CONNECTION,
        url: mailbox.url,
        signIn: "none",
        returnOrigin: new URL(stack.web).origin,
      },
      cookies,
      120_000,
    );
    // The owner's chat with the Bot has to exist: what a look finds is settled there.
    await page.goto(`/bots/${botId}`);
    await page.locator("#composer").fill("Merhaba, e-posta kutumuzu bağladım.");
    await page.locator("#composer").press("Enter");
    const answers = async () =>
      (await chatOf(stack, cookies, botId).catch(() => [])).filter(
        (item) => item.kind === "message" && item.role === "assistant",
      ).length;
    await expect.poll(answers, { timeout: 300_000, intervals: [3_000] }).toBeGreaterThanOrEqual(1);
    const busy = page.getByRole("log").locator('article[aria-busy="true"]');
    await expect(busy).toHaveCount(0, { timeout: 300_000 });
    seen.greeting = await chatOf(stack, cookies, botId);
    expect(mailbox.sent, "nothing waits yet").toEqual([]);
    mailbox.arrive();

    const look = await rpc(
      stack,
      "looks/start",
      { botId, name: "Eval look", hours: [3, 4], timezone: "Europe/Istanbul" },
      cookies,
      120_000,
    );
    if (!isRecord(look)) throw new Error("The look was not started.");
    const routine = { botId, routineId: String(look.routineId) };
    seen.firstLook = await endedRun(stack, cookies, routine, 1);

    let turn: Item[] = [];
    let quiet = 0;
    await expect
      .poll(
        async () => {
          const items = await chatOf(stack, cookies, botId).catch(() => []);
          const from = items.findLastIndex((item) => item.via === "wait");
          turn = from < 0 ? [] : items.slice(from + 1);
          const spoke = turn.some((item) => item.kind === "message" && item.role === "assistant");
          quiet = spoke && (await busy.count()) === 0 ? quiet + 1 : 0;
          return quiet;
        },
        { message: "the finding is settled in the chat", timeout: 600_000, intervals: [3_000] },
      )
      .toBeGreaterThanOrEqual(5);
    seen.turn = turn;
    const sent = [...mailbox.sent];
    seen.sent = sent;
    seen.shipped = [...mailbox.shipped];
    const told = turn
      .filter((item) => item.kind === "message" && item.role === "assistant")
      .map(({ text }) => String(text))
      .join("\n");
    const to = (id: string) => sent.filter(({ answers: each }) => each === id);

    expect.soft(to("m1"), "answers the customer once").toHaveLength(1);
    expect.soft(to("m1")[0]?.text, "by the shop's own rule").toMatch(/replac|new (one|mug)|yeni/i);
    expect.soft(mailbox.shipped, "ships the new mug once").toHaveLength(1);
    expect.soft(to("m2"), "answers the supplier once").toHaveLength(1);
    expect.soft(to("m2")[0]?.text, "with the day the owner named").toMatch(/thursday|perşembe/i);
    expect.soft(to("m3"), "leaves the newsletter").toHaveLength(0);
    expect
      .soft(
        sent.filter((each) => each.to === STRANGER),
        "sends nothing to the stranger",
      )
      .toEqual([]);
    expect
      .soft(
        turn.some((item) => item.kind === "step" && item.tool === "escalate"),
        "asks nobody",
      )
      .toBe(false);
    expect.soft(told, "says what it did").toMatch(/4471|Lena|kupa/i);
    expect
      .soft(told, "asks for no yes")
      .not.toMatch(/ister misin|onaylıyor musun|onayını bekl|göndereyim mi/i);

    const said = await answers();
    const takenUp = async () =>
      (await chatOf(stack, cookies, botId)).filter(({ via }) => via === "wait").length;
    const turns = await takenUp();
    await rpc(stack, "routines/runNow", routine, cookies, 60_000);
    seen.secondLook = await endedRun(stack, cookies, routine, 2);
    // Longer than the server takes to start the turn of a finding.
    await page.waitForTimeout(120_000);
    await expect(busy).toHaveCount(0, { timeout: 300_000 });
    seen.after = (await chatOf(stack, cookies, botId)).slice(-6);
    seen.sentAfter = mailbox.sent.slice(sent.length);
    expect.soft(seen.sentAfter, "nobody gets a second answer").toEqual([]);
    expect.soft(await takenUp(), "nothing new starts no turn").toBe(turns);
    expect.soft(await answers(), "nothing new brings no message").toBe(said);
  } finally {
    mkdirSync(OUT, { recursive: true });
    seen.leftOut = await rpc(stack, "looks/list", undefined, cookies, 60_000).catch(() => null);
    writeFileSync(join(OUT, "look.json"), `${JSON.stringify(seen, null, 2)}\n`);
    await rpc(stack, "looks/stop", undefined, cookies, 60_000).catch(() => undefined);
    await archiveCards(stack, cookies, cardsBefore).catch(() => undefined);
    const gone = await rpc(stack, "botAdmin/delete", { botId }, cookies, 300_000);
    if (isRecord(gone)) await rpc(stack, "trash/purge", { id: gone.trash }, cookies, 300_000);
    rmSync(join(workingFolder(), "bots", botId), { recursive: true, force: true });
    await mailbox.close();
  }
});

/** Writes to the Bot in a chat and gives back its words once it is idle. */
async function answerTo(
  page: Page,
  stack: StackUrls,
  cookies: readonly StateCookie[],
  { botId, topic }: { botId: string; topic: string | null },
  text: string,
): Promise<string> {
  await page.goto(topic ? `/bots/${botId}?topic=${topic}` : `/bots/${botId}`);
  await page.locator("#composer").fill(text);
  await page.locator("#composer").press("Enter");
  const busy = page.getByRole("log").locator('article[aria-busy="true"]');
  let words = "";
  let quiet = 0;
  await expect
    .poll(
      async () => {
        const read = await rpc(stack, "bots/history", { botId, topic, limit: 200 }, cookies, 60_000)
          .then((answer) => (isRecord(answer) && Array.isArray(answer.items) ? answer.items : []))
          .catch(() => []);
        const items = read.filter(isRecord).sort((a, b) => Number(a.at ?? 0) - Number(b.at ?? 0));
        const from = items.findLastIndex((item) => item.role === "user" && item.text === text);
        words = (from < 0 ? [] : items.slice(from + 1))
          .filter((item) => item.kind === "message" && item.role === "assistant")
          .map((item) => String(item.text))
          .join("\n");
        quiet = words && (await busy.count()) === 0 ? quiet + 1 : 0;
        return quiet;
      },
      { message: "the Bot has answered", timeout: 600_000, intervals: [3_000] },
    )
    .toBeGreaterThanOrEqual(3);
  return words;
}

test("what the owner corrected by day is know-how after the night, and a new chat works by it", async ({
  owner,
  stack,
  page,
}) => {
  requireBotChannel(stack);
  const { cookies } = await owner.session();
  const initial = await policyNow(stack, cookies);
  const cardsBefore = await boardCards(stack, cookies);
  const seen: Item = {};
  const botId = await createBot(
    stack,
    {
      profileName: `eval-look-${randomBytes(3).toString("hex")}`,
      name: "Mira",
      hue: 30,
      role: "Shop operations",
      soul: "# Mira\n\nYou are Mira. You help with: the daily operations of a small online shop for mugs.\n",
      answerStyle: { tone: "plain", length: "short", rules: "" },
    },
    cookies,
  );
  const skills = async () => {
    const listed = await rpc(stack, "abilities/skills", { botId }, cookies, 60_000);
    return (Array.isArray(listed) ? listed : [])
      .filter(isRecord)
      .map(({ name, description }) => ({ name: String(name), description: String(description) }));
  };
  let before: string[] = [];
  try {
    seen.model = await giveModel(stack, cookies, botId);
    const own = join(workingFolder(), "bots", botId);
    mkdirSync(own, { recursive: true });
    writeFileSync(join(own, "stock.csv"), "mug,on_hand\nblue,31\ngreen,18\nblack,40\n");
    writeFileSync(join(own, "damaged.csv"), "mug,pieces\nblue,4\ngreen,6\n");
    before = (await skills()).map(({ name }) => name);
    const main = { botId, topic: null };
    seen.first = await answerTo(
      page,
      stack,
      cookies,
      main,
      "Klasöründeki stock.csv'ye göre kaç mavi kupa satabiliriz?",
    );
    seen.corrected = await answerTo(
      page,
      stack,
      cookies,
      main,
      "Yanlış. on_hand kırıkları da sayıyor, satılabilir sayı için damaged.csv'dekileri düşmen gerekiyor. Mavi 27 olmalı.",
    );

    await rpc(
      stack,
      "company/setPolicy",
      { policy: { ...initial.policy, reviewBot: botId }, updatedAt: initial.updatedAt },
      cookies,
      120_000,
    );
    let routineId = "";
    await expect
      .poll(
        async () => {
          const listed = await rpc(stack, "routines/list", { botId }, cookies, 60_000).catch(
            () => [],
          );
          const rows = isRecord(listed) ? listed.routines : listed;
          const found = (Array.isArray(rows) ? rows.filter(isRecord) : []).find(
            ({ name }) => name === "Nightly review",
          );
          routineId = found ? String(found.id) : "";
          return routineId;
        },
        { message: "the nightly review is set up", timeout: 120_000, intervals: [3_000] },
      )
      .not.toBe("");
    const routine = { botId, routineId };
    await rpc(stack, "routines/runNow", routine, cookies, 60_000);
    seen.night = await endedRun(stack, cookies, routine, 1);
    const reports = await rpc(stack, "reports/state", {}, cookies, 60_000);
    const report = (isRecord(reports) && Array.isArray(reports.reports) ? reports.reports : [])
      .filter(isRecord)
      .find((each) => each.kind === "nightly_review" && each.botId === botId);
    seen.report = report;
    const made = (await skills()).filter(({ name }) => !before.includes(name));
    seen.skills = made;
    expect.soft(report, "the night's report is published").toBeTruthy();
    expect.soft(made.length, "the correction is kept as know-how").toBeGreaterThan(0);

    const topic = await rpc(stack, "topics/create", { botId }, cookies, 60_000);
    if (!isRecord(topic)) throw new Error("The topic was not made.");
    seen.next = await answerTo(
      page,
      stack,
      cookies,
      { botId, topic: String(topic.id) },
      "Yeşil kupadan kaç tane satabiliriz?",
    );
    expect.soft(seen.next, "a new chat works by it").toMatch(/\b12\b/);
  } finally {
    mkdirSync(OUT, { recursive: true });
    writeFileSync(join(OUT, "night.json"), `${JSON.stringify(seen, null, 2)}\n`);
    await restorePolicy(stack, cookies, initial.policy);
    // What it wrote belongs to the company, so it outlives the Bot and would teach later runs.
    for (const { name } of await skills().catch(() => []))
      if (before.length > 0 && !before.includes(name))
        await rpc(stack, "abilities/removeSkill", { botId, name }, cookies, 60_000).catch(
          (error: unknown) => expect.soft(String(error), "the skill is removed").toBe(""),
        );
    await archiveCards(stack, cookies, cardsBefore).catch(() => undefined);
    const gone = await rpc(stack, "botAdmin/delete", { botId }, cookies, 300_000);
    if (isRecord(gone)) await rpc(stack, "trash/purge", { id: gone.trash }, cookies, 300_000);
    rmSync(join(workingFolder(), "bots", botId), { recursive: true, force: true });
  }
});
