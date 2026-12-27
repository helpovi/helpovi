import type { Phone } from "./address.ts";
import type { AppleAnswer, AppleNote } from "./apple.ts";
import { carrying, isGone } from "./note.ts";

const MINUTE = 60_000;
/** How often `ring` is called. */
export const RING_EVERY_MS = MINUTE;
/** A longer pause between two looks means the relay's own machine stood still. */
const PAUSED_MS = 3 * MINUTE;
/** After an outage of the relay itself, how long every server has to renew its note first. */
const GRACE_MS = 15 * MINUTE;
/** Minutes a due note is tried again while Apple does not take it. */
const TRIES = 60;
const AT_ONCE = 50;
const MOST = 20_000;
/** Apple keeps trying a phone that is off for this long. */
const KEPT_SECONDS = 24 * 60 * 60;

interface Alarm {
  phone: Phone;
  note: Buffer;
  due: number;
  tries: number;
}

export interface AlarmsOptions {
  send: (note: AppleNote) => Promise<AppleAnswer>;
  /** Whether servers reach the relay at its public address right now. */
  reachable: () => Promise<boolean>;
  now?: () => number;
  /** Hears of Apple's refusals; it never gets an address or a note. */
  log?: (line: string) => void;
  most?: number;
}

/**
 * The notes that servers leave for the case that they fall silent: each goes out once when its time
 * passes without a new one. They live in memory alone, so a restart loses them until every server
 * leaves its next. While the relay itself cannot be reached nothing goes out, since then the
 * silence says nothing about the servers.
 */
export class Alarms {
  private readonly left = new Map<string, Alarm>();
  private readonly now: () => number;
  private reached = false;
  private lookedAt: number | null = null;
  private ringing = false;

  constructor(private readonly options: AlarmsOptions) {
    this.now = options.now ?? Date.now;
  }

  /** Whether a note left now would go out: the last look reached the relay from outside. */
  get ready(): boolean {
    return this.reached;
  }

  /** Keeps `note` for the phone in place of its earlier one; false when it cannot be kept. */
  leave(address: string, phone: Phone, note: Buffer, afterMs: number): boolean {
    if (!this.reached) return false;
    if (!this.left.has(address) && this.left.size >= (this.options.most ?? MOST)) return false;
    this.left.set(address, { phone, note, due: this.now() + afterMs, tries: 0 });
    return true;
  }

  takeBack(address: string): void {
    this.left.delete(address);
  }

  /** Sends every note whose time has passed. */
  async ring(): Promise<void> {
    if (this.ringing) return;
    this.ringing = true;
    try {
      const paused = this.lookedAt !== null && this.now() - this.lookedAt > PAUSED_MS;
      const before = this.reached;
      this.reached = await this.options.reachable().catch(() => false);
      if (!this.reached) return;
      if (!before || paused) {
        const earliest = this.now() + GRACE_MS;
        for (const alarm of this.left.values()) alarm.due = Math.max(alarm.due, earliest);
      }
      const due = [...this.left].filter(([, alarm]) => alarm.due <= this.now());
      for (let next = 0; next < due.length; next += AT_ONCE)
        await Promise.all(
          due.slice(next, next + AT_ONCE).map(([address, alarm]) => this.send(address, alarm)),
        );
    } finally {
      this.lookedAt = this.now();
      this.ringing = false;
    }
  }

  private async send(address: string, alarm: Alarm): Promise<void> {
    // The server may have come back while the others went out.
    if (this.left.get(address) !== alarm) return;
    const expires = Math.floor(this.now() / 1000) + KEPT_SECONDS;
    const answer = await this.options
      .send(carrying(alarm.phone, alarm.note, { expires, urgent: true }))
      .catch((): AppleAnswer => ({ status: 0 }));
    alarm.tries += 1;
    const over = answer.status === 200 || isGone(answer.reason) || alarm.tries >= TRIES;
    if (over && this.left.get(address) === alarm) this.left.delete(address);
    if (answer.status !== 200)
      this.options.log?.(`apple answered ${answer.status} ${answer.reason ?? ""}`.trim());
  }
}
