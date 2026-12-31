import { z } from "zod";

import { botIdSchema } from "./bots.ts";

/**
 * Why a routine waits. `account`: its AI account cannot be used. `connection`: one it reads is
 * signed out. `hermes`: the trial after an update found that routines do not run. `limit`: until the
 * plan's limit ends. `allowance`: until there is room under the owners' limit on work without a
 * person. `failures`: it failed for one cause too often. `unread`: nobody reads its results, so it
 * leaves times out, or is paused when `until` is null; `since` is then when the oldest result nobody
 * read came.
 */
export const routineWaitSchema = z.object({
  cause: z.enum(["account", "connection", "hermes", "limit", "allowance", "failures", "unread"]),
  /** What a person calls the account or how Hermes names the connection; empty for the others. */
  name: z.string(),
  since: z.number(),
  /** When the limit ends, or when the time left out has passed. */
  until: z.number().nullable(),
  /** When the run that waits was due. */
  dueAt: z.number().nullable(),
  /** That run is left out when the wait ends. */
  skip: z.boolean(),
  /** How often it failed and what Hermes said, for `failures`. */
  times: z.number().int().nullable(),
  reason: z.string().nullable(),
});
export type RoutineWait = z.infer<typeof routineWaitSchema>;

export const repairIdSchema = z.string().min(1).max(600);

/** A routine that waits for a repair, or that failed over it. */
export const waitingRoutineSchema = z.object({
  botId: botIdSchema,
  routineId: z.string(),
  name: z.string(),
});
export type WaitingRoutine = z.infer<typeof waitingRoutineSchema>;

/**
 * An AI account, a connection or an everyday app that a person puts right before work goes on, or a
 * Hermes that does not work after an update.
 */
export const repairSchema = z.object({
  id: repairIdSchema,
  kind: z.enum(["account", "connection", "app", "hermes"]),
  /**
   * An account: `credit` ran out, its `key` is refused, its sign-in ended, it does not have the
   * `model`, or `none` is connected; `ending` tells that its sign-in works until `endsAt`, so nothing
   * waits yet. A connection: its sign-in ended, or its service is `down`. An app: the sign-in of one
   * of its accounts ended. A Hermes: what its trial found broken, `chats`, `routines` or both.
   */
  cause: z.enum([
    "credit",
    "key",
    "signIn",
    "model",
    "none",
    "down",
    "ending",
    "chats",
    "routines",
    "chatsAndRoutines",
  ]),
  /** Why the trial of a Hermes failed, where Hermes said. */
  reason: z.string().nullable().optional(),
  /** When the sign-in ends, for `ending`. */
  endsAt: z.number().nullable().optional(),
  /** The Bot whose connection it is, or one that works on the account or with the app. */
  botId: botIdSchema,
  /** What a person calls the account or the app, or the connection as Hermes names it; empty for a Hermes. */
  name: z.string(),
  /** The account's service as Hermes names it; null for the others. */
  service: z.string().nullable(),
  /** The app by its name in Hermes's catalog, and the account of it to sign in to again. */
  app: z.object({ slug: z.string(), accountId: z.string().nullable() }).nullable().optional(),
  /** A backup model does the work meanwhile, so nothing waits. */
  covered: z.boolean(),
  since: z.number(),
  /** When people were last told. */
  askedAt: z.number().nullable(),
  /** It works again; what is left is to run what failed. */
  fixed: z.boolean(),
  /** What cannot run until then; once fixed, what failed over it and does not run by itself. */
  routines: z.array(waitingRoutineSchema),
  cards: z.number().int().nonnegative(),
});
export type Repair = z.infer<typeof repairSchema>;

/** The server's disk while it is nearly full, by Hermes's own reading of it. */
export const fullDiskSchema = z.object({
  /** When it began, or got from low to almost full. */
  since: z.number(),
  /** `elevated`: room runs low; `critical`: what Bots write may soon be lost. */
  level: z.enum(["elevated", "critical"]),
  freeMb: z.number().nonnegative(),
  totalMb: z.number().nonnegative(),
});
export type FullDisk = z.infer<typeof fullDiskSchema>;

/**
 * A Bot whose commands run apart from the server while code its browser runs does not, which people
 * who are no owners may write to or give work, by name. Nothing is wrong or waits: owners are told.
 */
export const openBrowserSchema = z.object({
  botId: botIdSchema,
  since: z.number(),
  people: z.array(z.string()).min(1),
});
export type OpenBrowser = z.infer<typeof openBrowserSchema>;

/**
 * What a check found. `unknown`: nothing answered, so it stays as it is. `started`: the trial of a
 * Hermes runs for some minutes and then answers by itself.
 */
export const repairCheckSchema = z.object({
  state: z.enum(["works", "refused", "unknown", "started"]),
});
export type RepairCheck = z.infer<typeof repairCheckSchema>["state"];
