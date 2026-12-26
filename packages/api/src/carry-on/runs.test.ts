import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";

import { botAction } from "@novogent/db/schema/actions";
import { wentOn } from "@novogent/db/schema/carry-on";
import { createTestDatabase, type TestDatabase } from "@novogent/db/testing";

import type { RoutineRun } from "../schemas/routines";
import { runBefore, withWentOn } from "./run-note";
import { RunFollower } from "./runs";

const NOW = Date.UTC(2026, 11, 2, 9);
const MINUTE = 60_000;

let store: TestDatabase;
let run: RoutineRun;
let goesOn: boolean | null;
let started: number;
/** Whether the routine is still on once the model answered. */
let status: "on" | "paused";
let follower: RunFollower;

const runAt = (id: string, endedAt: number, output: string): RoutineRun => ({
  id,
  startedAt: endedAt - MINUTE,
  endedAt,
  outcome: "ok",
  output,
  reason: null,
  decisions: [],
});

const routine = () => ({
  botId: "ada",
  id: "job1",
  status,
  running: false,
  lastRun: { at: run.endedAt ?? 0, outcome: "ok" as const },
  reportsTo: null,
  check: null,
  watch: null,
  onlyAfterChanges: false,
});

beforeEach(() => {
  store = createTestDatabase();
  goesOn = true;
  started = 0;
  status = "on";
  follower = new RunFollower({
    db: store.db,
    newest: async () => run,
    canStart: async () => true,
    ended: async () => ({ goesOn, open: ["Write the summary"] }),
    current: async () => routine(),
    start: async () => void (started += 1),
  });
});
afterEach(() => store.close());

test("a run that only announced its next step gets one further run, which is told of it once", async () => {
  run = runAt("run-1", NOW, "Şimdi raporu hazırlıyorum.");
  await follower.look(routine(), NOW + 1000);
  assert.equal(started, 0, "its records may still be on their way");
  await follower.look(routine(), NOW + MINUTE);
  assert.equal(started, 1);

  const next = { botId: "ada", routineId: "job1", session: "run-2" };
  const told = await runBefore(store.db, next, NOW + 2 * MINUTE);
  assert.match(told?.text ?? "", /Şimdi raporu hazırlıyorum/);
  assert.match(told?.text ?? "", /Write the summary/);
  assert.equal(told?.startedAt, NOW - MINUTE);
  const later = { ...next, session: "run-3" };
  assert.equal(await runBefore(store.db, later, NOW + 3 * MINUTE), null);

  run = runAt("run-2", NOW + 4 * MINUTE, "Şimdi raporu hazırlıyorum.");
  await follower.look(routine(), NOW + 5 * MINUTE);
  assert.equal(started, 1, "the further run gets none of its own");
  assert.deepEqual(
    (await withWentOn(store.db, [{ id: "run-1" }, { id: "run-2" }])).map((each) => each.wentOn),
    [undefined, true],
  );
});

test("a finished run, a question and work handed over start nothing", async () => {
  goesOn = false;
  run = runAt("run-1", NOW, "The report is ready.");
  await follower.look(routine(), NOW + MINUTE);
  goesOn = true;
  run = runAt("run-2", NOW + MINUTE, "Raporu göndereyim mi?");
  await follower.look(routine(), NOW + 2 * MINUTE);
  run = runAt("run-3", NOW + 2 * MINUTE, "Bora writes it now.");
  await store.db.insert(botAction).values({
    id: "a1",
    botId: "ada",
    tool: "assign_work",
    outcome: "ok",
    summary: "title: Report",
    durationMs: 5,
    session: "run-3",
    unattended: true,
    at: new Date(NOW + 2 * MINUTE - 1000),
  });
  await follower.look(routine(), NOW + 3 * MINUTE);
  assert.equal(started, 0);
});

test("a routine a person paused while the model was asked is not run again", async () => {
  run = runAt("run-1", NOW, "Şimdi raporu hazırlıyorum.");
  const seen = routine();
  status = "paused";
  await follower.look(seen, NOW + MINUTE);
  assert.equal(started, 0);
  assert.equal((await store.db.select().from(wentOn)).length, 0);
});
