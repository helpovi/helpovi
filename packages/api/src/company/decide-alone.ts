import { randomUUID } from "node:crypto";

import type { Database } from "@novogent/db";
import { auditEntry, decision } from "@novogent/db/schema/company";
import { decideAloneLeft } from "@novogent/db/schema/questions";
import { and, desc, eq, gt, gte, inArray, isNotNull, isNull, lt, or, sql } from "drizzle-orm";
import { z } from "zod";

import type { Access } from "../access/access";
import { worksWith } from "../access/filters";
import { FROM_NOW_ON, lastingOf, type DecisionAmount } from "../schemas/company";
import { DECIDE_LEFT_DAYS, YESES_IN_A_ROW, type DecideAloneOffer } from "../schemas/decide-alone";
import { ANSWER_SUBJECT } from "./answer-subject";
import { ownerActionOf } from "./owner-action";
import { byPerson, plainYes } from "./plain-yes";
import { gaveStanding, standingRows } from "./standing-permissions";
import { sameKind } from "./words-alike";

// The kinds of question an owner may leave to a Bot, because its recommendation was taken five times
// in a row (ADR-024). Nothing here changes what a Bot may decide: an owner's yes is a permission
// like any other, recorded as a decision and ended the same way.

const DAY_MS = 86_400_000;
/** How far back a question counts. */
const WINDOW_MS = 90 * DAY_MS;

/** A question a person answered, whether the Bot escalated it or asked it in a chat. */
interface Asked {
  id: string;
  botId: string;
  /** Whose own conversation it came from; null for the Bot's work. */
  forUser: string | null;
  title: string;
  /** What the person said yes to, when `agreed`. */
  decided: string;
  at: number;
  /** When the question was settled. */
  settledAt: number;
  agreed: boolean;
  about: string | null;
  amount: DecisionAmount | null;
  /** A permission in words could not stand for it, so it brings no offer. */
  beyond: boolean;
}

/** The escalations of the Bots that a person answered, the reversed ones as not agreed. */
async function escalated(
  db: Database,
  bots: readonly string[],
  viewer: string | null,
  since: Date,
): Promise<Asked[]> {
  const rows = await db
    .select()
    .from(decision)
    .where(
      and(
        inArray(decision.botId, [...bots]),
        eq(decision.kind, "escalation"),
        eq(decision.actorKind, "bot"),
        eq(decision.status, "settled"),
        gte(decision.createdAt, since),
        viewer === null
          ? isNull(decision.forUser)
          : or(isNull(decision.forUser), eq(decision.forUser, viewer)),
      ),
    );
  const reversals = await db
    .select({ id: decision.reverses })
    .from(decision)
    .where(and(isNotNull(decision.reverses), gte(decision.createdAt, since)));
  const reversed = new Set(reversals.map(({ id }) => id));
  return rows.flatMap((row) => {
    if (!row.botId || !row.title || !byPerson(row)) return [];
    const about = typeof row.data?.about === "string" ? row.data.about : null;
    const label = row.options?.find(({ id }) => id === row.recommendation)?.label;
    return {
      id: row.id,
      botId: row.botId,
      forUser: row.forUser,
      title: row.title,
      decided: label ?? "",
      at: row.createdAt.getTime(),
      settledAt: (row.settledAt ?? row.createdAt).getTime(),
      agreed: label !== undefined && plainYes(row) && !reversed.has(row.id),
      about: about === "none" || about === "other" ? null : about,
      amount: row.amount,
      beyond:
        ownerActionOf(row) !== null ||
        (lastingOf(row)?.actions.length ?? 0) > 0 ||
        row.data?.outside === true ||
        (about === "spending" && !row.amount),
    };
  });
}

const answerSchema = z.object({
  botId: z.string(),
  asked: z.string(),
  said: z.string(),
  agreed: z.boolean(),
});

/** What the owner themselves answered in their own chats with the Bots. */
async function askedInChat(db: Database, userId: string, since: Date): Promise<Asked[]> {
  const rows = await db
    .select({
      id: auditEntry.id,
      at: auditEntry.at,
      after: auditEntry.after,
      undoneBy: auditEntry.undoneBy,
    })
    .from(auditEntry)
    .where(
      and(
        eq(auditEntry.subject, ANSWER_SUBJECT),
        eq(auditEntry.actorKind, "person"),
        eq(auditEntry.actorId, userId),
        gte(auditEntry.at, since),
        sql`json_extract(${auditEntry.after}, '$.agreed') is not null`,
      ),
    );
  return rows.flatMap(({ id, at, after, undoneBy }) => {
    const answer = answerSchema.safeParse(after).data;
    if (!answer) return [];
    return {
      id,
      botId: answer.botId,
      forUser: userId,
      title: answer.asked,
      decided: answer.said,
      at: at.getTime(),
      settledAt: at.getTime(),
      agreed: answer.agreed && undoneBy === null,
      about: null,
      amount: null,
      beyond: false,
    };
  });
}

const alike = (one: Asked, other: Asked): boolean =>
  (one.about === null || other.about === null || one.about === other.about) &&
  sameKind(one.title, other.title);

/** The largest sum among them; undefined when they are in different currencies. */
function largest(asked: readonly Asked[]): DecisionAmount | null | undefined {
  const sums = asked.flatMap(({ amount }) => (amount && amount.value > 0 ? [amount] : []));
  const [first] = sums;
  if (!first) return null;
  if (sums.some(({ currency }) => currency !== first.currency)) return undefined;
  return { value: Math.max(...sums.map(({ value }) => value)), currency: first.currency };
}

/** What was decided of this kind for good: whether it still holds, and from when it counts anew. */
async function grantedBefore(db: Database, { botId, forUser, title }: Asked) {
  const given = (
    await db
      .select()
      .from(decision)
      .where(
        and(
          eq(decision.botId, botId),
          eq(decision.kind, "escalation"),
          eq(decision.choice, FROM_NOW_ON),
        ),
      )
  ).filter(
    (row) =>
      gaveStanding(row) &&
      (row.forUser === null || row.forUser === forUser) &&
      [row.title ?? "", lastingOf(row)?.covers ?? ""].some((words) => sameKind(words, title)),
  );
  if (given.length === 0) return { holds: false, from: 0 };
  const ids = given.map(({ id }) => id);
  const standing = await standingRows(db, botId, "escalation");
  const [back] = await db
    .select({ at: decision.createdAt })
    .from(decision)
    .where(and(eq(decision.botId, botId), inArray(decision.reverses, ids)))
    .orderBy(desc(decision.createdAt))
    .limit(1);
  return {
    holds: standing.some(({ id }) => ids.includes(id)),
    from: Math.max(
      back?.at.getTime() ?? 0,
      ...given.map(({ settledAt }) => settledAt?.getTime() ?? 0),
    ),
  };
}

/** The offer for one kind of question, newest first in `kind`, when the last five were plain yeses. */
async function offerFor(db: Database, kind: readonly Asked[]): Promise<DecideAloneOffer | null> {
  const last = kind.slice(0, YESES_IN_A_ROW);
  const [newest] = last;
  if (!newest || last.length < YESES_IN_A_ROW) return null;
  if (last.some(({ agreed, beyond }) => !agreed || beyond)) return null;
  const each = largest(last);
  if (each === undefined) return null;
  const { holds, from } = await grantedBefore(db, newest);
  if (holds || last.some(({ settledAt }) => settledAt <= from)) return null;
  return {
    id: newest.id,
    botId: newest.botId,
    questions: last.map(({ title, decided, at }) => ({ title, decided, at })),
    each,
    own: newest.forUser !== null,
  };
}

/**
 * The kinds of question the owner here may leave to a Bot: of the Bots they manage, in the Bots'
 * work and in the owner's own conversations, never in another person's.
 */
export async function readDecideAlone(
  db: Database,
  access: Access,
  now = Date.now(),
): Promise<DecideAloneOffer[]> {
  const viewer = access.person?.id ?? null;
  const since = new Date(now - WINDOW_MS);
  const bots = access.bots("manage");
  const may = [...bots].filter((botId) => worksWith(access, botId));
  if (may.length === 0) return [];
  const asked = [
    ...(await escalated(db, may, viewer, since)),
    ...(viewer ? await askedInChat(db, viewer, since) : []),
  ].filter(({ botId }) => may.includes(botId));
  const scopes = Map.groupBy(asked, ({ botId, forUser }) => JSON.stringify([botId, forUser]));
  const left = await db
    .select()
    .from(decideAloneLeft)
    .where(gt(decideAloneLeft.until, new Date(now)));
  const offers: DecideAloneOffer[] = [];
  for (const scope of scopes.values()) {
    let open = scope.toSorted((a, b) => b.settledAt - a.settledAt);
    for (let first = open[0]; first; first = open[0]) {
      const seed = first;
      const kind = open.filter((each) => each === seed || alike(seed, each));
      open = open.filter((each) => !kind.includes(each));
      const refused = left.some(
        ({ botId, forUser, title }) =>
          botId === seed.botId && forUser === seed.forUser && sameKind(title, seed.title),
      );
      if (refused) continue;
      const offer = await offerFor(db, kind);
      if (offer) offers.push(offer);
    }
  }
  return offers;
}

/** Keeps the offer for this kind of question away for the stated time. */
export async function leaveDecideAlone(
  db: Database,
  { botId, questions, own }: DecideAloneOffer,
  ownerId: string,
  now = Date.now(),
): Promise<void> {
  await db.delete(decideAloneLeft).where(lt(decideAloneLeft.until, new Date(now)));
  await db.insert(decideAloneLeft).values({
    id: randomUUID(),
    botId,
    forUser: own ? ownerId : null,
    title: questions[0]?.title ?? "",
    until: new Date(now + DECIDE_LEFT_DAYS * DAY_MS),
  });
}
