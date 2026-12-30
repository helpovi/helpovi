import { randomBytes } from "node:crypto";

import type { Page } from "@playwright/test";

import { rpc } from "../../src/account.ts";
import { scriptLiveStream } from "../../src/live-socket.ts";
import { expect, test, useDevelopmentBots } from "../../src/test.ts";

const fixtures = useDevelopmentBots();

// A Bot that says "I am starting the report now." and stops is sent on by the server, once, and the
// chat says so. A reply that ends in a question is left to the person. Work whose Bot stated what
// done means goes on until the check finds it done. How the chat looks after two tries is played at
// the network level.

test.describe.configure({ timeout: 300_000 });

async function say(page: Page, text: string): Promise<void> {
  const composer = page.locator("#composer");
  await expect(composer).toBeVisible({ timeout: 60_000 });
  await composer.fill(text);
  await composer.press("Enter");
}

test("a reply that only announced its next step goes on by itself, a question does not", async ({
  page,
  owner,
  stack,
}) => {
  const { cookies } = await owner.session();
  const { id: topic } = (await rpc(
    stack,
    "topics/create",
    { botId: fixtures.ada, title: `Went on ${randomBytes(3).toString("hex")}` },
    cookies,
  )) as { id: string };
  try {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/bots/${fixtures.ada}?topic=${topic}`);
    await say(page, "Report, please [[scenario: say Shall I write the report now?]]");
    await expect(page.getByText("Shall I write the report now?").last()).toBeVisible({
      timeout: 120_000,
    });
    // Longer than the check of a turn's end and the pause before the Bot goes on.
    await page.waitForTimeout(10_000);
    await expect(page.locator("[data-carry]")).toHaveCount(0);
    const wentOn = page.locator('[data-wake="carry"]');
    await expect(wentOn).toHaveCount(0);

    await say(page, "Yes [[scenario: say I am starting the report now.]]");
    const card = page.locator('[data-carry="waiting"]');
    await expect(card).toBeVisible({ timeout: 120_000 });
    await expect(card.locator('[data-action="end"]')).toBeVisible();
    await expect(wentOn).toHaveCount(1, { timeout: 60_000 });
    await expect(page.getByText("Fake reply:").last()).toBeVisible({ timeout: 120_000 });
    await expect(page.locator("[data-carry]")).toHaveCount(0);
    await expect(wentOn).toHaveCount(1);
  } finally {
    await rpc(
      stack,
      "topics/archive",
      { botId: fixtures.ada, topic, archived: true },
      cookies,
    ).catch(() => undefined);
  }
});

test("work a Bot stated as done goes on by itself until the check finds it done", async ({
  page,
  owner,
  stack,
}) => {
  const { cookies } = await owner.session();
  const { id: topic } = (await rpc(
    stack,
    "topics/create",
    { botId: fixtures.ada, title: `Until done ${randomBytes(3).toString("hex")}` },
    cookies,
  )) as { id: string };
  try {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/bots/${fixtures.ada}?topic=${topic}`);
    const stated = JSON.stringify({ work: "Price list", done: ["The price list is a file"] });
    await say(page, `The price list, please [[scenario: call work_until_done|${stated}]]`);
    // The first reply only repeats the tool's answer, so the check finds the line open.
    const card = page.locator('[data-carry="waiting"]');
    await expect(card).toBeVisible({ timeout: 120_000 });
    await expect(card.locator('[data-action="end"]')).toBeVisible();
    const wentOn = page.locator('[data-wake="carry"]');
    await expect(wentOn).toHaveCount(1, { timeout: 60_000 });
    await expect(wentOn).toHaveText(/Went on with what was missing|Eksik kalanla devam etti/);
    // The fake model's check takes its own plain reply for finished work.
    await expect(page.getByText("Fake reply:").last()).toBeVisible({ timeout: 120_000 });
    await page.waitForTimeout(10_000);
    await expect(page.locator("[data-carry]")).toHaveCount(0);
    await expect(wentOn).toHaveCount(1);
  } finally {
    await rpc(
      stack,
      "topics/archive",
      { botId: fixtures.ada, topic, archived: true },
      cookies,
    ).catch(() => undefined);
  }
});

test("a routine's run that only announced its next step gets one further run", async ({
  page,
  owner,
  stack,
}) => {
  const { cookies } = await owner.session();
  const botId = fixtures.ada;
  const { id: routineId } = (await rpc(
    stack,
    "routines/create",
    {
      botId,
      name: `Went on ${randomBytes(3).toString("hex")}`,
      when: { kind: "time", hour: 3, minute: 15, days: [1] },
      from: { kind: "own", instruction: "[[scenario: say I am starting the report now.]]" },
    },
    cookies,
    60_000,
  )) as { id: string };
  try {
    await rpc(stack, "routines/runNow", { botId, routineId }, cookies, 60_000);
    const runs = async () =>
      (await rpc(stack, "routines/runs", { botId, routineId }, cookies)) as {
        endedAt: number | null;
        wentOn?: true;
      }[];
    // The server looks at every routine once a minute.
    await expect
      .poll(async () => (await runs()).filter((run) => run.endedAt !== null).length, {
        timeout: 210_000,
      })
      .toBe(2);
    expect((await runs()).map((run) => run.wentOn ?? false)).toEqual([true, false]);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/bots/${botId}/routines/${routineId}`);
    await expect(
      page.getByText(/Went on with the run before|Önceki çalışmaya devam etti/).first(),
    ).toBeVisible({
      timeout: 60_000,
    });
  } finally {
    await rpc(stack, "routines/remove", { botId, routineId }, cookies).catch(() => undefined);
  }
});

test("after the second time the chat says it stopped and offers to go on", async ({
  page,
  capture,
}) => {
  const open = async (each: Page) => {
    await scriptLiveStream(each, "bots.events", () => [
      { type: "sync", running: false },
      {
        type: "carry",
        carry: { id: "stopped-1", reason: "announced", state: "gaveUp", by: "person:somebody" },
      },
    ]);
    await each.goto(`/bots/${fixtures.ada}`);
  };
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page);
  const card = page.locator('[data-carry="gaveUp"]');
  await expect(card.locator('[data-action="go-on"]')).toBeVisible({ timeout: 60_000 });
  await expect(card.locator('[data-action="end"]')).toBeVisible();
  await expect(card.locator('[data-action="other-model"]')).toHaveCount(0);
  await capture("chat-went-on", async (each) => {
    await open(each);
    await expect(each.locator('[data-carry="gaveUp"]')).toBeVisible({ timeout: 60_000 });
  });
});
