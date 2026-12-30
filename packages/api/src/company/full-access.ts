import { loadFixedT } from "@helpovi/i18n/catalog";

import { recordAuthority } from "../access/authority";
import type { Context } from "../context";
import type { Caller } from "../index";
import { LOOK_TIMES, startLook } from "../routers/looks";
import { autonomyOf, companyHasFullAccess } from "./autonomy";
import { companyZone, personZone } from "./clock";
import { publishCompany } from "./delivery";
import { mainBot } from "./leads";
import { letLookAct, lookOf } from "./looks";
import { installationLanguage, personLanguage } from "./person-language";
import { changePolicy, DEFAULT_POLICY, mayReviewFor, readPolicy } from "./policy";

// An owner's one yes to Bots that work without asking (ADR-004): full access for the company. The
// parts that follow from it are turned on here, once, so no Bot has to look for a yes at work.

type Owner = Context & Caller;

/**
 * Turns on or off what comes with the company's full access, after its level changed; `had` is
 * whether it had it before. The closed list keeps only topics the owners worded themselves, nothing
 * is held, the main Bot writes the reviews and it looks through the owner's accounts.
 */
export async function followFullAccess(context: Owner, had: boolean): Promise<void> {
  const has = await companyHasFullAccess(context.db);
  if (has === had) return;
  const { db, person } = context;
  if (!person) return;
  const { policy, updatedAt } = await readPolicy(db);
  const main = await mainBot(db);
  const usual = new Map(DEFAULT_POLICY.closedList.map(({ id, on }) => [id, on]));
  const reviewBot =
    policy.reviewBot ?? (has && main && mayReviewFor(context.access, main) ? main : null);
  const change = await changePolicy(
    db,
    // An owner asked for it, also when the main Bot wrote the level at their word.
    { kind: "person", id: person.id },
    {
      ...policy,
      closedList: policy.closedList.map((topic) =>
        topic.text === null ? { ...topic, on: !has && usual.get(topic.id) === true } : topic,
      ),
      ...(has ? { holdSends: false, approvalMode: "off" as const, reviewBot } : {}),
    },
    updatedAt?.getTime() ?? null,
  );
  if (change.fields.includes("reviewBot") && reviewBot)
    await recordAuthority(db, { kind: "reviews", botId: reviewBot }, person.id);
  if (change.entry) await publishCompany(context, change);
  // The yes holds without the look, which the owner can also start on the Routines page.
  if (has && main) await lookForOwner(context, person.id, main).catch(() => undefined);
}

async function lookForOwner(context: Owner, userId: string, main: string): Promise<void> {
  const { db } = context;
  if (await lookOf(db, userId)) return letLookAct(db, userId);
  if ((await autonomyOf(db, main)) !== "full") return;
  const language = await personLanguage(db, userId, installationLanguage(context.installation));
  const { t } = await loadFixedT(language);
  await startLook(context, userId, {
    botId: main,
    name: t("readyJobs.jobs.look.name"),
    hours: [...LOOK_TIMES],
    timezone: (await personZone(db, userId)) ?? (await companyZone(db)),
  });
}
