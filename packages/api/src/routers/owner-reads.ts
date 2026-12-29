import { groups, NoSuchTopic } from "@helpovi/hermes";
import { ORPCError } from "@orpc/server";
import { z } from "zod";

import { readableChats, readableGroups, readChat, readGroup } from "../company/owner-reads";
import { inRoom } from "../company/rooms";
import { signedInOwnerProcedure } from "../index";
import { botIdSchema } from "../schemas/bots";
import { groupFileSchema, groupIdSchema } from "../schemas/groups";
import {
  readableChatSchema,
  readableGroupSchema,
  readChatPageSchema,
  readGroupPageSchema,
  readSessionSchema,
} from "../schemas/owner-reads";

// Everyone's conversations, for an owner to read only (ADR-029). It takes an owner on their own
// device and never a Bot, whose transcript would carry the words into another conversation.

const groupInput = z.object({ groupId: groupIdSchema });

export const ownerReadsRouter = {
  /** Every conversation people have with a Bot, archived ones included, the latest first. */
  list: signedInOwnerProcedure
    .input(z.object({ botId: botIdSchema }))
    .output(z.array(readableChatSchema))
    .handler(({ context, input }) => readableChats(context, input.botId)),

  /** Every group, with who takes part in it. */
  groups: signedInOwnerProcedure
    .output(z.array(readableGroupSchema))
    .handler(async ({ context }) => {
      const found = await readableGroups(await context.hermes(), context.db);
      if (!found) throw new ORPCError("SERVICE_UNAVAILABLE", { message: "Hermes did not answer." });
      return found;
    }),

  /** One conversation with its latest messages; `cursor` reads the older ones. */
  read: signedInOwnerProcedure
    .input(
      z.object({
        botId: botIdSchema,
        session: readSessionSchema,
        cursor: z.string().max(4096).optional(),
      }),
    )
    .output(readChatPageSchema)
    .errors({ GONE: { status: 410, message: "This conversation is no longer stored." } })
    .handler(async ({ context, input, errors, signal }) => {
      try {
        return await readChat(context, input, signal);
      } catch (error) {
        if (error instanceof NoSuchTopic) throw errors.GONE();
        throw error;
      }
    }),

  /** One group's conversation with its latest messages; `before` reads the older ones. */
  readGroup: signedInOwnerProcedure
    .input(groupInput.extend({ before: z.number().int().min(1).optional() }))
    .output(readGroupPageSchema)
    .handler(async ({ context, input }) => readGroup(context, await context.hermes(), input)),

  /** A file a person sent with the group's message `messageId`. */
  groupFile: signedInOwnerProcedure
    .input(
      groupInput.extend({
        messageId: z.string().min(1).max(300),
        fileId: groupFileSchema.shape.id,
      }),
    )
    .output(z.instanceof(File))
    .handler(async ({ context, input: { groupId, messageId, fileId } }) => {
      const hub = await context.hermes();
      const { file, bytes } = await inRoom(() =>
        groups.downloadRoomFile(hub, groupId, messageId, fileId),
      );
      return new File([bytes], file.name, { type: file.mime });
    }),
};
