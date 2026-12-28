import { useTranslation } from "@helpovi/i18n";
import { Text } from "@helpovi/ui-native/components/text";
import { View } from "react-native";

/** The line over the first message that came since the reader last had the conversation open. */
export function NewLine() {
  const { t } = useTranslation();
  return (
    <View testID="new-line" className="flex-row items-center gap-3 pb-3">
      <View className="h-px flex-1 bg-line-strong" />
      <View className="shrink rounded-full bg-highlight px-2.5 py-0.5">
        <Text size="caption" strong tone="highlight-ink">
          {t("chat.newMessages")}
        </Text>
      </View>
      <View className="h-px flex-1 bg-line-strong" />
    </View>
  );
}
