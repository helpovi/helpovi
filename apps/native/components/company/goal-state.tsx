import type { GoalStanding } from "@novogent/api/schemas/goal-state";
import { useGoalWords } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Text } from "@novogent/ui-native/components/text";
import { View } from "react-native";

const DOT = {
  onTrack: "bg-success",
  atRisk: "bg-warning",
  behind: "bg-danger",
  none: "border-[1.5px] border-ink-3",
} as const;

/** How a goal stands: a dot with its word, on a grey pill with `pill`, and whether its number is old. */
export function GoalStateMark({
  standing,
  pill = false,
}: {
  standing: GoalStanding;
  pill?: boolean;
}) {
  const { t } = useTranslation();
  const words = useGoalWords();
  return (
    <View
      testID={`goal-state-${standing.state ?? "none"}`}
      accessible
      className="shrink flex-row flex-wrap items-center gap-1.5"
    >
      <View
        className={`flex-row items-center gap-1.25 ${
          pill ? "min-h-6 rounded-full bg-fill-1 px-2.25" : ""
        }`}
      >
        <View className={`size-1.75 rounded-full ${DOT[standing.state ?? "none"]}`} />
        <Text size="caption" strong={pill}>
          {words.state(standing)}
        </Text>
      </View>
      {standing.old ? (
        <Text size="caption" tone="ink-2">
          {t("company.goals.old")}
        </Text>
      ) : null}
    </View>
  );
}
