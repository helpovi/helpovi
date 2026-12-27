import { fileCategory } from "@novogent/api/schemas/file-kinds";
import { dateFormat, type FoundLink } from "@novogent/core";
import { useChatFinds } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button, IconButton } from "@novogent/ui-native/components/button";
import { Icon } from "@novogent/ui-native/components/icon";
import { Pressable } from "@novogent/ui-native/components/pressable";
import { EmptyState, ListSkeleton, LoadError } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { FileX2, Globe, Link2, type LucideIcon, MessageSquareQuote } from "lucide-react-native";
import { type ReactNode, useState } from "react";
import { View } from "react-native";

import { FILE_ICONS } from "@/components/files/icons";
import { openLink } from "@/lib/browser";
import { useSession } from "@/lib/session";

import type { PanelItem } from "./panel-file";

/** The rows a group shows before "Show all". */
const FIRST = 6;

/** Shows a stored message of the chat, at the heading of a reply when one is named. */
export type ShowMessage = (rowId: number, heading?: string) => void;

const iconOf = (name: string) => FILE_ICONS[fileCategory(name)];

/**
 * What the chat holds besides words, in four groups, newest first: files the Bot made, files people
 * sent, links and the web pages the Bot opened. Every row leads back to its message; an address said
 * several times is one row with its count.
 */
export function FindsList({
  botId,
  topic,
  name,
  version,
  onFile,
  onShow,
}: {
  botId: string;
  topic: string | null;
  name: string;
  version: number;
  onFile: (file: PanelItem) => void;
  onShow: ShowMessage;
}) {
  const { t } = useTranslation();
  const { workspace } = useSession();
  const { query, finds, empty } = useChatFinds({ botId, topic, version });
  if (query.isError)
    return (
      <View className="px-5">
        <LoadError message={t("chat.finds.failed")} onRetry={() => void query.refetch()} />
      </View>
    );
  if (query.isPending || (empty && query.hasNextPage))
    return (
      <View className="px-5">
        <ListSkeleton rows={6} />
      </View>
    );
  if (empty)
    return (
      <View className="px-5">
        <EmptyState
          art={<Icon icon={Link2} size={24} />}
          title={t("chat.finds.empty")}
          body={t("chat.finds.emptyHint", { name })}
        />
      </View>
    );
  const linkRows = (links: readonly FoundLink[]) =>
    links.map(({ href, title, host, count, rowId, at }) => (
      <FindRow
        key={href}
        rowId={rowId}
        at={at}
        title={title}
        icon={Globe}
        note={host}
        count={count}
        link
        onOpen={() => void openLink(href, workspace.origin)}
        onShow={onShow}
      />
    ));
  return (
    <View testID="finds" className="gap-5 px-3 pt-1">
      <Group
        id="made"
        title={t("chat.finds.made", { name })}
        rows={finds.made.map(({ rowId, at, name: file, file: held }) => (
          <FindRow
            key={`${rowId}-${file}`}
            rowId={rowId}
            at={at}
            title={file}
            icon={held ? iconOf(file) : FileX2}
            note={held ? undefined : t("chat.finds.gone")}
            onOpen={
              held
                ? () =>
                    onFile({
                      kind: "chat",
                      door: held.kind === "image" ? "image" : "deliverable",
                      path: held.path,
                      name: file,
                      size: held.size,
                    })
                : undefined
            }
            onShow={onShow}
          />
        ))}
      />
      <Group
        id="sent"
        title={t("chat.finds.sent")}
        rows={finds.sent.map(({ rowId, at, file }) => (
          <FindRow
            key={`${rowId}-${file.path}`}
            rowId={rowId}
            at={at}
            title={file.name}
            icon={iconOf(file.name)}
            onOpen={
              // A voice note plays where it was said.
              file.kind === "audio"
                ? undefined
                : () =>
                    onFile({
                      kind: "chat",
                      door: file.kind === "image" ? "image" : "attachment",
                      path: file.path,
                      name: file.name,
                      size: null,
                    })
            }
            onShow={onShow}
          />
        ))}
      />
      <Group id="links" title={t("chat.finds.links")} rows={linkRows(finds.links)} />
      <Group id="pages" title={t("chat.finds.pages", { name })} rows={linkRows(finds.pages)} />
      {query.hasNextPage ? (
        <View className="items-center">
          <Button
            testID="finds-earlier"
            busy={query.isFetchingNextPage}
            onPress={() => void query.fetchNextPage()}
          >
            {t("chat.finds.earlier")}
          </Button>
        </View>
      ) : null}
    </View>
  );
}

function Group({ id, title, rows }: { id: string; title: string; rows: ReactNode[] }) {
  const { t } = useTranslation();
  const [all, setAll] = useState(false);
  if (rows.length === 0) return null;
  return (
    <View testID={`finds-${id}`}>
      <Text size="caption" strong tone="ink-2" accessibilityRole="header" className="px-2.5 pb-1">
        {title}
      </Text>
      {all ? rows : rows.slice(0, FIRST)}
      {!all && rows.length > FIRST ? (
        <View className="items-start pt-1">
          <Button size="sm" variant="quiet" onPress={() => setAll(true)}>
            {t("chat.finds.all", { count: rows.length })}
          </Button>
        </View>
      ) : null}
    </View>
  );
}

function FindRow({
  rowId,
  at,
  title,
  icon,
  note,
  count = 1,
  link = false,
  onOpen,
  onShow,
}: {
  rowId: number;
  at: number | null;
  title: string;
  icon: LucideIcon;
  note?: string | undefined;
  /** How many messages name it. */
  count?: number;
  /** A press leaves for a web page. */
  link?: boolean;
  onOpen?: (() => void) | undefined;
  onShow: ShowMessage;
}) {
  const { t, i18n } = useTranslation();
  const said = [
    note,
    at === null ? null : dateFormat(i18n.language, { dateStyle: "medium" }).format(at * 1000),
    count > 1 ? t("chat.finds.times", { count }) : null,
  ]
    .filter(Boolean)
    .join(" · ");
  const body = (
    <>
      <Icon icon={icon} tone="ink-2" />
      <View className="min-w-0 flex-1">
        <Text size="subhead" numberOfLines={2}>
          {title}
        </Text>
        {said ? (
          <Text size="caption" tone="ink-2">
            {said}
          </Text>
        ) : null}
      </View>
    </>
  );
  const look = "min-h-11 min-w-0 flex-1 flex-row items-center gap-2.5 rounded-xl px-2.5 py-1.5";
  return (
    <View className="flex-row items-center gap-1">
      {onOpen ? (
        <Pressable
          accessibilityRole={link ? "link" : "button"}
          accessibilityLabel={[title, said].filter(Boolean).join(", ")}
          onPress={onOpen}
          className={look}
        >
          {body}
        </Pressable>
      ) : (
        <View accessible className={look}>
          {body}
        </View>
      )}
      <IconButton
        testID="finds-show"
        icon={MessageSquareQuote}
        label={t("chat.finds.show", { title })}
        onPress={() => onShow(rowId)}
      />
    </View>
  );
}
