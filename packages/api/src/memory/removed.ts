import type { Database } from "@helpovi/db";
import { auditEntry } from "@helpovi/db/schema/company";
import { and, desc, eq, gte, isNotNull, isNull, sql } from "drizzle-orm";

import { ToolRefusal } from "../company/desk";
import { inMemory, MEMORY_SUBJECT } from "./writes";

/** How long a fact a person removed stays out of the memory it was in. */
const KEPT_OUT_MS = 30 * 86_400_000;
/** The most removals a save is held against, the newest first. */
const REMOVALS_READ = 500;
/** The share of their words two sentences have in common from which they say the same. */
const SAME_WORDS = 0.8;

const wordsOf = (text: string) =>
  new Set(
    text
      .normalize("NFKC")
      .toLowerCase()
      .match(/[\p{L}\p{M}\p{N}]+/gu) ?? [],
  );
const numbersOf = (words: ReadonlySet<string>) =>
  [...words]
    .filter((word) => /\p{N}/u.test(word))
    .sort()
    .join(" ");

/** Whether two sentences say the same in nearly the same words; another number is another fact. */
export function sameInWords(one: string, other: string): boolean {
  const [first, second] = [wordsOf(one), wordsOf(other)];
  if (numbersOf(first) !== numbersOf(second)) return false;
  const shared = [...first].filter((word) => second.has(word)).length;
  const all = first.size + second.size - shared;
  return all > 0 && shared / all >= SAME_WORDS;
}

/**
 * Refuses a Bot's save of a fact a person took out of the same memory lately, by forgetting it or by
 * undoing its save: a Bot that still reads it in an old message would write it back every time.
 * `observed` is whom the fact is about, so nobody learns what another person removed.
 */
export async function refuseRemovedFact(
  db: Pick<Database, "select">,
  { memory, observed, fact }: { memory: string; observed: string; fact: string },
): Promise<void> {
  const removed = await db
    .select({ text: sql<string | null>`json_extract(${auditEntry.before}, '$.text')` })
    .from(auditEntry)
    .where(
      and(
        eq(auditEntry.subject, MEMORY_SUBJECT),
        inMemory(memory),
        eq(auditEntry.actorKind, "person"),
        isNotNull(auditEntry.before),
        isNull(auditEntry.after),
        isNull(auditEntry.undoneBy),
        gte(auditEntry.at, new Date(Date.now() - KEPT_OUT_MS)),
        sql`json_extract(${auditEntry.before}, '$.observed') = ${observed}`,
      ),
    )
    .orderBy(desc(auditEntry.at))
    .limit(REMOVALS_READ);
  if (removed.some(({ text }) => text !== null && sameInWords(text, fact)))
    throw new ToolRefusal(
      "A person removed this fact from that memory, so it was not saved. Leave it out and go on. " +
        "Only when the person writing to you now asks you to remember it all the same, save it with asked_again.",
    );
}
