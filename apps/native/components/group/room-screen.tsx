import { readFileRef } from "@helpovi/api/schemas/file-ref";
import { groupView } from "@helpovi/api/schemas/group-id";
import {
  type FileMark,
  firstNewRow,
  groupDraftKey,
  type GroupUpload,
  outgoingText,
  roomReplies,
  takeableInRoom,
  toNames,
  useNewSince,
  withoutMentions,
} from "@helpovi/core";
import {
  type MarksSending,
  useMarkedSend,
  ReplyNotesContext,
  useApi,
  useReplyNotes,
  useRoom,
} from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ScrollView, View } from "react-native";
import { KeyboardAvoidingView, useKeyboardState } from "react-native-keyboard-controller";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AskAwayLine } from "@/components/chat/above-box";
import { AskCard } from "@/components/chat/ask-card";
import { LaterStrip } from "@/components/chat/later-strip";
import { LatestButton } from "@/components/chat/latest-button";
import { ConnectionLine, ErrorNote } from "@/components/chat/notes";
import { PictureLightbox } from "@/components/chat/panel-reader";
import { useQuotes } from "@/components/chat/quotes";
import { useReaderMark } from "@/components/chat/speaker";
import { TakingContext, useTaking } from "@/components/chat/taking";
import { PausedNotice } from "@/components/company/pause";
import { MarkingContext, SentMarkContext } from "@/components/marks/marking";
import { useShowSentMark } from "@/components/marks/sent";
import { useBotMachines } from "@/components/roster/machines";
import { useShell } from "@/components/shell/shell-context";
import { useOnline } from "@/lib/device";
import { swap } from "@/lib/go";
import { type ChatPicture, ChatPicturesContext, usePictureRow } from "@/lib/picture-steps";
import { useDraft } from "@/lib/use-draft";

import { AudienceLine } from "./audience";
import { NotesPage, type RoomView, RoomViews } from "./notes-page";
import { RoomComposer, type RoomComposerHandle } from "./room-composer";
import { RoomHeader } from "./room-header";
import { RoomSheet } from "./room-sheet";
import { RoomCantOpen, RoomEmpty, RoomGone, RoomSkeleton } from "./room-states";
import { RoomThread, type RoomThreadHandle } from "./room-thread";
import { TurnStrip } from "./turn-strip";

interface RoomScreenProps {
  groupId: string;
  view: RoomView;
  /** The message to open the group at. */
  at?: string;
}

/** One group chat: its members' conversation, each member's work as it happens, and the composer. */
export function RoomScreen({ groupId, view: side, at }: RoomScreenProps) {
  const { t } = useTranslation();
  const { client, tell } = useApi();
  const router = useRouter();
  const { groups, wide } = useShell();
  const online = useOnline();
  const insets = useSafeAreaInsets();
  const typing = useKeyboardState((state) => state.isVisible);
  const machines = useBotMachines();
  const { text, setText, quotes, setQuotes } = useDraft(groupDraftKey(groupId));
  const composer = useRef<RoomComposerHandle>(null);
  const thread = useRef<RoomThreadHandle>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [atEnd, setAtEnd] = useState(true);
  const [askAway, setAskAway] = useState<string | null>(null);
  const onSide = (next: RoomView) =>
    router.setParams({ view: next === "notes" ? next : undefined, at: undefined });
  const onSent = useCallback(() => {
    setText("");
    setQuotes(() => []);
    thread.current?.toEnd();
  }, [setText, setQuotes]);
  const written = useRef(text);
  useEffect(() => {
    written.current = text;
  }, [text]);
  const onBack = useCallback(
    (words: string, files: GroupUpload[]) => {
      // Into the draft, which the group keeps when the person has left it, over what came since.
      const since = written.current.trim();
      setText(since ? `${words}\n\n${since}` : words);
      setQuotes((held) => [...quotes, ...held]);
      composer.current?.addFiles(files);
    },
    [quotes, setText, setQuotes],
  );
  const self = useReaderMark();
  const view = useRoom({
    groupId,
    me: self.id,
    groups,
    machines,
    draft: { text, quotes },
    onSent,
    onBack,
  });
  const { room, name, audience, members, labelled, entries, speakers, others, working, submit } =
    view;
  const { rows } = view;
  const since = useNewSince(client, groupView(groupId));
  const firstNew = useMemo(
    () => (since === null ? null : firstNewRow(rows, room.items, since, self.id)),
    [rows, room.items, since, self.id],
  );
  const focus = useCallback(() => composer.current?.focus(), []);
  // A group shows its Bots' pictures and has no panel for other files, so only pictures are marked.
  const pictures = usePictureRow<ChatPicture>();
  const { show: showPictures } = pictures;
  const showMarked = useCallback(
    ({ file, name: called, version }: FileMark) => {
      if (file.kind !== "chat") return;
      const { door, path } = file;
      const botId = readFileRef(path)?.botId ?? "";
      const picture = { kind: "chat" as const, door, path, name: called, size: version.size };
      showPictures({ all: [{ botId, file: picture }], at: 0 });
    },
    [showPictures],
  );
  const readTakeable = useCallback(
    () =>
      takeableInRoom(entries, {
        groupId,
        reader: { id: self.id, name: self.name },
        nameOf: (botId) =>
          speakers.find(({ id }) => id === botId)?.name ?? t("groups.notes.someone"),
      }),
    [entries, groupId, self.id, self.name, speakers, t],
  );
  const { taking, bar: takeBar } = useTaking({
    chat: groupView(groupId),
    botId: null,
    read: readTakeable,
  });
  const quoting = useQuotes({
    quotes,
    onQuotes: setQuotes,
    focus,
    clean: withoutMentions,
    onFile: showMarked,
  });
  const turns = useMemo(
    () => entries.flatMap((entry) => (entry.kind === "section" ? entry.turns : [])),
    [entries],
  );
  const replies = useMemo(() => roomReplies(entries), [entries]);
  const byReply = useReplyNotes({ groupId }, replies);
  const replyNotes = useMemo(() => ({ byReply, again: null }), [byReply]);
  const showSentMark = useShowSentMark(turns, quoting.showSent);
  const sendMarked = useMarkedSend({
    chat: groupId,
    quotes,
    send: (
      words: string,
      files: GroupUpload[],
      sending: MarksSending,
      _copied: boolean,
      sendAt?: number,
    ) => submit(words, files, sending, sendAt),
  });
  const laterWords = useMemo(
    () => ({
      shown: (words: string) => toNames(words, members, others),
      sent: (words: string) => (words ? outgoingText(words, members, others) : ""),
    }),
    [members, others],
  );
  const [tellingId, setTellingId] = useState<string | null>(null);
  const tellingNow = useRef(false);
  // Once its turn is over the message goes to the group again; the draft stays.
  const telling = view.turns.some((turn) => turn.botId === tellingId && turn.state === "working")
    ? labelled.find((member) => member.id === tellingId)
    : undefined;
  const submitDraft = async (words: string, files: GroupUpload[], sendAt?: number) => {
    if (!telling || sendAt !== undefined) return sendMarked.submit(words, files, sendAt);
    if (files.length > 0) {
      tell({ tone: "error", text: t("groups.turns.tellNoFiles") });
      return false;
    }
    // The words stay in the box until the turn took them, so a second press must not say them twice.
    if (tellingNow.current) return false;
    tellingNow.current = true;
    const went = await view.tellTurn(telling.id, words).finally(() => {
      tellingNow.current = false;
    });
    if (went) setTellingId(null);
    return went;
  };
  const { retrySend, withdraw } = room;
  const onRetrySend = useCallback((id: string) => void retrySend(id), [retrySend]);
  const onTakeBack = useCallback(
    (id: string) => {
      const taken = withdraw(id);
      composer.current?.setText(taken.text);
      composer.current?.addFiles(taken.files);
    },
    [withdraw],
  );

  // Whoever is taken out of the group loses the room, and a sheet open over it, at once.
  if (room.gone) return <RoomGone groupId={groupId} />;

  const foot = (
    <View className="w-full max-w-2xl gap-3 self-center px-4 pb-6">
      {view.approvals.map(({ ask, botId, hue, botName, answer }) => (
        <AskCard
          key={ask.id}
          ask={ask}
          botId={botId}
          hue={hue}
          botName={botName}
          onRespond={(given) =>
            answer(given.kind === "approval" && given.choice === "once" ? "once" : "deny")
          }
        />
      ))}
      {view.retries.map((retry) => (
        <ErrorNote key={retry.id} text={retry.text} onRetry={retry.again} />
      ))}
      {view.stuck ? <ErrorNote text={t("groups.notes.problem")} /> : null}
      <PausedNotice />
    </View>
  );

  const screen = (
    <View testID="group-room" className="flex-1 bg-bg">
      <RoomHeader
        name={name}
        members={members}
        faces={view.faces}
        speaking={view.speaking}
        line={view.line}
        showBack={!wide}
        onOpenSheet={() => setSheetOpen(true)}
      />
      <View className="w-full max-w-2xl self-center px-4 pb-1">
        <RoomViews value={side} onChange={onSide} />
      </View>
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <View className="flex-1">
          {side === "notes" ? (
            <ScrollView
              testID="group-notes-page"
              keyboardShouldPersistTaps="handled"
              keyboardDismissMode="interactive"
              contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 16) + 24 }}
            >
              <View className="w-full max-w-2xl self-center px-4 pt-4">
                <NotesPage
                  groupId={groupId}
                  live={room.status?.settings.notes}
                  speakers={speakers}
                />
              </View>
            </ScrollView>
          ) : room.loaded && entries.length > 0 ? (
            <RoomThread
              ref={thread}
              groupId={groupId}
              rows={rows}
              firstNew={firstNew}
              {...(at ? { pointed: at } : {})}
              members={speakers}
              mentions={members}
              paused={view.paused}
              onContinue={view.onContinue}
              continuing={view.continuing}
              onQuote={quoting.add}
              onRetrySend={onRetrySend}
              onTakeBack={onTakeBack}
              hasEarlier={room.before !== null}
              loadingEarlier={room.loadingOlder}
              onEarlier={view.onEarlier}
              onAtEnd={setAtEnd}
              waiting={view.approvals.map(({ ask }) => ask.id)}
              onAskAway={setAskAway}
              foot={foot}
            />
          ) : (
            <ScrollView keyboardShouldPersistTaps="handled">
              {room.loaded ? (
                <RoomEmpty members={labelled} onIntroduce={(words) => void submit(words)} />
              ) : room.historyFailed || !online ? (
                <RoomCantOpen online={online} onRetry={room.retryHistory} />
              ) : (
                <RoomSkeleton />
              )}
              <View className="pt-6">{foot}</View>
            </ScrollView>
          )}
        </View>
        {/* Kept while the notes are read: it holds the files picked for the message. */}
        <View
          style={{
            paddingBottom: typing ? 8 : Math.max(insets.bottom, 16),
            display: side === "notes" ? "none" : "flex",
          }}
          className="w-full max-w-2xl gap-2 self-center px-4 pt-2"
        >
          {atEnd ? null : <LatestButton onClick={() => thread.current?.toEnd()} />}
          {room.loaded && !(room.connected && online) ? <ConnectionLine online={online} /> : null}
          {askAway !== null && entries.length > 0 && room.connected && online ? (
            <AskAwayLine
              name={view.approvals.find(({ ask }) => ask.id === askAway)?.botName ?? name}
              onShow={() => thread.current?.showAsk()}
            />
          ) : null}
          {audience && audience.people.length > 1 ? (
            <AudienceLine audience={audience} onOpen={() => setSheetOpen(true)} />
          ) : null}
          {takeBar}
          <TurnStrip
            turns={view.turns}
            members={labelled}
            onHold={view.onHold}
            onRelease={view.onRelease}
            onTell={(botId) => {
              setTellingId(botId);
              requestAnimationFrame(focus);
            }}
          />
          <LaterStrip
            chat={`group/${groupId}`}
            words={laterWords}
            {...(audience ? { audience: audience.revision } : {})}
          />
          <RoomComposer
            ref={composer}
            members={members}
            people={others}
            {...(view.onlyTold ? { onlyTold: view.onlyTold } : {})}
            telling={telling ? { name: telling.name, onCancel: () => setTellingId(null) } : null}
            machines={machines}
            draft={text}
            onDraft={setText}
            quotes={quoting.strip}
            working={working}
            {...(view.sendTo ? { sendTo: view.sendTo } : {})}
            preparing={sendMarked.preparing}
            onSubmit={submitDraft}
            onStop={view.onStop}
          />
        </View>
      </KeyboardAvoidingView>
      <RoomSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        groupId={groupId}
        name={name}
        members={labelled}
        audience={audience}
        settings={view.settings}
        holds={view.holds}
        onQuiet={(botId, quiet) =>
          quiet ? view.onHold(botId, "quiet") : view.onRelease(botId, "quiet")
        }
        onNotes={() => {
          setSheetOpen(false);
          onSide("notes");
        }}
        onRename={room.rename}
        onBots={room.setBots}
        onSetup={room.setup}
        onDelete={() =>
          view.remove(() => {
            setSheetOpen(false);
            swap("/");
          })
        }
      />
      {/* A comment's field shows over the open picture, which covers the room. */}
      {pictures.shown ? (
        <PictureLightbox
          {...pictures.shown}
          steps={pictures.steps}
          onClose={pictures.close}
          over={quoting.surface}
        />
      ) : (
        quoting.surface
      )}
    </View>
  );
  return (
    <MarkingContext.Provider value={quoting.marking}>
      <SentMarkContext.Provider value={showSentMark}>
        <ReplyNotesContext.Provider value={replyNotes}>
          <ChatPicturesContext.Provider value={showPictures}>
            <TakingContext.Provider value={taking}>{screen}</TakingContext.Provider>
          </ChatPicturesContext.Provider>
        </ReplyNotesContext.Provider>
      </SentMarkContext.Provider>
    </MarkingContext.Provider>
  );
}
