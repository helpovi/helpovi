import type { Page, Route } from "@playwright/test";

import { busy } from "../../src/controls.ts";
import { expect, test, useDevelopmentBots } from "../../src/test.ts";

const fixtures = useDevelopmentBots();

// Everyone's conversations, which an owner reads (/conversations), with ada of the development
// Hermes. The answers are given at the network level: who may read what is tested in packages/api.

const answer = (route: Route, json: unknown, status = 200) =>
  route.fulfill({ status, contentType: "application/json", body: JSON.stringify({ json }) });

const at = Date.now() - 5 * 60_000;
const mert = { id: "person-mert", name: "Mert Kaya" };
const chat = {
  session: "20260101_120000_abcdef",
  kind: "topic",
  title: "Supplier prices",
  line: "I compared the three offers.",
  at,
  archived: false,
  people: [mert],
};
const unheld = { ...chat, session: "Bot Chat", kind: "main", title: null, people: [] };
const message = (id: string, from: "person" | "bot", text: string) => ({
  id,
  from,
  name: from === "person" ? mert.name : null,
  botId: from === "bot" ? fixtures.ada : null,
  text,
  at,
  attachments: [],
  files: [],
  previews: [],
  groupFiles: [],
});

async function mock(page: Page, { gone = false } = {}) {
  await page.route(/\/rpc\/ownerReads\/list/, (route) => answer(route, [chat, unheld]));
  await page.route(/\/rpc\/ownerReads\/groups/, (route) => answer(route, []));
  await page.route(/\/rpc\/ownerReads\/read(\?|$)/, (route) =>
    gone
      ? answer(route, { defined: true, code: "GONE", status: 410, message: "gone" }, 410)
      : answer(route, {
          chat,
          messages: [
            message("1", "person", "Which offer is cheapest?"),
            message("2", "bot", "The **second** one."),
          ],
          cursor: null,
        }),
  );
}

const list = () => `/conversations?bot=${encodeURIComponent(fixtures.ada)}`;
const reading = () => `/conversations/${fixtures.ada}/${chat.session}`;

test("an owner opens a person's conversation from the Bot's page and can only read it", async ({
  page,
  capture,
}) => {
  await mock(page);
  await page.goto(`/bots/${fixtures.ada}/about`);
  await page.locator("#everyone-conversations").click({ timeout: 60_000 });
  await expect(page).toHaveURL(/\/conversations\?.*bot=/);
  const rows = page.locator("#conversations li");
  await expect(rows).toHaveCount(2);
  await capture("everyone-conversations", async (each) => {
    await mock(each);
    await each.goto(list());
    await expect(each.locator("#conversations li")).toHaveCount(2, { timeout: 60_000 });
  });

  await page.getByRole("searchbox").fill("mert");
  await expect(rows).toHaveCount(1);
  await expect(rows).toContainText(mert.name);
  await rows.locator("a").focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(new RegExp(`${reading()}$`));

  await expect(page.locator('#conversation [data-from="person"]')).toHaveCount(1);
  await expect(page.locator('#conversation [data-from="bot"] strong')).toHaveText("second");
  await expect(page.locator("#conversation-where")).toContainText(mert.name);
  await expect(page.locator("textarea, [contenteditable=true]")).toHaveCount(0);
  await capture("everyone-conversation", async (each) => {
    await mock(each);
    await each.goto(reading());
    await expect(each.locator("#conversation [data-from]")).toHaveCount(2, { timeout: 60_000 });
  });
});

test("a conversation that was deleted says so and shows nothing", async ({ page }) => {
  await mock(page, { gone: true });
  await page.goto(reading());
  await expect(page.locator("#conversation-gone")).toBeVisible({ timeout: 60_000 });
  await expect(busy(page)).toHaveCount(0);
  await expect(page.locator("#conversation-where")).toHaveCount(0);
});
