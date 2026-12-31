import assert from "node:assert/strict";
import { test } from "node:test";

import { recallSent, sentInChat, sentWords, type Recalled } from "./recall.ts";
import type { TimelineEntry } from "./timeline.ts";

const user = (id: string, text: string, author?: string): TimelineEntry => ({
  kind: "user",
  id,
  text,
  at: null,
  rowId: null,
  attachments: [],
  ...(author ? { author: { id: author, name: author } } : {}),
});

test("the arrows walk through the reader's own messages and back to an empty box", () => {
  const sent = sentInChat(
    [
      user("1", "First", "ann"),
      user("2", "Not mine", "ben"),
      user("3", "Second", "ann"),
      user("4", "Second", "ann"),
      user("5", " ", "ann"),
    ],
    { id: "ann", name: "ann" },
  );
  assert.deepEqual(sent, ["Second", "First"]);

  let recalled: Recalled | null = null;
  let text = "";
  const press = (direction: "older" | "newer") => {
    const next = recallSent(sent, { text, caret: text.length, recalled }, direction);
    if (next) ({ text } = recalled = next);
    return next !== null;
  };
  assert.equal(press("newer"), false, "an empty box has nothing newer");
  press("older");
  assert.equal(text, "Second");
  press("older");
  assert.equal(text, "First");
  assert.equal(press("older"), false, "the oldest one stays");
  press("newer");
  assert.equal(text, "Second");
  press("newer");
  assert.equal(text, "");
});

test("words of the person's own and a caret moved into the text keep the arrows", () => {
  const sent = sentWords(["One\nTwo"]);
  const recalled = { at: 0, text: "One\nTwo" };
  assert.equal(recallSent(sent, { text: "New", caret: 3, recalled: null }, "older"), null);
  assert.equal(recallSent(sent, { text: "One\nTwo!", caret: 8, recalled }, "newer"), null);
  assert.equal(recallSent(sent, { text: "One\nTwo", caret: 5, recalled }, "newer"), null);
  assert.deepEqual(recallSent(sent, { text: "One\nTwo", caret: 7, recalled }, "newer"), {
    at: -1,
    text: "",
  });
});
