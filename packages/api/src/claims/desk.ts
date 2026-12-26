import { randomUUID } from "node:crypto";

import type { Database } from "@novogent/db";
import { botAction } from "@novogent/db/schema/actions";
import { workClaim, type KeptClaim } from "@novogent/db/schema/claims";
import { and, eq, gte, isNull, like, lt, lte, or, type SQL } from "drizzle-orm";

import { runClaimAction, runRoutineAction } from "../company/ability-dispatch";
import { budgetDesk } from "../company/budget";
import { companyCard } from "../company/company-board";
import type { CompanySource } from "../company/installations";
import { chatKey, TurnDesk } from "../live/turn-desk";
import { toRun } from "../routers/routines";
import { BOT_ACTION_DAYS } from "../schemas/actions";
import type { CardView } from "../schemas/board";
import type { ChatEvent } from "../schemas/chat";
import type { Routine, RoutineRun } from "../schemas/routines";
import type { ClaimAction, ClaimResult } from "./actions";
import { compareClaims, weakest, type Compared } from "./compare";
import { effectOf, leavesRecord } from "./effects";
import { claimSentences } from "./find";

// Whether what a Bot says it did has a call behind it (ADR-024). The server looks after a reply, a
// routine's run or a card has ended, so nothing waits on it, and keeps what it found beside the text.

const DAY_MS = 24 * 60 * 60 * 1000;
/** What was found is kept this long. */
const CLAIM_DAYS = 90;
const PRUNE_EVERY_MS = 60 * 60 * 1000;
/** The plugin sends its records a moment after the calls; waits before each look for the rest. */
const RECORDS_AFTER_MS = [2000, 8000, 20_000] as const;
/** The last records of a run may arrive after its end is known; an earlier look waits for the next. */
export const RUN_SETTLED_MS = 30_000;
/** A run that ended longer ago is not looked at. */
const RUN_FRESH_MS = 60 * 60 * 1000;
const RUN_BROUGHT: ReadonlySet<RoutineRun["outcome"]> = new Set(["ok", "cut", "undelivered"]);

type ActionRow = typeof botAction.$inferSelect;

export interface ClaimsSources {
  db: Database;
  /** Asks a small model which sentence speaks of which call; null while the Bot may not work. */
  ask(botId: string, question: Omit<ClaimAction, "op">): Promise<ClaimResult["answers"]>;
  runs(routine: Pick<Routine, "botId" | "id">): Promise<RoutineRun[]>;
  card(id: string): Promise<CardView>;
  /** Calls from before this moment may have found no server to record them. */
  recordsSince: number;
  /** How long to wait before each look for a turn's records. */
  recordsAfter?: readonly number[];
}

type Place = Pick<
  typeof workClaim.$inferInsert,
  "place" | "botId" | "topic" | "rowId" | "work" | "run"
>;

/** Tells of each reply the history now says more of, by its stored row. */
export class ClaimsDesk extends TurnDesk<number> {
  /** Replies, runs and cards looked at: every open stream of a chat tells of the same end. */
  private readonly looked = new Map<string, string>();
  /** The stored session of each chat, as its latest recorded call named it. */
  private readonly sessions = new Map<string, string>();
  private prunedAt = 0;

  constructor(private readonly sources: ClaimsSources) {
    super();
  }

  observeTurn(botId: string, topic: string | null) {
    let startedAt: number | null = null;
    let steps = new Map<string, string>();
    return (event: ChatEvent) => {
      if (event.type === "turn.start") {
        startedAt = event.at;
        steps = new Map();
      }
      if (event.type === "step.start") steps.set(event.id, event.tool);
      if (event.type !== "turn.end") return;
      const at = startedAt;
      startedAt = null;
      if (at === null || event.status !== "complete" || event.assistantRowId === undefined) return;
      const reply = { rowId: event.assistantRowId, text: event.text, startedAt: at, steps };
      void this.lookAtReply(botId, topic, reply).catch(() => undefined);
    };
  }

  /** Hears of each reply in a chat that says something was done. */
  subscribe(botId: string, topic: string | null, listener: (rowId: number) => void) {
    return this.listen(chatKey(botId, topic), listener);
  }

  async lookAtReply(
    botId: string,
    topic: string | null,
    reply: { rowId: number; text: string; startedAt: number; steps: ReadonlyMap<string, string> },
  ): Promise<void> {
    const key = chatKey(botId, topic);
    if (!this.first(key, String(reply.rowId)) || claimSentences(reply.text).length === 0) return;
    const { calls, whole } = await this.recorded(botId, reply.steps);
    const session = calls.find((call) => call.session)?.session ?? this.sessions.get(key) ?? topic;
    if (session) this.sessions.set(key, session);
    const started = new Date(reply.startedAt);
    // A program makes calls of its own, which no step of the chat names.
    const own = session
      ? await this.calls(botId, eq(botAction.session, session), gte(botAction.at, started))
      : [];
    const earlier = await this.calls(
      botId,
      eq(botAction.outcome, "ok"),
      lt(botAction.at, started),
      session ? eq(botAction.session, session) : eq(botAction.unattended, false),
    );
    const all = new Map([...calls, ...own].map((call) => [call.id, call]));
    const claims = await this.compare(botId, session ? [session] : [], {
      text: reply.text,
      calls: [...all.values()].toSorted((a, b) => a.at.getTime() - b.at.getTime()),
      whole,
      earlier,
    });
    if (await this.keep({ place: "reply", botId, topic, rowId: reply.rowId }, claims))
      this.tell(key, reply.rowId);
  }

  /** Looks at a routine's newest run once, soon after it ended. */
  async lookAtRun(
    routine: Pick<Routine, "botId" | "id" | "running" | "lastRun">,
    now = Date.now(),
  ): Promise<void> {
    const { botId, id, lastRun } = routine;
    if (!lastRun || routine.running) return;
    const ago = now - lastRun.at;
    if (ago < RUN_SETTLED_MS || ago > RUN_FRESH_MS) return;
    const key = `run:${botId}/${id}`;
    if (!this.first(key, String(lastRun.at))) return;
    const run = (await this.sources.runs(routine)).find(({ outcome }) => outcome !== "missed");
    const { startedAt, output } = run ?? {};
    if (!run || !startedAt || !output || !RUN_BROUGHT.has(run.outcome)) return;
    if (claimSentences(output).length === 0 || (await this.known(eq(workClaim.run, run.id))))
      return;
    const rows = await this.calls(
      botId,
      gte(botAction.at, new Date(startedAt)),
      lte(botAction.at, new Date(run.endedAt ?? now)),
      eq(botAction.unattended, true),
      isNull(botAction.card),
    );
    // A run Hermes summarized on its way goes on under another id, as does one beside it.
    const strange = rows.some((row) => row.session !== run.id && effectOf(row) !== null);
    const claims = await this.compare(botId, [run.id], {
      text: output,
      calls: rows.filter(({ session }) => session === run.id),
      whole: !strange && startedAt > this.sources.recordsSince,
      earlier: [],
    });
    await this.keep({ place: "run", botId, work: id, run: run.id }, claims);
  }

  /** Looks at a card a Bot finished, against every call that was made for it. */
  async lookAtCard(id: string): Promise<void> {
    const card = await this.sources.card(id);
    const text = card.result ?? card.summary;
    const botId = card.maker ?? card.botId;
    if (card.status !== "done" || !botId) return;
    const { db, recordsSince } = this.sources;
    // A card that was done before and is done again says it anew.
    const forget = () =>
      db.delete(workClaim).where(and(eq(workClaim.place, "card"), eq(workClaim.work, id)));
    if (!text || claimSentences(text).length === 0) return void (await forget());
    const calls = await db
      .select()
      .from(botAction)
      .where(eq(botAction.card, id))
      .orderBy(botAction.at);
    // The card's own finish is the newest of its calls, and names which end this look is of.
    const ended = calls.findLast(({ tool }) => tool === "kanban_complete")?.id;
    if (!ended || !this.first(`card:${id}`, ended)) return;
    const began = card.createdAt ?? 0;
    const kept = Date.now() - BOT_ACTION_DAYS * DAY_MS;
    const sessions = [...new Set(calls.flatMap(({ session }) => session ?? []))].slice(-20);
    const claims = await this.compare(botId, sessions, {
      text,
      calls: calls.filter((call) => !call.tool.startsWith("kanban_co")),
      whole: began > Math.max(kept, recordsSince),
      earlier: [],
    });
    await forget();
    await this.keep({ place: "card", botId, work: id }, claims);
  }

  /** Whether this is the first look at `end` of the text under `key`. */
  private first(key: string, end: string): boolean {
    if (this.looked.get(key) === end) return false;
    this.looked.set(key, end);
    return true;
  }

  private async known(where: SQL): Promise<boolean> {
    const rows = await this.sources.db
      .select({ id: workClaim.id })
      .from(workClaim)
      .where(where)
      .limit(1);
    return rows.length > 0;
  }

  private calls(botId: string, ...where: (SQL | undefined)[]): Promise<ActionRow[]> {
    return this.sources.db
      .select()
      .from(botAction)
      .where(and(eq(botAction.botId, botId), ...where))
      .orderBy(botAction.at);
  }

  /** The records of a turn's steps, and whether none that could count is still missing. */
  private async recorded(botId: string, steps: ReadonlyMap<string, string>) {
    const awaited = [...steps].flatMap(([id, tool]) => (leavesRecord(tool) ? [id] : []));
    if (steps.size === 0) return { calls: [], whole: true };
    // Hermes numbers the calls one bridged step makes: `<step>#<position>`.
    const named = [...steps.keys()].flatMap((id) => [
      eq(botAction.call, id),
      like(botAction.call, `${id}#%`),
    ]);
    let calls: ActionRow[] = [];
    let whole = false;
    for (const wait of this.sources.recordsAfter ?? RECORDS_AFTER_MS) {
      await new Promise((resolve) => setTimeout(resolve, wait).unref());
      calls = await this.calls(botId, or(...named));
      whole = awaited.every((id) =>
        calls.some(({ call }) => call === id || call?.startsWith(`${id}#`)),
      );
      if (whole) break;
    }
    return { calls, whole };
  }

  private compare(botId: string, sessions: string[], what: Compared): Promise<KeptClaim[]> {
    return compareClaims(what, (question) =>
      this.sources.ask(botId, { ...question, sessions }).catch(() => null),
    );
  }

  /** Keeps what a text claims; false when it claims nothing. */
  private async keep(where: Place, claims: KeptClaim[]): Promise<boolean> {
    const state = weakest(claims);
    if (!state) return false;
    const { db } = this.sources;
    await db.insert(workClaim).values({ id: randomUUID(), ...where, state, claims });
    const now = Date.now();
    if (now - this.prunedAt > PRUNE_EVERY_MS) {
      this.prunedAt = now;
      await db.delete(workClaim).where(lt(workClaim.at, new Date(now - CLAIM_DAYS * DAY_MS)));
    }
    return true;
  }
}

const desks = new WeakMap<Database, ClaimsDesk>();

export function claimsDesk({ db, hermes, installations }: CompanySource): ClaimsDesk {
  const known = desks.get(db);
  if (known) return known;
  const source = { db, hermes, installations };
  const desk = new ClaimsDesk({
    db,
    async ask(botId, question) {
      if (!(await budgetDesk(source).canStart(botId))) return null;
      return (await runClaimAction(source, botId, { op: "check", ...question })).answers;
    },
    async runs({ botId, id }) {
      // Times that passed without a run are rows of their own.
      const reply = await runRoutineAction(source, botId, { op: "runs", routineId: id, limit: 5 });
      return reply.op === "runs" ? reply.value.map(toRun) : [];
    },
    card: (id) => companyCard(source, id),
    recordsSince: Date.now() - process.uptime() * 1000,
  });
  desks.set(db, desk);
  return desk;
}
