import type { AppRouterClient } from "@helpovi/api/routers/index";
import { newsAt, type SeenMarks } from "@helpovi/api/schemas/seen";
import { useEffect, useMemo, useRef, useSyncExternalStore } from "react";

import { SeenStore } from "../seen.ts";

const stores = new WeakMap<AppRouterClient, SeenStore>();

/** The one store of a client, so the roster, the groups and the topics write through one queue. */
function storeOf(client: AppRouterClient): SeenStore {
  let store = stores.get(client);
  if (!store) stores.set(client, (store = new SeenStore(client)));
  return store;
}

/** How far the person read each conversation, on every device alike; null until the server said. */
export function useSeen(client: AppRouterClient): { marks: SeenMarks | null; store: SeenStore } {
  const store = storeOf(client);
  const marks = useSyncExternalStore(store.subscribe, store.current, store.current);
  return useMemo(() => ({ marks, store }), [marks, store]);
}

/**
 * The conversation on screen reads as seen when it opens and each time it moves on to a later `at`.
 * One marked as unread while it is open stays marked, because it did not open again.
 */
export function useSeenWhileOpen(
  store: SeenStore,
  chat: string | null,
  at: number | null | undefined,
): void {
  const last = useRef<{ chat: string; at: number } | null>(null);
  // How far it was read is known only once the marks are here.
  const known = useSyncExternalStore(store.subscribe, store.known, store.known);
  useEffect(() => {
    const open = last.current;
    if (open && open.chat !== chat) {
      store.leave(open.chat);
      last.current = null;
    }
    if (!known || chat === null || at === null || at === undefined) return;
    if (last.current && last.current.at >= at) return;
    if (last.current) store.read(chat, at);
    else store.open(chat, at);
    last.current = { chat, at };
  }, [store, chat, at, known]);
}

/** How far the conversation on screen was read when it opened; null when nothing in it was new. */
export function useNewSince(client: AppRouterClient, chat: string | null): number | null {
  const store = storeOf(client);
  const read = () => (chat === null ? null : store.newSince(chat));
  return useSyncExternalStore(store.subscribe, read, read);
}

/**
 * Opening a topic takes off its unread mark, and so does being in it when a reply comes. One the
 * person marks by hand while it is open stays marked, because it did not open again.
 */
export function useOpenedTopic(client: AppRouterClient, topic: string | null): void {
  const { marks, store } = useSeen(client);
  const mark = topic === null ? undefined : marks?.[topic];
  const marked = mark !== undefined && mark < 0;
  const news = newsAt(mark);
  const opened = useRef<string | null>(null);
  const known = marks !== null;
  useEffect(() => {
    if (!known || (opened.current === topic && news === null)) return;
    opened.current = topic;
    if (topic !== null && marked) store.read(topic, 0);
  }, [store, topic, marked, news, known]);
}
