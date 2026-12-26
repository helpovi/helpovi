import { botBinding, hermesInstallation } from "@novogent/db/schema/installations";
import { hostedAccount } from "@novogent/db/schema/waiting";
import { ORPCError } from "@orpc/server";
import { and, desc, eq, isNull } from "drizzle-orm";

import type { Access } from "../access/access";
import type { HostedAccount, HostedRefusal, OwnMailboxes } from "../schemas/hosted-apps";
import { START_APPS } from "../schemas/routine-starts";
import { readHostedApps, repairDesk } from "../waiting/start";
import { runHostedAppAction } from "./ability-dispatch";
import { activeBinding } from "./bindings";
import type { CompanySource } from "./installations";

// A person who is no owner connects one kind of account, their own mailbox, on a Bot they manage,
// after they read who else reaches it there (ADR-029). It is theirs by the sign-in this server saw
// them alone begin and end (`hosted_account.signed_in_by`), and they take it off again themselves.

type Asker = CompanySource & { access: Access };

const goesBy = ({ name, label }: HostedAccount) => name ?? label;

const signedInTo = (userId: string) =>
  and(eq(hostedAccount.app, START_APPS.mail), eq(hostedAccount.signedInBy, userId));

/**
 * Lets the sign-in of somebody who is no owner through (null), answers why it cannot start now, or
 * refuses it: another app, somebody else's account, no name, or no word that they know who reaches it.
 */
export async function ownMailboxRefusal(
  context: Asker,
  userId: string,
  wish: { botId: string; app: string; name?: string; accountId?: string; knowsShared?: true },
): Promise<HostedRefusal | null> {
  const { botId, app, name, accountId } = wish;
  if (app !== START_APPS.mail) throw new ORPCError("FORBIDDEN");
  if (!wish.knowsShared || (!name && !accountId)) throw new ORPCError("BAD_REQUEST");
  if (accountId) {
    const { installationId } = await activeBinding(context.db, botId);
    const [own] = await context.db
      .select({ id: hostedAccount.id })
      .from(hostedAccount)
      .where(
        and(
          eq(hostedAccount.installationId, installationId),
          eq(hostedAccount.id, accountId),
          signedInTo(userId),
        ),
      );
    if (!own) throw new ORPCError("FORBIDDEN");
  } else {
    // Hermes takes a sign-in under a name that is in use for that account, whoever's it is.
    const read = await readHostedApps(context, botId);
    if (!read.available) return "unavailable";
    const taken = read.accounts.some(
      (account) => account.app === app && account.state !== "waiting" && goesBy(account) === name,
    );
    if (taken) return "name_taken";
  }
  // Hermes would hand over the sign-in somebody else has open, and nobody knew who ended it.
  return (await repairDesk(context).signInOfOthers(botId, app, userId)) ? "busy" : null;
}

/** The person's own mailboxes, each with a Bot whose computer has it. */
const ownRows = (context: CompanySource, userId: string) =>
  context.db
    .select({ id: hostedAccount.id, home: hostedAccount.installationId, botId: botBinding.botId })
    .from(hostedAccount)
    .innerJoin(botBinding, eq(botBinding.installationId, hostedAccount.installationId))
    .innerJoin(hermesInstallation, eq(hermesInstallation.id, hostedAccount.installationId))
    .where(
      and(signedInTo(userId), isNull(botBinding.retiredAt), isNull(hermesInstallation.revokedAt)),
    )
    .orderBy(desc(botBinding.main));

/** Every mailbox the person connected, also where they may no longer use or manage a Bot. */
export async function ownMailboxes(
  context: CompanySource,
  userId: string,
  signal?: AbortSignal,
): Promise<OwnMailboxes> {
  const rows = await ownRows(context, userId);
  const homes = new Map(rows.toReversed().map(({ home, botId }) => [home, botId]));
  let unread = false;
  const found = await Promise.all(
    [...homes].map(async ([home, botId]) => {
      const read = await readHostedApps(context, botId, signal).catch(() => null);
      const own = new Set(rows.flatMap((row) => (row.home === home ? [row.id] : [])));
      const listed = (read?.available ? read.accounts : []).filter(({ id }) => own.has(id));
      // Hermes also lists none when its own sign-in at the service ended.
      if (listed.length < own.size) unread = true;
      return listed;
    }),
  );
  return { mailboxes: found.flat(), unread };
}

/** Takes the person's own mailbox away from every Bot on the computer. */
export async function removeOwnMailbox(
  context: CompanySource,
  userId: string,
  accountId: string,
): Promise<void> {
  const row = (await ownRows(context, userId)).find(({ id }) => id === accountId);
  if (!row) throw new ORPCError("NOT_FOUND");
  await runHostedAppAction(context, row.botId, { op: "remove", accountId });
  await repairDesk(context)
    .appRemoved(row.botId, accountId)
    .catch(() => undefined);
}
