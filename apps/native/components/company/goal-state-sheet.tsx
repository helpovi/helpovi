import type { GoalView } from "@novogent/api/schemas/goals";
import { useMarkGoal } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Field } from "@novogent/ui-native/components/field";
import { Segmented } from "@novogent/ui-native/components/segmented";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { Text } from "@novogent/ui-native/components/text";
import { View } from "react-native";

import { GoalStateMark } from "@/components/company/goal-state";
import { useRosterWords } from "@/components/roster/words";

/**
 * A goal's state under its figures: the mark, who set it by hand with their note, and the button
 * that sets it; for a goal nobody said the good way of, the way to say it.
 */
export function GoalStateLine({
  goal,
  onMark,
  onEdit,
}: {
  goal: GoalView;
  onMark: () => void;
  onEdit: () => void;
}) {
  const { t } = useTranslation();
  const { time } = useRosterWords();
  const { standing, hand } = goal;
  return (
    <View className="gap-2 border-t border-line pt-3.5">
      <View className="flex-row flex-wrap items-center gap-x-3 gap-y-2">
        <View className="min-w-40 flex-1">
          {standing ? (
            <GoalStateMark standing={standing} pill />
          ) : (
            <Text size="footnote" tone="ink-2">
              {t("company.goals.unsaid")}
            </Text>
          )}
        </View>
        {goal.kind === null ? (
          <Button testID="say-goal-kind" size="sm" onPress={onEdit}>
            {t("company.goals.say")}
          </Button>
        ) : null}
        <Button testID="mark-goal" size="sm" onPress={onMark}>
          {t("company.goals.hand.action")}
        </Button>
      </View>
      {hand ? (
        <View testID="goal-hand">
          <Text size="footnote" selectable>
            {hand.note}
          </Text>
          <Text size="caption" tone="ink-2">
            {hand.by
              ? t("company.goals.hand.by", { name: hand.by, time: time(hand.at, Date.now()) })
              : t("company.goals.hand.byNobody", { time: time(hand.at, Date.now()) })}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

/** Gives a goal a state by hand with why, or lets its number decide again. */
export function GoalStateSheet({
  goal,
  open,
  onOpenChange,
}: {
  goal: GoalView;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { t } = useTranslation();
  const form = useMarkGoal({ goal, onDone: () => onOpenChange(false) });
  return (
    <Sheet
      open={open}
      onClose={() => onOpenChange(false)}
      title={t("company.goals.hand.title")}
      footer={
        <View className="gap-2">
          <Button
            testID="save-goal-state"
            variant="primary"
            size="lg"
            disabled={!form.ready}
            busy={form.saving}
            onPress={form.save}
          >
            {t("company.goals.hand.save")}
          </Button>
          {goal.hand ? (
            <Button testID="clear-goal-state" size="lg" disabled={form.saving} onPress={form.clear}>
              {t("company.goals.hand.clear")}
            </Button>
          ) : null}
        </View>
      }
    >
      <View className="gap-5 px-5">
        <Text size="subhead" tone="ink-2">
          {t("company.goals.hand.explain")}
        </Text>
        <Segmented
          legend={t("company.goals.hand.state")}
          value={form.state}
          onChange={form.setState}
          options={(["onTrack", "atRisk", "behind"] as const).map((value) => ({
            value,
            label: t(`company.goals.state.${value}`),
          }))}
        />
        <Field
          testID="goal-note"
          label={t("company.goals.hand.note")}
          hint={t("company.goals.hand.noteHint")}
          maxLength={300}
          multiline
          value={form.note}
          onChangeText={form.setNote}
        />
      </View>
    </Sheet>
  );
}
