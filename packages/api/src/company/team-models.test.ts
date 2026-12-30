import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";

import type { Actor } from "@helpovi/db/audit";
import { user } from "@helpovi/db/schema/auth";
import { orgMember } from "@helpovi/db/schema/organization";
import { createTestDatabase, type TestDatabase } from "@helpovi/db/testing";
import { eq } from "drizzle-orm";

import type { ModelPick } from "../schemas/models";
import { listAudit, undoChange } from "./audit";
import { ModelForNobody, TeamModels, type ModelHands } from "./team-models";

let store: TestDatabase;
beforeEach(async () => {
  store = createTestDatabase();
  await store.db.insert(user).values({ id: "u1", name: "Deniz", email: "deniz@example.test" });
  await store.db.insert(orgMember).values([
    { id: `bot:${ADA}`, reportsTo: TEAM },
    { id: `bot:${BORA}`, reportsTo: TEAM },
  ]);
});
afterEach(() => store.close());

const owner: Actor = { kind: "person", id: "u1" };
const TEAM = "person:u1";
const MAIN = `b~${"d".repeat(32)}`;
const ADA = `b~${"a".repeat(32)}`;
const BORA = `b~${"b".repeat(32)}`;
const CEM = `b~${"c".repeat(32)}`;
const model = (name: string): ModelPick => ({ service: "local", model: name });

/** Bora has a model of its own; the others have the workspace's, and Cem is in no team. */
function fakeBots() {
  const models = new Map([
    [MAIN, model("base")],
    [ADA, model("base")],
    [BORA, model("chosen")],
    [CEM, model("base")],
  ]);
  const hands: ModelHands = {
    bots: async () => ({ ids: [...models.keys()], main: MAIN }),
    current: async (botId) => models.get(botId) ?? null,
    give: async (botId, pick, confirmed) => {
      if (pick.model === "absent") return null;
      if (pick.model === "costly" && !confirmed)
        return { outcome: "confirm", warnings: [{ kind: "cost" }] };
      models.set(botId, pick);
      return { outcome: "saved", warnings: [] };
    },
    offers: async (_, pick) => pick.model !== "absent",
  };
  const names = () => [MAIN, ADA, BORA, CEM].map((id) => models.get(id)?.model);
  const desk = new TeamModels(store.db, hands, (line) => {
    throw new Error(line);
  });
  return { desk, models, names };
}

test("a team's model reaches only its Bots without a choice of their own, and undo takes it back", async () => {
  const { desk, names } = fakeBots();
  assert.equal((await desk.setTeam(owner, TEAM, model("team"), false)).outcome, "saved");
  assert.deepEqual(names(), ["base", "team", "chosen", "base"]);
  assert.deepEqual(await desk.read({ botId: ADA }), {
    own: null,
    team: TEAM,
    pick: model("team"),
  });
  assert.deepEqual((await desk.read({ botId: BORA })).own, model("chosen"));

  const [entry] = (await listAudit(store.db, { limit: 1 })).entries;
  assert.ok(entry?.subject === "teamModel" && entry.model === "team");
  await undoChange(store.db, owner, entry.id);
  await desk.settle();
  assert.deepEqual(names(), ["base", "base", "chosen", "base"]);
});

test("an undo back to what the Bots last settled on still reaches them", async () => {
  const { desk, names } = fakeBots();
  await desk.follow(ADA, false);
  await desk.settle();
  await desk.setTeam(owner, TEAM, model("team"), false);
  assert.deepEqual(names(), ["base", "team", "chosen", "base"]);
  const [entry] = (await listAudit(store.db, { limit: 1 })).entries;
  assert.ok(entry);
  await undoChange(store.db, owner, entry.id);
  await desk.settle();
  assert.deepEqual(names(), ["base", "base", "chosen", "base"]);
});

test("a warning or a model no Bot can use changes nothing", async () => {
  const { desk, names } = fakeBots();
  const asked = await desk.setTeam(owner, TEAM, model("costly"), false);
  assert.deepEqual(asked, { outcome: "confirm", warnings: [{ kind: "cost" }], kept: [] });
  await assert.rejects(desk.setTeam(owner, TEAM, model("absent"), false), ModelForNobody);
  assert.deepEqual(names(), ["base", "base", "chosen", "base"]);
  assert.equal((await listAudit(store.db, { limit: 10 })).entries.length, 0);
});

test("a changed workspace model reaches whoever follows the workspace, not a team or a Bot with its own", async () => {
  const { desk, models, names } = fakeBots();
  await desk.setTeam(owner, TEAM, model("team"), false);
  const write = (name: string) => async () => {
    models.set(MAIN, model(name));
    return { outcome: "saved" as const, warnings: [] };
  };
  const change = (name: string, confirmed = false) =>
    desk.changeWorkspace(model(name), confirmed, write(name));
  await change("next");
  // The followers take it after the answer; the next call waits for them.
  await desk.settle();
  assert.deepEqual(names(), ["next", "team", "chosen", "next"]);

  // The main Bot's own choice moves nobody, and the workspace's no longer moves it.
  await desk.choose(MAIN, model("main"), write("main"));
  await desk.settle();
  assert.deepEqual(names(), ["main", "team", "chosen", "next"]);
  assert.equal((await change("costly")).outcome, "confirm");
  await assert.rejects(change("absent"), ModelForNobody);
  assert.deepEqual(await desk.apart(), model("next"), "a refusal changes nothing");
  await change("later");
  await desk.settle();
  assert.deepEqual(names(), ["main", "team", "chosen", "later"]);
  assert.deepEqual(await desk.read({ botId: MAIN }), {
    own: model("main"),
    team: null,
    pick: model("later"),
  });

  // Hermes starts a new Bot with the main Bot's model.
  const [made, copy] = [`b~${"e".repeat(32)}`, `b~${"f".repeat(32)}`];
  models.set(made, model("main"));
  await desk.made(made, null);
  models.set(copy, model("chosen"));
  await desk.made(copy, BORA);
  assert.deepEqual([models.get(made), models.get(copy)], [model("later"), model("chosen")]);

  await desk.follow(MAIN, false);
  assert.equal(await desk.apart(), null);
  assert.deepEqual(names(), ["later", "team", "chosen", "later"]);
});

test("a Bot follows its team again, and one that leaves the team takes the workspace's model", async () => {
  const { desk, names } = fakeBots();
  await desk.setTeam(owner, TEAM, model("team"), false);
  await desk.follow(BORA, false);
  assert.deepEqual(names(), ["base", "team", "team", "base"]);
  await desk.settle();
  await store.db
    .update(orgMember)
    .set({ reportsTo: null })
    .where(eq(orgMember.id, `bot:${ADA}`));
  await desk.settle();
  assert.deepEqual(names(), ["base", "base", "team", "base"]);
  assert.equal((await desk.follow(MAIN, false)).outcome, "saved");
  assert.deepEqual(names(), ["base", "base", "team", "base"], "it holds the workspace's already");
});
