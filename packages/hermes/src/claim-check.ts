import { z } from "zod";

import type { HermesApi } from "./api";
import { PLUGIN } from "./plugin-links";

// Which of a Bot's sentences say that it did something, and which of its calls did it, answered by
// Novogent's Hermes plugin on Hermes's own slot for small judgments. Hermes offers no route for a
// question to a model outside a chat.

/** Hermes stops a call of this slot at 60 s by default. */
const CHECK_TIMEOUT_MS = 90_000;

export const claimAnswerSchema = z.object({
  /** The sentence's number, from 1. */
  n: z.number().int().positive(),
  /** The sentence says that the Bot itself did it in this work. */
  done: z.boolean(),
  /** The number of the call that did it, from 1; 0 when none fits. */
  call: z.number().int().nonnegative(),
});
export type ClaimAnswer = z.infer<typeof claimAnswerSchema>;

const checkedSchema = z.object({ answers: z.array(claimAnswerSchema).nullable() });

export interface ClaimQuestion {
  sentences: string[];
  /** One line for each call, in order. */
  calls: string[];
  /** The stored sessions the sentences were written in, whose data can set terms for a model. */
  sessions: string[];
}

/** An entry for each sentence, or null when no model gave a clear answer. */
export async function checkClaims(
  api: Pick<HermesApi, "request">,
  profile: string,
  question: ClaimQuestion,
): Promise<ClaimAnswer[] | null> {
  const { answers } = await api.request("POST", `/api/plugins/${PLUGIN}/claims/check`, {
    body: { profile, ...question },
    schema: checkedSchema,
    timeoutMs: CHECK_TIMEOUT_MS,
  });
  return answers;
}
