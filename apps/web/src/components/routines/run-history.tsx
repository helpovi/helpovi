import type { ListedRun, Routine } from "@novogent/api/schemas/routines";
import { runsOf, useRoutineRuns, useRoutineWords, useRunTally } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { cn } from "@novogent/ui/lib/utils";
import { useState, type ReactNode } from "react";

import { EmptyState, ListSkeleton, LoadError } from "@/components/states";
import { useBotOf } from "@novogent/core/queries";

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
  const label =
    recent.length > 0
      ? t("routines.detail.lastRuns", { count: recent.length })
      : t("routines.detail.runs");
  return (
    <Tile label={label}>
      {runs.isError ? (
        <span className="text-caption text-ink-2 compact:text-footnote">
          {t("routines.runs.loadError")}
        </span>
      ) : runs.isSuccess && recent.length === 0 ? (
        <span className="text-caption text-ink-3 compact:text-footnote">
          {t("routines.runs.none")}
        </span>
      ) : (
        <>
          <span
            role={runs.isSuccess ? "img" : undefined}
            aria-label={runs.isSuccess ? words : undefined}
            className="flex h-5.5 items-end gap-0.75"
          >
            {Array.from({ length: STRIP }, (_, slot) => {
              const run = recent[slot - (STRIP - recent.length)];
              return (
                <span
                  key={slot}
                  className={cn(
                    "flex-1 rounded-sm",
                    run ? LOOK[run.outcome].bar : runs.isPending ? "h-2/5 bg-fill-2" : null,
                  )}
                />
              );
            })}
          </span>
          {/* The line keeps its place while the runs load, so the page under it does not move. */}
          {words || (runs.isPending && routine.lastRun) ? (
            <span className="truncate text-caption text-ink-2 compact:text-footnote">
              {words || "\u00a0"}
            </span>
          ) : null}
        </>
      )}
    </Tile>
  );
}

/** A grey tile of a routine's page: a small label over what it says. */
export function Tile({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1 rounded-xl bg-fill-1 px-4 py-3.5", className)}>
      <span className="truncate text-caption text-ink-3 compact:text-footnote">{label}</span>
      {children}
    </div>
  );
}

/** A routine's newest runs by day, as the list of every routine's runs shows them. */
export function RunHistory({
  routine,
  botId,
  fast,
}: {
  routine: Routine;
  botId: string;
  /** Read again every few seconds: a run was just started. */
  fast: boolean;
}) {
  const { t } = useTranslation();
  const words = useRoutineWords();
  const runs = useRoutineRuns(routine, botId, fast);
  const [open, setOpen] = useState<ListedRun | null>(null);
  const { name: botName } = useBotOf(botId);

  if (runs.isPending) return <ListSkeleton rows={2} />;
  if (runs.isError) {
    return (
      <LoadError
        botId={botId}
        message={t("routines.runs.loadError")}
        onRetry={() => void runs.refetch()}
      />
    );
  }
  if (runs.data.length === 0) {
    return (
      <EmptyState quiet className="rounded-xl bg-fill-1 py-6">
        {routine.nextRunAt !== null
          ? t("routines.runs.first", { when: words.momentOf(routine, routine.nextRunAt) })
          : t("routines.runs.none")}
      </EmptyState>
    );
  }
  const listed = runsOf(routine, words.name(routine), runs.data);
  return (
    <>
      <RunDays runs={listed} onOpen={setOpen} />
      <RunSheet
        run={open && (listed.find((run) => run.id === open.id) ?? open)}
        botName={botName}
        own
        onClose={() => setOpen(null)}
      />
    </>
  );
}
