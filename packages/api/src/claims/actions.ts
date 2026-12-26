import { claimCheck, type HermesHub } from "@novogent/hermes";
import { z } from "zod";

/** The most sentences of one text that are compared, and the most calls they are compared with. */
export const SENTENCES_MAX = 12;
export const CALLS_MAX = 40;

/** Which sentences say something was done and which call did it, asked on the Bot's own computer. */
export const claimAction = z.strictObject({
  op: z.literal("check"),
  sentences: z.array(z.string().max(1000)).min(1).max(SENTENCES_MAX),
  calls: z.array(z.string().max(1000)).max(CALLS_MAX),
  sessions: z.array(z.string().max(256)).max(20),
});
export type ClaimAction = z.infer<typeof claimAction>;

export const claimResult = z.strictObject({
  op: z.literal("check"),
  answers: z.array(claimCheck.claimAnswerSchema).nullable(),
});
export type ClaimResult = z.infer<typeof claimResult>;

export async function executeClaim(
  hub: Pick<HermesHub, "api">,
  profile: string,
  { op, ...question }: ClaimAction,
): Promise<ClaimResult> {
  return { op, answers: await claimCheck.checkClaims(hub.api, profile, question) };
}
