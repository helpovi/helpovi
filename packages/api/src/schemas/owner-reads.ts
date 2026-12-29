import { z } from "zod";

import { botIdSchema } from "./bots.ts";
import { attachmentSchema, deliverableSchema } from "./chat.ts";
import { previewRefSchema } from "./file-ref.ts";
import { groupFileSchema, groupIdSchema } from "./groups.ts";
import { topicIdSchema } from "./topics.ts";

// What people write with the Bots and in the groups, for an owner to read only (ADR-029).

/** A conversation of a Bot, by its session; the Bot's own `Bot Chat` goes by its title. */
export const readSessionSchema = z.union([z.literal("Bot Chat"), topicIdSchema]);

const readerSchema = z.object({ id: z.string(), name: z.string() });

export const readableChatSchema = z.object({
  session: readSessionSchema,
  /** The chat a Bot opens on for one person, one of their topics, or a topic several people read. */
  kind: z.enum(["main", "topic", "shared"]),
  /** Null for a main one, and for a topic nobody has named yet. */
  title: z.string().nullable(),
  /** The first message or the last reply, shortened. */
  line: z.string().nullable(),
  /** When it last moved (ms). */
  at: z.number().nullable(),
  archived: z.boolean(),
  /** Whose it is; empty when nobody is recorded for it. */
  people: z.array(readerSchema),
});
export type ReadableChat = z.infer<typeof readableChatSchema>;

export const readableGroupSchema = z.object({
  id: groupIdSchema,
  name: z.string(),
  /** When something was last said (ms). */
  at: z.number(),
  botIds: z.array(botIdSchema),
  people: z.array(readerSchema),
});
export type ReadableGroup = z.infer<typeof readableGroupSchema>;

export const readMessageSchema = z.object({
  id: z.string(),
  from: z.enum(["person", "bot", "routine"]),
  /** The writer as the conversation names them; null when it does not. */
  name: z.string().nullable(),
  /** The Bot that wrote it. */
  botId: botIdSchema.nullable(),
  text: z.string(),
  /** Milliseconds since the epoch. */
  at: z.number().nullable(),
  /** What a person sent along in a chat, each at its signed address. */
  attachments: z.array(attachmentSchema),
  /** What a Bot handed over in a chat, each at its signed address. */
  files: z.array(deliverableSchema),
  previews: z.array(previewRefSchema),
  /** What a person sent along in a group, read with `ownerReads.groupFile`. */
  groupFiles: z.array(groupFileSchema),
});
export type ReadMessage = z.infer<typeof readMessageSchema>;

export const readChatPageSchema = z.object({
  /** Null on an older page, which is read by its cursor alone. */
  chat: readableChatSchema.nullable(),
  /** Oldest first. */
  messages: z.array(readMessageSchema),
  /** Reads the next older page; null when the start is reached. */
  cursor: z.string().nullable(),
});
export type ReadChatPage = z.infer<typeof readChatPageSchema>;

export const readGroupPageSchema = z.object({
  group: readableGroupSchema,
  messages: z.array(readMessageSchema),
  /** Reads the next older page; null when the start is reached. */
  before: z.number().nullable(),
});
export type ReadGroupPage = z.infer<typeof readGroupPageSchema>;
