import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { type Page } from "@playwright/test";

import { rpc } from "../../src/account.ts";
import { workingFolder } from "../../src/files.ts";
import { expect, test, useDevelopmentBots } from "../../src/test.ts";

// What a person typed into a page and did not save is there when they come back from another page,
// and gone once they drop it.

const bots = useDevelopmentBots();

test.describe.configure({ timeout: 240_000 });
test.use({ viewport: { width: 1280, height: 844 } });

/** Moves to the board and back inside the app, without loading it again. */
async function lookAway(page: Page) {
  await page.locator('nav a[href="/board"]').first().click();
  await expect(page).toHaveURL(/\/board$/);
  await page.goBack();
}

test("text typed into a page survives a look at another page", async ({ page }) => {
  await page.goto("/settings/writing");
  const style = page.locator('textarea[name="writing-style"]');
  await style.fill("Short sentences.", { timeout: 60_000 });
  await lookAway(page);
  await expect(style).toHaveValue("Short sentences.");
  await page.locator("form", { has: style }).locator('button[type="submit"]').click();
  await expect(
    page.locator("form", { has: style }).locator('button[type="submit"]'),
  ).toBeDisabled();
  await expect(style).toHaveValue("Short sentences.");

  await page.goto("/company/policy");
  const spend = page.locator('input[name="spend"]');
  const saved = await spend.inputValue({ timeout: 60_000 });
  await spend.fill("321");
  await lookAway(page);
  await expect(spend).toHaveValue("321");
  await page.locator('[data-action="discard-policy"]').click();
  await expect(spend).toHaveValue(saved);
  await lookAway(page);
  await expect(spend).toHaveValue(saved);

  await page.goto(`/bots/${bots.ada}/about`);
  const wishes = page.locator('textarea[name="bot-wishes"]');
  await wishes.fill("Tell me about late invoices", { timeout: 60_000 });
  await lookAway(page);
  await expect(wishes).toHaveValue("Tell me about late invoices");
});

test("a new task is there again after Escape, and gone once cleared", async ({ page }) => {
  await page.goto("/board");
  const add = page.locator('[data-action="add-card"]').first();
  const title = page.locator('dialog[open] [name="title"]');
  await add.click({ timeout: 60_000 });
  await expect(page.locator("[data-kept]")).toHaveCount(0);
  await title.fill("Order the chairs");
  await page.keyboard.press("Escape");
  await expect(title).toHaveCount(0);
  await add.click();
  await expect(title).toHaveValue("Order the chairs");
  await page.locator('[data-action="discard-kept"]').click();
  await expect(title).toHaveValue("");
  await expect(page.locator("[data-kept]")).toHaveCount(0);
});

test("an edit of a card stays when its sheet closes, around what was saved meanwhile", async ({
  page,
  stack,
  owner,
}) => {
  const { cookies } = await owner.session();
  const { id } = (await rpc(
    stack,
    "board/create",
    { title: "Order the desks", body: "", botId: null, goalMode: false },
    cookies,
  )) as { id: string };
  await page.goto(`/board/${id}`);
  const edit = page.locator('[data-action="edit-card"]').first();
  const details = page.locator("dialog[open] textarea").first();
  await edit.click({ timeout: 60_000 });
  await details.fill("Six of them");
  await page.keyboard.press("Escape");
  await rpc(stack, "board/edit", { id, title: "Order the oak desks" }, cookies);
  await expect(page.getByRole("heading", { name: "Order the oak desks" })).toBeVisible({
    timeout: 30_000,
  });
  await edit.click();
  await expect(details).toHaveValue("Six of them");
  await expect(page.locator("dialog[open] input").first()).toHaveValue("Order the oak desks");
  await page.locator('[data-action="save-card"]').click();
  await expect(details).toHaveCount(0);
  await edit.click();
  await expect(page.locator("[data-kept]")).toHaveCount(0);
});

test("a group's notes and a file being edited are open again with what was typed", async ({
  page,
  stack,
  owner,
}) => {
  const { cookies } = await owner.session();
  const tag = crypto.randomUUID().slice(0, 6);
  const { id } = (await rpc(
    stack,
    "groups/create",
    { name: `Unsaved ${tag}`, botIds: [bots.ada, bots.bora] },
    cookies,
  )) as { id: string };
  await page.goto(`/groups/${id}?view=notes`);
  await page.locator('[data-action="edit-notes"]').click({ timeout: 60_000 });
  const notes = page.locator("#group-notes-editor");
  await notes.fill("Friday it is");
  await lookAway(page);
  await expect(notes).toHaveValue("Friday it is");
  await page.locator('[data-action="save-notes"]').click();
  await expect(page.locator("[data-group-notes]")).toContainText("Friday it is");
  await lookAway(page);
  await expect(page.locator("[data-group-notes]")).toContainText("Friday it is");
  await expect(notes).toHaveCount(0);

  const folder = `unsaved-${tag}`;
  mkdirSync(join(workingFolder(), folder), { recursive: true });
  writeFileSync(join(workingFolder(), folder, "note.txt"), "First\n");
  await page.goto(`/files/view?path=${encodeURIComponent(`${folder}/note.txt`)}`);
  await page.locator('[data-action="edit"]').click({ timeout: 60_000 });
  const file = page.locator("#file-editor");
  await expect(file).toHaveValue("First\n", { timeout: 30_000 });
  await file.fill("Second\n");
  await lookAway(page);
  await expect(file).toHaveValue("Second\n");
  await page.locator('[data-action="cancel-edit"]').click();
  await lookAway(page);
  await expect(page.locator('[data-action="edit"]')).toBeVisible({ timeout: 30_000 });
  await expect(file).toHaveCount(0);
});
