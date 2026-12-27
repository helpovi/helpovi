import { useLimitedRoutines, useRoutineWords, useSkipWaiting } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Text } from "@novogent/ui-native/components/text";
import { View } from "react-native";

import { useBotRights } from "@/components/bot-page/rights";

/**
 * The Bot's routines that wait for the same limit as the reply above them, each with the run it
 * would have made and a way to leave that run out. Only for whoever may give the Bot work.
 */
export function LimitedRoutines({ botId }: { botId: string }) {
  const { t } = useTranslation();
  const { may } = useBotRights(botId);
  const words = useRoutineWords();
  const skipping = useSkipWaiting();
  const routines = useLimitedRoutines(botId, may("assign"));
  if (!may("assign") || routines.length === 0) return null;
  return (
    <View testID="limited-routines" className="self-stretch">
      <Text size="footnote" tone="ink-2">
        {t("routines.waits.alsoLimited")}
      </Text>
      {routines.map((routine, index) => {
        const name = words.name(routine);
        const { dueAt = null, skip = false } = routine.waits ?? {};
        return (
          <View
            key={routine.id}
            className={`min-h-11 flex-row items-center gap-3 py-1.5 ${
              index === 0 ? "" : "border-t border-line"
            }`}
          >
            <View className="min-w-0 flex-1">
              <Text
                size="subhead"
                strong
                tone={skip ? "ink-2" : "ink"}
                numberOfLines={2}
                className={skip ? "line-through" : ""}
              >
                {name}
              </Text>
              {dueAt !== null ? (
                <Text
                  size="footnote"
                  tone="ink-2"
                  className={`tabular-nums ${skip ? "line-through" : ""}`}
                >
                  {words.moment(dueAt)}
                </Text>
              ) : null}
            </View>
            <Button
              size="sm"
              testID={skip ? "keep-run" : "skip-run"}
              accessibilityLabel={t(skip ? "routines.waits.keepFor" : "routines.waits.skipFor", {
                routine: name,
              })}
              busy={skipping.pending(routine)}
              onPress={() => skipping.set(routine, !skip)}
            >
              {t(skip ? "routines.waits.keep" : "routines.waits.skip")}
            </Button>
          </View>
        );
      })}
    </View>
  );
}
