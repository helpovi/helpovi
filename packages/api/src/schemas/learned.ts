import { z } from "zod";

/** What Hermes's review after a reply saved to the Bot's memory or skills, in Hermes's words. */
export const learnedSchema = z.object({
  id: z.string(),
  text: z.string().max(2000),
  at: z.number(),
});
export type Learned = z.infer<typeof learnedSchema>;
