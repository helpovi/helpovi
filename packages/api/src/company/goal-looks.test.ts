import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";

import { quietAsk } from "@novogent/db/schema/card-runs";
import { goal, goalDrive, goalMeasurement, workLink } from "@novogent/db/schema/goals";
import { asc, like } from "drizzle-orm";

import { testPerson } from "../access/access.fixtures";
import { dayKey } from "../schemas/time-zone";
import { createCompanyCard } from "./company-board";
import { stalledGoals } from "./goal-drive";
import { goalDesk, WaitRefused } from "./goals";
import { botIdOf } from "./identity";
import { followOverdue } from "./overdue";
import { reviewBoard } from "./review-board.fixtures";

const HOUR = 60 * 60_000;
const DAY = 24;
const OWNER = { kind: "person", id: "ece" } as const;

/** A goal of at least 100 orders, whose last number bora brought. */
async function setup(t: TestContext, value: number) {
  const board = await reviewBoard(t);
  const { source, db, ada, bora } = board;
  const main = botIdOf(await source.hermes(), "default");
  await testPerson(db, "ece", { owner: true, on: [ada, bora, main] });
  const start = Date.now();
  await db
    .insert(goal)
    .values({ id: "goal-1", title: "Orders", target: 100, unit: "orders", kind: "atLeast" });
  const measure = (id: string, number: number, hours: number) =>
    db.insert(goalMeasurement).values({
      id,
      goalId: "goal-1",
      value: number,
      unit: "orders",
      sourceFile: "orders.csv",
      actorKind: "bot",
      actorId: bora,
      at: new Date(start + hours * HOUR),
    });
  await measure("m1", value, -1);
  const logged: string[] = [];
  const look = followOverdue(source, (line) => logged.push(line));
  /** The looks so far; an old number is asked for with a key of its own. */
  const asked = () =>
    db.select().from(quietAsk).where(like(quietAsk.key, "drive:%")).orderBy(asc(quietAsk.at));
  return {
    ...board,
    start,
    logged,
    measure,
    look: (hours: number) => look(start + hours * HOUR),
    desk: goalDesk(source),
    asked,
    drive: async () => (await db.select().from(goalDrive))[0],
    /** The Bot ends its look having done nothing on record. */
    async endLook() {
      board.work.finish((await asked()).at(-1)?.cardId ?? "", "Nothing to do.");
    },
  };
}

test("a goal behind its target gets a look after a day, and its handed-over work counts as the step", async (t) => {
  const s = await setup(t, 40);
  await s.look(0);
  assert.equal((await s.asked()).length, 0, "the first look waits a day");
  await s.look(25);
  await s.look(26);
  const [first, ...more] = await s.asked();
  assert.deepEqual([first?.botId, more.length], [s.bora, 0]);
  const body = s.detail(first?.cardId ?? "").task.body ?? "";
  assert.match(body, /is behind, and no work for it is open[\s\S]*40 "orders"[\s\S]*goals\.wait/);
  assert.doesNotMatch(body, /those cards/);

  const { id } = await createCompanyCard(
    s.source,
    { botId: s.ada, title: "Write to the old buyers", body: "", goalMode: false },
    "ece",
  );
  await s.db.insert(workLink).values({
    cardId: id,
    goalId: "goal-1",
    title: "Write to the old buyers",
    assignee: s.ada,
    assignedBy: s.bora,
    createdAt: new Date(s.start + 26 * HOUR),
  });
  await s.endLook();
  await s.look(27);
  const drive = await s.drive();
  assert.deepEqual([drive?.result, drive?.fruitless], ["work", 0]);
  await s.look(27 + DAY);
  assert.equal((await s.asked()).length, 1);
  await s.look(28 + 2 * DAY);
  assert.equal((await s.asked()).length, 2, "it is still behind two days later");
  assert.deepEqual(s.logged, []);
});

test("a goal that is reached, and one on track with open work, get no look", async (t) => {
  const reached = await setup(t, 120);
  await reached.look(0);
  await reached.look(25);
  assert.equal(await reached.drive(), undefined);

  const working = await setup(t, 40);
  await working.desk.markGoal(OWNER, { id: "goal-1", state: "onTrack", note: "An order" }, "ece");
  const { id } = await createCompanyCard(
    working.source,
    { botId: working.ada, title: "Pack the order", body: "", goalMode: false },
    "ece",
  );
  await working.db.insert(workLink).values({
    cardId: id,
    goalId: "goal-1",
    title: "Pack the order",
    assignee: working.ada,
    assignedBy: "",
  });
  await working.look(0);
  await working.look(25);
  assert.equal(await working.drive(), undefined);
  assert.equal((await working.asked()).length, 0);
});

test("three looks that lead to nothing stop, are shown, and begin again once a person changes the goal", async (t) => {
  const s = await setup(t, 40);
  await s.look(0);
  for (const hours of [25, 75, 173]) {
    await s.look(hours);
    await s.endLook();
    await s.look(hours + 1);
  }
  assert.equal((await s.asked()).length, 3);
  assert.deepEqual(
    (await stalledGoals(s.db)).map(({ goalId }) => goalId),
    ["goal-1"],
  );
  await s.look(174 + 20 * DAY);
  assert.equal((await s.asked()).length, 3);

  await s.measure("m2", 41, 175 + 20 * DAY);
  await s.look(176 + 20 * DAY);
  assert.equal((await s.asked()).length, 4, "a new number brings one more look");
  await s.endLook();
  await s.look(177 + 20 * DAY);
  await s.look(177 + 40 * DAY);
  assert.equal((await s.asked()).length, 4);
  assert.equal((await stalledGoals(s.db)).length, 1);

  await s.desk.saveGoal(OWNER, {
    id: "goal-1",
    title: "Orders",
    target: 90,
    unit: "orders",
    sourceFile: null,
  });
  assert.deepEqual(await stalledGoals(s.db), []);
  await s.look(178 + 40 * DAY);
  await s.look(180 + 41 * DAY);
  assert.equal((await s.asked()).length, 5);
});

test("a person's change during a look gives the search three looks again", async (t) => {
  const s = await setup(t, 40);
  await s.look(0);
  for (const hours of [25, 75]) {
    await s.look(hours);
    await s.endLook();
    await s.look(hours + 1);
  }
  await s.look(173);
  assert.equal((await s.asked()).length, 3);
  await s.desk.markGoal(OWNER, { id: "goal-1", state: "behind", note: "No orders" }, "ece");
  await s.endLook();
  await s.look(174);
  assert.equal((await s.drive())?.fruitless, 1);
  assert.deepEqual(await stalledGoals(s.db), []);
  await s.look(175 + 2 * DAY);
  assert.equal((await s.asked()).length, 4, "the next look is a card of its own");
});

test("a stopped search stays stopped while the same number keeps coming", async (t) => {
  const s = await setup(t, 40);
  await s.look(0);
  for (const hours of [25, 75, 173]) {
    await s.look(hours);
    await s.endLook();
    await s.look(hours + 1);
  }
  for (let day = 1; day <= 12; day++) await s.measure(`same-${day}`, 40, 174 + day * DAY);
  await s.look(175 + 12 * DAY);
  assert.equal((await s.asked()).length, 3);
});

test("a Bot's date is kept, only the looking Bot gives one, and a person's own goal is left alone", async (t) => {
  const s = await setup(t, 40);
  await s.look(0);
  await s.look(25);
  const until = (days: number) => ({
    id: "goal-1",
    until: dayKey(s.start + days * DAY * HOUR, "UTC"),
    reason: "The fair opens",
  });
  assert.equal(await s.desk.waitUntil(s.ada, until(20)), null);
  await assert.rejects(s.desk.waitUntil(s.bora, until(-3)), WaitRefused);
  assert.ok(await s.desk.waitUntil(s.bora, until(20)));
  await s.endLook();
  await s.look(26);
  assert.equal((await s.drive())?.result, "waits");
  await s.look(18 * DAY);
  assert.equal((await s.asked()).length, 1);
  await s.look(22 * DAY);
  assert.equal((await s.asked()).length, 2);

  await s.endLook();
  await s.desk.leaveGoal(OWNER, "goal-1", "ece");
  await s.look(22 * DAY + 1);
  await s.look(60 * DAY);
  assert.equal((await s.asked()).length, 2);
  const [view] = (await s.desk.state()).goals;
  assert.equal(view?.drive?.left?.by, "ece");
});

test("a look that stands still until a person helps says so, and no other look joins it", async (t) => {
  const s = await setup(t, 40);
  await s.look(0);
  await s.look(25);
  const look = async () => (await s.desk.state()).goals[0]?.drive?.look;
  assert.equal((await look())?.needsPerson, undefined);
  const { task } = s.detail((await s.asked())[0]?.cardId ?? "");
  task.status = "blocked";
  assert.equal((await look())?.needsPerson, true);
  await s.look(25 + 10 * DAY);
  assert.equal((await s.asked()).length, 1);
});
