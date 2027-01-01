import type { Bot } from "@helpovi/api/schemas/bots";
import { groupView } from "@helpovi/api/schemas/group-id";
import type { Group } from "@helpovi/api/schemas/groups";
import { topicView } from "@helpovi/api/schemas/topic-id";

import { groupWaits } from "../groups/asks.ts";
import { waitingCards, waitingTopics, type AskNeed, type RosterRow } from "../roster.ts";

/** A Bot that waits on the person in its Bot Chat, in one of their topics or in a group. */
export interface PersonNeed {
  /** The conversation it waits in, as `conversationOnScreen` names it. */
  conversation: string;
  bot: Bot;
  topic: string | null;
  /** The group it asks in. */
  group?: { id: string; name: string };
  /** What it needs; a topic does not say before it is opened. */
  kind: AskNeed["kind"] | null;
}

export const needsOf = (rows: RosterRow[]): PersonNeed[] => [
  ...waitingCards(rows).map(({ bot, need }) => ({
    conversation: bot.id,
    bot,
    topic: null,
    kind: need.kind,
  })),
  ...rows.flatMap(({ bot, now }) =>
    waitingTopics(now.work).map(({ topic }) => ({
      conversation: topicView(bot.id, topic),
      bot,
      topic,
      kind: null,
    })),
  ),
];

/** The groups in which a Bot waits on the person, each by the first that does. */
export const groupNeedsOf = (
  groups: readonly Group[],
  rows: readonly RosterRow[],
): PersonNeed[] => {
  const asking = new Map<string, PersonNeed>();
  for (const { bot, need, group } of groupWaits(groups, rows)) {
    if (!group || asking.has(group.id)) continue;
    asking.set(group.id, {
      conversation: groupView(group.id),
      bot,
      topic: null,
      group: { id: group.id, name: group.name },
      kind: need.kind,
    });
  }
  return [...asking.values()];
};

/**
 * The needs that came up since the last look, for a toast in the app. The conversation on screen
 * shows its own request; needs already there at the first look are left to the roster. Returns the
 * conversations that wait now, for the next look.
 */
export function startedWaiting(
  before: ReadonlySet<string> | null,
  waiting: readonly PersonNeed[],
  viewing: string | null,
): { now: Set<string>; fresh: PersonNeed[] } {
  const now = new Set(waiting.map((need) => need.conversation));
  if (before === null) return { now, fresh: [] };
  const fresh = waiting.filter(
    ({ conversation }) => !before.has(conversation) && conversation !== viewing,
  );
  return { now, fresh };
}

/** The words of that toast, which take the Bot's `name`. */
export const needNoticeKey = ({ kind }: PersonNeed) =>
  `notifications.toast.${kind === "approval" || kind === "question" ? kind : "other"}` as const;

const BROWSERS: readonly [RegExp, string][] = [
  [/EdgA?\//, "Edge"],
  [/SamsungBrowser\//, "Samsung Internet"],
  [/OPR\//, "Opera"],
  [/Firefox\/|FxiOS\//, "Firefox"],
  [/CriOS\/|Chrome\/|Chromium\//, "Chrome"],
  [/Safari\//, "Safari"],
];

const SYSTEMS: readonly [RegExp, string][] = [
  [/iPhone|iPod/, "iPhone"],
  [/iPad/, "iPad"],
  [/Android/, "Android"],
  [/Windows/, "Windows"],
  [/Macintosh|Mac OS X/, "Mac"],
  [/CrOS/, "ChromeOS"],
  [/Linux/, "Linux"],
];

/**
 * A name for a device from its browser's user agent, such as "Chrome · Android", the same in
 * every language: browser and system names are product names. Null when neither is known.
 */
export function deviceLabel(userAgent: string): string | null {
  const browser = BROWSERS.find(([pattern]) => pattern.test(userAgent))?.[1];
  const system = SYSTEMS.find(([pattern]) => pattern.test(userAgent))?.[1];
  return [browser, system].filter(Boolean).join(" · ") || null;
}
