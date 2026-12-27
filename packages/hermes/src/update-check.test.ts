import assert from "node:assert/strict";
import { test } from "node:test";

import { HermesHub } from "./hub";
import { ANSWERS } from "./routine-trials";
import { TRIAL_MARK } from "./routines";
import { outcomeOf, readRoutine, startRoutine } from "./update-check";

const user = { role: "user", content: "Say OK" };

test("a reply counts as working, and a failed or refused turn does not", () => {
  const state = (...messages: Parameters<typeof outcomeOf>[0]) => outcomeOf(messages).state;
  assert.equal(state(user), "running");
  assert.equal(state(user, { role: "assistant", content: "OK" }), "works");
  assert.deepEqual(
    outcomeOf([
      user,
      {
        role: "assistant",
        content: "This turn did not complete.",
        display_kind: "failed_turn",
        display_metadata: {
          error: "No such model",
          error_surface: { layer: "provider", code: "model_not_found" },
        },
      },
    ]),
    {
      state: "failed",
      reason: "No such model",
      failure: { layer: "provider", code: "model_not_found" },
    },
  );
  const withheld = { role: "user", content: "Say OK", display_metadata: { withheld_prompt: "x" } };
  assert.deepEqual(outcomeOf([withheld, { role: "assistant", content: "Work is paused." }]), {
    state: "failed",
    reason: "Work is paused.",
    failure: null,
  });
});

test("the trial's routine sends nothing, replaces an earlier one and is read by its run", async () => {
  const hub = new HermesHub({ install: { home: "unused", agentDir: "unused", bin: "unused" } });
  const calls: string[] = [];
  let body: Record<string, unknown> = {};
  let runs: object[] = [];
  let messages: object[] = [user, { role: "assistant", content: "OK" }];
  const job = (id: string, name: string) => ({ id, name, profile: "ada" });
  Object.defineProperty(hub.api, "request", {
    value: async (
      method: string,
      path: string,
      options: { body?: Record<string, unknown>; schema: { parse: (value: unknown) => unknown } },
    ) => {
      calls.push(`${method} ${path}`);
      const answer = () => {
        if (path.endsWith("/messages")) return { messages };
        if (path.endsWith("/routines/due")) return { runs: [] };
        if (path.endsWith("/runs")) return { runs };
        if (path.endsWith("/cancel")) return {};
        if (method === "GET")
          return [job("old", `${TRIAL_MARK}hermes-update] Check`), job("mine", "Weekly")];
        if (method === "POST") body = options.body ?? {};
        return job("new", "");
      };
      return options.schema.parse(answer());
    },
  });
  assert.equal(await startRoutine(hub, "ada", 0), "new");
  assert.ok(calls.includes("DELETE /api/cron/jobs/old"));
  assert.ok(!calls.includes("DELETE /api/cron/jobs/mine"));
  assert.deepEqual(
    [body.deliver, body.catch_up, body.schedule],
    ["local", false, "1970-01-01T00:01:00+00:00"],
  );
  assert.equal((await readRoutine(hub, "ada", "new")).state, "running");
  runs = [{ id: "r1", source: "cron", started_at: 60, ended_at: 70 }];
  assert.equal((await readRoutine(hub, "ada", "new")).state, "works");
  runs = [{ id: "r2", source: "other", title: "MISSED", started_at: 60, ended_at: 60 }];
  assert.equal((await readRoutine(hub, "ada", "new")).state, "failed");

  const why = "[blocked_config] provider credential missing: No provider is set up";
  const refused = { source: "cron_output", title: `FAILED · ${why}`, preview: why };
  runs = [{ id: "r3", ...refused, started_at: 60, ended_at: 60 }];
  const { state, reason } = await readRoutine(hub, "ada", "new");
  assert.deepEqual([state, reason], ["failed", why], "a run refused before it began says why");

  const call = { id: "c1", function: { name: "memory_save", arguments: "{}" } };
  messages = [
    user,
    { role: "assistant", content: "", tool_calls: [call] },
    { role: "tool", tool_call_id: "c1", content: JSON.stringify({ error: ANSWERS.change }) },
    { role: "assistant", content: "OK" },
  ];
  const verdict = { cron_execution_id: "e4", execution_outcome: { status: "failed" } };
  runs = [{ id: "r4", source: "cron", ...verdict, started_at: 60, ended_at: 70 }];
  const held = await readRoutine(hub, "ada", "new");
  assert.equal(held.state, "works", "Hermes calls a run failed whose only call the trial held");
});
