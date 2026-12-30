import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";

import { createTestDatabase, type TestDatabase } from "@helpovi/db/testing";
import { HermesHub } from "@helpovi/hermes";
import { call } from "@orpc/server";

import { testConversation, testPerson } from "../access/access.fixtures";
import { appRouter } from "../routers/index";
import { waitDesk } from "../waits/start";
import { raiseCardArgs } from "./cards";
import { botIdOf } from "./identity";
import { bindTestProfiles } from "./identity.fixtures";
import { takeUpFinding } from "./look-findings";
import { recordLook } from "./looks";
import { readPolicy } from "./policy";

// The owner's one yes through the real procedure, and what a look hands to the next turn. No Hermes
// answers here, so the look of the yes itself does not start; the ready-jobs smoke spec covers it.

let store: TestDatabase;
let hub: HermesHub;
let main: string;
// The policy is written into the Hermes home.
let home: string;
beforeEach(async () => {
  store = createTestDatabase();
  home = mkdtempSync(join(tmpdir(), "helpovi-full-access-"));
  hub = new HermesHub({ install: { home, bin: "unused", agentDir: "unused" } });
  await bindTestProfiles(store.db, hub, ["default", "ada"]);
  main = botIdOf(hub, "default");
});
afterEach(async () => {
  await hub.close();
  store.close();
  rmSync(home, { recursive: true, force: true });
});

const server = () => ({ db: store.db, hermes: async () => hub, trustedOrigins: [] });
const COMPANY = { botId: null, team: null };

test("one yes empties the built-in closed list, and taking it back brings the usual one", async () => {
  const owner = await testPerson(store.db, "olga", { owner: true, on: [main] });
  const context = { session: owner, ...server() };
  await call(appRouter.company.setAutonomy, { scope: COMPANY, level: "full" }, { context });
  const { policy } = await readPolicy(store.db);
  assert.deepEqual(
    policy.closedList.filter(({ on }) => on),
    [],
  );
  assert.deepEqual(
    [policy.holdSends, policy.reviewBot, policy.spendLimitCents],
    [false, main, 5000],
  );

  await call(appRouter.company.setAutonomy, { scope: COMPANY, level: null }, { context });
  const after = await readPolicy(store.db);
  assert.ok(after.policy.closedList.some(({ id, on }) => id === "spending" && on));
});

test("a look's finding goes to the person's own chat, and stays a card where none is theirs", async () => {
  await testPerson(store.db, "olga", { owner: true, on: [main] });
  await testPerson(store.db, "mert", { on: [main] });
  const finding = raiseCardArgs.parse({
    kind: "follow_up",
    title: "Kaya waits for an answer",
    body: "Kaya asked for the new price list on Monday.",
    why: "They order on Friday.",
  });
  await recordLook(store.db, "olga", { botId: main, routineId: "look1" });
  assert.equal(await takeUpFinding(server(), main, "olga", finding), false, "no chat yet");

  await testConversation(store.db, "olga", main);
  assert.equal(await takeUpFinding(server(), main, "olga", finding), true);
  const { open } = await waitDesk(server()).list({ botId: main, topic: null });
  assert.deepEqual(
    open.map(({ label, userId }) => [label, userId]),
    [["Kaya waits for an answer", "olga"]],
  );
  assert.equal(await takeUpFinding(server(), main, "mert", finding), false, "no look of theirs");
});
