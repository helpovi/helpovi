import type { Database } from "@helpovi/db";
import { routineSetting } from "@helpovi/db/schema/routines";
import { isNotNull } from "drizzle-orm";

import { runRoutineAction } from "../company/ability-dispatch";
import { companyZone } from "../company/clock";
import type { CompanySource } from "../company/installations";
import type { Routine } from "../schemas/routines";
import { dayEnd } from "../schemas/time-zone";

// The last day of a routine that repeats. Hermes only counts runs, so the server turns the routine
// off once its next run falls after that day.

/** How often routines with a last day are looked at. */
const LOOK_EVERY_MS = 60_000;

/** When a routine's last day ends, on the routine's own clock or else the company's. */
export async function untilEnd(
  db: Pick<Database, "select">,
  { until, timezone }: { until: string; timezone: string | null | undefined },
): Promise<number> {
  return dayEnd(until, timezone ?? (await companyZone(db)));
}

/** Whether the routine is on and has no run left before `end`. */
export const ranOut = (
  { status, running, nextRunAt }: Pick<Routine, "status" | "running" | "nextRunAt">,
  end: number,
  now: number,
): boolean =>
  // A run that is due already still happens: somebody may have pressed "Run now".
  status === "on" && !running && nextRunAt !== null && nextRunAt > now && nextRunAt >= end;

/** Turns off every routine whose last day has no run left. */
export async function endRoutines(
  source: CompanySource,
  log: (line: string) => void,
  now = Date.now(),
): Promise<void> {
  const rows = await source.db.select().from(routineSetting).where(isNotNull(routineSetting.until));
  if (rows.length === 0) return;
  const zone = await companyZone(source.db);
  for (const [botId, its] of Map.groupBy(rows, (row) => row.botId))
    try {
      const listed = await runRoutineAction(source, botId, { op: "list" });
      if (listed.op !== "list") continue;
      const jobs = new Map(listed.value.jobs.map(({ job }) => [job.id, job]));
      for (const { routineId, until } of its) {
        const job = jobs.get(routineId);
        if (!job || !until) continue;
        const routine = {
          status:
            job.enabled === false || job.state === "paused" || job.state === "completed"
              ? "paused"
              : "on",
          running: Boolean(job.live_execution),
          nextRunAt: job.next_run_at ? Date.parse(job.next_run_at) : null,
        } as const;
        if (ranOut(routine, dayEnd(until, job.timezone || zone), now))
          await runRoutineAction(source, botId, { op: "setOn", routineId, on: false });
      }
    } catch (error) {
      log(`company: the last day of ${botId}'s routines was not looked at (${String(error)})`);
    }
}

/** The look for routines whose last day has passed, at most once a minute. */
export function followLastDays(source: CompanySource, log: (line: string) => void) {
  let next = 0;
  return async (now = Date.now()) => {
    if (now < next) return;
    next = now + LOOK_EVERY_MS;
    await endRoutines(source, log, now);
  };
}
