import type { StartsWhen } from "@novogent/api/schemas/routine-starts";
import type { Routine } from "@novogent/api/schemas/routines";
import { describeWhen } from "@novogent/core";
import { useRoutineWords } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Card } from "@novogent/ui-native/components/list";
import { Text } from "@novogent/ui-native/components/text";
import { View } from "react-native";

import { go } from "@/lib/go";

import { RoutineCalls } from "./routine-calls";

/** What a routine waits for at an app, how often it looks, whether it can, and what came in. */
export function RoutineStart({
  routine,
  startsWhen,
  botName,
}: {
  routine: Routine;
  startsWhen: StartsWhen;
  botName: string;
}) {
  const { t } = useTranslation();
  const words = useRoutineWords();
  const { startTrouble: trouble, waits, botId } = routine;
  return (
    <View testID={`routine-start-${startsWhen.kind}`} className="gap-1.5">
      <Text size="footnote" tone="ink-2" strong accessibilityRole="header" className="px-1">
        {t("routines.starts.detail.title")}
      </Text>
      <Card className="gap-3 px-4 py-3.5">
        <View className="gap-0.5">
          <Text strong>{words.schedule(routine)}</Text>
          {startsWhen.condition ? (
            <Text size="footnote" tone="ink-2">
              {t("routines.starts.detail.only", { condition: startsWhen.condition })}
            </Text>
          ) : null}
          <Text size="footnote" tone="ink-2">
            {`${t("routines.starts.looks")}: ${describeWhen(routine.schedule, words.words)}. ${t(
              "routines.starts.looksNote",
              { name: botName },
            )}`}
          </Text>
          <Text size="footnote" tone="ink-2">
            {`${t("routines.starts.detail.perHour", { count: startsWhen.perHour })} ${t(
              "routines.starts.detail.paused",
            )}`}
          </Text>
        </View>
        {/* A paused one says it at the top of the page already. */}
        {trouble && !waits ? (
          <View testID={`start-trouble-${trouble.cause}`} className="items-start gap-2">
            <Text size="footnote" tone="danger" accessibilityLiveRegion="polite">
              {t(`routines.starts.trouble.${trouble.cause}`)}
            </Text>
            <Button
              testID="start-connect"
              size="sm"
              onPress={() => go(`/bots/${botId}/connections`)}
            >
              {t("routines.starts.connect")}
            </Button>
          </View>
        ) : null}
        <RoutineCalls botId={botId} routineId={routine.id} />
      </Card>
    </View>
  );
}
