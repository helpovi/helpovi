import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

/**
 * The model a team works with (`team:<member>`), and for a Bot (`bot:<id>`) the one it was last
 * given. `own`: somebody chose it for that Bot, so no team changes it.
 */
export const modelChoice = sqliteTable("model_choice", {
  id: text("id").primaryKey(),
  service: text("service").notNull(),
  model: text("model").notNull(),
  own: integer("own", { mode: "boolean" }).default(false).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
});

/**
 * The model a Bot's helpers work with, for a Bot whose helpers got a cheaper one at setup (`chosen`
 * false) or whose helpers' model somebody chose, which nothing changes by itself again.
 */
export const helpersChoice = sqliteTable("helpers_choice", {
  botId: text("bot_id").primaryKey(),
  /** Null with `model`: the Bot's own model. */
  service: text("service"),
  model: text("model"),
  chosen: integer("chosen", { mode: "boolean" }).default(false).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
});

/** A team an owner paused, by its lead; every Bot in it as the chart stands is stopped. */
export const teamPause = sqliteTable("team_pause", {
  team: text("team").primaryKey(),
  pausedBy: text("paused_by"),
  pausedAt: integer("paused_at", { mode: "timestamp_ms" }).notNull(),
});
