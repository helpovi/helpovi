import {
  type Starter,
  STARTER_LABEL_MAX,
  STARTER_MESSAGE_MAX,
} from "@novogent/api/schemas/starters";
import { editStarter, halfWritten, starterRows } from "@novogent/core";
import { useTranslation } from "@novogent/i18n";
import { Field } from "@novogent/ui-native/components/field";
import { Text } from "@novogent/ui-native/components/text";
import { View } from "react-native";

/** The ways to start a chat with the Bot: three buttons, each with the message it puts in the box. */
export function StartersField({
  starters,
  onChange,
  disabled = false,
}: {
  starters: readonly Starter[];
  onChange: (starters: Starter[]) => void;
  disabled?: boolean;
}) {
  const { t } = useTranslation();
  const noteOf = (starter: Starter) => {
    if (halfWritten(starter)) return t("botEditor.starters.half");
    if (!starter.needs || !starter.label) return undefined;
    return starter.needs === "mail" || starter.needs === "calendar"
      ? t(`botEditor.starters.needs.${starter.needs}`)
      : t("botEditor.starters.needs.other", { name: starter.needs });
  };
  return (
    <View testID="starters" className="gap-4">
      <View className="gap-1">
        <Text size="subhead" strong accessibilityRole="header">
          {t("botEditor.starters.title")}
        </Text>
        <Text size="footnote" tone="ink-2">
          {t("botEditor.starters.hint")}
        </Text>
      </View>
      {starterRows(starters).map((starter, row) => {
        const number = row + 1;
        return (
          // The rows have fixed places, and a row's own text changes as it is written.
          <View key={row} className="gap-3">
            <Field
              testID={`starter-label-${number}`}
              label={t("botEditor.starters.label", { number })}
              editable={!disabled}
              value={starter.label}
              onChangeText={(label) => onChange(editStarter(starters, row, { label }))}
              placeholder={t("botEditor.starters.labelPlaceholder")}
              maxLength={STARTER_LABEL_MAX}
              autoComplete="off"
            />
            <Field
              testID={`starter-message-${number}`}
              label={t("botEditor.starters.message", { number })}
              hint={noteOf(starter)}
              editable={!disabled}
              value={starter.message}
              onChangeText={(message) => onChange(editStarter(starters, row, { message }))}
              placeholder={t("botEditor.starters.messagePlaceholder")}
              maxLength={STARTER_MESSAGE_MAX}
              multiline
            />
          </View>
        );
      })}
    </View>
  );
}
