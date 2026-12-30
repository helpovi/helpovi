import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";

import { createTestDatabase, type TestDatabase } from "@helpovi/db/testing";
import { HermesHub } from "@helpovi/hermes";

import { accessFor } from "../access/access";
import { testPerson } from "../access/access.fixtures";
import { user } from "@helpovi/db/schema/auth";
import { eq } from "drizzle-orm";
import { autonomyOf, leftToBot, readAutonomy, setAutonomy } from "./autonomy";
import { mayWiden, readBotPermissions, setBotPermissions } from "./bot-permissions";
import { ToolRefusal } from "./desk";
import { DEFAULT_POLICY } from "./policy";
import { botIdOf } from "./identity";
import { bindTestProfiles } from "./identity.fixtures";
import { givenInPlace, ownerInPlace } from "./main-bot";
import { checkStandingActions, standingOwner } from "./owner-action";

let store: TestDatabase;
let hub: HermesHub;
let main: string;
let ada: string;
let bora: string;
beforeEach(async () => {
  store = createTestDatabase();
  hub = new HermesHub({ install: { home: "unused", bin: "unused", agentDir: "unused" } });
  await bindTestProfiles(store.db, hub, ["default", "ada", "bora"]);
  [main, ada, bora] = ["default", "ada", "bora"].map((name) => botIdOf(hub, name)) as [
    string,
    string,
    string,
  ];
  await testPerson(store.db, "boss", { owner: true, on: [main, ada, bora] });
});
afterEach(async () => {
  await hub.close();
  store.close();
});

const source = () => ({ db: store.db, hermes: async () => hub });
const byMain = () => ({ kind: "bot", id: main }) as const;
const inPlace = { inPlace: true };
const why = "Ada needs the colour action for the new look.";
const levels = async () =>
  Object.fromEntries(
    (await readBotPermissions(source())).map((bot) => [bot.botId, bot.own ?? bot.inherited]),
  );

test("the main Bot sets every Bot at once and one by one, and takes a permission back", async () => {
  await setAutonomy(store.db, { kind: "person", id: "boss" }, { botId: ada, team: null }, "guided");
  await setBotPermissions(source(), byMain(), "boss", { bots: null, level: "full" });
  assert.deepEqual(await levels(), { [main]: "full", [ada]: "full", [bora]: "full" });
  assert.equal((await readAutonomy(store.db, { botId: ada, team: null })).own, null);

  const action = "company.setAppearance";
  await setBotPermissions(source(), byMain(), "boss", {
    bots: [bora],
    level: "standard",
    allow: { covers: "Changing the company's colour", actions: [action], days: 365 },
  });
  assert.deepEqual(await levels(), { [main]: "full", [ada]: "full", [bora]: "standard" });
  assert.equal(await standingOwner(source(), bora, action), "boss");
  assert.equal(await standingOwner(source(), ada, action), null);

  const given = (await readBotPermissions(source())).find(({ botId }) => botId === bora);
  const [permission] = given?.standing ?? [];
  assert.deepEqual(permission?.actions, [action]);
  await setBotPermissions(source(), byMain(), "boss", {
    bots: [bora],
    takeBack: [permission?.id ?? ""],
  });
  assert.equal(await standingOwner(source(), bora, action), null);
});

test("the main Bot gives a Bot what its work needs in an owner's place, and says so once", async () => {
  const action = "abilities.setTool";
  assert.equal((await ownerInPlace(source(), main)).owner, "boss");
  assert.deepEqual((await ownerInPlace(source(), ada)).actions, []);
  const allow = { covers: "Turning on tools for its work", actions: [action], days: 30 };
  await setBotPermissions(source(), byMain(), "boss", { bots: [ada], allow, why }, inPlace);
  assert.equal(await standingOwner(source(), ada, action), "boss");
  const [owner] = await store.db.select().from(user).where(eq(user.id, "boss"));
  const turn = { profile: main, person: owner ?? null };
  assert.match(await givenInPlace(source(), turn), /Turning on tools for its work/);
  assert.equal(await givenInPlace(source(), turn), "");
});

test("in an owner's place it gives no access, no more money than the policy and no level somebody set", async () => {
  const give = (input: Partial<Parameters<typeof setBotPermissions>[3]>) =>
    setBotPermissions(source(), byMain(), "boss", { bots: [ada], why, ...input }, inPlace);
  const covers = "Something its work needs";
  for (const action of ["people.setPermissions", "company.setPolicy", "company.setAppearance"])
    await assert.rejects(give({ allow: { covers, actions: [action], days: 30 } }), ToolRefusal);
  const each = { value: 51, currency: "USD" };
  await assert.rejects(give({ allow: { covers, actions: [], days: 30, each } }), ToolRefusal);
  await assert.rejects(give({ bots: null, level: "full" }), ToolRefusal);
  await assert.rejects(give({ level: "full", why: undefined }), ToolRefusal);
  await setAutonomy(store.db, { kind: "person", id: "boss" }, { botId: ada, team: null }, "guided");
  await assert.rejects(give({ level: "full" }), ToolRefusal);
  assert.equal((await readBotPermissions(source())).flatMap((bot) => bot.standing).length, 0);
});

test("a lower level of the main Bot ends what it does in an owner's place", async () => {
  await setAutonomy(
    store.db,
    { kind: "person", id: "boss" },
    { botId: main, team: null },
    "standard",
  );
  assert.deepEqual((await ownerInPlace(source(), main)).actions, []);
});

test("nothing is written when one part cannot be, and no Bot is allowed to widen from now on", async () => {
  const never = "company.setBotPermissions";
  await assert.rejects(
    setBotPermissions(source(), byMain(), "boss", {
      bots: [ada],
      level: "full",
      allow: { covers: "Setting every permission", actions: [never], days: 1 },
    }),
    ToolRefusal,
  );
  assert.equal(await autonomyOf(store.db, ada), "standard");
  await assert.rejects(checkStandingActions(source(), ada, ["company.setAutonomy"]), ToolRefusal);
});

test("only an owner or the main Bot in an owner's turn widens", async () => {
  await testPerson(store.db, "member", { on: [main, ada] });
  const owner = await accessFor(source(), "boss");
  const member = await accessFor(source(), "member");
  assert.equal(await mayWiden(source(), byMain(), owner), true);
  assert.equal(await mayWiden(source(), { kind: "bot", id: ada }, owner), false);
  assert.equal(await mayWiden(source(), byMain(), member), false);
});

test("a level leaves the Bot its questions, and full access keeps only the closed list and the limit", () => {
  const plain = { forOwner: false };
  const open = {
    closedList: DEFAULT_POLICY.closedList.map((topic) => ({ ...topic, on: false })),
    spendLimitCents: 5000,
  };
  const listed = { closedList: DEFAULT_POLICY.closedList, spendLimitCents: 5000 };
  assert.equal(leftToBot("guided", { ...plain, about: "none" }, open), false);
  assert.equal(leftToBot("standard", { ...plain, about: "none" }, open), true);
  assert.equal(leftToBot("standard", { ...plain, about: "sending" }, open), false);
  assert.equal(leftToBot("independent", { ...plain, about: "deleting" }, open), true);
  for (const about of ["sending", "deleting", "legal", "account-health"])
    assert.equal(leftToBot("full", { ...plain, about }, open), true);
  assert.equal(leftToBot("full", { ...plain, about: "legal" }, listed), false);
  const sum = (value: number) => ({ ...plain, about: "spending", amount: { value } });
  assert.equal(leftToBot("full", sum(50), open), true);
  assert.equal(leftToBot("full", sum(51), open), false);
  assert.equal(leftToBot("full", { ...plain, about: "none", kept: true }, open), false);
  assert.equal(leftToBot("full", { about: "none", forOwner: true }, open), false);
});
