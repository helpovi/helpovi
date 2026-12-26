import assert from "node:assert/strict";
import { test } from "node:test";

import { approvalReason, foldedReason } from "./asks.ts";

const reason = (description: string) =>
  approvalReason({ kind: "approval", id: "1", choices: ["once"], target: "command", description });

test("a reason handed over escaped reads as lines, and one with real lines stays as it is", () => {
  assert.equal(reason("Hello\\nIt\\'s ready"), "Hello\nIt's ready");
  assert.equal(reason("Copy C:\\new\nthen stop"), "Copy C:\\new\nthen stop");
});

test("a long reason folds and a short one does not", () => {
  assert.equal(foldedReason("Sends a message"), null);
  assert.equal(
    foldedReason(Array(9).fill("line").join("\n")),
    `${Array(6).fill("line").join("\n")}…`,
  );
  assert.equal(foldedReason("word ".repeat(200))?.length, 360);
});
