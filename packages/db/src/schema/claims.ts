import { sql } from "drizzle-orm";
import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

/** Where a Bot said what it did: a reply in a chat, a routine's run or a finished card. */
export const CLAIM_PLACES = ["reply", "run", "card"] as const;

/** What a Bot can say it did that lasts or reaches somebody. */
export const CLAIM_KINDS = [
  "sent",
  "published",
  "booked",
  "paid",
  "changed",
  "scheduled",
  "handed",
] as const;

/**
 * What stands behind a claim: a call that went through, a script or browser step the service did
 * not confirm, or nothing. `none` is a run or a card that claimed nothing, kept so that it is not
 * read twice.
 */
export const CLAIM_STATES = ["none", "proven", "script", "unconfirmed"] as const;

/** One sentence in which a Bot said it did something. */
export interface KeptClaim {
  kind: (typeof CLAIM_KINDS)[number];
  state: Exclude<(typeof CLAIM_STATES)[number], "none">;
  words: string;
  /** The call that stands behind it, by its id in `bot_action`, which is kept for a shorter time. */
  action: string | null;
}

/**
 * What one reply, run or finished card said it did, compared with the calls it made. `state` is the
 * weakest of its claims, so that the unconfirmed ones can be counted by Bot and month.
 */
export const workClaim = sqliteTable(
  "work_claim",
  {
    id: text("id").primaryKey(),
    place: text("place", { enum: CLAIM_PLACES }).notNull(),
    botId: text("bot_id").notNull(),
    /** The topic a reply is in; null for the Bot Chat, a run and a card. */
    topic: text("topic"),
    /** A reply's row in the Bot's own Hermes history. */
    rowId: integer("row_id"),
    /** A run's routine by Hermes's id, or the card by its company id. */
    work: text("work"),
    /** The run by Hermes's id. */
    run: text("run"),
    state: text("state", { enum: CLAIM_STATES }).notNull(),
    claims: text("claims", { mode: "json" }).$type<KeptClaim[]>().notNull(),
    /** The Hermes session whose turn told the Bot of what is not confirmed; it is told once. */
    toldIn: text("told_in"),
    at: integer("at", { mode: "timestamp_ms" })
      .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
      .notNull(),
  },
  (table) => [
    index("work_claim_reply_idx").on(table.botId, table.rowId),
    index("work_claim_work_idx").on(table.place, table.work, table.at),
    index("work_claim_run_idx").on(table.run),
    index("work_claim_state_idx").on(table.state, table.at),
  ],
);
