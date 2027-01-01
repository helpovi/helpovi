import assert from "node:assert/strict";
import { test } from "node:test";

import { asksAgain, readLockAfter } from "./lock-after.ts";

test("a short absence does not ask, a long one and a clock set back do", () => {
  assert.equal(asksAgain(1_000, 30_999, 30), false);
  assert.equal(asksAgain(1_000, 31_000, 30), true);
  assert.equal(asksAgain(1_000, 1_000, 0), true);
  assert.equal(asksAgain(1_000, 500, 300), true);
});

test("a stored choice is kept, anything else is the usual time", () => {
  assert.equal(readLockAfter("0"), 0);
  assert.equal(readLockAfter("300"), 300);
  assert.equal(readLockAfter(null), 30);
  assert.equal(readLockAfter("7"), 30);
});
