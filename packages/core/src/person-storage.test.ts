import assert from "node:assert/strict";
import { test } from "node:test";

import { keepStorageFor } from "./person-storage.ts";

test("what one person left on a device is gone for the next and there for them again", () => {
  const held = new Map<string, string>();
  const storage = {
    get length() {
      return held.size;
    },
    key: (index: number) => [...held.keys()][index] ?? null,
    getItem: (key: string) => held.get(key) ?? null,
    setItem: (key: string, value: string) => void held.set(key, value),
    removeItem: (key: string) => void held.delete(key),
  };
  keepStorageFor(storage, "ada");
  held.set("helpovi:draft:b~1", "My raise");
  held.set("helpovi:spoken:b~1", "[]");
  held.set("helpovi:palette-recent", "[]");
  held.set("helpovi:appearance", "dark");
  keepStorageFor(storage, "ada");
  assert.equal(held.get("helpovi:draft:b~1"), "My raise");
  keepStorageFor(storage, "mert");
  assert.deepEqual([...held.keys()], ["helpovi:person", "helpovi:appearance"]);
});
