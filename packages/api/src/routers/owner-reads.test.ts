import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";

import { user } from "@helpovi/db/schema/auth";
import { trash } from "@helpovi/db/schema/trash";
import { createTestDatabase, type TestDatabase } from "@helpovi/db/testing";
import { HermesHub, labelled, type Topic } from "@helpovi/hermes";
import { call, ORPCError } from "@orpc/server";
import { eq } from "drizzle-orm";

import { testAccess, testConversation, testPerson } from "../access/access.fixtures";
import { runAction } from "../bot-calls";
import { botIdOf } from "../company/identity";
import { bindTestProfiles } from "../company/identity.fixtures";
import { toReadMessage } from "../company/owner-reads";
import { openShared } from "../company/shared";
import type { Context } from "../context";
import { chatPlace, FileSeal, mayOpen, openFileRef } from "../files/refs";
import { appRouter } from "./index";

// Two people, an owner and one Bot on a real database; the hub's Bot stands in for Hermes's store.

const NONE_RECORDED = "nobody-s";
let store: TestDatabase;
let hub: HermesHub;
let ada: string;
let owner: Context["session"];
let member: Context["session"];
let opened: (string | null)[];

const topic = (id: string, at: number, over: Partial<Topic> = {}): Topic => ({
  id,
  title: `Title of ${id}`,
  preview: `First words of ${id}`,
  lastReply: null,
  failed: false,
  at,
  startedAt: at,
  messages: 2,
  running: false,
  pinned: false,
  archived: false,
  ...over,
});

beforeEach(async () => {
  store = createTestDatabase();
  hub = new HermesHub({ install: { home: "/unused", agentDir: "unused", bin: "unused" } });
  await bindTestProfiles(store.db, hub, ["default", "ada"]);
  ada = botIdOf(hub, "ada");
  opened = [];
  const rows = [topic("pay", 40), topic("team", 30), topic(NONE_RECORDED, 20)];
  Object.assign(hub.bot("ada"), {
    listTopics: async ({ archived = false } = {}) =>
      archived ? [topic("old", 10, { archived: true })] : rows,
    history: async ({ topic: named = null }: { topic?: string | null }) => {
      opened.push(named);
      return {
        rows: [
          {
            role: "user",
            text: labelled({ id: "person:mert", name: "Mert" }, "My salary?"),
            row_id: 1,
            timestamp: 1,
          },
          { role: "assistant", text: "Next week.", row_id: 2, timestamp: 2 },
        ],
        nextCursor: null,
      };
    },
    subscribe: () => () => undefined,
  });
  owner = await testPerson(store.db, "deniz", { owner: true });
  member = await testPerson(store.db, "mert", { on: [ada] });
  await testPerson(store.db, "selin", { on: [ada] });
  await testConversation(store.db, "mert", ada, "pay", false);
  await testConversation(store.db, "mert", ada, "old", false);
  await openShared(
    store.db,
    { kind: "person", id: "mert" },
    { id: "team", kind: "topic", createdBy: "mert", botIds: [ada], people: ["selin"] },
  );
});
afterEach(() => store.close());

const as = (session: Context["session"]): { context: Context } => ({
  context: { session, db: store.db, hermes: async () => hub, trustedOrigins: [] },
});
const refusedWith = (code: string) => (error: unknown) =>
  error instanceof ORPCError && error.code === code;
const { list, read, groups, readGroup } = appRouter.ownerReads;

test("an owner lists and reads everyone's conversations, and takes part in none", async () => {
  const chats = await call(list, { botId: ada }, as(owner));
  assert.deepEqual(
    chats.map(({ session, kind, people, archived }) => [
      session,
      kind,
      people.map(({ id }) => id),
      archived,
    ]),
    [
      ["pay", "topic", ["mert"], false],
      ["team", "shared", ["mert", "selin"], false],
      [NONE_RECORDED, "topic", [], false],
      ["old", "topic", ["mert"], true],
    ],
  );
  const page = await call(read, { botId: ada, session: "pay" }, as(owner));
  assert.equal(page.chat?.title, "Title of pay");
  assert.deepEqual(
    page.messages.map(({ from, name, text, at }) => [from, name, text, at]),
    [
      ["person", "Mert", "My salary?", 1000],
      ["bot", null, "Next week.", 2000],
    ],
  );
  // Reading opens nothing else: the chat's own procedures still know the owner as nobody in it.
  const theirs = { botId: ada, topic: "pay" };
  await assert.rejects(call(appRouter.bots.stop, theirs, as(owner)), refusedWith("NOT_FOUND"));
  await assert.rejects(call(appRouter.bots.history, theirs, as(owner)), refusedWith("NOT_FOUND"));
});

test("a member, a Bot acting for an owner and somebody who is no owner any more read nothing", async () => {
  const calls = (who: Context["session"]) => [
    call(list, { botId: ada }, as(who)),
    call(read, { botId: ada, session: "pay" }, as(who)),
    call(groups, undefined, as(who)),
    call(readGroup, { groupId: "g-1" }, as(who)),
  ];
  for (const each of calls(member)) await assert.rejects(each, refusedWith("FORBIDDEN"));
  await assert.rejects(
    runAction(
      as(owner).context,
      { profile: ada, person: owner!.user },
      { action: "ownerReads.read", input: { botId: ada, session: "pay" } },
    ),
    /own device/,
  );
  await store.db.update(user).set({ superadmin: null }).where(eq(user.id, "deniz"));
  for (const each of calls(owner)) await assert.rejects(each, refusedWith("FORBIDDEN"));
  assert.deepEqual(opened, []);
});

test("a deleted topic stays closed, and no missing Bot Chat is made by reading it", async () => {
  await store.db.insert(trash).values({ id: "t1", kind: "topic", botId: ada, topic: "pay" });
  const chats = await call(list, { botId: ada }, as(owner));
  assert.equal(
    chats.some(({ session }) => session === "pay"),
    false,
  );
  for (const session of ["pay", "Bot Chat"] as const)
    await assert.rejects(call(read, { botId: ada, session }, as(owner)), refusedWith("GONE"));
  assert.deepEqual(opened, []);
});

test("a file a read conversation names opens for an owner alone, and gives no right to change it", async () => {
  const place = chatPlace("pay");
  const path = (await FileSeal.of(store, ada, place)).path("/work/pay.pdf", Date.now());
  const source = (access: ReturnType<typeof testAccess>) => ({
    access,
    db: store.db,
    hermes: async () => hub,
  });
  const reader = source(testAccess([ada], true));
  assert.equal((await openFileRef(reader, ada, path)).path, "/work/pay.pdf");
  assert.equal(await mayOpen(reader, { botId: ada, place }), false);
  await assert.rejects(openFileRef(source(testAccess([ada])), ada, path), refusedWith("NOT_FOUND"));
  await store.db.insert(trash).values({ id: "t1", kind: "topic", botId: ada, topic: "pay" });
  await assert.rejects(openFileRef(reader, ada, path), refusedWith("NOT_FOUND"));
});

test("an owner reads a group they are not in", async () => {
  const room = {
    room_id: "g-1",
    name: "Plans",
    members: [{ member_id: ada, profile: "ada", handle: "ada", display_name: "Ada" }],
    created_at: 1,
    latest_seq: 1,
  };
  const event = {
    seq: 1,
    event_id: "user:1",
    kind: "message.user",
    actor: { kind: "user", id: null },
    payload: { text: "When do we start?" },
    created_at: 5,
  };
  Object.assign(hub.bot("default"), {
    subscribe: () => () => undefined,
    call: async (method: string) => {
      if (method === "groups.list") return { rooms: [room], next_offset: null };
      if (method === "groups.capabilities") return { driver: true, seatable_profiles: [] };
      if (method === "groups.state") return { room };
      if (method === "groups.log")
        return { events: [event], cursor: 1, latestSeq: 1, latest_seq: 1, more: false };
      throw new Error(method);
    },
  });
  await openShared(
    store.db,
    { kind: "person", id: "mert" },
    { id: "g-1", kind: "group", createdBy: "mert", botIds: [ada], people: [] },
  );
  const [group] = await call(groups, undefined, as(owner));
  assert.deepEqual(
    group?.people.map(({ id }) => id),
    ["mert"],
  );
  const page = await call(readGroup, { groupId: "g-1" }, as(owner));
  assert.deepEqual(
    page.messages.map(({ from, text }) => [from, text]),
    [["person", "When do we start?"]],
  );
  await assert.rejects(
    call(appRouter.groups.history, { groupId: "g-1" }, as(owner)),
    refusedWith("NOT_FOUND"),
  );
});

test("what the server wrote to a Bot is no message anybody reads", () => {
  const item = { kind: "message", id: "1", rowId: 1, role: "user", text: "x", at: 1 } as const;
  assert.equal(toReadMessage({ ...item, via: "board" }, "b"), null);
  assert.equal(toReadMessage({ ...item, via: "routine", routine: "News" }, "b")?.from, "routine");
});
