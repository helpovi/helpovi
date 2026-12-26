import type { Bot } from "@novogent/api/schemas/bots";
import type { ListedRun } from "@novogent/api/schemas/routines";
import { useRecentRuns, waitingOn } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Segmented } from "@novogent/ui/components/segmented";
import { Select } from "@novogent/ui/components/select";
import { cn } from "@novogent/ui/lib/utils";
import { useState } from "react";

import { useTwoPanes } from "@/components/shell/browser";
import { EmptyState, ListSkeleton, LoadError } from "@/components/states";

import { type RunBot, RunDays, sameRun } from "./run-days";
import { RunFull, RunSheet } from "./run-sheet";

type Filter = "all" | "needs" | "failed";

/** A filter's name with how many runs it holds, when it holds any. */
const counted = (label: string, count: number) => (count > 0 ? `${label} · ${count}` : label);

/**
 * Every routine's runs on one page, newest first and by day: what each one found, which ones wait
 * on the person and which failed, filtered by those or by Bot. A run opens in full beside the list
 * where the window has room, else over it.
 */
export function RunsList({ bots }: { bots: Bot[] }) {
  const { t } = useTranslation();
  const split = useTwoPanes();
  const [filter, setFilter] = useState<Filter>("all");
  const [bot, setBot] = useState<string>("");
  const [open, setOpen] = useState<ListedRun | null>(null);
  const runs = useRecentRuns({ limit: 300 });
  const botOf = (id: string): RunBot =>
    bots.find((each) => each.id === id) ?? { id, name: id, isDefault: false, hue: null };

  if (runs.isPending) return <ListSkeleton rows={4} />;
  if (runs.isError) {
    return <LoadError message={t("routines.runs.loadError")} onRetry={() => void runs.refetch()} />;
  }
  const all = runs.data;
  const needs = all.filter((run) => waitingOn(run) > 0);
  const failed = all.filter((run) => run.outcome === "failed");
  const shown = (filter === "needs" ? needs : filter === "failed" ? failed : all).filter(
    (run) => !bot || run.botId === bot,
  );
  const withRuns = [...new Set(all.map((run) => run.botId))];
  // The list reads itself again while a run is open; it is told as it stands now.
  const live = open && (all.find((run) => sameRun(run) === sameRun(open)) ?? open);
  const beside = split ? ((live && shown.includes(live) ? live : shown[0]) ?? null) : null;

  return (
    <div className="space-y-4">
      <p className="px-1 text-footnote text-ink-2">{t("routines.runs.intro")}</p>
      <div className={cn("gap-2", split ? "flex items-center justify-between" : "grid")}>
        <Segmented
          legend={t("routines.runs.title")}
          value={filter}
          options={[
            { value: "all", label: t("routines.runs.all"), name: t("routines.runs.all") },
            {
              value: "needs",
              label: counted(t("routines.runs.needsYou"), needs.length),
              name: t("routines.runs.needsYou"),
            },
            {
              value: "failed",
              label: counted(t("routines.runs.failedFilter"), failed.length),
              name: t("routines.runs.failedFilter"),
            },
          ]}
          onChange={(next) => setFilter(next as Filter)}
        />
        {withRuns.length > 1 ? (
          <Select
            aria-label={t("routines.runs.botFilter")}
            value={bot}
            onValueChange={setBot}
            options={[
              { value: "", label: t("routines.runs.anyBot") },
              ...withRuns.map((id) => ({ value: id, label: botOf(id).name })),
            ]}
            className="w-full sm:w-56"
          />
        ) : null}
      </div>

      {shown.length === 0 ? (
        <EmptyState>
          {all.length === 0 ? t("routines.runs.nothingYet") : t("routines.runs.nothingHere")}
        </EmptyState>
      ) : (
        <div className={cn(split && "grid grid-cols-[24rem_minmax(0,1fr)] items-start gap-4")}>
          <RunDays runs={shown} botOf={botOf} current={beside} onOpen={setOpen} />
          {beside ? (
            <div data-run-beside className="sticky top-4 card px-6 py-5">
              <RunFull
                key={sameRun(beside)}
                run={beside}
                botName={botOf(beside.botId).name}
                heading
              />
            </div>
          ) : null}
        </div>
      )}
      {split ? null : (
        <RunSheet
          run={live}
          botName={live ? botOf(live.botId).name : ""}
          onClose={() => setOpen(null)}
        />
      )}
    </div>
  );
}
