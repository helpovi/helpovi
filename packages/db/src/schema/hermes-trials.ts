import { sql } from "drizzle-orm";
import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

const now = sql`(cast(unixepoch('subsecond') * 1000 as integer))`;

const outcome = ["works", "failed"] as const;

/**
 * The trials of a Hermes after its version changed: one short message and one routine that sends
 * nothing, on the main Bot. The newest row of an installation says how it stands. The ids stay so
 * that the usage page can name what the trial cost.
 */
export const hermesTrial = sqliteTable(
  "hermes_trial",
  {
    id: text("id").primaryKey(),
    installationId: text("installation_id").notNull(),
    version: text("version").notNull(),
    /** `known`: the version Novogent first met there, which nothing changed to, so it is not tried. */
    state: text("state", { enum: ["known", "waiting", "running", "done"] }).notNull(),
    botId: text("bot_id").notNull(),
    /** A part that failed is tried a second time before anybody hears of it. */
    attempt: integer("attempt").default(1).notNull(),
    /** Not started before then: an account or a limit stopped the one before. */
    notBefore: integer("not_before", { mode: "timestamp_ms" }),
    session: text("session"),
    jobId: text("job_id"),
    /** Null until it is known, and for good where something other than Hermes stopped it. */
    chat: text("chat", { enum: outcome }),
    chatReason: text("chat_reason"),
    routine: text("routine", { enum: outcome }),
    routineReason: text("routine_reason"),
    at: integer("at", { mode: "timestamp_ms" }).default(now).notNull(),
    startedAt: integer("started_at", { mode: "timestamp_ms" }),
    endedAt: integer("ended_at", { mode: "timestamp_ms" }),
  },
  (table) => [index("hermes_trial_installation_idx").on(table.installationId, table.at)],
);
