import { useWhen } from "@helpovi/core/queries";
import { Tile } from "@helpovi/ui-native/components/list";
import { Text } from "@helpovi/ui-native/components/text";
import type { LucideIcon } from "lucide-react-native";
import type { ReactNode } from "react";
import { Pressable, View } from "react-native";

import { go, type Path } from "@/lib/go";

/** A conversation in a list of ones that are only read: whose it is, its last time and a line. */
export function ConversationRow({
  id,
  path,
  icon,
  title,
  at,
  children,
}: {
  id: string;
  path: Path;
  icon: LucideIcon;
  title: string;
  at: number | null;
  /** The line under the title; stands inside a `Text`. */
  children: ReactNode;
}) {
  const when = useWhen();
  return (
    <Pressable
      testID={`conversation-${id}`}
      accessibilityRole="button"
      onPress={() => go(path)}
      className="min-h-14 flex-row items-center gap-3 px-4 py-2 active:bg-fill-2"
    >
      <Tile icon={icon} />
      <View className="flex-1">
        <View className="flex-row items-baseline gap-2">
          <Text size="subhead" strong numberOfLines={1} className="flex-1">
            {title}
          </Text>
          {at === null ? null : (
            <Text size="caption" tone="ink-2">
              {when.day(at)}
            </Text>
          )}
        </View>
        <Text size="footnote" tone="ink-2" numberOfLines={2}>
          {children}
        </Text>
      </View>
    </Pressable>
  );
}
