import assert from "node:assert/strict";
import { test } from "node:test";

import { HermesHub } from "./hub";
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
  const job = (id: string, name: string) => ({ id, name, profile: "ada" });
  Object.defineProperty(hub.api, "request", {
    value: async (
      method: string,
      path: string,
      options: { body?: Record<string, unknown>; schema: { parse: (value: unknown) => unknown } },
    ) => {
      calls.push(`${method} ${path}`);
      const answer = () => {
        if (path.endsWith("/messages"))
          return { messages: [user, { role: "assistant", content: "OK" }] };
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
});
