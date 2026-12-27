import type { Routine } from "@novogent/api/schemas/routines";
import type { useRoutineTrial } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Icon } from "@novogent/ui-native/components/icon";
import { Card } from "@novogent/ui-native/components/list";
import { Text } from "@novogent/ui-native/components/text";
import { ChevronDown, ChevronUp } from "lucide-react-native";
import { useState } from "react";
import { Pressable, View } from "react-native";

import { Markdown } from "@/components/chat/markdown";

/**
 * What a routine's trial would have done: its messages with their words, what else it would have
 * changed, the steps it could not try and its result, with the way to turn the routine on.
 */
export function TrialCard({
  routine,
  trying,
  onTurnOn,
}: {
  routine: Routine;
  trying: ReturnType<typeof useRoutineTrial>;
  onTurnOn: () => void;
}) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const { trial, sends, changes, untried } = trying;
  if (!trial) return null;
  const running = trial.status === "running";
  const headline = running
    ? t("routines.trial.running")
    : trial.status === "failed"
      ? t("routines.trial.failed")
      : sends.length > 0
        ? t("routines.trial.wouldSend", { count: sends.length })
        : t("routines.trial.wouldSendNothing");
  const note = running
    ? trial.twice
      ? t("routines.trial.runningTwice", { run: trial.runs + 1 })
      : t("routines.trial.runningNote")
    : trial.status === "failed"
      ? trial.reason
        ? t("routines.failing.reason", { reason: trial.reason })
        : t("routines.trial.failedNote")
      : t("routines.trial.doneNote");
  return (
    <View testID={`trial-${trial.status}`}>
      <Card className="gap-3 px-4 py-3.5">
        <View accessibilityLiveRegion="polite" className="gap-0.5">
          <Text strong accessibilityRole="header">
            {headline}
          </Text>
          <Text size="footnote" tone="ink-2">
            {note}
          </Text>
        </View>
        {sends.map(({ to, words }, at) => (
          <View
            key={at}
            testID={`trial-send-${at + 1}`}
            className="gap-1 rounded-lg bg-fill-1 px-3.5 py-3"
          >
            <Text size="footnote" strong>
              {t("routines.trial.to", { to })}
            </Text>
            <Text size="footnote" selectable>
              {words}
            </Text>
          </View>
        ))}
        {running ? null : (
          <>
            <Lines label={t("routines.trial.changes")} name="changes" lines={changes} />
            <Lines label={t("routines.trial.untried")} name="untried" lines={untried} />
          </>
        )}
        {trial.output ? (
          <View>
            <Pressable
              testID="trial-result"
              accessibilityRole="button"
              accessibilityLabel={t("routines.trial.result")}
              accessibilityState={{ expanded: open }}
              onPress={() => setOpen((was) => !was)}
              className="min-h-11 flex-row items-center justify-between gap-3"
            >
              <Text size="footnote" tone="ink-2" strong className="shrink">
                {t("routines.trial.result")}
              </Text>
              <Icon icon={open ? ChevronUp : ChevronDown} size={16} tone="ink-3" />
            </Pressable>
            {open ? <Markdown text={trial.output} at={trial.startedAt} /> : null}
          </View>
        ) : trial.quiet ? (
          <Text testID="trial-quiet" size="footnote" tone="ink-2">
            {t("routines.runs.quietLine")}
          </Text>
        ) : null}
        <View className="flex-row flex-wrap gap-2">
          {running ? null : (
            <>
              {routine.status === "paused" ? (
                <Button testID="trial-turn-on" variant="primary" onPress={onTurnOn}>
                  {t("routines.trial.turnOn")}
                </Button>
              ) : null}
              <Button testID="trial-again" busy={trying.starting} onPress={trying.start}>
                {t("routines.trial.again")}
              </Button>
            </>
          )}
          <Button testID="trial-close" busy={trying.ending} onPress={trying.end}>
            {t(running ? "routines.trial.stop" : "routines.trial.close")}
          </Button>
        </View>
      </Card>
    </View>
  );
}

function Lines({ label, name, lines }: { label: string; name: string; lines: string[] }) {
  if (lines.length === 0) return null;
  return (
    <View testID={`trial-${name}`} className="gap-0.5">
      <Text size="footnote" strong>
        {label}
      </Text>
      {lines.map((line, at) => (
        <Text key={at} size="footnote" tone="ink-2">
          {line}
        </Text>
      ))}
    </View>
  );
}
