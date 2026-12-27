import { useTranslation } from "@novogent/i18n";
import { Text } from "@novogent/ui-native/components/text";
import { ActivityIndicator, View } from "react-native";

/**
 * Over a message box whose message is getting its comments ready: says so while the box takes no
 * input. `focus` is not called: the phone would open the keyboard the press on Send closed.
 */
export function PreparingMarks({ on }: { on: boolean; focus?: () => void }) {
  const { t } = useTranslation();
  if (!on) return null;
  return (
    <View pointerEvents="none" className="absolute inset-x-0 bottom-full mb-2 items-center">
      <View className="flex-row items-center gap-2 rounded-full bg-elevated px-3.5 py-2 shadow-float">
        <ActivityIndicator size="small" />
        <Text size="footnote" tone="ink-2" accessibilityLiveRegion="polite">
          {t("files.marks.preparing")}
        </Text>
      </View>
    </View>
  );
}
