import type { decision } from "@novogent/db/schema/company";
import { z } from "zod";

import { reviewVerdictSchema, type ReviewItem } from "../schemas/company";

type Row = typeof decision.$inferSelect;

/** What a review keeps in `data`: each option's detail and, once answered, its verdict. */
const reviewData = z.object({
  details: z.record(z.string(), z.string()).catch({}),
  verdicts: z
    .array(z.object({ id: z.string(), verdict: reviewVerdictSchema, note: z.string().nullable() }))
    .catch([]),
});

/** The options of a review with what a person said to each; null for any other decision. */
export function reviewOf(row: Pick<Row, "kind" | "options" | "data">): ReviewItem[] | null {
  if (row.kind !== "review") return null;
  const data = reviewData.parse(row.data ?? {});
  return (row.options ?? []).map((option) => {
    const said = data.verdicts.find((each) => each.id === option.id);
    return {
      id: option.id,
      label: option.label,
      detail: data.details[option.id] ?? null,
      verdict: said?.verdict ?? null,
      note: said?.note ?? null,
    };
  });
}
