import { companyMain } from "@helpovi/api/schemas/bot-id";
import type { Bot } from "@helpovi/api/schemas/bots";
import type { Ask } from "@helpovi/api/schemas/chat";
import type {
  CallerRosterBot,
  RosterActivity,
  RosterBot,
  RosterWork,
  Section,
} from "@helpovi/api/schemas/roster";
import { conversationPlace } from "@helpovi/api/schemas/conversation";
import { LOOSE_PLACE, PINNED_PLACE, teamFold } from "@helpovi/api/schemas/section-id";
import type { Group } from "@helpovi/api/schemas/groups";
import { MARKED_UNREAD, newsAt, type SeenMarks } from "@helpovi/api/schemas/seen";

import { readableLine } from "./chat/markdown.ts";
import { dayKey, daysApart, wallClock } from "./reader-clock.ts";

/** What a Bot's face shows on the roster. */
export type RosterFace = "idle" | "thinking" | "working" | "waiting" | "done" | "offline";

/** How long a finished reply keeps the face smiling before it rests. */
export const DONE_MS = 1_600;

/** From this many Bots on, the roster suggests sorting them into sections. */
export const SORT_SUGGESTION_AT = 7;

/** What a Bot waits on the person for, for the screen to put in words. */
export type AskNeed =
  | { kind: "approval"; detail: string | null }
  | { kind: "question"; detail: string | null }
  | { kind: "secret"; detail: string | null }
  | { kind: "password"; detail: string | null }
  | { kind: "code"; detail: string | null }
  | { kind: "login"; detail: string | null };

/** What a roster row's second line says, for the screen to put in words. */
export type RosterSubtitle =
  | { kind: "activity"; activity: RosterActivity }
  /** At work on something other than its Bot Chat: a routine run, a task, a group, another app. */
  | { kind: "elsewhere"; work: RosterWork }
  | { kind: "ask"; need: AskNeed; ask: Ask }
  | { kind: "message"; text: string }
  /** A usage limit stopped the newest reply, and the Bot goes on with it at `at` (ms). */
  | { kind: "carriesOn"; at: number }
  /** The newest reply did not finish. */
  | { kind: "failed" }
  /** Nothing newer than a reply in one of the reader's topics, which they have not seen. */
  | { kind: "topicReply" }
  | { kind: "role"; text: string }
  | { kind: "main" }
  | { kind: "empty" }
  | { kind: "unreachable" };

/** Work in one of the reader's own topics. */
export type TopicWork = Extract<RosterWork, { kind: "chat" }> & { topic: string };

/** The reader's topics in which the Bot waits for their answer. */
export const waitingTopics = (work: readonly RosterWork[]): TopicWork[] =>
  work.filter(
    (each): each is TopicWork => each.kind === "chat" && each.topic !== undefined && each.waiting,
  );

/** The topics of the Bot `botId` that wait for the reader's answer, by id. */
export const topicsWaiting = (rows: readonly RosterRow[], botId: string): ReadonlySet<string> =>
  new Set(
    waitingTopics(rows.find((row) => row.id === botId)?.now.work ?? []).map(({ topic }) => topic),
  );

/** A topic with a reply its reader has not seen, and when that came (ms). */
export interface TopicNews {
  topic: string;
  at: number;
}

/** What a topic's unread mark is called: a reply nobody saw, or the person's own mark; null for none. */
export function unreadKey(seen: number | undefined) {
  if (seen === undefined || seen >= 0) return null;
  return newsAt(seen) === null ? "roster.markedUnread" : "roster.unread";
}

/** The unseen replies in topics by Bot, newest first. */
function topicNews(seen: SeenMarks): Map<string, TopicNews[]> {
  const news = new Map<string, TopicNews[]>();
  for (const [chat, mark] of Object.entries(seen)) {
    const at = newsAt(mark);
    const place = at === null ? null : conversationPlace(chat);
    if (at === null || place?.kind !== "chat" || place.topic === null) continue;
    news.set(place.botId, [...(news.get(place.botId) ?? []), { topic: place.topic, at }]);
  }
  for (const each of news.values()) each.sort((a, b) => b.at - a.at);
  return news;
}

/** What a Bot is doing now, item by item, for the panel its face opens. */
export interface RosterNow {
  /** In its Bot Chat: the first thing it needs from the person, or what its running reply does. */
  chat:
    | { kind: "ask"; need: AskNeed; more: number }
    | { kind: "activity"; activity: RosterActivity }
    | null;
  /** Its work outside the Bot Chat. */
  work: RosterWork[];
}

/** One Bot as a roster row shows it. */
export interface RosterRow {
  id: string;
  bot: Bot;
  face: RosterFace;
  subtitle: RosterSubtitle;
  now: RosterNow;
  /** When its Bot Chat last moved, or a topic got a reply that is unseen (ms); null before either. */
  at: number | null;
  /** The Bot Chat alone; at work or waiting, its activity replaces the unread mark. */
  chat: { line: RosterSubtitle; at: number | null; unread: boolean };
  /** The reader's topics with a reply they have not seen, newest first. */
  news: TopicNews[];
  /**
   * The topic a press on the row opens, because the Bot waits for an answer there or its unseen
   * reply is the newest; null for the Bot Chat.
   */
  opens: string | null;
  /** A person stopped the newest reply: it may show as unread, but no note tells of it. */
  stopped: boolean;
  /** At work or waiting: the row keeps its place. */
  busy: boolean;
  /** Something unseen in the Bot Chat or a topic. */
  unread: boolean;
  sectionId: string | null;
  /** What the person may do with the Bot. */
  can: CallerRosterBot["can"];
}

/** The company's main Bot, when the person sees it. */
export function mainRosterRow(rows: readonly RosterRow[]): RosterRow | null {
  const main = companyMain(rows.map((row) => row.bot));
  return rows.find((row) => row.bot === main) ?? null;
}

/**
 * The Bot a person's home opens on: the one they chose, else the company's main Bot, else the only
 * one they may talk to. With several and no choice made it is null, and the home asks.
 */
export function homeRosterRow(
  rows: readonly RosterRow[],
  primaryId: string | null,
): RosterRow | null {
  const open = rows.filter((row) => row.can.message);
  return (
    open.find((row) => row.id === primaryId) ??
    mainRosterRow(open) ??
    (open.length === 1 ? (open[0] ?? null) : null)
  );
}

const clean = (value: string | undefined | null) => {
  const text = value?.replace(/\s+/g, " ").trim();
  return text ? text : null;
};

/** The words an ask carries about what it needs, without the secret values themselves. */
export function askNeed(ask: Ask): AskNeed {
  switch (ask.kind) {
    case "approval":
      return {
        kind: "approval",
        detail: clean(ask.description) ?? clean(ask.command) ?? clean(ask.label) ?? clean(ask.host),
      };
    case "question":
      return { kind: "question", detail: clean(ask.questions[0]?.text) };
    case "secret":
      return { kind: "secret", detail: clean(ask.prompt) ?? clean(ask.name) };
    case "password":
      return { kind: "password", detail: clean(ask.detail) };
    case "code":
      return { kind: "code", detail: clean(ask.hint) ?? clean(ask.site) };
    case "login":
      return { kind: "login", detail: clean(ask.site) };
  }
}

/**
 * The face from what the server knows: the Bot Chat's live view first (its asks, then its running
 * reply), then the Bot's other work as Hermes lists it, then a recent finish. The asks of the Bot
 * Chat and of the person's own topics wait for them; work elsewhere held by a question waits for
 * whoever runs it there.
 */
export function faceOf(entry: RosterBot, doneUntil: number | undefined, now: number): RosterFace {
  if (!entry.reachable) return "offline";
  if (entry.live.asks.length > 0 || waitingTopics(entry.elsewhere).length > 0) return "waiting";
  if (entry.live.running) return entry.live.activity?.kind === "thinking" ? "thinking" : "working";
  if (entry.elsewhere.length > 0) return "working";
  if (doneUntil !== undefined && doneUntil > now) return "done";
  return "idle";
}

/**
 * The first of Helpovi's reviews running now (the weekly or nightly review, the morning brief),
 * with the Bot running it, for a line that says a report is being written.
 */
export function runningReview(
  rows: readonly Pick<RosterRow, "bot" | "now">[],
): { bot: Bot; review: NonNullable<Extract<RosterWork, { kind: "routine" }>["review"]> } | null {
  for (const row of rows)
    for (const work of row.now.work)
      if (work.kind === "routine" && work.review) return { bot: row.bot, review: work.review };
  return null;
}

/** The second line: live work beats a request beats the last message beats the Bot's role. */
export function subtitleOf(
  entry: RosterBot & Pick<CallerRosterBot, "carriesOnAt">,
): RosterSubtitle {
  if (!entry.reachable) return { kind: "unreachable" };
  const ask = entry.live.asks[0];
  if (ask) return { kind: "ask", need: askNeed(ask), ask };
  const asking = waitingTopics(entry.elsewhere).at(0);
  if (asking) return { kind: "elsewhere", work: asking };
  if (entry.live.running)
    return { kind: "activity", activity: entry.live.activity ?? { kind: "thinking" } };
  const work = entry.elsewhere[0];
  if (work) return { kind: "elsewhere", work };
  if (entry.carriesOnAt !== undefined) return { kind: "carriesOn", at: entry.carriesOnAt };
  if (entry.last?.failed) return { kind: "failed" };
  // The stored preview is the start of the Markdown the Bot wrote; the row shows its words.
  const message = clean(entry.last ? readableLine(entry.last.text) : null);
  if (message) return { kind: "message", text: message };
  const role = clean(entry.bot.description);
  if (role) return { kind: "role", text: role };
  return entry.bot.isDefault ? { kind: "main" } : { kind: "empty" };
}

/** Everything the Bot is doing now; nothing is known about a Bot that cannot be reached. */
export function nowOf(entry: RosterBot): RosterNow {
  if (!entry.reachable) return { chat: null, work: [] };
  const [ask, ...more] = entry.live.asks;
  const chat: RosterNow["chat"] = ask
    ? { kind: "ask", need: askNeed(ask), more: more.length }
    : entry.live.running
      ? { kind: "activity", activity: entry.live.activity ?? { kind: "thinking" } }
      : null;
  return { chat, work: entry.elsewhere };
}

const BUSY_FACES: ReadonlySet<RosterFace> = new Set(["thinking", "working", "waiting"]);

/** The second lines of a Bot at rest, which a newer reply in a topic replaces. */
const RESTING_LINES: ReadonlySet<RosterSubtitle["kind"]> = new Set([
  "message",
  "failed",
  "role",
  "main",
  "empty",
]);

/**
 * The topic a press on the row opens. While that one is open already the press goes to the Bot
 * Chat, which would otherwise be out of reach as long as the Bot waits in the topic.
 */
export const rowTopic = (row: Pick<RosterRow, "opens">, open: string | null): string | null =>
  row.opens === open ? null : row.opens;

/**
 * Where each Bot stood when it last came to rest (ms). A Bot at work keeps that place until it
 * replies, because Hermes stamps its chat with every step of a turn.
 */
export type RestedAt = Record<string, number>;

export interface RosterRowsInput {
  bots: CallerRosterBot[];
  /** The Bot the person chose for their home. */
  primaryId: string | null;
  rested: RestedAt;
  /** How far the person read each conversation. */
  seen: SeenMarks;
  doneUntil: Record<string, number>;
  /** The Bot whose chat is on screen: it is never unread. */
  viewing: string | null;
  now: number;
}

/**
 * The roster's rows: the Bot the person chose first, else the main Bot, where people bring the work
 * nobody keeps, then the newest conversation first; a Bot at work keeps its place until it replies. Returns the rows and where
 * each Bot rests now.
 */
export function rosterRows(input: RosterRowsInput): { rows: RosterRow[]; rested: RestedAt } {
  const rested: RestedAt = {};
  const byBot = topicNews(input.seen);
  const placed = input.bots.map((entry) => {
    const face = faceOf(entry, input.doneUntil[entry.bot.id], input.now);
    const busy = BUSY_FACES.has(face);
    const at = entry.last?.at ?? null;
    const news = byBot.get(entry.bot.id) ?? [];
    const newest = news[0]?.at ?? 0;
    const before = input.rested[entry.bot.id] ?? 0;
    // 0 is a Bot whose last message was not read yet: no place to keep. A row that a topic's reply
    // moved up stays there once the reply is seen, so the list holds still under the press.
    const place = Math.max(busy && before ? before : (at ?? 0), newest, before);
    rested[entry.bot.id] = place;
    const seen = input.seen[entry.bot.id];
    const chatUnread =
      !busy &&
      input.viewing !== entry.bot.id &&
      (seen === MARKED_UNREAD || (at !== null && seen !== undefined && at > seen));
    const line = subtitleOf(entry);
    const waits = entry.reachable ? waitingTopics(entry.elsewhere).at(0)?.topic : undefined;
    const inTopic = news[0] && !(chatUnread && at !== null && at > newest) ? news[0].topic : null;
    const row: RosterRow = {
      id: entry.bot.id,
      bot: entry.bot,
      face,
      subtitle: inTopic && RESTING_LINES.has(line.kind) ? { kind: "topicReply" } : line,
      now: nowOf(entry),
      at: news.length > 0 ? Math.max(at ?? 0, newest) : at,
      chat: { line, at, unread: chatUnread },
      news,
      opens: line.kind === "ask" ? null : (waits ?? inTopic),
      stopped: entry.last?.stopped === true,
      busy,
      unread: chatUnread || news.length > 0,
      sectionId: entry.sectionId,
      can: entry.can,
    };
    return { row, place };
  });
  const chosen = placed.some(({ row }) => row.id === input.primaryId);
  const leads = ({ row }: { row: RosterRow }) =>
    Number(chosen ? row.id === input.primaryId : row.bot.isDefault);
  placed.sort(
    (a, b) =>
      leads(b) - leads(a) || b.place - a.place || a.row.bot.name.localeCompare(b.row.bot.name),
  );
  return { rows: placed.map((each) => each.row), rested };
}

/**
 * Seen marks for Bots met for the first time: what they already said is not new to the person.
 * Returns null when nothing changed.
 */
export function welcomeBots(seen: SeenMarks, bots: RosterBot[]): SeenMarks | null {
  let next: SeenMarks | null = null;
  for (const entry of bots) {
    if (seen[entry.bot.id] !== undefined) continue;
    next ??= { ...seen };
    next[entry.bot.id] = entry.last?.at ?? 0;
  }
  return next;
}

/** A group chat as a roster row: its members' faces, its name, its last line and its time. */
export interface GroupRosterRow {
  id: string;
  group: Group;
  face: "idle" | "working" | "waiting";
  /** When the group last moved (ms). */
  at: number;
  unread: boolean;
  /** Somebody named the person in what is unread. */
  named?: boolean;
}

/** A group's roster row from its state on the server and what this device saw of it. */
export function groupRosterRow(group: Group, unread: boolean, named = false): GroupRosterRow {
  return {
    id: group.id,
    group,
    face: group.waiting ? "waiting" : group.working ? "working" : "idle",
    at: group.at,
    unread,
    ...(named ? { named } : {}),
  };
}

/** How many levels of a team the roster draws under its lead; Bots further down join the last. */
const NEST_LEVELS = 2;

/** Where a line stands in a team of the organization chart. */
export interface RosterNest {
  /** How many leads it is drawn under: 0 for a team's first lead, at most `NEST_LEVELS`. */
  level: number;
  /** For each level above it, outermost first, whether that lead's rail runs on below this line. */
  rails: boolean[];
  /** The name of the Bot it reports to; null for a first lead. */
  lead: string | null;
  /** Its own team follows, so a rail starts at its face. */
  heads: boolean;
}

/**
 * One line inside a roster block: a Bot, a group chat, the line that folds the team of the Bot
 * `row`, or the hint inside an empty section. `nest` is absent for a Bot in no team shown here.
 */
export type RosterLine =
  | { kind: "row"; row: RosterRow; sectionId: string | null; nest?: RosterNest }
  | { kind: "group"; row: GroupRosterRow }
  | {
      kind: "team";
      row: RosterRow;
      /** Every Bot under the lead here, at any depth. */
      members: RosterRow[];
      folded: boolean;
      unread: number;
      nest: RosterNest;
    }
  | { kind: "empty"; sectionId: string };

export { LOOSE_PLACE, PINNED_PLACE, teamFold } from "@helpovi/api/schemas/section-id";

/** The space before a row's face, from a lead's rail to the face beside it, and after a face. */
const NEST_SPACE = { edge: 12, elbow: 8, words: 12, nestedWords: 10 } as const;

/**
 * Where a row at `level` draws its face, in px from the row's start: the face's side and its
 * start, the rail under its centre, and where its words begin. `art` has the side for each level.
 */
export function nestPlace(
  art: readonly [number, number, number],
  level: number,
): { face: number; inset: number; rail: number; words: number } {
  const at = Math.min(level, NEST_LEVELS);
  let inset: number = NEST_SPACE.edge;
  for (const above of art.slice(0, at)) inset += above / 2 + NEST_SPACE.elbow;
  const face = art[at] ?? art[0];
  const gap = at > 0 ? NEST_SPACE.nestedWords : NEST_SPACE.words;
  return { face, inset, rail: inset + face / 2, words: inset + face + gap };
}

/**
 * A block of the roster: the pinned chats, a section, or the Bots on no section with the group
 * chats (`section` null for the first and the last). A header folds it; the Bots on no section
 * have one only under another block.
 */
export interface RosterBlock {
  /** The section's id, `LOOSE_PLACE` or `PINNED_PLACE`. */
  id: string;
  section: Section | null;
  header: boolean;
  /** Its Bots, for the faces a folded header shows. */
  members: RosterRow[];
  folded: boolean;
  unread: number;
  /**
   * Its place in the whole order, where the Bots on no section count as one place; null for the
   * pinned chats, which stay first.
   */
  place: number | null;
  lines: RosterLine[];
}

export interface RosterBlocksInput {
  rows: RosterRow[];
  groups: GroupRosterRow[];
  sections: Section[];
  /** How many sections come before the Bots on no section. */
  looseAt: number;
  /**
   * Folded sections, `LOOSE_PLACE` for the Bots on no section, `PINNED_PLACE` for the pinned and
   * `teamFold` of its lead for a team.
   */
  folded: ReadonlySet<string>;
  /** The Bot each Bot reports to, by id; without it no team is drawn. */
  leads?: ReadonlyMap<string, string>;
  /** The Bots and groups the person pinned, in their order; an id no longer here is skipped. */
  pinned?: readonly string[];
  /** The open Bot and group: a folded block still shows them, so the person never loses their place. */
  selectedId: string | null;
  selectedGroup?: string | null;
}

/**
 * The roster in blocks, in the person's order. The Bots on no section take the group chats among
 * them, newest activity first: each group goes above the first such Bot whose chat moved before
 * it. With nothing in it, that block is left out but keeps its place in the order. A pinned chat
 * shows in the first block alone, not in its section too. A Bot stands under its lead when both are
 * in one block, except among the pinned chats, whose order is the person's own; a team takes the
 * place of its newest activity.
 */
export function rosterBlocks(all: RosterBlocksInput): RosterBlock[] {
  const top = pinnedBlock(all);
  const held = new Set(all.pinned);
  const input = top
    ? {
        ...all,
        rows: all.rows.filter((row) => !held.has(row.id)),
        groups: all.groups.filter((group) => !held.has(group.id)),
      }
    : all;
  const listed = new Set(input.sections.map((section) => section.id));
  const placeOf = (row: RosterRow) =>
    row.sectionId && listed.has(row.sectionId) ? row.sectionId : null;
  const looseAt = Math.min(Math.max(0, input.looseAt), input.sections.length);

  const blocks: RosterBlock[] = input.sections.map((section, index) => {
    const members = input.rows.filter((row) => placeOf(row) === section.id);
    const folded = input.folded.has(section.id);
    const lines: RosterLine[] = folded
      ? members
          .filter((row) => row.id === input.selectedId)
          .map((row) => ({ kind: "row", row, sectionId: section.id }))
      : teamTrees(members, input.leads).flatMap((tree) => treeLines(tree, section.id, input));
    // A section whose Bots are all pinned is not an empty one.
    const empty = !all.rows.some((row) => placeOf(row) === section.id);
    if (empty && !folded) lines.push({ kind: "empty", sectionId: section.id });
    return {
      id: section.id,
      section,
      header: true,
      members,
      folded,
      unread: members.filter((row) => row.unread).length,
      place: index < looseAt ? index : index + 1,
      lines,
    };
  });

  const members = input.rows.filter((row) => placeOf(row) === null);
  if (top) blocks.unshift(top);
  if (members.length === 0 && input.groups.length === 0) return blocks;
  const header = looseAt > 0 || top !== null;
  const folded = header && input.folded.has(LOOSE_PLACE);
  const lines = folded
    ? looseLines(members, { ...input, leads: undefined }).filter(
        (line) =>
          (line.kind === "row" && line.row.id === input.selectedId) ||
          (line.kind === "group" && line.row.id === input.selectedGroup),
      )
    : looseLines(members, input);
  blocks.splice(looseAt + (top ? 1 : 0), 0, {
    id: LOOSE_PLACE,
    section: null,
    header,
    members,
    folded,
    unread:
      members.filter((row) => row.unread).length +
      input.groups.filter((group) => group.unread).length,
    place: looseAt,
    lines,
  });
  return blocks;
}

/** The pinned chats in the order they were pinned; null while none of them is here. */
function pinnedBlock(input: RosterBlocksInput): RosterBlock | null {
  const lines = (input.pinned ?? []).flatMap((id): RosterLine[] => {
    const row = input.rows.find((each) => each.id === id);
    if (row) return [{ kind: "row", row, sectionId: row.sectionId ?? null }];
    const group = input.groups.find((each) => each.id === id);
    return group ? [{ kind: "group", row: group }] : [];
  });
  if (lines.length === 0) return null;
  const folded = input.folded.has(PINNED_PLACE);
  return {
    id: PINNED_PLACE,
    section: null,
    header: true,
    members: lines.flatMap((line) => (line.kind === "row" ? [line.row] : [])),
    folded,
    unread: lines.filter((line) => line.kind !== "empty" && line.row.unread).length,
    place: null,
    lines: lines.filter(
      (line) =>
        !folded ||
        (line.kind === "row" && line.row.id === input.selectedId) ||
        (line.kind === "group" && line.row.id === input.selectedGroup),
    ),
  };
}

/** A Bot with the Bots that report to it in the same block. */
interface TeamTree {
  row: RosterRow;
  lead: string | null;
  reports: TeamTree[];
  /** The first place anyone in it has among the rows, which is the team's own place. */
  place: number;
  /** When anyone in it last moved (ms). */
  at: number;
}

function teamTrees(rows: RosterRow[], leads: ReadonlyMap<string, string> = new Map()): TeamTree[] {
  const trees = new Map<string, TeamTree>(
    rows.map((row, place) => [row.id, { row, lead: null, reports: [], place, at: row.at ?? 0 }]),
  );
  // The server refuses a loop; were one stored, its Bots would hang from no first lead and vanish.
  const loops = (id: string) => {
    const met = new Set<string>();
    for (let above = leads.get(id); above && !met.has(above); above = leads.get(above)) {
      if (above === id) return true;
      met.add(above);
    }
    return false;
  };
  const tops: TeamTree[] = [];
  for (const tree of trees.values()) {
    const lead = trees.get(leads.get(tree.row.id) ?? "");
    if (lead && !loops(tree.row.id)) {
      tree.lead = lead.row.bot.name;
      lead.reports.push(tree);
    } else tops.push(tree);
  }
  const settle = (level: TeamTree[]): TeamTree[] => {
    for (const tree of level) {
      settle(tree.reports);
      tree.place = Math.min(tree.place, ...tree.reports.map((each) => each.place));
      tree.at = Math.max(tree.at, ...tree.reports.map((each) => each.at));
    }
    return level.sort((a, b) => a.place - b.place);
  };
  return settle(tops);
}

const under = (tree: TeamTree): TeamTree[] =>
  tree.reports.flatMap((each) => [each, ...under(each)]);

/** A Bot and its team, top to bottom; a folded team keeps only the open Bot under its line. */
function treeLines(
  top: TeamTree,
  sectionId: string | null,
  { folded, selectedId }: Pick<RosterBlocksInput, "folded" | "selectedId">,
): RosterLine[] {
  if (top.reports.length === 0) return [{ kind: "row", row: top.row, sectionId }];
  const lines: Extract<RosterLine, { nest?: RosterNest }>[] = [];
  const nests: RosterNest[] = [];
  const nest = (level: number, lead: string | null, heads: boolean): RosterNest => {
    const made: RosterNest = { level, rails: [], lead, heads };
    nests.push(made);
    return made;
  };
  const add = (tree: TeamTree, level: number, heads: boolean) =>
    lines.push({ kind: "row", row: tree.row, sectionId, nest: nest(level, tree.lead, heads) });
  const walk = (tree: TeamTree, level: number) => {
    const heads = tree.reports.length > 0 && level < NEST_LEVELS;
    add(tree, level, heads);
    if (!heads) {
      for (const each of tree.reports) walk(each, level);
      return;
    }
    const team = under(tree);
    const shut = folded.has(teamFold(tree.row.id));
    lines.push({
      kind: "team",
      row: tree.row,
      members: team.map((each) => each.row),
      folded: shut,
      unread: team.filter((each) => each.row.unread).length,
      nest: nest(level + 1, tree.row.bot.name, false),
    });
    if (!shut) for (const each of tree.reports) walk(each, level + 1);
    else for (const each of team) if (each.row.id === selectedId) add(each, level + 1, false);
  };
  walk(top, 0);
  // A lead's rail runs on while another line of its own team comes before the team ends.
  nests.forEach((each, at) => {
    each.rails = Array.from({ length: each.level }, (_, rail) => {
      const next = nests.slice(at + 1).find((later) => later.level <= rail + 1);
      return next?.level === rail + 1;
    });
  });
  return lines;
}

function looseLines(
  rows: RosterRow[],
  input: Pick<RosterBlocksInput, "groups" | "leads" | "folded" | "selectedId">,
): RosterLine[] {
  const queue = [...input.groups].sort((a, b) => b.at - a.at);
  let next = 0;
  const out: RosterLine[] = [];
  for (const tree of teamTrees(rows, input.leads)) {
    for (; next < queue.length; next += 1) {
      const group = queue[next];
      if (!group || group.at <= tree.at) break;
      out.push({ kind: "group", row: group });
    }
    out.push(...treeLines(tree, null, input));
  }
  for (const group of queue.slice(next)) out.push({ kind: "group", row: group });
  return out;
}

/**
 * The sections in a person's order, and how many come before the Bots on no section. Sections the
 * order does not name follow in the order they were made; ids of deleted sections are skipped.
 */
export function orderSections(
  sections: Section[],
  order: readonly string[],
): { sections: Section[]; looseAt: number } {
  const byId = new Map(sections.map((section) => [section.id, section]));
  const placed: Section[] = [];
  let looseAt: number | null = null;
  for (const id of order) {
    if (id === LOOSE_PLACE) {
      looseAt ??= placed.length;
      continue;
    }
    const section = byId.get(id);
    if (!section || placed.includes(section)) continue;
    placed.push(section);
  }
  const rest = sections.filter((section) => !placed.includes(section));
  return { sections: [...placed, ...rest], looseAt: looseAt ?? 0 };
}

/**
 * The order after a section, or the Bots on no section (`LOOSE_PLACE`), moves to place `to` of the
 * whole order, where the Bots on no section count as one place.
 */
export function movePlace(
  ordered: { sections: Section[]; looseAt: number },
  id: string,
  to: number,
): string[] {
  const places = ordered.sections.map((section) => section.id);
  places.splice(Math.min(Math.max(0, ordered.looseAt), places.length), 0, LOOSE_PLACE);
  const at = places.indexOf(id);
  if (at < 0) return places;
  places.splice(at, 1);
  places.splice(Math.min(Math.max(0, to), places.length), 0, id);
  return places;
}

/** The Bots as the roster shows them, top to bottom, for walking and numbering them by keyboard. */
export function blockRows(blocks: RosterBlock[]): RosterRow[] {
  return blocks.flatMap((block) =>
    block.lines.flatMap((line) => (line.kind === "row" ? [line.row] : [])),
  );
}

/** Which rows the roster shows: every one, those at work, or those waiting for the person. */
export type RosterFilter = "all" | "working" | "waiting";

const FILTER_FACES: Record<Exclude<RosterFilter, "all">, ReadonlySet<RosterFace>> = {
  working: new Set(["thinking", "working"]),
  waiting: new Set(["waiting"]),
};

/** Whether a Bot or group chat whose face shows `face` stays under the filter. */
export function keptBy(filter: RosterFilter, face: RosterFace): boolean {
  return filter === "all" || FILTER_FACES[filter].has(face);
}

/** How many rows each filter keeps, Bots and group chats together, for the filter's counts. */
export function filterCounts(
  rows: readonly RosterRow[],
  groups: readonly GroupRosterRow[],
): Record<RosterFilter, number> {
  const faces = [...rows, ...groups].map((row) => row.face);
  return {
    all: faces.length,
    working: faces.filter((face) => keptBy("working", face)).length,
    waiting: faces.filter((face) => keptBy("waiting", face)).length,
  };
}

/**
 * The Bots and group chats a filter keeps, in the roster's order and flat: sections, teams and their
 * folds step aside, so a folded section hides nothing the filter keeps.
 */
export function filteredLines(input: RosterBlocksInput, filter: RosterFilter): RosterLine[] {
  return rosterBlocks({ ...input, folded: new Set(), leads: undefined })
    .flatMap((block) => block.lines)
    .filter((line) => line.kind !== "empty" && keptBy(filter, line.row.face));
}

/** A Bot that waits on the person, for the "Waiting for you" cards. */
export interface WaitingCard {
  bot: Bot;
  need: AskNeed;
  /** What it asks, answered where the card shows. */
  ask: Ask;
  /** The group it asks in, and when that last moved (ms); absent for its Bot Chat. */
  group?: { id: string; name: string; at: number };
  /**
   * The Bot went on without the answer, which it still takes: the topic it asked in, null for its
   * Bot Chat, and when (ms).
   */
  kept?: { topic: string | null; at: number };
}

export function waitingCards(rows: RosterRow[]): WaitingCard[] {
  return rows.flatMap((row) =>
    row.face === "waiting" && row.subtitle.kind === "ask"
      ? [{ bot: row.bot, need: row.subtitle.need, ask: row.subtitle.ask }]
      : [],
  );
}

/** The gentle next step the roster offers under its rows, if any. */
export type RosterSuggestion = "another" | "sort";

export function suggestionFor(input: {
  bots: number;
  sections: number;
  canSort: boolean;
  canMake: boolean;
  dismissed: ReadonlySet<RosterSuggestion>;
}): RosterSuggestion | null {
  if (input.bots === 1 && input.canMake && !input.dismissed.has("another")) return "another";
  if (
    input.bots >= SORT_SUGGESTION_AT &&
    input.sections === 0 &&
    input.canSort &&
    !input.dismissed.has("sort")
  )
    return "sort";
  return null;
}

/** A time as a messaging app's list says it, for the screen to put in words. */
export type RelativeTime =
  | { unit: "now" }
  | { unit: "minutes"; count: number }
  | { unit: "hours"; count: number }
  | { unit: "yesterday" }
  | { unit: "weekday"; at: number }
  | { unit: "date"; at: number; withYear: boolean };

/** "now", minutes, hours within the day, yesterday, a weekday within the week, then a date. */
export function relativeTime(at: number, now: number): RelativeTime {
  const minutes = Math.floor((now - at) / 60_000);
  if (minutes < 1) return { unit: "now" };
  if (minutes < 60) return { unit: "minutes", count: minutes };
  const days = daysApart(dayKey(at), dayKey(now));
  if (days <= 0) return { unit: "hours", count: Math.floor(minutes / 60) };
  if (days === 1) return { unit: "yesterday" };
  if (days < 7) return { unit: "weekday", at };
  return {
    unit: "date",
    at,
    withYear: wallClock(at).y !== wallClock(now).y,
  };
}

/** The Bot before or after the current one in roster order, for walking the list by keyboard. */
export function neighbourBot(
  rows: RosterRow[],
  currentId: string | null,
  step: -1 | 1,
): RosterRow | null {
  if (rows.length === 0) return null;
  const at = currentId ? rows.findIndex((row) => row.id === currentId) : -1;
  if (at < 0) return (step > 0 ? rows[0] : rows.at(-1)) ?? null;
  return rows[at + step] ?? null;
}
