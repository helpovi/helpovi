import assert from "node:assert/strict";
import { test } from "node:test";

import type { OpenQuestion } from "@novogent/api/schemas/open-questions";

import type { RosterRow } from "../roster.ts";
import { openCards, stillAsked } from "./open-questions.ts";
import { askStanding } from "./put-off.ts";

const question: OpenQuestion = {
  id: "o1",
  botId: "ada",
  topic: "t1",
  questions: [{ id: "q0", text: "Which day?", choices: ["Mon", "Fri"], multiple: false }],
  askedAt: 5,
  until: 10,
};

test("an open question is a card of its own for a Bot the person sees", () => {
  const rows = [{ id: "ada", bot: { id: "ada", name: "Ada" } }] as unknown as RosterRow[];
  const [card] = openCards([question], rows);
  assert.deepEqual(card?.kept, { topic: "t1", at: 5 });
  assert.deepEqual(card?.need, { kind: "question", detail: "Which day?" });
  assert.equal(card && askStanding(card).key, "ask:ada:o1");
  assert.deepEqual(openCards([question], []), []);
});

test("an answer begun while the Bot waited belongs to the question that stayed open", () => {
  const begun = { key: "ask:ada:live", botId: "ada", topic: "t1", title: "Which day?" };
  assert.equal(stillAsked([question], begun), true);
  assert.equal(stillAsked([question], { ...begun, key: "ask:ada:o1", title: "" }), true);
  assert.equal(stillAsked([question], { ...begun, topic: null }), false);
  assert.equal(stillAsked([], begun), false);
});
