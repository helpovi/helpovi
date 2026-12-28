import type { Bot } from "@helpovi/api/schemas/bots";
import { useAbilitiesNote } from "@helpovi/core/queries";

import type { BotTileView } from "@/components/bot-page/tiles";

/** The Bot page's Abilities tile. */
export const useAbilitiesTile = (bot: Bot): BotTileView => useAbilitiesNote(bot.id);
