import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

import { copyAt, newerCopy } from "./newest-copy.ts";

test("an old copy finds the newer installed app, and never another app", (t) => {
  const folder = mkdtempSync(join(tmpdir(), "novogent-copy-"));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  const place = (name: string, id: string, version: string) => {
    const path = join(folder, name);
    mkdirSync(join(path, "Contents"), { recursive: true });
    writeFileSync(
      join(path, "Contents", "Info.plist"),
      `<dict>\n<key>CFBundleIdentifier</key>\n<string>${id}</string>\n<key>CFBundleShortVersionString</key>\n<string>${version}</string>\n</dict>`,
    );
    return copyAt(path, "com.example.app");
  };
  const installed = place("Installed.app", "com.example.app", "0.1.0");
  const other = place("Other.app", "com.example.other", "9.0.0");
  assert.equal(other, null);
  assert.equal(copyAt(join(folder, "Missing.app"), "com.example.app"), null);

  const running = (version: string) => ({ path: "/backup/Novogent.app", version });
  assert.deepEqual(newerCopy(running("0.0.7"), [other, installed]), installed);
  // The same version or a newer one stays: a new download opened before it is installed runs.
  assert.equal(newerCopy(running("0.1.0"), [installed]), null);
  assert.equal(newerCopy(running("0.2.0"), [installed, null]), null);
});
