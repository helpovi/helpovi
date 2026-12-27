import type { Bot } from "@novogent/api/schemas/bots";
import type { ListedRun, RoutineRun } from "@novogent/api/schemas/routines";
import { readableLine, routineKey, timeHeader } from "@novogent/core";
import {
  rowsByDay,
  type RunListRow,
  useRoutineWords,
  useRunWords,
  waitingOn,
} from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { hueForBot } from "@novogent/tokens";
import { Icon } from "@novogent/ui-native/components/icon";
import { ListGroup } from "@novogent/ui-native/components/list";
import { Text } from "@novogent/ui-native/components/text";
import { TriangleAlert } from "lucide-react-native";
import { Pressable, View } from "react-native";

import { BotFace } from "@/components/bot-face";

export type RunBot = Pick<Bot, "id" | "name" | "isDefault" | "hue">;

type Outcome = RoutineRun["outcome"];

/** How each outcome reads: its words and the colour of its dot and bar. */
export const LOOK: Record<Outcome, { label: string; dot: string; bar: string }> = {
  running: { label: "routines.runs.runningStatus", dot: "bg-success", bar: "h-full bg-success" },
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

/** What tells one run from every other Bot's. */
export const sameRun = (run: ListedRun) => `${routineKey(run.botId, run.routineId)}:${run.id}`;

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
  const now = Date.now();
  return rowsByDay(runs).map((group) => (
    <ListGroup
      key={group.day}
      title={
        timeHeader(group.at, now, i18n.language, {
          today: t("chat.today"),
          yesterday: t("chat.yesterday"),
        }).day
      }
    >
      {group.rows.map((row) => {
        const run = row.kind === "run" ? row.run : row.runs[0];
        return run ? (
          <RunRow
            key={sameRun(run)}
            row={row}
            run={run}
            bot={botOf?.(run.botId)}
            current={current != null && sameRun(current) === sameRun(run)}
            onOpen={() => onOpen(run)}
          />
        ) : null;
      })}
    </ListGroup>
  ));
}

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
  const time = useRoutineWords().clockOfRun(run);
  const look = LOOK[run.outcome];
  const says = useRunWords();
  const quiet = row.kind !== "run";
  const waiting = waitingOn(run);
  const status = bot ? says.status(run) : null;
  // Its status word already says all there is of a run under way or without a result.
  const said = run.output
    ? readableLine(run.output)
    : run.outcome === "running" || run.outcome === "unknown"
      ? null
      : says.instead(run, row.kind === "run" ? 1 : row.runs.length);
  const line = [says.wentOn(run), said, says.late(run)].filter(Boolean).join(" · ");
  const outcome = t(run.refused ? "routines.runs.refusedStatus" : look.label);
  const needs = waiting > 0 ? t("chat.run.needsYou", { count: waiting }) : null;
  return (
    <Pressable
      testID={`run-${run.id}`}
      accessibilityRole="button"
      accessibilityLabel={[
        t("routines.runs.open", { routine: run.routine, time }),
        bot ? bot.name : outcome,
        status,
        line,
        needs,
      ]
        .filter(Boolean)
        .join(", ")}
      accessibilityState={{ selected: current }}
      onPress={onOpen}
      className={`min-h-14 flex-row items-start gap-3 px-4 py-3 active:bg-fill-2 ${current ? "bg-fill-1" : ""}`}
    >
      {bot ? (
        <BotFace botId={bot.id} hue={hueForBot(bot)} size={28} />
      ) : (
        <View className={`mt-1.5 size-2 rounded-full ${look.dot}`} />
      )}
      <View className="flex-1 gap-0.5">
        <View className="flex-row items-baseline gap-2">
          <Text size="subhead" strong tone={quiet ? "ink-2" : "ink"} className="flex-1">
            {bot ? run.routine : outcome}
          </Text>
          <Text size="footnote" tone="ink-2" className="tabular-nums">
            {time}
          </Text>
        </View>
        {bot ? (
          <Text size="caption" tone="ink-3">
            {bot.name}
          </Text>
        ) : null}
        {status || line ? (
          <View className="flex-row items-start gap-1.5">
            {bot && run.outcome === "failed" ? (
              <View className="mt-0.5">
                <Icon icon={TriangleAlert} size={14} tone="danger" />
              </View>
            ) : null}
            <Text size="footnote" tone="ink-2" numberOfLines={2} className="flex-1">
              {status ? (
                <Text size="footnote" strong>
                  {status}
                </Text>
              ) : null}
              {status && line ? " · " : null}
              {line}
            </Text>
          </View>
        ) : null}
        {needs ? (
          <View className="mt-1.5 self-start rounded-full bg-warning-soft px-2.5 py-0.5">
            <Text size="footnote" strong>
              {needs}
            </Text>
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}
