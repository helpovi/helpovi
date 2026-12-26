import type { Page } from "@playwright/test";

import { createInvitationToken, newCredentials, signUp } from "../../src/account.ts";
import { unreached } from "../../src/capture.ts";
import { busy } from "../../src/controls.ts";
import { useDevelopmentBots, expect, test } from "../../src/test.ts";

const fixtures = useDevelopmentBots();

// The everyday apps of a Bot's Connections page (/bots/$botId/connections?app=<slug>) with ada of
// the development Hermes. The catalog, the accounts and the sign-in belong to Nous Research, so the
// answers here are made up: a real sign-in would make the machine known there and open an account.

const SIGN_IN = "https://sign-in.example.test/gmail";
const app = (slug: string, name: string, description: string) => ({
  slug,
  name,
  description,
  category: "Communication",
});
const account = {
  id: "c1",
  app: "gmail",
  state: "active",
  label: "office@example.test",
  name: null,
  connectedAt: "2026-10-01T09:00:00Z",
};

/** Answers the procedures of the everyday apps; `outcome` is how the sign-in stands when asked. */
async function standIn(page: Page, outcome: () => string) {
  let connected = false;
  const answer = (name: string, body: () => unknown) =>
    page.route(new RegExp(`/rpc/connections/${name}$`), (route) =>
      route.fulfill({ json: { json: body() } }),
    );
  await page.route(/\/rpc\/connections\/apps(\?.*)?$/, (route) =>
    route.fulfill({
      json: {
        json: {
          available: true,
          apps: [
            app("slack", "Slack", "Read and post messages"),
            app("gmail", "Gmail", "Read, search and send email"),
          ],
          accounts: connected ? [account] : [],
        },
      },
    }),
  );
  await page.route(/\/rpc\/connections\/appTools(\?.*)?$/, (route) =>
    route.fulfill({
      json: {
        json: {
          tools: [
            { name: "Find emails", description: "Searches the mailbox", does: "read" },
            { name: "Send email", description: "Sends an email", does: "change" },
            { name: "Batch", description: "Runs a request", does: "unclassified" },
          ],
        },
      },
    }),
  );
  await answer("connectApp", () => ({
    state: "waiting",
    operationId: "op-1",
    accountId: "c1",
    url: SIGN_IN,
  }));
  await page.route(/\/rpc\/connections\/appSignIn(\?.*)?$/, (route) => {
    const state = outcome();
    connected = state === "connected";
    return route.fulfill({ json: { json: { state } } });
  });
  await page
    .context()
    .route("https://sign-in.example.test/**", (route) =>
      route.fulfill({ contentType: "text/html", body: "<title>Sign in</title>" }),
    );
}

async function open(page: Page, query = "") {
  await page.goto(`/bots/${fixtures.ada}/connections${query}`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(busy(page)).toHaveCount(0, { timeout: 60_000 });
}

const state = (page: Page, phase: string) => page.locator(`[data-app-sign-in="${phase}"]`);

test.describe.configure({ timeout: 300_000 });

test("an owner finds Gmail, reads who carries its data and signs in, and an unclear end is only checked again", async ({
  page,
  capture,
}, info) => {
  let outcome = "unknown";
  await standIn(page, () => outcome);
  await open(page);
  await expect(page.locator("#everyday-apps-asked")).toContainText("Nous Research");
  await page.locator('main input[type="search"]').fill("gmail");
  await page.locator('main a[href$="connections?app=gmail"]').press("Enter");
  await expect(page).toHaveURL(/\?app=gmail$/);
  await expect(page.locator("#app-partner")).toContainText("Nous Research");

  await page.locator("#app-tools").press("Enter");
  await expect(page.locator("[data-app-tools] li")).toHaveCount(3);

  const signIn = page.locator('[data-action="app-sign-in"]');
  const popup = page.waitForEvent("popup");
  await signIn.press("Enter");
  await popup;
  await expect(state(page, "unknown")).toBeVisible({ timeout: 30_000 });
  await expect(signIn, "an unclear end offers no second sign-in").toHaveCount(0);

  outcome = "connected";
  await state(page, "unknown").getByRole("button").first().press("Enter");
  await expect(state(page, "connected")).toBeVisible();
  await expect(page.locator('[data-app-account="c1"]')).toContainText("office@example.test");

  await capture("everyday-app", async (each) => {
    await standIn(each, () => "unknown");
    await open(each, "?app=gmail");
    await expect(each.locator("#app-partner")).toBeVisible();
  });
  unreached(
    info,
    "everyday-app-real-sign-in",
    "a real sign-in makes the machine known to Nous Research and needs a person's own account",
  );
});

test("a member who manages a Bot reads who can use their mailbox before the sign-in, and takes it off", async ({
  browser,
  stack,
  owner,
}) => {
  const { cookies } = await owner.session();
  const person = newCredentials(`Smoke mailbox ${Date.now().toString(36)}`);
  const rights = { message: true, share: false, assign: true, manage: true };
  const bots = [{ botId: fixtures.ada, rights }];
  const token = await createInvitationToken(stack, cookies, person.name, bots);
  const member = await signUp(stack, person, token);
  const context = await browser.newContext({
    baseURL: stack.web,
    serviceWorkers: "block",
    storageState: { cookies: member, origins: [] },
  });
  try {
    const page = await context.newPage();
    let outcome = "unknown";
    let removed = false;
    await standIn(page, () => outcome);
    await page.route(/\/rpc\/connections\/ownMailboxes(\?.*)?$/, (route) => {
      const mailboxes = outcome === "connected" && !removed ? [account] : [];
      return route.fulfill({ json: { json: { mailboxes, unread: false } } });
    });
    await page.route(/\/rpc\/connections\/removeOwnMailbox$/, (route) => {
      removed = true;
      return route.fulfill({ json: { json: { removed: true } } });
    });

    await open(page);
    await expect(page.locator('main a[href$="?app=slack"]'), "only the mail app").toHaveCount(0);
    await page.locator('main a[href$="connections?app=gmail"]').press("Enter");
    const connect = page.locator('[data-action="own-mailbox"]');
    const consent = page.locator('[data-own-mailbox="new"]');
    await connect.press("Enter");
    await expect(consent.getByRole("heading")).toBeVisible();
    await consent.locator('[data-action="own-mailbox-leave"]').press("Enter");
    await expect(consent).toHaveCount(0);

    await connect.press("Enter");
    await page.locator("#own-mailbox-name").fill("mine");
    const popup = page.waitForEvent("popup");
    const asked = page.waitForRequest(/\/rpc\/connections\/connectApp$/);
    outcome = "connected";
    await consent.locator('[data-action="own-mailbox-go"]').press("Enter");
    await popup;
    expect((await asked).postDataJSON()).toMatchObject({
      json: { app: "gmail", name: "mine", knowsShared: true },
    });
    await expect(state(page, "connected")).toBeVisible({ timeout: 30_000 });

    await page.goto("/settings/writing");
    const row = page.locator('[data-own-mailbox-row="c1"]');
    await expect(row).toContainText("office@example.test", { timeout: 60_000 });
    await row.getByRole("button").press("Enter");
    await row.locator('[data-action="remove-account"]').press("Enter");
    await expect(row).toHaveCount(0);
  } finally {
    await context.close();
  }
});
