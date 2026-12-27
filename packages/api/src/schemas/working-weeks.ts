import { z } from "zod";

import { botIdSchema } from "./bots.ts";

/** How long a question asked in a chat is counted, as long as the other records of the weeks. */
export const QUESTION_DAYS = 90;
/** The most weeks shown, this one included. */
export const WORKING_WEEKS = 8;

const times = z.number().int().nonnegative();

/** What one week says of how a Bot works: how much it asked, and how its work held. */
export const workingWeekSchema = z.object({
  /** When the week began on the company's clock (ms). */
  start: z.number(),
  /** Questions a Bot put to a person that week. */
  questions: times,
  /** Of those, how many ended in a yes to the Bot's own recommendation and nothing more. */
  agreed: times,
  /** Work that came back, from a check or from a person. */
  returned: times,
  /** Replies, runs and cards that said something was done which no call confirms. */
  unconfirmed: times,
  /** Turns the server continued because the Bot only announced its next step. */
  wentOn: times,
});
export type WorkingWeek = z.infer<typeof workingWeekSchema>;

/** The weeks since all of it is recorded, oldest first; the last one is this week. */
export const workingWeeksSchema = z.array(workingWeekSchema).min(1).max(WORKING_WEEKS);

export const workingWeeksInputSchema = z.object({
  botId: botIdSchema.optional().describe("One Bot; left out for all Bots together."),
});
