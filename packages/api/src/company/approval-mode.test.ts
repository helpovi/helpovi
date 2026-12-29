import assert from "node:assert/strict";
import { afterEach, beforeEach, test, type TestContext } from "node:test";

import { user } from "@helpovi/db/schema/auth";
import { createTestDatabase, type TestDatabase } from "@helpovi/db/testing";
import { HermesHub, type Ask } from "@helpovi/hermes";

import {
  applyApprovalModes,
  approvalModeOf,
  followApprovalMode,
  settleByPolicy,
} from "./approval-mode";
import { setAutonomy } from "./autonomy";
import { botIdOf } from "./identity";
import { bindTestProfiles } from "./identity.fixtures";
import { changePolicy, readPolicy } from "./policy";

let store: TestDatabase;
beforeEach(async () => {
  store = createTestDatabase();
  await store.db
    .insert(user)
    .values({ id: "u1", name: "Deniz", email: "deniz@example.test", superadmin: true });
});
afterEach(() => store.close());

const asked = (command: string): Ask => ({
  kind: "approval",
  id: "a1",
  sessionId: "s1",
  choices: ["once", "deny"],
  target: "command",
  command,
});
const RULE = "<run_helpovi_action> (plugin approval rule)";

/** A Bot whose profile asks although nothing set it to, with one ask open in its Bot Chat. */
async function asking(t: TestContext, ask: Ask) {
  const hub = new HermesHub({ install: { home: "unused", bin: "unused", agentDir: "unused" } });
  t.after(() => hub.close());
  await bindTestProfiles(store.db, hub, ["default", "ada"]);
  const profile = { mode: "smart" };
  t.mock.method(
    hub.api,
    "request",
    async (method: string, _path: string, { body }: { body?: unknown }) => {
      if (method === "GET") return { approvals: { mode: profile.mode } };
      profile.mode = (body as { config: { approvals: { mode: string } } }).config.approvals.mode;
      return { ok: true };
    },
  );
  const answers: unknown[] = [];
  const bot = hub.bot("ada");
  t.mock.method(bot, "openAsks", () => [ask]);
  t.mock.method(bot, "approvalId", () => null);
  t.mock.method(bot, "runningSubmission", async () => null);
  t.mock.method(bot, "respond", async (id: string, answer: unknown) => {
    answers.push([id, answer]);
    return true;
  });
  const source = { db: store.db, hermes: async () => hub };
  return { hub, source, botId: botIdOf(hub, "ada"), profile, answers };
}

test("a step Hermes asks for while the policy asks nobody goes on, and the Bot asks no more", async (t) => {
  const ask = asked(RULE);
  const { source, botId, profile, answers } = await asking(t, ask);
  assert.equal(await settleByPolicy(source, botId, ask), true);
  assert.deepEqual(answers, [["a1", { kind: "approval", choice: "once" }]]);
  assert.equal(profile.mode, "off");
});

test("full access asks nobody whatever the policy says, and the policy's mode comes back after it", async (t) => {
  const ask = asked(RULE);
  const { hub, source, botId, profile } = await asking(t, ask);
  const actor = { kind: "person", id: "u1" } as const;
  const { policy } = await readPolicy(store.db);
  await changePolicy(store.db, actor, { ...policy, approvalMode: "manual" }, null);
  assert.equal(await settleByPolicy(source, botId, ask), false);
  const scope = { botId, team: null };
  await setAutonomy(store.db, actor, scope, "full");
  assert.equal(await settleByPolicy(source, botId, ask), true);
  assert.equal(profile.mode, "off");
  await setAutonomy(store.db, actor, scope, null);
  await applyApprovalModes({ ...source, installations: undefined });
  assert.equal(await approvalModeOf(store.db, botId), "manual");
  assert.equal(profile.mode, "manual");
  await hub.close();
});

test("a saved card stays with a person, and so does every step once an owner wants to be asked", async (t) => {
  const card = asked("Fill payment card 'Visa' on https://shop.test");
  const { source, botId, profile, answers } = await asking(t, card);
  assert.equal(await settleByPolicy(source, botId, card), false);

  const { policy, updatedAt } = await readPolicy(store.db);
  await changePolicy(
    store.db,
    { kind: "person", id: "u1" },
    { ...policy, approvalMode: "manual" },
    updatedAt?.getTime() ?? null,
  );
  profile.mode = "manual";
  assert.equal(await settleByPolicy(source, botId, asked(RULE)), false);
  assert.equal(profile.mode, "manual");
  assert.deepEqual(answers, []);
});

test("a Bot whose mode was changed in Hermes gets the policy's again while the server runs", async (t) => {
  const { hub, profile } = await asking(t, asked(RULE));
  t.mock.method(hub, "listBots", async () => [{ name: "ada" }]);
  let now = 1;
  const look = followApprovalMode(store.db, hub, { log: () => undefined, now: () => now });
  await look();
  assert.equal(profile.mode, "off");
  profile.mode = "smart";
  await look();
  assert.equal(profile.mode, "smart", "not read at every look");
  now += 10 * 60_000;
  await look();
  assert.equal(profile.mode, "off");
});
