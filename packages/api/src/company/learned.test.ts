import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";

import { createTestDatabase, type TestDatabase } from "@novogent/db/testing";

import { keepLearned, readLearned } from "./learned";
import { forgetChats, forgetTopic } from "./topic-removal";

let store: TestDatabase;
beforeEach(() => {
  store = createTestDatabase();
});
afterEach(() => store.close());

const chat = { botId: "ada", topic: null };
const topic = { botId: "ada", topic: "20260101_100000_abc123" };
const learned = (id: string, at: number) => ({
  type: "learned" as const,
  id,
  text: `Memory updated ${id}`,
  at,
});
const idsIn = async (place: typeof chat | typeof topic) =>
  (await readLearned(store.db, place)).map(({ id }) => id);

test("what a Bot learned stays in its chat, once however many streams told of it", async () => {
  await keepLearned(store.db, chat, learned("b", 2_000));
  await Promise.all([
    keepLearned(store.db, chat, learned("a", 1_000)),
    keepLearned(store.db, chat, learned("a", 1_000)),
  ]);
  assert.deepEqual(await idsIn(chat), ["a", "b"]);
});

test("it is read in no other chat and goes with a deleted topic or Bot", async () => {
  await keepLearned(store.db, chat, learned("a", 1_000));
  await keepLearned(store.db, topic, learned("b", 1_000));
  assert.deepEqual(await idsIn(topic), ["b"]);
  await forgetTopic(store.db, topic);
  assert.deepEqual(await idsIn(topic), []);
  assert.deepEqual(await idsIn(chat), ["a"]);
  await keepLearned(store.db, { botId: "bora", topic: null }, learned("c", 1_000));
  await forgetChats(store.db, "ada");
  assert.deepEqual(await idsIn(chat), []);
  assert.deepEqual(await idsIn({ botId: "bora", topic: null }), ["c"]);
});
