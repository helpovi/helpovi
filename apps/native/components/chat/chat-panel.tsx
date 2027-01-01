import type { AskFirstState, ChatInfo } from "@helpovi/api/schemas/chat";
import type { ChatPin } from "@helpovi/api/schemas/pins";
import type { OlderMessages, TimelineEntry } from "@helpovi/core";
import { type PanelTab, useAccessStatus } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Icon } from "@helpovi/ui-native/components/icon";
import { Pressable } from "@helpovi/ui-native/components/pressable";
import { Sheet } from "@helpovi/ui-native/components/sheet";
import { Text } from "@helpovi/ui-native/components/text";
import { useFocusEffect } from "expo-router";
import {
  Activity,
  AlarmClock,
  Folder,
  Info,
  Link2,
  type LucideIcon,
  MessageSquareText,
  Pin,
} from "lucide-react-native";
import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useBotRights } from "@/components/bot-page/rights";
import { go, type Path } from "@/lib/go";

import { AppReader } from "./app-reader";
import { AskedList } from "./asked-list";
import { BotFiles } from "./bot-files";
import { ChatInfoList } from "./chat-info";
import { FindsList, type ShowMessage } from "./finds-list";
import type { PanelItem } from "./panel-file";
import { NoteReader } from "./note-reader";
import { PanelReader } from "./panel-reader";
import type { PanelReading } from "./panel-run";
import { PinsList } from "./pins-list";
import type { PreviewChat } from "./preview-card";
import { RoutinesPanel } from "./routines-panel";
import { RunReader } from "./run-reader";
import { WorkPanel } from "./work-panel";

/** The panel's tabs on a phone, whose topics have their own sheet in `ChatBar`. */
const TABS = ["info", "work", "routines", "files", "pins", "asked", "finds"] as const;

const ICONS: Record<(typeof TABS)[number], LucideIcon> = {
  info: Info,
  work: Activity,
  routines: AlarmClock,
  files: Folder,
  pins: Pin,
  asked: MessageSquareText,
  finds: Link2,
};

interface PanelProps {
  /** The tab that is open, or null while the panel is closed. */
  tab: PanelTab | null;
  onTab: (tab: PanelTab) => void;
  onClose: () => void;
  botId: string;
  topic: string | null;
  name: string;
  busy: boolean;
  info: ChatInfo;
  askFirst: AskFirstState | null;
  onChangeModel?: (() => void) | undefined;
  onNewTopic?: (() => void) | undefined;
  pins: ChatPin[];
  pinsFailed: boolean;
  onPinsRetry: () => void;
  /** Goes to a message of the chat: a pin's, or one a list of the panel names. */
  onShow: ShowMessage;
  /** Several people write in this chat. */
  shared: boolean;
  onUnpin: (pin: ChatPin) => void;
  entries: TimelineEntry[];
  /** Reads every message before the loaded ones; null once the chat is read to its start. */
  older: OlderMessages | null;
  /** The file or app the panel shows over its tab, if one is open. */
  file: PanelItem | null;
  onFile: (file: PanelItem | null) => void;
  /** The routine run or the note the panel reads over its tab, if one is open. */
  run: PanelReading | null;
  onRun: (run: PanelReading | null) => void;
  /** The chat a run's pages and views draw in, as they do in the thread. */
  preview: PreviewChat;
  /** Grows when a turn ends. */
  version: number;
  /** What opens over the panel: a picture in the lightbox, or the field of a comment. */
  over: ReactNode;
}

/**
 * What the web shows beside a chat, as a sheet: the chat's info, what the Bot works on, its routines
 * and their runs, the Bot's own files, the pinned messages, the person's own messages and the chat's
 * files and links, one at a time. A file a chat names or a tab lists, or an app a reply links, opens
 * over the tab and goes back to it.
 */
export function ChatDrawer(props: PanelProps) {
  const { t } = useTranslation();
  const { tab, onClose, onFile, onRun, over } = props;
  // The tab stays drawn while the sheet leaves.
  const [last, setLast] = useState<PanelTab>(tab ?? "work");
  if (tab !== null && tab !== last) setLast(tab);
  const next = useRef<(() => void) | null>(null);
  /** Closes the panel, and does what was pressed in it once it has left. */
  const leave = (then: () => void) => {
    next.current = then;
    onClose();
  };
  // A row that opens a page of its own would leave the panel standing over that page.
  const closing = useRef(onClose);
  useEffect(() => {
    closing.current = onClose;
  });
  useFocusEffect(useCallback(() => () => closing.current(), []));
  return (
    <Sheet
      open={tab !== null}
      onClose={onClose}
      onGone={() => {
        onFile(null);
        onRun(null);
        const then = next.current;
        next.current = null;
        then?.();
      }}
      title={t("chat.panel.label")}
      fills
    >
      <PanelTabs {...props} tab={last} leave={leave} />
      {over}
    </Sheet>
  );
}

function PanelTabs({
  tab: asked,
  onTab,
  botId,
  topic,
  name,
  busy,
  info,
  askFirst,
  onChangeModel,
  onNewTopic,
  pins,
  pinsFailed,
  onPinsRetry,
  onShow,
  shared,
  onUnpin,
  entries,
  older,
  file,
  onFile,
  run,
  onRun,
  preview,
  version,
  leave,
}: PanelProps & { tab: PanelTab; leave: (then: () => void) => void }) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { may } = useBotRights(botId);
  const company = useAccessStatus();
  // A tab the person's rights leave shut is not offered.
  const shown = TABS.filter(
    (each) => (each !== "files" || company.may("files")) && (each !== "routines" || may("assign")),
  );
  const tab = shown.find((each) => each === asked) ?? "info";
  // The folder the Files tab shows, relative to the Bot's own.
  const [folder, setFolder] = useState("");
  const backLabel = t("chat.panel.back", { tab: t(`chat.panel.${tab}`) });
  const back = () => {
    onFile(null);
    onRun(null);
  };
  const toPage = (path: Path) => leave(() => go(path));
  const toMessage: ShowMessage = (rowId, heading) => leave(() => onShow(rowId, heading));
  const reading = file !== null || run !== null;
  const row = useRef<ScrollView>(null);
  const places = useRef(new Map<PanelTab, number>());
  // The open tab comes into view in a row too narrow for all, with the one before it.
  useEffect(() => {
    row.current?.scrollTo({ x: Math.max(0, (places.current.get(tab) ?? 0) - 72), animated: true });
  }, [tab]);
  return (
    <View className="flex-1 gap-2">
      <ScrollView
        ref={row}
        horizontal
        accessibilityRole="tablist"
        showsHorizontalScrollIndicator={false}
        style={{ flexGrow: 0 }}
        contentContainerStyle={{ flexGrow: 1, justifyContent: "space-between" }}
        contentContainerClassName="gap-1 px-4"
      >
        {shown.map((each) => {
          const open = tab === each;
          return (
            <View
              key={each}
              onLayout={({ nativeEvent }) => places.current.set(each, nativeEvent.layout.x)}
            >
              <Pressable
                testID={`panel-${each}`}
                accessibilityRole="tab"
                accessibilityLabel={t(`chat.panel.${each}`)}
                accessibilityState={{ selected: open }}
                onPress={() => {
                  back();
                  onTab(each);
                }}
                className={`min-h-11 min-w-11 flex-row items-center justify-center gap-2 rounded-full ${
                  open ? "bg-fill-2 px-4" : ""
                }`}
              >
                <Icon icon={ICONS[each]} tone={open ? "ink" : "ink-2"} />
                {open ? (
                  <Text size="footnote" strong numberOfLines={1}>
                    {t(`chat.panel.${each}`)}
                  </Text>
                ) : null}
              </Pressable>
            </View>
          );
        })}
      </ScrollView>
      {run ? (
        <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 12 }}>
          {"note" in run ? (
            <NoteReader
              botId={botId}
              note={run.note}
              backLabel={backLabel}
              onBack={back}
              onLeave={toPage}
            />
          ) : (
            <RunReader
              run={run}
              preview={preview}
              backLabel={backLabel}
              onBack={back}
              onLeave={toPage}
            />
          )}
        </ScrollView>
      ) : file?.kind === "app" ? (
        <AppReader
          key={`${file.name}/${file.page}`}
          app={file}
          backLabel={backLabel}
          onBack={back}
          onLeave={toPage}
        />
      ) : file ? (
        <PanelReader
          botId={botId}
          file={file}
          turns={version}
          entries={entries}
          backLabel={backLabel}
          onBack={back}
          onLeave={toPage}
        />
      ) : null}
      {/* The tab stays under an open file, so its place remains. */}
      <ScrollView
        style={reading ? { display: "none" } : { flex: 1 }}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: insets.bottom + 12 }}
      >
        {tab === "info" ? (
          <ChatInfoList
            botId={botId}
            topic={topic}
            busy={busy}
            name={name}
            info={info}
            askFirst={askFirst}
            onChangeModel={onChangeModel ? () => leave(onChangeModel) : undefined}
            onNewTopic={onNewTopic ? () => leave(onNewTopic) : undefined}
          />
        ) : tab === "routines" ? (
          <RoutinesPanel botId={botId} name={name} onRun={onRun} />
        ) : tab === "files" ? (
          <BotFiles
            botId={botId}
            name={name}
            folder={folder}
            onFolder={setFolder}
            onFile={onFile}
            version={version}
          />
        ) : tab === "pins" ? (
          <PinsList
            name={name}
            pins={pins}
            failed={pinsFailed}
            onRetry={onPinsRetry}
            onShow={toMessage}
            onUnpin={onUnpin}
          />
        ) : tab === "asked" ? (
          <AskedList
            botId={botId}
            topic={topic}
            shared={shared}
            version={version}
            onShow={toMessage}
          />
        ) : tab === "finds" ? (
          <FindsList
            botId={botId}
            topic={topic}
            name={name}
            version={version}
            onFile={onFile}
            onShow={toMessage}
          />
        ) : (
          <WorkPanel
            botId={botId}
            name={name}
            entries={entries}
            older={older}
            hidden={reading}
            onFile={onFile}
            onLeave={toPage}
          />
        )}
      </ScrollView>
    </View>
  );
}
