import assert from "node:assert/strict";
import { test } from "node:test";

import { AssistantRuns, RESULT_MAX } from "./runs";

const wait = { from: 0, ms: 1000, stop: false };
const heldBy = (result: unknown) => result as { run: string; next: number; part: string };

test("work that takes longer than a call goes on and is read by its own grant alone", async (t) => {
  const runs = new AssistantRuns();
  t.after(() => runs.close());
  const end = Promise.withResolvers<void>();
  const asked = new AbortController();
  let stopped = false;
  const first = await runs.start(
    "ada",
    5,
    async (signal, events) => {
      events.push("begun");
      await end.promise;
      stopped = signal.aborted;
      return { ok: true, result: "done", files: [] };
    },
    asked.signal,
  );
  assert.ok(first.ok);
  assert.match(JSON.stringify(first.result), /"running":true.*"begun"/);
  // The client's request is over by now, which ends nothing.
  asked.abort();
  const { run } = heldBy(first.result);
  assert.ok(!(await runs.read("bora", run, wait)).ok);
  end.resolve();
  assert.deepEqual(await runs.read("ada", run, wait), { ok: true, result: "done", files: [] });
  assert.equal(stopped, false);
});

test("a long result is read to its end in parts, and a stop ends what runs", async (t) => {
  const runs = new AssistantRuns();
  t.after(() => runs.close());
  const text = "x".repeat(RESULT_MAX + 10);
  const first = runs.whole("ada", { ok: true, result: text, files: [] });
  assert.ok(first.ok);
  const { part, run, next } = heldBy(first.result);
  const rest = await runs.read("ada", run, { ...wait, from: next });
  assert.ok(rest.ok);
  assert.equal(JSON.parse(part + heldBy(rest.result).part), text);

  const going = await runs.start("ada", 5, (signal) => {
    const ended = Promise.withResolvers<{ ok: false; problem: string }>();
    signal.addEventListener("abort", () => ended.resolve({ ok: false, problem: "stopped" }));
    return ended.promise;
  });
  assert.ok(going.ok);
  const { run: open } = heldBy(going.result);
  assert.deepEqual(await runs.read("ada", open, { ...wait, stop: true }), {
    ok: false,
    problem: "stopped",
  });
});
