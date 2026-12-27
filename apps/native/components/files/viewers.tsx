import type { SlidesView } from "@novogent/api/schemas/documents";
import type { PageFile } from "@novogent/api/schemas/files";
import {
  codeLanguage,
  errorCode,
  type FileViewer,
  nameOf,
  prettyJson,
  sameVersion,
  splitFrontMatter,
  unpacks,
  UPDATES_IN_PLACE,
  VIEW_LIMIT,
  viewerOf,
  usePageOrCode,
} from "@novogent/core";
import { useOpenVersion, useBroken } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Segmented } from "@novogent/ui-native/components/segmented";
import { EmptyState, ListSkeleton, LoadError } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import type { ReadFile } from "@novogent/ui-native/file-readers";
import { FlashList } from "@shopify/flash-list";
import { useQuery } from "@tanstack/react-query";
import { Image } from "expo-image";
import { type ReactNode, useContext, useMemo, useState } from "react";
import { Pressable, View } from "react-native";

import { LiveFrame } from "@/components/chat/live-frame";
import { CodeBlock, Markdown, MONO } from "@/components/chat/markdown";
import { Lightbox } from "@/components/lightbox";
import {
  type FileMarks,
  type MarkableFile,
  MarkingContext,
  useFileMarks,
} from "@/components/marks/marking";
import { usePictureMarks } from "@/components/marks/picture";
import { PointBar, PointButton } from "@/components/marks/pointing";
import { MarkedText, MarkedWhole } from "@/components/marks/words";
import { useSession } from "@/lib/session";
import { openedFile, removeTemporary, useOpenedRound } from "@/lib/temporary-files";

import { CsvReader } from "./csv-reader";
import { DocumentView, FullScreen, useStage } from "./document-view";
import { DownloadButton, type ListedFile, OpenButtons, UnpackButton } from "./file-actions";
import { AudioReader, VideoReader } from "./players";
import { type FileBytes, fileUrl, type Save, saveBlob, saveFolderFile } from "./shared";
import SlidesReader from "./slides-reader";
import { VersionLine } from "./version-line";

/**
 * Where a reader takes a file from: the working folder through the server's file route, or a door
 * a chat's files are read through.
 */
export interface FileSource {
  name: string;
  /** Bytes, when known: a larger file than its viewer takes is not read. */
  size: number | null;
  /** Names the file's content in the query cache, read as text, bytes or a blob. */
  key: (as: "text" | "bytes" | "blob" | "page" | "slides") => readonly unknown[];
  read: (signal?: AbortSignal) => Promise<FileBytes>;
  /** Brings the file to the phone's storage without holding it in memory, where the server can. */
  save?: Save;
  /** A web page with its pictures put in and its styles compiled; null draws the page as written. */
  page: ((signal?: AbortSignal) => Promise<PageFile>) | null;
  /** A file of slides as the server draws them; without it, slides open elsewhere only. */
  slides?: (signal?: AbortSignal) => Promise<SlidesView>;
  /** The server's address a picture or a player loads itself; null brings the file first. */
  src: string | null;
  /** What it offers when it cannot show here: the share sheet, and other apps to open it in. */
  elsewhere: ReactNode;
  /** The file as a comment on it names it; none for one a Bot could not find by that name. */
  mark?: MarkableFile;
}

/** A working-folder file as a reader's source; `at` (its last change) reads it again once it changed. */
function useFolderSource(file: ListedFile): FileSource {
  const session = useSession();
  return {
    name: nameOf(file.path),
    size: file.size,
    key: (as) => ["files", as, file.path, file.at],
    read: async (signal) => {
      const response = await fetch(fileUrl(session, file.path), {
        headers: session.headers(),
        signal,
      });
      if (!response.ok) throw Object.assign(new Error("read failed"), { status: response.status });
      return response.blob();
    },
    save: saveFolderFile(session, file.path),
    page: (signal) => session.client.files.page({ path: file.path }, { signal }),
    slides: (signal) => session.client.files.slides({ path: file.path }, { signal }),
    src: `${fileUrl(session, file.path)}&v=${file.at ?? 0}`,
    elsewhere: (
      <>
        <DownloadButton path={file.path} primary />
        {unpacks({ folder: false, name: nameOf(file.path) }) ? (
          <UnpackButton path={file.path} />
        ) : null}
        <OpenButtons file={file} />
      </>
    ),
    mark: {
      file: { kind: "folder", path: file.path },
      name: nameOf(file.path),
      at: file.at,
      size: file.size,
    },
  };
}

/** What a file offers when it cannot show here: share it, or open it in another app. */
function ElsewhereNotice({
  source,
  marks = null,
  children,
}: {
  source: FileSource;
  marks?: FileMarks | null;
  children: string;
}) {
  return (
    <MarkedWhole marks={marks}>
      <EmptyState
        title={children}
        action={<View className="flex-row flex-wrap justify-center gap-2">{source.elsewhere}</View>}
      />
    </MarkedWhole>
  );
}

/** Why a file did not open, in the person's words. */
function useReadProblem(): (error: unknown) => string {
  const { t } = useTranslation();
  return (error) =>
    errorCode(error) === "FORBIDDEN" ? t("phone.files.refused") : t("files.view.loadError");
}

const onto = (source: FileSource) => source.save ?? saveBlob(source.read);

/** The file's words. The copy they are read from goes at once. */
function useText(source: FileSource) {
  return useQuery({
    queryKey: source.key("text"),
    queryFn: async ({ signal }) => {
      const file = await openedFile(source.name, (to) => onto(source)(to, signal));
      try {
        return await file.text();
      } finally {
        removeTemporary(file.uri);
      }
    },
    staleTime: Number.POSITIVE_INFINITY,
    meta: { ownErrorState: true },
  });
}

/** The address of the file on this phone, read again once the opened files were emptied. */
export function useOnPhone(source: FileSource, enabled = true) {
  const round = useOpenedRound();
  return useQuery({
    queryKey: [...source.key("blob"), "phone", round],
    queryFn: async ({ signal }) =>
      (await openedFile(source.name, (to) => onto(source)(to, signal))).uri,
    staleTime: Number.POSITIVE_INFINITY,
    enabled,
    meta: { ownErrorState: true },
  });
}

function ImageView({
  source,
  name,
  marks,
  onError,
}: {
  source: { uri: string; headers?: Record<string, string> };
  name: string;
  marks: FileMarks | null;
  onError: () => void;
}) {
  const { t } = useTranslation();
  const stage = useStage();
  const [full, setFull] = useState(false);
  const [ratio, setRatio] = useState(4 / 3);
  const [room, setRoom] = useState(0);
  // The box has the picture's own shape, so a comment's place is a part of the picture.
  const width = Math.min(room, stage * ratio);
  const { button, overlay } = usePictureMarks(marks, name);
  // What came through the session stays in memory; the picture library keeps no copy of it.
  const shared = { source, cachePolicy: "memory", contentFit: "contain" } as const;
  return (
    <>
      {button ? <View className="items-end">{button}</View> : null}
      <View className="rounded-xl bg-fill-1 p-2">
        <View
          onLayout={({ nativeEvent }) => setRoom(nativeEvent.layout.width)}
          className="items-center"
        >
          <View style={{ width, height: width / ratio }}>
            <Pressable
              testID="image"
              accessibilityRole="imagebutton"
              accessibilityLabel={name}
              accessibilityHint={t("common.fullScreen")}
              onPress={() => setFull(true)}
              className="flex-1"
            >
              <Image
                {...shared}
                onLoad={({ source: { width: wide, height } }) => {
                  if (wide > 0 && height > 0) setRatio(wide / height);
                }}
                onError={onError}
                style={{ flex: 1 }}
              />
            </Pressable>
            {overlay}
          </View>
        </View>
      </View>
      <Lightbox open={full} onClose={() => setFull(false)} title={name}>
        <Image
          {...shared}
          accessible
          accessibilityLabel={name}
          style={{ width: "100%", height: "100%" }}
        />
      </Lightbox>
    </>
  );
}

/**
 * A web page of the working folder, drawn live like a reply's preview (ADR-025) with the pictures
 * it names put in and its styles compiled, or its code. A page that cannot be read that way is
 * drawn as written.
 */
function HtmlView({
  source,
  text,
  marks,
}: {
  source: FileSource;
  text: string;
  marks: FileMarks | null;
}) {
  const { t } = useTranslation();
  const stage = useStage();
  const whole = useQuery({
    queryKey: source.key("page"),
    queryFn: ({ signal }) => source.page?.(signal) ?? null,
    enabled: source.page !== null,
    retry: false,
    meta: { ownErrorState: true },
  });
  const page =
    source.page === null || whole.isError ? { text, css: "" } : (whole.data ?? undefined);
  const drawn = page
    ? { page: page.text, css: page.css, title: source.name, surface: "page" as const }
    : null;
  const { shown, setShown, pointing } = usePageOrCode(marks);
  const [full, setFull] = useState(false);
  return (
    <View className="gap-3">
      <Segmented
        look="view"
        surface="ground"
        legend={t("files.view.showAs")}
        value={shown}
        options={[
          { value: "page", label: t("files.view.rendered") },
          { value: "code", label: t("files.view.source") },
        ]}
        onChange={setShown}
      />
      {shown === "code" ? (
        <MarkedText marks={marks} text={text}>
          <CodeBlock lang="html" code={text} />
        </MarkedText>
      ) : drawn ? (
        <MarkedWhole marks={marks}>
          <PointBar pointing={pointing} marks={marks} />
          <View style={{ height: stage }} className="overflow-hidden rounded-xl border border-line">
            <LiveFrame {...drawn} testID="html" pointing={pointing} style={{ flex: 1 }} />
          </View>
          <View className="flex-row flex-wrap items-center justify-end gap-2">
            {marks ? <PointButton pointing={pointing} /> : null}
            <FullScreen onPress={() => setFull(true)} />
          </View>
          <Lightbox open={full} onClose={() => setFull(false)} title={source.name} zooms={false}>
            <LiveFrame {...drawn} style={{ flex: 1 }} />
          </Lightbox>
        </MarkedWhole>
      ) : (
        <ListSkeleton rows={6} />
      )}
    </View>
  );
}

/**
 * A Markdown file: its front matter as the facts it names (or as YAML when it holds more than
 * names and values), then the text, so the block never reads as a rule and a heading.
 */
function MarkdownFile({ text }: { text: string }) {
  const { t } = useTranslation();
  const { front, body } = useMemo(() => splitFrontMatter(text), [text]);
  return (
    <View testID="markdown" className="gap-4 rounded-xl bg-elevated px-4 py-4 shadow-card">
      {front?.fields?.length ? (
        <View
          accessibilityLabel={t("files.view.frontMatter")}
          className="gap-1.5 rounded-lg bg-fill-1 px-4 py-3"
        >
          {front.fields.map((field) => (
            <View key={field.name} accessible>
              <Text size="footnote" tone="ink-2">
                {field.name}
              </Text>
              <Text size="subhead" selectable>
                {field.value}
              </Text>
            </View>
          ))}
        </View>
      ) : front && front.fields === null ? (
        <CodeBlock lang="yaml" code={front.yaml} />
      ) : null}
      <Markdown text={body} />
    </View>
  );
}

/** Text longer than this is drawn in parts as it scrolls: one block of it would hold the phone up. */
const LONG_TEXT = 40_000;
const PART_LINES = 60;

function PlainText({ text }: { text: string }) {
  const stage = useStage();
  const parts = useMemo(() => {
    if (text.length <= LONG_TEXT) return [text];
    const lines = text.split("\n");
    return Array.from({ length: Math.ceil(lines.length / PART_LINES) }, (_, index) =>
      lines.slice(index * PART_LINES, (index + 1) * PART_LINES).join("\n"),
    );
  }, [text]);
  if (parts.length === 1)
    return (
      <View testID="text" className="rounded-xl bg-elevated px-4 py-3 shadow-card">
        <Text size="footnote" selectable style={MONO}>
          {text}
        </Text>
      </View>
    );
  return (
    <View
      testID="text"
      style={{ height: stage }}
      className="rounded-xl bg-elevated px-4 py-3 shadow-card"
    >
      <FlashList
        data={parts}
        nestedScrollEnabled
        keyExtractor={(_, index) => String(index)}
        renderItem={({ item }) => (
          <Text size="footnote" selectable style={MONO}>
            {item}
          </Text>
        )}
      />
    </View>
  );
}

function TextReader({
  source,
  viewer,
  marks,
}: {
  source: FileSource;
  viewer: FileViewer;
  marks: FileMarks | null;
}) {
  const problem = useReadProblem();
  const text = useText(source);
  if (text.isPending) return <ListSkeleton rows={4} />;
  if (text.isError)
    return <LoadError message={problem(text.error)} onRetry={() => void text.refetch()} />;
  if (viewer === "csv") return <CsvReader text={text.data} name={source.name} marks={marks} />;
  if (viewer === "html") return <HtmlView source={source} text={text.data} marks={marks} />;
  const drawn = viewer === "json" ? prettyJson(text.data) : text.data;
  return (
    <MarkedText marks={marks} text={drawn} own={drawn === text.data}>
      {viewer === "markdown" ? (
        <MarkdownFile text={text.data} />
      ) : (viewer === "json" || viewer === "code") && text.data.length <= LONG_TEXT ? (
        <CodeBlock lang={codeLanguage(source.name)} code={drawn} />
      ) : (
        <PlainText text={drawn} />
      )}
    </MarkedText>
  );
}

/** A PDF, a workbook or a Word document, from its copy on the phone. */
function BytesReader({
  source,
  kind,
  marks,
  onBroken,
}: {
  source: FileSource;
  kind: ReadFile;
  marks: FileMarks | null;
  onBroken: () => void;
}) {
  const problem = useReadProblem();
  const file = useOnPhone(source);
  if (file.isPending) return <ListSkeleton rows={6} />;
  if (file.isError)
    return (
      <ElsewhereNotice source={source} marks={marks}>
        {problem(file.error)}
      </ElsewhereNotice>
    );
  return (
    <MarkedWhole marks={marks}>
      <DocumentView uri={file.data} kind={kind} name={source.name} onBroken={onBroken} />
    </MarkedWhole>
  );
}

/**
 * A picture, a recording or a video, from the server's address or its copy on the phone. A drawing
 * (.svg) is a picture too: the picture library draws its shapes and runs nothing of it.
 */
function MediaReader({
  source,
  viewer,
  marks,
  onBroken,
}: {
  source: FileSource;
  viewer: "image" | "svg" | "audio" | "video";
  marks: FileMarks | null;
  onBroken: () => void;
}) {
  const session = useSession();
  const problem = useReadProblem();
  const streams = source.src !== null && viewer !== "svg";
  const file = useOnPhone(source, !streams);
  const { name } = source;
  if (!streams && file.isError)
    return (
      <ElsewhereNotice source={source} marks={marks}>
        {problem(file.error)}
      </ElsewhereNotice>
    );
  const from =
    streams && source.src !== null
      ? { uri: source.src, headers: session.headers() }
      : file.data
        ? { uri: file.data }
        : null;
  if (!from) return <ListSkeleton rows={4} />;
  const shared = { source: from, name, marks };
  if (viewer === "audio") return <AudioReader {...shared} onBroken={onBroken} />;
  if (viewer === "video") return <VideoReader {...shared} onBroken={onBroken} />;
  return <ImageView {...shared} onError={onBroken} />;
}

/** A file shown by its kind, or the ways to open it elsewhere when it cannot be. */
export function FileContent({ source }: { source: FileSource }) {
  const { t } = useTranslation();
  // Another version may open where this one did not.
  const [broken, onBroken] = useBroken(JSON.stringify(source.key("blob")));
  const viewer = viewerOf(source.name);
  const marks = useFileMarks(source.mark ?? null);
  const elsewhere = (why: string) => (
    <ElsewhereNotice source={source} marks={marks}>
      {why}
    </ElsewhereNotice>
  );
  if (viewer === "other" || (viewer === "slides" && !source.slides))
    return elsewhere(t("files.view.noPreview"));
  if ((source.size ?? 0) > VIEW_LIMIT[viewer]) return elsewhere(t("files.view.tooLarge"));
  if (broken) return elsewhere(t("files.view.loadError"));
  if (viewer === "slides")
    return source.slides ? (
      <SlidesReader source={source} read={source.slides} marks={marks} onBroken={onBroken} />
    ) : null;
  if (viewer === "image" || viewer === "svg" || viewer === "audio" || viewer === "video")
    return <MediaReader source={source} viewer={viewer} marks={marks} onBroken={onBroken} />;
  if (viewer === "pdf" || viewer === "xlsx" || viewer === "docx")
    return <BytesReader source={source} kind={viewer} marks={marks} onBroken={onBroken} />;
  return <TextReader source={source} viewer={viewer} marks={marks} />;
}

/**
 * A working-folder file shown by its kind, or the ways to open it elsewhere when it cannot be, with
 * what became of it since it opened. `turns` grows when a Bot may have changed it.
 */
export function Reader({ file, turns }: { file: ListedFile; turns?: number }) {
  const quotes = useContext(MarkingContext)?.quotes;
  const marked = (quotes ?? []).flatMap(({ mark }) =>
    mark?.file.kind === "folder" && mark.file.path === file.path && mark.version.at !== null
      ? [mark.version]
      : [],
  );
  const version = useOpenVersion({ kind: "folder", path: file.path }, file, {
    inPlace: UPDATES_IN_PLACE.has(viewerOf(file.path)),
    heldBy: (shown) => marked.some((each) => sameVersion(each, shown)),
    ...(turns === undefined ? {} : { turns }),
  });
  const { at, size } = version.shown;
  const source = useFolderSource({ path: file.path, at, size });
  return (
    <View className="gap-3">
      <VersionLine
        version={version}
        older={marked.some((each) => !sameVersion(each, version.shown))}
      />
      <FileContent source={source} />
    </View>
  );
}
