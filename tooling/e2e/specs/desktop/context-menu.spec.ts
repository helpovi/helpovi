import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { ElectronApplication } from "@playwright/test";

import { expect, test } from "../../src/test.ts";
import { desktopLauncher, prepareDesktop } from "./launcher.ts";

// The right-click menu of the desktop app. The system draws it outside the page, where no test
// reaches, so the spec keeps what the app hands the system instead of opening it.

/** The words of every menu opened so far. */
const menus = (app: ElectronApplication) =>
  app.evaluate(() => [...((globalThis as { helpoviMenus?: string[][] }).helpoviMenus ?? [])]);

test("a field opens the editing menu, and a page's own menu keeps its press", async () => {
  test.setTimeout(180_000);
  const scratch = mkdtempSync(join(tmpdir(), "helpovi-desktop-e2e-"));
  const session = await prepareDesktop();
  try {
    const app = await desktopLauncher(session, scratch)(join(scratch, "data"), "en");
    try {
      const page = await app.firstWindow();
      await app.evaluate(({ Menu }) => {
        const opened: string[][] = [];
        Object.assign(globalThis, { helpoviMenus: opened });
        Menu.prototype.popup = function popup(this: Electron.Menu) {
          opened.push(this.items.map((item) => item.label).filter(Boolean));
        };
      });
      const field = page.getByRole("textbox").first();
      await expect(field).toBeVisible({ timeout: 60_000 });
      await field.click({ button: "right" });
      await expect.poll(() => menus(app)).toEqual([["Cut", "Copy", "Paste", "Select all"]]);
      await page.evaluate(() =>
        document.addEventListener("contextmenu", (event) => event.preventDefault(), { once: true }),
      );
      await field.click({ button: "right" });
      // The press after it, which nothing cancels, shows that the one before opened none.
      await field.click({ button: "right" });
      await expect.poll(async () => (await menus(app)).length).toBe(2);
    } finally {
      await app.close();
    }
  } finally {
    await session.stop();
    rmSync(scratch, { recursive: true, force: true });
  }
});
