import assert from "node:assert/strict";
import { test } from "node:test";

import { testPerson } from "../access/access.fixtures";
import { botIdOf } from "./identity";
import { withOwnCheck } from "./own-check";
import type { AssignArgs } from "./goals";
import { reviewBoard } from "./review-board.fixtures";

type Work = Pick<AssignArgs, "assignee" | "done_when" | "checked_by" | "matters">;

test("work that matters is checked by the Bot that hands it over, with lines when it gave none", async (t) => {
  const { source, ada, bora, db } = await reviewBoard(t);
  await testPerson(db, "mert", { on: [ada, bora] });
  const work: Work = { assignee: bora, matters: "outside" };
  const checked = await withOwnCheck(source, ada, work, "mert");
  assert.equal(checked.checked_by, ada);
  assert.equal(checked.done_when?.length, 2);
  const own = await withOwnCheck(source, ada, { ...work, done_when: ["It is sent"] }, "mert");
  assert.deepEqual(own.done_when, ["It is sent"]);
});

test("a Bot that gives work to itself is never its own checker", async (t) => {
  const { source, bora, db } = await reviewBoard(t);
  const main = botIdOf(await source.hermes(), "default");
  await testPerson(db, "mert", { on: [bora, main] });
  await testPerson(db, "deniz", { on: [bora] });
  const work: Work = { assignee: bora, matters: "outside" };
  assert.equal((await withOwnCheck(source, bora, work, "mert")).checked_by, main);
  assert.equal(await withOwnCheck(source, bora, work, "deniz"), work);
});

test("ordinary work, and work no other Bot may check, goes over without a check", async (t) => {
  const { source, ada, bora, db } = await reviewBoard(t);
  await testPerson(db, "mert", { on: [bora] });
  const plain: Work = { assignee: bora };
  assert.equal(await withOwnCheck(source, ada, plain, "mert"), plain);
  const alone: Work = { assignee: bora, matters: "numbers" };
  assert.equal(await withOwnCheck(source, ada, alone, "mert"), alone);
  assert.equal(await withOwnCheck(source, ada, alone, null), alone);
});
