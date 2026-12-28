import type { StalledGoal } from "@helpovi/api/schemas/goals";
import { stalledGoalStanding } from "@helpovi/core";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { CircleAlert } from "lucide-react-native";

import { LeaveGoal } from "@/components/company/goal-drive";
import { go } from "@/lib/go";

import { NoticeCard } from "./notice-card";
import { RemoveItem } from "./put-off";

/** The goals no Bot found a next step for, one card each. */
export function StalledGoals({ goals }: { goals: readonly StalledGoal[] }) {
  return goals.map((goal) => <StalledGoalCard key={goal.goalId} goal={goal} />);
}

/** A removed one, named by its goal. */
export function StalledGoalTitle({ goal }: { goal: StalledGoal }) {
  return useTranslation().t("company.goals.step.stoppedOf", { goal: goal.title });
}

function StalledGoalCard({ goal }: { goal: StalledGoal }) {
  const { t } = useTranslation();
  return (
    <NoticeCard
      testID={`stalled-goal-${goal.goalId}`}
      tone="warning"
      icon={CircleAlert}
      title={t("company.goals.step.stoppedOf", { goal: goal.title })}
      lines={[t("company.goals.step.stoppedText")]}
      actions={
        <>
          <Button
            testID="open-goal"
            size="sm"
            onPress={() => go(`/company/goals?goal=${encodeURIComponent(goal.goalId)}`)}
          >
            {t("company.goals.step.openGoal")}
          </Button>
          <LeaveGoal goal={{ id: goal.goalId, title: goal.title }} left={false} />
          <RemoveItem size="sm" standing={stalledGoalStanding(goal)} />
        </>
      }
    />
  );
}
