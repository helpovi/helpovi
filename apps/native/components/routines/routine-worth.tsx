import { useRoutineWorth } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Field } from "@novogent/ui-native/components/field";
import { Switch } from "@novogent/ui-native/components/switch";
import { Text } from "@novogent/ui-native/components/text";
import { View } from "react-native";

/**
 * What a person says of a routine's worth: that it is needed however quiet it stays, which keeps it
 * out of "Worth a look", and how long its job takes by hand, which gives their own estimate of the
 * time saved.
 */
export function RoutineWorth({ botId, routineId }: { botId: string; routineId: string }) {
  const { t } = useTranslation();
  const worth = useRoutineWorth(botId, routineId);
  if (!worth.ready) return null;
  return (
    <View testID="routine-worth" className="gap-4">
      <View className="min-h-11 flex-row items-center gap-3">
        <View className="flex-1">
          <Text size="subhead" strong>
            {t("routines.detail.worth.needed")}
          </Text>
          <Text size="footnote" tone="ink-2">
            {t("routines.detail.worth.neededNote")}
          </Text>
        </View>
        <Switch
          testID="worth-needed"
          checked={worth.needed}
          busy={worth.saving}
          label={t("routines.detail.worth.needed")}
          onCheckedChange={worth.setNeeded}
        />
      </View>
      <Field
        testID="by-hand"
        label={t("routines.detail.worth.byHand")}
        hint={worth.saved ?? t("routines.detail.worth.byHandNote")}
        error={worth.error ?? undefined}
        keyboardType="number-pad"
        autoComplete="off"
        value={worth.text}
        onChangeText={worth.setText}
        onBlur={worth.saveMinutes}
      />
    </View>
  );
}
