import assert from "node:assert/strict";
import { test } from "node:test";

import { HermesHub } from "@novogent/hermes";

import { controlBudget } from "./budget-actions";

/** A Hermes with one routine that a stop turned off, whose time passed an hour ago. */
function hubWith(schedule: { kind: string; expr?: string; run_at?: string }) {
  const hub = new HermesHub({ install: { home: "unused", bin: "unused", agentDir: "unused" } });
  const job = {
    id: "r1",
    profile: "ada",
    schedule,
    enabled: false,
    next_run_at: new Date(Date.now() - 3_600_000).toISOString(),
  };
  const asked: string[] = [];
  hub.api.request = async (method, path, input) => {
    if (method !== "GET") asked.push(path);
    if (path.endsWith("/resume")) {
      // As Hermes answers a job that can never start again.
      if (schedule.kind === "once") throw new Error("Cannot resume");
      job.enabled = true;
    }
    return input.schema.parse(path === "/api/cron/jobs" ? [job] : job);
  };
  return { hub, job, asked };
}

const enable = { op: "enable", routine: "r1", enabled: true } as const;

/** A Hermes with one blocked card of ada's, whose newest attempt ended with these events. */
function boardWith(events: { kind: string; payload?: object }[]) {
  const hub = new HermesHub({ install: { home: "unused", bin: "unused", agentDir: "unused" } });
  const task = { id: "t1", title: "Offer", assignee: "ada", status: "blocked" };
  hub.api.request = async (method, _path, { body, schema }) => {
    if (method === "PATCH") Object.assign(task, body);
    return schema.parse({
      task,
      comments: [],
      events: events.map((event, id) => ({ id, created_at: id, ...event })),
      links: { parents: [], children: [] },
      link_tasks: [],
    });
  };
  return { hub, task };
}

test("a card its account stopped can be parked, and one that asked something cannot", async () => {
  const park = { op: "park", card: "t1", reason: "Waiting" } as const;
  const gaveUp = boardWith([{ kind: "claimed" }, { kind: "gave_up" }]);
  assert.deepEqual(await controlBudget(gaveUp.hub, "ada", park), { op: "park", parked: true });
  assert.equal(gaveUp.task.status, "scheduled");

  const asked = boardWith([{ kind: "claimed" }, { kind: "blocked" }]);
  assert.deepEqual(await controlBudget(asked.hub, "ada", park), { op: "park", parked: false });
  assert.equal(asked.task.status, "blocked");
});

test("a review its account stopped stays where only its release leads back to the review", async () => {
  const { hub, task } = boardWith([{ kind: "gave_up", payload: { retry_status: "review" } }]);
  const park = { op: "park", card: "t1", reason: "Waiting" } as const;
  assert.deepEqual(await controlBudget(hub, "ada", park), { op: "park", parked: true });
  assert.equal(task.status, "blocked");
  await controlBudget(hub, "ada", { op: "release", card: "t1" });
  assert.equal(task.status, "ready");
});

test("a stop that ends leaves a one-off whose time passed off, and turns a repeating one on", async () => {
  const once = hubWith({ kind: "once", run_at: "2026-12-01T09:00:00Z" });
  await controlBudget(once.hub, "ada", enable);
  assert.deepEqual([once.job.enabled, once.asked], [false, []]);

  const daily = hubWith({ kind: "cron", expr: "0 9 * * *" });
  await controlBudget(daily.hub, "ada", enable);
  assert.equal(daily.job.enabled, true);
});
