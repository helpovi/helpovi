import { useAskOwner } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Text } from "@novogent/ui-native/components/text";
import { View } from "react-native";

/** Asks the owners to let a stopped Bot go on, one item however many ask; nothing for an owner. */
export function AskOwner({ botId, everyBot = false }: { botId: string; everyBot?: boolean }) {
  const { t } = useTranslation();
  const asking = useAskOwner(botId, everyBot);
  if (!asking) return null;
  if (asking.asked)
    return (
      <Text testID="asked-owner" size="footnote" tone="ink-2" accessibilityLiveRegion="polite">
        {t("chat.held.asked")}
      </Text>
    );
  return (
    <View className="items-start">
      <Button size="sm" testID="ask-owner" busy={asking.asking} onPress={asking.ask}>
        {t("chat.held.ask")}
      </Button>
    </View>
  );
}
