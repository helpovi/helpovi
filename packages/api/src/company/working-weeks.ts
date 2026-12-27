import type { Database } from "@novogent/db";
import { wentOn } from "@novogent/db/schema/carry-on";
import { cardVerdict } from "@novogent/db/schema/checks";
import { workClaim } from "@novogent/db/schema/claims";
import { auditEntry, decision } from "@novogent/db/schema/company";
import { askedQuestion } from "@novogent/db/schema/questions";
import { and, eq, gte, inArray, isNotNull, isNull, min, sql } from "drizzle-orm";

import { weekFrom, weekStart } from "../schemas/time-zone";
import { WORKING_WEEKS, type WorkingWeek } from "../schemas/working-weeks";
import { ANSWER_SUBJECT } from "./answer-subject";
import { companyZone } from "./clock";
import { plainYes } from "./plain-yes";
import { gaveStanding } from "./standing-permissions";

// Whether Bots ask less and finish more (ADR-024), counted by week from records other work leaves.
// It holds counts alone: no words, and nobody who answered or sent work back.

/**
 * When the records that began together started here. A week before them would read as one without
 * questions, so none is shown; a judgment of work is older and does not move it.
 */
async function recordedSince(db: Database): Promise<number | null> {
  const first = await Promise.all([
    db.select({ at: min(askedQuestion.at) }).from(askedQuestion),
    db.select({ at: min(workClaim.at) }).from(workClaim),
    db.select({ at: min(wentOn.at) }).from(wentOn),
  ]);
  const times = first.flatMap(([row]) => (row?.at ? [row.at.getTime()] : []));
  return times.length > 0 ? Math.min(...times) : null;
}

/** The last weeks of one Bot, or of all together, oldest first and this week last. */
export async function workingWeeks(
  db: Database,
  botId: string | null,
  now = Date.now(),
): Promise<WorkingWeek[]> {
  const zone = await companyZone(db);
  const current = weekStart(now, zone);
  const since = weekStart(Math.min((await recordedSince(db)) ?? now, now), zone);
  const starts: number[] = [];
  for (let back = WORKING_WEEKS - 1; back >= 0; back--) {
    const start = weekFrom(current, -back, zone);
    if (start >= since) starts.push(start);
  }
  const weeks = starts.map((start): WorkingWeek => ({
    start,
    questions: 0,
    agreed: 0,
    returned: 0,
    unconfirmed: 0,
    wentOn: 0,
  }));
  const count = (what: Exclude<keyof WorkingWeek, "start">, at: number) => {
    const week = weeks.findLast(({ start }) => at >= start);
    if (week) week[what]++;
  };
  const from = new Date(starts[0] ?? current);

  const [decisions, reversals, chats, answers, verdicts, claims, turns] = await Promise.all([
    db
      .select()
      .from(decision)
      .where(
        and(
          inArray(decision.kind, ["escalation", "review"]),
          eq(decision.actorKind, "bot"),
          gte(decision.createdAt, from),
          botId === null ? isNotNull(decision.botId) : eq(decision.botId, botId),
        ),
      ),
    db
      .select({ id: decision.reverses })
      .from(decision)
      .where(and(isNotNull(decision.reverses), gte(decision.createdAt, from))),
    db
      .select({ at: askedQuestion.at })
      .from(askedQuestion)
      .where(
        and(
          gte(askedQuestion.at, from),
          botId === null ? undefined : eq(askedQuestion.botId, botId),
        ),
      ),
    db
      .select({
        at: auditEntry.at,
        askedAt: sql<number | null>`json_extract(${auditEntry.after}, '$.askedAt')`,
      })
      .from(auditEntry)
      .where(
        and(
          eq(auditEntry.subject, ANSWER_SUBJECT),
          gte(auditEntry.at, from),
          isNull(auditEntry.undoneBy),
          sql`json_extract(${auditEntry.after}, '$.agreed') = 1`,
          botId === null ? undefined : sql`json_extract(${auditEntry.after}, '$.botId') = ${botId}`,
        ),
      ),
    db
      .select({ at: cardVerdict.at })
      .from(cardVerdict)
      .where(
        and(
          eq(cardVerdict.passed, false),
          isNull(cardVerdict.undoneAt),
          gte(cardVerdict.at, from),
          botId === null ? isNotNull(cardVerdict.makerBotId) : eq(cardVerdict.makerBotId, botId),
        ),
      ),
    db
      .select({ at: workClaim.at })
      .from(workClaim)
      .where(
        and(
          eq(workClaim.state, "unconfirmed"),
          gte(workClaim.at, from),
          botId === null ? undefined : eq(workClaim.botId, botId),
        ),
      ),
    db
      .select({ at: wentOn.at })
      .from(wentOn)
      .where(and(gte(wentOn.at, from), botId === null ? undefined : eq(wentOn.botId, botId))),
  ]);
  const reversed = new Set(reversals.map(({ id }) => id));
  for (const row of decisions) {
    const at = row.createdAt.getTime();
    count("questions", at);
    // Ending what was allowed from now on does not take the yes to that question back.
    if (row.status === "settled" && plainYes(row) && (!reversed.has(row.id) || gaveStanding(row)))
      count("agreed", at);
  }
  for (const { at } of chats) count("questions", at.getTime());
  for (const { at, askedAt } of answers) count("agreed", askedAt ?? at.getTime());
  for (const { at } of verdicts) count("returned", at.getTime());
  for (const { at } of claims) count("unconfirmed", at.getTime());
  for (const { at } of turns) count("wentOn", at.getTime());
  // A Bot without Novogent's plugin has answers but no record of its questions.
  for (const week of weeks) week.agreed = Math.min(week.agreed, week.questions);
  return weeks;
}
