import type { ChannelChats, ChannelMessage } from "@helpovi/api/schemas/channel-chats";

import { needsTimeHeader } from "../chat/times.ts";

/** Every conversation of the pages read so far, once; one that moved up while paging comes twice. */
export function everyChat(pages: readonly ChannelChats[]): ChannelChats["chats"] {
  const seen = new Set<string>();
  return pages
    .flatMap((page) => page.chats)
    .filter(({ id }) => (seen.has(id) ? false : Boolean(seen.add(id))));
}

/** How many private conversations of others there are, by their app. */
export function closedByPlatform(pages: readonly ChannelChats[]): [platform: string, n: number][] {
  const counts = new Map<string, number>();
  for (const platform of pages.flatMap((page) => page.closed))
    counts.set(platform, (counts.get(platform) ?? 0) + 1);
  return [...counts];
}

/** What a conversation that is only read knows of each message's place in it. */
type Said = Pick<ChannelMessage, "id" | "at" | "name"> & { from: string; botId?: string | null };

export type ReadRow<M extends Said> =
  | { kind: "time"; id: string; at: number }
  /** `opens` starts a run of one writer's messages, where a group names them. */
  | { kind: "message"; id: string; message: M; opens: boolean };

/** The messages, oldest first, with a time over each one that follows a pause or starts a day. */
export function channelRows<M extends Said>(messages: readonly M[]): ReadRow<M>[] {
  const rows: ReadRow<M>[] = [];
  let before: M | null = null;
  let last: number | null = null;
  for (const message of messages) {
    const { at, id } = message;
    const pause = at !== null && needsTimeHeader(last, at);
    if (pause) rows.push({ kind: "time", id: `time-${id}`, at });
    const opens =
      pause ||
      before?.from !== message.from ||
      before.name !== message.name ||
      before.botId !== message.botId;
    rows.push({ kind: "message", id, message, opens });
    before = message;
    last = at ?? last;
  }
  return rows;
}
