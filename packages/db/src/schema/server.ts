import { sql } from "drizzle-orm";
import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

const now = sql`(cast(unixepoch('subsecond') * 1000 as integer))`;

/** When the server's computer is kept from falling asleep: never, while a Bot works, or always. */
export const KEEP_AWAKE_MODES = ["off", "working", "always"] as const;
export type KeepAwakeMode = (typeof KEEP_AWAKE_MODES)[number];

/**
 * How this installation's server behaves on its computer, one row with the id `server`; a missing
 * row means the defaults. Only the owner changes it.
 */
export const serverSetting = sqliteTable("server_setting", {
  id: text("id").primaryKey(),
  keepAwake: text("keep_awake", { enum: KEEP_AWAKE_MODES }).notNull().default("working"),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .default(now)
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
  updatedBy: text("updated_by"),
});

/**
 * The server's last sign of life, one row with the id `server`, kept only while an owner has the
 * alarm for a silent server on. `reached_at` is when the relay last took a note or answered with a
 * failure of its own, or when the server came back from being off; null while the relay holds no
 * note that could have gone out.
 */
export const serverBeat = sqliteTable("server_beat", {
  id: text("id").primaryKey(),
  at: integer("at", { mode: "timestamp_ms" }).notNull(),
  reachedAt: integer("reached_at", { mode: "timestamp_ms" }),
});

/**
 * A time in which the alarm for a silent server went out or would have: `off`, the server did not
 * run; `cut`, it ran and did not reach the relay. Kept 30 days.
 */
export const serverOutage = sqliteTable(
  "server_outage",
  {
    id: text("id").primaryKey(),
    kind: text("kind", { enum: ["off", "cut"] }).notNull(),
    startedAt: integer("started_at", { mode: "timestamp_ms" }).notNull(),
    endedAt: integer("ended_at", { mode: "timestamp_ms" }).notNull(),
  },
  (table) => [index("server_outage_endedAt_idx").on(table.endedAt)],
);
