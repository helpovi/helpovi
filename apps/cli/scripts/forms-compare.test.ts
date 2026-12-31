import assert from "node:assert/strict";
import { test } from "node:test";

import { formOf } from "@helpovi/api/api-forms";
import { z } from "zod";

import { breaks, formsFile, misfits, readForms, type Forms } from "./forms-compare.ts";

const taken = (then: z.ZodType, now: z.ZodType) =>
  misfits(formOf(then, "input"), formOf(now, "input"), "taken");
const shown = (then: z.ZodType, now: z.ZodType) =>
  misfits(formOf(now, "output"), formOf(then, "output"), "shown");

const card = z.object({
  id: z.string().max(40),
  state: z.enum(["open", "done"]),
  due: z.number().nullable(),
  people: z.array(z.object({ id: z.string() })),
});

test("what only grew still takes the last release's requests and shows its answers", () => {
  const grown = z.object({
    id: z.string().max(80),
    state: z.enum(["open", "done", "parked"]),
    due: z.number().nullable(),
    people: z.array(z.object({ id: z.string(), name: z.string().optional() })),
    note: z.string().optional(),
  });
  assert.deepEqual(taken(card, grown), []);
  assert.deepEqual(shown(card, grown), []);
  // A stream may tell of a new kind of event, which an older app passes over.
  const text = z.object({ type: z.literal("text"), text: z.string() });
  const done = z.object({ type: z.literal("done") });
  const pause = z.object({ type: z.literal("pause"), until: z.number() });
  assert.deepEqual(
    shown(
      z.discriminatedUnion("type", [text, done]),
      z.discriminatedUnion("type", [text, done, pause]),
    ),
    [],
  );
});

test("a request the last release sends and the new version refuses or ignores is named", () => {
  assert.deepEqual(taken(card, card.extend({ board: z.string() })), ["$.board: is needed now"]);
  assert.deepEqual(taken(card, card.omit({ due: true })), ["$.due: is no longer read"]);
  assert.deepEqual(taken(card, card.extend({ state: z.enum(["open"]) })), [
    '$.state: no longer takes ["done"]',
  ]);
  assert.deepEqual(taken(card, card.extend({ id: z.string().max(20) })), [
    "$.id: maxLength is 20, where it was 40",
  ]);
  assert.deepEqual(taken(card, card.extend({ due: z.string().nullable() })), [
    "$.due: is number, where string or null fits",
  ]);
});

test("an answer that lost something the last release shows is named, inside lists and kinds too", () => {
  assert.deepEqual(shown(card, card.omit({ state: true })), ["$.state: is gone"]);
  assert.deepEqual(shown(card, card.partial({ due: true })), ["$.due: may be missing"]);
  assert.deepEqual(shown(card, card.extend({ id: z.string().nullable() })), [
    "$.id: is null, where string fits",
  ]);
  assert.deepEqual(shown(card, card.extend({ people: z.array(z.object({ name: z.string() })) })), [
    "$.people[].id: is gone",
  ]);
  const event = (field: string) =>
    z.discriminatedUnion("type", [
      z.object({ type: z.literal("text"), [field]: z.string() }),
      z.object({ type: z.literal("done") }),
    ]);
  assert.deepEqual(shown(event("text"), event("words")), ["$.text: is gone"]);
});

test("a form that holds itself is compared once", () => {
  interface Folder {
    name: string;
    inner: Folder[];
  }
  const folder: z.ZodType<Folder> = z.lazy(() =>
    z.object({ name: z.string(), inner: z.array(folder) }),
  );
  interface Other {
    title: string;
    inner: Other[];
  }
  const other: z.ZodType<Other> = z.lazy(() =>
    z.object({ title: z.string(), inner: z.array(other) }),
  );
  assert.deepEqual(shown(folder, folder), []);
  assert.ok(shown(folder, other).includes("$.name: is gone"));
});

test("a removed procedure, a stored form without its reader and a changed migration are breaks", () => {
  const forms: Forms = {
    version: "0.1.0",
    api: {
      "board.list": { input: null, output: formOf(card, "output") },
      "board.old": { input: null, output: null },
    },
    stored: { draft: { written: formOf(card, "output"), read: formOf(card, "input") } },
    migrations: { "1_first": "aa", "2_second": "bb" },
  };
  assert.deepEqual(readForms(formsFile(forms)), forms);
  assert.equal(breaks(forms, forms, false).size, 0);
  const next = card.omit({ id: true });
  const now: Forms = {
    version: "0.2.0",
    api: {
      "board.list": { input: formOf(z.object({ board: z.string() }), "input"), output: null },
    },
    stored: { draft: { written: formOf(next, "output"), read: formOf(next, "input") } },
    migrations: { "1_first": "changed" },
  };
  assert.deepEqual(
    [...breaks(forms, now, false).keys()],
    [
      "board.list input",
      "board.list output",
      "board.old removed",
      "stored draft",
      "migration 1_first",
      "migration 2_second",
    ],
  );
  // Raising the oldest app lets the API change, never what is stored.
  assert.deepEqual(
    [...breaks(forms, now, true).keys()],
    ["stored draft", "migration 1_first", "migration 2_second"],
  );
});
