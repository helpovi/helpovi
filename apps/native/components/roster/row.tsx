import {
  type AskNeed,
  keptBy,
  type RosterFace,
  type RosterNest,
  type RosterRow,
} from "@helpovi/core";
import { useTranslation } from "@helpovi/i18n";
import { Icon } from "@helpovi/ui-native/components/icon";
import { Text } from "@helpovi/ui-native/components/text";
import { AtSign, ChevronDown, ChevronUp } from "lucide-react-native";
import type { ReactNode } from "react";
import { Pressable, View } from "react-native";

import { FacePeek } from "./face-peek";
import { MachineLabel, useRosterMachine } from "./machines";
import { NestElbow, rowPlace } from "./nest";
import { useOpenRow } from "./row-chat";
import { useRosterWords } from "./words";

export { useRosterWords };

const TAG: Record<AskNeed["kind"], "approval" | "question" | "permission"> = {
  approval: "approval",
  question: "question",
  secret: "permission",
  password: "permission",
  code: "permission",
  login: "permission",
};

/** What a Bot's ask is, by its tag: a value only the person has is permission. */
export const needKind = (need: AskNeed) => TAG[need.kind];

/** The lime tag naming what a Bot waits for. */
export function NeedTag({ need }: { need: AskNeed }) {
  const { t } = useTranslation();
  return (
    <View className="rounded-full bg-highlight px-2 py-0.5">
      <Text size="caption" strong tone="highlight-ink">
        {t(`roster.tag.${needKind(need)}`)}
      </Text>
    </View>
  );
}

const DOT: Record<RosterFace, string> = {
  idle: "bg-ink-3",
  done: "bg-ink-3",
  thinking: "bg-success",
  working: "bg-success",
  waiting: "bg-warning",
  offline: "bg-ink-3",
};

/** The dot on a face's corner, only while the Bot works or waits for a person. */
export function PresenceDot({ face }: { face: RosterFace }) {
  if (!keptBy("working", face) && !keptBy("waiting", face)) return null;
  return (
    <View
      className={`absolute -end-0.5 -bottom-0.5 size-3.5 rounded-full border-[2.5px] border-elevated ${DOT[face]}`}
    />
  );
}

/** The Bot's topics as its row offers them: how many, how many are at work, and their list. */
export interface RowTopicsChip {
  count: number;
  running: number;
  open: boolean;
  onToggle: () => void;
}

/** The chip's look; the row draws it once unseen, to end its second line before the button. */
function ChipFace({ topics, className }: { topics: RowTopicsChip; className: string }) {
  const { t } = useTranslation();
  return (
    <View
      className={`min-h-7 flex-row items-center gap-1 rounded-full ps-2.25 pe-1.75 ${className}`}
    >
      {topics.running > 0 && !topics.open ? (
        <View className="size-1.75 rounded-full bg-success" />
      ) : null}
      <Text size="caption" tone="ink-2" strong className="tabular-nums">
        {t("topics.count", { count: topics.count })}
      </Text>
      <Icon icon={topics.open ? ChevronUp : ChevronDown} size={12} tone="ink-2" />
    </View>
  );
}

/**
 * The box of every row in the list: art, a name with the time it last moved, and a second line with
 * a dot at its end while something is unread. A hairline under the words parts it from the next.
 */
export function RowFrame({
  art,
  face,
  name,
  label,
  time,
  line,
  lead,
  topics = null,
  nest,
  last = false,
  muted = false,
  loud = false,
  unread,
  named = false,
  selected,
  spoken,
  onPress,
  onLongPress,
  menuLabel,
  testID,
  topicsID,
}: {
  art?: ReactNode;
  /** A face that is a button of its own: it lies over the row, whose own words would swallow it. */
  face?: ReactNode;
  name: string;
  /** Beside the name, such as the computer the Bot runs on. */
  label?: ReactNode;
  time?: string;
  line: string;
  /** Before the second line, such as what the Bot waits for. */
  lead?: ReactNode;
  /** The button at the end of the second line, for a Bot with topics. */
  topics?: RowTopicsChip | null;
  /** Its place in a team drawn here, which sets how far in its art stands. */
  nest?: RosterNest | undefined;
  /** The last row of its group: no hairline under it. */
  last?: boolean;
  muted?: boolean;
  loud?: boolean;
  unread: boolean;
  /** Somebody named the person in what is unread. */
  named?: boolean;
  selected: boolean;
  /** The whole row in words. */
  spoken: string;
  onPress: () => void;
  onLongPress?: () => void;
  /** What a screen reader offers for the long press. */
  menuLabel?: string;
  testID?: string;
  topicsID?: string;
}) {
  const { t } = useTranslation();
  const place = rowPlace(nest?.level);
  const nested = (nest?.level ?? 0) > 0;
  return (
    <View>
      {topics?.open || nest?.heads ? (
        // The rail of the topics or the team below starts under the face.
        <View
          className="absolute top-1/2 bottom-0 w-0.5 bg-line-strong"
          style={{ start: place.rail - 1, marginTop: place.face / 2 + 3 }}
        />
      ) : null}
      {nest && nested ? <NestElbow nest={nest} /> : null}
      <Pressable
        testID={testID}
        accessibilityRole="button"
        accessibilityLabel={spoken}
        accessibilityState={{ selected }}
        accessibilityActions={
          onLongPress && menuLabel ? [{ name: "menu", label: menuLabel }] : undefined
        }
        onAccessibilityAction={(event) => {
          if (event.nativeEvent.actionName === "menu") onLongPress?.();
        }}
        onPress={onPress}
        onLongPress={onLongPress}
        className={`min-h-16 flex-row items-center gap-3 rounded-2xl px-3 active:bg-fill-2 ${selected ? "bg-fill-1" : ""}`}
        style={nested ? { paddingStart: place.inset, gap: 10 } : undefined}
      >
        {face ? <View style={{ width: place.face, height: place.face }} /> : art}
        <View
          className={`flex-1 justify-center gap-0.75 self-stretch border-b py-2 ${last ? "border-transparent" : "border-line"}`}
        >
          <View className="flex-row items-baseline gap-2">
            <Text
              tone={muted ? "ink-2" : "ink"}
              numberOfLines={1}
              className="flex-1 font-heading leading-5"
            >
              {name}
            </Text>
            {label ? <View className="max-w-2/5 shrink">{label}</View> : null}
            {time ? (
              <Text size="caption" tone="ink-3" className="tabular-nums">
                {time}
              </Text>
            ) : null}
          </View>
          <View className="min-h-5.5 flex-row items-center gap-1.5">
            {lead}
            <Text
              size="footnote"
              tone={loud ? "ink" : "ink-2"}
              numberOfLines={1}
              className="flex-1"
            >
              {line}
            </Text>
            {named ? <Icon icon={AtSign} size={16} /> : null}
            {unread ? <View className="size-2.5 rounded-full bg-accent" /> : null}
            {topics ? <ChipFace topics={topics} className="-my-0.75 opacity-0" /> : null}
          </View>
        </View>
      </Pressable>
      {face ? (
        <View
          pointerEvents="box-none"
          className="absolute inset-y-0 justify-center"
          style={{ start: place.inset }}
        >
          {face}
        </View>
      ) : null}
      {topics ? (
        <Pressable
          testID={topicsID}
          accessibilityRole="button"
          accessibilityState={{ expanded: topics.open }}
          accessibilityLabel={[
            name,
            t("topics.count", { count: topics.count }),
            topics.running > 0 ? t("topics.running", { count: topics.running }) : null,
          ]
            .filter(Boolean)
            .join(", ")}
          hitSlop={{ top: 10, bottom: 6, left: 8, right: 12 }}
          onPress={topics.onToggle}
          className="absolute end-3 bottom-1.5 rounded-full bg-fill-1 active:bg-fill-2"
        >
          <ChipFace topics={topics} className="" />
        </Pressable>
      ) : null}
    </View>
  );
}

/**
 * One Bot on the roster: its press opens the chat, holding it opens its menu, and its face opens
 * what it is doing now.
 */
export function BotRow({
  row,
  nest,
  now,
  selected,
  topics,
  last,
  onMenu,
}: {
  row: RosterRow;
  /** Its place in a team drawn here. */
  nest?: RosterNest | undefined;
  now: number;
  selected: boolean;
  /** Null while the Bot has no topics. */
  topics: RowTopicsChip | null;
  last: boolean;
  onMenu: () => void;
}) {
  const { t } = useTranslation();
  const words = useRosterWords();
  const openRow = useOpenRow();
  const need = row.subtitle.kind === "ask" ? row.subtitle.need : null;
  const machine = useRosterMachine(row.id);
  const line = need
    ? (need.detail ?? words.need(need))
    : machine?.status && row.subtitle.kind === "unreachable"
      ? machine.status
      : words.subtitle(row.subtitle);
  const time = row.at !== null && row.face !== "offline" ? words.time(row.at, now) : "";
  const live = row.subtitle.kind === "activity" || row.subtitle.kind === "elsewhere";
  return (
    <RowFrame
      testID={`bot-${row.id}`}
      nest={nest}
      face={
        <FacePeek
          row={row}
          size={rowPlace(nest?.level).face}
          badge={<PresenceDot face={row.face} />}
        />
      }
      name={row.bot.name}
      label={machine ? <MachineLabel machine={machine} /> : null}
      time={time}
      line={line}
      lead={need ? <NeedTag need={need} /> : null}
      topics={topics}
      topicsID={`topics-${row.id}`}
      last={last}
      muted={row.face === "offline"}
      loud={live}
      unread={row.unread}
      selected={selected}
      spoken={[
        machine?.botName ?? row.bot.name,
        need ? t(`roster.tag.${needKind(need)}`) : null,
        line,
        time,
        row.unread ? t("roster.unread") : null,
        nest?.lead ? t("roster.teamLead", { name: nest.lead }) : null,
      ]
        .filter(Boolean)
        .join(", ")}
      onPress={() => openRow(row)}
      onLongPress={onMenu}
      menuLabel={t("sections.more", { name: row.bot.name })}
    />
  );
}
