import { fileSize } from "@novogent/core";
import {
  handedVersionKey,
  useFileBots,
  useFileTime,
  useHandedFile,
  useSayBot,
  type VersionRow,
} from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button, IconButton } from "@novogent/ui-native/components/button";
import { ListGroup, Row, Tile } from "@novogent/ui-native/components/list";
import { Page } from "@novogent/ui-native/components/page";
import { Menu } from "@novogent/ui-native/components/select";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { EmptyState, ListSkeleton, LoadError } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { Ellipsis, FileText, RotateCcw, Share, Trash2 } from "lucide-react-native";
import { useRef, useState } from "react";
import { View } from "react-native";

import { back, go, leaveFor } from "@/lib/go";
import { useSession } from "@/lib/session";

import { useSentSlides } from "./sent-slides";
import { saveBlob, useShare } from "./shared";
import { FileContent, type FileSource } from "./viewers";

const BACK = "/files/handed-over";

/**
 * A file a Bot handed over: the version that shows, the versions kept of it, and the files of
 * nearly its name. The versions come first, and picking one shows it under them.
 */
export function HandedFileView({ id }: { id: string }) {
  const { t, i18n } = useTranslation();
  const page = useHandedFile(id);
  const { file, rows, shown } = page;
  const bots = useFileBots();
  const sayBot = useSayBot();
  const fileTime = useFileTime();
  const [menu, setMenu] = useState(false);
  const [asking, setAsking] = useState(false);
  const data = file.data;

  if (!data || page.missing)
    return (
      <Page title={t("files.versions.title")} onBack={() => back(BACK)}>
        {page.missing ? (
          <EmptyState title={t("files.versions.missing")} />
        ) : file.isError ? (
          <LoadError message={t("files.versions.loadError")} onRetry={() => void file.refetch()} />
        ) : (
          <ListSkeleton rows={4} />
        )}
      </Page>
    );

  return (
    <Page
      title={data.name}
      intro={t("files.handedOver.by", { bot: sayBot(bots.get(data.botId)?.name, data.botId) })}
      onBack={() => back(BACK)}
      actions={
        data.canForget ? (
          <IconButton
            testID="file-options"
            variant="raised"
            icon={Ellipsis}
            label={t("files.versions.options")}
            onPress={() => setMenu(true)}
          />
        ) : null
      }
    >
      <ListGroup title={t("files.versions.count", { count: rows.length })} footer={page.note}>
        {rows.map((row) => (
          <Row
            key={row.version.id}
            testID={`version-${row.version.id}`}
            title={row.newest ? t("files.versions.newest", { when: row.when }) : row.when}
            subtitle={row.about}
            // One too large to copy is only listed.
            {...(row.version.kept
              ? {
                  chosen: row.version.id === shown?.version.id,
                  onPress: () => page.pick(row.version.id),
                }
              : {})}
          />
        ))}
      </ListGroup>
      {shown ? (
        <ShownVersion
          key={shown.version.id}
          id={id}
          name={data.name}
          chat={{ botId: data.botId, topic: data.topic }}
          row={shown}
          // An older one that is the newest kept can still take a larger file's place.
          onUse={data.canUse && !shown.newest ? () => page.use.mutate(shown.version.id) : null}
          busy={page.use.isPending}
        />
      ) : (
        <EmptyState
          title={t("files.versions.onlyListed", {
            size: fileSize(rows[0]?.version.size ?? 0, i18n.language),
          })}
        />
      )}
      {data.canUse ? null : (
        <Text size="footnote" tone="ink-2" className="px-1">
          {t("files.versions.problem.elsewhere")}
        </Text>
      )}
      {data.others.length ? (
        <ListGroup title={t("files.versions.others")} footer={t("files.versions.othersNote")}>
          {data.others.map((other) => (
            <Row
              key={other.id}
              testID={`other-file-${other.name}`}
              leading={<Tile icon={FileText} />}
              title={other.name}
              subtitle={`${fileTime(other.at)} · ${t("files.versions.count", { count: other.count })}`}
              opens
              onPress={() => go(`/files/handed/${encodeURIComponent(other.id)}`)}
            />
          ))}
        </ListGroup>
      ) : null}
      <Menu
        open={menu}
        onClose={() => setMenu(false)}
        title={data.name}
        actions={[
          {
            label: t("files.versions.forget"),
            icon: Trash2,
            danger: true,
            onPress: () => setAsking(true),
          },
        ]}
      />
      <ForgetSheet
        open={asking}
        name={data.name}
        busy={page.forget.isPending}
        onClose={() => setAsking(false)}
        onForget={(done) => page.forget.mutate(undefined, { onSuccess: done })}
      />
    </Page>
  );
}

function ShownVersion({
  id,
  name,
  chat,
  row: { version },
  onUse,
  busy,
}: {
  id: string;
  name: string;
  chat: { botId: string; topic: string | null };
  row: VersionRow;
  /** Puts it back in the file's place; null for the newest, or where the server cannot. */
  onUse: (() => void) | null;
  busy: boolean;
}) {
  const { t } = useTranslation();
  const { client } = useSession();
  const share = useShare();
  const slides = useSentSlides();
  const read = (signal?: AbortSignal) =>
    client.fileVersions.open({ id, version: version.id }, { signal });
  const download = (
    <Button
      testID="download-version"
      icon={Share}
      busy={share.isPending}
      onPress={() => share.mutate([{ name, save: saveBlob(read) }])}
    >
      {t("phone.files.share")}
    </Button>
  );
  const source: FileSource = {
    name,
    size: version.size,
    key: (as) => [...handedVersionKey(id, version.id), as],
    read,
    page: null,
    slides: (signal) => slides(name, read, signal),
    src: null,
    elsewhere: download,
  };
  const { rowId } = version;
  return (
    <View className="gap-4">
      <View className="flex-row flex-wrap items-center gap-2">
        {onUse ? (
          <Button
            testID="use-version"
            variant="primary"
            icon={RotateCcw}
            busy={busy}
            onPress={onUse}
          >
            {t("files.versions.use")}
          </Button>
        ) : null}
        {download}
        {rowId === null ? null : (
          <Button
            testID="show-in-chat"
            variant="quiet"
            onPress={() =>
              go(
                `/bots/${encodeURIComponent(chat.botId)}?row=${rowId}${
                  chat.topic ? `&topic=${encodeURIComponent(chat.topic)}` : ""
                }`,
              )
            }
          >
            {t("files.versions.showInChat")}
          </Button>
        )}
      </View>
      <FileContent source={source} />
    </View>
  );
}

/** The one question before the kept versions go, because nothing brings them back. */
function ForgetSheet({
  open,
  name,
  busy,
  onClose,
  onForget,
}: {
  open: boolean;
  name: string;
  busy: boolean;
  onClose: () => void;
  onForget: (done: () => void) => void;
}) {
  const { t } = useTranslation();
  const gone = useRef(false);
  return (
    <Sheet
      open={open}
      onClose={() => {
        if (!busy) onClose();
      }}
      // The page under the sheet leaves only once the sheet has.
      onGone={() => {
        if (gone.current) leaveFor(BACK);
      }}
      title={t("files.versions.confirm.title", { name })}
      footer={
        <View className="gap-2">
          <Button
            testID="forget-versions-confirm"
            variant="danger"
            size="lg"
            busy={busy}
            onPress={() =>
              onForget(() => {
                gone.current = true;
                onClose();
              })
            }
          >
            {t("files.versions.confirm.confirm")}
          </Button>
          <Button testID="keep-versions" size="lg" disabled={busy} onPress={onClose}>
            {t("files.versions.confirm.cancel")}
          </Button>
        </View>
      }
    >
      <Text tone="ink-2" className="px-5">
        {t("files.versions.confirm.text")}
      </Text>
    </Sheet>
  );
}
