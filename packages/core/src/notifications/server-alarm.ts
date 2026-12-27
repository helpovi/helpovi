import type { ListedRun } from "@novogent/api/schemas/routines";
import type { ServerAlarm, ServerOutage } from "@novogent/api/schemas/server-alarm";

/**
 * How the alarm for a server that is off stands: what it lacks first, whether it is on or not, then
 * `starting` while no note lies at the service yet.
 */
export type AlarmStanding =
  | "noPhone"
  | "sleeps"
  | "missing"
  | "unreachable"
  | "on"
  | "starting"
  | "off";

export function alarmStanding(alarm: ServerAlarm): AlarmStanding {
  if (alarm.sleeps) return "sleeps";
  if (alarm.phones === 0) return "noPhone";
  if (alarm.service === "missing" || alarm.service === "unreachable") return alarm.service;
  if (!alarm.on) return "off";
  return alarm.armed ? "on" : "starting";
}

/** A routine that an outage touched. */
export type TouchedRoutine = Pick<ListedRun, "botId" | "routineId" | "routine">;

/**
 * The routines that were due while the server was off, each once: those that missed a run, one that
 * caught up afterwards included, and those that only ran late. While the server was merely cut off
 * its routines ran as ever.
 */
export function touchedRoutines(
  runs: readonly (TouchedRoutine & Pick<ListedRun, "outcome" | "dueAt">)[],
  outage: Omit<ServerOutage, "id">,
): { missed: TouchedRoutine[]; late: TouchedRoutine[] } {
  const missed = new Map<string, TouchedRoutine>();
  const late = new Map<string, TouchedRoutine>();
  if (outage.kind === "off")
    for (const { botId, routineId, routine, outcome, dueAt } of runs) {
      if (dueAt === undefined || dueAt < outage.from || dueAt > outage.to) continue;
      const list = outcome === "missed" ? missed : late;
      list.set(`${botId}/${routineId}`, { botId, routineId, routine });
    }
  for (const key of missed.keys()) late.delete(key);
  return { missed: [...missed.values()], late: [...late.values()] };
}
