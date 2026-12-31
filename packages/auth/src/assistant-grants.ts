import type { Database } from "@helpovi/db";
import { assistantUse } from "@helpovi/db/schema/assistants";
import {
  oauthAccessToken,
  oauthClient,
  oauthConsent,
  oauthRefreshToken,
  user,
} from "@helpovi/db/schema/auth";
import { and, eq } from "drizzle-orm";

import { openAccount } from "./people";

// The grants of people to outside assistants (ADR-034). better-auth keeps a grant as the consent a
// person gave an OAuth client, and its tokens beside it. Helpovi reads that consent on every call,
// so a grant ends the moment its row goes, whatever its token still says.

/** How long an assistant's name may be where a person reads it. */
const NAME_MAX = 80;
/** How often a grant's last use is written at most; a busy assistant calls many times a second. */
const USE_WRITTEN_EVERY_MS = 60_000;

/** A person's standing grant to one assistant. */
export interface AssistantGrant {
  userId: string;
  /** The assistant's OAuth client. */
  clientId: string;
  /** The name the assistant gave itself, as the person read it when they agreed. */
  name: string;
  /** When the person last agreed. */
  connectedAt: Date;
}

/** An assistant a person connected, as Settings lists it. */
export interface ConnectedAssistant {
  clientId: string;
  name: string;
  /** The site the assistant names as its own, or the host it returns people to; null for neither. */
  host: string | null;
  connectedAt: Date;
  lastUsedAt: Date | null;
}

type Reader = Pick<Database, "select">;

/** A client's name as a person reads it: what it gave, without control characters, or its id. */
const shownName = (name: string | null, clientId: string): string =>
  (name ?? "")
    .replace(/\p{Cc}/gu, " ")
    .trim()
    .slice(0, NAME_MAX) || clientId.slice(0, NAME_MAX);

const hostOf = (address: unknown): string | null =>
  typeof address === "string" && URL.canParse(address) ? new URL(address).host : null;

/** The first address of a client's list, which better-auth keeps as JSON. */
const firstOf = (addresses: unknown): unknown => (Array.isArray(addresses) ? addresses[0] : null);

const grantOf = (userId: string, clientId: string) =>
  and(eq(oauthConsent.userId, userId), eq(oauthConsent.clientId, clientId));

/**
 * The grant of `userId` to the client, while it stands: the person still agrees, their account is
 * open and the client was not turned off. Null otherwise.
 */
export async function standingGrant(
  db: Reader,
  userId: string,
  clientId: string,
): Promise<AssistantGrant | null> {
  const [row] = await db
    .select({
      name: oauthClient.name,
      disabled: oauthClient.disabled,
      createdAt: oauthConsent.createdAt,
      updatedAt: oauthConsent.updatedAt,
    })
    .from(oauthConsent)
    .innerJoin(oauthClient, eq(oauthClient.clientId, oauthConsent.clientId))
    .innerJoin(user, and(eq(user.id, oauthConsent.userId), openAccount))
    .where(grantOf(userId, clientId))
    .limit(1);
  if (!row || row.disabled === true) return null;
  return {
    userId,
    clientId,
    name: shownName(row.name, clientId),
    connectedAt: row.updatedAt ?? row.createdAt ?? new Date(0),
  };
}

/** The assistants a person connected, the one used last leading. */
export async function connectedAssistants(
  db: Reader,
  userId: string,
): Promise<ConnectedAssistant[]> {
  const rows = await db
    .select({
      clientId: oauthConsent.clientId,
      name: oauthClient.name,
      uri: oauthClient.uri,
      redirectUris: oauthClient.redirectUris,
      connectedAt: oauthConsent.createdAt,
      usedAt: assistantUse.usedAt,
    })
    .from(oauthConsent)
    .innerJoin(oauthClient, eq(oauthClient.clientId, oauthConsent.clientId))
    .leftJoin(
      assistantUse,
      and(
        eq(assistantUse.userId, oauthConsent.userId),
        eq(assistantUse.clientId, oauthConsent.clientId),
      ),
    )
    .where(eq(oauthConsent.userId, userId));
  const at = (row: (typeof rows)[number]) =>
    (row.usedAt ?? row.connectedAt ?? new Date(0)).getTime();
  return rows
    .toSorted((a, b) => at(b) - at(a))
    .map((row) => ({
      clientId: row.clientId,
      name: shownName(row.name, row.clientId),
      host: hostOf(row.uri) ?? hostOf(firstOf(row.redirectUris)),
      connectedAt: row.connectedAt ?? new Date(0),
      lastUsedAt: row.usedAt,
    }));
}

/**
 * Ends a person's grant to one assistant with every token made under it. The next call of the
 * assistant is refused, and it connects again only through the consent page. False when there was
 * no such grant.
 */
export const disconnectAssistant = (
  db: Database,
  userId: string,
  clientId: string,
): Promise<boolean> => endGrants(db, userId, clientId);

/** Ends every grant of a person, as {@link disconnectAssistant} ends one. */
export const disconnectAssistants = (db: Database, userId: string): Promise<boolean> =>
  endGrants(db, userId);

/** Ends the person's grant to `clientId`, or all of them without one. */
function endGrants(db: Database, userId: string, clientId?: string): Promise<boolean> {
  const of = (table: typeof oauthConsent | typeof oauthAccessToken | typeof oauthRefreshToken) =>
    and(eq(table.userId, userId), clientId ? eq(table.clientId, clientId) : undefined);
  return db.transaction(async (tx) => {
    const ended = await tx
      .delete(oauthConsent)
      .where(of(oauthConsent))
      .returning({ id: oauthConsent.id });
    await tx.delete(oauthAccessToken).where(of(oauthAccessToken));
    await tx.delete(oauthRefreshToken).where(of(oauthRefreshToken));
    await tx
      .delete(assistantUse)
      .where(
        and(
          eq(assistantUse.userId, userId),
          clientId ? eq(assistantUse.clientId, clientId) : undefined,
        ),
      );
    return ended.length > 0;
  });
}

const written = new WeakMap<Database, Map<string, number>>();

/** Notes that a grant was used just now, at most once a minute for each grant. */
export async function noteAssistantUse(db: Database, grant: AssistantGrant): Promise<void> {
  const times = written.get(db) ?? new Map<string, number>();
  written.set(db, times);
  const key = `${grant.userId}\n${grant.clientId}`;
  const now = Date.now();
  if (now - (times.get(key) ?? 0) < USE_WRITTEN_EVERY_MS) return;
  times.set(key, now);
  const usedAt = new Date(now);
  await db
    .insert(assistantUse)
    .values({ userId: grant.userId, clientId: grant.clientId, usedAt })
    .onConflictDoUpdate({
      target: [assistantUse.userId, assistantUse.clientId],
      set: { usedAt },
    });
}
