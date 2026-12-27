import type { WhoWorked as Read, Worked, WorkedDays } from "@novogent/api/schemas/worked";
import type { WorkBar, WorkedLine } from "@novogent/core";
import { useWhoWorked, useWorkedWords } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Icon } from "@novogent/ui-native/components/icon";
import { ListGroup, Row } from "@novogent/ui-native/components/list";
import { Pressable } from "@novogent/ui-native/components/pressable";
import { Segmented } from "@novogent/ui-native/components/segmented";
import { EmptyState, ListSkeleton, LoadError, Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { ChevronDown, ChevronUp, Info } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";
import { useCSSVariable } from "uniwind";

import { useBotNames } from "@/components/company/rule-change";
import { placeOf } from "@/components/company/work-cost";
import { useShell } from "@/components/shell/shell-context";
import { useWide } from "@/lib/device";
import { go } from "@/lib/go";

import { StillFace } from "./face";

const TONES = ["cards", "routines", "chats", "busy"] as const;
type Tone = (typeof TONES)[number];
const TONE_OF: Readonly<Record<Worked["kind"], Tone>> = {
  card: "cards",
  routine: "routines",
  chat: "chats",
  topic: "chats",
  group: "chats",
  busy: "busy",
};
/** The data palette's colours, one for each kind of work; what the reader may not open stays grey. */
const COLOUR: Readonly<Record<Tone, string>> = {
  cards: "--color-data-1",
  routines: "--color-data-3",
  chats: "--color-data-5",
  busy: "--color-ink-3",
};

function Dot({ tone }: { tone: Tone }) {
  const colour = String(useCSSVariable(COLOUR[tone]));
  return <View className="size-2.5 rounded-full" style={{ backgroundColor: colour }} />;
}

/** One stretch of work with its time; it opens the work where the reader may. */
function Stretch({ line, bot }: { line: WorkedLine; bot?: string }) {
  const words = useWorkedWords();
  const { kind, state } = line;
  const tone = TONE_OF[kind];
  const inside = (
    <>
      {bot ? <StillFace botId={line.botId} size={28} /> : <Dot tone={tone} />}
      <View className="flex-1 gap-0.5">
        <Text size="subhead">{words.title(line)}</Text>
        {bot ? (
          <View className="flex-row items-center gap-1.5">
            <Dot tone={tone} />
            <Text size="footnote" tone="ink-2" className="shrink">
              {bot}
            </Text>
          </View>
        ) : null}
      </View>
      <Text size="footnote" tone="ink-2" className="max-w-[40%] tabular-nums">
        {words.time(line)}
      </Text>
    </>
  );
  const row = "min-h-11 flex-row items-center gap-3 rounded-xl px-2.5 py-2";
  return kind === "busy" || state !== "open" ? (
    <View testID={`work-${kind}`} accessible className={row}>
      {inside}
    </View>
  ) : (
    <Pressable
      testID={`work-${kind}`}
      accessibilityRole="link"
      onPress={() => go(placeOf({ kind, botId: line.botId, id: line.id }))}
      className={row}
    >
      {inside}
    </Pressable>
  );
}

/** The stretches under the day they ended on, the newest first. */
function Days({
  days,
  botName,
}: {
  days: readonly { day: string; work: WorkedLine[] }[];
  botName?: (id: string) => string;
}) {
  const words = useWorkedWords();
  return days.map(({ day, work }) => (
    <View key={day}>
      <Text size="footnote" tone="ink-3" accessibilityRole="header" className="px-2.5 pt-2 pb-1">
        {words.day(Math.max(...work.map(({ to }) => to)))}
      </Text>
      {work.map((line) => (
        <Stretch
          key={`${line.botId}:${line.key}`}
          line={line}
          {...(botName ? { bot: botName(line.botId) } : {})}
        />
      ))}
    </View>
  ));
}

type Shown = NonNullable<ReturnType<typeof useWhoWorked>["shown"]>;

const shareOf = ({ since, until }: Shown, at: number) => ((at - since) / (until - since)) * 100;

/** Where the period's marks stand, as lines behind the bars or as their words. */
function Marks({ shown, named = false }: { shown: Shown; named?: boolean }) {
  const words = useWorkedWords();
  return shown.marks.map((mark) => (
    <View
      key={mark.at}
      style={{ insetInlineStart: `${shareOf(shown, mark.at)}%` }}
      className={named ? "absolute top-0" : "absolute inset-y-0 w-px bg-line"}
    >
      {named ? (
        <Text size="caption" tone="ink-3" numberOfLines={1} className="tabular-nums">
          {words.mark(mark)}
        </Text>
      ) : null}
    </View>
  ));
}

/** A bar holds its words from this share of the period on. */
const WORDS_FROM = 8;

function Bar({ bar, shown }: { bar: WorkBar; shown: Shown }) {
  const words = useWorkedWords();
  const colour = String(useCSSVariable(COLOUR[TONE_OF[bar.work[0].kind]]));
  const start = shareOf(shown, bar.from);
  const width = shareOf(shown, bar.to) - start;
  return (
    <View
      style={{ insetInlineStart: `${start}%`, width: `${width}%` }}
      className="absolute inset-y-0 min-w-1 justify-center overflow-hidden rounded-sm"
    >
      <View className="absolute inset-0 opacity-20" style={{ backgroundColor: colour }} />
      <View className="absolute inset-y-0 start-0 w-1" style={{ backgroundColor: colour }} />
      {width >= WORDS_FROM ? (
        <Text
          size="caption"
          numberOfLines={1}
          maxFontSizeMultiplier={1.2}
          className="ps-2.5 pe-1.5"
        >
          {words.bar(bar)}
        </Text>
      ) : null}
    </View>
  );
}

/** One Bot's line of bars, which opens to the same work as a list with its times. */
function BotLine({
  bot: { botId },
  shown,
  waits,
}: {
  bot: Read["bots"][number];
  shown: Shown;
  waits: boolean;
}) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const name = useBotNames()(botId);
  const own = shown.byDay
    .map(({ day, work }) => ({ day, work: work.filter((each) => each.botId === botId) }))
    .filter((each) => each.work.length > 0);
  return (
    <View testID={`worked-${botId}`}>
      <Pressable
        accessibilityState={{ expanded: open }}
        accessibilityLabel={waits ? `${name}, ${t("activity.worked.waits")}` : name}
        onPress={() => setOpen((was) => !was)}
        className="flex-row items-stretch gap-3 rounded-xl py-2.5 ps-2.5"
      >
        <View className="w-44 flex-row items-center gap-2.5">
          <StillFace botId={botId} size={28} />
          <View className="flex-1 items-start gap-0.5">
            <Text size="subhead" strong numberOfLines={2}>
              {name}
            </Text>
            {waits ? (
              <View className="rounded-full bg-highlight px-2">
                <Text size="caption" tone="highlight-ink">
                  {t("activity.worked.waits")}
                </Text>
              </View>
            ) : null}
          </View>
          <Icon icon={open ? ChevronUp : ChevronDown} size={16} tone="ink-3" />
        </View>
        <View className="flex-1 justify-center gap-1">
          <Marks shown={shown} />
          {(shown.lanes.get(botId) ?? []).map((lane) => (
            <View key={lane[0]?.key} className="h-6">
              {lane.map((bar) => (
                <Bar key={bar.key} bar={bar} shown={shown} />
              ))}
            </View>
          ))}
        </View>
      </Pressable>
      {open ? (
        <View className="ps-10 pb-2">
          <Days days={own} />
        </View>
      ) : null}
    </View>
  );
}

/** What the colours stand for, and what "busy" is. */
function Legend({ bots }: { bots: Read["bots"] }) {
  const { t } = useTranslation();
  const used = new Set(bots.flatMap(({ work }) => work.map(({ kind }) => TONE_OF[kind])));
  return (
    <View className="gap-1.5 px-2.5">
      <View className="flex-row flex-wrap gap-x-4 gap-y-1">
        {TONES.filter((tone) => used.has(tone)).map((tone) => (
          <View key={tone} className="flex-row items-center gap-1.5">
            <Dot tone={tone} />
            <Text size="footnote" tone="ink-2">
              {t(`activity.worked.kinds.${tone}`)}
            </Text>
          </View>
        ))}
      </View>
      {used.has("busy") ? (
        <Text size="footnote" tone="ink-2">
          {t("activity.worked.busyNote")}
        </Text>
      ) : null}
    </View>
  );
}

/**
 * Who worked when: on an iPad one line of bars for each Bot, those that wait for the person first;
 * on a phone those Bots, then everything in the order of time.
 */
export function WhoWorked({
  days,
  onDays,
}: {
  days: WorkedDays;
  onDays: (days: WorkedDays) => void;
}) {
  const { t } = useTranslation();
  const wide = useWide();
  const { rows } = useShell().roster;
  const botName = useBotNames();
  const { query, shown, bots, waiting, missing } = useWhoWorked(days, rows, botName);
  const content = () => {
    if (query.isPending) return <ListSkeleton rows={4} />;
    if (!shown)
      return (
        <LoadError message={t("activity.worked.loadFailed")} onRetry={() => void query.refetch()} />
      );
    if (bots.length === 0) return <EmptyState title={t("activity.worked.empty")} />;
    return (
      <>
        {wide ? (
          <View className="rounded-3xl bg-elevated px-2 pt-3 pb-2 shadow-card">
            <View
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
              className="flex-row gap-3 ps-2.5"
            >
              <View className="w-44" />
              <View className="h-5 flex-1 overflow-hidden">
                <Marks shown={shown} named />
              </View>
            </View>
            {bots.map((bot) => (
              <BotLine
                key={bot.botId}
                bot={bot}
                shown={shown}
                waits={waiting.includes(bot.botId)}
              />
            ))}
          </View>
        ) : (
          <View className="rounded-3xl bg-elevated px-2 pb-2 shadow-card">
            <Days days={shown.byDay} botName={botName} />
          </View>
        )}
        <Legend bots={bots} />
      </>
    );
  };
  return (
    <View testID="who-worked" className="gap-3">
      <Segmented
        legend={t("activity.worked.period")}
        surface="ground"
        value={days === 7 ? "week" : "day"}
        options={(["day", "week"] as const).map((value) => ({
          value,
          label: t(`activity.worked.${value}`),
        }))}
        onChange={(next) => onDays(next === "week" ? 7 : 1)}
      />
      {missing ? <Notice icon={Info}>{missing}</Notice> : null}
      {!wide && waiting.length ? (
        <ListGroup title={t("activity.worked.waiting")}>
          {waiting.map((botId) => (
            <Row
              key={botId}
              testID={`worked-waits-${botId}`}
              title={botName(botId)}
              opens
              onPress={() => go(`/bots/${botId}`)}
            />
          ))}
        </ListGroup>
      ) : null}
      {content()}
    </View>
  );
}
