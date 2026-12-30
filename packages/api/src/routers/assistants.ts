import { connectedAssistants, disconnectAssistant } from "@helpovi/auth/assistant-grants";
import { z } from "zod";

import { signedInProcedure } from "../index";
import { assistantIdSchema, assistantsSchema } from "../schemas/assistants";

/**
 * The outside assistants a person connected through MCP (ADR-034; rung 5: Hermes connects a Bot to
 * MCP servers and serves none for a company's records). Each person sees and ends only their own.
 */
export const assistantsRouter = {
  /** Where an assistant connects, and the ones the person connected, the one used last leading. */
  list: signedInProcedure.output(assistantsSchema).handler(async ({ context }) => ({
    addresses: [...(context.assistantAddresses ?? [])],
    assistants: (await connectedAssistants(context.db, context.session.user.id)).map((each) => ({
      clientId: each.clientId,
      name: each.name,
      host: each.host,
      connectedAt: each.connectedAt.getTime(),
      lastUsedAt: each.lastUsedAt?.getTime() ?? null,
    })),
  })),

  /** Ends the person's grant to one assistant; its next call is refused. */
  disconnect: signedInProcedure
    .input(z.object({ clientId: assistantIdSchema }))
    .output(z.object({ disconnected: z.boolean() }))
    .handler(async ({ context, input }) => ({
      disconnected: await disconnectAssistant(context.db, context.session.user.id, input.clientId),
    })),
};
