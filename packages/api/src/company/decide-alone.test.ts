import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";

import { auditEntry, decision } from "@novogent/db/schema/company";
import { createTestDatabase, type TestDatabase } from "@novogent/db/testing";
import { HermesHub } from "@novogent/hermes";

import { accessFor } from "../access/access";
import { testPerson } from "../access/access.fixtures";
import { FROM_NOW_ON } from "../schemas/company";
import { DECIDE_LEFT_DAYS } from "../schemas/decide-alone";
import { leaveDecideAlone, readDecideAlone } from "./decide-alone";
import { botIdOf } from "./identity";
import { bindTestProfiles } from "./identity.fixtures";
import { sameKind } from "./words-alike";

const DAY = 86_400_000;
const NOW = Date.now();

let store: TestDatabase;
let hub: HermesHub;
let ada: string;
beforeEach(async () => {
  store = createTestDatabase();
  hub = new HermesHub({ install: { home: "unused", bin: "unused", agentDir: "unused" } });
  await bindTestProfiles(store.db, hub, ["default", "ada"]);
  ada = botIdOf(hub, "ada");
  await testPerson(store.db, "boss", { owner: true });
  await testPerson(store.db, "other", { owner: true });
});
afterEach(async () => {
  await hub.close();
  store.close();
});

/** An escalation of ada's that `boss` answered `daysAgo` with the recommended option, or another. */
async function asked(
  daysAgo: number,
  title: string,
  more: Partial<typeof decision.$inferInsert> = {},
): Promise<void> {
  const at = new Date(NOW - daysAgo * DAY);
  await store.db.insert(decision).values({
    id: `${title}-${daysAgo}`,
    kind: "escalation",
    actorKind: "bot",
    actorId: ada,
    botId: ada,
    title,
    options: [
      { id: "1", label: "Approve" },
      { id: "2", label: "Refuse" },
    ],
    recommendation: "1",
    choice: "1",
    status: "settled",
    settledByKind: "person",
    settledBy: "boss",
    settledAt: at,
    createdAt: at,
    ...more,
  });
}

const read = async (who = "boss", now = NOW) =>
  readDecideAlone(store.db, await accessFor({ db: store.db }, who), now);

test("questions about different cases are one kind, different questions are not", () => {
  assert.ok(
    sameKind("Refund order 4411 for the late parcel?", "Refund order 98 for a late parcel?"),
  );
  assert.ok(
    !sameKind("Refund order 4411 for the late parcel?", "Which venue for the summer party?"),
  );
});

test("five plain yeses in a row bring one offer, and a no keeps it away for its time", async () => {
  for (let day = 5; day >= 2; day--)
    await asked(day, `Refund order ${day} for the late parcel?`, {
      amount: { value: day * 10, currency: "EUR" },
    });
  await asked(1.5, "Which venue for the summer party?", { choice: "2" });
  assert.deepEqual(await read(), [], "four are too few");
  await asked(1, "Refund order 1 for the late parcel?");
  const [offer, ...rest] = await read();
  assert.ok(offer);
  assert.deepEqual(rest, []);
  assert.deepEqual(
    [offer.botId, offer.questions.length, offer.questions[0]?.decided, offer.own],
    [ada, 5, "Approve", false],
  );
  assert.deepEqual(offer.each, { value: 50, currency: "EUR" });

  await leaveDecideAlone(store.db, offer, "boss", NOW);
  assert.deepEqual(await read(), []);
  assert.equal((await read("boss", NOW + (DECIDE_LEFT_DAYS + 1) * DAY)).length, 1);
});

test("another answer, a note, a permission that stands or work from outside brings no offer", async () => {
  const title = "Refund the order for the late parcel?";
  for (let day = 6; day >= 2; day--) await asked(day, title);
  assert.equal((await read()).length, 1);
  await asked(1, title, { note: "Only this once." });
  assert.deepEqual(await read(), [], "a note is more than a yes");

  const venue = "Book the usual venue for the meeting?";
  for (let day = 6; day >= 2; day--) await asked(day, venue, { data: { outside: true } });
  assert.deepEqual(await read(), [], "words from outside");

  const paper = "Order printer paper from the usual shop?";
  for (let day = 6; day >= 2; day--) await asked(day, paper);
  assert.equal((await read()).length, 1);
  await asked(1, paper, {
    actorKind: "person",
    actorId: "boss",
    options: [{ id: FROM_NOW_ON, label: "Approve" }],
    choice: FROM_NOW_ON,
    data: { lasting: { covers: paper, actions: [], each: null, days: 90 } },
  });
  assert.deepEqual(await read(), [], "it decides these already");
});

test("what an owner answered in their own chats is offered to that owner alone", async () => {
  for (let day = 5; day >= 1; day--)
    await store.db.insert(auditEntry).values({
      id: `answer-${day}`,
      at: new Date(NOW - day * DAY),
      actorKind: "person",
      actorId: "boss",
      subject: "answer",
      subjectId: `ask-${day}`,
      after: {
        botId: ada,
        topic: null,
        kind: "question",
        choice: null,
        asked: "Which colour should the cover be?",
        said: "Oat",
        patterns: null,
        agreed: true,
      },
    });
  const [offer] = await read();
  assert.deepEqual([offer?.own, offer?.questions[0]?.decided], [true, "Oat"]);
  assert.deepEqual(await read("other"), []);
});
