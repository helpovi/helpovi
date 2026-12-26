import { z } from "zod";

/** What a Bot can say it did that lasts or reaches somebody outside the conversation. */
export const claimKindSchema = z.enum([
  "sent",
  "published",
  "booked",
  "paid",
  "changed",
  "scheduled",
  "handed",
]);
export type ClaimKind = z.infer<typeof claimKindSchema>;

/**
 * What stands behind a claim: `proven` a call that went through, `script` a script or browser step
 * whose effect the service did not confirm, `unconfirmed` no successful call at all.
 */
export const claimStateSchema = z.enum(["proven", "script", "unconfirmed"]);
export type ClaimState = z.infer<typeof claimStateSchema>;

/** One sentence in which a Bot said it did something, and what the record of its calls shows. */
export const claimSchema = z.object({
  kind: claimKindSchema,
  state: claimStateSchema,
  /** The Bot's own sentence. */
  words: z.string(),
  /** The call behind it; null when there is none, or its record is gone after BOT_ACTION_DAYS. */
  call: z
    .object({
      tool: z.string(),
      /** Its arguments in short, with secrets hidden. */
      about: z.string(),
      /** Where the service shows what the call made, else the number it gave; null for neither. */
      link: z.string().nullable(),
      number: z.string().nullable(),
    })
    .nullable(),
});
export type Claim = z.infer<typeof claimSchema>;
