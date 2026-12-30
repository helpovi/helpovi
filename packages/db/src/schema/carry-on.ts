import { sql } from "drizzle-orm";
import { index, integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

import { user } from "./auth";

/**
 * What stopped a reply halfway: the model's usage limit, Hermes restarting under it, or the Bot
 * itself, which only `announced` its next step or left `unfinished` what it stated as done.
 */
export const CARRY_REASONS = ["limit", "restart", "announced", "unfinished"] as const;

/**
 * Where a person's turn stands. `working`: the Bot writes it. `waiting`: it stopped and goes on by
 * itself at `due_at`. The others wait for a person: `offered`, a way to go on; `uncertain`, its last
 * step may have reached somebody outside; `gaveUp`, it stopped too many times.
 */
export const CARRY_STATES = ["working", "waiting", "offered", "uncertain", "gaveUp"] as const;

/** A step that may have reached somebody outside, by its tool and what the chat calls it. */
export interface CarryStep {
  tool: string;
  label?: string;
  app?: string;
}

/** What a Bot stated as done for the work of a person's message, and how its checks went so far. */
export interface CarryAim {
  /** The work in one line. */
  work: string;
  /** What done means, each a line a check can verify. */
  lines: string[];
  /** The lines the last check found met, by their number from 1. */
  met: number[];
  /** The times the Bot went on by itself for these lines. */
  rounds: number;
}

/**
 * The last turn a person started in a chat, from its message until it ended, so one that a limit or
 * a restart cut off can go on. A finished turn leaves no row, and the row holds none of its words.
 */
export const carryOn = sqliteTable("carry_on", {
  /** `<bot>/<topic>`, `<bot>/` for the Bot Chat: a chat has one turn at a time. */
  chat: text("chat").primaryKey(),
  /** Names this turn to the people who end its wait or go on with it. */
  id: text("id").notNull(),
  botId: text("bot_id").notNull(),
  topic: text("topic"),
  /** Whose message it answers; it goes on with this person's rights. */
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  state: text("state", { enum: CARRY_STATES }).default("working").notNull(),
  reason: text("reason", { enum: CARRY_REASONS }),
  /** The times it went on by itself after a limit or a restart. */
  attempts: integer("attempts").default(0).notNull(),
  /** The times it went on by itself after it only announced its next step. */
  followUps: integer("follow_ups").default(0).notNull(),
  /** When the Bot was last seen at work on it. */
  movedAt: integer("moved_at", { mode: "timestamp_ms" })
    .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
    .notNull(),
  /** When a waiting one goes on, or when the limit of an offered one ends. */
  dueAt: integer("due_at", { mode: "timestamp_ms" }),
  step: text("step", { mode: "json" }).$type<CarryStep>(),
  /** Set once the Bot stated what done means: each reply is checked against it. */
  aim: text("aim", { mode: "json" }).$type<CarryAim>(),
  /** The cut Hermes last reported of it, so a report heard twice counts once. */
  cut: text("cut"),
});

/**
 * Each time the server had a Bot go on because it only announced its next step: a chat's reply, or
 * a routine's run, which gets one further run. Kept 90 days.
 */
export const wentOn = sqliteTable(
  "went_on",
  {
    id: text("id").primaryKey(),
    place: text("place", { enum: ["reply", "run"] }).notNull(),
    botId: text("bot_id").notNull(),
    /** The topic of a reply; null for the Bot Chat and a run. */
    topic: text("topic"),
    /** The routine by Hermes's id, its run that stopped, and when that one began. */
    routine: text("routine"),
    run: text("run"),
    startedAt: integer("started_at", { mode: "timestamp_ms" }),
    /** What that run said last and the open steps of its plan, for the run that goes on. */
    said: text("said"),
    open: text("open", { mode: "json" }).$type<string[]>(),
    /** The Hermes session of the run that was told; it is told once. */
    toldIn: text("told_in"),
    at: integer("at", { mode: "timestamp_ms" })
      .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
      .notNull(),
  },
  (table) => [
    uniqueIndex("went_on_run_idx").on(table.run),
    index("went_on_routine_idx").on(table.botId, table.routine, table.at),
    index("went_on_at_idx").on(table.at),
  ],
);
