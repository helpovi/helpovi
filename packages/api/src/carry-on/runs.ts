import { randomUUID } from "node:crypto";

import type { Database } from "@helpovi/db";
import { botAction } from "@helpovi/db/schema/actions";
import { wentOn } from "@helpovi/db/schema/carry-on";
import { and, eq, gt, lt } from "drizzle-orm";

import { RUN_SETTLED_MS } from "../claims/desk";
import { runReplyEndAction, runRoutineAction } from "../company/ability-dispatch";
import { budgetDesk } from "../company/budget";
import type { CompanySource } from "../company/installations";
import { toRoutine, toRun } from "../routers/routines";
import { withDecisions } from "../routines/results";
import type { Routine, RoutineRun } from "../schemas/routines";
import { SHORT_MAX, type ReplyEndResult } from "./actions";
import { handsOver, lastWords, putsQuestion } from "./announced";
import { WENT_ON_MS } from "./desk";
import { APART_MS } from "./run-note";

// A routine's run that only announced its next step gets one further run (ADR-024). Hermes ends a
// run's session with its answer, so nothing can go on inside it: the next run is told what is open.

const MINUTE_MS = 60_000;
/** A run that ended longer ago is not followed. */
const FRESH_MS = 15 * MINUTE_MS;
const SAID_MAX = 2000;

type FollowedRoutine = Pick<
  Routine,
  | "botId"
  | "id"
  | "status"
  | "running"
  | "lastRun"
  | "waits"
  | "reportsTo"
  | "check"
  | "watch"
  | "startsWhen"
  | "onlyAfterChanges"
>;

export interface RunSources {
  db: Database;
  /** The routine's newest run that began; null when none did. */
  newest(routine: Pick<Routine, "botId" | "id">): Promise<RoutineRun | null>;
  canStart(botId: string): Promise<boolean>;
  /** Whether the run stopped at an announcement, and the open steps of its plan. */
  ended(botId: string, run: { run: string; text: string; short: boolean }): Promise<ReplyEndResult>;
  /** The routine as it stands now; null when it cannot be read. */
  current(
    routine: Pick<Routine, "botId" | "id">,
  ): Promise<Pick<Routine, "status" | "running" | "lastRun"> | null>;
  /** Runs the routine once more, with the rights and under the limits of any run. */
  start(routine: Pick<Routine, "botId" | "id">): Promise<void>;
}

/** Whether a call of the run gave the work to somebody or put it before a person. */
async function handedOver(db: Database, botId: string, run: string): Promise<boolean> {
  const calls = await db
    .select({ tool: botAction.tool, summary: botAction.summary })
    .from(botAction)
    .where(
      and(eq(botAction.botId, botId), eq(botAction.session, run), eq(botAction.outcome, "ok")),
    );
  return calls.some(({ tool, summary }) =>
    handsOver(tool, /(?:^|; )action: ([\w.]+)/.exec(summary)?.[1]),
  );
}

export class RunFollower {
  /** The newest run looked at of each routine. */
  private readonly looked = new Map<string, string>();

  constructor(private readonly sources: RunSources) {}

  /** Looks at a routine's newest run once, soon after it ended. */
  async look(routine: FollowedRoutine, now = Date.now()): Promise<void> {
    const { db } = this.sources;
    const { botId, id, lastRun } = routine;
    if (!lastRun || now - lastRun.at > APART_MS) return;
    if (routine.status !== "on" || routine.running || routine.waits) return;
    // Another Bot checks each result, or a run needs something new to begin at all.
    if (routine.reportsTo || routine.check || routine.watch || routine.startsWhen) return;
    if (routine.onlyAfterChanges) return;
    const key = `${botId}/${id}`;
    if (this.looked.get(key) === String(lastRun.at)) return;
    const run = await this.sources.newest(routine);
    if (run && (!run.startedAt || !run.endedAt || now - run.endedAt < RUN_SETTLED_MS)) return;
    this.looked.set(key, String(lastRun.at));
    const { startedAt, endedAt, output } = run ?? {};
    if (!run || !startedAt || !endedAt) return;
    if (run.outcome !== "ok" && run.outcome !== "undelivered") return;
    if (!output || now - endedAt > FRESH_MS || putsQuestion(output)) return;
    const [before] = await db
      .select({ id: wentOn.id })
      .from(wentOn)
      .where(
        and(
          eq(wentOn.botId, botId),
          eq(wentOn.routine, id),
          gt(wentOn.at, new Date(startedAt - APART_MS)),
        ),
      )
      .limit(1);
    if (before) return;
    const [told] = await withDecisions(db, [{ ...run, botId }]);
    if (told?.decisions.some(({ pending }) => pending)) return;
    if (await handedOver(db, botId, run.id)) return;
    if (!(await this.sources.canStart(botId))) return;
    const text = lastWords(output);
    const found = await this.sources.ended(botId, {
      run: run.id,
      text,
      short: output.length <= SHORT_MAX,
    });
    if (!("goesOn" in found) || found.goesOn !== true) return;
    const { open } = found;
    // Hermes's "run now" turns a paused routine on, and the model may have taken a minute.
    const still = await this.sources.current(routine);
    if (still?.status !== "on" || still.running || still.lastRun?.at !== lastRun.at) return;
    if (!(await this.sources.canStart(botId))) return;
    // Kept before the start: an uncertain start is not made a second time.
    const [kept] = await db
      .insert(wentOn)
      .values({
        id: randomUUID(),
        place: "run",
        botId,
        routine: id,
        run: run.id,
        startedAt: new Date(startedAt),
        said: text.slice(-SAID_MAX),
        open,
        at: new Date(now),
      })
      .onConflictDoNothing()
      .returning({ id: wentOn.id });
    await db.delete(wentOn).where(lt(wentOn.at, new Date(now - WENT_ON_MS)));
    if (kept) await this.sources.start(routine);
  }
}

const followers = new WeakMap<Database, RunFollower>();

export function runFollower({ db, hermes, installations }: CompanySource): RunFollower {
  const known = followers.get(db);
  if (known) return known;
  const source: CompanySource = { db, hermes, installations };
  const follower = new RunFollower({
    db,
    async newest({ botId, id }) {
      // Times that passed without a run are rows of their own.
      const reply = await runRoutineAction(source, botId, { op: "runs", routineId: id, limit: 5 });
      const read = reply.op === "runs" ? reply.value : [];
      const newest = read.find((run) => toRun(run).outcome !== "missed");
      // A script's output is no Bot's text; Hermes gives such a run a summary.
      return newest && newest.summary === null ? toRun(newest) : null;
    },
    canStart: (botId) => budgetDesk(source).canStart(botId),
    ended: (botId, run) => runReplyEndAction(source, botId, { op: "run", ...run }),
    async current({ botId, id }) {
      const reply = await runRoutineAction(source, botId, { op: "get", routineId: id });
      return reply.op === "get" ? toRoutine(botId, reply.value.job) : null;
    },
    async start({ botId, id }) {
      const reply = await runRoutineAction(source, botId, { op: "runNow", routineId: id });
      if (reply.op === "error") throw new Error(reply.reason || reply.code);
    },
  });
  followers.set(db, follower);
  return follower;
}
