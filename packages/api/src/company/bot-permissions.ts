import { autonomy } from "@helpovi/db/schema/autonomy";

import type { Access } from "../access/access";
import type { CallerActor } from "../index";
import type {
  BotPermissions,
  setBotPermissionsInputSchema,
  StandingPermission,
} from "../schemas/bot-permissions";
import { lastingOf, lastsUntil } from "../schemas/company";
import type { z } from "zod";
import { readAutonomy, setAutonomyOf } from "./autonomy";
import { applyApprovalModes } from "./approval-mode";
import { decisionDesk } from "./decisions";
import { ToolRefusal } from "./desk";
import { companyDirectory, type CompanySource } from "./installations";
import { mainBot } from "./leads";
import { checkStandingActions, standingActionsOf } from "./owner-action";
import { standingRows, waysOf } from "./standing-permissions";

// Every Bot's permissions in one place, for an owner and for the main Bot an owner asks (ADR-004).

/** Why a Bot's call that would widen what Bots may do is refused. */
export const MAIN_BOT_ONLY =
  "Only the main Bot widens what Bots may do, while an owner's own message asks it to. You may only make a level narrower.";

/**
 * Whether the caller may widen what Bots may do: an owner themselves, or the main Bot in a turn that
 * an owner's own message started. `standingOwners` keeps these actions out of what a Bot is allowed
 * from now on, so no other turn passes as an owner's here.
 */
export async function mayWiden(
  { db }: Pick<CompanySource, "db">,
  actor: CallerActor,
  access: Access,
): Promise<boolean> {
  if (!access.owner) return false;
  return actor.kind === "person" || (await mainBot(db)) === actor.id;
}

/** What each Bot of the company may do without asking. */
export async function readBotPermissions(source: CompanySource): Promise<BotPermissions[]> {
  const { bots } = await companyDirectory(source);
  const main = await mainBot(source.db);
  return Promise.all(
    bots.map(async ({ id, name }) => {
      const standing: StandingPermission[] = [];
      const until = (row: { data?: unknown; settledAt: Date | null }) =>
        lastsUntil(row, row.settledAt?.getTime() ?? 0);
      for (const row of await standingRows(source.db, id, "escalation"))
        standing.push({
          id: row.id,
          covers: lastingOf(row)?.covers ?? row.title ?? "",
          actions: standingActionsOf(row),
          sends: [],
          each: lastingOf(row)?.each ?? null,
          until: until(row),
        });
      for (const row of await standingRows(source.db, id, "draft"))
        standing.push({
          id: row.id,
          covers: row.title ?? "",
          actions: [],
          sends: waysOf(row),
          each: null,
          until: until(row),
        });
      return {
        botId: id,
        name,
        main: id === main,
        ...(await readAutonomy(source.db, { botId: id, team: null })),
        standing,
      };
    }),
  );
}

/**
 * Changes what one, several or all Bots may do without asking. Everything is checked before the
 * first write, and each part has its own record to undo or reverse.
 */
export async function setBotPermissions(
  source: CompanySource,
  actor: CallerActor,
  ownerId: string,
  { bots, level, allow, takeBack }: z.infer<typeof setBotPermissionsInputSchema>,
): Promise<void> {
  const current = await readBotPermissions(source);
  const known = new Map(current.map((bot) => [bot.botId, bot]));
  const missing = bots?.filter((id) => !known.has(id)) ?? [];
  if (missing.length > 0) throw new ToolRefusal(`No Bot with the id ${missing.join(", ")}.`);
  const chosen = bots ? [...new Set(bots)] : [...known.keys()];
  if (allow) for (const id of chosen) await checkStandingActions(source, id, allow.actions);
  const given = new Set(chosen.flatMap((id) => known.get(id)?.standing.map((each) => each.id)));
  const unknown = takeBack?.filter((id) => !given.has(id)) ?? [];
  if (unknown.length > 0)
    throw new ToolRefusal(`These Bots have no permission with the id ${unknown.join(", ")}.`);

  if (level !== undefined) {
    const own = await source.db.select({ id: autonomy.id }).from(autonomy).limit(1);
    // Taking away a level where none is set changes nothing.
    if (level !== null || own.length > 0)
      await setAutonomyOf(source.db, actor, bots && chosen, level, { asked: true });
    await applyApprovalModes(source);
  }
  const desk = decisionDesk(source);
  for (const id of new Set(takeBack)) await desk.reverse(actor, { id }, true, ownerId);
  if (allow) await desk.allowLasting(ownerId, chosen, allow);
}
