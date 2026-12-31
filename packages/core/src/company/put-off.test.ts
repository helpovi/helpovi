import assert from "node:assert/strict";
import { test } from "node:test";

import { putOffItemSchema } from "@helpovi/api/schemas/put-off";

import {
  cardStanding,
  decisionStanding,
  fullDiskStanding,
  openBrowserStanding,
  putOffsOf,
  repairStanding,
  splitPutOff,
  stalledGoalStanding,
} from "./put-off.ts";

const HOUR = 3_600_000;
const NOW = Date.UTC(2026, 11, 2, 9, 0);

test("what was put off leaves the list until its time or until it asks something new", () => {
  const cards = [
    { id: "t-1", kind: "needs_input" as const, since: 5 },
    { id: "t-2", kind: "needs_input" as const, since: 6 },
  ];
  const off = putOffsOf([
    { item: "card:t-1", until: NOW + HOUR, mark: cardStanding(cards[0]!).mark, since: NOW },
  ]);
  const ids = (list: typeof cards, now = NOW) => {
    const { here, away } = splitPutOff(list, cardStanding, off, now);
    return [here.map((each) => each.id), away.map(({ item }) => item.id)];
  };
  assert.deepEqual(ids(cards), [["t-2"], ["t-1"]]);
  assert.deepEqual(ids(cards, NOW + HOUR), [["t-1", "t-2"], []]);
  assert.deepEqual(ids([{ ...cards[0]!, since: 9 }]), [["t-1"], []]);
});

test("an open browser taken off the list is back only once it began anew", () => {
  const open = { botId: "bot-1", since: 5 };
  const { key: item, mark } = openBrowserStanding(open);
  const off = putOffsOf([{ item, until: 8.64e15, mark, since: NOW }]);
  const here = (each: typeof open) =>
    splitPutOff([each], openBrowserStanding, off, NOW).here.length;
  assert.equal(here(open), 0);
  assert.equal(here({ ...open, since: 9 }), 1);
});

test("a full disk taken off the list is back once it got worse", () => {
  const { key: item, mark } = fullDiskStanding({ since: 5 });
  assert.ok(putOffItemSchema.safeParse(item).success);
  const off = putOffsOf([{ item, until: 8.64e15, mark, since: NOW }]);
  const here = (since: number) => splitPutOff([{ since }], fullDiskStanding, off, NOW).here.length;
  assert.deepEqual([here(5), here(9)], [0, 1]);
});

test("a goal without a next step taken off the list is back once its search stopped again", () => {
  const goal = { goalId: "goal-1", since: 5 };
  const { key: item, mark } = stalledGoalStanding(goal);
  assert.ok(putOffItemSchema.safeParse(item).success);
  const off = putOffsOf([{ item, until: 8.64e15, mark, since: NOW }]);
  const here = (each: typeof goal) =>
    splitPutOff([each], stalledGoalStanding, off, NOW).here.length;
  assert.equal(here(goal), 0);
  assert.equal(here({ ...goal, since: 9 }), 1);
});

test("a repair taken off the list is back once it works again", () => {
  const repair = { id: "account:x", cause: "key" as const, since: 5, fixed: false };
  const { key: item, mark } = repairStanding(repair);
  const off = putOffsOf([{ item, until: 8.64e15, mark, since: NOW }]);
  const here = (each: typeof repair) => splitPutOff([each], repairStanding, off, NOW).here.length;
  assert.equal(here(repair), 0);
  assert.equal(here({ ...repair, fixed: true }), 1);
});

test("a decision is back a day before it is due", () => {
  const view = { id: "d1", deadline: NOW + 48 * HOUR };
  const off = putOffsOf([{ item: "decision:d1", until: NOW + 72 * HOUR, mark: "", since: NOW }]);
  const { away } = splitPutOff([view], decisionStanding, off, NOW);
  assert.equal(away[0]?.until, NOW + 24 * HOUR);
  assert.equal(splitPutOff([view], decisionStanding, off, NOW + 24 * HOUR).here.length, 1);
});
