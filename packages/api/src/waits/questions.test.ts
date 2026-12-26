import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";

import { user } from "@novogent/db/schema/auth";
import type { KeptQuestion } from "@novogent/db/schema/chat-waits";
import { createTestDatabase, type TestDatabase } from "@novogent/db/testing";

import { readWaitMark } from "../company/decision-mark";
import { QUESTION_OPEN_MS } from "../schemas/open-questions";
import { WaitDesk } from "./desk";
import { readSettled } from "./questions";

// A question nobody answered in time, from the moment it is kept to what ends it.

const DAY = 86_400_000;
const turn = { botId: "ada", topic: null, userId: "user-1" };
const which = (text: string, ...choices: string[]): KeptQuestion => ({
  id: "q0",
  text,
  choices,
  multiple: false,
});

let store: TestDatabase;
let at: number;
let sent: string[];
let asked: string[];
let judged: string | null;
let desk: WaitDesk;

beforeEach(async () => {
  store = createTestDatabase();
  await store.db.insert(user).values({ id: "user-1", name: "Deniz", email: "deniz@example.test" });
  at = Date.UTC(2026, 11, 2, 9, 0);
  sent = [];
  asked = [];
  judged = null;
  desk = new WaitDesk({
    db: store.db,
    look: async () => "not",
    answered: async () => null,
    saidMeanwhile: async () => "I took Monday.",
    ask: async (_place, text) => {
      asked.push(text);
      return judged;
    },
    may: async () => "go",
    written: async () => 0,
    admit: async () => true,
    told: async () => false,
    send: async (_turn, text) => void sent.push(text),
    now: () => at,
  });
});
afterEach(() => store.close());

const open = async () =>
  (await desk.questions.of("user-1")).map(({ questions }) => questions[0]?.text);
const kept = async (id: string) =>
  (await desk.questions.one("user-1", id)) ?? assert.fail("still open");

test("a late answer starts one turn with the question, the answer and what was assumed", async () => {
  const id = await desk.questions.keep(turn, [which("Which day?", "Monday", "Friday")]);
  at += 10 * 60_000;
  const row = await kept(id);
  assert.equal(await desk.questions.answer(row, { q0: "Friday" }), true);
  assert.equal(await desk.questions.answer(row, { q0: "Monday" }), false, "answered once");
  assert.deepEqual(await open(), []);
  await desk.look();
  await desk.look();
  assert.equal(sent.length, 1);
  assert.equal(readWaitMark(sent[0] ?? "")?.outcome, "answered");
  for (const said of [/Which day\?/, /Friday/, /I took Monday\./])
    assert.match(sent[0] ?? "", said);
});

test("an answer taken back before its turn opens the question again and starts none", async () => {
  const id = await desk.questions.keep(turn, [which("Which day?", "Monday", "Friday")]);
  const before = await kept(id);
  await desk.questions.answer(before, { q0: "Friday" });
  assert.equal(await desk.questions.takeBack("user-2", id), false, "not theirs");
  assert.equal(await desk.questions.takeBack("user-1", id), true);
  assert.deepEqual(await kept(id), before);
  await desk.look();
  assert.equal(sent.length, 0);
  await desk.questions.answer(before, { q0: "Monday" });
  await desk.look();
  assert.equal(await desk.questions.takeBack("user-1", id), false, "the Bot heard it");
  assert.equal(sent.length, 1);
});

test("a dismissed question comes back within the day, and one is over after 14 days", async () => {
  const id = await desk.questions.keep(turn, [which("Which day?")]);
  assert.equal(await desk.questions.dismiss("user-2", id, true), false, "not theirs");
  await desk.questions.dismiss("user-1", id, true);
  assert.deepEqual(await open(), []);
  await desk.questions.dismiss("user-1", id, false);
  assert.deepEqual(await open(), ["Which day?"]);
  at += QUESTION_OPEN_MS + DAY;
  assert.equal(await desk.questions.one("user-1", id), null);
  await desk.look();
  assert.equal(await desk.questions.dismiss("user-1", id, false), false, "forgotten");
  assert.equal(sent.length, 0);
});

test("a message ends the question it is about, and leaves the others open", async () => {
  await desk.questions.keep(turn, [which("Which day?", "Monday", "Friday")]);
  await desk.questions.wrote(turn, "friday");
  assert.deepEqual([await open(), asked.length], [[], 0], "a choice needs no model");
  await desk.questions.keep(turn, [which("Which room?")]);
  judged = "none";
  await desk.questions.wrote(turn, "What is the weather?");
  assert.deepEqual(await open(), ["Which room?"]);
  judged = "1";
  await desk.questions.wrote(turn, "Take the big one upstairs");
  assert.deepEqual(await open(), []);
});

test("a word that fits the choices of two questions closes neither by itself", async () => {
  await desk.questions.keep(turn, [which("Send it?", "Yes", "No")]);
  await desk.questions.keep(turn, [which("Book the room?", "Yes", "No")]);
  judged = "none";
  await desk.questions.wrote(turn, "yes");
  assert.equal((await open()).length, 2);
});

test("the same question asked again replaces the one kept before", async () => {
  await desk.questions.keep(turn, [which("Which day?")]);
  const before = await desk.questions.of("user-1");
  const again = await desk.questions.keep(turn, [which("which  day?")]);
  // The answer in time to the same question ends what is left.
  await desk.questions.answeredInTime(turn, [which("Which room?")]);
  const left = await desk.questions.of("user-1");
  assert.ok(left.some(({ id }) => id === again));
  await desk.questions.answeredInTime(turn, [which("Which day?")]);
  assert.deepEqual([before.length, await open()], [1, []]);
});

test("only plain numbers of the list settle a question", () => {
  assert.deepEqual(readSettled("1, 3.", 2), [0]);
  for (const answer of [null, "none", "1 because they said so"])
    assert.deepEqual(readSettled(answer, 2), []);
});
