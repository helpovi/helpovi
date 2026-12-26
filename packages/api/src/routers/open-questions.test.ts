import assert from "node:assert/strict";
import { test } from "node:test";

import { openQuestion } from "@novogent/db/schema/chat-waits";
import { createTestDatabase } from "@novogent/db/testing";
import { HermesHub } from "@novogent/hermes";
import { call } from "@orpc/server";

import { testConversation, testPerson } from "../access/access.fixtures";
import { executePlugin } from "../company/channel";
import { botIdOf } from "../company/identity";
import { bindTestProfiles } from "../company/identity.fixtures";
import { appRouter } from "./index";

const TOPIC = "20261225_101010_abcdef";

test("only the person asked sees an open question and answers it, and it counts once", async (t) => {
  const store = createTestDatabase();
  const hub = new HermesHub({ install: { home: "unused", bin: "unused", agentDir: "unused" } });
  t.after(async () => {
    await hub.close();
    store.close();
  });
  await bindTestProfiles(store.db, hub, ["default", "ada"]);
  const ada = botIdOf(hub, "ada");
  const deniz = await testPerson(store.db, "deniz", { on: [ada] });
  const mert = await testPerson(store.db, "mert");
  await testConversation(store.db, "deniz", ada, TOPIC, false);
  await store.db.insert(openQuestion).values({
    id: "question-1",
    botId: ada,
    topic: TOPIC,
    userId: "deniz",
    questions: [{ id: "q0", text: "Which day?", choices: ["Mon", "Fri"], multiple: false }],
    until: new Date(Date.now() + 3_600_000),
  });
  const as = (session: typeof deniz) => ({
    context: { session, db: store.db, trustedOrigins: [], hermes: async () => hub },
  });
  const { openQuestions } = appRouter;
  const listed = async (session: typeof deniz) =>
    (await call(openQuestions.list, undefined, as(session))).questions.map(({ id }) => id);
  const answer = (session: typeof deniz, said: string) =>
    call(openQuestions.answer, { id: "question-1", answers: { q0: said } }, as(session));

  assert.deepEqual(await listed(deniz), ["question-1"]);
  assert.deepEqual(await listed(mert), []);
  assert.deepEqual(await answer(mert, "Mon"), { answered: false, answer: null });
  await assert.rejects(answer(deniz, "  "));
  const first = await answer(deniz, "Fri");
  assert.ok(first.answered && first.answer);
  assert.deepEqual(await answer(deniz, "Mon"), { answered: false, answer: null });
  assert.deepEqual(await listed(deniz), []);
});

test("the plugin's report keeps a question only for a person in their own chat", async (t) => {
  const store = createTestDatabase();
  const hub = new HermesHub({ install: { home: "unused", bin: "unused", agentDir: "unused" } });
  t.after(async () => {
    await hub.close();
    store.close();
  });
  await bindTestProfiles(store.db, hub, ["default", "ada"]);
  const ada = botIdOf(hub, "ada");
  await testPerson(store.db, "deniz", { on: [ada] });
  await testConversation(store.db, "deniz", ada, TOPIC, false);
  hub.bot("ada").topicOf = async (session) => (session === "a-topic" ? TOPIC : null);
  hub.bot("ada").openBotChat = async () => ({
    sessionId: "main",
    storedSessionId: "main",
    running: false,
    messages: [],
    todo: null,
    connection: null,
    pending: { queued: [], started: [], lost: [] },
  });
  const server = { db: store.db, hermes: async () => hub, trustedOrigins: [] };
  const report = (session: string, submission: string, text = "Which day?") =>
    executePlugin(
      {
        server,
        markdown: () => assert.fail("Unexpected reply"),
        viewNamed: () => assert.fail("Unexpected view"),
      },
      ada,
      {
        signal: AbortSignal.timeout(10_000),
        proof: async () => submission,
        files: () => assert.fail("No files"),
      },
      {
        route: { kind: "tool", name: "keep_question" },
        args: { questions: [{ id: "q0", text, choices: [], multiple: false }] },
        session,
        turn: "t1",
      },
    );
  const said = (kept: boolean) => ({ ok: true, body: { result: { kept } } });
  assert.deepEqual(await report("a-group", "person:deniz/1"), said(false));
  assert.deepEqual(await report("a-topic", `bot:${"a".repeat(64)}`), said(false));
  assert.deepEqual(await store.db.select().from(openQuestion), []);
  assert.deepEqual(await report("a-topic", "person:deniz/1"), said(true));
  const [row] = await store.db.select().from(openQuestion);
  assert.deepEqual([row?.topic, row?.userId], [TOPIC, "deniz"]);
});
