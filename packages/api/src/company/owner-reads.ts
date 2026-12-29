import { aloneUntil, BOT_CHAT, deletedTopics } from "@helpovi/auth/conversations";
import { readShared, readSharedOne } from "@helpovi/auth/shared-conversations";
import type { Database } from "@helpovi/db";
import { user } from "@helpovi/db/schema/auth";
import { botConversation } from "@helpovi/db/schema/conversations";
import { groups, NoSuchTopic, PERSON_CHAT_TITLE, type HermesHub } from "@helpovi/hermes";
import { eq } from "drizzle-orm";

import { chatPlace, FileSeal } from "../files/refs";
import { companyRoster } from "../live/company-roster";
import { groupLive, groupsWatch, toGroupInfo } from "../live/group-live";
import type { HistoryItem } from "../schemas/chat";
import type { GroupItem } from "../schemas/groups";
import type {
  ReadableChat,
  ReadableGroup,
  ReadChatPage,
  ReadGroupPage,
  ReadMessage,
} from "../schemas/owner-reads";
import { BindingError } from "./bindings";
import { runChat } from "./chat-dispatch";
import { listTopicRows } from "./conversations";
import { attributeHistory } from "./identity";
import type { CompanySource } from "./installations";
import { inRoom } from "./rooms";

// An owner reads everyone's conversations (ADR-029, "What an owner reads"). Nothing here writes,
// and no other path asks this module whose a conversation is, so reading one gives no part in it.

const PAGE = 60;
const LINE_CHARS = 200;

/** Whose each recorded session of the Bot is. */
async function heldBy(db: Database, botId: string) {
  const rows = await db
    .select({
      session: botConversation.session,
      main: botConversation.main,
      title: botConversation.title,
      id: user.id,
      name: user.name,
    })
    .from(botConversation)
    .innerJoin(user, eq(user.id, botConversation.userId))
    .where(eq(botConversation.botId, botId));
  return new Map(rows.map((row) => [row.session, row]));
}

const lineOf = (text: string | null | undefined): string | null =>
  text?.replace(/\s+/g, " ").trim().slice(0, LINE_CHARS) || null;

type Held = Awaited<ReturnType<typeof heldBy>>;

/** The Bot's own `Bot Chat`, once somebody holds it or something was said in it. */
function botChatOf(source: CompanySource, botId: string, held: Held): ReadableChat | null {
  const holder = held.get(BOT_CHAT);
  const last = companyRoster(source)
    .current()
    .bots.find(({ bot }) => bot.id === botId)?.last;
  if (!holder && !last) return null;
  return {
    session: BOT_CHAT,
    kind: "main",
    title: null,
    line: lineOf(last?.text),
    at: last?.at ?? null,
    archived: false,
    people: holder ? [{ id: holder.id, name: holder.name }] : [],
  };
}

/** Every conversation the Bot holds, the latest first; deleted ones stay out until restored. */
export async function readableChats(source: CompanySource, botId: string): Promise<ReadableChat[]> {
  const { db } = source;
  const [open, archived, held] = await Promise.all([
    listTopicRows(source, botId, false),
    listTopicRows(source, botId, true),
    heldBy(db, botId),
  ]);
  const rows = new Map([...archived, ...open].map((row) => [row.id, row]));
  const shared = await readShared(db, [...rows.keys()]);
  const first = held.get(BOT_CHAT);
  // What was opened while one person was alone with the Bot is theirs without a record.
  const until = first ? await aloneUntil(db, botId, first.id) : 0;
  const chats = [...rows.values()].map((row): ReadableChat => {
    const with_ = shared.get(row.id);
    const alone = first && row.startedAt !== null && row.startedAt < until ? first : undefined;
    const holder = held.get(row.id) ?? alone;
    const main = held.get(row.id)?.main === true || PERSON_CHAT_TITLE.test(row.title ?? "");
    const one = holder ? [{ id: holder.id, name: holder.name }] : [];
    return {
      session: row.id,
      kind: with_ ? "shared" : main ? "main" : "topic",
      title: main ? null : (held.get(row.id)?.title ?? row.title),
      line: lineOf(row.lastReply ?? row.preview),
      at: row.at ?? row.startedAt,
      archived: row.archived,
      people: with_ ? with_.people.map(({ id, name }) => ({ id, name })) : one,
    };
  });
  const botChat = botChatOf(source, botId, held);
  return [...(botChat ? [botChat] : []), ...chats].sort((a, b) => (b.at ?? 0) - (a.at ?? 0));
}

const BARE = { attachments: [], files: [], previews: [], groupFiles: [] };

/**
 * A stored item as somebody said it. The Bot's steps, its thoughts and what the server wrote to it
 * are left out.
 */
export function toReadMessage(item: HistoryItem, botId: string): ReadMessage | null {
  if (item.kind !== "message") return null;
  const { id, role, via, mail, note, attachments = [], files = [], previews = [] } = item;
  const at = item.at === null ? null : Math.round(item.at * 1000);
  const said = { ...BARE, id, at, attachments, files, previews };
  const text = [note, mail ? [mail.subject, mail.words].filter(Boolean).join("\n\n") : item.text]
    .filter(Boolean)
    .join("\n\n");
  if (!text.trim() && attachments.length + files.length === 0) return null;
  if (role === "assistant") return { ...said, from: "bot", name: null, botId, text };
  if (via === "teammate")
    return { ...said, from: "bot", name: null, botId: item.teammate ?? null, text };
  if (via === "routine")
    return { ...said, from: "routine", name: item.routine ?? null, botId: null, text };
  if (via && via !== "voice" && via !== "mail") return null;
  const name = item.author?.name ?? mail?.by ?? null;
  return { ...said, from: "person", name, botId: null, text };
}

/** A page of one conversation. `NoSuchTopic` for one that is deleted or is no conversation. */
export async function readChat(
  source: CompanySource,
  { botId, session, cursor }: { botId: string; session: string; cursor?: string | undefined },
  signal?: AbortSignal,
): Promise<ReadChatPage> {
  const { db } = source;
  const topic = session === BOT_CHAT ? null : session;
  if (topic !== null && (await deletedTopics(db)).has(topic)) throw new NoSuchTopic(topic);
  // Hermes makes a Bot Chat when it opens a missing one, which reading must not do.
  if (topic === null && !botChatOf(source, botId, await heldBy(db, botId)))
    throw new NoSuchTopic(session);
  const chat = cursor
    ? null
    : (await readableChats(source, botId)).find((each) => each.session === session);
  if (chat === undefined) throw new NoSuchTopic(session);
  const reply = await runChat(
    source,
    botId,
    {
      kind: "history",
      action: { op: "history", topic, limit: PAGE, ...(cursor ? { cursor } : {}) },
    },
    signal,
  );
  if (reply.kind !== "history" || reply.result.op !== "history") throw new BindingError("mismatch");
  if (reply.result.error === "NO_SUCH_TOPIC") throw new NoSuchTopic(session);
  const items = await attributeHistory(db, reply.installationId, reply.result.items, botId);
  const seal = await FileSeal.of(source, botId, chatPlace(topic));
  return {
    chat,
    messages: seal.history(items, true).flatMap((item) => toReadMessage(item, botId) ?? []),
    cursor: reply.result.cursor,
  };
}

/** Every group, the latest first; one that lost a Bot is read here though nobody goes on in it. */
export async function readableGroups(
  hub: HermesHub,
  db: Database,
): Promise<ReadableGroup[] | null> {
  const watch = groupsWatch(hub, db);
  await watch.refresh();
  const { status, groups: all } = watch.current();
  if (status === "unreachable") return null;
  return all.map(({ id, name, at, members, audience }) => ({
    id,
    name,
    at,
    botIds: members.map(({ botId }) => botId),
    people: audience?.people.map((person) => ({ id: person.id, name: person.name })) ?? [],
  }));
}

function toGroupMessage(item: GroupItem, names: ReadonlyMap<string, string>): ReadMessage | null {
  const { id, at } = item;
  if (item.kind === "reply")
    return {
      ...BARE,
      id,
      at,
      from: "bot",
      name: names.get(item.botId) ?? null,
      botId: item.botId,
      text: item.text,
    };
  if (item.kind === "note") return null;
  const { from, text, files = [] } = item;
  return {
    ...BARE,
    id,
    at,
    from: from.kind,
    name: from.name,
    botId: null,
    text,
    groupFiles: files,
  };
}

/** A page of one group's conversation, without the notes on how its Bots took turns. */
export async function readGroup(
  source: CompanySource,
  hub: HermesHub,
  { groupId, before }: { groupId: string; before?: number | undefined },
): Promise<ReadGroupPage> {
  const { room } = await inRoom(() => groups.roomState(hub, groupId));
  const end = Math.min(before ?? Infinity, (room.latest_seq ?? 0) + 1);
  const since = Math.max(0, end - 1 - groups.ROOM_LOG_PAGE);
  const events =
    end - 1 > since
      ? (await inRoom(() => groups.roomLog(hub, groupId, since, end - 1 - since))).events
      : [];
  const entries = await groupLive(hub, groupId, source).conversation(
    room,
    events.filter(({ seq }) => seq < end),
    { since, end },
  );
  const { name, members, createdAt } = toGroupInfo(room);
  const names = new Map(members.map((member) => [member.botId, member.name]));
  const shared = await readSharedOne(source.db, groupId);
  const messages = entries.flatMap(({ item }) => toGroupMessage(item, names) ?? []);
  return {
    group: {
      id: groupId,
      name,
      at: messages.at(-1)?.at ?? createdAt,
      botIds: members.map(({ botId }) => botId),
      people: shared?.people.map((person) => ({ id: person.id, name: person.name })) ?? [],
    },
    messages,
    before: since > 0 ? since + 1 : null,
  };
}
