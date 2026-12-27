import type { decision } from "@novogent/db/schema/company";

import { FROM_NOW_ON } from "../schemas/company";
import { ALLOW, ownerActionOf } from "./owner-action";
import { reviewOf } from "./review-items";

type Row = typeof decision.$inferSelect;

/** Whether a person decided it, by hand or through a Bot that answered for them. */
export const byPerson = (row: Pick<Row, "settledByKind" | "data">): boolean =>
  row.settledByKind === "person" || typeof row.data?.settledFor === "string";

/**
 * Whether a person said yes to what the Bot recommended and nothing more. An owner's action is its
 * own recommendation, and a review is one when every option in it was approved.
 */
export function plainYes(
  row: Pick<
    Row,
    "kind" | "options" | "choice" | "note" | "recommendation" | "settledByKind" | "data"
  >,
): boolean {
  if (!byPerson(row) || row.note) return false;
  const items = reviewOf(row);
  if (items) return items.every(({ verdict, note }) => verdict === "approve" && !note);
  if (row.choice === FROM_NOW_ON) return true;
  if (ownerActionOf(row)) return row.choice === ALLOW;
  return row.recommendation !== null && row.choice === row.recommendation;
}
