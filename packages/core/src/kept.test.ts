import assert from "node:assert/strict";
import { test } from "node:test";

import { draftStore, syncedDrafts, type DraftContent } from "./chat/drafts.ts";
import { asideKey, readKept, type KeptForm } from "./kept.ts";
import { changedForm, rebasedForm } from "./queries/unsaved.ts";

const store = (held: Map<string, string>) => ({
  getItem: (key: string) => held.get(key) ?? null,
  setItem: (key: string, value: string) => void held.set(key, value),
  removeItem: (key: string) => void held.delete(key),
});

/** Version 1 kept a bare list of names, version 2 keeps the open one beside it. */
interface Two {
  open: string | null;
  all: string[];
}
const one: KeptForm<string[]> = {
  safeParse: (value) =>
    Array.isArray(value) ? { success: true, data: value } : { success: false },
};
const two: KeptForm<Two> = {
  safeParse: (value) =>
    value && typeof value === "object" && "open" in value && "all" in value
      ? { success: true, data: value as Two }
      : { success: false },
};
const fromOne = (value: unknown) => (Array.isArray(value) ? { open: null, all: value } : value);

test("a form is kept from its first change until it stands as it started", () => {
  const blank = { title: "", waitsFor: [] as string[] };
  const typed = changedForm(null, blank, { title: "Plan" });
  assert.deepEqual(typed, { title: "Plan", waitsFor: [] });
  assert.equal(changedForm(typed, blank, { title: "" }), null);
  assert.equal(changedForm(null, blank, { waitsFor: [] }), null);
});

test("an edit takes in what was saved meanwhile and says when both changed one part", () => {
  const from = { title: "Plan", body: "", hours: [9] };
  const mine = { ...from, title: "Budget plan" };
  assert.deepEqual(rebasedForm(mine, from, { ...from, hours: [9, 17] }), {
    form: { title: "Budget plan", body: "", hours: [9, 17] },
    clash: false,
  });
  const clashed = rebasedForm(mine, from, { ...from, title: "Travel plan" });
  assert.deepEqual([clashed.form.title, clashed.clash], ["Budget plan", true]);
});

test("an earlier release's value is carried over once, and going back finds it again", () => {
  const held = new Map([["list", '["ada"]']]);
  const storage = store(held);
  const carried = { open: null, all: ["ada"] };
  assert.deepEqual(readKept(storage, "list", two, { earlier: [fromOne] }), carried);
  assert.equal(held.get("list"), JSON.stringify(carried));
  assert.equal(held.get(asideKey("list")), '["ada"]');
  // The second read needs no conversion any more.
  assert.deepEqual(readKept(storage, "list", two), carried);

  // Version 1 again: it reads its own list, and version 2's lies aside.
  assert.deepEqual(readKept(storage, "list", one, { orAside: true }), ["ada"]);
  assert.equal(held.get("list"), '["ada"]');
  assert.equal(held.get(asideKey("list")), JSON.stringify(carried));
});

test("a value nothing can read lies aside before the next write, and a full store loses nothing", () => {
  const held = new Map([["list", '"something else"']]);
  assert.equal(readKept(store(held), "list", two, { earlier: [fromOne] }), null);
  assert.equal(held.get(asideKey("list")), '"something else"');

  const full = new Map([["list", '["ada"]']]);
  const refusing = {
    ...store(full),
    setItem: () => {
      throw new Error("full");
    },
  };
  assert.deepEqual(readKept(refusing, "list", two, { earlier: [fromOne] }), {
    open: null,
    all: ["ada"],
  });
  assert.deepEqual([...full], [["list", '["ada"]']]);
});

test("a draft this version cannot read never empties the one in the account", async () => {
  const held = new Map([
    ["helpovi:draft:ada", '{"words":"begun in a later version"}'],
    ["helpovi:draft:~ada", "3 unsaved"],
  ]);
  const saved: DraftContent[] = [];
  const drafts = syncedDrafts(
    store(held),
    {
      get: () => Promise.resolve({ text: "in the account", quotes: [], version: 3 }),
      save: (_chat, draft) => {
        saved.push(draft);
        return Promise.resolve({ version: 4 });
      },
    },
    1000,
  );
  assert.equal((await drafts.pull("ada"))?.text, "in the account");
  assert.deepEqual(saved, []);
  assert.equal(draftStore(store(held)).read("ada").text, "in the account");
  assert.equal(held.get(asideKey("helpovi:draft:ada")), '{"words":"begun in a later version"}');
});
