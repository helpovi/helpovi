import type { ReadChatPage, ReadGroupPage } from "@helpovi/api/schemas/owner-reads";
import { joinList, useTranslation } from "@helpovi/i18n";
import {
  type InfiniteData,
  useInfiniteQuery,
  type UseInfiniteQueryResult,
  useQueries,
  useQuery,
} from "@tanstack/react-query";
import { useMemo, useState } from "react";

import { channelRows, filterReads, previewPaths, readEntries, type ReadEntry } from "../index.ts";
import { useApi } from "./api.ts";
import { NAMELESS_BOT } from "./bot-name.ts";
import { useBotList } from "./bots-page.ts";
import { errorCodeOf } from "./error-key.ts";
import { usePeople } from "./people.ts";

/** How often an open conversation asks for new messages; no event tells an owner about them. */
const LIVE_MS = 15_000;
const SHOWN = 50;

/** What others wrote leaves the device's memory with the page that showed it. */
const PRIVATE = { gcTime: 0, meta: { ownErrorState: true } } as const;

export interface ReadsFilter {
  person: string | null;
  bot: string | null;
}

/** How a conversation of somebody else is named: its people, its kind and title, and its Bots. */
function useReadWords() {
  const { t, i18n } = useTranslation();
  const bots = useBotList().data;
  const names = (list: readonly string[]) => joinList(list, i18n.language);
  const bot = (id: string) => bots?.find((each) => each.id === id)?.name ?? NAMELESS_BOT;
  return {
    bot,
    who: ({ people }: Pick<ReadEntry, "people">) =>
      people.length > 0 ? names(people.map(({ name }) => name)) : t("people.chats.nobody"),
    line: ({ kind, title, botIds, archived }: Omit<ReadEntry, "key" | "place">) =>
      [
        t(`people.chats.kind.${kind}`),
        title,
        names(botIds.map(bot)),
        archived ? t("people.chats.archived") : null,
      ]
        .filter(Boolean)
        .join(" · "),
    /** What stands where a message box would. */
    foot: ({ people }: Pick<ReadEntry, "people">) =>
      people.length > 0
        ? t("people.chats.with", { names: names(people.map(({ name }) => name)) })
        : t("people.chats.withNobody"),
  };
}

/** Everyone's conversations for an owner, of one Bot or of all, narrowed by person and words. */
export function useOwnerReads({ person, bot }: ReadsFilter) {
  const { t, i18n } = useTranslation();
  const { orpc } = useApi();
  const words = useReadWords();
  const bots = useBotList();
  const { list: accounts, everyone } = usePeople(true);
  const [typed, setTyped] = useState("");
  const [shown, setShown] = useState(SHOWN);
  const read = (bots.data ?? []).filter(({ id }) => bot === null || id === bot);
  const chats = useQueries({
    queries: read.map(({ id }) => ({
      ...orpc.ownerReads.list.queryOptions({ input: { botId: id } }),
      ...PRIVATE,
    })),
  });
  const groups = useQuery({ ...orpc.ownerReads.groups.queryOptions(), ...PRIVATE });
  const all = readEntries(
    read.map(({ id }, index) => ({ botId: id, chats: chats[index]?.data ?? [] })),
    groups.data ?? [],
  );
  const found = filterReads(all, { person, bot, words: typed });
  const every = [...chats, groups];
  const missing = [
    ...read.filter((_, index) => chats[index]?.isError).map(({ name }) => name),
    ...(groups.isError ? [t("people.chats.groupsFailed")] : []),
  ];
  const errors = [bots.error, ...every.map(({ error }) => error)];
  return {
    words,
    typed,
    setTyped,
    entries: found.slice(0, shown),
    more: found.length > shown ? () => setShown(shown + SHOWN) : null,
    /** Whether there is anything to narrow at all. */
    any: all.length > 0,
    pending: bots.isPending || (all.length === 0 && every.some(({ isPending }) => isPending)),
    refused: errors.some((error) => errorCodeOf(error) === "FORBIDDEN"),
    failed: bots.isError || missing.length > 0,
    missing: joinList(missing, i18n.language),
    retry: () => {
      if (bots.isError) void bots.refetch();
      if (accounts.isError) void accounts.refetch();
      for (const query of every) if (query.isError) void query.refetch();
    },
    people: [
      { value: "", label: t("people.chats.everyone") },
      ...everyone.map(({ id, name }) => ({ value: id, label: name })),
    ],
    bots: [
      { value: "", label: t("people.chats.everyBot") },
      ...(bots.data ?? []).map(({ id, name }) => ({ value: id, label: name })),
    ],
  };
}

/** Deleted, or the reader is no owner any more. */
function over(error: unknown): "gone" | "refused" | null {
  const code = errorCodeOf(error);
  if (code === "GONE" || code === "NOT_FOUND") return "gone";
  return code === "FORBIDDEN" ? "refused" : null;
}

const live = ({ state }: { state: { error: unknown } }) => (over(state.error) ? false : LIVE_MS);

/** Somebody's conversation with a Bot, to read only, with new messages as they come. */
export function useOwnerReadChat(botId: string, session: string) {
  const { orpc } = useApi();
  const words = useReadWords();
  const query: UseInfiniteQueryResult<InfiniteData<ReadChatPage>> = useInfiniteQuery({
    ...orpc.ownerReads.read.infiniteOptions({
      input: (cursor: string | undefined) => ({
        botId,
        session,
        ...(cursor ? { cursor } : {}),
      }),
      initialPageParam: undefined as string | undefined,
      getNextPageParam: (page) => page.cursor ?? undefined,
    }),
    ...PRIVATE,
    refetchInterval: live,
  });
  const pages = query.data?.pages;
  const messages = useMemo(
    () => (pages ?? []).toReversed().flatMap((page) => page.messages),
    [pages],
  );
  const chat = pages?.[0]?.chat;
  return {
    query,
    words,
    chat: chat ? { ...chat, botIds: [botId] } : null,
    rows: useMemo(() => channelRows(messages), [messages]),
    /** Where the pages its replies draw are read. */
    paths: useMemo(() => previewPaths(messages.map(({ previews }) => previews)), [messages]),
    over: over(query.error),
  };
}

/** What was said in a group, to read only, with new messages as they come. */
export function useOwnerReadGroup(groupId: string) {
  const { orpc } = useApi();
  const words = useReadWords();
  const query: UseInfiniteQueryResult<InfiniteData<ReadGroupPage>> = useInfiniteQuery({
    ...orpc.ownerReads.readGroup.infiniteOptions({
      input: (before: number | undefined) => ({ groupId, ...(before ? { before } : {}) }),
      initialPageParam: undefined as number | undefined,
      getNextPageParam: (page) => page.before ?? undefined,
    }),
    ...PRIVATE,
    refetchInterval: live,
  });
  const pages = query.data?.pages;
  const messages = useMemo(
    () => (pages ?? []).toReversed().flatMap((page) => page.messages),
    [pages],
  );
  const group = pages?.[0]?.group;
  return {
    query,
    words,
    chat: group
      ? { ...group, kind: "group" as const, title: group.name, line: null, archived: false }
      : null,
    rows: useMemo(() => channelRows(messages), [messages]),
    paths: useMemo(() => previewPaths([]), []),
    over: over(query.error),
  };
}
