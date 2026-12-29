import type { Page } from "@playwright/test";

import { busy } from "../../src/controls.ts";
import { expect, test, useDevelopmentBots } from "../../src/test.ts";

// The company's plugin page over Hermes's own catalog. Nothing is installed: an install downloads
// other people's code, so the spec answers the install call itself with Hermes's refusal and checks
// that the person reads why.

const fixtures = useDevelopmentBots();
const cards = (page: Page) => page.locator("[data-catalog-plugin]");

test.describe.configure({ timeout: 600_000 });

async function open(page: Page, query = ""): Promise<void> {
  await page.goto(`/company/plugins${query}`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(busy(page)).toHaveCount(0, { timeout: 120_000 });
}

test("an owner searches the catalog, opens a plugin from a Bot's page and reads why it was refused", async ({
  page,
  capture,
}) => {
  await page.goto(`/bots/${fixtures.ada}/abilities`);
  await page.locator("#find-plugins").click({ timeout: 120_000 });
  await expect(page).toHaveURL(new RegExp(`/company/plugins\\?bot=`));
  await expect(cards(page).first()).toBeVisible({ timeout: 120_000 });
  const shown = await cards(page).count();
  await page.locator("[data-action=more-plugins]").click();
  await expect.poll(() => cards(page).count(), { timeout: 30_000 }).toBeGreaterThan(shown);
  await capture("plugin-catalog", (each) => open(each));

  await page.locator("#plugin-search").fill("spotify");
  await expect(page).toHaveURL(/q=spotify/);
  await expect(page.locator('[data-catalog-plugin="spotify"]')).toBeVisible({ timeout: 30_000 });
  await page.locator("#plugin-search").fill("qzxvkw");
  await expect(cards(page)).toHaveCount(0, { timeout: 30_000 });

  const job = "00000000-0000-4000-8000-000000000000";
  await page.route(/\/rpc\/abilities\/pluginInstall$/, (route) =>
    route.fulfill({ json: { json: { job } } }),
  );
  await page.route(/\/rpc\/abilities\/pluginInstallState/, (route) =>
    route.fulfill({ json: { json: { state: "failed", why: "It reads your keys." } } }),
  );
  const detail = async (each: Page) => {
    await open(each, `?plugin=spotify&bot=${fixtures.ada}`);
    await expect(each.locator(`#plugin-bot-${fixtures.ada.replace("~", "\\~")}`)).toBeVisible({
      timeout: 60_000,
    });
  };
  await detail(page);
  await capture("plugin-detail", detail);
  await page.locator("#plugin-all-bots").getByRole("switch").click();
  // Every Bot was asked for, so more than one says why.
  const refusals = page
    .locator("dialog")
    .getByRole("alert")
    .filter({ hasText: "It reads your keys." });
  await expect(refusals.nth(1)).toBeVisible({ timeout: 30_000 });
  await expect(page.locator("#plugin-all-bots").getByRole("switch")).not.toBeChecked();

  const later = page.locator("#plugin-new-bots").getByRole("switch");
  const saved = page.waitForResponse(/\/rpc\/plugins\/setForNewBots$/);
  await later.click();
  expect((await saved).ok()).toBe(true);
  await detail(page);
  await expect(later).toBeChecked({ timeout: 30_000 });
  await later.click();
  await expect(later).not.toBeChecked();

  // Several Bots are marked first and asked for together.
  const asked: string[] = [];
  page.on("request", (request) => {
    if (request.url().endsWith("/rpc/abilities/pluginInstall"))
      asked.push(request.postData() ?? "");
  });
  await page.locator("[data-action=pick-plugin-bots]").click();
  await page.locator(`[data-member="${fixtures.ada}"]`).check({ force: true });
  await page.locator("[data-action=apply-plugin-bots]").click();
  await expect.poll(() => asked.length).toBe(1);
  expect(asked[0]).toContain(fixtures.ada);
});

test("the Installed list switches between Bots' plugins and opens a plugin's options", async ({
  page,
  capture,
}) => {
  const installed = async (each: Page) => {
    await open(each, "?view=installed");
    await expect(each.locator("#installed-plugins")).toBeVisible({ timeout: 60_000 });
  };
  await installed(page);
  await capture("plugins-installed", installed);
  await page.locator("[data-action=plugin-options]").first().click();
  await expect(page.locator("[data-plugin-sheet]")).toBeVisible();
});
