import assert from "node:assert/strict";
import { test } from "node:test";

import type { MemoryCause, MemoryStanding } from "../schemas/missing-parts";
import { MemorySilence } from "./silence";

const settled = () => new Promise((resolve) => setImmediate(resolve));

test("one recall that was too slow is no outage while memory answers", async () => {
  const silence = new MemorySilence(async () => null);
  const heard: MemoryStanding[] = [];
  silence.subscribe("ada", (standing) => heard.push(standing));
  silence.recalled("ada", false);
  await settled();
  assert.deepEqual(heard, []);
  assert.equal(silence.missed("ada", 0), false);
});

test("an outage is told once and ends by itself when memory answers again", async () => {
  let cause: MemoryCause | null = "stopped";
  let now = 1_000;
  const silence = new MemorySilence(
    async () => cause,
    () => now,
  );
  const heard: MemoryStanding[] = [];
  silence.subscribe("ada", (standing) => heard.push(standing));
  silence.recalled("ada", false);
  assert.equal(silence.missed("ada", 500), null, "nothing is said before memory was asked again");
  await settled();
  now = 2_000;
  silence.recalled("bora", false);
  await silence.look();
  assert.deepEqual(heard, [{ since: 1_000, cause: "stopped", lost: null }]);
  assert.equal(silence.missed("ada", 500), true);
  assert.equal(silence.missed("ada", 1_500), null);
  cause = "slow";
  assert.deepEqual(await silence.current(null), { since: 1_000, cause: "slow" });
  assert.deepEqual(heard.at(-1), { since: 1_000, cause: "slow", lost: null });
  cause = null;
  await silence.look();
  assert.deepEqual(heard.at(-1), { since: null, lost: null });
  assert.equal(silence.missed("ada", 500), false);
});

test("a page that finds only failed calls asks memory itself before it says so", async () => {
  let cause: MemoryCause | null = null;
  const silence = new MemorySilence(async () => cause);
  assert.equal(await silence.current(500), null);
  cause = "credit";
  assert.deepEqual(await silence.current(500), { since: 500, cause: "credit" });
  assert.equal(silence.standing("ada").cause, "credit", "the chats say the same");
});

test("a turn taken in time is not lost; one the provider gave up is told to its Bot alone", async () => {
  let now = 0;
  const silence = new MemorySilence(
    async () => null,
    () => now,
  );
  silence.brought("ada", "kept", "again");
  silence.brought("ada", "kept", "taken");
  silence.brought("bora", "dropped", "again");
  silence.brought("cem", "timed-out", "unsure");
  assert.deepEqual(silence.standing("cem"), { since: null, lost: 0, unsure: true });
  now = 15 * 60_000;
  await silence.look();
  assert.equal(silence.standing("ada").lost, null);
  silence.brought("bora", "later", "unsure");
  assert.deepEqual(silence.standing("bora"), { since: null, lost: now });
});
