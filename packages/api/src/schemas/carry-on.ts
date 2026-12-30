import { z } from "zod";

/**
 * What stopped a reply: a usage limit, a restart of Hermes, or the Bot itself, which only
 * `announced` its next step or left `unfinished` what it stated as done.
 */
export const carryReasonSchema = z.enum(["limit", "restart", "announced", "unfinished"]);
export type CarryReason = z.infer<typeof carryReasonSchema>;

/**
 * A reply that stopped halfway, as its chat shows it. `waiting`: the Bot goes on by itself at
 * `until`. `offered`: a person may have it go on, from `until` when the limit still holds.
 * `uncertain`: the same, after a last `step` that may have reached somebody outside.
 * `gaveUp`: it stopped too many times. `running`: the Bot is going on with it now.
 */
export const carryOnSchema = z.object({
  id: z.string(),
  reason: carryReasonSchema,
  state: z.enum(["waiting", "offered", "uncertain", "gaveUp", "running"]),
  /** Epoch milliseconds. */
  until: z.number().optional(),
  /** `person:<user id>` of whoever's message it answers. */
  by: z.string(),
  step: z
    .object({ tool: z.string(), label: z.string().optional(), app: z.string().optional() })
    .optional(),
});
export type CarryOn = z.infer<typeof carryOnSchema>;

export const carryOnIdSchema = z.string().regex(/^[\w-]{1,64}$/);

/** The most lines a Bot states as done for one piece of work. */
export const DONE_LINES_MAX = 8;

/** What a Bot states with `work_until_done`: the work, and what done means in lines to check. */
export const untilDoneArgs = z.strictObject({
  work: z.string().trim().min(1).max(200),
  done: z.array(z.string().trim().min(1).max(240)).min(1).max(DONE_LINES_MAX),
});
export type UntilDone = z.infer<typeof untilDoneArgs>;
