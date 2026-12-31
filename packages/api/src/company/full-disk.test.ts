import assert from "node:assert/strict";
import { test } from "node:test";

import { FullDiskDesk } from "./full-disk";

function desk() {
  let now = 1_000;
  let disk: Parameters<typeof set>[0] = { pressure: "ok", freeMb: 9_000, totalMb: 40_000 };
  function set(next: {
    pressure: "ok" | "elevated" | "critical" | "unknown";
    freeMb: number | null;
    totalMb: number | null;
  }) {
    disk = next;
  }
  const kept = new FullDiskDesk(
    async () => disk,
    () => now,
  );
  let heard = 0;
  kept.subscribe(() => (heard += 1));
  const look = async (pressure: typeof disk.pressure, freeMb: number | null) => {
    set({ pressure, freeMb, totalMb: 40_000 });
    now += 11 * 60_000;
    await kept.look();
    return kept.current();
  };
  return { look, heard: () => heard, now: () => now };
}

test("the warning begins once, is new when it gets worse and ends only with real room", async () => {
  const { look, heard } = desk();
  assert.equal(await look("ok", 9_000), null);
  assert.equal(heard(), 0);

  const low = await look("elevated", 4_000);
  assert.equal(low?.level, "elevated");
  assert.equal((await look("elevated", 3_900))?.since, low?.since);
  assert.equal((await look("ok", 4_100))?.since, low?.since, "a little room ends nothing");

  const worse = await look("critical", 200);
  assert.equal(worse?.level, "critical");
  assert.notEqual(worse?.since, low?.since);
  assert.equal(await look("ok", 12_000), null);
});

test("a reading Hermes could not take neither begins nor ends a warning", async () => {
  const { look } = desk();
  assert.equal(await look("unknown", null), null);
  await look("critical", 200);
  assert.equal((await look("unknown", null))?.level, "critical");
});
