import { randomBytes } from "node:crypto";

import type { Page } from "@playwright/test";

import { rpc } from "../../src/account.ts";
import { expect, test, useDevelopmentBots } from "../../src/test.ts";

const fixtures = useDevelopmentBots();

// What a Bot says it did, beside the calls it made: the same sentence after a refused call and after
// one that went through, in a topic of its own. "Check it" sends the Bot to look again.

test.describe.configure({ timeout: 300_000 });

const tag = randomBytes(3).toString("hex");
const SAID = "I scheduled the reminder.";

async function say(page: Page, text: string): Promise<void> {
  const composer = page.locator("#composer");
  await expect(composer).toBeVisible({ timeout: 60_000 });
  await composer.fill(text);
  await composer.press("Enter");
}

/** Has the Bot set a wait that ends at `until`, and say that it did either way. */
async function schedule(page: Page, until: number): Promise<void> {
  const input = {
    condition: { kind: "time", unlessWritten: false },
    label: `reminder ${tag}`,
    next: "Look at the export",
    until: new Date(until).toISOString(),
  };
  const call = JSON.stringify({ action: "waits.set", input });
  await say(page, `Remind me [[scenario: claim ${SAID}|run_novogent_action|${call}]]`);
}

test("a reply says whether what it claims has a successful call behind it", async ({
  page,
  owner,
  stack,
  capture,
}) => {
  const { cookies } = await owner.session();
  const { id: topic } = (await rpc(
    stack,
    "topics/create",
    { botId: fixtures.ada, title: `Claims ${tag}` },
    cookies,
  )) as { id: string };
  try {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/bots/${fixtures.ada}?topic=${topic}`);
    await say(page, "What is a reminder?");
    await expect(page.getByText("Fake reply:").first()).toBeVisible({ timeout: 120_000 });
    await expect(page.locator("[data-claims]")).toHaveCount(0);

    await schedule(page, Date.now() - 3_600_000);
    const open = page.locator('[data-claims="unconfirmed"]');
    await expect(open).toBeVisible({ timeout: 90_000 });
    await schedule(page, Date.now() + 3_600_000);
    await expect(page.locator('[data-claims="proven"]')).toBeVisible({ timeout: 90_000 });
    await capture("claims", async (each) => {
      await each.goto(`/bots/${fixtures.ada}?topic=${topic}`);
      await each.locator('[data-claims="unconfirmed"]').click();
      await expect(each.locator('[data-action="check-claims"]')).toBeVisible();
    });

    await open.click();
    await page.locator('[data-action="check-claims"]').click();
    await expect(page.locator('[data-action="check-claims"]')).toHaveCount(0);
    await expect(page.getByText("Fake reply:").nth(1)).toBeVisible({ timeout: 120_000 });
  } finally {
    await rpc(
      stack,
      "topics/archive",
      { botId: fixtures.ada, topic, archived: true },
      cookies,
    ).catch(() => undefined);
  }
});
