import { severalPeople } from "@helpovi/auth/bot-access";
import type { Database } from "@helpovi/db";
import { openAccount } from "@helpovi/auth/people";
import { user } from "@helpovi/db/schema/auth";
import { memoryService, memorySpace } from "@helpovi/db/schema/memory";
import { company, fromMessagingApp, type HermesHub } from "@helpovi/hermes";
import { detectDocker, honchoAddress, honchoRunning } from "@helpovi/installer/honcho";
import {
  Honcho,
  HonchoError,
  HonchoPulse,
  HonchoUnreachable,
  MemoryService,
  peerOf,
  sessionOf,
  type ActiveSession,
  type MemoryRef,
  type PlaceSource,
  type SessionSource,
  type TeamPlace,
} from "@helpovi/memory";
import { eq } from "drizzle-orm";

import { companyDirectory, directoryParts, type CompanySource } from "../company/installations";
import { runMemoryAction } from "../company/ability-dispatch";
import { locateProfile } from "../company/profile-dispatch";
import {
  reportingLines,
  standingLines,
  teamLeads,
  teamsOf,
  teamsUnder,
} from "../company/organization";
import type { Context } from "../context";
import type { MemoryCause } from "../schemas/missing-parts";
import { endedFrom } from "./ends";
import { modelTrouble } from "./model";
import { refuseBotWrite } from "./writes";

// The installation's memory while the server runs (ADR-026): the connection row, the service built
// from it, and what the provider reads from the Hermes root. Every caller asks `memoryOf`, so a
// change to the row reaches the next call.

export const MEMORY_ROW = "memory";
export const COMPANY_SPACE = "company";
export const PRIVATE_SPACE = "private";

export type MemoryRow = typeof memoryService.$inferSelect;
export type MemorySpaceRow = typeof memorySpace.$inferSelect;

export async function readMemoryRow(db: Pick<Database, "select">): Promise<MemoryRow | null> {
  const [row] = await db
    .select()
    .from(memoryService)
    .where(eq(memoryService.id, MEMORY_ROW))
    .limit(1);
  return row ?? null;
}

export async function readMemorySpaces(db: Pick<Database, "select">): Promise<MemorySpaceRow[]> {
  return db.select().from(memorySpace).where(eq(memorySpace.serviceId, MEMORY_ROW));
}

/** The company and private spaces, when both are configured. */
export function ownSpaces(rows: MemorySpaceRow[]): {
  company: MemorySpaceRow;
  private: MemorySpaceRow;
} | null {
  const company = rows.find((row) => row.kind === "company");
  const priv = rows.find((row) => row.kind === "private");
  return company && priv ? { company, private: priv } : null;
}

/** Prevent an explicit Bot or team key from opening a memory outside this company. */
export async function verifyMemoryTarget(source: CompanySource, ref: MemoryRef): Promise<void> {
  const id =
    ref.kind === "bot"
      ? ref.profile
      : ref.kind === "team" && ref.lead.startsWith("bot:")
        ? ref.lead.slice(4)
        : null;
  if (id) await locateProfile(source, id);
}

/** Hermes session IDs can repeat across Bots. Review and sync must qualify them identically. */
export const botSession = (botId: string, sessionId: string) => `${botId}:${sessionId}`;

/** Sessions with turns since `after` across every Bot but the memory Bot, from Hermes's own lists. */
function sessionsFrom(source: CompanySource, memoryBot: string | null): SessionSource {
  return async (after) => {
    const bots = (await directoryParts(source))
      .filter((part) => part.current)
      .flatMap((part) => part.bots);
    const since = after.getTime() / 1000;
    const found: ActiveSession[] = [];
    for (const bot of bots) {
      if (bot.id === memoryBot) continue;
      const result = await runMemoryAction(source, bot.id, { op: "sessions" }).catch(() => null);
      if (result?.op !== "sessions") continue;
      for (const row of result.sessions) {
        if (!row.last_active || row.last_active < since) break;
        found.push({
          session: sessionOf(botSession(bot.id, row.id)),
          profile: bot.id,
          title: row.title ?? null,
          lastActive: new Date(row.last_active * 1000),
          messages: row.message_count ?? 0,
          guest: fromMessagingApp(row.source),
        });
      }
    }
    return found.sort((a, b) => b.lastActive.getTime() - a.lastActive.getTime()).slice(0, 200);
  };
}

/**
 * Each Bot's place in the organization chart as it stands now (ADR-024's teams): read on every
 * call, so a changed line moves what a Bot reads at its next turn. A line to someone who left reads
 * as no line, as on the chart.
 */
function placesFrom(source: CompanySource): PlaceSource {
  const { db } = source;
  return async (botId) => {
    const [lines, people, bots] = await Promise.all([
      reportingLines(db),
      db.select({ id: user.id, name: user.name }).from(user).where(openAccount),
      companyDirectory(source).then(({ bots }) => bots),
    ]);
    const names = new Map(people.map((person) => [`person:${person.id}`, person.name]));
    const botNames = new Map(bots.map((bot) => [`bot:${bot.id}`, bot.name]));
    const key = `bot:${botId}`;
    if (!botNames.has(key)) return { teams: [], below: [] };
    const standing = standingLines(lines, new Set(names.keys()), new Set(botNames.keys()));
    const leads = teamLeads(standing);
    const named = (lead: string): TeamPlace => ({
      lead,
      name: botNames.has(lead) ? `@${botNames.get(lead)}` : (names.get(lead) ?? "someone"),
    });
    return {
      teams: teamsOf(standing, key, leads).map(named),
      below: teamsUnder(standing, key, leads).map(named),
    };
  };
}

const services = new WeakMap<
  Pick<Database, "select">,
  { signature: string; service: MemoryService }
>();

const pulses = new WeakMap<Pick<Database, "select">, { url: string; pulse: HonchoPulse }>();

/** What every call to the Honcho at `url` said of it, whichever service made the call. */
function pulseOf(db: Pick<Database, "select">, url: string): HonchoPulse {
  const known = pulses.get(db);
  if (known?.url === url) return known.pulse;
  const pulse = new HonchoPulse();
  pulses.set(db, { url, pulse });
  return pulse;
}

/** The calls to memory's Honcho have failed in a row since then; null while they are answered. */
export const pulseSilentSince = (db: Pick<Database, "select">, row: MemoryRow): number | null =>
  pulseOf(db, row.url).silentSince;

/** A search embeds its words first, which a cold or busy model may take several seconds for. */
export const SEARCH_LOOK_MS = 10_000;

/** One small search as a recall makes it: a Honcho whose search model fails still lists its peers. */
export async function trySearch(honcho: Honcho): Promise<void> {
  const peer = peerOf({ kind: "company" });
  await honcho.queryConclusions({
    query: "Helpovi memory",
    topK: 1,
    observer: peer,
    observed: peer,
  });
}

/**
 * Why memory does not answer a search now, or null when it does. Memory that is off is not silent.
 * `home` is the installation folder, whose own Honcho can be looked at in Docker.
 */
export async function memoryCause(
  db: Database,
  home: string | undefined,
): Promise<MemoryCause | null> {
  const [row, spaces] = await Promise.all([readMemoryRow(db), readMemorySpaces(db)]);
  const own = ownSpaces(spaces);
  if (!row?.enabled || !own) return null;
  const asked = Date.now();
  try {
    await trySearch(
      new Honcho({ url: row.url, key: own.company.key }, own.company.workspace, {
        timeoutMs: SEARCH_LOOK_MS,
        pulse: pulseOf(db, row.url),
      }),
    );
    return null;
  } catch (error) {
    return causeOf(error, { db, asked, home: isLocal(home, row) ? home : undefined });
  }
}

/** Whether memory's Honcho is the one Helpovi runs in `home`. */
export const isLocal = (home: string | undefined, row: MemoryRow): boolean =>
  home !== undefined && honchoAddress(home) === row.url;

async function causeOf(
  error: unknown,
  { db, asked, home }: { db: Database; asked: number; home: string | undefined },
): Promise<MemoryCause> {
  const status = error instanceof HonchoError ? error.status : null;
  if (status === 401 || status === 403) return "keyRefused";
  if (status === 402) return "credit";
  // Honcho answers 500 for any failure of its models, or tries them for longer than this waits.
  const model = await modelTrouble(db, "embedding");
  if (model && model.at >= asked) return model.cause;
  if (status === 429) return "slow";
  if (!(error instanceof HonchoUnreachable)) return "failing";
  if (home) {
    const docker = await detectDocker();
    if (docker === "stopped" || docker === "missing") return "dockerStopped";
    if (docker === "ready" && (await honchoRunning(home)) === false) return "stopped";
  }
  const late = error.cause instanceof Error && error.cause.name === "TimeoutError";
  return late || home ? "slow" : "unreachable";
}

/**
 * The service for a Bot that runs a person's own actions once several people have accounts. Those
 * writes name no session, so they would pass what the memory tools refuse from the same turn.
 */
class BotMemory extends MemoryService {
  override async save(...[ref, fact, session]: Parameters<MemoryService["save"]>) {
    if (!session) refuseBotWrite(ref);
    return super.save(ref, fact, session);
  }

  override async update(...[profile, session, id, fact]: Parameters<MemoryService["update"]>) {
    await this.refuseFact(profile, id);
    return super.update(profile, session, id, fact);
  }

  override async forget(...[profile, session, id]: Parameters<MemoryService["forget"]>) {
    await this.refuseFact(profile, id);
    return super.forget(profile, session, id);
  }

  override async redate(...[id]: Parameters<MemoryService["redate"]>) {
    await this.refuseFact(null, id);
    return super.redate(id);
  }

  private async refuseFact(profile: string | null, id: string): Promise<void> {
    const found = profile === null ? await this.factMemory(id) : null;
    if (found) refuseBotWrite(found.ref);
  }
}

/**
 * The memory service while memory is on, else null. One service per connection, so the sessions it
 * already made in Honcho are remembered across calls.
 */
export async function memoryOf(
  context: CompanySource & Pick<Context, "bot">,
): Promise<MemoryService | null> {
  const [row, spaces, several] = await Promise.all([
    readMemoryRow(context.db),
    readMemorySpaces(context.db),
    severalPeople(context.db),
  ]);
  if (!row?.enabled) return null;
  const own = ownSpaces(spaces);
  if (!own) return null;
  const linked = spaces.filter((space) => space.kind === "linked");
  const Service = context.bot && several ? BotMemory : MemoryService;
  const signature = JSON.stringify([
    row.url,
    row.memoryBot,
    row.recallTokens,
    row.teamLearning,
    several,
    spaces.map((space) => [space.id, space.kind, space.workspace, space.key, space.label]),
  ]);
  const known = services.get(context.db);
  if (Service === MemoryService && known?.signature === signature) return known.service;
  const pulse = pulseOf(context.db, row.url);
  const honcho = (space: MemorySpaceRow, heard?: HonchoPulse) =>
    new Honcho({ url: row.url, key: space.key }, space.workspace, heard ? { pulse: heard } : {});
  const service = new Service(
    {
      company: honcho(own.company, pulse),
      private: honcho(own.private, pulse),
      // Another computer may take its key back, which says nothing of this one's memory.
      linked: linked.map((space) => ({
        id: space.id,
        label: space.label ?? space.workspace,
        honcho: honcho(space),
      })),
    },
    {
      memoryBot: row.memoryBot,
      recallTokens: row.recallTokens,
      teamLearning: row.teamLearning,
      several,
    },
    sessionsFrom(context, row.memoryBot),
    placesFrom(context),
    endedFrom(context.db),
  );
  if (Service === MemoryService) services.set(context.db, { signature, service });
  return service;
}

/** Tells the provider in every Bot which Bot is the memory Bot (`helpovi/memory.json`). */
export async function writeMemoryFile(hub: HermesHub, memoryBot: string | null): Promise<void> {
  await company.writeCompanyFile(
    hub,
    "memory.json",
    `${JSON.stringify({ memory_bot: memoryBot })}\n`,
  );
}
