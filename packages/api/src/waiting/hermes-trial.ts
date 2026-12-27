import { randomUUID } from "node:crypto";

import type { Database } from "@novogent/db";
import { hermesTrial } from "@novogent/db/schema/hermes-trials";
import { desc, eq } from "drizzle-orm";

import { CompanyDesk } from "../company/desk";
import type { CheckOutcome, CheckPart, HealthResult } from "../company/health-actions";
import type { HermesCheck } from "../schemas/hermes-check";
import { accountCause, type AccountCause } from "./causes";

// After Hermes changed its version, one short message and one routine that sends nothing are tried on
// the main Bot. Both, because a Hermes may answer in chats and refuse scheduled work. What
// something other than Hermes stops (a pause, a limit, an AI account) is tried again later and is no
// failure. The company's own loop calls `look`; nothing here has a timer.

const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;
const LOOK_EVERY_MS = MINUTE_MS;
const FOLLOW_EVERY_MS = 10_000;
/** What failed once is tried again after this long, before anybody hears of it. */
const AGAIN_MS = 5 * MINUTE_MS;
const LAST_ATTEMPT = 2;
/** A message or a routine without a result after this long did not work. */
const ENDS_MS = 15 * MINUTE_MS;

const PARTS: readonly CheckPart[] = ["chat", "routine"];

type TrialRow = typeof hermesTrial.$inferSelect;
type Changes = Partial<TrialRow>;
type Started = Extract<HealthResult, { op: "startCheck" }>["value"];

/** What the trial found of one Hermes; a part without an entry works. */
export interface HermesFailure {
  installationId: string;
  botId: string;
  version: string;
  failed: Partial<Record<CheckPart, string>>;
}

/** What the desk reads and does. The calls to Hermes throw while it is out of reach. */
export interface TrialSources {
  db: Database;
  mainBot(): Promise<string | null>;
  installation(botId: string): Promise<string>;
  /** Whether the server follows an update of Hermes now. */
  updating(): boolean;
  version(botId: string): Promise<{ version: string; running: boolean }>;
  start(botId: string, part: CheckPart): Promise<Started>;
  read(botId: string, part: CheckPart, id: string): Promise<CheckOutcome>;
  end(botId: string): Promise<void>;
  /** Whether nothing holds unattended work of the Bot: a pause, a budget or the owners' limit. */
  mayStart(botId: string): Promise<boolean>;
  accountOut(botId: string): Promise<boolean>;
  /** Counts the message as a start without a person; false when it has to wait. */
  admit(botId: string, trial: string): Promise<boolean>;
  /** Makes the failure a repair of the Bot's AI account; false when no account can be named. */
  accountRefused(
    botId: string,
    failure: CheckOutcome["failure"],
    cause: AccountCause,
  ): Promise<boolean>;
  failed(found: HermesFailure): Promise<void>;
  works(installationId: string): Promise<void>;
  log(line: string): void;
  now?: () => number;
}

export class HermesTrialDesk extends CompanyDesk {
  private next = 0;
  private looking = false;

  constructor(private readonly sources: TrialSources) {
    super(sources.now);
  }

  private get db() {
    return this.sources.db;
  }

  /** Starts a trial once the version changed, and follows the one that runs. One look at a time. */
  async look(): Promise<void> {
    if (this.looking || this.now() < this.next) return;
    this.looking = true;
    this.next = this.now() + LOOK_EVERY_MS;
    try {
      await this.step();
    } finally {
      this.looking = false;
    }
  }

  /**
   * Tries this Hermes once more with the next look, because a person asked. False when the main Bot
   * runs on another one, so no trial can say anything about this.
   */
  async again(installationId: string): Promise<boolean> {
    const botId = await this.sources.mainBot();
    const row = await this.newest(installationId);
    if (!row || !botId || (await this.sources.installation(botId)) !== installationId) return false;
    if (row.state === "waiting") await this.change(row, { notBefore: null });
    else if (row.state !== "running") await this.book(row, { attempt: LAST_ATTEMPT });
    this.next = 0;
    return true;
  }

  /** How the newest trial of the main Bot's Hermes stands; null when none was needed yet. */
  async state(): Promise<HermesCheck | null> {
    const botId = await this.sources.mainBot();
    const row = botId ? await this.newest(await this.sources.installation(botId)) : undefined;
    if (!row || row.state === "known") return null;
    const part = (outcome: TrialRow["chat"], reason: string | null) =>
      outcome && { works: outcome === "works", reason: reason || null };
    const done = row.state === "done";
    return {
      state: row.state,
      version: row.version,
      at: (row.endedAt ?? row.at).getTime(),
      chat: done ? part(row.chat, row.chatReason) : null,
      routine: done ? part(row.routine, row.routineReason) : null,
    };
  }

  private async newest(installationId: string): Promise<TrialRow | undefined> {
    const [row] = await this.db
      .select()
      .from(hermesTrial)
      .where(eq(hermesTrial.installationId, installationId))
      .orderBy(desc(hermesTrial.at))
      .limit(1);
    return row;
  }

  private async change(row: TrialRow, changes: Changes): Promise<TrialRow> {
    await this.db.update(hermesTrial).set(changes).where(eq(hermesTrial.id, row.id));
    this.changed();
    return { ...row, ...changes };
  }

  private async book(
    of: Pick<TrialRow, "installationId" | "version" | "botId">,
    changes: Changes = {},
  ): Promise<void> {
    const { installationId, version, botId } = of;
    const known = await this.newest(installationId);
    // The newest row is the one that counts, so no two may have one moment.
    const at = new Date(Math.max(this.now(), (known?.at.getTime() ?? 0) + 1));
    await this.db.insert(hermesTrial).values({
      id: randomUUID(),
      installationId,
      version,
      botId,
      state: "waiting",
      at,
      ...changes,
    });
    this.changed();
  }

  private async step(): Promise<void> {
    const { sources } = this;
    const botId = await sources.mainBot();
    if (!botId || sources.updating()) return;
    const installationId = await sources.installation(botId);
    // Out of reach, or its gateway is down: neither says anything about the version.
    const found = await sources.version(botId).catch(() => null);
    if (!found?.running) return;
    const { version } = found;
    const known = await this.newest(installationId);
    if (!known) return this.book({ installationId, version, botId }, { state: "known" });
    if (known.version !== version) {
      if (known.state === "running") await sources.end(known.botId).catch(() => undefined);
      await this.book({ installationId, version, botId });
    }
    const row = await this.newest(installationId);
    if (row?.state === "running") return this.follow(row);
    if (row?.state !== "waiting" || (row.notBefore?.getTime() ?? 0) > this.now()) return;
    if (!(await sources.mayStart(botId)) || (await sources.accountOut(botId))) return;
    if (row.chat === null && !(await sources.admit(botId, row.id))) return;
    const startedAt = new Date(this.now());
    await this.follow(await this.change(row, { state: "running", botId, startedAt }));
  }

  private async follow(started: TrialRow): Promise<void> {
    this.next = this.now() + FOLLOW_EVERY_MS;
    let row = started;
    for (const part of PARTS) {
      if (row[part] !== null) continue;
      const id = part === "chat" ? row.session : row.jobId;
      let outcome: CheckOutcome;
      if (id) {
        outcome = await this.read(row, part, id);
      } else {
        // Also after a server that stopped between booking the trial and starting it.
        const begun = await this.sources.start(row.botId, part);
        if (begun.state === "outdated") {
          const notBefore = new Date(this.now() + AGAIN_MS);
          await this.change(row, { state: "waiting", notBefore });
          return;
        }
        if (begun.state === "started") {
          row = await this.change(
            row,
            part === "chat" ? { session: begun.id } : { jobId: begun.id },
          );
          continue;
        }
        outcome = { state: "failed", reason: begun.reason, failure: null };
      }
      if (outcome.state === "running") continue;
      if (outcome.state === "failed") {
        const until = await this.stoppedElsewhere(row.botId, outcome);
        if (until) return this.later(row, until);
      }
      const verdict = outcome.state;
      const why = outcome.reason;
      row = await this.change(
        row,
        part === "chat"
          ? { chat: verdict, chatReason: why }
          : { routine: verdict, routineReason: why },
      );
    }
    if (row.chat && row.routine) await this.finish(row);
  }

  private async read(row: TrialRow, part: CheckPart, id: string): Promise<CheckOutcome> {
    const running: CheckOutcome = { state: "running", reason: "", failure: null };
    const outcome = await this.sources.read(row.botId, part, id).catch(() => running);
    const over = this.now() - (row.startedAt ?? row.at).getTime() > ENDS_MS;
    return outcome.state === "running" && over ? { ...outcome, state: "failed" } : outcome;
  }

  /** When to try again what something other than the updated Hermes stopped; null when nothing did. */
  private async stoppedElsewhere(botId: string, outcome: CheckOutcome): Promise<Date | null> {
    if (!(await this.sources.mayStart(botId))) return new Date(this.now());
    const cause = accountCause(outcome.failure, outcome.reason);
    const inAnHour = this.now() + HOUR_MS;
    // An end that has passed already would start a turn with every look.
    if (cause === "limit")
      return new Date(Math.max(this.now() + AGAIN_MS, outcome.failure?.resetsAt ?? inAnHour));
    const known = cause && (await this.sources.accountRefused(botId, outcome.failure, cause));
    return known ? new Date(inAnHour) : null;
  }

  /** Ends this try without a verdict and books the same one for later, with what already works. */
  private async later(row: TrialRow, notBefore: Date): Promise<void> {
    // Booked first, so a server that stops in between has the next one.
    await this.book(row, { ...worked(row), attempt: row.attempt, notBefore });
    await this.close(row);
  }

  private async close(row: TrialRow): Promise<void> {
    await this.sources.end(row.botId).catch((error: unknown) => {
      this.sources.log(`company: the trial's routine was not deleted (${String(error)})`);
    });
    await this.change(row, { state: "done", endedAt: new Date(this.now()) });
  }

  private async finish(row: TrialRow): Promise<void> {
    const { installationId, botId, version } = row;
    const failed = {
      ...(row.chat === "failed" ? { chat: row.chatReason ?? "" } : {}),
      ...(row.routine === "failed" ? { routine: row.routineReason ?? "" } : {}),
    };
    if (Object.keys(failed).length > 0 && row.attempt < LAST_ATTEMPT) {
      const notBefore = new Date(this.now() + AGAIN_MS);
      return this.later({ ...row, attempt: LAST_ATTEMPT }, notBefore);
    }
    // First the owners' record: a server that stops here finds the trial running and does it again.
    if (Object.keys(failed).length > 0)
      await this.sources.failed({ installationId, botId, version, failed });
    else await this.sources.works(installationId);
    await this.close(row);
  }
}

/** The parts that work already, which the next try leaves out. */
const worked = ({ chat, routine }: TrialRow): Changes => ({
  ...(chat === "works" ? { chat } : {}),
  ...(routine === "works" ? { routine } : {}),
});

/** The conversations and routines of every trial, by which the cost list names them. */
export async function trialWork(
  db: Pick<Database, "select">,
): Promise<{ sessions: Set<string>; jobs: Set<string> }> {
  const rows = await db
    .select({ session: hermesTrial.session, jobId: hermesTrial.jobId })
    .from(hermesTrial);
  const ids = (all: (string | null)[]) => new Set(all.filter((id) => id !== null));
  return {
    sessions: ids(rows.map(({ session }) => session)),
    jobs: ids(rows.map(({ jobId }) => jobId)),
  };
}
