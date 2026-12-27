import { z } from "zod";

const partSchema = z.object({
  works: z.boolean(),
  /** Why it does not work, where Hermes said. */
  reason: z.string().nullable(),
});

/**
 * The newest trial of Hermes after its version changed: one short message and one routine that sends
 * nothing, on the main Bot. `waiting`: not started yet, or it is tried once more.
 */
export const hermesCheckSchema = z.object({
  state: z.enum(["waiting", "running", "done"]),
  version: z.string(),
  /** When it ended, or was booked. */
  at: z.number(),
  /** What it found; null until it is done. */
  chat: partSchema.nullable(),
  routine: partSchema.nullable(),
});
export type HermesCheck = z.infer<typeof hermesCheckSchema>;
