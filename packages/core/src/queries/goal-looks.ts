import type { GoalView, StalledGoal } from "@novogent/api/schemas/goals";
import { useTranslation } from "@novogent/i18n";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

import { dateFormat, rosterWords } from "../index.ts";
import { useApi } from "./api.ts";
import { useTakeGoals } from "./goals.ts";
import { useAccessStatus } from "./settings.ts";

const NONE: StalledGoal[] = [];

/** The goals no Bot found a next step for, the longest first; empty for anyone but an owner. */
export function useStalledGoals(): StalledGoal[] {
  const { orpc } = useApi();
  const { owner } = useAccessStatus();
  const list = useQuery({
    ...orpc.goals.stalled.queryOptions(),
    enabled: owner,
    meta: { ownErrorState: true },
  });
  return list.data ?? NONE;
}

/** Takes a goal over so that no Bot looks for its next step, or gives it back. */
export function useLeaveGoal(id: string) {
  const { t } = useTranslation();
  const { client, tell } = useApi();
  const take = useTakeGoals();
  const change = useMutation({
    mutationFn: (left: boolean) => client.goals.leave({ id, left }),
    onSuccess: (next, left) => {
      take(next);
      tell({ text: t(left ? "company.goals.step.leftToast" : "company.goals.step.backToast") });
    },
    onError: () => tell({ tone: "error", text: t("company.goals.step.failed") }),
  });
  return { pending: change.isPending, leave: (left: boolean) => change.mutate(left) };
}

/** Who finds a goal's next step now, in words. */
export interface GoalStepLine {
  tone: "stopped" | "left" | "looking" | "needs" | "waits" | "idle";
  title: string;
  detail: string | null;
  /** The card of the look under way, for a reader who may open it. */
  cardId: string | null;
}

/** The words for {@link GoalStepLine}; `botName` names a Bot as the client does. */
export function useGoalStep(): (
  goal: Pick<GoalView, "drive">,
  botName: (id: string) => string,
) => GoalStepLine {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage ?? i18n.language;
  return useMemo(() => {
    const words = rosterWords((key, values) => t(key, values ?? {}), language);
    const day = dateFormat(language, { day: "numeric", month: "long" });
    return ({ drive }, botName) => {
      const line = (
        tone: GoalStepLine["tone"],
        title: string,
        detail: string | null = null,
        cardId: string | null = null,
      ): GoalStepLine => ({ tone, title, detail, cardId });
      if (drive?.left)
        return line(
          "left",
          t("company.goals.step.left", {
            name: drive.left.by,
            time: words.time(drive.left.at, Date.now()),
          }),
        );
      if (drive?.look) {
        const { botId, cardId, needsPerson } = drive.look;
        // Only who may open the card can give what it needs.
        if (needsPerson && botId && cardId)
          return line(
            "needs",
            t("company.goals.step.needs", { bot: botName(botId) }),
            null,
            cardId,
          );
        const title = botId
          ? t("company.goals.step.looking", { bot: botName(botId) })
          : t("company.goals.step.lookingSomebody");
        return line("looking", title, null, cardId);
      }
      if (drive?.stoppedAt)
        return line(
          "stopped",
          t("company.goals.step.stopped"),
          t("company.goals.step.stoppedText"),
        );
      if (drive?.wait)
        return line(
          "waits",
          t("company.goals.step.waits", { date: day.format(drive.wait.until) }),
          drive.wait.reason,
        );
      return line("idle", t("company.goals.step.idle"));
    };
  }, [t, language]);
}
