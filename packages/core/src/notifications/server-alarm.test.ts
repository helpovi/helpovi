import assert from "node:assert/strict";
import { test } from "node:test";

import type { ServerAlarm } from "@novogent/api/schemas/server-alarm";

import { alarmStanding, touchedRoutines } from "./server-alarm.ts";

const alarm: ServerAlarm = {
  on: false,
  phones: 1,
  service: "ready",
  sleeps: false,
  armed: false,
};

test("the alarm says what it lacks before it says whether it is on", () => {
  assert.equal(alarmStanding(alarm), "off");
  assert.equal(alarmStanding({ ...alarm, on: true }), "starting");
  assert.equal(alarmStanding({ ...alarm, on: true, armed: true }), "on");
  assert.equal(alarmStanding({ ...alarm, on: true, service: "missing" }), "missing");
  assert.equal(alarmStanding({ ...alarm, phones: 0, service: null }), "noPhone");
  assert.equal(alarmStanding({ ...alarm, phones: 0, service: null, sleeps: true }), "sleeps");
});

test("an outage names the routines that were due in it, each once", () => {
  const run = (routineId: string, outcome: "missed" | "ok", dueAt?: number) => ({
    botId: "ada",
    routineId,
    routine: routineId,
    outcome,
    dueAt,
  });
  const runs = [
    run("mail", "ok", 150),
    run("mail", "missed", 120),
    run("report", "ok", 180),
    run("night", "missed", 90),
    run("noon", "ok"),
  ];
  const { missed, late } = touchedRoutines(runs, { kind: "off", from: 100, to: 200 });
  assert.deepEqual(
    [missed, late].map((list) => list.map((each) => each.routine)),
    [["mail"], ["report"]],
  );
  assert.deepEqual(touchedRoutines(runs, { kind: "cut", from: 100, to: 200 }), {
    missed: [],
    late: [],
  });
});
