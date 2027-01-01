import type { Bot } from "@helpovi/api/schemas/bots";
import type { HandedOver as HandedFiles } from "@helpovi/api/schemas/files";
import { errorCode, fileSize, findIn } from "@helpovi/core";
import {
  useApi,
  useFileBots,
  useFileTime,
  useSayBot,
  useVersionsLine,
  useVersionSpace,
} from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { hueForBot } from "@helpovi/tokens";
import { ListGroup } from "@helpovi/ui-native/components/list";
import { Page } from "@helpovi/ui-native/components/page";
import { SearchField } from "@helpovi/ui-native/components/search-field";
import { Select } from "@helpovi/ui-native/components/select";
import { EmptyState, ListSkeleton, LoadError, Notice } from "@helpovi/ui-native/components/states";
import { Text } from "@helpovi/ui-native/components/text";
import { Button, IconButton } from "@helpovi/ui-native/components/button";
import { useQuery } from "@tanstack/react-query";
import { CircleAlert, Share } from "lucide-react-native";
import { useState } from "react";
import { ActivityIndicator, Pressable, View } from "react-native";

import { useWorkTitle, WorkSwitch } from "@/components/board/work-switch";
import { BotFace } from "@/components/bot-face";
import { useChatFileDownload } from "@/components/chat/chat-file";
import { useShell } from "@/components/shell/shell-context";
import { TabPage } from "@/components/shell/tab-page";
import { back, go } from "@/lib/go";

import { FileTile } from "./entries";
import { MoreButton, useFirst } from "./long-list";

type HandedFile = HandedFiles["files"][number];

/**
 * A file a Bot handed over in its chat: the file with the Bot's face at its corner, who sent it,
 * when and its size, how many versions Helpovi kept of it, and the share sheet. One in the working
 * folder opens there; any other opens on its versions.
 */
export function HandedRow({ file, bot }: { file: HandedFile; bot: Bot | undefined }) {
  const { t, i18n } = useTranslation();
  const sayBot = useSayBot();
  const fileTime = useFileTime();
  const download = useChatFileDownload(file.botId);
  const versions = useVersionsLine()(file.versions);
  const openVersions = () => {
    if (versions) go(`/files/handed/${encodeURIComponent(versions.id)}`);
  };
  const { folderPath } = file;
  const meta = [
    t("files.handedOver.by", { bot: sayBot(bot?.name, file.botId) }),
    file.at === null ? null : fileTime(file.at),
    fileSize(file.size, i18n.language),
  ]
    .filter(Boolean)
    .join(" · ");
  const save = () => download.mutate({ door: "deliverable", path: file.path, name: file.name });
  return (
    <View className="flex-row items-center">
      <Pressable
        testID={`handed-${file.name}`}
        accessibilityRole="button"
        accessibilityLabel={`${file.name}, ${meta}`}
        onPress={() => {
          if (folderPath) go(`/files/view?path=${encodeURIComponent(folderPath)}`);
          else if (versions) openVersions();
          else save();
        }}
        className="min-h-16 flex-1 flex-row items-center gap-3 py-2 ps-3.5 active:bg-fill-2"
      >
        <FileTile name={file.name} folder={false} size="lg" bot={bot} />
        <View className="flex-1">
          <Text size="subhead" strong numberOfLines={2} ellipsizeMode="middle">
            {file.name}
          </Text>
          <Text size="footnote" tone="ink-3" numberOfLines={2}>
            {meta}
          </Text>
        </View>
      </Pressable>
      {versions ? (
        <Button
          testID={`versions-${file.name}`}
          size="sm"
          accessibilityLabel={t("files.versions.named", {
            name: file.name,
            versions: versions.text,
          })}
          onPress={openVersions}
        >
          {versions.text}
        </Button>
      ) : null}
      <View className="size-control-md me-1.5 items-center justify-center">
        {download.isPending ? (
          <ActivityIndicator accessibilityLabel={t("common.loading")} />
        ) : (
          <IconButton
            icon={Share}
            label={t("phone.files.shareNamed", { name: file.name })}
            onPress={save}
          />
        )}
      </View>
    </View>
  );
}

/** A list up to this long is read at a glance, without a search. */
const SHORT = 8;

/** The handed-over files as one card, found by name or by the Bot that made them once many. */
function HandedList({ files }: { files: readonly HandedFile[] }) {
  const { t } = useTranslation();
  const bots = useFileBots();
  const sayBot = useSayBot();
  const [query, setQuery] = useState("");
  const [by, setBy] = useState("");
  const [all, setAll] = useState(false);
  const long = files.length > SHORT;
  const makers = [...new Set(files.map((file) => file.botId))];
  const words = query.trim();
  const found = long
    ? files.filter(
        (file) => (!by || file.botId === by) && (!words || findIn(file.name, words).length > 0),
      )
    : files;
  const { shown, more } = useFirst(found, all);
  return (
    <>
      {long ? (
        <View className="gap-2">
          <SearchField
            testID="handed-search"
            surface="ground"
            label={t("files.handedOver.search")}
            value={query}
            onChange={setQuery}
          />
          {makers.length > 1 ? (
            <Select
              testID="handed-bot"
              label={t("files.handedOver.bot")}
              value={by}
              onChange={setBy}
              options={[
                { value: "", label: t("files.handedOver.anyBot") },
                ...makers.map((id) => ({
                  value: id,
                  label: sayBot(bots.get(id)?.name, id),
                  art: (
                    <BotFace botId={id} hue={hueForBot(bots.get(id) ?? { id })} size={28} still />
                  ),
                })),
              ]}
            />
          ) : null}
        </View>
      ) : null}
      {found.length === 0 ? (
        <View testID="handed-no-match" className="items-center">
          <EmptyState title={t("files.handedOver.noMatch")} />
          <Button
            testID="clear-handed"
            onPress={() => {
              setQuery("");
              setBy("");
            }}
          >
            {t("files.filter.clear")}
          </Button>
        </View>
      ) : (
        <>
          <ListGroup>
            {shown.map((file) => (
              <HandedRow
                key={`${file.botId}:${file.path}`}
                file={file}
                bot={bots.get(file.botId)}
              />
            ))}
          </ListGroup>
          {more ? <MoreButton onPress={() => setAll(true)} /> : null}
        </>
      )}
    </>
  );
}

/** How much the versions of handed-over files may take on the server, for an owner. */
function VersionSpace() {
  const { t } = useTranslation();
  const space = useVersionSpace();
  if (!space) return null;
  return (
    <ListGroup footer={space.note}>
      <Select
        testID="version-space"
        label={t("files.versions.space.title")}
        value={space.value}
        onChange={space.set}
        disabled={space.busy}
        options={space.options}
      />
    </ListGroup>
  );
}

/**
 * The files Bots handed over in their chats, newest first. As the Files `section` itself it is all
 * that somebody who is no owner sees of the files.
 */
export function HandedOver({ section = false }: { section?: boolean }) {
  const { t } = useTranslation();
  const { wide } = useShell();
  const title = useWorkTitle(t("files.title"));
  const { orpc } = useApi();
  const handed = useQuery({
    ...orpc.files.handedOver.queryOptions(),
    meta: { ownErrorState: true },
  });

  const Frame = section ? TabPage : Page;

  return (
    <Frame
      {...(section ? { pushed: true } : {})}
      title={section ? title : t("files.handedOver.title")}
      intro={t(section ? "files.handedOver.sectionIntro" : "files.handedOver.intro")}
      onBack={() => back(section ? "/" : "/files")}
      lead={section && !wide ? <WorkSwitch /> : undefined}
    >
      {handed.isPending ? (
        <ListSkeleton rows={4} />
      ) : handed.isError ? (
        <LoadError
          message={
            errorCode(handed.error) === "FORBIDDEN"
              ? t("files.notGiven")
              : t("files.handedOver.loadError")
          }
          onRetry={() => void handed.refetch()}
        />
      ) : (
        <>
          {handed.data.partial ? (
            <Notice icon={CircleAlert}>{t("files.handedOver.partial")}</Notice>
          ) : null}
          {handed.data.files.length === 0 ? (
            <EmptyState title={t("files.handedOver.empty")} />
          ) : (
            <HandedList files={handed.data.files} />
          )}
          <VersionSpace />
        </>
      )}
    </Frame>
  );
}
