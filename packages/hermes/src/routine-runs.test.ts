import assert from "node:assert/strict";
import { test } from "node:test";

import type { z } from "zod";

import type { HermesApi } from "./api";
import { type CronJob, HermesRoutines, schedulerRunning, STEP_LIMIT_REQUEST } from "./routines";

/** A Hermes whose job had one finished run, with the messages of its session and its ledger's rows. */
const hermes = (
  messages: { role: string; content: string }[],
  ledger: { status: string; rows: () => object[] } = { status: "completed", rows: () => [] },
) =>
  new HermesRoutines({
    request: <T>(_method: string, path: string, { schema }: { schema: z.ZodType<T> }) =>
      Promise.resolve(
        schema.parse(
          path.endsWith("/messages")
            ? { messages }
            : path.endsWith("/routines/due")
              ? { runs: ledger.rows() }
              : {
                  runs: [
                    {
                      id: "run-1",
                      source: "cron",
                      started_at: 1,
                      ended_at: 2,
                      end_reason: "cron_complete",
                      cron_execution_id: "e1",
                      execution_outcome: { status: ledger.status },
                    },
                  ],
                },
        ),
      ),
  } as unknown as HermesApi);

const job = { id: "j1", profile: "ada" };

test("a run Hermes asked for a summary at its step limit is cut, and its summary is how far it came", async () => {
  const [run] = await hermes([
    { role: "user", content: "Compare the ten offers." },
    { role: "tool", content: "Offer 3" },
    { role: "user", content: STEP_LIMIT_REQUEST },
    { role: "assistant", content: "I compared three of ten." },
  ]).recentRuns(job, 1);
  assert.deepEqual([run?.cut, run?.output], [true, "I compared three of ten."]);
});

test("a failed run carries the ledger's reason, also when that was written after its first read", async () => {
  let rows: object[] = [];
  const routines = hermes([{ role: "assistant", content: "I will look first." }], {
    status: "failed",
    rows: () => rows,
  });
  assert.equal((await routines.recentRuns(job, 1))[0]?.error, null);
  const error = "RuntimeError: content_policy_blocked: Declined.";
  rows = [{ id: "e1", status: "failed", due: null, finished: null, error }];
  const [run] = await routines.recentRuns(job, 1);
  assert.deepEqual([run?.error, run?.dueAt, run?.output], [error, null, "I will look first."]);
});

test("a run that only quotes that sentence finished", async () => {
  const [run] = await hermes([
    { role: "user", content: `Look for this sentence: ${STEP_LIMIT_REQUEST}` },
    { role: "assistant", content: STEP_LIMIT_REQUEST },
  ]).recentRuns(job, 1);
  assert.equal(run?.cut, false);
});

test("a scheduler that stopped counts only for a routine that is on", () => {
  const job = (enabled: boolean) => ({ enabled, scheduler_heartbeat_age_s: 400 }) as CronJob;
  assert.equal(schedulerRunning(true, [job(true)]), false);
  assert.equal(schedulerRunning(true, [job(false)]), true);
});
