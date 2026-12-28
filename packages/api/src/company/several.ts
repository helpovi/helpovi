import { BOT_RIGHTS, workedWithBySeveral } from "@helpovi/auth/bot-access";
import type { Database } from "@helpovi/db";
import { channelOwner } from "@helpovi/db/schema/routines";
import { messaging } from "@helpovi/hermes";
import { eq } from "drizzle-orm";

import type { Context } from "../context";
import { companyBot } from "./identity";

// Whether a Bot is one person's alone. Its memory, folder and skills are the same for everyone who
// reaches it, so what one of them tells it can show in another's turn.

/** Whether an account of a messaging app that Helpovi has on record belongs to the Bot. */
async function onMessagingApp(db: Database, botId: string): Promise<boolean> {
  const here = eq(channelOwner.botId, botId);
  return (
    (await db.select({ at: channelOwner.botId }).from(channelOwner).where(here).limit(1)).length > 0
  );
}

/** Whether anybody but one person reaches the Bot or ever did, as far as Helpovi's records say. */
export async function severalReach(db: Database, botId: string): Promise<boolean> {
  const [worked, connected] = await Promise.all([
    workedWithBySeveral(db, botId),
    onMessagingApp(db, botId),
  ]);
  return worked || connected;
}

/**
 * Whether anybody but one person reaches the Bot or shapes what it does. Who only manages it never
 * talks with it, but writes the instructions and skills that run in the other person's turn.
 */
export async function severalShape(db: Database, botId: string): Promise<boolean> {
  return (await workedWithBySeveral(db, botId, BOT_RIGHTS)) || (await onMessagingApp(db, botId));
}

/** Platforms of Hermes nobody writes to the Bot through as a person: a routine's hook and an API. */
const NOBODY_WRITES = new Set(["webhook", "msgraph_webhook", "api_server"]);

/**
 * Whether a messaging app is on for a Bot of the primary Hermes. Helpovi has no record of some
 * apps, such as Slack or Discord, so Hermes is asked; it throws when Hermes does not say.
 */
export async function answersOnApps(hermes: Context["hermes"], botId: string): Promise<boolean> {
  const hub = await hermes();
  const platforms = await messaging.readPlatforms(hub, companyBot(hub, botId).profile);
  return platforms.some(({ id, enabled }) => enabled && !NOBODY_WRITES.has(id));
}
