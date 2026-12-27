import type { ChoiceSet } from "@novogent/api/schemas/card-choices";
import { useChoiceWords, usePressChoice, useWhen } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Text } from "@novogent/ui-native/components/text";
import { View } from "react-native";

import { useBoardBots } from "./live";

/**
 * The choices a Bot put under its comment: each with what a press does in one line, before it is
 * pressed. A pressed one stays as who did it and when, with Undo; one the task moved past is off.
 */
export function CommentChoices({ cardId, set }: { cardId: string; set: ChoiceSet }) {
  const { t } = useTranslation();
  const { bots } = useBoardBots();
  const when = useWhen();
  const { press, undo } = usePressChoice(cardId);
  const { label, effect } = useChoiceWords(
    (botId) => bots.find((bot) => bot.id === botId)?.name ?? t("board.unknownBot"),
  );
  const busy = press.isPending || undo.isPending;
  const { pressed } = set;
  const chosen = pressed && set.options[pressed.index];
  if (pressed && chosen)
    return (
      <View testID="choice-pressed" className="mt-2 flex-row flex-wrap items-center gap-2">
        <Text
          size="footnote"
          tone="ink-2"
          accessibilityLiveRegion="polite"
          className="min-w-40 flex-1"
        >
          {t("work.choices.pressed", {
            choice: label(chosen),
            name: pressed.by ?? t("work.choices.somebody"),
            time: when.stamp(pressed.at),
          })}
        </Text>
        <Button testID="undo-choice" size="sm" disabled={busy} onPress={() => undo.mutate(set.id)}>
          {t("company.cards.undo")}
        </Button>
      </View>
    );
  return (
    <View className="mt-2 gap-2.5">
      {set.options.map((option, index) => (
        <View key={index} className="items-start gap-1">
          <Button
            testID={index === 0 ? "press-choice" : `press-choice-${index}`}
            accessibilityHint={effect(option)}
            disabled={busy || option.state !== "open"}
            onPress={() => press.mutate({ id: set.id, index })}
          >
            {label(option)}
          </Button>
          <Text size="footnote" tone="ink-2">
            {effect(option)}
          </Text>
        </View>
      ))}
    </View>
  );
}
