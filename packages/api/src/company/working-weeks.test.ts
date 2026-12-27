import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";

import { wentOn } from "@novogent/db/schema/carry-on";
import { cardVerdict } from "@novogent/db/schema/checks";
import { workClaim } from "@novogent/db/schema/claims";
import { auditEntry, companyAppearance, decision } from "@novogent/db/schema/company";
import { askedQuestion } from "@novogent/db/schema/questions";
import { createTestDatabase, type TestDatabase } from "@novogent/db/testing";

import { workingWeeks } from "./working-weeks";

const DAY = 86_400_000;
/** A Wednesday. */
const NOW = Date.UTC(2026, 11, 16, 12);
const ada = "b~11111111111111111111111111111111";
const bora = "b~22222222222222222222222222222222";
const ago = (days: number) => new Date(NOW - days * DAY);

let store: TestDatabase;
beforeEach(async () => {
  store = createTestDatabase();
  await store.db.insert(companyAppearance).values({ id: "company", hue: 220, timeZone: "UTC" });
});
afterEach(() => store.close());

const escalation = (id: string, days: number, choice: string, more = {}) => ({
  id,
  kind: "escalation" as const,
  actorKind: "bot" as const,
  actorId: ada,
  botId: ada,
  title: "Which day?",
  options: [
    { id: "1", label: "Monday" },
    { id: "2", label: "Friday" },
  ],
  recommendation: "1",
  choice,
  status: "settled" as const,
  settledByKind: "person" as const,
  settledBy: "boss",
  settledAt: ago(days),
  createdAt: ago(days),
  ...more,
});

test("each week counts what was asked, agreed to, returned, not confirmed and continued", async () => {
  const { db } = store;
  await db.insert(askedQuestion).values([
    { id: "q1", botId: ada, at: ago(7) },
    { id: "q2", botId: ada, at: ago(1) },
    { id: "q3", botId: bora, at: ago(1) },
  ]);
  await db
    .insert(decision)
    .values([
      escalation("yes", 1, "1"),
      escalation("other", 1, "2"),
      escalation("noted", 1, "1", { note: "Only this once." }),
      escalation("silent", 1, "1", { settledByKind: "system", settledBy: null }),
      escalation("taken-back", 1, "1"),
    ]);
  await db.insert(decision).values({
    ...escalation("back", 0, "2"),
    kind: "reversal",
    actorKind: "person",
    actorId: "boss",
    reverses: "taken-back",
  });
  const answer = (id: string, agreed: boolean, more = {}) => ({
    id,
    at: ago(1),
    actorKind: "person" as const,
    actorId: "boss",
    subject: "answer",
    subjectId: id,
    after: { botId: ada, topic: null, kind: "question", agreed, ...more },
  });
  await db
    .insert(auditEntry)
    .values([
      answer("a1", true),
      answer("a2", false),
      { ...answer("a3", true), undoneBy: "a4" },
      answer("late", true, { askedAt: ago(7).getTime() }),
    ]);
  const verdict = { cardId: "c1", makerBotId: ada, byKind: "person" as const, round: 0, lines: [] };
  await db.insert(cardVerdict).values([
    { ...verdict, id: "v1", passed: false, at: ago(1) },
    { ...verdict, id: "v2", passed: true, at: ago(1) },
    { ...verdict, id: "v3", passed: false, at: ago(1), undoneAt: ago(0) },
  ]);
  await db.insert(workClaim).values([
    { id: "w1", place: "reply", botId: ada, state: "unconfirmed", claims: [], at: ago(1) },
    { id: "w2", place: "reply", botId: ada, state: "proven", claims: [], at: ago(1) },
  ]);
  await db.insert(wentOn).values({ id: "o1", place: "reply", botId: ada, at: ago(1) });

  const [before, now, ...rest] = await workingWeeks(db, ada, NOW);
  assert.deepEqual(rest, [], "no week before the first record");
  assert.deepEqual(
    [before?.questions, before?.agreed, before?.wentOn],
    [1, 1, 0],
    "a late yes belongs to the week of its question",
  );
  assert.deepEqual(now, {
    start: Date.UTC(2026, 11, 14),
    questions: 6,
    agreed: 2,
    returned: 1,
    unconfirmed: 1,
    wentOn: 1,
  });
  const all = await workingWeeks(db, null, NOW);
  assert.equal(all.at(-1)?.questions, 7, "all Bots together");
});

test("without a record there is this week alone, with nothing in it", async () => {
  const weeks = await workingWeeks(store.db, ada, NOW);
  assert.equal(weeks.length, 1);
  assert.deepEqual(
    { ...weeks[0], start: 0 },
    { start: 0, questions: 0, agreed: 0, returned: 0, unconfirmed: 0, wentOn: 0 },
  );
});
