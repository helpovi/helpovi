import type { GoalView } from "@novogent/api/schemas/goals";
import { useGoalStep, useLeaveGoal } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Icon } from "@novogent/ui-native/components/icon";
import { Text } from "@novogent/ui-native/components/text";
import { CircleAlert } from "lucide-react-native";
import { View } from "react-native";

import { useBotNames } from "@/components/company/rule-change";
import { go } from "@/lib/go";

/** Takes a goal over, or gives it back to the Bots. */
export function LeaveGoal({ goal, left }: { goal: { id: string; title: string }; left: boolean }) {
  const { t } = useTranslation();
  const { pending, leave } = useLeaveGoal(goal.id);
  const label = t(left ? "company.goals.step.giveBack" : "company.goals.step.leave");
  return (
    <Button
      testID={left ? "give-goal-back" : "leave-goal"}
      size="sm"
      busy={pending}
      accessibilityLabel={`${label}, ${goal.title}`}
      onPress={() => leave(!left)}
    >
      {label}
    </Button>
  );
}

/**
 * Who finds the goal's next step, at the foot of its figures: the Bot that looks for it, the date it
 * waits for, the person who took it over, or that nobody found one. A goal nobody said the good way
 * of has no such line, since nothing can tell that it is behind.
 */
export function GoalStep({ goal }: { goal: GoalView }) {
  const { t } = useTranslation();
  const { tone, title, detail, cardId } = useGoalStep()(goal, useBotNames());
  if (goal.kind === null) return null;
  const action = <LeaveGoal goal={goal} left={tone === "left"} />;
  if (tone === "stopped")
    return (
      <View
        testID="goal-step-stopped"
        className="flex-row items-start gap-3 rounded-2xl bg-warning-soft px-4 py-3"
      >
        <Icon icon={CircleAlert} tone="warning" />
        <View className="flex-1 items-start gap-2.5">
          <View className="gap-0.5">
            <Text size="subhead" strong>
              {title}
            </Text>
            <Text size="footnote" tone="ink-2">
              {detail}
            </Text>
          </View>
          {action}
        </View>
      </View>
    );
  return (
    <View
      testID={`goal-step-${tone}`}
      className="flex-row flex-wrap items-center gap-x-3 gap-y-2 border-t border-line pt-3.5"
    >
      <View className="min-w-40 flex-1">
        <Text size="footnote" tone={tone === "idle" ? "ink-2" : "ink"}>
          {title}
        </Text>
        {detail ? (
          <Text size="footnote" tone="ink-2">
            {detail}
          </Text>
        ) : null}
      </View>
      {cardId ? (
        <Button
          testID="open-goal-look"
          size="sm"
          variant="quiet"
          onPress={() => go(`/board/${cardId}`)}
        >
          {t("company.goals.step.open")}
        </Button>
      ) : null}
      {action}
    </View>
  );
}
