import { noteQuote } from "@helpovi/api/schemas/lookout";
import {
  bySomeoneElse,
  type DraftQuote,
  entryOfRow,
  type FileMark,
  firstNewEntry,
  lastSentHere,
  lastUserRow,
  looseAsks,
  looseConnections,
  newestAddress,
  questionBefore,
  reactionExpression,
  readerOf,
  type StagedFile,
  takeable,
  tellsStop,
  useNewSince,
  viewerOf,
  withQuotes,
  withStarter,
} from "@helpovi/core";
import {
  type MarksSending,
  useMarkedSend,
  askAnswerKey,
  type ChatNotice,
  NAMELESS_BOT,
  type PanelTab,
  ReplyNotesContext,
  type SendAt,
  type SendWay,
  useApi,
  useChatCompose,
  useChatRoom,
  useChatStatus,
  useFaceState,
  useKeepLater,
  useRoutineOffers,
  useRowTarget,
  useSendProblem,
  useSettledAnswers,
  useStarters,
  useTranscript,
  useWarmPickerOptions,
  useChatReplyNotes,
} from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { hueForBot } from "@helpovi/tokens";
import type { MenuAction } from "@helpovi/ui-native/components/select";
import { useQuery } from "@tanstack/react-query";
import { setStringAsync } from "expo-clipboard";
import { GraduationCap, LayoutGrid, ShieldCheck, ShieldOff, Sparkles } from "lucide-react-native";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ScrollView, Share, View } from "react-native";
import { KeyboardAvoidingView, useKeyboardState } from "react-native-keyboard-controller";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import type { BotFaceProps } from "@/components/bot-face";
import { useBotRights } from "@/components/bot-page/rights";
import { useChatVoice } from "@/components/call/chat-voice";
import { PausedNotice } from "@/components/company/pause";
import { ConnectCard } from "@/components/connections/connect-card";
import { KeptAnswers } from "@/components/for-you/kept-answers";
import { RoutineOffers } from "@/components/for-you/routine-offers";
import { TopicAudience } from "@/components/group/audience";
import { OwnTopicReaders } from "@/components/group/readers-choice";
import { TeachSheet } from "@/components/lessons/teach-sheet";
import { MarkingContext, SentMarkContext } from "@/components/marks/marking";
import { useShowSentMark } from "@/components/marks/sent";
import { ChatCall } from "@/components/meetings/call-card";
import { ModelSheet } from "@/components/model/model-sheet";
import { useBotMachines } from "@/components/roster/machines";
import { useShell } from "@/components/shell/shell-context";
import {
  useBranchTopic,
  useGoToTopic,
  useStartTopic,
  useTopic,
} from "@/components/topics/use-topics";
import { useOnline } from "@/lib/device";
import { go } from "@/lib/go";
import { type ChatPicture, ChatPicturesContext, usePictureRow } from "@/lib/picture-steps";
import { useSession } from "@/lib/session";
import { removeTemporary } from "@/lib/temporary-files";
import type { LocalFile } from "@/lib/local-file";
import { useAttachments } from "@/lib/upload";
import { movedFiles, useDraft, useMoveDraft } from "@/lib/use-draft";

import { AboveBox, AskAwayLine, useCostLine, useMemoryBoxLine } from "./above-box";
import { AskCard } from "./ask-card";
import { AskOwner } from "./ask-owner";
import { dropSent, isHere, pickedFiles } from "./box-files";
import { BranchContext } from "./branch";
import { CarryCard } from "./carry-card";
import { ChatBar } from "./chat-bar";
import { ChatDrawer } from "./chat-panel";
import { ChatTray } from "./chat-tray";
import { Composer, type ComposerHandle } from "./composer";
import { shortName } from "./composer-parts";
import { AskFirstItems, useConnectionsNote } from "./composer-tools";
import { ExportSheet } from "./export";
import { FailureCard } from "./failure-card";
import { FindBar } from "./find-bar";
import { GoalCard, GoalSheet } from "./goal-terms";
import { ChatHeader } from "./header";
import { HelperCards } from "./helpers";
import { LaterStrip } from "./later-strip";
import { LatestButton } from "./latest-button";
import { MessagePlaceContext } from "./message-menu";
import {
  AsideCard,
  BudgetNote,
  ConnectionLine,
  ErrorNote,
  QuietNote,
  RunningCommands,
} from "./notes";
import { OpenQuestions } from "./open-questions";
import { PanelFileContext, panelFileName, type PanelItem } from "./panel-file";
import { PictureLightbox } from "./panel-reader";
import { ChatRunsContext, type PanelReading, PanelRunContext } from "./panel-run";
import { PinsProvider, useChatPins } from "./pins";
import { PreviewProvider } from "./preview-card";
import { useQuotes } from "./quotes";
import { useRepliesAloud } from "./read-replies-item";
import { SnapshotsContext } from "./restore";
import { BotGone, CantOpen, ChatSkeleton, EmptyChat, Starters } from "./states";
import { TakingContext, useTaking } from "./taking";
import { ThinkingSub } from "./thinking-sub";
import { Thread, type ThreadHandle, type TurnContext } from "./thread";
import { useFind, useSeek } from "./use-find";

const NO_QUOTES: DraftQuote[] = [];

/** More than a bar of keys for a real keyboard takes, and less than any keyboard on the screen. */
const SCREEN_KEYBOARD = 120;

interface ChatScreenProps {
  botId: string;
  /** The open topic; the Bot Chat when null. */
  topic?: string | null;
  /** Text a link brought, put in the composer in place of the saved draft. */
  initialText?: string;
  /** A stored row to open the chat at (a notification's reply), shown once the history is read. */
  openAt?: number;
  /** Called once the chat went to `openAt`, so the address can drop it. */
  onOpened?: () => void;
  /** The passage a search found, which the chat lands on. */
  seek?: string | null;
}

/**
 * A Bot's chat, its Bot Chat or one of its topics: the conversation, its live work, what it waits
 * on, and the message box, under the header that names the Bot and holds its tools.
 */
export function ChatScreen({
  botId,
  topic = null,
  initialText,
  openAt,
  onOpened,
  seek = null,
}: ChatScreenProps) {
  const { t } = useTranslation();
  // One from work on the board is for everyone who gives this Bot work, and waits in For you.
  const offers = useRoutineOffers(botId).filter(({ own }) => own);
  const { client, orpc, tell } = useApi();
  const { person } = useSession();
  const online = useOnline();
  const insets = useSafeAreaInsets();
  // A real keyboard reports one on the screen too. The bar would go, and come back under the finger
  // that presses Send.
  const typing = useKeyboardState((state) => state.isVisible && state.height > SCREEN_KEYBOARD);
  const bots = useQuery({ ...orpc.bots.list.queryOptions(), meta: { ownErrorState: true } });
  useWarmPickerOptions(botId);
  const { roster, appearance, wide } = useShell();
  const machine = useBotMachines().get(botId);
  const bot =
    roster.rows.find((row) => row.id === botId)?.bot ??
    bots.data?.find((each) => each.id === botId);
  const offline = bot?.machine?.state === "offline";
  const name = bot?.name ?? NAMELESS_BOT;
  const hue = hueForBot(bot ?? { id: botId });
  const draftKey = topic ? `${botId}/${topic}` : botId;

  // What the panel shows: its tab, and the file, app or routine run read over it. A picture opens
  // in the lightbox.
  const [panel, setPanel] = useState<PanelTab | null>(null);
  const [panelFile, setPanelFile] = useState<PanelItem | null>(null);
  const [panelRun, setPanelRun] = useState<PanelReading | null>(null);
  const pictures = usePictureRow<ChatPicture>();
  const { show: showPictures } = pictures;
  const showFile = useCallback(
    (file: PanelItem | null) => {
      if (file === null) return setPanelFile(null);
      if (file.kind !== "app" && viewerOf(panelFileName(file)) === "image")
        return showPictures({ all: [{ botId, file }], at: 0 });
      setPanelRun(null);
      setPanelFile(file);
      setPanel((tab) => tab ?? "work");
    },
    [botId, showPictures],
  );
  const showRun = useCallback((run: PanelReading | null) => {
    if (run === null) return setPanelRun(null);
    setPanelFile(null);
    setPanelRun(run);
    setPanel((tab) => tab ?? "work");
  }, []);

  const startTopic = useStartTopic(botId);
  const topicTitle = useTopic(botId, topic)?.title ?? null;
  const branch = useBranchTopic(botId, topic);

  // Several people may share the chat: their messages carry their names, and only the reader's own
  // can be edited, taken back or sent again.
  const reader = useMemo(
    () => readerOf({ id: person.id, name: person.name }),
    [person.id, person.name],
  );
  const { may } = useBotRights(botId);
  const manages = may("manage");
  const talks = may("message");
  const onNotice = useCallback(
    (event: ChatNotice) => {
      if (event.type === "notice")
        tell({ text: event.text, ...(event.level === "error" ? { tone: "error" as const } : {}) });
    },
    [tell],
  );
  const {
    chat,
    audience,
    refreshAudience,
    paused,
    stoppedBy,
    chatRuns,
    entries,
    failure,
    busy,
    snapshots,
    previewChat,
    turnsDone,
    askFirst,
    askFirstShown,
    setAskFirst,
    processes,
    stopProcess,
    commands,
    respond,
    helpers,
  } = useChatRoom({ botId, topic, name, reader, manages, onNotice });

  const kept = useDraft(draftKey, initialText);
  const { text: draft, setText: setDraft, quotes, setQuotes } = kept;
  const attached = useAttachments({ botId, topic });
  const composer = useRef<ComposerHandle>(null);
  const since = useNewSince(client, topic ? null : botId);
  const firstNew = useMemo(
    () => (since === null ? null : firstNewEntry(entries, since, reader)),
    [entries, since, reader],
  );
  const thread = useRef<ThreadHandle>(null);
  const [atEnd, setAtEnd] = useState(true);
  const [askAway, setAskAway] = useState<string | null>(null);
  const openAsks = useMemo(() => chat.asks.map((ask) => ask.id), [chat.asks]);
  const [exporting, setExporting] = useState(false);
  /** The sheet the "+" menu opened. */
  const [adding, setAdding] = useState<"asking" | "thinking" | "teach" | null>(null);
  const [goalOpen, setGoalOpen] = useState(false);
  // `chosen` is what waits for the model the sheet was opened for.
  const [model, setModel] = useState<{
    open: boolean;
    query: string;
    chosen: (() => void) | null;
  }>({ open: false, query: "", chosen: null });
  const openModel = useCallback(
    (query = "", chosen: (() => void) | null = null) => setModel({ open: true, query, chosen }),
    [],
  );
  const pins = useChatPins(botId, topic);
  const connections = useConnectionsNote(botId);
  // How its face takes a reaction the person gives it.
  const [playing, setPlaying] = useState<BotFaceProps["playing"]>(null);
  const faceState = useFaceState(
    chat.state,
    draft.length > 0,
    !offline && (chat.connected || !chat.loaded),
  );
  const { status, activity } = useChatStatus(chat.turn?.steps, faceState, bot?.description ?? "");
  const voice = useChatVoice({
    botId,
    topic,
    name,
    hue,
    chat,
    entries,
    draft,
    composer,
    activity,
    wide,
  });
  const readNext = useRepliesAloud({
    botId,
    name,
    calling: voice.surface !== null,
    chat,
    entries,
  });

  // What stands unsent goes along to a topic started from here, its files too.
  const goToTopic = useGoToTopic(botId);
  const moveDraft = useMoveDraft();
  const continueInTopic = useStartTopic(
    botId,
    useCallback(
      (opened: string) => {
        moveDraft(draftKey, `${botId}/${opened}`, composer.current?.takeFiles() ?? []);
        goToTopic(opened);
      },
      [botId, draftKey, moveDraft, goToTopic],
    ),
  );
  useEffect(() => {
    const files = movedFiles(draftKey);
    if (files.length > 0) composer.current?.addFiles(files);
  }, [draftKey]);
  const costLine = useCostLine({
    chat: draftKey,
    botId,
    topic,
    info: chat.info,
    busy,
    onNewTopic: continueInTopic,
  });
  const memoryLine = useMemoryBoxLine(botId, name, chat.memory);
  const memorySaid = memoryLine !== null && chat.memory.since !== null;

  const editableRow = useMemo(() => lastUserRow(entries), [entries]);
  const { loadOlder, loadTo, loadAll } = chat;
  const onEarlier = useCallback(() => {
    loadOlder().catch(() => tell({ tone: "error", text: t("chat.cantOpen.body") }));
  }, [loadOlder, tell, t]);
  const onWhole = useCallback(() => {
    loadAll().catch(() => tell({ tone: "error", text: t("chat.cantOpen.body") }));
  }, [loadAll, tell, t]);
  const row = useRowTarget(loadTo);
  const { show: showStored } = row;
  const [heading, setHeading] = useState<string | undefined>(undefined);
  const showRow = useCallback(
    (rowId: number, at?: string) => {
      setPanel(null);
      setHeading(at);
      showStored(rowId);
    },
    [showStored],
  );
  // Read at the press, so a growing reply does not draw every message again.
  const latest = useRef(entries);
  useEffect(() => {
    latest.current = entries;
  }, [entries]);
  const messagePlace = useMemo(
    () => ({
      chat: draftKey,
      show: showRow,
      questionOf: (rowId: number) => {
        const entry = latest.current[entryOfRow(latest.current, rowId)];
        // A reply that fits the screen has its question in view already.
        if (!entry || !thread.current?.isTall(entry.id)) return null;
        return questionBefore(latest.current, entry.id);
      },
    }),
    [draftKey, showRow],
  );
  useEffect(() => {
    if (openAt === undefined || !chat.loaded) return;
    showRow(openAt);
    onOpened?.();
  }, [openAt, chat.loaded, showRow, onOpened]);
  const find = useFind(entries, () => thread.current?.reading() ?? null);
  const found = useSeek(seek, entries, chat.loaded);

  // A message sent here takes the reader to it.
  const sentHere = lastSentHere(chat.pending);
  useEffect(() => {
    if (sentHere) thread.current?.toEnd();
  }, [sentHere]);

  const settled = useSettledAnswers((answer) =>
    answer.key.startsWith("ask:") && answer.botId === botId && answer.topic === topic
      ? chat.loaded && chat.connected
        ? chat.asks.some((ask) => askAnswerKey(botId, ask.id) === answer.key)
        : null
      : null,
  );

  // What the thread's rows take is kept stable, so a streaming reply redraws only itself.
  const { react, aside, send } = chat;
  const focusComposer = useCallback(() => composer.current?.focus(), []);
  const { dictateInto, readAloud } = voice;
  const showMarked = useCallback(
    ({ file, name: fileName, version }: FileMark) => {
      switch (file.kind) {
        case "folder":
          return showFile({ kind: "folder", path: file.path });
        case "chat":
          return showFile({
            kind: "chat",
            door: file.door,
            path: file.path,
            name: fileName,
            size: version.size,
          });
        case "app":
          return showFile({ kind: "app", name: file.app, page: file.page });
        case "preview": {
          const drawn = latest.current.findLast(
            (entry) =>
              entry.kind === "turn" &&
              entry.groups.some((group) => group.kind === "text" && group.text.includes(file.path)),
          );
          if (drawn) thread.current?.show(drawn.id);
          else tell({ tone: "error", text: t("files.marks.pageNotFound") });
        }
      }
    },
    [showFile, t, tell],
  );
  const readTakeable = useCallback(
    () => takeable(entries, { botId, botName: name, reader }),
    [entries, botId, name, reader],
  );
  const {
    taking,
    passage,
    bar: takeBar,
  } = useTaking({ chat: draftKey, botId, read: readTakeable });
  const quoting = useQuotes({
    quotes,
    onQuotes: setQuotes,
    focus: focusComposer,
    onFile: showMarked,
    mic: dictateInto,
  });
  const quote = quoting.add;
  const showSentMark = useShowSentMark(entries, quoting.showSent);
  const ctx = useMemo<TurnContext>(
    () => ({
      botId,
      topic,
      hue,
      botName: name,
      receipts: chat.receipts,
      kept: chat.kept,
      onRespond: respond,
      ...(askFirstShown === "on" ? { onStopAsking: () => setAskFirst(false) } : {}),
      onReact: (reaction, rowId) => {
        if (reaction) setPlaying({ expression: reactionExpression(reaction) });
        return react(reaction, rowId);
      },
      onQuote: quote,
      asking: {
        send: (asked, question) => {
          thread.current?.toEnd(true);
          aside(withQuotes([asked], question)).catch(() =>
            tell({ tone: "error", text: t("chat.quotes.askFailed") }),
          );
        },
        mic: dictateInto,
      },
      ...(passage ? { onTask: passage } : {}),
      ...(manages ? { onModel: () => openModel() } : {}),
      ...(talks
        ? {
            onCheck: (words: string[]) => {
              thread.current?.toEnd(true);
              void send(t("claims.ask", { words: words.map((each) => `> ${each}`).join("\n>\n") }));
            },
          }
        : {}),
      replyActions: readAloud,
      memorySaid,
    }),
    [
      botId,
      topic,
      hue,
      name,
      chat.receipts,
      chat.kept,
      respond,
      askFirstShown,
      setAskFirst,
      react,
      quote,
      aside,
      dictateInto,
      passage,
      manages,
      openModel,
      talks,
      send,
      readAloud,
      memorySaid,
      tell,
      t,
    ],
  );
  const withModel = useCallback((chosen: () => void) => openModel("", chosen), [openModel]);
  const replyNotes = useChatReplyNotes({
    botId,
    topic,
    entries,
    reader,
    resend: chat.resend,
    open: talks && !busy,
    shared: audience !== null,
    openModel: manages ? withModel : null,
  });
  const putDraft = useCallback((text: string) => composer.current?.setText(text), []);
  const keep = useKeepLater(draftKey, audience?.revision, (files: LocalFile[]) =>
    composer.current?.addFiles(files),
  );
  const keepLater = async (text: string, files: StagedFile[], sendAt?: number) => {
    const picked = pickedFiles(files);
    // The message goes with the files themselves, so one the phone no longer has keeps it back.
    if (!picked.every(isHere)) {
      tell({ tone: "error", text: t("phone.files.notRead") });
      composer.current?.addFiles(picked.filter(isHere));
      return false;
    }
    const kept = await keep(text, picked, sendAt);
    if (kept) for (const file of picked) removeTemporary(file.uri);
    return kept;
  };
  const leaving = useRef<StagedFile[]>([]);
  const compose = useChatCompose({
    chatKey: draftKey,
    chat,
    draft: kept,
    commands,
    manages,
    put: putDraft,
    onSent: () => {
      dropSent(leaving.current);
      thread.current?.stick();
      readNext();
    },
    onModel: openModel,
    onLater: keepLater,
    ...(paused || stoppedBy ? { onHold: keepLater } : {}),
    onModelRefused: () =>
      tell({ text: `${t("botPage.notGiven.title", { name })}. ${t("botPage.notGiven.body")}` }),
  });
  const sendMarked = useMarkedSend({
    chat: draftKey,
    quotes: compose.editing ? NO_QUOTES : quotes,
    send: (
      text: string,
      files: StagedFile[],
      sending: MarksSending,
      copied: boolean,
      how: SendWay | SendAt | undefined,
    ) => {
      // An edit begun meanwhile keeps the message for when it ends.
      if (sending && compose.editing) return;
      // A message with files waits for the reply rather than changing its course.
      leaving.current = files;
      compose.submit(text, files, copied && how === "redirect" ? "queue" : how, sending);
    },
  });
  const transcript = useTranscript(name, entries);
  const problem = useSendProblem(chat.error, name);
  // Once its turn runs, the thread says that the reply goes on.
  const carrying = chat.turn ? null : chat.carry;

  const empty = chat.loaded && entries.length === 0;
  const settingUp = bot?.settingUp === true;
  // Nobody wrote here yet: an earlier page still to load may hold a message.
  const unasked =
    chat.loaded && chat.cursor === null && !entries.some(({ kind }) => kind === "user");
  const { starters, firstWork } = useStarters(botId, { settingUp, enabled: unasked });
  const startWith = (message: string) => putDraft(withStarter(draft, message, starters));
  // A file its Bot worked on again opens by the newest address the conversation gives it.
  const reading = useMemo(
    () =>
      panelFile?.kind === "chat"
        ? { ...panelFile, path: newestAddress(entries, panelFile.path) }
        : panelFile,
    [panelFile, entries],
  );

  if (chat.gone || (bots.isSuccess && !bot)) return <BotGone botId={botId} />;

  const asked = failure?.asked;
  const shownName = machine?.botName ?? name;

  const foot = (
    <View className="w-full max-w-2xl gap-3 self-center px-4 pt-3 pb-8">
      {firstWork && unasked && !empty && !busy ? (
        <Starters starters={starters} onStarter={startWith} />
      ) : null}
      {[helpers.turn, helpers.background].map((each, index) => (
        <HelperCards
          key={index}
          botId={botId}
          topic={topic}
          botName={name}
          helpers={each}
          onStop={chat.stopHelper}
        />
      ))}
      {!carrying && tellsStop(chat, entries) ? <QuietNote>{t("chat.stopped")}</QuietNote> : null}
      {voice.forgotten ? <QuietNote>{t("call.status.unheard")}</QuietNote> : null}
      {carrying ? (
        <CarryCard
          botId={botId}
          topic={topic}
          name={name}
          carry={carrying}
          reader={reader}
          manages={manages}
          onModel={(chosen) => openModel("", chosen)}
        />
      ) : failure ? (
        <FailureCard
          botId={botId}
          topic={topic}
          name={name}
          error={failure.error}
          failure={failure.failure}
          onModel={() => openModel()}
          {...(asked?.text && !bySomeoneElse(asked.author, reader)
            ? { onRetry: (instead) => void chat.send(instead ?? asked.text) }
            : {})}
        />
      ) : null}
      {chat.goal?.status === "active" && chat.goal.turnsUsed === 0 && talks ? (
        <GoalCard goal={chat.goal} onEdit={() => setGoalOpen(true)} />
      ) : null}
      <OpenQuestions botId={botId} topic={topic} name={name} hue={hue} />
      <RoutineOffers offers={offers} />
      {paused ? (
        <>
          <PausedNotice>{t("chat.held.noteEveryBot")}</PausedNotice>
          <AskOwner botId={botId} everyBot />
        </>
      ) : stoppedBy ? (
        <>
          <BudgetNote by={stoppedBy} name={name}>
            {t("chat.held.note")}
          </BudgetNote>
          <AskOwner botId={botId} />
        </>
      ) : problem ? (
        <ErrorNote {...problem} />
      ) : null}
      <KeptAnswers answers={settled} />
      {looseAsks(chat).map((ask) => (
        <AskCard
          key={ask.id}
          ask={ask}
          botId={botId}
          hue={hue}
          botName={name}
          topic={topic}
          numbered
          onRespond={(answer, receipt) => respond(ask.id, answer, receipt)}
        />
      ))}
      {looseConnections(chat).map((operation) => (
        <ConnectCard key={operation.id} botId={botId} name={name} hue={hue} operation={operation} />
      ))}
      {chat.asides.map((each) => (
        <AsideCard
          key={each.id}
          aside={each}
          botId={botId}
          onDismiss={() => chat.dismissAside(each.id)}
        />
      ))}
    </View>
  );

  const addItems: MenuAction[] = [
    ...(manages
      ? [
          {
            label: `${t("chat.tools.thinking")} · ${t(`models.levels.${chat.info.thinking ?? "auto"}`)}`,
            icon: Sparkles,
            onPress: () => setAdding("thinking"),
          },
        ]
      : []),
    { label: t("lessons.title"), icon: GraduationCap, onPress: () => setAdding("teach") },
    ...(connections
      ? [
          {
            label: connections.label,
            icon: LayoutGrid,
            onPress: () => go(`/bots/${botId}/connections`),
          },
        ]
      : []),
    ...(askFirstShown
      ? [
          {
            label: `${t("chat.composer.askFirst.label")}: ${t(
              askFirstShown === "on" ? "chat.composer.askFirst.ask" : "chat.composer.askFirst.go",
            )}`,
            icon: askFirstShown === "on" ? ShieldCheck : ShieldOff,
            onPress: () => setAdding("asking"),
          },
        ]
      : []),
  ];
  // A sheet shows over whatever full-screen page holds it: a comment's field stands in the picture,
  // the panel or the chat, whichever is on top.
  const onTop = pictures.shown ? (
    <PictureLightbox
      {...pictures.shown}
      steps={pictures.steps}
      onClose={pictures.close}
      over={quoting.surface}
    />
  ) : (
    quoting.surface
  );
  const lookout = {
    note: appearance.appearance.lookout ? chat.lookout : null,
    carrying: compose.carrying,
    botName: name,
    open: chat.openNote,
    explain: chat.explainNote,
    answer: (answer: Parameters<typeof chat.answerNote>[0]) => void chat.answerNote(answer),
    ask: () => {
      const note = chat.lookout;
      if (!note || draft.trim()) return false;
      putDraft(
        noteQuote(note, {
          intro: t("chat.lookout.quoteIntro"),
          tag: t(`chat.lookout.${note.tag}`),
        }),
      );
      compose.carry(note.id);
      return true;
    },
    turnOff: () => {
      void chat.answerNote("dismissed");
      appearance.update({ lookout: false });
    },
  };

  const screen = (
    <View testID="chat" className="flex-1 bg-bg">
      {find.open ? (
        <FindBar
          query={find.query}
          onQuery={find.search}
          current={find.current}
          total={find.total}
          onStep={find.step}
          onClose={find.end}
        />
      ) : (
        <ChatHeader
          botId={botId}
          hue={hue}
          name={shownName}
          faceState={faceState}
          playing={playing}
          status={machine?.status ?? status}
          showBack={!wide}
          topic={topic}
          goal={chat.goal}
          loop={chat.loop}
          askFirst={askFirstShown}
          thinking={chat.info.thinking}
          onControl={chat.control}
          onGoalTerms={() => setGoalOpen(true)}
          onAskFirst={setAskFirst}
          onChangeModel={manages ? () => openModel() : undefined}
          onFind={() => {
            find.begin();
            void loadAll().catch(() => undefined);
          }}
          onPins={() => setPanel("pins")}
          pinCount={pins.pins.length}
          onCopy={() => {
            void setStringAsync(transcript().text).then(
              (done) => done && tell({ text: t("chat.menu.copied") }),
            );
          }}
          onExport={() => setExporting(true)}
          onShare={() => {
            const { title, text } = transcript();
            void Share.share({ title, message: text }).catch(() => undefined);
          }}
          onInfo={() => setPanel("info")}
          actions={voice.callButton}
        />
      )}
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <View className="flex-1">
          {chat.loaded && !empty ? (
            <PinsProvider value={pins.value}>
              <MessagePlaceContext.Provider value={messagePlace}>
                <PreviewProvider value={previewChat}>
                  <ReplyNotesContext.Provider value={replyNotes}>
                    <Thread
                      ref={thread}
                      entries={entries}
                      ctx={ctx}
                      editableRow={busy ? null : editableRow}
                      reader={reader}
                      firstNew={firstNew}
                      editingRow={compose.editingRow}
                      onEdit={compose.edit}
                      onRetry={compose.retry}
                      onTakeBack={compose.takeBack}
                      onQueued={compose.changeQueued}
                      hasEarlier={chat.cursor !== null}
                      loadingEarlier={chat.loadingOlder}
                      onEarlier={onEarlier}
                      spoken={voice.spoken}
                      hit={find.hit ?? found}
                      target={row.target}
                      heading={heading}
                      onReached={row.reached}
                      onAtEnd={setAtEnd}
                      waiting={openAsks}
                      onAskAway={setAskAway}
                      foot={foot}
                    />
                  </ReplyNotesContext.Provider>
                </PreviewProvider>
              </MessagePlaceContext.Provider>
            </PinsProvider>
          ) : (
            <ScrollView keyboardShouldPersistTaps="handled" keyboardDismissMode="interactive">
              <View className="w-full max-w-2xl self-center px-4">
                {empty ? (
                  <EmptyChat
                    botId={botId}
                    hue={hue}
                    name={name}
                    role={bot?.description}
                    settingUp={settingUp}
                    starters={starters}
                    onStarter={startWith}
                  />
                ) : chat.historyFailed || offline || !online ? (
                  <CantOpen
                    online={online}
                    botId={botId}
                    hue={hue}
                    detail={machine?.status}
                    onRetry={() => {
                      if (offline) roster.retry();
                      chat.retryHistory();
                    }}
                  />
                ) : (
                  <ChatSkeleton />
                )}
              </View>
              {foot}
            </ScrollView>
          )}
        </View>
        <View
          style={{ paddingBottom: typing ? 8 : Math.max(insets.bottom, 8) }}
          className="w-full max-w-2xl gap-2 self-center px-4 pt-2"
        >
          {atEnd || !chat.loaded || empty ? null : (
            <LatestButton onClick={() => thread.current?.toEnd(true)} />
          )}
          <AboveBox
            connection={
              chat.loaded && !(chat.connected && online) ? <ConnectionLine online={online} /> : null
            }
            running={<RunningCommands processes={processes} onStop={stopProcess} />}
            lines={
              talks
                ? [
                    askAway !== null && !empty ? (
                      <AskAwayLine name={name} onShow={() => thread.current?.showAsk()} />
                    ) : null,
                    memoryLine,
                    costLine,
                  ]
                : []
            }
            tray={
              <ChatTray
                botId={botId}
                topic={topic}
                name={name}
                main={bot?.isDefault === true}
                lookout={lookout}
              />
            }
            readers={
              topic && audience ? (
                <TopicAudience
                  botId={botId}
                  topic={topic}
                  audience={audience}
                  onChanged={refreshAudience}
                />
              ) : topic && empty ? (
                <OwnTopicReaders botId={botId} topic={topic} keep={draft.trim() !== ""} />
              ) : null
            }
            later={
              <>
                {topic ? null : <ChatCall botId={botId} name={name} />}
                {takeBar}
                <LaterStrip
                  key={`later-${draftKey}`}
                  chat={draftKey}
                  {...(audience?.revision === undefined ? {} : { audience: audience.revision })}
                />
              </>
            }
          />
          <Composer
            ref={composer}
            botId={botId}
            topic={topic}
            onThing={quoting.name}
            botName={name}
            {...(topicTitle
              ? { placeholder: t("topics.placeholder", { name: shortName(topicTitle) }) }
              : {})}
            suggestion={
              chat.asks.length > 0 || !appearance.appearance.suggestNext ? null : chat.suggestion
            }
            draft={draft}
            onDraft={setDraft}
            quotes={quoting.strip}
            busy={busy}
            editing={compose.editing}
            preparing={sendMarked.preparing}
            onStopEditing={compose.stopEditing}
            commands={commands}
            attached={attached}
            {...(chat.info.busyInput ? { busyInput: chat.info.busyInput } : {})}
            onSubmit={(text, files, how) => void sendMarked.submit(text, files, how)}
            onSendLater={(text, files, at) => void sendMarked.submit(text, files, { at })}
            onStop={() => void chat.stop()}
            addItems={addItems}
            addDot={
              connections?.waiting === true || (askFirstShown !== null && askFirstShown !== "on")
            }
            accessory={voice.dictation}
          />
          {typing ? null : (
            <ChatBar botId={botId} botName={shownName} hue={hue} topic={topic} onPanel={setPanel} />
          )}
        </View>
      </KeyboardAvoidingView>

      {voice.surface}
      <ChatDrawer
        tab={panel}
        onTab={setPanel}
        onClose={() => setPanel(null)}
        botId={botId}
        topic={topic}
        name={name}
        busy={busy}
        info={chat.info}
        askFirst={askFirst}
        onChangeModel={manages ? () => openModel() : undefined}
        onNewTopic={talks ? startTopic : undefined}
        pins={pins.pins}
        pinsFailed={pins.failed}
        onPinsRetry={pins.retry}
        onShow={showRow}
        shared={audience !== null}
        onUnpin={(pin) => void pins.unpin(pin)}
        entries={entries}
        older={chat.cursor === null ? null : { busy: chat.loadingOlder, load: onWhole }}
        file={reading}
        onFile={showFile}
        run={panelRun}
        onRun={showRun}
        preview={previewChat}
        version={turnsDone}
        over={panel ? onTop : null}
      />
      {panel ? null : onTop}
      <AskFirstItems
        state={askFirstShown}
        name={name}
        open={adding === "asking"}
        onClose={() => setAdding(null)}
        onChange={setAskFirst}
      />
      {manages ? (
        <ThinkingSub
          botId={botId}
          name={name}
          thinking={chat.info.thinking}
          open={adding === "thinking"}
          onClose={() => setAdding(null)}
          onChangeModel={() => openModel()}
        />
      ) : null}
      <TeachSheet
        // What was typed for one chat is never sent into another.
        key={`teach-${draftKey}`}
        open={adding === "teach"}
        onOpenChange={(open) => setAdding(open ? "teach" : null)}
        botId={botId}
        // Where others read along a Bot opens nothing of one person's, so the lesson gets a topic
        // of its own.
        {...(audience
          ? {}
          : {
              chat: {
                botId,
                topic,
                upload: chat.upload,
                // It waits for the reply being written rather than changing its course.
                send: (text: string, files: StagedFile[]) =>
                  chat.send(text, files, { how: "queue" }),
              },
            })}
      />
      {goalOpen && chat.goal ? (
        <GoalSheet goal={chat.goal} chat={chat} onClose={() => setGoalOpen(false)} />
      ) : null}
      <ExportSheet
        open={exporting}
        onOpenChange={setExporting}
        botId={botId}
        topic={topic}
        name={name}
      />
      <ModelSheet
        key={model.query}
        open={model.open}
        onOpenChange={(open) => setModel((now) => ({ ...now, open }))}
        bot={{ id: botId, name, hue }}
        query={model.query}
        onChosen={() => model.chosen?.()}
      />
    </View>
  );
  return (
    <PanelFileContext.Provider value={showFile}>
      <PanelRunContext.Provider value={showRun}>
        <ChatRunsContext.Provider value={chatRuns}>
          <SnapshotsContext.Provider value={snapshots}>
            <BranchContext.Provider value={talks ? branch : null}>
              <MarkingContext.Provider value={talks ? quoting.marking : null}>
                <SentMarkContext.Provider value={showSentMark}>
                  <ChatPicturesContext.Provider value={showPictures}>
                    <TakingContext.Provider value={taking}>{screen}</TakingContext.Provider>
                  </ChatPicturesContext.Provider>
                </SentMarkContext.Provider>
              </MarkingContext.Provider>
            </BranchContext.Provider>
          </SnapshotsContext.Provider>
        </ChatRunsContext.Provider>
      </PanelRunContext.Provider>
    </PanelFileContext.Provider>
  );
}
