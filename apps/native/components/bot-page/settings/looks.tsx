import { useLooking } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { ListGroup } from "@novogent/ui-native/components/list";
import { Switch } from "@novogent/ui-native/components/switch";
import { Text } from "@novogent/ui-native/components/text";
import { View } from "react-native";

/** Whether the Bot looks at its finished documents before it hands them over. */
export function LooksSetting({ botId }: { botId: string }) {
  const { t } = useTranslation();
  const { on, busy, change } = useLooking(botId);
  if (on === null) return null;
  const name = t("botSettings.looks");
  const note = t("botSettings.looksNote");
  return (
    <ListGroup>
      <View testID="setting-look_at_documents" className="flex-row items-center gap-4 px-4 py-3">
        <View className="flex-1">
          <Text size="subhead">{name}</Text>
          <Text size="footnote" tone="ink-2">
            {note}
          </Text>
        </View>
        <Switch checked={on} onCheckedChange={change} label={`${name}, ${note}`} busy={busy} />
      </View>
    </ListGroup>
  );
}
