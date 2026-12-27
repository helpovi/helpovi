import {
  limitStanding,
  openBrowserStanding,
  pleaStanding,
  repairStanding,
  stalledGoalStanding,
} from "@novogent/core";
import {
  useAskedOfMe,
  useDecideAlone,
  useForYouUnread,
  useLaterMessages,
  useMailNotices,
  useMissedRoutines,
  useNewShares,
  useOpenBrowsers,
  usePutOffs,
  useReachedLimits,
  useReminders,
  useRepairs,
  useRepeats,
  useRoutineOffers,
  useSendTrust,
  useStalledGoals,
  useWaiting,
  useWaitItems as useItems,
  useWorkPleas,
} from "@novogent/core/queries";

import { needKind } from "@/components/roster/row";
import { useShell } from "@/components/shell/shell-context";

/**
 * Adds what an owner has to repair, the person's due reminders, their messages and mails that did not go,
 * what colleagues ask of them and what people shared to what waits; a repair that works again only
 * offers to run things. What the person took off their list of these is in `removed` instead.
 */
function useWithOwn<T extends { count: number }>(waiting: T) {
  const { split } = usePutOffs();
  const { unread, reading, reread } = useForYouUnread();
  const { here: repairs, away: repairsAway } = split(useRepairs(), repairStanding);
  const open = repairs.filter((repair) => !repair.fixed).length;
  const { here: limits, away: limitsAway } = split(useReachedLimits(), limitStanding);
  const { here: pleas, away: pleasAway } = split(useWorkPleas(), pleaStanding);
  const { here: browsers, away: browsersAway } = split(useOpenBrowsers(), openBrowserStanding);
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
    goals.length +
    missed.length +
    repeats.length +
    suggestions.length +
    alone.length +
    offers.length +
    shares.count +
    reminders.due.length +
    unsent.length +
    mail.length +
    asked.length;
  return {
    ...waiting,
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
      goals: goalsAway,
    },
    count: waiting.count + own,
  };
}

/** What waits for the person, as For you lists it. */
export const useForYou = () => useWithOwn(useWaiting(useShell()));

/** For you's list, newest first: every waiting item, with the asks' own answered state. */
export const useWaitItems = () => useWithOwn(useItems(useShell(), needKind));
