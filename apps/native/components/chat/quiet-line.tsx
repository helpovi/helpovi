import { Icon } from "@novogent/ui-native/components/icon";
import { Pressable } from "@novogent/ui-native/components/pressable";
import { Text } from "@novogent/ui-native/components/text";
import type { LucideIcon } from "lucide-react-native";
import { View } from "react-native";

const LINE = "min-h-11 max-w-full flex-row items-center gap-2 self-start";

/** A small grey line over or under a reply, with its icon; one with `onPress` opens what it tells of. */
export function QuietLine({
  icon,
  children,
  label,
  live = false,
  testID,
  onPress,
}: {
  icon: LucideIcon;
  children: string;
  /** What a screen reader hears in place of the words. */
  label?: string;
  /** Says a change of its words by itself. */
  live?: boolean;
  testID?: string;
  onPress?: () => void;
}) {
  const shown = (
    <>
      <Icon icon={icon} size={14} tone="ink-2" />
      <Text size="footnote" tone="ink-2" className="shrink">
        {children}
      </Text>
    </>
  );
  if (onPress)
    return (
      <Pressable
        testID={testID}
        accessibilityLabel={label ?? children}
        onPress={onPress}
        className={`${LINE} rounded-xl`}
      >
        {shown}
      </Pressable>
    );
  return (
    <View
      testID={testID}
      accessible
      accessibilityLabel={label ?? children}
      accessibilityLiveRegion={live ? "polite" : "none"}
      className={LINE}
    >
      {shown}
    </View>
  );
}
