import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

/**
 * What a Bot learned from a chat in Hermes's review after a reply. Hermes tells it once, to whoever
 * has the chat open, and keeps no record of it in the chat, so this is Novogent's own.
 */
export const chatLearned = sqliteTable(
  "chat_learned",
  {
    id: text("id").primaryKey(),
    botId: text("bot_id").notNull(),
    /** The topic or the person's own conversation it learned it in; null for the Bot Chat. */
    topic: text("topic"),
    /** Hermes's words for it. */
    text: text("text").notNull(),
    at: integer("at", { mode: "timestamp_ms" }).notNull(),
  },
  (table) => [index("chat_learned_chat_idx").on(table.botId, table.topic, table.at)],
);
