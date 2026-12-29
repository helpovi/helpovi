import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

const now = sql`(cast(unixepoch('subsecond') * 1000 as integer))`;

/**
 * The catalog plugins a Bot added later gets by itself, by their names in Hermes's catalog. Which
 * Bot has a plugin is Hermes's own record. Only an owner changes it, and the same switch turns it
 * back, so it has no audit entry.
 */
export const newBotPlugin = sqliteTable("new_bot_plugin", {
  name: text("name").primaryKey(),
  setAt: integer("set_at", { mode: "timestamp_ms" }).default(now).notNull(),
  setBy: text("set_by"),
});
