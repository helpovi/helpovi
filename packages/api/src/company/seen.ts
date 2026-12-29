import { readConversations } from "@helpovi/auth/conversations";
import type { Database } from "@helpovi/db";
import { chatSeen } from "@helpovi/db/schema/seen";
import { and, eq, lt, sql } from "drizzle-orm";

import { conversationPlace } from "../schemas/conversation";
import { MARKED_UNREAD, newsAt, newsMark, type ReadMark, type SeenMarks } from "../schemas/seen";

/**
 * How far each person read their conversations, so an open app on any of their devices shows the
 * same dots. Only their own sign-in reads or writes it, and no Bot hears of it.
 */
export class SeenDesk {
  private readonly listeners = new Set<(userId: string) => void>();

  constructor(private readonly db: Database) {}

  /** Calls `listener` with the person whose marks changed. */
  subscribe(listener: (userId: string) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  /** Without the news of topics the person no longer reads, because one was deleted or they left it. */
  async all(userId: string): Promise<SeenMarks> {
    const rows = await this.db.select().from(chatSeen).where(eq(chatSeen.userId, userId));
    const held = rows.some(({ seen }) => newsAt(seen) !== null)
      ? await readConversations(this.db, userId)
      : null;
    const shown = rows.filter(({ chat, seen }) => {
      if (newsAt(seen) === null) return true;
      const place = conversationPlace(chat);
      if (place?.kind !== "chat" || place.topic === null) return false;
      const own = held?.get(place.botId);
      return own !== undefined && (own.topics.has(place.topic) || own.shared.has(place.topic));
    });
    return Object.fromEntries(shown.map(({ chat, seen }) => [chat, seen]));
  }

  /** Moves the marks forward; `met` only adds the conversations that have none yet. */
  async read(userId: string, marks: readonly ReadMark[], met = false): Promise<void> {
    const rows = marks.map(({ chat, at }) => ({ userId, chat, seen: at }));
    const insert = this.db.insert(chatSeen).values(rows);
    // A mark set back by hand is below every other, so opening the conversation clears it.
    const written = met
      ? await insert.onConflictDoNothing().returning({ chat: chatSeen.chat })
      : await insert
          .onConflictDoUpdate({
            target: [chatSeen.userId, chatSeen.chat],
            set: { seen: sql`max(${chatSeen.seen}, excluded.seen)` },
          })
          .returning({ chat: chatSeen.chat });
    if (written.length > 0) this.changed(userId);
  }

  /** Sets a conversation back to unread until the person opens it again. */
  unread(userId: string, chat: string): Promise<void> {
    return this.mark(userId, chat, MARKED_UNREAD);
  }

  /** Marks a topic with a reply that came at `at` (ms), until the person opens it. */
  news(userId: string, chat: string, at: number): Promise<void> {
    return this.mark(userId, chat, newsMark(at));
  }

  /** Takes the news off a topic that leaves everybody's list. */
  async settle(chat: string): Promise<void> {
    const rows = await this.db
      .update(chatSeen)
      .set({ seen: 0 })
      .where(and(eq(chatSeen.chat, chat), lt(chatSeen.seen, MARKED_UNREAD)))
      .returning({ userId: chatSeen.userId });
    for (const { userId } of rows) this.changed(userId);
  }

  private async mark(userId: string, chat: string, seen: number): Promise<void> {
    await this.db
      .insert(chatSeen)
      .values({ userId, chat, seen })
      .onConflictDoUpdate({ target: [chatSeen.userId, chatSeen.chat], set: { seen } });
    this.changed(userId);
  }

  private changed(userId: string): void {
    for (const listener of this.listeners) listener(userId);
  }
}

const desks = new WeakMap<Database, SeenDesk>();

/** The one desk of the installation that owns `db`, so every open app hears a change. */
export function seenDesk(db: Database): SeenDesk {
  let desk = desks.get(db);
  if (!desk) desks.set(db, (desk = new SeenDesk(db)));
  return desk;
}
