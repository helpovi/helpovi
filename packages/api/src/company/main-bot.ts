import type { Database } from "@helpovi/db";
import { openOwner } from "@helpovi/auth/people";
import { user } from "@helpovi/db/schema/auth";
import { decision } from "@helpovi/db/schema/company";
import { and, asc, eq, sql } from "drizzle-orm";

import { accessFor } from "../access/access";
import type { BotCaller, ServerContext } from "../context";
import { lastingOf } from "../schemas/company";
import { leftToBot, mainBotDecides } from "./autonomy";
import { companyDirectory, type CompanySource } from "./installations";
import { shownName } from "./organization";
import { messageReach } from "./origin";
import { readPolicy } from "./policy";
import { quoted } from "./turn";

// The main Bot in the owners' place (ADR-004): while it has full access, it settles what other Bots
// need, gives them what their work takes and tells the owners afterwards, so nobody has to be asked.

/**
 * The owner's actions it takes without an owner in the turn: what a Bot is equipped with. Who may do
 * what (people, access, keys), money, the rules, what the company reads of people and what cannot be
 * undone stay an owner's, because a member could otherwise reach them by asking the main Bot.
 */
const IN_PLACE = [
  "abilities.setTool",
  "abilities.hubInstall",
  "abilities.setPlugin",
  "abilities.pluginInstall",
  "abilities.updatePlugins",
  "abilities.setPluginAutoUpdate",
  "abilities.setSkillForNewBots",
  "plugins.setForNewBots",
  "connections.setEnabled",
  "connections.setTools",
  "hermesSettings.set",
] as const;
/** Those that only look, and the one that records what it gives itself. */
const UNTOLD = [
  "abilities.pluginUpdateState",
  "connections.appTools",
  "hermesSettings.list",
  "repairs.list",
  "repairs.checkAgain",
  "company.botPermissions",
  "company.setBotPermissions",
] as const;
const CHANGES: ReadonlySet<string> = new Set(IN_PLACE);
const TAKES: ReadonlySet<string> = new Set([...IN_PLACE, ...UNTOLD]);

/** Whether what the main Bot does in an owner's place with `name` is told to the owners, with why. */
export const toldInPlace = (name: string): boolean => CHANGES.has(name);

/** Whether an owner's action is one only an owner gives another Bot. */
export const NOT_ITS_TO_GIVE = (name: string): boolean => !TAKES.has(name);

/** The owner whose place it takes: the first one here who may talk with it. */
async function ownerOf(source: Pick<CompanySource, "db">, main: string): Promise<string | null> {
  const owners = await source.db
    .select({ id: user.id })
    .from(user)
    .where(openOwner)
    .orderBy(asc(user.createdAt), asc(user.id));
  for (const { id } of owners) if ((await accessFor(source, id)).may(main, "talk")) return id;
  return null;
}

/** What `botId` does in the owners' place and as which owner; no actions for any but the main Bot. */
export async function ownerInPlace(
  source: Pick<CompanySource, "db">,
  botId: string,
): Promise<{ owner: string; actions: readonly string[] }> {
  const none = { owner: "", actions: [] };
  if ((await mainBotDecides(source.db)) !== botId) return none;
  const owner = await ownerOf(source, botId);
  return owner ? { owner, actions: [...TAKES] } : none;
}

/**
 * What a Bot hears whose question the main Bot settles before a person is asked; null when it goes to
 * a person at once: money, a commitment, an account at risk, what somebody kept for themselves, an
 * action only an owner takes, or a turn that cannot reach the main Bot.
 */
export async function mainBotFirst(
  source: ServerContext,
  caller: BotCaller,
  asked: {
    about?: string | undefined;
    amount?: { value: number; currency?: string | undefined } | undefined;
    kept?: boolean | undefined;
    forOwner: boolean;
    actions: readonly string[];
  },
): Promise<string | null> {
  const main = await mainBotDecides(source.db);
  if (main === null || main === caller.profile || asked.actions.some(NOT_ITS_TO_GIVE)) return null;
  // An action names what it needs of an owner; a request for an owner without one is their own word.
  if (asked.forOwner && asked.actions.length === 0) return null;
  const { policy } = await readPolicy(source.db);
  if (!leftToBot("full", { ...asked, forOwner: false }, policy)) return null;
  if (!(await messageReach(source, caller).catch(() => new Set<string>())).has(main)) return null;
  const { bots } = await companyDirectory(source);
  const name = bots.find((bot) => bot.id === main)?.name ?? "the main Bot";
  return `Nobody was asked yet: ${shownName(name)}, the main Bot (@${main}), settles this in the owners' place. Ask it with ask_teammate, or with message_agent in your Bot Chat: what you need, for which work, what you recommend${asked.actions.length > 0 ? `, and the action ${asked.actions.join(", ")} with its input` : ""}. It decides, runs the action or gives you the permission, and you go on in this turn. Only when it answers that a person has to decide, or does not answer, escalate this again with main_bot_said true.`;
}

/**
 * What the main Bot gave or set up in an owner's place since an owner last wrote to it, for it to say so in
 * this turn. Each is told once; empty in any other turn.
 */
export async function givenInPlace(
  source: CompanySource & { db: Database },
  caller: BotCaller,
): Promise<string> {
  if (caller.person?.superadmin !== true || caller.work) return "";
  const untold = and(
    eq(decision.settledByKind, "bot"),
    eq(decision.settledBy, caller.profile),
    sql`json_extract(${decision.data}, '$.inPlaceOf') is not null`,
    sql`json_extract(${decision.data}, '$.told') is null`,
  );
  const rows = await source.db
    .update(decision)
    .set({ data: sql`json_set(${decision.data}, '$.told', json('true'))` })
    .where(untold)
    .returning();
  if (rows.length === 0) return "";
  const { bots } = await companyDirectory(source);
  const names = new Map(bots.map((bot) => [bot.id, bot.name]));
  const lines = rows.map(
    (row) =>
      `- ${shownName(names.get(row.botId ?? "") ?? row.botId ?? "")}: ${quoted([lastingOf(row)?.covers, row.detail ?? row.title].filter(Boolean).join(" "))}`,
  );
  return `Since an owner last wrote to you, you gave or set up this in the owners' place. Tell the person in one or two sentences after you answered what they wrote. Decisions takes a permission back, and the change log lists the rest:\n${lines.join("\n")}`;
}
