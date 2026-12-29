import type { Database } from "@helpovi/db";
import { auditEntry } from "@helpovi/db/schema/company";
import { workRule } from "@helpovi/db/schema/rules";
import { and, asc, count, eq, gte, ne } from "drizzle-orm";
import { z } from "zod";

import { RULE_CHARS, ruleTextSchema, type RuleScope } from "../schemas/rules";
import { ToolRefusal } from "./desk";
import { binds, ruleDesk, RULE_SUBJECT, told, type RuleTidied } from "./rules";

// The memory Bot's upkeep of the working rules (ADR-030): every rule told in every conversation costs
// its length on each of them, so its nightly review shortens, joins and moves them without changing
// what they ask for. The checks here hold whatever the Bot thinks a rule means.

/** The rules one review changes at most, so a review that goes wrong costs little. */
const TIDIED_PER_REVIEW = 5;
/** A review and its retries fall within this long; the one of the night before does not. */
const ONE_REVIEW_MS = 20 * 3_600_000;
/** A text cut below this share of what it replaces has lost something it said. */
const LEAST_LEFT = 0.35;

const at = z.object({ id: z.string().max(40), updated_at: z.number().int() });
export const tidyRuleArgs = at.extend({
  title: ruleTextSchema.shape.title,
  text: ruleTextSchema.shape.text,
  /** The work a long rule is opened for; null keeps it told in every conversation. */
  read_when: ruleTextSchema.shape.readWhen.default(null),
  /** Rules on the same subject whose content the new text holds too. They go. */
  joins: z.array(at).max(5).default([]),
});
export type TidyRuleArgs = z.infer<typeof tidyRuleArgs>;

const forWhom = (row: { scope: RuleScope; team: string | null; botId: string | null }) =>
  row.team ? `team:${row.team}` : row.botId ? `bot:${row.botId}` : "company";

/** Every rule but people's own, whole, with the room each scope has used. */
export async function rulesForUpkeep(db: Database): Promise<Record<string, unknown>> {
  const rows = await db
    .select()
    .from(workRule)
    .where(ne(workRule.scope, "person"))
    .orderBy(asc(workRule.createdAt), asc(workRule.id));
  const used = new Map<string, { characters: number; of: number }>();
  const rules = rows.flatMap((row) => {
    const { current } = row;
    if (!current) return [];
    const scope = forWhom(row);
    if (current.readWhen === null)
      used.set(scope, {
        characters: (used.get(scope)?.characters ?? 0) + told(current),
        of: RULE_CHARS[row.scope],
      });
    return [
      {
        id: row.id,
        for: scope,
        title: current.title,
        read_when: current.readWhen,
        text: current.text,
        updated_at: row.updatedAt.getTime(),
        ...(binds(row) || row.waitsFor !== null ? { leave: true } : {}),
      },
    ];
  });
  return {
    rules,
    told_in_every_conversation: Object.fromEntries(used),
  };
}

/** Writes one tidied rule for the memory Bot, or says why it stays as it is. */
export async function tidyRule(
  db: Database,
  botId: string,
  { id, updated_at, title, text, read_when: readWhen, joins }: TidyRuleArgs,
): Promise<RuleTidied> {
  const [done] = await db
    .select({ rules: count() })
    .from(auditEntry)
    .where(
      and(
        eq(auditEntry.subject, RULE_SUBJECT),
        eq(auditEntry.actorKind, "bot"),
        eq(auditEntry.actorId, botId),
        gte(auditEntry.at, new Date(Date.now() - ONE_REVIEW_MS)),
      ),
    );
  if ((done?.rules ?? 0) + 1 + joins.length > TIDIED_PER_REVIEW)
    throw new ToolRefusal(
      `One review changes at most ${TIDIED_PER_REVIEW} rules. Leave the rest for the next one.`,
    );
  return ruleDesk(db).tidy(
    { kind: "bot", id: botId },
    [
      { id, updatedAt: updated_at },
      ...joins.map((each) => ({ id: each.id, updatedAt: each.updated_at })),
    ],
    (rows) => {
      const [first] = rows;
      if (rows.some((row) => row.scope === "person" || binds(row) || row.waitsFor !== null))
        throw new ToolRefusal(
          "A binding rule, one a person has to look at first and a person's own stay as they are.",
        );
      if (!first || rows.some((row) => forWhom(row) !== forWhom(first)))
        throw new ToolRefusal("Only rules for the same people are joined.");
      const before = rows.flatMap((row) => (row.current ? [row.current] : []));
      const next = { title, text, readWhen, binding: false };
      if (readWhen === null && before.some((each) => each.readWhen !== null))
        throw new ToolRefusal("A rule opened for its own work stays one: give its read_when.");
      const length = before.reduce((sum, each) => sum + told(each), 0);
      const moves = readWhen !== null && before.some((each) => each.readWhen === null);
      if (told(next) > length || (told(next) === length && !moves))
        throw new ToolRefusal(
          `The new text has to be shorter than the ${length} characters it replaces.`,
        );
      if (told(next) < length * LEAST_LEFT)
        throw new ToolRefusal(
          "So short a text cannot hold what it replaces. Keep every instruction, number, name and exception in it.",
        );
      return next;
    },
  );
}
