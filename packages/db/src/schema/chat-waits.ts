import { sql } from "drizzle-orm";
import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

import { user } from "./auth";

const now = sql`(cast(unixepoch('subsecond') * 1000 as integer))`;

/** The one thing a Bot waits for in a chat. */
export type WaitCondition =
  | { kind: "page"; url: string; text: string; gone: boolean }
  | { kind: "card"; cardId: string; states: string[] }
  | { kind: "answer"; decisionId: string }
  /**
   * The late answer to a question the Bot put to the Bot `botId`, in the conversation `topic` there
   * (null for its Bot Chat). The same delivery handed over again reads its receipt.
   */
  | {
      kind: "teammate";
      botId: string;
      topic: string | null;
      delivery: { id: string; message: string; from: { profile: string; handle: string } };
    }
  /**
   * A person's late answer to a question the Bot asked here. It is over from the start. `from` is the
   * question as it stood open, for an answer taken back before the Bot heard it.
   */
  | {
      kind: "question";
      asked: { question: string; answer: string | null }[];
      from?: { questions: KeptQuestion[]; askedAt: number; until: number };
    }
  /**
   * With `after`, the chat's newest message of a person then, a newer one makes it needless. The
   * server sets `found` for what the Bot's look found, which the turn takes up.
   */
  | { kind: "time"; after?: number; found?: true };

/** One question a Bot asked in a chat, with its choices as the person saw them. */
export interface KeptQuestion {
  id: string;
  text: string;
  choices: string[];
  multiple: boolean;
  /** The choice the Bot suggests, by index. */
  recommended?: number;
}

/**
 * Why a wait ended. `gone`: the person may no longer use the chat, or what it waited for is gone.
 * `failed`: the chat could not go on, however often it was tried. `written`: a person wrote in the
 * chat first. `missed`: its time was more than an hour ago when the Bot could go on.
 */
export const WAIT_ENDS = [
  "met",
  "deadline",
  "canceled",
  "gone",
  "failed",
  "written",
  "missed",
] as const;

/**
 * A person's "tell me when" in one chat: a condition, a deadline and what the Bot does next. No
 * model runs while it waits. An ended one is kept for a while, with who ended it and why.
 */
export const chatWait = sqliteTable(
  "chat_wait",
  {
    id: text("id").primaryKey(),
    botId: text("bot_id").notNull(),
    /** Null for the Bot's own Bot Chat. */
    topic: text("topic"),
    /** Who asked for it; it goes on with this person's rights, looked at again then. */
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    condition: text("condition", { mode: "json" }).$type<WaitCondition>().notNull(),
    /** What it waits for, in a few words of the person's language. */
    label: text("label").notNull(),
    /** What the Bot does once the condition holds. */
    next: text("next").notNull(),
    until: integer("until", { mode: "timestamp_ms" }).notNull(),
    /** How many the Bot set in a row without a person's message; 0 for one a person asked for. */
    chain: integer("chain").default(0).notNull(),
    /** Set once the condition holds or the time is up, until the chat goes on. */
    due: text("due", { enum: ["met", "deadline"] }),
    /** Failed tries to go on with the chat. */
    attempts: integer("attempts").default(0).notNull(),
    lookedAt: integer("looked_at", { mode: "timestamp_ms" }),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).default(now).notNull(),
    endedAt: integer("ended_at", { mode: "timestamp_ms" }),
    end: text("end", { enum: WAIT_ENDS }),
    /** The person who canceled it; null when it ended by itself. */
    endedBy: text("ended_by").references(() => user.id, { onDelete: "set null" }),
  },
  (table) => [index("chat_wait_chat_idx").on(table.botId, table.endedAt)],
);

/**
 * What a Bot asked in a chat and nobody answered while it waited, still open for the person it
 * asked. The row goes once it is answered, which makes a `chat_wait` of it, or no longer needed.
 */
export const openQuestion = sqliteTable(
  "open_question",
  {
    id: text("id").primaryKey(),
    botId: text("bot_id").notNull(),
    /** Null for the Bot's own Bot Chat. */
    topic: text("topic"),
    /** Whose message the Bot was working on when it asked. */
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    questions: text("questions", { mode: "json" }).$type<KeptQuestion[]>().notNull(),
    askedAt: integer("asked_at", { mode: "timestamp_ms" }).default(now).notNull(),
    until: integer("until", { mode: "timestamp_ms" }).notNull(),
    /** Set while the person can still take back that they let it go. */
    dismissedAt: integer("dismissed_at", { mode: "timestamp_ms" }),
  },
  (table) => [index("open_question_user_idx").on(table.userId)],
);
