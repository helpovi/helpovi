import type { HermesApi } from "./api";
import { type CardDetail, type KanbanCard, listCards, readCardDetail } from "./kanban";
import { assertProfileName } from "./profile-name";
import { RUN_MESSAGES, runFailure, runMessagesSchema, type RunFailure } from "./routines";

// Why the newest attempt at a card failed. Hermes's board keeps only that it did: its own sentence
// for an empty account is that of any passing limit. The cause lies in the attempt's session, as a
// chat's does, and the event of the attempt's admission names that session.

/** A card whose newest attempt failed. */
export interface FailedCard {
  card: string;
  /** When that attempt ended, in milliseconds. */
  at: number;
  /** The cause Hermes stored with the attempt; null when it stored none. */
  failure: RunFailure | null;
  /** What the board says of it. */
  reason: string;
}

const FAILED: ReadonlySet<string> = new Set([
  "crashed",
  "rate_limited",
  "timed_out",
  "spawn_failed",
  "gave_up",
]);
/** What else ends an attempt or puts its failure behind the card. */
const OVER: ReadonlySet<string> = new Set([
  "protocol_violation",
  "blocked",
  "block_loop_detected",
  "review_requested",
  "changes_requested",
  "completed",
  "unblocked",
  "reclaimed",
  "scheduled",
]);
/** Where a card stands after a failed attempt: to be tried again, or left to a person. */
const STANDS: ReadonlySet<string> = new Set(["ready", "review", "blocked"]);

/**
 * How the card's newest attempt failed; null when it did not, or something happened to the card
 * since. The card itself keeps an earlier failure's words also after an attempt that went well.
 */
export function failedEnd({ events }: Pick<CardDetail, "events">) {
  const end = events.findLast(({ kind }) => FAILED.has(kind) || OVER.has(kind));
  if (!end || !FAILED.has(end.kind)) return null;
  return {
    at: end.created_at * 1000,
    /** It was a review of the work, to which only Hermes's own release of a blocked card returns. */
    review: end.payload?.retry_status === "review",
  };
}

/** The session of the newest attempt; null when Hermes admitted none for it. */
function sessionOf({ events }: Pick<CardDetail, "events">): string | null {
  const claimed = events.findLastIndex(({ kind }) => kind === "claimed");
  const session = events.slice(claimed + 1).findLast(({ kind }) => kind === "owner_admitted")
    ?.payload?.session_id;
  return typeof session === "string" && session ? session : null;
}

type Api = Pick<HermesApi, "request">;

/** One reading of the board serves every Bot of a home that asks about its cards in one look. */
const SHARED_MS = 5_000;
const boards = new WeakMap<Api, { at: number; cards: Promise<KanbanCard[]> }>();

function sharedBoard(api: Api): Promise<KanbanCard[]> {
  const known = boards.get(api);
  if (known && Date.now() - known.at < SHARED_MS) return known.cards;
  const cards = listCards(api);
  boards.set(api, { at: Date.now(), cards });
  cards.catch(() => boards.delete(api));
  return cards;
}

/** Attempts already read, by card and by Hermes's words, which name the attempt's process. */
const KEPT = 500;
const read = new WeakMap<Api, Map<string, FailedCard | null>>();

async function readFailure(
  api: Api,
  profile: string,
  card: string,
  reason: string,
): Promise<FailedCard | null> {
  const detail = await readCardDetail(api, card);
  const end = detail && failedEnd(detail);
  if (!end) return null;
  const session = sessionOf(detail);
  if (!session) return { card, at: end.at, failure: null, reason };
  const { messages } = await api.request(
    "GET",
    `/api/sessions/${encodeURIComponent(session)}/messages`,
    { profile, query: { order: "latest", limit: RUN_MESSAGES }, schema: runMessagesSchema },
  );
  // A worker tries a failed turn again in the same session, so only its last word counts.
  const last = messages.findLast(({ role }) => role === "assistant");
  const failure =
    last?.display_kind === "failed_turn" ? runFailure(last.display_metadata?.error_surface) : null;
  return { card, at: end.at, failure, reason };
}

/** The profile's open cards whose newest attempt failed. One that cannot be read is left out. */
export async function failedCards(api: Api, profile: string): Promise<FailedCard[]> {
  assertProfileName(profile);
  const known = read.get(api) ?? new Map<string, FailedCard | null>();
  read.set(api, known);
  const failed: FailedCard[] = [];
  for (const { id, assignee, status, last_failure_error: reason } of await sharedBoard(api)) {
    if (assignee !== profile || !reason || !STANDS.has(status)) continue;
    const key = `${profile}\n${id}\n${reason}`;
    let found = known.get(key);
    if (found === undefined) {
      try {
        found = await readFailure(api, profile, id, reason);
      } catch {
        continue;
      }
      known.set(key, found);
      if (known.size > KEPT) known.delete(known.keys().next().value as string);
    }
    if (found) failed.push(found);
  }
  return failed;
}
