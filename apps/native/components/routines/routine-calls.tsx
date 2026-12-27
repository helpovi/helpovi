import { useCallWords, useRoutineCalls, useRoutineWords } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Text } from "@novogent/ui-native/components/text";
import { View } from "react-native";

/**
 * What came in for a routine that a call or an event starts, the newest first, each with what became
 * of it and why it started nothing. The words of a call are never kept, so there are none to open.
 */
export function RoutineCalls({ botId, routineId }: { botId: string; routineId: string }) {
  const { t } = useTranslation();
  const words = useCallWords();
  const { moment } = useRoutineWords();
  const list = useRoutineCalls({ botId, routineId });
  if (list.failed)
    return (
      <View
        accessibilityLiveRegion="polite"
        className="flex-row flex-wrap items-center gap-x-3 gap-y-2"
      >
        <Text size="footnote" tone="ink-2" className="shrink">
          {t("routines.calls.failed")}
        </Text>
        <Button testID="retry-calls" size="sm" onPress={() => void list.reread()}>
          {t("common.retry")}
        </Button>
      </View>
    );
  if (!list.calls) return null;
  return (
    <View testID="routine-calls" className="gap-1">
      <Text size="footnote" strong accessibilityRole="header">
        {t("routines.calls.title")}
      </Text>
      {list.full ? (
        <Text size="footnote" tone="danger" accessibilityLiveRegion="polite">
          {t(list.waits ? "routines.calls.fullWaits" : "routines.calls.full")}
        </Text>
      ) : null}
      {list.calls.length === 0 ? (
        <Text size="footnote" tone="ink-2">
          {t("routines.calls.none")}
        </Text>
      ) : (
        <>
          {list.calls.map((call, index) => {
            const why = words.why(call);
            return (
              <View
                key={call.id}
                testID={`call-${call.outcome}`}
                accessible
                className={`gap-0.5 py-2 ${index > 0 ? "border-t border-line" : ""}`}
              >
                <View className="flex-row items-baseline justify-between gap-3">
                  <Text size="footnote" strong tone={why ? "ink-2" : "ink"} className="flex-1">
                    {words.result(call)}
                  </Text>
                  <Text size="caption" tone="ink-2" className="tabular-nums">
                    {moment(call.at)}
                  </Text>
                </View>
                <Text size="caption" tone="ink-2">
                  {[
                    words.event(call),
                    why,
                    call.times > 1 ? t("routines.calls.times", { count: call.times }) : null,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </Text>
              </View>
            );
          })}
          {list.more ? (
            <View className="items-start">
              <Button
                testID="all-calls"
                size="sm"
                accessibilityState={{ expanded: list.all }}
                onPress={() => list.setAll(!list.all)}
              >
                {t(list.all ? "routines.runs.showLess" : "routines.runs.showAll")}
              </Button>
            </View>
          ) : null}
          <Text size="caption" tone="ink-2">
            {t("routines.calls.note")}
          </Text>
        </>
      )}
    </View>
  );
}
