import { setTimeout as sleep } from "node:timers/promises";

import type { Database } from "@helpovi/db";

import type { Context } from "../context";
import type { MemoryCause, MemoryStanding } from "../schemas/missing-parts";
import { wakeHoncho } from "./host";
import { memoryCause } from "./runtime";

// Whether the company's memory answers, and why not: the one answer that the chats, Settings and the
// setup's readiness show. A Bot whose recall found nothing cannot tell an empty memory from a silent
// one, so the server says it to the person.

/** While memory is silent it is asked this often whether it answers again. */
const LOOK_AGAIN_MS = 30_000;
/** A page waits this long to learn whether a memory that was silent answers again. */
const PAGE_WAITS_MS = 3_000;
/** The provider brings an unsaved turn again for nine minutes and then gives it up. */
const GIVEN_UP_MS = 12 * 60_000;
/** A chat says for a day that something was not saved. */
const LOST_SHOWS_MS = 24 * 60 * 60_000;

export class MemorySilence {
  private since: number | null = null;
  private cause: MemoryCause | null = null;
  /** The question memory is being asked; whoever wants to know meanwhile shares it. */
  private asking: Promise<MemoryCause | null> | null = null;
  /** The failed recall memory is being asked about, so that one slow answer is not an outage. */
  private doubt: number | null = null;
  /** The last recall that failed, by Bot. */
  private readonly failed = new Map<string, number>();
  /** Turns memory did not take yet, by the Bot and the event's id. */
  private readonly unsaved = new Map<string, { botId: string; at: number }>();
  private readonly lost = new Map<string, { at: number; unsure: boolean }>();
  private readonly listeners = new Map<string, Set<(standing: MemoryStanding) => void>>();
  private timer: ReturnType<typeof setInterval> | null = null;

  /** `probe`: why memory does not answer now; null when it does, and when it is turned off. */
  constructor(
    private readonly probe: () => Promise<MemoryCause | null>,
    private readonly now: () => number = Date.now,
  ) {}

  private ask(): Promise<MemoryCause | null> {
    this.asking ??= this.probe()
      .catch((): MemoryCause => "failing")
      .finally(() => {
        this.asking = null;
      });
    return this.asking;
  }

  /** A recall for the Bot, answered or not. */
  recalled(botId: string, answered: boolean): void {
    if (answered) {
      this.doubt = null;
      if (this.since === null) return;
      this.since = null;
      this.cause = null;
      this.changed();
      return;
    }
    const at = this.now();
    this.failed.set(botId, at);
    if (this.since === null && this.doubt === null) {
      this.doubt = at;
      void this.settleDoubt(at);
    }
  }

  /** A recall has seconds before its turn; memory is silent only when a patient question fails too. */
  private async settleDoubt(at: number): Promise<void> {
    const cause = await this.ask();
    if (this.doubt !== at) return;
    this.doubt = null;
    if (!cause) return;
    this.since = at;
    this.cause = cause;
    this.changed();
  }

  /**
   * Something said to the Bot, brought to memory by its event: taken, not taken and to be brought
   * `again`, or sent without an answer, so nobody brings it again and nobody knows it was kept.
   */
  brought(botId: string, event: string, how: "taken" | "again" | "unsure"): void {
    const key = JSON.stringify([botId, event]);
    if (how === "again") {
      if (!this.unsaved.has(key)) this.unsaved.set(key, { botId, at: this.now() });
    } else this.unsaved.delete(key);
    // What was surely lost is said first.
    if (how === "unsure" && (this.shownLoss(botId)?.unsure ?? true)) {
      this.lost.set(botId, { at: this.now(), unsure: true });
      this.changed();
    } else this.keepTime();
  }

  /**
   * Whether a recall for the Bot since `since` failed in a silence that still lasts; null when
   * memory is silent and no recall of that turn says so, or while it is not known yet.
   */
  missed(botId: string, since: number): boolean | null {
    if (this.since === null) return this.doubt === null ? false : null;
    return (this.failed.get(botId) ?? 0) >= since ? true : null;
  }

  standing(botId: string): MemoryStanding {
    const lost = this.shownLoss(botId);
    return {
      since: this.since,
      ...(this.cause ? { cause: this.cause } : {}),
      lost: lost?.at ?? null,
      ...(lost?.unsure ? { unsure: true } : {}),
    };
  }

  private shownLoss(botId: string) {
    const lost = this.lost.get(botId);
    return lost && this.now() - lost.at < LOST_SHOWS_MS ? lost : null;
  }

  /**
   * Since when memory is silent, and why, for a page. One that is silent is asked again first, and
   * so is one whose calls have failed since `failing` while no recall has said so yet.
   */
  async current(
    failing: number | null,
  ): Promise<{ since: number; cause: MemoryCause | null } | null> {
    if (this.since !== null)
      await Promise.race([this.look(), sleep(PAGE_WAITS_MS, undefined, { ref: false })]);
    else if (failing !== null) await this.settleDoubt((this.doubt ??= failing));
    return this.since === null ? null : { since: this.since, cause: this.cause };
  }

  subscribe(botId: string, listener: (standing: MemoryStanding) => void): () => void {
    const set = this.listeners.get(botId) ?? new Set();
    this.listeners.set(botId, set.add(listener));
    return () => {
      set.delete(listener);
      if (set.size === 0 && this.listeners.get(botId) === set) this.listeners.delete(botId);
    };
  }

  /** Asks a silent memory again, and gives up the turns the provider no longer brings. */
  async look(): Promise<void> {
    let moved = false;
    if (this.since !== null) {
      const cause = await this.ask();
      // A recall may have been answered meanwhile.
      if (this.since !== null && cause !== this.cause) {
        if (!cause) this.since = null;
        this.cause = cause;
        moved = true;
      }
    }
    for (const [key, { botId, at }] of this.unsaved)
      if (this.now() - at >= GIVEN_UP_MS) {
        this.unsaved.delete(key);
        this.lost.set(botId, { at: this.now(), unsure: false });
        moved = true;
      }
    if (moved) this.changed();
    else this.keepTime();
  }

  private changed(): void {
    this.keepTime();
    for (const [botId, set] of this.listeners) {
      const standing = this.standing(botId);
      for (const listener of set) listener(standing);
    }
  }

  private keepTime(): void {
    const waits = this.since !== null || this.unsaved.size > 0;
    if (waits && !this.timer) {
      this.timer = setInterval(() => void this.look(), LOOK_AGAIN_MS);
      this.timer.unref();
    } else if (!waits && this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
}

interface Kept {
  silence: MemorySilence;
  home: string | undefined;
}
const silences = new WeakMap<Database, Kept>();

/** One silence per workspace; `installation` lets it look at the Honcho Helpovi runs itself. */
export function memorySilence({
  db,
  installation,
}: Pick<Context, "db" | "installation">): MemorySilence {
  const known = silences.get(db);
  if (known) {
    known.home ??= installation;
    return known.silence;
  }
  const kept: Kept = {
    home: installation,
    silence: new MemorySilence(async () => {
      const cause = await memoryCause(db, kept.home);
      if (cause === "stopped" && kept.home)
        void wakeHoncho(db, kept.home, () => kept.silence.look());
      return cause;
    }),
  };
  silences.set(db, kept);
  return kept.silence;
}
