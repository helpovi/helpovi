import { randomUUID } from "node:crypto";

import { openOwner } from "@novogent/auth/people";
import type { Database } from "@novogent/db";
import { user } from "@novogent/db/schema/auth";
import { notificationSetting } from "@novogent/db/schema/notifications";
import { serverBeat, serverOutage } from "@novogent/db/schema/server";
import { and, desc, eq, gt, lt } from "drizzle-orm";

import { readAppearance } from "../company/appearance";
import { personZone, serverZone } from "../company/clock";
import type { NoteFact } from "../schemas/notifications";
import type { AlarmService, ServerAlarm, ServerOutage } from "../schemas/server-alarm";
import type { Notifier } from "./notifier";
import { alarmServiceAt, leaveAlarm, relayOf, takeAlarmBack, type ReadyNote } from "./relay";

// A server that is off can tell nobody. So while it runs it leaves a ready, encrypted note at the
// relay for each iPhone of the owners who want it and renews it on every beat; the relay sends the
// last one when no beat came in time (ADR-018). Hermes offers nothing that outlives its machine.

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
const BEAT_MS = 5 * MINUTE;
/** The next try after a relay that did not answer, as while the network comes up. */
const RETRY_MS = MINUTE;
/** Silence before the phone is told: three beats missed and two minutes for the ways between. */
export const ALARM_AFTER_MS = 17 * MINUTE;
/** The same after a planned stop, so an update, a restart or a short stop tells nobody. */
export const PLANNED_AFTER_MS = 60 * MINUTE;
const ANSWER_MS = 10_000;
/** A stop waits no longer for the relay: the service manager ends a slow server by force. */
const PARK_MS = 4_000;
const KEPT_MS = 30 * DAY;
/** An older outage is no news on the Hub. */
const SHOWN_MS = 7 * DAY;
const ROW = "server";

export interface OffAlarmOptions {
  db: Database;
  notifier: Pick<Notifier, "readyNotes" | "signature">;
  /** Whether the server's computer may fall asleep, which looks the same as a server that is off. */
  sleeps: () => Promise<boolean>;
  log?: (line: string) => void;
  now?: () => number;
}

/** Why the alarm cannot be turned on now. */
export class OffAlarmError extends Error {
  override name = "OffAlarmError";
}

/** What the relays said of the notes left for one owner's phones. */
interface Answered {
  taken: boolean;
  /** One took a note or answered with a failure of its own: the server reaches the internet. */
  reached: boolean;
  /** One gave no answer or failed, so what it holds may still go out. */
  silent: boolean;
}

/** The alarm for a server that is off, and what the server knows of its own outages. */
export class OffAlarm {
  private readonly now: () => number;
  /** The phones a relay may hold a note for, by address. */
  private readonly left = new Set<string>();
  private readonly armed = new Set<string>();
  private readonly halt = new AbortController();
  private queue: Promise<void> = Promise.resolve();
  private timer: NodeJS.Timeout | null = null;
  private stopped = false;

  constructor(private readonly options: OffAlarmOptions) {
    this.now = options.now ?? Date.now;
  }

  start(): void {
    void this.beat();
  }

  /** One beat now, after any under way; the next follows by itself. */
  beat(): Promise<void> {
    this.queue = this.queue.then(async () => {
      if (this.stopped) return;
      if (this.timer) clearTimeout(this.timer);
      let next = RETRY_MS;
      try {
        if (await this.renew()) next = BEAT_MS;
      } catch {
        this.options.log?.("server alarm: could not renew the note for a silent server");
      }
      if (this.stopped) return;
      this.timer = setTimeout(() => void this.beat(), next);
      this.timer.unref();
    });
    return this.queue;
  }

  /** Before a planned stop: the notes get a later time. It takes a few seconds at most. */
  async park(): Promise<void> {
    if (this.stopped) return;
    this.stopped = true;
    if (this.timer) clearTimeout(this.timer);
    this.halt.abort();
    await this.queue;
    try {
      const owners = await this.owners();
      if (owners.length === 0 || (await this.options.sleeps())) return;
      const at = this.now();
      await this.leave(owners, at, PLANNED_AFTER_MS, AbortSignal.timeout(PARK_MS));
      await this.options.db
        .update(serverBeat)
        .set({ at: new Date(at) })
        .where(eq(serverBeat.id, ROW));
    } catch {
      this.options.log?.("server alarm: could not say that this stop is planned");
    }
  }

  async status(userId: string): Promise<ServerAlarm> {
    const [on, sleeps, notes] = await Promise.all([
      this.isOn(userId),
      this.options.sleeps(),
      this.notesFor(userId, this.now(), ALARM_AFTER_MS),
    ]);
    const origins = new Set(notes.map(({ relay }) => relay.origin));
    const said = await Promise.all(
      [...origins].map((origin) => alarmServiceAt(origin, AbortSignal.timeout(ANSWER_MS / 2))),
    );
    const best = (["ready", "missing", "unreachable"] as const).find((each) => said.includes(each));
    const service: AlarmService | null = best ?? null;
    return {
      on,
      phones: notes.length,
      service,
      sleeps,
      armed: on && !sleeps && this.armed.has(userId),
    };
  }

  /** Turns the owner's alarm on or off; refuses to turn on what could not work now. */
  async set(userId: string, on: boolean): Promise<ServerAlarm> {
    if (on) {
      const { service, sleeps } = await this.status(userId);
      if (service !== "ready" || sleeps) throw new OffAlarmError();
    }
    // What happened before the choice was none of the alarm's business.
    const set = on
      ? { serverOff: true, outagesSeenAt: new Date(this.now()) }
      : { serverOff: false };
    await this.options.db
      .insert(notificationSetting)
      .values({ userId, ...set })
      .onConflictDoUpdate({ target: notificationSetting.userId, set });
    await this.beat();
    return this.status(userId);
  }

  /** The latest outage the owner has not closed, while their alarm is on. */
  async outage(userId: string): Promise<ServerOutage | null> {
    const { db } = this.options;
    const [setting] = await db
      .select({ on: notificationSetting.serverOff, seenAt: notificationSetting.outagesSeenAt })
      .from(notificationSetting)
      .where(eq(notificationSetting.userId, userId));
    if (!setting?.on) return null;
    const after = Math.max(setting.seenAt?.getTime() ?? 0, this.now() - SHOWN_MS);
    const [row] = await db
      .select()
      .from(serverOutage)
      .where(gt(serverOutage.endedAt, new Date(after)))
      .orderBy(desc(serverOutage.endedAt))
      .limit(1);
    return row
      ? { id: row.id, kind: row.kind, from: row.startedAt.getTime(), to: row.endedAt.getTime() }
      : null;
  }

  /** The owner has read this outage, and with it every earlier one. */
  async close(userId: string, id: string): Promise<void> {
    const { db } = this.options;
    const [row] = await db
      .select({ endedAt: serverOutage.endedAt })
      .from(serverOutage)
      .where(eq(serverOutage.id, id));
    if (!row) return;
    await db
      .update(notificationSetting)
      .set({ outagesSeenAt: row.endedAt })
      .where(eq(notificationSetting.userId, userId));
  }

  /** Renews every note and notices an outage that just ended; false when a relay did not answer. */
  private async renew(): Promise<boolean> {
    const { db } = this.options;
    const signal = AbortSignal.any([this.halt.signal, AbortSignal.timeout(ANSWER_MS)]);
    const owners = await this.owners();
    if (owners.length === 0 || (await this.options.sleeps())) {
      this.armed.clear();
      await db.delete(serverBeat);
      return this.takeBack([...this.left], signal);
    }
    const at = this.now();
    const [last] = await db.select().from(serverBeat).where(eq(serverBeat.id, ROW));
    const lastAt = last?.at.getTime() ?? at;
    const wasOff = at - lastAt >= ALARM_AFTER_MS;
    if (wasOff) await this.record("off", lastAt, at);
    // Back from being off, a time cut off counts from here: the network often comes up later.
    const reachedAt = last?.reachedAt && wasOff ? new Date(at) : (last?.reachedAt ?? null);
    await this.write(at, reachedAt);

    const { taken, reached, silent, dropped } = await this.leave(
      owners,
      at,
      ALARM_AFTER_MS,
      signal,
    );
    if (taken || (reached && reachedAt)) {
      const since = reachedAt?.getTime() ?? at;
      if (at - since >= ALARM_AFTER_MS) await this.record("cut", since, at);
      await this.write(at, new Date(at));
    } else if (!silent) await this.write(at, null);
    return !silent && dropped;
  }

  /** Leaves a note for every phone of `owners`, and takes back those of phones no longer theirs. */
  private async leave(
    owners: readonly string[],
    at: number,
    afterMs: number,
    signal: AbortSignal,
  ): Promise<Answered & { dropped: boolean }> {
    const wanted = new Set<string>();
    const answers = await Promise.all(
      owners.map(async (userId): Promise<Answered> => {
        const notes = await this.notesFor(userId, at, afterMs);
        const statuses = await Promise.all(
          notes.map(async ({ note, relay }) => {
            wanted.add(note.endpoint);
            this.left.add(note.endpoint);
            const signature = await this.options.notifier.signature(note.endpoint);
            return leaveAlarm(relay.alarm, note, afterMs, signature, signal);
          }),
        );
        const taken = statuses.includes(204);
        if (taken) this.armed.add(userId);
        else this.armed.delete(userId);
        return {
          taken,
          reached: taken || statuses.some((status) => status >= 500),
          silent: statuses.some((status) => status === 0 || status >= 500),
        };
      }),
    );
    for (const userId of this.armed) if (!owners.includes(userId)) this.armed.delete(userId);
    const others = [...this.left].filter((endpoint) => !wanted.has(endpoint));
    return {
      taken: answers.some((each) => each.taken),
      reached: answers.some((each) => each.reached),
      silent: answers.some((each) => each.silent),
      dropped: await this.takeBack(others, signal),
    };
  }

  /** Whether every relay forgot its note; one that did not answer is asked again. */
  private async takeBack(endpoints: readonly string[], signal: AbortSignal): Promise<boolean> {
    const done = await Promise.all(
      endpoints.map(async (endpoint) => {
        const relay = relayOf(endpoint);
        const signature = await this.options.notifier.signature(endpoint);
        const status = relay ? await takeAlarmBack(relay.alarm, signature, signal) : 204;
        const gone = status !== 0 && status < 500;
        if (gone) this.left.delete(endpoint);
        return gone;
      }),
    );
    return !done.includes(false);
  }

  /** The note for each of the owner's phones that a relay reaches. */
  private async notesFor(
    userId: string,
    since: number,
    afterMs: number,
  ): Promise<{ note: ReadyNote; relay: { origin: string; alarm: string } }[]> {
    const { db, notifier } = this.options;
    const [zone, { name }] = await Promise.all([personZone(db, userId), readAppearance(db)]);
    const fact: NoteFact = {
      kind: "serverOff",
      botId: "",
      botName: "",
      forUser: userId,
      forOwner: true,
      name,
      since,
      zone: zone ?? serverZone(),
    };
    return (await notifier.readyNotes(fact, userId, afterMs)).flatMap((note) => {
      const relay = relayOf(note.endpoint);
      return relay ? [{ note, relay }] : [];
    });
  }

  private async owners(): Promise<string[]> {
    const rows = await this.options.db
      .select({ id: user.id })
      .from(user)
      .innerJoin(notificationSetting, eq(notificationSetting.userId, user.id))
      .where(and(openOwner, eq(notificationSetting.serverOff, true)));
    return rows.map((row) => row.id);
  }

  private async isOn(userId: string): Promise<boolean> {
    const [row] = await this.options.db
      .select({ on: notificationSetting.serverOff })
      .from(notificationSetting)
      .where(eq(notificationSetting.userId, userId));
    return row?.on ?? false;
  }

  private async write(at: number, reachedAt: Date | null): Promise<void> {
    const set = { at: new Date(at), reachedAt };
    await this.options.db
      .insert(serverBeat)
      .values({ id: ROW, ...set })
      .onConflictDoUpdate({ target: serverBeat.id, set });
  }

  private async record(kind: "off" | "cut", from: number, to: number): Promise<void> {
    const { db } = this.options;
    await db.delete(serverOutage).where(lt(serverOutage.endedAt, new Date(to - KEPT_MS)));
    await db
      .insert(serverOutage)
      .values({ id: randomUUID(), kind, startedAt: new Date(from), endedAt: new Date(to) });
  }
}

const alarms = new WeakMap<Database, OffAlarm>();

/** Starts the alarm of the installation that owns `options.db`. */
export function startOffAlarm(options: OffAlarmOptions): OffAlarm {
  const alarm = new OffAlarm(options);
  alarms.set(options.db, alarm);
  alarm.start();
  return alarm;
}

/** The running alarm for this database, for the API procedures. */
export function offAlarmFor(db: Database): OffAlarm {
  const alarm = alarms.get(db);
  if (!alarm) throw new Error("The server alarm is not started for this database");
  return alarm;
}
