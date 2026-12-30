import assert from "node:assert/strict";
import { test } from "node:test";

import { FILE_MARK, proceduresOf } from "../action-catalog";
import { appRouter } from "../routers";
import {
  assistantActions,
  FILE_MAX,
  findAssistantActions,
  HIDDEN_ON,
  NOT_FOR_ASSISTANTS,
  runAssistantAction,
} from "./actions";
import { ASSISTANT_READS } from "./reads";

const known = assistantActions(appRouter);
/** A context no call here reaches: each is refused before its procedure runs. */
const nobody = {
  db: undefined as never,
  hermes: undefined as never,
  trustedOrigins: [],
  session: null,
};

test("an assistant reaches every procedure but the ones listed with a reason", () => {
  for (const name of Object.keys(NOT_FOR_ASSISTANTS))
    assert.ok(known.has(name), `${name} is no procedure`);
  const refused = [...known].flatMap(([name, entry]) => ("action" in entry ? [] : [name]));
  assert.deepEqual(refused.toSorted(), Object.keys(NOT_FOR_ASSISTANTS).toSorted());
  assert.equal(known.size, proceduresOf(appRouter).length);
});

test("a reading action is one an assistant can run", () => {
  for (const name of ASSISTANT_READS) {
    const entry = known.get(name);
    assert.ok(entry && "action" in entry, `${name} is no action an assistant runs`);
    assert.equal(entry.action.reads, true);
  }
});

test("a hidden value names the page a person reads it on", () => {
  for (const [name, entry] of known)
    if ("action" in entry && entry.hides.length > 0)
      assert.ok(HIDDEN_ON[name], `${name} hides ${entry.hides.join(", ")} and names no page`);
});

test("the read tool refuses an action that may change something", async () => {
  const run = await runAssistantAction(nobody, "board.create", { title: "x" }, { reads: true });
  assert.deepEqual(run, {
    ok: false,
    problem: "board.create may change something. Run it with run_helpovi_action.",
  });
  const none = await runAssistantAction(nobody, "bots.events", {}, {});
  assert.ok(!none.ok && /never ends/.test(none.problem));
});

test("a file goes in as base64 within the stated size", async () => {
  const entry = known.get("board.attach");
  assert.ok(entry && "action" in entry);
  assert.match(JSON.stringify(entry.action.input), new RegExp(`"${FILE_MARK}":true`));
  const large = Buffer.alloc(FILE_MAX + 1).toString("base64");
  const run = await runAssistantAction(
    nobody,
    "board.attach",
    { id: "t_1", file: { name: "a.txt", type: "text/plain", base64: large } },
    {},
  );
  assert.ok(!run.ok && /larger than 5 MB/.test(run.problem), JSON.stringify(run));
});

test("an action is found by words, with whether it only reads", () => {
  const found = findAssistantActions("list the board's tasks");
  assert.ok(Array.isArray(found.actions));
  const list = found.actions.find((action) => action.name === "board.list");
  assert.equal(list?.reads, true);
});
