import {
  fullDiskStanding,
  limitStanding,
  openBrowserStanding,
  pleaStanding,
  repairStanding,
  stalledGoalStanding,
} from "../company/put-off.ts";
import { useAskedOfMe } from "./colleagues.ts";
import { useDecideAlone } from "./decide-alone.ts";
import { useForYouUnread } from "./for-you.ts";
import { useFullDisk } from "./full-disk.ts";
import { useStalledGoals } from "./goal-looks.ts";
import { useLaterMessages } from "./later.ts";
import { useMailNotices } from "./mail.ts";
import { useNewShares } from "./memory-shares.ts";
import { useOpenBrowsers } from "./open-browsers.ts";
import { usePutOffs } from "./put-off.ts";
import { useReminders } from "./reminders.ts";
import { useRepairs } from "./repairs.ts";
import { useRepeats } from "./repeats.ts";
import { useRoutineOffers } from "./routine-offers.ts";
import { useSendTrust } from "./send-trust.ts";
import { useReachedLimits } from "./work-limits.ts";
import { useMissedRoutines, useWorkPleas } from "./work-pleas.ts";

/**
 * Adds what an owner has to repair, the person's due reminders, their messages and mails that did not go,
 * what colleagues ask of them and a shared sentence that contradicts another to what waits; a repair
 * that works again only offers to run things. `proposed` counts what nobody waits on: suggestions and
 * what people shared, which stay out of the count. What the person took off their list of these is in `removed` instead.
 */
export function useWithOwn<T extends { count: number }>(waiting: T) {
  const { split } = usePutOffs();
  const { unread, reading, reread } = useForYouUnread();
  const { here: repairs, away: repairsAway } = split(useRepairs(), repairStanding);
  const open = repairs.filter((repair) => !repair.fixed).length;
  const { here: limits, away: limitsAway } = split(useReachedLimits(), limitStanding);
  const { here: pleas, away: pleasAway } = split(useWorkPleas(), pleaStanding);
  const { here: browsers, away: browsersAway } = split(useOpenBrowsers(), openBrowserStanding);
  const { here: disks, away: disksAway } = split(useFullDisk(), fullDiskStanding);
  const { here: goals, away: goalsAway } = split(useStalledGoals(), stalledGoalStanding);
  const missed = useMissedRoutines();
  const repeats = useRepeats();
  const { suggestions } = useSendTrust();
  const alone = useDecideAlone();
  const offers = useRoutineOffers();
  const shares = useNewShares();
  const reminders = useReminders();
  const { unsent } = useLaterMessages();
  const { open: asked } = useAskedOfMe();
  const mail = useMailNotices();
  const own =
    open +
    limits.length +
    pleas.length +
    browsers.length +
    disks.length +
    goals.length +
    missed.length +
    repeats.length +
    shares.waiting.length +
    reminders.due.length +
    unsent.length +
    mail.length +
    asked.length;
  const proposed = suggestions.length + alone.length + offers.length + shares.fresh.length;
  return {
    ...waiting,
    proposed,
    /** Whether a card of these stands on the page, a repair that works again included. */
    stands: own > 0 || repairs.length > 0,
    repairs,
    /** Something of these could not be read. */
    unread,
    /** These are being read for the first time. */
    reading,
    reread,
    limits,
    pleas,
    browsers,
    disks,
    goals,
    missed,
    repeats,
    suggestions,
    alone,
    offers,
    shares,
    reminders,
    unsent,
    mail,
    asked,
    removed: {
      repairs: repairsAway,
      limits: limitsAway,
      pleas: pleasAway,
      browsers: browsersAway,
      disks: disksAway,
      goals: goalsAway,
    },
    count: waiting.count + own,
  };
}
