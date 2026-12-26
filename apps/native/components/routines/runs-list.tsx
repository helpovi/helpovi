import type { Bot } from "@novogent/api/schemas/bots";
import type { ListedRun } from "@novogent/api/schemas/routines";
import { useRecentRuns, waitingOn } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { hueForBot } from "@novogent/tokens";
import { FilterPills } from "@novogent/ui-native/components/filter-pills";
import { Select } from "@novogent/ui-native/components/select";
import { EmptyState, ListSkeleton, LoadError } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { useState } from "react";
import { View } from "react-native";

import { BotFace } from "@/components/bot-face";

import { type RunBot, RunDays, sameRun } from "./run-days";
import { RunSheet } from "./run-sheet";

type Filter = "all" | "needs" | "failed";

const some = (count: number) => (count > 0 ? { count } : {});

/**
 * Every routine's runs, newest first and by day: what each one found, which ones wait on the person
 * and which failed, filtered by those or by Bot. A run opens in full in a sheet.
 */
export function RunsList({ bots }: { bots: Bot[] }) {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<Filter>("all");
  const [bot, setBot] = useState("");
  const [run, setRun] = useState<ListedRun | null>(null);
  const runs = useRecentRuns({ limit: 300 });
  const botOf = (id: string): RunBot =>
    bots.find((each) => each.id === id) ?? { id, name: id, isDefault: false, hue: null };

  if (runs.isPending) return <ListSkeleton rows={4} />;
  if (runs.isError)
    return <LoadError message={t("routines.runs.loadError")} onRetry={() => void runs.refetch()} />;
  const all = runs.data;
  const needs = all.filter((each) => waitingOn(each) > 0);
  const failed = all.filter((each) => each.outcome === "failed");
  const shown = (filter === "needs" ? needs : filter === "failed" ? failed : all).filter(
    (each) => !bot || each.botId === bot,
  );
  const withRuns = [...new Set(all.map((each) => each.botId))];
  // The list reads itself again while the sheet is up; the open run is told as it stands now.
  const live = run && (all.find((each) => sameRun(each) === sameRun(run)) ?? run);

  return (
    <View className="gap-4">
      <Text size="footnote" tone="ink-2" className="px-1">
        {t("routines.runs.intro")}
      </Text>
      <View className="-mx-4">
        <FilterPills
          label={t("routines.runs.title")}
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: t("routines.runs.all") },
            {
              value: "needs",
              label: t("routines.runs.needsYou"),
              dot: "warning",
              ...some(needs.length),
            },
            {
              value: "failed",
              label: t("routines.runs.failedFilter"),
              dot: "danger",
              ...some(failed.length),
            },
          ]}
        />
      </View>
      {withRuns.length > 1 ? (
        <Select
          testID="runs-bot"
          label={t("routines.runs.botFilter")}
          value={bot}
          onChange={setBot}
          options={[
            { value: "", label: t("routines.runs.anyBot") },
            ...withRuns.map((id) => ({
              value: id,
              label: botOf(id).name,
              art: <BotFace botId={id} hue={hueForBot(botOf(id))} size={28} />,
            })),
          ]}
        />
      ) : null}

      {shown.length === 0 ? (
        <EmptyState
          title={all.length === 0 ? t("routines.runs.nothingYet") : t("routines.runs.nothingHere")}
        />
      ) : (
        <RunDays runs={shown} botOf={botOf} onOpen={setRun} />
      )}

      <RunSheet
        run={live}
        botName={live ? botOf(live.botId).name : ""}
        onGone={() => setRun(null)}
      />
    </View>
  );
}
