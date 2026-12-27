import { z } from "zod";

import { botIdSchema } from "./bots.ts";
import { decisionAmountSchema } from "./company.ts";

/** How many plain yeses in a row on one kind of question bring the offer. */
export const YESES_IN_A_ROW = 5;
/** How long a yes to the offer lets the Bot decide that kind, as an answer that lasts does. */
export const DECIDE_ALONE_DAYS = 90;
/** How long a "no" keeps the offer for the same kind away. */
export const DECIDE_LEFT_DAYS = 60;

/** One kind of question a Bot may be left to decide, by the last ones of it. */
export const decideAloneOfferSchema = z.object({
  /** The newest question of the kind; another answer to one like it makes the offer outdated. */
  id: z.string().min(1).max(64),
  botId: botIdSchema,
  /** The questions that speak for it with what the Bot recommended, newest first. */
  questions: z.array(z.object({ title: z.string(), decided: z.string(), at: z.number() })),
  /** The most any of them spent, which each later one may too; null when none spent money. */
  each: decisionAmountSchema.nullable(),
  /** They came from the owner's own conversation, so the permission holds in their turns alone. */
  own: z.boolean(),
});
export type DecideAloneOffer = z.infer<typeof decideAloneOfferSchema>;

export const decideAloneSchema = z.array(decideAloneOfferSchema);

export const answerDecideAloneSchema = decideAloneOfferSchema
  .pick({ id: true })
  .extend({ yes: z.boolean().describe(`False keeps it away for ${DECIDE_LEFT_DAYS} days.`) });
