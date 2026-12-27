import type { Database } from "@novogent/db";
import { cardCeiling } from "@novogent/db/schema/card-runs";
import { and, eq, isNotNull, isNull } from "drizzle-orm";

import type { CardView } from "../schemas/board";

// The ceiling on what one attempt at a card uses (ADR-024), as it is on record: lifted by a person,
// or stopped with its numbers. `card-ceiling-looks.ts` watches the attempts.

type Row = typeof cardCeiling.$inferSelect;

/** An attempt that used far more than its Bot's cards usually take. */
export interface Stop {
  cardId: string;
  botId: string;
  used: number;
  /** What its finished cards usually took; null while there were too few to tell. */
  usual: number | null;
  ceiling: number;
}

async function rowOf(db: Pick<Database, "select">, cardId: string): Promise<Row | undefined> {
  const [row] = await db.select().from(cardCeiling).where(eq(cardCeiling.cardId, cardId));
  return row;
}

/** Whether an attempt at the card may still be stopped: nobody lifted it and none was before. */
export async function mayStop(db: Database, cardId: string): Promise<boolean> {
  const row = await rowOf(db, cardId);
  return !row?.liftedAt && !row?.stoppedAt;
}

/** The cards an attempt was stopped for, whose use says nothing of what a card usually takes. */
export async function stoppedCards(db: Database): Promise<ReadonlySet<string>> {
  const rows = await db
    .select({ id: cardCeiling.cardId })
    .from(cardCeiling)
    .where(isNotNull(cardCeiling.stoppedAt));
  return new Set(rows.map(({ id }) => id));
}

/** Records the stop before it happens, so that no restart makes a second; false when it may not. */
export async function claimStop(db: Database, stop: Stop, at: Date): Promise<boolean> {
  const { cardId, ...numbers } = stop;
  const set = { ...numbers, stoppedAt: at, toBotId: null };
  const claimed = await db
    .insert(cardCeiling)
    .values({ cardId, ...set })
    .onConflictDoUpdate({
      target: cardCeiling.cardId,
      set,
      setWhere: and(isNull(cardCeiling.liftedAt), isNull(cardCeiling.stoppedAt)),
    })
    .returning({ id: cardCeiling.cardId });
  return claimed.length > 0;
}

/** Takes a claim back: the attempt was over by itself, or it still runs. */
export const dropStop = (db: Database, cardId: string) =>
  db
    .update(cardCeiling)
    .set({ stoppedAt: null, botId: null, toBotId: null, used: null, usual: null, ceiling: null })
    .where(eq(cardCeiling.cardId, cardId));

/** Records the Bot above that got the card. */
export const stopGoesTo = (db: Database, cardId: string, toBotId: string) =>
  db.update(cardCeiling).set({ toBotId }).where(eq(cardCeiling.cardId, cardId));

/** Lets one card use as much as it needs, or has the ceiling count for it again. */
export async function setLifted(
  db: Database,
  cardId: string,
  lifted: boolean,
  by: string,
): Promise<void> {
  const set = lifted ? { liftedAt: new Date(), liftedBy: by } : { liftedAt: null, liftedBy: null };
  await db
    .insert(cardCeiling)
    .values({ cardId, ...set })
    .onConflictDoUpdate({ target: cardCeiling.cardId, set });
}

/** What the card page shows of it; undefined while nothing happened. */
export async function ceilingOf(db: Database, cardId: string): Promise<CardView["ceiling"]> {
  const row = await rowOf(db, cardId);
  if (!row?.liftedAt && !row?.stoppedAt) return undefined;
  const { stoppedAt, botId, toBotId, used, usual } = row;
  return {
    lifted: row.liftedAt !== null,
    stopped:
      stoppedAt && botId && used !== null
        ? { at: stoppedAt.getTime(), botId, toBotId, used, usual }
        : null,
  };
}

const tokens = (count: number) => count.toLocaleString("en-US");

/**
 * What an attempt after the stop is told: the numbers, and that the work so far is still there. Only
 * the Bot that was stopped and the one that got the card for it go on with that attempt; any other,
 * such as the Bot that checks the finished work, has work of its own on the card and reads nothing.
 */
export async function ceilingNote(
  db: Database,
  cardId: string,
  { reader, checking }: { reader: string; checking: boolean },
): Promise<string> {
  const row = await rowOf(db, cardId);
  if (!row?.stoppedAt || !row.botId || row.used === null || row.ceiling === null) return "";
  const { stoppedAt, botId, toBotId, used, usual, ceiling } = row;
  if (reader !== botId && reader !== toBotId) return "";
  const finish = checking
    ? "Then finish the check the short way."
    : "Then finish the card the short way, or hand narrower parts to the right Bots.";
  return [
    `The server ended an attempt at this card at ${stoppedAt.toISOString()}, because it had used ${tokens(used)} tokens, not counting text read again from the cache. ${
      usual === null
        ? `An attempt may use ${tokens(ceiling)} until enough cards of that Bot are finished to tell what is usual.`
        : `That Bot's finished cards usually take about ${tokens(usual)}.`
    }${botId === reader ? "" : ` The Bot ${botId} did that work, and the card came to you because you answer for it.`}`,
    `What was done so far is kept: the files, the comments and what was changed. Read it first and find what used so much, such as a step tried again and again or far more read than needed. ${finish} Do not start over, and do not repeat what used so much. The server ends an attempt at a card once only.`,
  ].join("\n");
}
