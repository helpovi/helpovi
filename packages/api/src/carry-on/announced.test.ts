import assert from "node:assert/strict";
import { test } from "node:test";

import { handsOver, putsQuestion } from "./announced";

test("a text that ends in a question is left to the person, in any script", () => {
  for (const text of [
    "Shall I also send it?",
    "**Devam edeyim mi?**",
    "続けますか？ )",
    "هل أكمل؟",
  ])
    assert.equal(putsQuestion(text), true, text);
  for (const text of ["Şimdi raporu hazırlıyorum.", "Why? Because it rained."])
    assert.equal(putsQuestion(text), false, text);
});

test("work given to somebody or set for later is no step of the Bot's own", () => {
  assert.equal(handsOver("assign_work"), true);
  assert.equal(handsOver("run_novogent_action", "routines.create"), true);
  assert.equal(handsOver("cronjob_manage", "create"), true);
  for (const read of ["board.list", "board.card", "waits.all", "workPlans.ofCard"])
    assert.equal(handsOver("run_novogent_action", read), false, read);
  assert.equal(handsOver("cronjob_manage", "list"), false);
  assert.equal(handsOver("read_file"), false);
});
