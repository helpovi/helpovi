import type { ListedRun, Routine } from "@novogent/api/schemas/routines";
import { runsOf, useRoutineRuns, useRoutineWords, useRunTally } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Card } from "@novogent/ui-native/components/list";
import { ListSkeleton, LoadError } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { type ReactNode, useState } from "react";
import { View } from "react-native";

import { LOOK, RunDays } from "./run-days";
import { RunSheet } from "./run-sheet";

// The strip of recent runs on a routine's page shows this many.
const STRIP = 8;
/**
 * The tile of a routine's last runs: one bar each, oldest to newest, a full green bar for a run
 * that found something, a short grey one for a quiet run and a full amber one for a failure.
 */
export function RunStrip({
  routine,
  botId,
  fast,
}: {
  routine: Routine;
  botId: string;
  fast: boolean;
}) {
  const { t } = useTranslation();
  const runs = useRoutineRuns(routine, botId, fast);
  const recent = (runs.data ?? []).slice(0, STRIP).reverse();
  const words = useRunTally()(recent);
  return (
    <Tile
      label={
        recent.length > 0
          ? t("routines.detail.lastRuns", { count: recent.length })
          : t("routines.detail.runs")
      }
    >
      {runs.isError || (runs.isSuccess && recent.length === 0) ? (
        <Text size="caption" tone="ink-2">
          {runs.isError ? t("routines.runs.loadError") : t("routines.runs.none")}
        </Text>
      ) : (
        <>
          <View className="h-5.5 flex-row items-end gap-0.75">
            {Array.from({ length: STRIP }, (_, slot) => {
              const run = recent[slot - (STRIP - recent.length)];
              return (
                <View
                  key={slot}
                  className={`flex-1 rounded-sm ${
                    run ? LOOK[run.outcome].bar : runs.isPending ? "h-2/5 bg-fill-2" : ""
                  }`}
                />
              );
            })}
          </View>
          {words ? (
            <Text size="caption" tone="ink-2">
              {words}
            </Text>
          ) : null}
        </>
      )}
    </Tile>
  );
}

/** A grey tile of a routine's page: a small label over what it says. */
export function Tile({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View className="grow gap-1 rounded-xl bg-fill-1 px-4 py-3">
      <Text size="caption" tone="ink-3">
        {label}
      </Text>
      {children}
    </View>
  );
}

/** A routine's newest runs by day, as the list of every routine's runs shows them. */
export function RunHistory({
  routine,
  botId,
  botName,
  fast,
}: {
  routine: Routine;
  botId: string;
  botName: string;
  /** Read again every few seconds: a run was just started. */
  fast: boolean;
}) {
  const { t } = useTranslation();
  const words = useRoutineWords();
  const runs = useRoutineRuns(routine, botId, fast);
  const [run, setRun] = useState<ListedRun | null>(null);

  if (runs.isPending) return <ListSkeleton rows={2} />;
  if (runs.isError)
    return <LoadError message={t("routines.runs.loadError")} onRetry={() => void runs.refetch()} />;
  if (runs.data.length === 0)
    return (
      <Card className="px-4 py-5">
        <Text size="subhead" tone="ink-2" className="text-center">
          {routine.nextRunAt !== null
            ? t("routines.runs.first", { when: words.momentOf(routine, routine.nextRunAt) })
            : t("routines.runs.none")}
        </Text>
      </Card>
    );
  const listed = runsOf(routine, words.name(routine), runs.data);
  return (
    <View className="gap-4">
      <RunDays runs={listed} onOpen={setRun} />
      <RunSheet
        run={run && (listed.find((each) => each.id === run.id) ?? run)}
        botName={botName}
        own
        onGone={() => setRun(null)}
      />
    </View>
  );
}
