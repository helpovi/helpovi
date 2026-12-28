import { groupView } from "@helpovi/api/schemas/group-id";
import type { Nameable } from "@helpovi/api/schemas/named-people";
import { personId } from "@helpovi/api/schemas/person";
import { type PausedRound, type RoomEntry, type RoomRow, timeHeader } from "@helpovi/core";
import { type MemberView, useJoinNames, useRoomNoteWords } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { Icon } from "@helpovi/ui-native/components/icon";
import { Text } from "@helpovi/ui-native/components/text";
import { FlashList, type FlashListRef } from "@shopify/flash-list";
import { CalendarClock, CircleAlert, Play, RotateCw } from "lucide-react-native";
import {
  Fragment,
  memo,
  type ReactElement,
  type ReactNode,
  type Ref,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
} from "react";
import { AccessibilityInfo, ActivityIndicator, View } from "react-native";

import { PersonBubble } from "@/components/chat/bubbles";
import { Markdown } from "@/components/chat/markdown";
import { Mentions, NamedPeople } from "@/components/chat/mention";
import { MessageMenu, MessagePlaceContext } from "@/components/chat/message-menu";
import { NewLine } from "@/components/chat/new-line";
import { ErrorNote, QuietNote } from "@/components/chat/notes";
import {
  BotSpeaker,
  PersonSpeaker,
  usePeoplePictures,
  useReaderMark,
} from "@/components/chat/speaker";
import { TakeMark } from "@/components/chat/taking";
import { finishedReply, type TurnContext, TurnView } from "@/components/chat/turn";
import { AskPlaces, useAskAway } from "@/components/chat/ask-away";
import { useFollowEnd } from "@/components/chat/use-follow-end";
import { useShell } from "@/components/shell/shell-context";

import { FoldRow, QuietLine } from "./fold-row";
import { MessageFiles, PendingFiles } from "./message-files";
import { usePointedMessage } from "./use-pointed-message";

type Section = Extract<RoomEntry, { kind: "section" }>;
type NoteEntry = Extract<RoomEntry, { kind: "note" }>;
type PersonEntry = Extract<RoomEntry, { kind: "person" }>;

const NOBODY: readonly Nameable[] = [];
const noReceipts = {};
const nothing = async () => undefined;
/** One speaker's run of replies: the face and the name, then each reply. */
const SpeakerSection = memo(function SpeakerSection({
  section,
  member,
  latestReply,
  firstNew,
  onQuote,
}: {
  section: Section;
  member: MemberView | undefined;
  latestReply: string | undefined;
  /** The first reply that is new to the reader, when it is one of these. */
  firstNew: string | null;
  onQuote: (text: string) => void;
}) {
  const { t } = useTranslation();
  const hue = member?.hue ?? 0;
  const name = member?.name ?? t("groups.notes.someone");
  const ctx = useMemo<TurnContext>(
    () => ({
      botId: section.botId,
      hue,
      botName: name,
      receipts: noReceipts,
      onRespond: nothing,
      onReact: nothing,
      onQuote,
    }),
    [section.botId, hue, name, onQuote],
  );
  return (
    <View testID={`speaker-${section.botId}`} className="gap-3">
      <BotSpeaker
        botId={section.botId}
        hue={hue}
        name={name}
        live={section.live}
        at={section.turns[0]?.startedAt ?? null}
      />
      {section.turns.map((turn) => (
        <Fragment key={turn.id}>
          {turn.id === firstNew ? <NewLine /> : null}
          <TakeMark id={turn.id}>
            <TurnView turn={turn} ctx={ctx} latest={turn.id === latestReply} />
          </TakeMark>
        </Fragment>
      ))}
    </View>
  );
});

/** What happened in the group between the messages. */
function NoteLine({
  entry,
  members,
  paused,
  onContinue,
  continuing,
}: {
  entry: NoteEntry;
  members: readonly MemberView[];
  paused: PausedRound | null;
  onContinue: (discussion: string) => void;
  continuing: boolean;
}) {
  const { t } = useTranslation();
  const words = useRoomNoteWords(members);
  const { note } = entry;
  const text = words(note, entry.count ?? 0);
  if (text === null) return null;
  if (note.note === "failed")
    return (
      <ErrorNote
        text={text}
        {...(note.detail
          ? { detail: t("groups.notes.failedDetail", { message: note.detail }) }
          : {})}
      />
    );
  if (note.note === "memberStopped")
    return (
      <View className="gap-2">
        {note.text ? (
          <View className="rounded-xl bg-fill-1 px-4 py-3">
            <Markdown text={note.text} at={note.at} />
          </View>
        ) : null}
        <QuietNote>{[text, t("groups.notes.memberStoppedHint")].join(". ")}</QuietNote>
      </View>
    );
  if (note.note !== "paused") return <QuietNote>{text}</QuietNote>;
  return (
    <View className="items-center gap-2">
      <Text size="footnote" tone="ink-2" className="text-center">
        {text}
      </Text>
      {paused?.id === note.id ? (
        <>
          <Text size="caption" tone="ink-2" className="max-w-96 text-center">
            {t("groups.notes.pausedHint")}
          </Text>
          {paused.canContinue ? (
            <Button
              testID="group-continue"
              busy={continuing}
              icon={Play}
              onPress={() => onContinue(paused.discussion)}
            >
              {t("groups.notes.continue")}
            </Button>
          ) : null}
        </>
      ) : null}
    </View>
  );
}

/** A person's message with who wrote it, its files, and what to do when it was not sent. */
function PersonEntryView({
  groupId,
  entry,
  members,
  pointed,
  writer,
  onRetrySend,
  onTakeBack,
}: {
  groupId: string;
  entry: PersonEntry;
  members: readonly MemberView[];
  /** The reader was sent to this message. */
  pointed: boolean;
  /** Null when the message before is by the same person. */
  writer: { name: string; picture: string | null } | null;
  onRetrySend: (pendingId: string) => void;
  onTakeBack: (pendingId: string) => void;
}) {
  const { t } = useTranslation();
  const joinNames = useJoinNames();
  const { pendingId } = entry;
  const people = entry.people ?? NOBODY;
  const aside = entry.joined
    ? t("groups.named.joined", {
        name:
          members.find((member) => member.id === entry.joined)?.name ?? t("groups.notes.someone"),
      })
    : entry.unasked
      ? t("groups.named.only", {
          names: joinNames(people.map((each) => each.name)),
          count: entry.people?.length ?? 1,
        })
      : null;
  return (
    <View className="items-end gap-1.5">
      {writer ? <PersonSpeaker name={writer.name} picture={writer.picture} /> : null}
      {entry.files ? (
        <MessageFiles
          groupId={groupId}
          messageId={entry.files.messageId}
          files={entry.files.list}
        />
      ) : entry.pendingFiles ? (
        <PendingFiles files={entry.pendingFiles} />
      ) : null}
      {entry.text ? (
        <NamedPeople.Provider value={people}>
          <View className={pointed ? "rounded-3xl border-2 border-focus-ring p-0.5" : ""}>
            <PersonBubble
              waiting={entry.pending === "sending"}
              failed={entry.pending === "failed"}
              text={entry.text}
            />
          </View>
        </NamedPeople.Provider>
      ) : null}
      {aside ? (
        <Text size="caption" tone="ink-2" className="text-end">
          {aside}
        </Text>
      ) : null}
      {entry.text && !entry.pending ? (
        <View className="-me-2">
          <MessageMenu message={{ rowId: null, role: "user", text: entry.text }} />
        </View>
      ) : null}
      {entry.pending === "sending" ? (
        <View className="flex-row items-center gap-1.5">
          <ActivityIndicator size="small" />
          <Text size="caption" tone="ink-2">
            {t("chat.sending")}
          </Text>
        </View>
      ) : entry.pending === "failed" && pendingId ? (
        <View className="flex-row flex-wrap items-center justify-end gap-1">
          <Icon icon={CircleAlert} size={14} tone="danger" />
          <Text size="caption" tone="danger" accessibilityLiveRegion="polite">
            {t("chat.notSent")}
          </Text>
          <Button size="sm" icon={RotateCw} onPress={() => onRetrySend(pendingId)}>
            {t("chat.sendAgain")}
          </Button>
          <Button variant="quiet" size="sm" onPress={() => onTakeBack(pendingId)}>
            {t("chat.editUnsent")}
          </Button>
        </View>
      ) : null}
      {entry.audienceChanged ? (
        <Text size="caption" tone="ink-2" accessibilityRole="alert" className="text-end">
          {t("groups.people.changed")}
        </Text>
      ) : null}
    </View>
  );
}

export interface RoomThreadHandle {
  /** Goes to the newest message and follows it from there. */
  toEnd: () => void;
  /** Brings the open ask that is out of view back. */
  showAsk: () => void;
}

/** The group's conversation, oldest first, which stays at its end while the reader is there. */
export function RoomThread({
  ref,
  groupId,
  rows,
  firstNew,
  pointed,
  members,
  mentions,
  paused,
  onContinue,
  continuing,
  onQuote,
  onRetrySend,
  onTakeBack,
  hasEarlier,
  loadingEarlier,
  onEarlier,
  onAtEnd,
  waiting,
  onAskAway,
  foot,
}: {
  ref: Ref<RoomThreadHandle>;
  groupId: string;
  rows: readonly RoomRow[];
  /** The row or reply that came first since the reader last had the group open; null for none. */
  firstNew: string | null;
  /** The message the reader was sent to, set off from the rest. */
  pointed?: string;
  /** Everyone who speaks in it, Bots no longer in the group included. */
  members: readonly MemberView[];
  mentions: readonly MemberView[];
  paused: PausedRound | null;
  onContinue: (discussion: string) => void;
  continuing: boolean;
  /** Puts words of a reply at the top of the message box as a quote. */
  onQuote: (text: string) => void;
  onRetrySend: (pendingId: string) => void;
  onTakeBack: (pendingId: string) => void;
  hasEarlier: boolean;
  loadingEarlier: boolean;
  onEarlier: () => void;
  onAtEnd: (atEnd: boolean) => void;
  /** The ids of the open asks, and which of them is out of view. */
  waiting: readonly string[];
  onAskAway: (id: string | null) => void;
  /** What waits under the newest message, such as a step a member asks about. */
  foot: ReactElement;
}) {
  const { t, i18n } = useTranslation();
  const self = useReaderMark();
  const { now } = useShell().roster;
  const pictures = usePeoplePictures(rows.some((entry) => entry.kind === "person" && entry.from));
  const list = useRef<FlashListRef<RoomRow>>(null);
  const box = useRef<View>(null);
  const { atEnd, toEnd, leave, scroll, frame } = useFollowEnd(list, box);
  const { place, show, lookSoon } = useAskAway({ list, box, waiting, leave, onAway: onAskAway });
  const showRow = useCallback(
    (index: number) => {
      leave();
      void list.current?.scrollToIndex({ index, animated: false, viewPosition: 0.3 });
    },
    [leave],
  );
  usePointedMessage({
    at: pointed,
    entries: rows,
    more: hasEarlier,
    loading: loadingEarlier,
    onEarlier,
    show: showRow,
  });
  const chat = useMemo(() => ({ chat: groupView(groupId) }), [groupId]);
  const latest = rows
    .flatMap((entry) => (entry.kind === "section" ? entry.turns : []))
    .findLast(finishedReply);
  const latestReply = latest?.id;

  useImperativeHandle(ref, () => ({ toEnd: () => toEnd(true), showAsk: () => void show() }), [
    toEnd,
    show,
  ]);
  useEffect(() => onAtEnd(atEnd), [atEnd, onAtEnd]);

  // A screen reader hears each reply that arrives while the room is open, not those it opened with.
  const heard = useRef(latestReply);
  useEffect(() => {
    if (!latest || heard.current === latest.id) return;
    heard.current = latest.id;
    const by = rows.find(
      (entry) => entry.kind === "section" && entry.turns.some(({ id }) => id === latest.id),
    );
    const name =
      by?.kind === "section" ? members.find((member) => member.id === by.botId)?.name : undefined;
    const said = latest.groups.flatMap((group) => (group.kind === "text" ? [group.text] : []));
    AccessibilityInfo.announceForAccessibility([name, ...said].filter(Boolean).join(": "));
  }, [latest, rows, members]);

  const writerOf = (entry: RoomRow | undefined) =>
    entry?.kind === "person" ? (entry.from?.id ?? self.id) : null;
  const draw = (entry: RoomRow, before: RoomRow | undefined): ReactNode => {
    switch (entry.kind) {
      case "time": {
        const { day, time } = timeHeader(entry.at, now, i18n.language, {
          today: t("chat.today"),
          yesterday: t("chat.yesterday"),
        });
        return (
          <Text size="caption" tone="ink-2" className="text-center">
            <Text size="caption" tone="ink-2" strong>
              {day}
            </Text>{" "}
            {time}
          </Text>
        );
      }
      case "person": {
        const from = entry.from?.id === self.id ? null : entry.from;
        return (
          <TakeMark id={entry.id}>
            <PersonEntryView
              groupId={groupId}
              entry={entry}
              members={members}
              pointed={pointed === entry.id}
              writer={
                writerOf(before) === writerOf(entry)
                  ? null
                  : from
                    ? { name: from.name, picture: pictures.get(personId(from.id)) ?? null }
                    : self
              }
              onRetrySend={onRetrySend}
              onTakeBack={onTakeBack}
            />
          </TakeMark>
        );
      }
      case "fold":
        return (
          <FoldRow fold={entry} members={members}>
            {entry.entries.map((inside, index) => (
              <View key={inside.id}>{draw(inside, entry.entries[index - 1])}</View>
            ))}
          </FoldRow>
        );
      case "quiet":
        return <QuietLine botIds={entry.botIds} members={members} />;
      case "routine":
        return (
          <View className="gap-2 rounded-xl bg-fill-1 px-4 py-3">
            <View className="flex-row items-center gap-2">
              <Icon icon={CalendarClock} size={16} tone="ink-2" />
              <Text size="footnote" tone="ink-2" strong className="flex-1">
                {entry.name
                  ? t("groups.notes.routine", { name: entry.name })
                  : t("groups.notes.routineUnnamed")}
              </Text>
            </View>
            <Markdown text={entry.text} at={entry.at} />
          </View>
        );
      case "section":
        return (
          <SpeakerSection
            section={entry}
            member={members.find((member) => member.id === entry.botId)}
            latestReply={latestReply}
            firstNew={entry.turns.some(({ id }) => id === firstNew) ? firstNew : null}
            onQuote={onQuote}
          />
        );
      case "note":
        return (
          <NoteLine
            entry={entry}
            members={members}
            paused={paused}
            onContinue={onContinue}
            continuing={continuing}
          />
        );
    }
  };

  return (
    <Mentions.Provider value={mentions}>
      <MessagePlaceContext.Provider value={chat}>
        <AskPlaces value={place}>
          <View className="flex-1" {...frame}>
            <FlashList
              ref={list}
              testID="group-thread"
              accessibilityLabel={t("groups.messages")}
              data={rows}
              extraData={[
                members,
                paused,
                continuing,
                latestReply,
                firstNew,
                pictures,
                now,
                pointed,
              ]}
              keyExtractor={(entry) => entry.id}
              getItemType={(entry) => entry.kind}
              // A message keeps what was opened in it, so a row is never reused for another one.
              maxItemsInRecyclePool={0}
              renderItem={({ item, index }) => (
                <View className="w-full max-w-2xl self-center px-4 pb-6">
                  {item.id === firstNew ? <NewLine /> : null}
                  {draw(item, rows[index - 1])}
                </View>
              )}
              // `useFollowEnd` alone keeps the end, as in the Bot chat's thread.
              maintainVisibleContentPosition={{ startRenderingFromBottom: true }}
              {...scroll}
              onScroll={(event) => {
                scroll.onScroll(event);
                lookSoon();
              }}
              onContentSizeChange={() => {
                scroll.onContentSizeChange();
                lookSoon();
              }}
              keyboardShouldPersistTaps="handled"
              keyboardDismissMode="interactive"
              ListHeaderComponent={
                hasEarlier ? (
                  <View className="items-center py-4">
                    <Button testID="group-earlier" onPress={onEarlier} busy={loadingEarlier}>
                      {t(loadingEarlier ? "chat.loadingEarlier" : "chat.earlier")}
                    </Button>
                  </View>
                ) : null
              }
              ListFooterComponent={foot}
            />
          </View>
        </AskPlaces>
      </MessagePlaceContext.Provider>
    </Mentions.Provider>
  );
}
