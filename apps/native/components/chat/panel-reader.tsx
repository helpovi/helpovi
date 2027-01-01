import {
  chatFileKey,
  chatPageReader,
  chatSlidesReader,
  handedOverIn,
  markedFileKey,
  type TimelineEntry,
  UPDATES_IN_PLACE,
  viewerOf,
} from "@helpovi/core";
import { useOpenVersion, useFirstVersion } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button, IconButton } from "@helpovi/ui-native/components/button";
import { ListSkeleton } from "@helpovi/ui-native/components/states";
import { Text } from "@helpovi/ui-native/components/text";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Maximize2, Share } from "lucide-react-native";
import { type ReactNode, useContext, useMemo, useState } from "react";
import { ActivityIndicator, I18nManager, Image, View } from "react-native";

import { FileReader } from "@/components/files/file-view";
import { SaveAs } from "@/components/files/save-as";
import { saveBlob, saveFolderFile, useDownload } from "@/components/files/shared";
import { ChangedLine } from "@/components/files/undo-change";
import { VersionLine } from "@/components/files/version-line";
import { FileContent, type FileSource } from "@/components/files/viewers";
import { Lightbox, LightboxDownload } from "@/components/lightbox";
import { type MarkableFile, MarkingContext, useFileMarks } from "@/components/marks/marking";
import { usePictureMarks } from "@/components/marks/picture";
import type { PictureSteps } from "@/lib/picture-steps";
import { useSession } from "@/lib/session";
import { openedFile, removeTemporary, useOpenedRound } from "@/lib/temporary-files";

import { chatMark, useChatFileDownload, useReadChatFile } from "./chat-file";
import { type PanelFile, panelFileName } from "./panel-file";

/**
 * A file a chat named, read through its door and shown by its kind, with a line when its Bot changed
 * it. `turns` grows when a turn ends.
 */
export function ChatFile({
  botId,
  file,
  turns,
}: {
  botId: string;
  file: Extract<PanelFile, { kind: "chat" }>;
  turns?: number;
}) {
  const { t } = useTranslation();
  const { client } = useSession();
  const read = useReadChatFile();
  const download = useChatFileDownload(botId);
  const quotes = useContext(MarkingContext)?.quotes;
  const key = markedFileKey(file);
  const version = useOpenVersion(
    { kind: "chat", botId, door: file.door, path: file.path },
    { at: null, size: file.size },
    {
      inPlace: UPDATES_IN_PLACE.has(viewerOf(file.name)),
      heldBy: () => Boolean(quotes?.some(({ mark }) => mark && markedFileKey(mark.file) === key)),
      ...(turns === undefined ? {} : { turns }),
    },
  );
  const { at, size } = version.shown;
  const source = useMemo<FileSource>(
    () => ({
      name: file.name,
      size,
      key: (as) => chatFileKey(botId, file, as, { at, size }),
      read: (signal) => read(file.door, botId, file.path, signal),
      page: chatPageReader(client, file.door, botId, file.path),
      slides: chatSlidesReader(client, file.door, botId, file.path),
      src: null,
      elsewhere: (
        <Button
          testID="download"
          variant="primary"
          icon={Share}
          busy={download.isPending}
          onPress={() => download.mutate(file)}
        >
          {t("phone.files.share")}
        </Button>
      ),
      mark: chatMark(file),
    }),
    [botId, file, at, size, download, client, read, t],
  );
  if (!version.ready) return <ListSkeleton rows={4} />;
  return (
    <>
      <VersionLine version={version} />
      <FileContent source={source} />
    </>
  );
}

/** The head of what the panel shows over its tab: the way back, its name and its actions. */
export function ReaderHead({
  title,
  backLabel,
  onBack,
  children,
}: {
  title: string;
  backLabel: string;
  onBack: () => void;
  children?: ReactNode;
}) {
  return (
    <View className="flex-row items-center gap-1 px-2">
      <IconButton
        testID="panel-back"
        icon={I18nManager.isRTL ? ChevronRight : ChevronLeft}
        label={backLabel}
        onPress={onBack}
      />
      <Text size="subhead" strong numberOfLines={1} accessibilityRole="header" className="flex-1">
        {title}
      </Text>
      {children}
    </View>
  );
}

/** Brings a file of the panel to this phone's storage, through the door it opens by. */
function useSavePanelFile(botId: string, file: PanelFile) {
  const session = useSession();
  const read = useReadChatFile();
  return file.kind === "folder"
    ? saveFolderFile(session, file.path)
    : saveBlob((signal) => read(file.door, botId, file.path, signal));
}

/**
 * One file read inside the panel: the way back to the tab under it, the name, the phone's share
 * sheet, a Markdown file as Word or PDF and, for a working-folder file, its Files page (edit and
 * history).
 */
export function PanelReader({
  botId,
  file,
  turns,
  entries,
  backLabel,
  onBack,
  onLeave,
}: {
  botId: string;
  file: PanelFile;
  /** Grows when a turn ends, when the Bot may have changed the file. */
  turns: number;
  /** The chat the file was opened from, whose newest reply about it may have changed it. */
  entries: TimelineEntry[];
  backLabel: string;
  onBack: () => void;
  /** Closes the panel and goes to a page. */
  onLeave: (path: `/${string}`) => void;
}) {
  const { t } = useTranslation();
  const name = panelFileName(file);
  const save = useSavePanelFile(botId, file);
  const folderDownload = useDownload();
  const chatDownload = useChatFileDownload(botId);
  // A file its Bot worked on again has a newer address and stays the one that is open.
  const id = markedFileKey(file);
  const handed = useMemo(() => handedOverIn(entries, file), [entries, file]);
  return (
    <View testID="panel-reader" className="flex-1 gap-3">
      <ReaderHead title={name} backLabel={backLabel} onBack={onBack}>
        <IconButton
          testID="panel-share"
          icon={Share}
          label={t("phone.files.shareNamed", { name })}
          disabled={folderDownload.isPending || chatDownload.isPending}
          onPress={() =>
            file.kind === "folder" ? folderDownload.mutate(file.path) : chatDownload.mutate(file)
          }
        />
        {viewerOf(name) === "markdown" ? (
          <SaveAs
            look="icon"
            size="sm"
            source={{
              name: name.replace(/\.[^.]+$/, ""),
              text: async () => {
                const kept = await openedFile(name, save);
                try {
                  return await kept.text();
                } finally {
                  removeTemporary(kept.uri);
                }
              },
              ...(file.kind === "folder" ? { path: file.path } : {}),
            }}
          />
        ) : null}
        {file.kind === "folder" ? (
          <IconButton
            testID="panel-full"
            icon={Maximize2}
            label={t("chat.panel.openInFiles", { file: name })}
            onPress={() => onLeave(`/files/view?${new URLSearchParams({ path: file.path })}`)}
          />
        ) : null}
      </ReaderHead>
      {handed ? (
        <View className="px-4">
          <ChangedLine key={`changed:${id}`} {...handed} />
        </View>
      ) : null}
      {file.kind === "folder" ? (
        <FileReader key={file.path} path={file.path} turns={turns} />
      ) : (
        <ChatFile key={id} botId={botId} file={file} turns={turns} />
      )}
    </View>
  );
}

interface PictureLightboxProps {
  botId: string;
  file: PanelFile;
  onClose: () => void;
  /** What opens over the picture: the field of a comment on it. */
  over?: ReactNode;
  /** The pictures before and after it in the conversation. */
  steps?: PictureSteps | null;
}

/**
 * A picture a tab or a message lists, over the whole screen: its name, the phone's share sheet and
 * the picture, which fingers bring closer and comments mark.
 */
export function PictureLightbox(props: PictureLightboxProps) {
  const { file } = props;
  if (file.kind === "folder") return <FolderPicture {...props} path={file.path} />;
  return <PictureShown {...props} mark={chatMark(file)} />;
}

/** The version a comment on a working-folder picture names comes from its folder's listing. */
function FolderPicture({ path, ...props }: PictureLightboxProps & { path: string }) {
  return <PictureShown {...props} mark={useFirstVersion(path)} />;
}

function PictureShown({
  botId,
  file,
  mark,
  onClose,
  over,
  steps,
}: PictureLightboxProps & { mark: MarkableFile | null }) {
  const { t } = useTranslation();
  const save = useSavePanelFile(botId, file);
  const round = useOpenedRound();
  const name = panelFileName(file);
  const marks = usePictureMarks(useFileMarks(mark), name);
  const folderDownload = useDownload();
  const chatDownload = useChatFileDownload(botId);
  const [room, setRoom] = useState({ width: 0, height: 0 });
  // The shape of the copy at `uri`, null when it cannot be drawn: the next picture has its own.
  const [read, setRead] = useState<{ uri: string; ratio: number | null } | null>(null);
  const picture = useQuery({
    queryKey: [
      ...(file.kind === "folder"
        ? ["files", "blob", file.path, "picture"]
        : chatFileKey(botId, file, "blob")),
      "phone",
      round,
    ],
    queryFn: async ({ signal }) => (await openedFile(name, (place) => save(place, signal))).uri,
    // A working-folder picture is read again on each opening, in case it changed.
    staleTime: file.kind === "folder" ? 0 : Number.POSITIVE_INFINITY,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    meta: { ownErrorState: true },
  });
  const uri = picture.data;
  const ratio = read && read.uri === uri ? read.ratio : null;
  const broken = read !== null && read.uri === uri && read.ratio === null;
  // The box has the picture's own shape, so a comment's place is a part of the picture.
  const width = ratio === null ? room.width : Math.min(room.width, room.height * ratio);
  const height = ratio === null ? room.height : width / ratio;
  return (
    <Lightbox
      open
      onClose={onClose}
      title={name}
      steps={steps}
      // A finger that marks a place would move the picture too.
      zooms={!marks.picking}
      actions={
        <>
          {ratio !== null ? marks.button : null}
          <LightboxDownload
            name={name}
            busy={folderDownload.isPending || chatDownload.isPending}
            onDownload={() =>
              file.kind === "folder" ? folderDownload.mutate(file.path) : chatDownload.mutate(file)
            }
          />
        </>
      }
    >
      {picture.isError || broken ? (
        <View className="flex-1 items-center justify-center px-6">
          <Text tone="ink-2">{t("files.view.loadError")}</Text>
        </View>
      ) : uri ? (
        <View
          onLayout={({ nativeEvent }) => setRoom(nativeEvent.layout)}
          className="size-full flex-1 items-center justify-center"
        >
          <View style={{ width, height }}>
            <Image
              key={uri}
              source={{ uri }}
              accessible
              accessibilityLabel={name}
              resizeMode="contain"
              onLoad={({ nativeEvent: { source } }) => {
                if (source.width > 0 && source.height > 0)
                  setRead({ uri, ratio: source.width / source.height });
              }}
              onError={() => setRead({ uri, ratio: null })}
              className="size-full"
            />
            {ratio === null ? null : marks.overlay}
          </View>
        </View>
      ) : (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator accessibilityLabel={t("common.loading")} />
        </View>
      )}
      {over}
    </Lightbox>
  );
}
