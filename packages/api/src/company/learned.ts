import type { Database } from "@novogent/db";
import { chatLearned } from "@novogent/db/schema/learned";
import { and, desc, eq, isNull } from "drizzle-orm";

import type { BotLive } from "../live/bot-live";
import type { ChatEvent } from "../schemas/chat";
import type { Learned } from "../schemas/learned";

/** The most a chat shows of what the Bot learned in it, the newest. */
const SHOWN = 200;

interface Place {
  botId: string;
  topic: string | null;
}

/**
 * Keeps what a Bot learned in a chat. Everything that follows the chat may tell of the same one,
 * and its id keeps it once.
 */
export async function keepLearned(
  db: Database,
  { botId, topic }: Place,
  event: ChatEvent,
): Promise<void> {
  if (event.type !== "learned") return;
  const { id, text, at } = event;
  await db
    .insert(chatLearned)
    .values({ id, botId, topic, text, at: new Date(at) })
    .onConflictDoNothing();
}

const followed = new WeakSet<BotLive>();

/** Keeps what the Bot learns in a chat for as long as the server follows it, open or not. */
export function followLearned(db: Database, place: Place, live: BotLive): void {
  if (followed.has(live)) return;
  followed.add(live);
  live.observe((event) => void keepLearned(db, place, event).catch(() => undefined));
}

/** What a Bot learned in a chat, oldest first. */
export async function readLearned(db: Database, { botId, topic }: Place): Promise<Learned[]> {
  const rows = await db
    .select()
    .from(chatLearned)
    .where(
      and(
        eq(chatLearned.botId, botId),
        topic === null ? isNull(chatLearned.topic) : eq(chatLearned.topic, topic),
      ),
    )
    .orderBy(desc(chatLearned.at))
    .limit(SHOWN);
  return rows.reverse().map(({ id, text, at }) => ({ id, text, at: at.getTime() }));
}
