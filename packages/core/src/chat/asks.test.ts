import assert from "node:assert/strict";
import { test } from "node:test";

import { approvalReason, foldedReason, numberedAnswer } from "./asks.ts";

const reason = (description: string) =>
  approvalReason({ kind: "approval", id: "1", choices: ["once"], target: "command", description });

test("a reason handed over escaped reads as lines, and one with real lines stays as it is", () => {
  assert.equal(reason("Hello\\nIt\\'s ready"), "Hello\nIt's ready");
  assert.equal(reason("Copy C:\\new\nthen stop"), "Copy C:\\new\nthen stop");
});

test("a number answers the one open question with choices, and nothing else", () => {
  const asking = (choices: string[], multiple = false) => ({
    kind: "question" as const,
    id: "q",
    questions: [{ id: "1", text: "Which?", choices, multiple }],
  });
  const answerTo = (message: string, ...asks: ReturnType<typeof asking>[]) =>
    numberedAnswer(asks, message)?.answer ?? null;
  const colours = asking(["Blue", "Green", "Red"]);
  assert.equal(answerTo(" 2 ", colours), "Green");
  assert.equal(answerTo("3, 1", asking(["Blue", "Green", "Red"], true)), "Blue, Red");
  for (const message of ["0", "4", "1 2", "2 please"])
    assert.equal(answerTo(message, colours), null);
  assert.equal(answerTo("2", asking(["In 2 days", "In 5 days"])), null, "the figure may be meant");
  assert.equal(answerTo("2", colours, colours), null);
});

test("a long reason folds and a short one does not", () => {
  assert.equal(foldedReason("Sends a message"), null);
  assert.equal(
    foldedReason(Array(9).fill("line").join("\n")),
    `${Array(6).fill("line").join("\n")}…`,
  );
  assert.equal(foldedReason("word ".repeat(200))?.length, 360);
});
