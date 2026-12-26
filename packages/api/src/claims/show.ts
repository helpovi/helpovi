import type { Database } from "@novogent/db";
import { botAction } from "@novogent/db/schema/actions";
import { workClaim, type KeptClaim } from "@novogent/db/schema/claims";
import { and, desc, eq, inArray } from "drizzle-orm";

import { onReplies } from "../company/reply-rows";
import type { HistoryItem } from "../schemas/chat";
import type { Claim } from "../schemas/claims";

type Reader = Pick<Database, "select">;

/** Each text's claims with the call behind each, as far as its record is still kept. */
export async function showClaims(
  db: Reader,
  texts: readonly (readonly KeptClaim[])[],
): Promise<Claim[][]> {
  const ids = texts.flatMap((claims) => claims.flatMap(({ action }) => action ?? []));
  const rows = ids.length
    ? await db
        .select({
          id: botAction.id,
          tool: botAction.tool,
          about: botAction.summary,
          proof: botAction.proof,
        })
        .from(botAction)
        .where(inArray(botAction.id, ids))
    : [];
  const calls = new Map(rows.map((row) => [row.id, row]));
  return texts.map((claims) =>
    claims.map(({ kind, state, words, action }) => {
      const call = action ? calls.get(action) : undefined;
      const link = call?.proof?.startsWith("https://") ? call.proof : null;
      return {
        kind,
        state,
        words,
        call: call
          ? { tool: call.tool, about: call.about, link, number: link ? null : call.proof }
          : null,
      };
    }),
  );
}

/** Puts beside the replies of a history page what they say was done. */
export async function attachClaims(
  db: Reader,
  botId: string,
  items: readonly HistoryItem[],
): Promise<HistoryItem[]> {
  return onReplies(
    items,
    async (rowIds) => {
      const rows = await db
        .select({ rowId: workClaim.rowId, claims: workClaim.claims })
        .from(workClaim)
        .where(and(eq(workClaim.botId, botId), inArray(workClaim.rowId, rowIds)));
      const shown = await showClaims(
        db,
        rows.map(({ claims }) => claims),
      );
      return rows.flatMap(({ rowId }, index) =>
        rowId === null ? [] : [{ rowId, claims: shown[index] ?? [] }],
      );
    },
    ({ claims }) => ({ claims }),
  );
}

/** Puts beside a routine's runs what their results say was done. */
export async function withClaims<Run extends { id: string; output: string | null }>(
  db: Reader,
  runs: readonly Run[],
): Promise<(Run & { claims?: Claim[] })[]> {
  const ids = runs.flatMap(({ id, output }) => (output === null ? [] : [id]));
  if (ids.length === 0) return [...runs];
  const rows = await db.select().from(workClaim).where(inArray(workClaim.run, ids));
  const shown = await showClaims(
    db,
    rows.map(({ claims }) => claims),
  );
  const byRun = new Map(rows.map(({ run }, index) => [run, shown[index]]));
  return runs.map((run) => {
    const claims = byRun.get(run.id);
    return claims ? { ...run, claims } : run;
  });
}

/** What a finished card's result says was done; null when nothing was found. */
export async function cardClaims(db: Reader, id: string): Promise<Claim[] | null> {
  const [row] = await db
    .select({ claims: workClaim.claims })
    .from(workClaim)
    .where(and(eq(workClaim.place, "card"), eq(workClaim.work, id)))
    .orderBy(desc(workClaim.at))
    .limit(1);
  if (!row) return null;
  const [shown] = await showClaims(db, [row.claims]);
  return shown ?? null;
}
