import { z } from "zod";

/** A part a Bot worked without: one of its connections, or its memory, and why it did not answer. */
export const missingPartSchema = z.object({
  kind: z.enum(["connection", "memory"]),
  /** The connection's name in the Bot's settings; the memory has none. */
  name: z.string().nullable(),
  /** `failed`: no answer; `slow`: still connecting when the reply ended; `signIn`: signed out. */
  why: z.enum(["failed", "slow", "signIn"]),
});
export type MissingPart = z.infer<typeof missingPartSchema>;

/** Why a model Honcho calls through Helpovi does not answer it; `modelFailing` is any other reason. */
export const memoryModelCauseSchema = z.enum([
  "noModel",
  "paused",
  "limit",
  "modelCredit",
  "modelRefused",
  "modelFailing",
]);
export type MemoryModelCause = z.infer<typeof memoryModelCauseSchema>;

/**
 * Why the company's memory does not answer: its Honcho refuses the key, is out of reach, takes too
 * long, answers with errors, or asks for payment; the containers Helpovi runs it in are down, or
 * their Docker is; or its search model does not answer.
 */
export const memoryCauseSchema = z.enum([
  "keyRefused",
  "unreachable",
  "slow",
  "failing",
  "credit",
  "stopped",
  "dockerStopped",
  ...memoryModelCauseSchema.options,
]);
export type MemoryCause = z.infer<typeof memoryCauseSchema>;

/**
 * How the company's memory stands for one Bot's chats: `since` when it stopped answering, null while
 * it answers, with its `cause`, and `lost` when something said to the Bot was given up unsaved, or
 * with `unsure` when memory never said whether it kept it.
 */
export const memoryStandingSchema = z.object({
  since: z.number().nullable(),
  cause: memoryCauseSchema.optional(),
  lost: z.number().nullable(),
  unsure: z.literal(true).optional(),
});
export type MemoryStanding = z.infer<typeof memoryStandingSchema>;
