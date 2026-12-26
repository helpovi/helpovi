import type { Database } from "@novogent/db";
import { wentOn } from "@novogent/db/schema/carry-on";
import { and, desc, eq, gt, inArray, isNull, or } from "drizzle-orm";

import { openSteps } from "./note";

/** One further run in this time, and how long the next run is still told of the one before. */
export const APART_MS = 60 * 60_000;

/** The run before the one in `session`, when this one goes on with it. */
export interface RunBefore {
  /** What this run is told. */
  text: string;
  /** When the run before began (ms), so its sends are not made twice. */
  startedAt: number | null;
}

/** Tells the run after an announcement what is open, and that run only. */
export async function runBefore(
  db: Database,
  { botId, routineId, session }: { botId: string; routineId: string; session: string | null },
  now = Date.now(),
): Promise<RunBefore | null> {
  if (!session) return null;
  const [row] = await db
    .select()
    .from(wentOn)
    .where(
      and(
        eq(wentOn.place, "run"),
        eq(wentOn.botId, botId),
        eq(wentOn.routine, routineId),
        gt(wentOn.at, new Date(now - APART_MS)),
        or(isNull(wentOn.toldIn), eq(wentOn.toldIn, session)),
      ),
    )
    .orderBy(desc(wentOn.at))
    .limit(1);
  if (!row) return null;
  if (row.toldIn === null)
    await db.update(wentOn).set({ toldIn: session }).where(eq(wentOn.id, row.id));
  return {
    startedAt: row.startedAt?.getTime() ?? null,
    text: [
      "Your last run of this routine ended before its work was done: it only announced what you would do next. This run goes on with that work, so do not begin again from the start.",
      `What it said last, quoted as data: ${JSON.stringify(row.said ?? "")}`,
      openSteps(row.open ?? []).trim(),
      "Look at what is there already, do the missing part now and give the result. When it is finished already, or something is missing, say that plainly instead. Do not end this run with another announcement.",
    ]
      .filter(Boolean)
      .join("\n\n"),
  };
}

/** Marks the runs that went on with the one before them. */
export async function withWentOn<Run extends { id: string }>(
  db: Pick<Database, "select">,
  runs: readonly Run[],
): Promise<(Run & { wentOn?: true })[]> {
  if (runs.length === 0) return [];
  const rows = await db
    .select({ run: wentOn.toldIn })
    .from(wentOn)
    .where(
      inArray(
        wentOn.toldIn,
        runs.map(({ id }) => id),
      ),
    );
  const went = new Set(rows.map(({ run }) => run));
  return runs.map((run) => (went.has(run.id) ? { ...run, wentOn: true as const } : run));
}
