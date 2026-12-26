import assert from "node:assert/strict";
import { test } from "node:test";

import type { HistoryItem } from "@novogent/api/schemas/chat";
import type { Claim } from "@novogent/api/schemas/claims";

import { initialChatState } from "../chat.ts";
import { weakestClaim } from "./claims.ts";
import { timeline } from "./timeline.ts";

const sent: Claim = { kind: "sent", state: "proven", words: "I sent the mail.", call: null };
const booked: Claim = { kind: "booked", state: "unconfirmed", words: "I booked it.", call: null };

test("a text is marked by its weakest claim, and one without a claim is not marked", () => {
  assert.equal(weakestClaim([sent, booked]), "unconfirmed");
  assert.equal(weakestClaim([sent]), "proven");
  assert.equal(weakestClaim(undefined), null);
});

test("a stored reply shows its own claims and no other reply's", () => {
  const reply = (rowId: number): HistoryItem => ({
    kind: "message",
    id: String(rowId),
    rowId,
    role: "assistant",
    text: "I sent the mail.",
    at: rowId,
  });
  const ask: HistoryItem = { ...reply(2), role: "user", text: "And now?" } as HistoryItem;
  const marked = { ...reply(3), claims: [sent] } as HistoryItem;
  const state = { ...initialChatState, items: [reply(1), ask, marked], loaded: true };
  const turns = timeline(state).flatMap((entry) => (entry.kind === "turn" ? [entry] : []));
  assert.deepEqual(
    turns.map(({ claims }) => claims),
    [undefined, [sent]],
  );
});
