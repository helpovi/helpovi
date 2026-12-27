import type { Bot } from "@novogent/api/schemas/bots";
import type { ListedRun } from "@novogent/api/schemas/routines";
import { useRecentRuns, waitingOn } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { hueForBot } from "@novogent/tokens";
import { FilterPills } from "@novogent/ui-native/components/filter-pills";
import { Card } from "@novogent/ui-native/components/list";
import { Select } from "@novogent/ui-native/components/select";
import { EmptyState, ListSkeleton, LoadError } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { useState } from "react";
import { View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { useRoomy } from "@/lib/device";

import { type RunBot, RunDays, sameRun } from "./run-days";
import { RunFull, RunSheet } from "./run-sheet";

type Filter = "all" | "needs" | "failed";

const some = (count: number) => (count > 0 ? { count } : {});

/**
 * Every routine's runs, newest first and by day: what each one found, which ones wait on the person
 * and which failed, filtered by those or by Bot. A run opens in full beside the list where the
 * screen has room, else in a sheet.
 */
export function RunsList({ bots }: { bots: Bot[] }) {
  const { t } = useTranslation();
  const split = useRoomy();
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
  // The list reads itself again while a run is open; it is told as it stands now.
  const live = run && (all.find((each) => sameRun(each) === sameRun(run)) ?? run);
  const beside = split ? ((live && shown.includes(live) ? live : shown[0]) ?? null) : null;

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
        <View className={split ? "flex-row items-start gap-4" : "gap-4"}>
          <View className={split ? "w-96 gap-4" : "gap-4"}>
            <RunDays runs={shown} botOf={botOf} current={beside} onOpen={setRun} />
          </View>
          {beside ? (
            <Card className="flex-1 px-5 py-5">
              <RunFull
                key={sameRun(beside)}
                run={beside}
                botName={botOf(beside.botId).name}
                heading
              />
            </Card>
          ) : null}
        </View>
      )}

      {split ? null : (
        <RunSheet
          run={live}
          botName={live ? botOf(live.botId).name : ""}
          onGone={() => setRun(null)}
        />
      )}
    </View>
  );
}
