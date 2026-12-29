import { z } from "zod";

import { conversationSchema } from "./conversation.ts";

/** The mark of a conversation its person set back to unread by hand. */
export const MARKED_UNREAD = -1;

/** The mark of a topic with a reply its reader has not seen, which came at `at` (ms). */
export const newsMark = (at: number): number => -at;

/** When the unseen reply came (ms); null for a mark that is none. */
export const newsAt = (seen: number | undefined): number | null =>
  seen !== undefined && seen < MARKED_UNREAD ? -seen : null;

/**
 * How far a person read each conversation they opened, by its name: the time of its last message in
 * ms, a group's `seq`, `MARKED_UNREAD` or a `newsMark`. The last two are below every other, so
 * opening the conversation takes them off.
 */
export const seenMarksSchema = z.record(z.string(), z.number().int());
export type SeenMarks = z.infer<typeof seenMarksSchema>;

export const readMarksSchema = z.object({
  marks: z
    .array(z.object({ chat: conversationSchema, at: z.number().int().nonnegative() }))
    .min(1)
    .max(500),
  /** Conversations a device meets for the first time: one another device already read keeps its mark. */
  met: z.boolean().default(false),
});
export type ReadMark = z.infer<typeof readMarksSchema>["marks"][number];

export const markUnreadSchema = z.object({ chat: conversationSchema });
