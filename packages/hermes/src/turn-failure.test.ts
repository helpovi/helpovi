import assert from "node:assert/strict";
import { test } from "node:test";

import { runFailure } from "./routines";
import {
  isFailureNotice,
  isRestartNotice,
  isStopNotice,
  stepsUsedUp,
  refusalOf,
  storedFailure,
  turnFailure,
} from "./turn-failure";

test("a failed turn's cause is read from Hermes's descriptor, and its end of a limit in milliseconds", () => {
  assert.deepEqual(
    turnFailure({
      layer: "provider",
      code: "rate_limit",
      retryable: true,
      provider: "openai-codex",
      provider_label: "OpenAI Codex",
      resets_at: 1_800_000_000.5,
    }),
    {
      layer: "provider",
      code: "rate_limit",
      service: "OpenAI Codex",
      resetsAt: 1_800_000_000_500,
    },
  );
  assert.equal(
    turnFailure({ layer: "auth", code: "auth", retryable: false, auth_kind: "api_key" })?.signsIn,
    false,
  );
});

test("a routine's failed run also names the account and the model it was sent to", () => {
  assert.deepEqual(
    runFailure({ layer: "provider", code: "billing", provider: "openrouter", model: "m" }),
    { layer: "provider", code: "billing", provider: "openrouter", model: "m" },
  );
  assert.equal(runFailure("HTTP 402"), null);
});

test("a turn without the descriptor, or with one of another shape, names no cause", () => {
  assert.equal(turnFailure(undefined), null);
  assert.equal(turnFailure({ message: "invalid api key" }), null);
});

test("a refusal is told from what Hermes keeps of it, in the provider's own words", () => {
  const said = "This request can't be answered.";
  const printed = `Ada's safety filter refused this request, so the model didn't answer. Start a new chat with /new (in a Bot Chat, Archive it from its tab menu).\n\nProvider said: ${said}`;
  assert.equal(refusalOf(`RuntimeError: content_policy_blocked: ${said}`), said);
  assert.equal(refusalOf(printed), said);
  // A dead worker's last words, on one line, cut at the front and quoted by Python.
  const cut = printed.replace("\n\n", " ").slice(-90);
  assert.equal(refusalOf(`pid 7 exited with code 1 — last output: "${cut}"`), said);
  assert.equal(
    refusalOf("HTTP 403: injection", { code: "guardrail_blocked" }),
    "HTTP 403: injection",
  );
});

test("a failure of another kind, or one that only speaks of a refusal, is not one", () => {
  for (const text of [
    null,
    "",
    "HTTP 429: slow down",
    "The bank refused: content_policy_blocked: no",
  ])
    assert.equal(refusalOf(text), null);
  assert.equal(refusalOf("Provider said: overloaded", { code: "overloaded" }), null);
});

test("a stored failed turn gives its cause, and a reply gives none", () => {
  assert.deepEqual(
    storedFailure({
      display_kind: "failed_turn",
      display_metadata: {
        error: "HTTP 400: refused",
        error_surface: { layer: "provider", code: "format_error" },
      },
    }),
    { error: "HTTP 400: refused", failure: { layer: "provider", code: "format_error" } },
  );
  assert.deepEqual(storedFailure({ display_kind: "failed_turn" }), {});
  assert.equal(storedFailure({ display_kind: null, display_metadata: { error: "x" } }), null);
});

test("Hermes's line for used up steps is a failure, and a Bot's summary at the limit is a reply", () => {
  const line = "I reached the iteration limit and couldn't generate a summary.";
  assert.deepEqual(stepsUsedUp(line), { layer: "turn", code: "step_limit" });
  assert.ok(isFailureNotice(line));
  assert.equal(stepsUsedUp("I reached the iteration limit, and this is what I found."), null);
});

test("a preview of Hermes's failure line is no reply, and a Bot's words about one are", () => {
  assert.ok(isFailureNotice("Your request was not processed. Send it again if you st"));
  assert.ok(!isFailureNotice("I saw: Your request was not processed. Send it again"));
  assert.ok(!isFailureNotice(null));
  const restarted = "Gateway restarting: this turn was interrupted and will not be run again.";
  assert.ok(isRestartNotice(restarted) && isFailureNotice(restarted));
  assert.ok(!isRestartNotice("Your request was not processed. Send it again"));
  const stopped = "Operation interrupted: waiting for model response (10.4s elapsed).";
  assert.ok(isStopNotice(stopped) && isFailureNotice(stopped));
  assert.ok(!isStopNotice(`The log says: ${stopped}`));
  assert.ok(!isStopNotice(`${stopped}\nHere is why.`));
});
