import { sql } from "drizzle-orm";
import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

/**
 * One question a Bot put to a person in a chat, without its words: Hermes's record of the call is
 * kept for days only, and the weekly count looks back over weeks (ADR-024). Kept for
 * QUESTION_DAYS (packages/api/src/schemas/working-weeks.ts).
 */
export const askedQuestion = sqliteTable(
  "asked_question",
  {
    id: text("id").primaryKey(),
    /** The Bot, by company ID. */
    botId: text("bot_id").notNull(),
    at: integer("at", { mode: "timestamp_ms" })
      .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
      .notNull(),
  },
  (table) => [index("asked_question_at_idx").on(table.at)],
);

/**
 * An owner's "no" to letting a Bot decide one kind of question itself (ADR-024). A question like
 * `title` brings no such offer until `until`.
 */
export const decideAloneLeft = sqliteTable(
  "decide_alone_left",
  {
    id: text("id").primaryKey(),
    /** The Bot, by company ID. */
    botId: text("bot_id").notNull(),
    /** The person whose own conversation the questions came from; null for everybody's. */
    forUser: text("for_user"),
    title: text("title").notNull(),
    until: integer("until", { mode: "timestamp_ms" }).notNull(),
  },
  (table) => [index("decide_alone_left_bot_idx").on(table.botId)],
);
