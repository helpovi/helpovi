import { z } from "zod";

import type { HermesApi } from "./api";
import { PLUGIN } from "./plugin-links";

// Whether a Bot stopped at the announcement of its next step, and what its reply shows of the lines
// it stated as done, answered by Helpovi's Hermes plugin on Hermes's own slot for small judgments.
// Hermes's stall guard knows a few English endings only.

/** Hermes stops a call of this slot at 60 s by default. */
const ENDED_TIMEOUT_MS = 90_000;

/** The longest text the plugin takes. */
export const REPLY_END_MAX = 4000;

const endedSchema = z.object({ goes_on: z.boolean().nullable(), open: z.array(z.string()) });

export interface ReplyEndQuestion {
  /** The last words of the turn. */
  text: string;
  /** The open steps of the Bot's plan; null has them read from the one session named. */
  open: string[] | null;
  /** Whether the text alone may be the sign, as a short one is. */
  short: boolean;
  /** The stored sessions the text was written in, whose data can set terms for a model. */
  sessions: string[];
}

export interface ReplyEnd {
  /** Null when no model gave a clear answer. */
  goesOn: boolean | null;
  open: string[];
}

const checkedSchema = z.object({
  met: z.array(z.number().int().positive()).nullable(),
  moved: z.boolean(),
  person: z.boolean(),
});

export interface DoneQuestion {
  /** The last words of the turn. */
  text: string;
  /** The work in one line, and what its Bot stated as done. */
  work: string;
  lines: string[];
  /** The lines an earlier check found met, by their number from 1. */
  met: number[];
  sessions: string[];
}

export interface DoneCheck {
  /** The lines the text shows as done, by their number from 1. */
  met: number[];
  /** Whether it shows new work on a line that is still open. */
  moved: boolean;
  /** Whether what is missing is something only the person can give. */
  person: boolean;
}

/** Reads a turn's last words against what its Bot stated as done; null when no model said clearly. */
export async function replyChecked(
  api: Pick<HermesApi, "request">,
  profile: string,
  question: DoneQuestion,
): Promise<DoneCheck | null> {
  const { met, moved, person } = await api.request(
    "POST",
    `/api/plugins/${PLUGIN}/replies/checked`,
    { body: { profile, ...question }, schema: checkedSchema, timeoutMs: ENDED_TIMEOUT_MS },
  );
  return met === null ? null : { met, moved, person };
}

export async function replyEnded(
  api: Pick<HermesApi, "request">,
  profile: string,
  question: ReplyEndQuestion,
): Promise<ReplyEnd> {
  const { goes_on: goesOn, open } = await api.request(
    "POST",
    `/api/plugins/${PLUGIN}/replies/ended`,
    {
      body: { profile, ...question },
      schema: endedSchema,
      timeoutMs: ENDED_TIMEOUT_MS,
    },
  );
  return { goesOn, open };
}
