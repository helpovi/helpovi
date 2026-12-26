import type { StalledGoal } from "@novogent/api/schemas/goals";
import { stalledGoalStanding } from "@novogent/core";
import { useTranslation } from "@novogent/i18n";
import { buttonVariants } from "@novogent/ui/components/button";
import { Link } from "@tanstack/react-router";
import { CircleAlert } from "lucide-react";

import { LeaveGoal } from "@/components/company/goal-drive";
import { Notice } from "@/components/states";

import { RemoveItem } from "./put-off";

/** The goals no Bot found a next step for, one card each. */
export function StalledGoals({ goals }: { goals: readonly StalledGoal[] }) {
  if (goals.length === 0) return null;
  return (
    <ul id="for-you-goals" className="flex flex-col gap-3">
      {goals.map((goal) => (
        <li key={goal.goalId}>
          <StalledGoalCard goal={goal} />
        </li>
      ))}
    </ul>
  );
}

/** A removed one, named by its goal. */
export function StalledGoalTitle({ goal }: { goal: StalledGoal }) {
  return useTranslation().t("company.goals.step.stoppedOf", { goal: goal.title });
}

function StalledGoalCard({ goal }: { goal: StalledGoal }) {
  const { t } = useTranslation();
  return (
    <Notice tone="warning" icon={<CircleAlert />} data-stalled-goal={goal.goalId}>
      <h2 className="font-medium break-words">
        <StalledGoalTitle goal={goal} />
      </h2>
      <p className="mt-0.5 text-ink-2">{t("company.goals.step.stoppedText")}</p>
      <div className="mt-2.5 flex flex-wrap gap-2">
        <Link
          to="/company/goals"
          search={{ goal: goal.goalId }}
          data-action="open-goal"
          className={buttonVariants({ size: "sm" })}
        >
          {t("company.goals.step.openGoal")}
        </Link>
        <LeaveGoal goal={{ id: goal.goalId, title: goal.title }} left={false} />
        <RemoveItem size="sm" standing={stalledGoalStanding(goal)} />
      </div>
    </Notice>
  );
}
