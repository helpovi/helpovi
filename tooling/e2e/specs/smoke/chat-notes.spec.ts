import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";

import { settleChat } from "../../src/chat.ts";
import { devHermesHome } from "../../src/paths.ts";
import { useDevelopmentBots, expect, test } from "../../src/test.ts";

const fixtures = useDevelopmentBots();

/**
 * Makes the stored message begin with the summary, as a context engine leaves it: Hermes joins the
 * person's message onto the engine's, which no author's label opens.
 */
function dropLabel(tag: string) {
  const db = new DatabaseSync(join(devHermesHome, "state.db"));
  try {
    db.exec("PRAGMA busy_timeout = 5000");
    const { changes } = db
      .prepare(
        "UPDATE messages SET content = substr(content, instr(content, '[Session Arc')) WHERE role = 'user' AND content LIKE ?",
      )
      .run(`%The lamps of ${tag}%`);
    expect(changes).toBe(1);
  } finally {
    db.close();
  }
}

test("a summary and what the Bot learned are one line each, read in full in the side panel", async ({
  page,
  capture,
}) => {
  const tag = String(Date.now());
  await page.setViewportSize({ width: 390, height: 844 });
  await settleChat(page, fixtures.main);
  const log = page.getByRole("log");
  const skill = `smoke-panel-${tag}`;
  await page
    .locator("#composer")
    .fill(
      [
        "[Session Arc Summary (d1, node 5)]",
        "## Current focus",
        "",
        `The lamps of ${tag}`,
        "[Expand for details: lcm_expand(5)]",
        "",
        `Note this down [[scenario: learn ${skill}]]`,
      ].join("\n"),
    );
  await page.locator("#composer").press("Enter");
  await expect(log.locator("article").last()).toContainText(`I wrote down ${skill}.`, {
    timeout: 120_000,
  });
  dropLabel(tag);
  await page.reload();

  const summary = log.locator("button[data-compaction]").last();
  await expect(summary).toBeVisible({ timeout: 60_000 });
  await expect(log).not.toContainText(`The lamps of ${tag}`);
  await expect(log.getByText(/^Note this down/).last()).toBeVisible();
  await summary.click();
  const note = page.locator("[data-panel-note]");
  await expect(note.getByRole("heading", { name: "Current focus" })).toBeVisible();
  await expect(note).toContainText(`The lamps of ${tag}`);
  await note.locator("[data-panel-back]").click();
  await page.locator("[data-close-panel]").click();

  await log.locator("button[data-learned]").last().click();
  const learned = page.locator(`[data-note-skill="${skill}"]`);
  await expect(learned).toContainText("Check the covers before a print run.", { timeout: 60_000 });
  await expect(learned.getByRole("link")).toHaveAttribute("href", new RegExp(`skill=${skill}`));
  await capture("chat-notes", async (each) => {
    await each.goto(`/bots/${fixtures.main}`);
    await each.locator("button[data-compaction]").last().click({ timeout: 60_000 });
    await expect(each.locator("[data-panel-note]")).toContainText(`The lamps of ${tag}`);
  });
});
