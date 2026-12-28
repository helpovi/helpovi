import type { Bot } from "@helpovi/api/schemas/bots";
import { useMemoryNote } from "@helpovi/core/queries";

import type { BotTileView } from "@/components/bot-page/tiles";

/** The Bot page's memory tile: "7 things", "Empty", or no note while the count is unknown. */
export const useMemoryTile = (bot: Bot): BotTileView => useMemoryNote(bot.id);
