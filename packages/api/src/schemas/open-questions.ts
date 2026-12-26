import { z } from "zod";

import { askQuestionSchema } from "./chat.ts";

/** How long a question nobody answered in time stays open for a late answer. */
export const QUESTION_OPEN_MS = 14 * 86_400_000;

export const openQuestionIdSchema = z.string().min(1).max(64);

/** What a Bot asked in a chat and nobody answered while it waited; `topic` is null for the Bot Chat. */
export const openQuestionSchema = z.object({
  id: openQuestionIdSchema,
  botId: z.string(),
  topic: z.string().nullable(),
  questions: z.array(askQuestionSchema),
  /** Epoch ms, as `until`, when it closes by itself. */
  askedAt: z.number(),
  until: z.number(),
});
export type OpenQuestion = z.infer<typeof openQuestionSchema>;

/** The answers by the id of their question; one left out was not answered. */
export const answerOpenQuestionSchema = z.object({
  id: openQuestionIdSchema,
  answers: z.record(z.string().max(16), z.string().max(10_000)),
});

/** `dismissed` false takes it back within a day. */
export const dismissOpenQuestionSchema = z.object({
  id: openQuestionIdSchema,
  dismissed: z.boolean().default(true),
});

/** The plugin's report of a `clarify` whose time ran out: the questions still without an answer. */
export const keepQuestionArgs = z.strictObject({
  questions: z
    .array(
      z.strictObject({
        /** The question's place in the call, as Hermes names it (`q0`). */
        id: z.string().regex(/^q\d{1,2}$/),
        /** Hermes sets no limit for a question's words and 8000 characters for a choice. */
        text: z.string().trim().min(1).max(20_000),
        choices: z.array(z.string().trim().min(1).max(8000)).max(10),
        multiple: z.boolean(),
        recommended: z.number().int().nonnegative().optional(),
      }),
    )
    .min(1)
    .max(10),
});
