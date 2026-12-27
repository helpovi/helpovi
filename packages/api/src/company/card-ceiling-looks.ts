import type { Database } from "@novogent/db";
import { workLink } from "@novogent/db/schema/goals";
import { workUsage } from "@novogent/db/schema/work-usage";
import { and, eq, gte } from "drizzle-orm";

import { standingBehind } from "../access/authority";
import type { BoardCard, CardView } from "../schemas/board";
import { activeBinding } from "./bindings";
import { budgetDesk } from "./budget";
import { claimStop, dropStop, mayStop, stopGoesTo, stoppedCards, type Stop } from "./card-ceiling";
import { setCheck, setMaker } from "./checks";
import {
  companyBoard,
  companyCard,
  companyWorkNow,
  onBoard,
  refreshed,
  update,
  withCompanyCard,
  type CardOrigin,
} from "./company-board";
import type { CompanySource } from "./installations";
import { botsAbove, nearestWorker } from "./leads";
import { openedHere } from "./stuck-cards";
import { cardIds } from "./work-cost";
import { newTokens, refreshWorkUsage } from "./work-usage";

// A ceiling on what one attempt at a card uses (ADR-024). Hermes's own limit on a card's run counts
// time, and a run it ends counts as failed and is tried again, so the server measures the use and
// ends the attempt with Hermes's reclaim, which keeps the card and the folder it works in.

const LOOK_EVERY_MS = 2 * 60_000;
/** Reading every session's use costs Hermes time, so a reading this young is good enough. */
const FRESH_MS = 60_000;
/** A session may be booked a moment before the attempt it belongs to. */
const BOOKED_BEFORE_MS = 5000;

/** An attempt below this never stops, however small the Bot's cards usually are. */
export const CEILING_FLOOR = 2_000_000;
/** The ceiling while too few cards are finished to tell what is usual. */
export const CEILING_DEFAULT = 10_000_000;
/** Fewer finished cards than this say nothing about the next one. */
export const CARDS_TO_LEARN = 10;
/** The usual is that of the latest cards, so a Bot whose work changes gets another ceiling. */
const CARDS_READ = 50;
const TIMES_USUAL = 10;
const TIMES_LARGEST = 2;
/** Where a card stands whose attempt ended by itself, which a reclaim never leads to. */
const SETTLED: ReadonlySet<CardView["status"]> = new Set(["done", "archived", "blocked"]);

/** The ceiling for a Bot whose finished cards took `totals` tokens each. */
export function ceilingFor(totals: readonly number[]): { usual: number | null; ceiling: number } {
  const sorted = [...totals].sort((a, b) => a - b);
  const usual = sorted[Math.floor((sorted.length - 1) / 2)];
  const largest = sorted.at(-1);
  if (sorted.length < CARDS_TO_LEARN || usual === undefined || largest === undefined)
    return { usual: null, ceiling: CEILING_DEFAULT };
  return {
    usual,
    ceiling: Math.max(CEILING_FLOOR, usual * TIMES_USUAL, largest * TIMES_LARGEST),
  };
}

/** What an attempt used so far, its helpers' part included. `native` is Hermes's id of the card. */
async function usedBy(
  db: Database,
  { botId, native, startedAt }: { botId: string; native: string; startedAt: number },
): Promise<number> {
  const rows = await db
    .select()
    .from(workUsage)
    .where(
      and(
        eq(workUsage.kind, "card"),
        eq(workUsage.workId, native),
        eq(workUsage.botId, botId),
        gte(workUsage.startedAt, new Date(startedAt - BOOKED_BEFORE_MS)),
      ),
    );
  return rows.reduce((sum, row) => sum + newTokens(row), 0);
}

/** What the Bot's latest finished cards took, one total each. */
async function finishedTotals(source: CompanySource, botId: string): Promise<number[]> {
  const { db } = source;
  const [rows, idOf, { work }, stopped] = await Promise.all([
    db
      .select()
      .from(workUsage)
      .where(and(eq(workUsage.kind, "card"), eq(workUsage.botId, botId))),
    cardIds(db),
    companyWorkNow(source),
    stoppedCards(db),
  ]);
  const done = new Set(work.flatMap(({ id, status }) => (status === "done" ? [id] : [])));
  const cards = new Map<string, { tokens: number; at: number }>();
  for (const row of rows) {
    const id = idOf(row);
    if (!id || !done.has(id) || stopped.has(id)) continue;
    const { tokens, at } = cards.get(id) ?? { tokens: 0, at: 0 };
    cards.set(id, {
      tokens: tokens + newTokens(row),
      at: Math.max(at, row.activeAt.getTime()),
    });
  }
  return [...cards.values()]
    .filter(({ tokens }) => tokens > 0)
    .sort((a, b) => b.at - a.at)
    .slice(0, CARDS_READ)
    .map(({ tokens }) => tokens);
}

/** The Bot above that takes the card on; null when none can, and the same one goes on. */
async function takerOf(source: CompanySource, card: CardView, botId: string) {
  // The server opened this card to have a Bot look at other work, so it goes no further up.
  if (await openedHere(source, card.id)) return null;
  const { installationId } = await activeBinding(source.db, botId);
  const fitting: string[] = [];
  for (const id of await botsAbove(source, botId)) {
    // Nobody checks work of their own.
    if (id === card.maker || id === card.check?.botId) continue;
    const home = await activeBinding(source.db, id).catch(() => null);
    // On another computer the folder with the work so far would be out of reach.
    if (home?.installationId === installationId && (await budgetDesk(source).canStart(id)))
      fitting.push(id);
  }
  const asker = await standingBehind(source.db, { kind: "card", cardId: card.id });
  return nearestWorker(source, fitting, asker ?? null);
}

/** Ends the attempt that began at `startedAt` and gives the card to the Bot above, once. */
async function stopAttempt(
  source: CompanySource,
  stop: Stop,
  startedAt: number,
  now = Date.now(),
): Promise<boolean> {
  const { db } = source;
  const { cardId: id, botId } = stop;
  return withCompanyCard(source, id, async (home, native) => {
    const runs = ({ status, startedAt: began, botId: holder }: CardView) =>
      status === "running" && began === startedAt && holder === botId;
    const card = await companyCard(source, id);
    if (!runs(card)) return false;
    const taker = await takerOf(source, card, botId).catch(() => null);
    if (!(await claimStop(db, stop, new Date(now)))) return false;
    const ended = await onBoard(source, home, {
      op: "reclaim",
      id: native,
      reason: "It used far more than this Bot's cards usually take.",
    }).then(
      (result) =>
        result.op === "reclaim" && "value" in result.outcome ? result.outcome.value : null,
      () => null,
    );
    // An answer that never came does not say whether Hermes ended it. An unread card keeps the
    // claim, so that nothing is stopped a second time, but changes hands no more.
    const after = ended === null ? await companyCard(source, id).catch(() => null) : null;
    const over = ended ?? !(after && (runs(after) || SETTLED.has(after.status)));
    if (!over) {
      await dropStop(db, id);
      return false;
    }
    if (taker && (ended || after)) await handUp(source, { home, native, card, taker });
    await refreshed(source, id, home, true).catch(() => undefined);
    return true;
  });
}

/**
 * Gives the card to `taker` as `assignCard` does, but for the person it already runs for. When
 * Hermes refuses, because the next attempt began meanwhile, the Bot that had it goes on.
 */
async function handUp(
  source: CompanySource,
  {
    home,
    native,
    card,
    taker,
  }: { home: Parameters<typeof update>[1]; native: string; card: CardView; taker: string },
): Promise<void> {
  const { db } = source;
  const checks = card.maker !== undefined;
  if (checks) await setCheck(db, card.id, taker);
  try {
    await update(source, home, native, { assign: true }, taker);
  } catch {
    if (checks) await setCheck(db, card.id, card.botId);
    return;
  }
  if (!checks) await setMaker(db, card.id, null);
  await db.update(workLink).set({ assignee: taker }).where(eq(workLink.cardId, card.id));
  await stopGoesTo(db, card.id, taker);
}

type Running = Pick<BoardCard, "id"> & { botId: string; startedAt: number };

/** Looks at one running card and stops its attempt when it is far above the usual. */
async function lookAt(source: CompanySource, card: Running, native: string, now: number) {
  const { db } = source;
  const { id: cardId, botId, startedAt } = card;
  if (!(await mayStop(db, cardId))) return;
  const used = await usedBy(db, { botId, native, startedAt });
  if (used <= CEILING_FLOOR) return;
  const { usual, ceiling } = ceilingFor(await finishedTotals(source, botId));
  if (used > ceiling)
    await stopAttempt(source, { cardId, botId, used, usual, ceiling }, startedAt, now);
}

/** The look at what running cards use, at most once in {@link LOOK_EVERY_MS} and one at a time. */
export function followCeilings(source: CompanySource, log: (line: string) => void) {
  let next = 0;
  let busy = false;
  return async (now = Date.now()): Promise<void> => {
    if (busy || now < next) return;
    next = now + LOOK_EVERY_MS;
    busy = true;
    try {
      const origins = new Map<string, CardOrigin>();
      const { columns } = await companyBoard(source, origins);
      const running = columns
        .flatMap(({ status, cards }) => (status === "running" ? cards : []))
        .flatMap(({ id, botId, startedAt }) => {
          const native = origins.get(id)?.cardId;
          return native && botId && startedAt !== null
            ? [{ card: { id, botId, startedAt }, native }]
            : [];
        });
      for (const botId of new Set(running.map(({ card }) => card.botId)))
        await refreshWorkUsage(source, botId, { now, fresh: FRESH_MS });
      for (const { card, native } of running)
        // One card that cannot be read holds back no other.
        await lookAt(source, card, native, now).catch((error: unknown) => {
          log(`company: what the card ${card.id} uses was not looked at (${String(error)})`);
        });
    } finally {
      busy = false;
    }
  };
}
