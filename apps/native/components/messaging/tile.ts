import type { Bot } from "@helpovi/api/schemas/bots";
import { useMessagingNote } from "@helpovi/core/queries";

import type { BotTileView } from "@/components/bot-page/tiles";

/** The Bot page's Messaging tile: "On", "Off", "Waiting" for a Telegram code, "Linking" WhatsApp. */
export const useMessagingTile = (bot: Bot): BotTileView => useMessagingNote(bot.id);
