import type { Page } from "@playwright/test";

import { createBot, rpc } from "../../src/account.ts";
import { expect, test } from "../../src/test.ts";

// How often a Bot asks and is told yes, on its page and for all Bots on the usage page. The Bot is
// made here, because Novogent's plugin, which reports its questions, comes with a Bot Novogent
// made. Hermes marks the first choice of a question as the Bot's recommendation.

test.describe.configure({ timeout: 420_000 });

const card = (page: Page) => page.getByRole("log").locator("section[data-ask]").last();

/** Has the Bot ask which colour, and answers with one of its choices. */
async function answer(page: Page, choice: string, nth: number): Promise<void> {
  const composer = page.locator("#composer");
  await expect(composer).toBeVisible({ timeout: 60_000 });
  await composer.fill(`Cover ${nth} [[scenario: question]]`);
  await composer.press("Enter");
  await card(page).getByRole("radio", { name: choice }).click({ timeout: 60_000 });
  await expect(
    page
      .getByRole("log")
      .locator("article")
      .filter({ hasText: `You picked: ${choice}` }),
  ).toHaveCount(nth, { timeout: 60_000 });
}

test("a Bot's questions and the plain yeses among them are counted by week", async ({
  page,
  owner,
  stack,
  capture,
}) => {
  const stamp = Date.now();
  const { cookies } = await owner.session();
  const bot = await createBot(
    stack,
    {
      profileName: `asker-${stamp.toString(36)}`,
      name: `Asker ${stamp}`,
      hue: 220,
      role: "",
      soul: "",
    },
    cookies,
  );
  await page.goto(`/bots/${bot}`);
  await answer(page, "Oat", 1);
  await expect
    .poll(() => rpc(stack, "company/workingWeeks", { botId: bot }, cookies), { timeout: 60_000 })
    .toMatchObject([{ questions: 1, agreed: 1 }]);

  const weeks = (on: Page, whose: string) => on.locator(`[data-working-weeks="${whose}"]`);
  await page.goto(`/bots/${bot}/about`);
  await expect(weeks(page, bot).locator("#weeks-questions [data-now]")).toHaveText("1", {
    timeout: 60_000,
  });
  await expect(weeks(page, bot).locator("#weeks-agreed [data-now]")).toHaveText("1");
  await capture("working-weeks", async (each) => {
    await each.goto(`/bots/${bot}/about`);
    await expect(weeks(each, bot)).toBeVisible({ timeout: 60_000 });
  });

  await page.goto("/company/usage");
  await expect(weeks(page, "all").locator("#weeks-questions [data-now]")).toHaveText(/[1-9]/, {
    timeout: 60_000,
  });
});
