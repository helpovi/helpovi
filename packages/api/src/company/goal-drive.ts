import { openAccount } from "@novogent/auth/people";
import type { Database } from "@novogent/db";
import { user } from "@novogent/db/schema/auth";
import { goal, goalDrive, type GoalLeft } from "@novogent/db/schema/goals";
import { and, asc, eq, inArray, isNotNull, isNull, or } from "drizzle-orm";

import type { GoalDriveView, StalledGoal } from "../schemas/goals";

// What is on record of the looks for a goal's next step (ADR-024). `goal-looks.ts` starts them; the
// goal desk shows them and lets a person take a goal over.

type Reader = Pick<Database, "select">;
type DriveRow = typeof goalDrive.$inferSelect;
type LeftRow = { id: string; leftTo: GoalLeft | null };

/** The goals a person sees to themselves. It ends with their account, or nobody would look again. */
export async function goalsLeft(
  db: Reader,
  rows: readonly LeftRow[],
): Promise<Map<string, { by: string; at: number }>> {
  const left = rows.flatMap(({ id, leftTo }) => (leftTo ? [{ id, ...leftTo }] : []));
  if (left.length === 0) return new Map();
  const people = await db
    .select({ id: user.id, name: user.name })
    .from(user)
    .where(
      and(
        inArray(
          user.id,
          left.map(({ by }) => by),
        ),
        openAccount,
      ),
    );
  const names = new Map(people.map(({ id, name }) => [id, name]));
  return new Map(
    left.flatMap(({ id, by, at }) => {
      const name = names.get(by);
      return name === undefined ? [] : [[id, { by: name, at }] as const];
    }),
  );
}

/** Whether a look for the goal's next step is under way. */
export const lookOpen = (row: DriveRow | undefined): row is DriveRow & { lookCardId: string } =>
  !!row?.lookCardId && row.lookEndedAt === null;

/**
 * How the search for each goal's next step stands, for the goals that have something to show.
 * `blocked` says whether a card stands still until a person does something.
 */
export async function driveViews(
  db: Reader,
  rows: readonly LeftRow[],
  blocked: (cardId: string) => boolean,
): Promise<Map<string, GoalDriveView>> {
  if (rows.length === 0) return new Map();
  const left = await goalsLeft(db, rows);
  const drives = await db
    .select()
    .from(goalDrive)
    .where(
      inArray(
        goalDrive.goalId,
        rows.map(({ id }) => id),
      ),
    );
  const byGoal = new Map(drives.map((row) => [row.goalId, row]));
  return new Map(
    rows.flatMap(({ id }) => {
      const leftTo = left.get(id) ?? null;
      const row = byGoal.get(id);
      const view: GoalDriveView = {
        left: leftTo,
        look:
          lookOpen(row) && row.lookAt
            ? {
                botId: row.lookBotId,
                cardId: row.lookCardId,
                at: row.lookAt.getTime(),
                ...(blocked(row.lookCardId) ? { needsPerson: true as const } : {}),
              }
            : null,
        stoppedAt: leftTo ? null : (row?.stoppedAt?.getTime() ?? null),
        wait:
          // A date that has come may still wait for a pause or a budget to end.
          !leftTo && row?.waitUntil && row.waitReason && row.waitUntil.getTime() > Date.now()
            ? { until: row.waitUntil.getTime(), reason: row.waitReason, botId: row.lookBotId }
            : null,
      };
      return Object.values(view).some((part) => part !== null) ? [[id, view] as const] : [];
    }),
  );
}

/** The goals nobody found a next step for, the longest first. */
export async function stalledGoals(db: Reader): Promise<StalledGoal[]> {
  const rows = await db
    .select({
      id: goal.id,
      title: goal.title,
      leftTo: goal.leftTo,
      stoppedAt: goalDrive.stoppedAt,
    })
    .from(goalDrive)
    .innerJoin(goal, eq(goal.id, goalDrive.goalId))
    .where(and(isNotNull(goalDrive.stoppedAt), isNull(goal.archivedAt)))
    .orderBy(asc(goalDrive.stoppedAt));
  const left = await goalsLeft(db, rows);
  return rows.flatMap(({ id, title, stoppedAt }) =>
    stoppedAt && !left.has(id) ? [{ goalId: id, title, since: stoppedAt.getTime() }] : [],
  );
}

/** A person changed something about the goal, so the search for its next step begins anew. */
export async function restartLooks(
  db: Pick<Database, "delete" | "update">,
  goalId: string,
): Promise<void> {
  // A look under way ends by itself, or a second card would join it. It is the first of the new
  // search, and a new `since` keeps the keys of later cards apart from the earlier ones.
  await db
    .update(goalDrive)
    .set({ since: new Date(), looks: 1, fruitless: 0, stoppedAt: null })
    .where(
      and(
        eq(goalDrive.goalId, goalId),
        isNotNull(goalDrive.lookCardId),
        isNull(goalDrive.lookEndedAt),
      ),
    );
  await db
    .delete(goalDrive)
    .where(
      and(
        eq(goalDrive.goalId, goalId),
        or(isNull(goalDrive.lookCardId), isNotNull(goalDrive.lookEndedAt)),
      ),
    );
}

/** Whether `botId` holds the look for the goal's next step now. */
export async function looksForStep(db: Reader, botId: string, goalId: string): Promise<boolean> {
  const [row] = await db.select().from(goalDrive).where(eq(goalDrive.goalId, goalId));
  return lookOpen(row) && row.lookBotId === botId;
}
