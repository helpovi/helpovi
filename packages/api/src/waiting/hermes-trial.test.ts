import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";

import { createTestDatabase } from "@novogent/db/testing";

import type { CheckOutcome, CheckPart } from "../company/health-actions";
import { HermesTrialDesk, trialWork, type HermesFailure } from "./hermes-trial";

const MINUTE = 60_000;
const works: CheckOutcome = { state: "works", reason: "", failure: null };
const failed = (reason: string): CheckOutcome => ({ state: "failed", reason, failure: null });

/** A main Bot on one Hermes, whose version and answers the test sets. */
function setup(t: TestContext) {
  const { db, close } = createTestDatabase();
  t.after(close);
  let now = Date.UTC(2026, 0, 5, 9);
  const world = {
    version: "1.0",
    mayStart: true,
    answers: { chat: works, routine: works } as Record<CheckPart, CheckOutcome>,
  };
  const started: CheckPart[] = [];
  const found: HermesFailure[] = [];
  let good = 0;
  const desk = new HermesTrialDesk({
    db,
    now: () => now,
    mainBot: async () => "ada",
    installation: async () => "home",
    updating: () => false,
    version: async () => ({ version: world.version, running: true }),
    async start(_botId, part) {
      started.push(part);
      return { state: "started", id: `${part}-${started.length}` };
    },
    read: async (_botId, part) => world.answers[part],
    end: async () => undefined,
    mayStart: async () => world.mayStart,
    accountOut: async () => false,
    admit: async () => true,
    accountRefused: async () => false,
    failed: async (failure) => void found.push(failure),
    works: async () => void (good += 1),
    log: (line) => assert.fail(line),
  });
  /** Looks for some minutes, as the company's loop does. */
  const minutes = async (count: number) => {
    for (let i = 0; i < count; i += 1) {
      now += MINUTE;
      await desk.look();
    }
  };
  return { db, desk, world, started, found, minutes, good: () => good };
}

test("only a changed version is tried, once, with a message and a routine", async (t) => {
  const w = setup(t);
  await w.minutes(5);
  assert.deepEqual(w.started, [], "the first version met is not tried");
  assert.equal(await w.desk.state(), null);

  w.world.version = "2.0";
  await w.minutes(5);
  assert.deepEqual(w.started, ["chat", "routine"]);
  assert.equal(w.good(), 1);
  const state = await w.desk.state();
  assert.deepEqual(
    [state?.state, state?.version, state?.chat?.works, state?.routine?.works],
    ["done", "2.0", true, true],
  );
  const { sessions, jobs } = await trialWork(w.db);
  assert.deepEqual([[...sessions], [...jobs]], [["chat-1"], ["routine-2"]]);
});

test("a part that fails is tried once more alone before owners hear of it, and on request again", async (t) => {
  const w = setup(t);
  await w.minutes(1);
  w.world.version = "2.0";
  w.world.answers.routine = failed("no such toolset");
  await w.minutes(3);
  assert.deepEqual(w.found, []);
  await w.minutes(8);
  assert.deepEqual(w.started, ["chat", "routine", "routine"]);
  assert.deepEqual(w.found, [
    {
      installationId: "home",
      botId: "ada",
      version: "2.0",
      failed: { routine: "no such toolset" },
    },
  ]);

  w.world.answers.routine = works;
  assert.equal(await w.desk.again("elsewhere"), false);
  assert.equal(await w.desk.again("home"), true);
  await w.minutes(3);
  assert.equal(w.good(), 1);
});

test("a limit whose named end has passed puts the trial off for minutes, not to the next look", async (t) => {
  const w = setup(t);
  await w.minutes(1);
  w.world.version = "2.0";
  const failure = { layer: "provider", code: "rate_limit", resetsAt: Date.UTC(2026, 0, 5, 8) };
  w.world.answers.chat = { state: "failed", reason: "Too many requests", failure };
  await w.minutes(12);
  const chats = w.started.filter((part) => part === "chat").length;
  assert.ok(chats >= 2 && chats <= 3, `${chats} messages in twelve minutes`);
  assert.deepEqual(w.found, []);
});

test("a pause puts the trial off and is no failure of Hermes", async (t) => {
  const w = setup(t);
  await w.minutes(1);
  w.world.version = "2.0";
  w.world.mayStart = false;
  await w.minutes(20);
  assert.deepEqual([w.started, w.found], [[], []]);
  assert.equal((await w.desk.state())?.state, "waiting");
  w.world.mayStart = true;
  await w.minutes(3);
  assert.equal(w.good(), 1);
});
