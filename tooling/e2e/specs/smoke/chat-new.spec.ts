import { randomBytes } from "node:crypto";

import { createBot, rpc } from "../../src/account.ts";
import { settleChat } from "../../src/chat.ts";
import { expect, test, useDevelopmentBots } from "../../src/test.ts";

const fixtures = useDevelopmentBots();

// What a reader finds on coming back to a chat: one line over the first message that came since, and
// none once they have seen it. The same page shows the app's tooltip for a mouse and a keyboard.

test.describe.configure({ timeout: 300_000 });

const tag = randomBytes(3).toString("hex");

test("a line marks what came while the reader was away, and is gone the next time", async ({
  page,
  owner,
  stack,
  capture,
}) => {
  const { cookies } = await owner.session();
  const botId = await createBot(
    stack,
    { profileName: `news-${tag}`, name: `News ${tag}`, hue: 200, role: "", soul: "" },
    cookies,
  );
  const line = page.locator("[data-new-line]");
  const log = page.getByRole("log");
  try {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`/bots/${botId}`);
    await page.locator("#composer").fill(`First ${tag}`);
    await page.locator("#composer").press("Enter");
    await expect(log).toContainText(`Fake reply: First ${tag}`, { timeout: 120_000 });
    await expect(page.locator("#chat-stop")).toBeHidden({ timeout: 30_000 });
    await expect(line).toHaveCount(0);

    await settleChat(page, fixtures.ada);
    await rpc(stack, "bots/send", { botId, text: `Second ${tag}` }, cookies);
    const row = page.locator(`aside#chat-list a[data-roster-link="${botId}"]`);
    await expect(row.locator(".sr-only")).not.toHaveCount(0, { timeout: 120_000 });
    await row.click();
    await expect(log).toContainText(`Fake reply: Second ${tag}`, { timeout: 60_000 });
    await expect(line).toHaveCount(1);
    const under = line.locator("xpath=following-sibling::*[1]");
    await expect(under).toContainText(`Fake reply: Second ${tag}`);

    await page.locator(`aside#chat-list a[data-roster-link="${fixtures.ada}"]`).click();
    await expect(line).toHaveCount(0);
    await row.click();
    await expect(log).toContainText(`Fake reply: Second ${tag}`, { timeout: 60_000 });
    await expect(line).toHaveCount(0);
    await capture("chat-new", async (each) => {
      await each.goto(`/bots/${botId}`);
      await expect(each.getByRole("log")).toContainText(`Second ${tag}`, { timeout: 60_000 });
    });
  } finally {
    await rpc(stack, "botAdmin/delete", { botId }, cookies, 300_000).catch(() => undefined);
  }
});

test("a control's tooltip opens for a resting mouse and for keyboard focus, and Escape closes it", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(`/bots/${fixtures.ada}`);
  await expect(page.locator("#composer")).toBeVisible({ timeout: 60_000 });
  const button = page.locator("button[aria-label][title]:enabled:visible").first();
  const label = (await button.getAttribute("title")) ?? "";
  expect(label).not.toBe("");
  const handle = await button.elementHandle();
  if (!handle) throw new Error("No button carries a title.");
  const title = () => handle.getAttribute("title");
  const tooltip = page.locator("[data-tooltip]");

  await handle.hover();
  await expect(tooltip).toHaveText(label);
  expect(await title(), "the browser shows none of its own beside it").toBeNull();
  await page.keyboard.press("Escape");
  await expect(tooltip).toHaveCount(0);
  expect(await title()).toBe(label);

  await page.mouse.move(0, 0);
  await page.keyboard.press("Tab");
  await handle.focus();
  await expect(tooltip).toHaveText(label);
  await handle.evaluate((node) => (node as HTMLElement).blur());
  await expect(tooltip).toHaveCount(0);
  expect(await title()).toBe(label);
});
