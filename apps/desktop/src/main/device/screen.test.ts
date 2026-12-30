import assert from "node:assert/strict";
import { chmodSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { test } from "node:test";

import { screenDriverFolder } from "./screen";

test("the screen driver is found where a command sees it or where its installer puts it", (t) => {
  const root = mkdtempSync(join(tmpdir(), "helpovi-screen-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const onPath = join(root, "path");
  const usual = join(root, "usual");
  const empty = join(root, "empty");
  for (const folder of [onPath, usual, empty]) mkdirSync(folder);
  const put = (folder: string, mode: number) => {
    writeFileSync(join(folder, "cua-driver"), "");
    chmodSync(join(folder, "cua-driver"), mode);
  };
  assert.equal(screenDriverFolder(`${empty}${delimiter}`, [usual]), null);
  // A file nobody can run is no driver.
  put(usual, 0o644);
  assert.equal(screenDriverFolder(empty, [usual]), null);
  put(usual, 0o755);
  assert.equal(screenDriverFolder(empty, [usual]), usual);
  put(onPath, 0o755);
  assert.equal(screenDriverFolder(`${empty}${delimiter}${onPath}`, [usual]), onPath);
});
