import { followAccess, readGrants } from "@novogent/auth/bot-access";
import type { Database } from "@novogent/db";
import { botReach, openBrowser } from "@novogent/db/schema/access";
import { user } from "@novogent/db/schema/auth";
import { and, eq, inArray, isNull, or } from "drizzle-orm";

import type { OpenBrowser } from "../schemas/repairs";
import { runComputerAction } from "./ability-dispatch";
import { CompanyDesk } from "./desk";
import type { CompanySource } from "./installations";

// A container holds a Bot's commands, but Hermes runs the Python of `browser_exec` on the server
// whatever the place is. Nothing is refused over it (ADR-029): the owners are told once people who
// are no owners may write to such a Bot or give it work.

const LOOK_EVERY_MS = 10 * 60_000;

type Reader = Pick<Database, "select" | "selectDistinct">;

/**
 * The people by name, owners left out, whose words reach each Bot's browser: whoever gives it work,
 * and whoever writes to it while its computer is on in conversations.
 */
async function peopleByBot(db: Reader): Promise<Map<string, string[]>> {
  const [grants, members, off] = await Promise.all([
    readGrants(db),
    db
      .select({ id: user.id, name: user.name })
      .from(user)
      .where(and(isNull(user.closedAt), or(isNull(user.superadmin), eq(user.superadmin, false)))),
    db.select({ botId: botReach.botId }).from(botReach).where(eq(botReach.computer, false)),
  ]);
  const names = new Map(members.map(({ id, name }) => [id, name]));
  const held = new Set(off.map(({ botId }) => botId));
  const people = new Map<string, string[]>();
  for (const { userId, botId, rights } of grants) {
    const name = names.get(userId);
    const writes = (rights.message || rights.share) && !held.has(botId);
    if (name === undefined || !(rights.assign || writes)) continue;
    people.set(botId, [...(people.get(botId) ?? []), name]);
  }
  return people;
}

/** Whether a Bot's commands run apart from the server while its browser runs code there; null when nobody can say. */
type Reads = (botId: string) => Promise<boolean | null>;

/** Keeps since when each Bot's browser is open to people who are no owners. */
export class OpenBrowserDesk extends CompanyDesk {
  private next = 0;
  private looking = false;

  constructor(
    private readonly db: Database,
    private readonly reads: Reads,
    clock?: () => number,
  ) {
    super(clock);
  }

  /** Has the next look come at once, after a change of access, of tools or of where commands run. */
  again = (): void => {
    this.next = 0;
  };

  /** The Bots it holds for now, for the owners. */
  async list(): Promise<OpenBrowser[]> {
    const [rows, people] = await Promise.all([
      this.db.select().from(openBrowser).orderBy(openBrowser.since),
      peopleByBot(this.db),
    ]);
    return rows.flatMap(({ botId, since }) => {
      const names = people.get(botId);
      return names ? [{ botId, since: since.getTime(), people: names }] : [];
    });
  }

  /** Asks Hermes about the Bots such people have, and about no other. One look runs at a time. */
  async look(): Promise<void> {
    const now = this.now();
    if (this.looking || now < this.next) return;
    this.looking = true;
    this.next = now + LOOK_EVERY_MS;
    try {
      const people = await peopleByBot(this.db);
      const known = new Set((await this.db.select().from(openBrowser)).map(({ botId }) => botId));
      const ended = [...known].filter((botId) => !people.has(botId));
      const begun: string[] = [];
      for (const botId of people.keys()) {
        // A Hermes that does not answer ends nothing, else every outage would tell the owners anew.
        const open = await this.reads(botId).catch(() => null);
        if (open === true && !known.has(botId)) begun.push(botId);
        if (open === false && known.has(botId)) ended.push(botId);
      }
      if (ended.length > 0)
        await this.db.delete(openBrowser).where(inArray(openBrowser.botId, ended));
      if (begun.length > 0)
        await this.db
          .insert(openBrowser)
          .values(begun.map((botId) => ({ botId, since: new Date(now) })))
          .onConflictDoNothing();
      if (ended.length > 0 || begun.length > 0) this.changed();
    } finally {
      this.looking = false;
    }
  }
}

const desks = new WeakMap<Database, OpenBrowserDesk>();

/** The one desk of the installation that owns the database. */
export function openBrowserDesk({ db, hermes, installations }: CompanySource): OpenBrowserDesk {
  const known = desks.get(db);
  if (known) return known;
  const source: CompanySource = { db, hermes, installations };
  const desk = new OpenBrowserDesk(db, async (botId) => {
    const result = await runComputerAction(source, botId, { op: "openBrowser" });
    return result.op === "openBrowser" ? result.open : null;
  });
  followAccess(db, desk.again);
  desks.set(db, desk);
  return desk;
}
