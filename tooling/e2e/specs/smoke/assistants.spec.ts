import { createHash, randomBytes } from "node:crypto";

import type { Page } from "@playwright/test";

import { rpc } from "../../src/account.ts";
import { unreached } from "../../src/capture.ts";
import { expect, test } from "../../src/test.ts";

// An outside assistant as the run's owner: Settings gives the address, an assistant registers and
// sends its person to the consent page as an MCP client does, the person allows it, and Settings
// then lists it and ends it. The assistant's own site is a stand-in the page never leaves the
// machine for. Elements are found by id, name and data attributes, never by translated text.

test.describe.configure({ mode: "serial" });

const ACT = { timeout: 30_000 };
const SITE = "assistant.example.test";
const REDIRECT = `https://${SITE}/callback`;
const NAME = "Smoke assistant";

const address = (page: Page) => page.locator("#assistant-address [data-address]");
const connected = (page: Page) => page.locator('[data-action="disconnect-assistant"]');

async function open(page: Page): Promise<void> {
  await page.goto("/settings/assistants");
  await expect(address(page)).toBeVisible({ timeout: 60_000 });
}

/** Registers an assistant for `mcp` and returns the address it sends its person to. */
async function requestFor(mcp: string): Promise<string> {
  const service = `${new URL(mcp).origin}/api/auth/oauth2`;
  const registered = await fetch(`${service}/register`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      client_name: NAME,
      redirect_uris: [REDIRECT],
      grant_types: ["authorization_code", "refresh_token"],
      response_types: ["code"],
      token_endpoint_auth_method: "none",
    }),
  });
  expect(registered.status, "an assistant registers itself").toBe(201);
  const { client_id: clientId } = (await registered.json()) as { client_id: string };
  const asked = new URLSearchParams({
    response_type: "code",
    client_id: clientId,
    redirect_uri: REDIRECT,
    scope: "helpovi offline_access",
    state: randomBytes(8).toString("hex"),
    code_challenge: createHash("sha256").update(randomBytes(32)).digest("base64url"),
    code_challenge_method: "S256",
    resource: mcp,
  });
  return `${service}/authorize?${asked.toString()}`;
}

/** Answers the assistant's own site, where the person lands after they chose. */
const standIn = (page: Page) =>
  page.route(`https://${SITE}/**`, (route) =>
    route.fulfill({ contentType: "text/html", body: "<title>assistant</title>" }),
  );

test("a person allows an assistant on the consent page, then ends it in Settings", async ({
  page,
  capture,
  stack,
  owner,
}, info) => {
  const { cookies } = await owner.session();
  // An earlier run that stopped half way leaves its assistant connected.
  const before = (await rpc(stack, "assistants/list", undefined, cookies)) as {
    assistants: { clientId: string }[];
  };
  for (const { clientId } of before.assistants)
    await rpc(stack, "assistants/disconnect", { clientId }, cookies);

  await page.goto("/settings");
  await page.locator('a[href="/settings/assistants"]').first().click(ACT);
  await expect(address(page)).toBeVisible({ timeout: 60_000 });
  const mcp = (await address(page).innerText()).trim();
  expect(mcp, "the address of the page being read").toBe(`${stack.web}/mcp`);
  // The stack has no https address, which the page says with the way to set one up.
  await expect(page.locator("#assistant-no-address")).toBeVisible();
  await expect(
    page.locator('#assistant-no-address a[href="/settings/remote-access"]'),
  ).toBeVisible();
  await expect(page.locator("#assistants-empty")).toBeVisible();
  await capture("assistants-empty", open);
  unreached(info, "assistants-outside-address", "the stack has no https address");

  await standIn(page);
  await page.goto(await requestFor(mcp));
  await expect(page.locator("#assistant-return")).toContainText(SITE, { timeout: 60_000 });
  await expect(page.locator("main")).toContainText(NAME);
  const consent = page.url();
  await capture("assistant-consent", async (each) => {
    await each.goto(consent);
    await expect(each.locator("#assistant-return")).toBeVisible({ timeout: 60_000 });
  });
  // Allow takes a press only once the window has been in front for a moment.
  const allow = page.locator('button[name="approve"]');
  await expect(allow).toBeEnabled({ timeout: 10_000 });
  await allow.focus();
  await page.keyboard.press("Enter");
  await page.waitForURL((url) => url.host === SITE, ACT);
  const back = new URL(page.url());
  expect(back.searchParams.get("code"), "the assistant gets its code").toBeTruthy();
  expect(back.searchParams.get("iss")).toBe(`${stack.web}/api/auth`);

  await open(page);
  await expect(connected(page)).toHaveCount(1);
  await expect(page.locator("main")).toContainText(NAME);
  await expect(page.locator("main")).toContainText(SITE);
  await capture("assistants-connected", async (each) => {
    await open(each);
    await expect(connected(each)).toHaveCount(1);
  });
  await connected(page).click(ACT);
  await expect(page.locator("#assistants-empty")).toBeVisible(ACT);
});

test.describe("a signed-out person", () => {
  test.use({ session: "signed-out" });

  test("signs in first, reads the request and declines it", async ({
    page,
    capture,
    stack,
    owner,
  }) => {
    await standIn(page);
    const request = await requestFor(`${stack.web}/mcp`);
    await page.goto(request);
    await expect(page.locator("#password")).toBeVisible({ timeout: 60_000 });
    await capture("assistant-sign-in", async (each) => {
      await each.goto(request);
      await expect(each.locator("#password")).toBeVisible({ timeout: 60_000 });
    });
    await page.locator("#email").fill(owner.email);
    await page.locator("#password").fill(owner.password);
    await page.locator("#password").press("Enter");
    await expect(page.locator("#assistant-return")).toContainText(SITE, { timeout: 60_000 });
    await page.locator('button[name="deny"]').click(ACT);
    await page.waitForURL((url) => url.host === SITE, ACT);
    const back = new URL(page.url());
    expect(back.searchParams.get("error")).toBe("access_denied");
    expect(back.searchParams.get("code")).toBeNull();

    // The page opened without an assistant's request has nothing to approve.
    await page.goto("/assistant");
    await expect(page.locator('[data-outcome="nothing"]')).toBeVisible(ACT);
    await capture("assistant-nothing", async (each) => {
      await each.goto("/assistant");
      await expect(each.locator('[data-outcome="nothing"]')).toBeVisible({ timeout: 60_000 });
    });
  });
});
