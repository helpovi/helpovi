import { z } from "zod";

/** An outside assistant by the id its grant is kept under. */
export const assistantIdSchema = z.string().min(1).max(2048);

/** An outside assistant the person connected (ADR-034). */
export const connectedAssistantSchema = z.object({
  clientId: assistantIdSchema,
  /** The name it gave itself, as the person read it when they agreed. */
  name: z.string(),
  /** The site it names as its own, or the host it returns people to; null for neither. */
  host: z.string().nullable(),
  connectedAt: z.number(),
  /** Its last call, to the minute; null before the first. */
  lastUsedAt: z.number().nullable(),
});
export type ConnectedAssistant = z.infer<typeof connectedAssistantSchema>;

export const assistantsSchema = z.object({
  /**
   * The MCP address of each address this installation is reached at, the first sign-in address
   * leading. One whose address starts with https is reachable from outside; none means the
   * installation has no outside address yet.
   */
  addresses: z.array(z.string()),
  assistants: z.array(connectedAssistantSchema),
});
export type Assistants = z.infer<typeof assistantsSchema>;
