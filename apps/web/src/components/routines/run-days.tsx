import type { Bot } from "@novogent/api/schemas/bots";
import type { ListedRun, RoutineRun } from "@novogent/api/schemas/routines";
import { readableLine, routineKey, timeHeader } from "@novogent/core";
import {
  rowsByDay,
  runAt,
  type RunListRow,
  useRoutineWords,
  useRunWords,
  waitingOn,
} from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { hueForBot } from "@novogent/tokens";
import { cn } from "@novogent/ui/lib/utils";
import { TriangleAlert } from "lucide-react";
import { useId } from "react";

import { BotFace } from "@/components/bot-face";

export type RunBot = Pick<Bot, "id" | "name" | "isDefault" | "hue">;

type Outcome = RoutineRun["outcome"];

/** How each outcome reads: its words and the colour of its dot and bar. */
export const LOOK: Record<Outcome, { label: string; dot: string; bar: string }> = {
  running: {
    label: "routines.runs.runningStatus",
    dot: "animate-pulse bg-success",
    bar: "h-full animate-pulse bg-success",
  },
  ok: { label: "routines.runs.ok", dot: "bg-success", bar: "h-full bg-success" },
  failed: { label: "routines.runs.failedStatus", dot: "bg-warning", bar: "h-full bg-warning" },
  quiet: {
    label: "routines.runs.quietStatus",
    dot: "border-[1.5px] border-ink-3",
    bar: "h-2/5 bg-line",
  },
  skipped: {
    label: "routines.runs.skippedStatus",
    dot: "border-[1.5px] border-ink-3",
    bar: "h-2/5 bg-line",
  },
  missed: {
    label: "routines.runs.missedStatus",
    dot: "border-[1.5px] border-warning",
    bar: "h-2/5 bg-warning",
  },
  stopped: { label: "routines.runs.stoppedStatus", dot: "bg-ink-3", bar: "h-full bg-fill-3" },
  cut: { label: "routines.runs.cutStatus", dot: "bg-warning", bar: "h-2/5 bg-success" },
  undelivered: {
    label: "routines.runs.undeliveredStatus",
    dot: "bg-warning",
    bar: "h-full bg-success",
  },
  unchecked: {
    label: "routines.runs.uncheckedStatus",
    dot: "border-[1.5px] border-warning",
    bar: "h-2/5 bg-warning",
  },
  unknown: {
    label: "routines.runs.unknownStatus",
    dot: "border-[1.5px] border-ink-3",
    bar: "h-full bg-fill-3",
  },
};

/** Runs by day, newest first: a card for each day and a row for each run, which opens in full. */
export function RunDays({
  runs,
  botOf,
  current,
  onOpen,
}: {
  runs: readonly ListedRun[];
  /** Whose runs they are; left out on a routine's own page. */
  botOf?: (id: string) => RunBot;
  /** The run read beside the list. */
  current?: ListedRun | null;
  onOpen: (run: ListedRun) => void;
}) {
  const { t, i18n } = useTranslation();
  const id = useId();
  const now = Date.now();
  const Heading = botOf ? "h2" : "h4";
  return (
    <div className="space-y-4">
      {rowsByDay(runs).map((group) => (
        <section key={group.day} aria-labelledby={`${id}-${group.day}`} className="space-y-2">
          <Heading id={`${id}-${group.day}`} className="px-1 text-footnote font-medium text-ink-2">
            {
              timeHeader(group.at, now, i18n.language, {
                today: t("chat.today"),
                yesterday: t("chat.yesterday"),
              }).day
            }
          </Heading>
          <ol className={cn("overflow-hidden", botOf ? "card" : "rounded-xl bg-fill-1")}>
            {group.rows.map((row) => {
              const run = row.kind === "run" ? row.run : row.runs[0];
              if (!run) return null;
              return (
                <li key={sameRun(run)} className="not-first:separator-t">
                  <RunRow
                    row={row}
                    run={run}
                    bot={botOf?.(run.botId)}
                    current={current != null && sameRun(current) === sameRun(run)}
                    onOpen={() => onOpen(run)}
                  />
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}

/** What tells one run from every other Bot's. */
export const sameRun = (run: ListedRun) => `${routineKey(run.botId, run.routineId)}:${run.id}`;

function RunRow({
  row,
  run,
  bot,
  current,
  onOpen,
}: {
  row: RunListRow;
  run: ListedRun;
  /** Whose run it is; left out on the routine's own page, where the outcome names the row. */
  bot?: RunBot;
  current: boolean;
  onOpen: () => void;
}) {
  const { t } = useTranslation();
  const says = useRunWords();
  const words = useRoutineWords();
  const at = runAt(run);
  const time = words.clockOfRun(run);
  const quiet = row.kind !== "run";
  const waiting = waitingOn(run);
  const look = LOOK[run.outcome];
  const status = bot ? says.status(run) : null;
  const line = [
    says.wentOn(run),
    // Its status word already says all there is of a run under way or without a result.
    run.output
      ? readableLine(run.output)
      : run.outcome === "running" || run.outcome === "unknown"
        ? null
        : says.instead(run, row.kind === "run" ? 1 : row.runs.length),
    says.late(run),
  ]
    .filter(Boolean)
    .join(" · ");
  return (
    <button
      type="button"
      data-run={run.id}
      aria-current={current || undefined}
      onClick={onOpen}
      className={cn(
        "flex min-h-14 w-full items-start gap-3 px-4 py-3 text-start transition-colors duration-100 hover:bg-fill-1",
        current && "bg-fill-1",
      )}
    >
      {bot ? (
        <BotFace botId={bot.id} hue={hueForBot(bot)} size={28} />
      ) : (
        <span aria-hidden className={cn("mt-1.5 size-2 flex-none rounded-full", look.dot)} />
      )}
      <span className={cn("min-w-0 flex-1", quiet && "text-ink-2")}>
        <span className="flex items-baseline gap-2">
          <span className="min-w-0 truncate text-subhead font-medium">
            {bot ? run.routine : t(run.refused ? "routines.runs.refusedStatus" : look.label)}
          </span>
          {bot ? (
            <span className="hidden flex-none truncate text-footnote text-ink-2 min-[480px]:inline">
              {bot.name}
            </span>
          ) : null}
          <time
            dateTime={new Date(at).toISOString()}
            className="ms-auto flex-none text-footnote text-ink-2 tabular-nums"
          >
            {time}
          </time>
        </span>
        {status || line ? (
          <span className="mt-0.5 flex items-start gap-1.5 text-footnote text-ink-2">
            {bot && run.outcome === "failed" ? (
              <TriangleAlert
                className="mt-0.5 size-3.5 flex-none text-danger"
                strokeWidth={2.25}
                aria-hidden
              />
            ) : null}
            <span className="line-clamp-2">
              {status ? <span className="font-medium text-ink">{status}</span> : null}
              {status && line ? " · " : null}
              {line}
            </span>
          </span>
        ) : null}
        {waiting > 0 ? (
          <span className="mt-2 inline-flex rounded-full bg-warning-soft px-2.5 py-0.5 text-footnote font-medium text-ink">
            {t("chat.run.needsYou", { count: waiting })}
          </span>
        ) : null}
      </span>
    </button>
  );
}
