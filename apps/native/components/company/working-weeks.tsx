import { useWorkingWeeks } from "@novogent/core/queries";
import { ListGroup, Row } from "@novogent/ui-native/components/list";
import { Text } from "@novogent/ui-native/components/text";
import { View } from "react-native";

import { SpendBars } from "@/components/company/budget";

/**
 * Whether a Bot asks less and finishes more, week by week, or all Bots together without `botId`.
 * Only owners see it, and only once there is something to count.
 */
export function WorkingWeeks({ botId }: { botId?: string }) {
  const weeks = useWorkingWeeks(botId);
  if (!weeks) return null;
  return (
    <View testID={`working-weeks-${botId ?? "all"}`}>
      <ListGroup title={weeks.title} footer={weeks.footer}>
        {weeks.lines.map(({ line, title, now, last, top, label, bars }) => (
          <Row
            key={line}
            testID={`weeks-${line}`}
            title={title}
            subtitle={last ?? undefined}
            trailing={
              <View className="flex-row items-center gap-3">
                <View className="w-16">
                  <SpendBars days={bars} top={top} label={label} height={28} />
                </View>
                <View className="min-w-6 items-end">
                  <Text strong className="tabular-nums">
                    {now}
                  </Text>
                </View>
              </View>
            }
          />
        ))}
      </ListGroup>
    </View>
  );
}
