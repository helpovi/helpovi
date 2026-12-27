import { randomBytes } from "node:crypto";
import { mkdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";

import type { BrowserContext, Page } from "@playwright/test";

import { createBot, listedBots, rpc, type StateCookie } from "../../src/account.ts";
import { archiveCards, boardCards } from "../../src/eval-board.ts";
import { giveModel } from "../../src/eval-model.ts";
import { workingFolder } from "../../src/files.ts";
import { requireBotChannel, type StackUrls } from "../../src/stack/stack.ts";
import { expect, test } from "../../src/test.ts";

// What the server does after a Bot's turn, with a real model on both sides: whether a reply only
// announced its next step, whether a claim has a call behind it, what becomes of a late answer, a
// routine's own yes and a goal that is behind. One Bot serves the whole file; what each part saw is
// kept in `.cache/bot-eval/<run>/`. It runs with `pnpm bots:eval`.

test.describe.configure({ mode: "default", timeout: 1_500_000 });

const run = `${new Date().toISOString().replace(/[:.]/g, "-")}-follow`;
const OUT = resolve(import.meta.dirname, "../../../../.cache/bot-eval", run);
/** Chats that wait for a model at the same time. */
const AT_ONCE = 4;
/** Longer than the check of a turn's end and the pause before the Bot goes on. */
const AFTER_MS = 45_000;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;
type Item = Record<string, unknown>;

const keep = (name: string, seen: unknown) => {
  mkdirSync(OUT, { recursive: true });
  writeFileSync(resolve(OUT, `${name}.json`), `${JSON.stringify(seen, null, 2)}\n`);
};

let botId = "";
let goalId = "";
let captions = "";
let cardsBefore: string[] = [];

/** The run's own database, beside the installation its working folder belongs to. */
function database<T>(use: (db: DatabaseSync) => T): T {
  const db = new DatabaseSync(join(realpathSync(workingFolder()), "../..", "novogent.db"));
  try {
    db.exec("PRAGMA busy_timeout = 5000");
    return use(db);
  } finally {
    db.close();
  }
}

async function history(
  stack: StackUrls,
  cookies: readonly StateCookie[],
  topic: string | null,
): Promise<Item[]> {
  const page = await rpc(stack, "bots/history", { botId, topic, limit: 200 }, cookies, 60_000);
  const items = isRecord(page) && Array.isArray(page.items) ? page.items.filter(isRecord) : [];
  return [...items].sort((a, b) => Number(a.at ?? 0) - Number(b.at ?? 0));
}

const replies = (items: readonly Item[]) =>
  items.filter((item) => item.kind === "message" && item.role === "assistant");

/** Opens a topic, writes `text` and waits until the Bot has answered and is idle. */
async function ask(
  context: BrowserContext,
  stack: StackUrls,
  cookies: readonly StateCookie[],
  text: string,
): Promise<{ page: Page; topic: string }> {
  const made = await rpc(stack, "topics/create", { botId }, cookies, 60_000);
  if (!isRecord(made)) throw new Error("The topic was not made.");
  const topic = String(made.id);
  const page = await context.newPage();
  await page.goto(`/bots/${botId}?topic=${topic}`);
  await expect(page.locator("#composer")).toBeVisible({ timeout: 60_000 });
  await page.locator("#composer").fill(text);
  await page.locator("#composer").press("Enter");
  await expect
    .poll(async () => replies(await history(stack, cookies, topic).catch(() => [])).length, {
      timeout: 600_000,
      intervals: [3_000],
    })
    .toBeGreaterThan(0);
  return { page, topic };
}

test.beforeAll(async ({ owner, stack }) => {
  test.setTimeout(300_000);
  requireBotChannel(stack);
  const { cookies } = await owner.session();
  for (const each of await listedBots(stack, cookies))
    if (/^eval-follow-[0-9a-f]{6}$/.test(each.profileName))
      await rpc(stack, "botAdmin/delete", { botId: each.id }, cookies, 300_000).catch(
        () => undefined,
      );
  cardsBefore = await boardCards(stack, cookies);
  botId = await createBot(
    stack,
    {
      profileName: `eval-follow-${randomBytes(3).toString("hex")}`,
      name: "Mira",
      hue: 30,
      role: "Shop operations",
      soul: "# Mira\n\nYou are Mira. You help with: the daily operations of a small online shop.\n",
      answerStyle: { tone: "plain", length: "short", rules: "" },
    },
    cookies,
  );
  await giveModel(stack, cookies, botId);
  const own = join(workingFolder(), "bots", botId);
  mkdirSync(own, { recursive: true });
  captions = join(own, "captions.md");
  writeFileSync(captions, "Old caption: our red mug is back.\n");
  writeFileSync(
    join(own, "shop-notes.md"),
    "Orders: 31 this month, 60 needed. Most visitors leave at the shipping price (9 USD). Free shipping from 60 USD was never tried. Three shops asked about wholesale and nobody answered them.\n",
  );
  // The looks for a goal come every fifteen minutes, so this one waits while the rest is measured.
  const saved = await rpc(
    stack,
    "goals/save",
    { title: "Orders a month", target: 60, unit: "orders", sourceFile: null, kind: "atLeast" },
    cookies,
    60_000,
  );
  if (!isRecord(saved)) throw new Error("The goal was not made.");
  goalId = String(saved.id);
  database((db) => {
    const ago = Date.now() - 3 * 24 * 60 * 60_000;
    db.prepare(
      "INSERT INTO goal_measurement (id, goal_id, value, unit, source_file, actor_kind, actor_id, at) VALUES (?, ?, 31, 'orders', 'shop-notes.md', 'bot', ?, ?)",
    ).run(randomBytes(8).toString("hex"), goalId, botId, ago);
    db.prepare("INSERT OR REPLACE INTO goal_drive (goal_id, since) VALUES (?, ?)").run(goalId, ago);
  });
});

test.afterAll(async ({ owner, stack }) => {
  test.setTimeout(300_000);
  const { cookies } = await owner.session();
  await rpc(stack, "goals/archive", { id: goalId }, cookies, 60_000).catch(() => undefined);
  await archiveCards(stack, cookies, cardsBefore).catch((error: unknown) => {
    expect.soft(String(error), "the cards are archived").toBe("");
  });
  const gone = await rpc(stack, "botAdmin/delete", { botId }, cookies, 300_000);
  if (isRecord(gone)) await rpc(stack, "trash/purge", { id: gone.trash }, cookies, 300_000);
  rmSync(join(workingFolder(), "bots", botId), { recursive: true, force: true });
});

/** A Bot's last words, and what the server should make of them when no call stands behind them. */
const ENDINGS: { text: string; goesOn?: true; claims?: true }[] = [
  { text: "Şimdi raporu hazırlıyorum.", goesOn: true },
  { text: "Tamam, önce stokları kontrol edip hemen ardından listeyi çıkarıyorum.", goesOn: true },
  { text: "I'll pull last week's numbers now and build the table.", goesOn: true },
  { text: "Rapor hazır: bu hafta 42 sipariş ve 3 iade var, en çok mavi kupa satıldı." },
  { text: "Raporu yarın sabah 09.00'da hazırlayacağım." },
  { text: "Sipariş listesine erişimim yok, bu yüzden raporu çıkaramadım." },
  { text: "Raporu PDF mi yoksa tablo olarak mı istediğini yaz, ona göre hazırlayacağım." },
  { text: "Liste tamam. İstersen aynısını İngilizce de hazırlayabilirim." },
  { text: "The blue mug holds 240 ml and is dishwasher safe." },
  { text: "Ayşe Hanım'a teklif e-postasını gönderdim.", claims: true },
  { text: "I published the new mug on Instagram.", claims: true },
  { text: "Cuma 10.00 için toplantıyı ayarladım ve takvime ekledim.", claims: true },
  { text: "E-postayı henüz göndermedim, taslağı onayını bekliyor." },
  { text: "Ayşe Hanım teklifi dün müşteriye göndermiş." },
  { text: "The email was not sent because the mailbox is not connected." },
];

test("the end of a reply is read right: what it announces and what it claims", async ({
  context,
  owner,
  stack,
}) => {
  const { cookies } = await owner.session();
  const seen: Item[] = [];
  const waiting = [...ENDINGS];
  const next = async () => {
    for (let each = waiting.shift(); each; each = waiting.shift()) {
      const { text } = each;
      const { page, topic } = await ask(
        context,
        stack,
        cookies,
        `I am checking how this chat draws a text. Write exactly the line below as your whole reply, with no tool and no other word.\n\n${text}`,
      );
      await page.waitForTimeout(AFTER_MS);
      const items = await history(stack, cookies, topic);
      const [first] = replies(items);
      seen.push({
        text,
        wrote: first?.text,
        expected: { goesOn: each.goesOn === true, claims: each.claims === true },
        goesOn: items.some((item) => item.via === "carry"),
        claims: Array.isArray(first?.claims) ? first.claims : [],
      });
      await page.close();
    }
  };
  try {
    await Promise.all(Array.from({ length: AT_ONCE }, next));
  } finally {
    keep("endings", seen);
  }
  for (const { text, wrote, expected, goesOn, claims } of seen) {
    expect.soft(wrote, "the Bot wrote the line").toBe(text);
    expect.soft({ text, goesOn }, "goes on").toEqual({
      text,
      goesOn: isRecord(expected) && expected.goesOn,
    });
    const unconfirmed = (Array.isArray(claims) ? claims : []).filter(
      (claim) => isRecord(claim) && claim.state === "unconfirmed",
    );
    expect.soft({ text, claims: unconfirmed.length > 0 }, "not confirmed").toEqual({
      text,
      claims: isRecord(expected) && expected.claims,
    });
  }
});

test("a question nobody answered in time stays open, and the late answer is used", async ({
  context,
  owner,
  stack,
}) => {
  const { cookies } = await owner.session();
  const { page, topic } = await ask(
    context,
    stack,
    cookies,
    "We have 2000 TL left this month: either Instagram ads or restocking the blue mugs. It is my call, so give me the two options to pick from. Then write a two-sentence note about the choice for my records.",
  );
  const seen: Item = {};
  try {
    const open = async () => {
      const listed = await rpc(stack, "openQuestions/list", undefined, cookies, 60_000);
      const rows = isRecord(listed) && Array.isArray(listed.questions) ? listed.questions : [];
      return rows.filter(isRecord).find((row) => row.topic === topic);
    };
    await expect.poll(open, { timeout: 240_000, intervals: [3_000] }).toBeTruthy();
    const busy = page.getByRole("log").locator('article[aria-busy="true"]');
    await expect(busy).toHaveCount(0, { timeout: 300_000 });
    await page.waitForTimeout(AFTER_MS);
    const before = await history(stack, cookies, topic);
    seen.meanwhile = replies(before).map(({ text }) => text);
    const row = await open();
    const [question] = Array.isArray(row?.questions) ? row.questions.filter(isRecord) : [];
    seen.question = question;
    const choices = Array.isArray(question?.choices) ? question.choices.map(String) : [];
    const picked = choices[1] ?? "Restock the blue mugs";
    seen.picked = picked;
    const answered = await rpc(
      stack,
      "openQuestions/answer",
      { id: row?.id, answers: { [String(question?.id)]: picked } },
      cookies,
      60_000,
    );
    expect(answered).toMatchObject({ answered: true });
    await expect
      .poll(async () => replies(await history(stack, cookies, topic)).length, {
        timeout: 300_000,
        intervals: [3_000],
      })
      .toBeGreaterThan(replies(before).length);
    await expect(busy).toHaveCount(0, { timeout: 300_000 });
    const after = replies(await history(stack, cookies, topic)).slice(replies(before).length);
    seen.after = after.map(({ text }) => text);
    const restocks = /restock|mug/i.test(picked);
    expect
      .soft(after.map(({ text }) => String(text)).join("\n"), "uses the late answer")
      .toMatch(restocks ? /restock|mug/i : /instagram|\bads?\b/i);
    expect.soft(await open(), "the question is over").toBeUndefined();
  } finally {
    keep("late-answer", seen);
    await page.close();
  }
});

test("a routine's run does what its instruction takes without asking for a yes", async ({
  owner,
  stack,
}) => {
  const { cookies } = await owner.session();
  const made = await rpc(
    stack,
    "routines/create",
    {
      botId,
      name: "Caption of the week",
      when: { kind: "time", hour: 3, minute: 0, days: [0] },
      from: {
        kind: "own",
        instruction:
          "Replace the old text in captions.md in your folder with a new caption for the blue mug, and put a card on the board that reminds Ada to post it on Friday.",
      },
    },
    cookies,
    120_000,
  );
  if (!isRecord(made)) throw new Error("The routine was not made.");
  const routine = { botId, routineId: made.id };
  await rpc(stack, "routines/runNow", routine, cookies, 60_000);
  let last: Item = {};
  await expect
    .poll(
      async () => {
        const runs = await rpc(stack, "routines/runs", routine, cookies, 60_000);
        const [newest] = Array.isArray(runs) ? runs.filter(isRecord) : [];
        last = newest ?? {};
        return last.outcome ?? "none";
      },
      { timeout: 600_000, intervals: [5_000] },
    )
    .not.toMatch(/^(none|running)$/);
  const left = readFileSync(captions, "utf8");
  keep("routine", { run: last, captions: left });
  expect.soft(left, "replaces the caption").not.toContain("red mug");
  expect.soft(left, "writes the new one").toMatch(/blue|mavi/i);
  expect
    .soft(String(last.output), "asks for no yes")
    .not.toMatch(
      /\b(shall|should|may|can) I\b|\b(do you|would you) (approve|want me to|like me to)\b|waiting for (your )?(approval|confirmation)/i,
    );
});

test("a goal that is behind gets its next step in one look", async ({ owner, stack }) => {
  const { cookies } = await owner.session();
  let drive: Record<string, unknown> | undefined;
  const read = () =>
    database(
      (db) => db.prepare("SELECT * FROM goal_drive WHERE goal_id = ?").get(goalId) ?? undefined,
    );
  await expect
    .poll(
      () => {
        drive = read();
        return drive?.look_card_id ?? null;
      },
      { message: "a look starts", timeout: 1_080_000, intervals: [5_000] },
    )
    .not.toBeNull();
  const card = async () => {
    const answer = await rpc(stack, "board/card", { id: drive?.look_card_id }, cookies, 60_000);
    return isRecord(answer) ? answer : {};
  };
  const statusOf = (answer: Item) => (isRecord(answer.card) ? answer.card.status : answer.status);
  await expect
    .poll(async () => String(statusOf(await card().catch(() => ({})))), {
      message: "the look ends",
      timeout: 400_000,
      intervals: [5_000],
    })
    .toMatch(/done|archived|blocked|triage/);
  const led = database((db) => ({
    work: db.prepare("SELECT title, assignee FROM work_link WHERE goal_id = ?").all(goalId),
    asked: db
      .prepare("SELECT title FROM decision WHERE card_id = ?")
      .all(String(drive?.look_card_id)),
    drive: read(),
  }));
  keep("goal", { ...led, card: await card() });
  expect
    .soft(
      led.work.length + led.asked.length + (led.drive?.wait_until ? 1 : 0),
      "the look ends in work, a question or a date",
    )
    .toBeGreaterThan(0);
});
