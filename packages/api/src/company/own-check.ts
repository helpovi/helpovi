import { loadFixedT } from "@novogent/i18n/catalog";

import { askerId, type Asker } from "../access/authority";
import type { Context } from "../context";
import { activeBinding } from "./bindings";
import { budgetDesk } from "./budget";
import type { AssignArgs } from "./goals";
import type { CompanySource } from "./installations";
import { botsAbove, nearestWorker } from "./leads";
import { installationLanguage, personLanguage } from "./person-language";

// The check nobody has to name (ADR-024): work that leaves the company, or whose numbers people act
// on, is checked by a second Bot when one fits, and a person can take that off the card.

type Work = Pick<AssignArgs, "assignee" | "done_when" | "checked_by" | "matters">;
type Source = CompanySource & Partial<Pick<Context, "installation">>;

/**
 * The nearest Bot that can check the work: the giver, else one above the Bot that does it. A Bot
 * that looks for a goal's next step may give the work to itself, and nobody checks their own.
 */
async function checkerFor(
  source: Source,
  giver: string,
  maker: string,
  asker: Asker,
): Promise<string | null> {
  const others = new Set([giver, ...(await botsAbove(source, maker))]);
  others.delete(maker);
  const { installationId } = await activeBinding(source.db, maker);
  const fitting: string[] = [];
  for (const id of others) {
    const home = await activeBinding(source.db, id).catch(() => null);
    // One that is paused or out of budget would leave the card waiting for its check.
    if (home?.installationId === installationId && (await budgetDesk(source).canStart(id)))
      fitting.push(id);
  }
  return nearestWorker(source, fitting, asker);
}

/** What done means when the Bot that hands the work over left it out, in the person's language. */
async function linesFor(source: Source, matters: "outside" | "numbers", userId: string) {
  const { t } = await loadFixedT(
    await personLanguage(source.db, userId, installationLanguage(source.installation)),
  );
  return [t("board.check.given.whole"), t(`board.check.given.${matters}`)];
}

/**
 * The work with a check on it, when its giver said that it matters and named no checker. Without a
 * Bot that fits, or when that cannot be told, the work goes over as it is.
 */
export async function withOwnCheck<W extends Work>(
  source: Source,
  giver: string,
  work: W,
  asker: Asker,
): Promise<W> {
  const userId = askerId(asker);
  if (!work.matters || work.checked_by || !userId) return work;
  try {
    const checker = await checkerFor(source, giver, work.assignee, asker);
    if (!checker) return work;
    const lines = work.done_when?.length
      ? work.done_when
      : await linesFor(source, work.matters, userId);
    return { ...work, checked_by: checker, done_when: lines };
  } catch {
    return work;
  }
}
