import type { Bot } from "@helpovi/api/schemas/bots";
import type { HandedOver as HandedFiles } from "@helpovi/api/schemas/files";
import { fileSize, findIn } from "@helpovi/core";
import {
  useFileBots,
  useFileTime,
  useSayBot,
  useVersionsLine,
  useVersionSpace,
} from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button, buttonVariants, IconButton } from "@helpovi/ui/components/button";
import { SearchField } from "@helpovi/ui/components/search-field";
import { Select } from "@helpovi/ui/components/select";
import { Spinner } from "@helpovi/ui/components/spinner";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { ArrowDownToLine } from "lucide-react";
import { useState } from "react";

import { useWorkTitle } from "@/components/board/work-switch";
import { useChatFileDownload } from "@/components/chat/chat-file";
import { Page } from "@/components/page";
import { ListGroup, Row } from "@/components/settings/list";
import { EmptyState, ListSkeleton, LoadError, Notice } from "@/components/states";
import { orpc } from "@/utils/orpc";

import { FileTile } from "./entries";

type HandedFile = HandedFiles["files"][number];

/** The rows of a white card, each one under a line that starts past its tile. */
export const cardRows =
  "card flex flex-col py-1 [&>li]:relative [&>li:not(:first-child)]:before:absolute [&>li:not(:first-child)]:before:start-17.5 [&>li:not(:first-child)]:before:end-4 [&>li:not(:first-child)]:before:top-0 [&>li:not(:first-child)]:before:h-px [&>li:not(:first-child)]:before:bg-line";

/**
 * A file a Bot handed over in its chat: the file with the Bot's face at its corner, who sent it,
 * when and its size, how many versions Helpovi kept of it, and a download. One in the working
 * folder opens there; any other opens on its versions.
 */
export function HandedRow({ file, bot }: { file: HandedFile; bot: Bot | undefined }) {
  const { t, i18n } = useTranslation();
  const sayBot = useSayBot();
  const fileTime = useFileTime();
  const download = useChatFileDownload(file.botId);
  const versions = useVersionsLine()(file.versions);
  const opens =
    "flex min-w-0 flex-1 items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-focus-ring";
  const meta = [
    t("files.handedOver.by", { bot: sayBot(bot?.name, file.botId) }),
    file.at === null ? null : fileTime(file.at),
    fileSize(file.size, i18n.language),
  ]
    .filter(Boolean)
    .join(" · ");
  const body = (
    <>
      <FileTile name={file.name} folder={false} size="lg" bot={bot} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-subhead font-medium compact:text-body">
          {file.name}
        </span>
        <span className="block truncate text-caption text-ink-3 tabular-nums compact:text-footnote">
          {meta}
        </span>
      </span>
    </>
  );
  return (
    <li data-handed={file.name} className="flex min-h-16 items-center gap-1 py-2 pe-2 ps-3.5">
      {file.folderPath ? (
        <Link to="/files/view" search={{ path: file.folderPath }} data-open className={opens}>
          {body}
        </Link>
      ) : versions ? (
        <Link to="/files/handed/$fileId" params={{ fileId: versions.id }} className={opens}>
          {body}
        </Link>
      ) : (
        <span className="flex min-w-0 flex-1 items-center gap-3">{body}</span>
      )}
      {versions ? (
        <Link
          to="/files/handed/$fileId"
          params={{ fileId: versions.id }}
          data-versions={file.versions?.count}
          aria-label={t("files.versions.named", { name: file.name, versions: versions.text })}
          className={buttonVariants({ size: "sm" })}
        >
          {versions.text}
        </Link>
      ) : null}
      <IconButton
        variant="soft"
        size="md"
        data-download
        aria-busy={download.isPending || undefined}
        disabled={download.isPending}
        label={t("files.downloadNamed", { name: file.name })}
        onClick={() => download.mutate({ door: "deliverable", path: file.path, name: file.name })}
      >
        {download.isPending ? (
          <Spinner className="size-4.5" />
        ) : (
          <ArrowDownToLine aria-hidden strokeWidth={1.8} />
        )}
      </IconButton>
    </li>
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
  const long = files.length > SHORT;
  const makers = [...new Set(files.map((file) => file.botId))];
  const words = query.trim();
  const shown = long
    ? files.filter(
        (file) => (!by || file.botId === by) && (!words || findIn(file.name, words).length > 0),
      )
    : files;
  return (
    <>
      {long ? (
        <div className="flex flex-wrap items-center gap-2">
          <SearchField
            name="handed-search"
            label={t("files.handedOver.search")}
            value={query}
            onChange={setQuery}
            className="min-w-48 flex-1 compact:max-w-72"
          />
          {makers.length > 1 ? (
            <Select
              aria-label={t("files.handedOver.bot")}
              name="handed-bot"
              value={by}
              onValueChange={setBy}
              options={[
                { value: "", label: t("files.handedOver.anyBot") },
                ...makers.map((id) => ({ value: id, label: sayBot(bots.get(id)?.name, id) })),
              ]}
              className="min-w-40 flex-1 compact:max-w-56"
            />
          ) : null}
        </div>
      ) : null}
      {shown.length === 0 ? (
        <div id="handed-over-no-match" role="status" className="py-8 text-center">
          <p className="text-footnote text-pretty text-ink-2">{t("files.handedOver.noMatch")}</p>
          <Button
            className="mt-3"
            data-action="clear-handed"
            onClick={() => {
              setQuery("");
              setBy("");
            }}
          >
            {t("files.filter.clear")}
          </Button>
        </div>
      ) : (
        <ul id="handed-over" className={cardRows}>
          {shown.map((file) => (
            <HandedRow key={`${file.botId}:${file.path}`} file={file} bot={bots.get(file.botId)} />
          ))}
        </ul>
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
    <ListGroup>
      <Row
        id="version-space"
        title={t("files.versions.space.title")}
        subtitle={space.note}
        wrap
        folds
        trailing={
          <Select
            aria-label={t("files.versions.space.title")}
            name="versionSpace"
            value={space.value}
            onValueChange={space.set}
            disabled={space.busy}
            options={space.options}
            className="w-36 shrink-0 rounded-full"
          />
        }
      />
    </ListGroup>
  );
}

/**
 * The files Bots handed over in their chats, newest first, each one a download. As the Files
 * `section` itself it is all that somebody who is no owner sees of the files.
 */
export function HandedOver({ section = false }: { section?: boolean }) {
  const { t } = useTranslation();
  const title = useWorkTitle(t("files.title"));
  const handed = useQuery({
    ...orpc.files.handedOver.queryOptions(),
    meta: { ownErrorState: true },
  });

  return (
    <Page
      title={section ? title : t("files.handedOver.title")}
      intro={t(section ? "files.handedOver.sectionIntro" : "files.handedOver.intro")}
      back={{ to: section ? "/" : "/files" }}
    >
      {handed.isPending ? (
        <ListSkeleton label={t("common.loading")} rows={4} />
      ) : handed.isError ? (
        <LoadError
          message={t("files.handedOver.loadError")}
          retry={t("common.retry")}
          onRetry={() => void handed.refetch()}
        />
      ) : (
        <section aria-label={t("files.handedOver.title")} className="flex flex-col gap-3">
          {handed.data.partial ? (
            <Notice role="status">{t("files.handedOver.partial")}</Notice>
          ) : null}
          {handed.data.files.length === 0 ? (
            <EmptyState id="handed-over-empty">{t("files.handedOver.empty")}</EmptyState>
          ) : (
            <HandedList files={handed.data.files} />
          )}
          <VersionSpace />
        </section>
      )}
    </Page>
  );
}
