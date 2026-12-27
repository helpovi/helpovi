import { useModelSourceLine } from "@novogent/core/queries";
import { Text } from "@novogent/ui-native/components/text";

/** Under a Bot's model: whether it is the Bot's own, its team's or the workspace's. */
export function ModelSource({ botId, isDefault }: { botId: string; isDefault: boolean }) {
  const line = useModelSourceLine(botId);
  // Its place is kept while it is read, or the whole page would move down under the person's finger.
  // A default Bot is usually the main one, which has no such line.
  if (line === undefined && !isDefault)
    return (
      <Text size="footnote" accessible={false} importantForAccessibility="no-hide-descendants">
        {" "}
      </Text>
    );
  return line ? (
    <Text testID="model-source" size="footnote" tone="ink-2" className="max-w-80">
      {line}
    </Text>
  ) : null;
}
