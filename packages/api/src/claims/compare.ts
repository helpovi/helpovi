import type { KeptClaim } from "@novogent/db/schema/claims";
import type { claimCheck } from "@novogent/hermes";

import { CALLS_MAX, SENTENCES_MAX } from "./actions";
import { effectOf, type CallRow, type Effect } from "./effects";
import { claimSentences, type Sentence } from "./find";

// What a text says was done, beside the calls of the work it closes. A tool that names its effect
// settles a sentence of the same kind; what is left is asked of a small model, which says which call
// a sentence speaks of and never whether it worked.

export interface Compared {
  text: string;
  /** Every recorded call of the turn, the run or the card. */
  calls: readonly CallRow[];
  /** The record holds every call the work made; without that nothing is called unconfirmed. */
  whole: boolean;
  /** Successful calls from before this work, which a sentence may speak of. */
  earlier: readonly CallRow[];
}

type Ask = (
  question: Pick<claimCheck.ClaimQuestion, "sentences" | "calls">,
) => Promise<claimCheck.ClaimAnswer[] | null>;

const claim = ({ kind, words }: Sentence, state: KeptClaim["state"], by?: Effect): KeptClaim => ({
  kind,
  state,
  words,
  action: by?.id ?? null,
});

/** What the calls settle by their names alone; `open` when the sentence has to be understood. */
function settled(sentence: Sentence, effects: readonly Effect[]): KeptClaim | "open" {
  const same = effects.filter(({ via, kinds }) => via === "service" && kinds.has(sentence.kind));
  const went = same.filter(({ ok }) => ok);
  if (went.length > 0 && went.length === same.length) return claim(sentence, "proven", went.at(-1));
  const elsewhere = effects.some(({ ok, via }) => ok && via !== "local");
  return same.length > 0 && !elsewhere ? claim(sentence, "unconfirmed") : "open";
}

const outward = ({ via }: Effect) => via !== "local";

export async function compareClaims(
  { text, calls, whole, earlier }: Compared,
  ask: Ask,
): Promise<KeptClaim[]> {
  const effects = calls.flatMap((call) => effectOf(call) ?? []);
  const reached = effects.some(outward);
  const wrote = effects.some(({ ok, via }) => ok && via === "local");
  const sentences = claimSentences(text)
    // Without a call that reaches outside, only what the Bot says of itself can be a false claim,
    // and "I saved the file" is true of a file it wrote here.
    .filter(({ kind, own }) => reached || (own && !(kind === "changed" && wrote)))
    .slice(0, SENTENCES_MAX);
  const found = sentences.map((sentence) => settled(sentence, effects));
  const open = sentences.filter((_, index) => found[index] === "open");
  const candidates = effects.filter(outward).slice(-CALLS_MAX);
  const answers = open.length
    ? await ask({
        sentences: open.map(({ words }) => words),
        calls: candidates.map(({ line }) => line),
      })
    : null;
  const helped = effects.some(({ ok, via }) => ok && via === "helper");
  const before = new Set(earlier.flatMap((call) => [...(effectOf(call)?.kinds ?? [])]));

  const answered = (sentence: Sentence): KeptClaim | null => {
    const answer = answers?.find(({ n }) => n === open.indexOf(sentence) + 1);
    if (!answer?.done) return null;
    const by = answer.call > 0 ? candidates[answer.call - 1] : undefined;
    if (by?.via === "helper") return null;
    if (by?.ok) return claim(sentence, by.via === "script" ? "script" : "proven", by);
    // A helper's calls are not here, and an answer may speak of what an earlier turn did.
    if (!by && (helped || before.has(sentence.kind))) return null;
    return claim(sentence, "unconfirmed");
  };
  return sentences.flatMap((sentence, index) => {
    const known = found[index];
    const result = known && known !== "open" ? known : answered(sentence);
    return result && (whole || result.state !== "unconfirmed") ? [result] : [];
  });
}

const WEAKEST = ["unconfirmed", "script", "proven"] as const;

/** The state of a whole text: that of its weakest claim, null without one. */
export const weakest = (claims: readonly KeptClaim[]) =>
  WEAKEST.find((state) => claims.some((each) => each.state === state)) ?? null;
