import { useTranslation } from "@helpovi/i18n";
import { useMemo } from "react";

import { PALETTE_PLACES, type PalettePage, type PalettePath } from "../palette/places.ts";
import { type MarkRange, prepareRankable, type Rankable, rankPrepared } from "../palette/rank.ts";
import { PALETTE_SETTINGS } from "../palette/settings.ts";
import { settingsPlaceAt } from "../settings/sections.ts";
import { pageEntry, settingEntry } from "./palette-words.ts";
import { useAccessStatus } from "./settings.ts";

/** How many matches the search in Settings shows. */
const SHOWN = 12;

interface SettingsEntry extends Rankable {
  id: string;
  to: PalettePath;
  /** The id of the setting's element on its page; missing for a whole page. */
  mark?: string;
}

/** A match of the search in Settings: a page, or one setting on the page `detail` names. */
export interface SettingsMatch {
  id: string;
  to: PalettePath;
  mark?: string;
  title: string;
  marks: MarkRange[];
  detail?: string;
}

/**
 * What the search in Settings finds for `query`, best first: the pages of Settings and every single
 * setting, those of the operating policy and the budget included. The words are those of the search
 * over all of Helpovi. `wide` adds the settings only a wide window has; `lacks` leaves out pages a
 * client does not have.
 */
export function useSettingsSearch(
  query: string,
  { wide, lacks }: { wide: boolean; lacks?: readonly PalettePage[] },
): SettingsMatch[] {
  const { t } = useTranslation();
  const { owner } = useAccessStatus();
  const prepared = useMemo(() => {
    const has = (needs: string | undefined) => needs === undefined || (needs === "owner" && owner);
    const pages = PALETTE_PLACES.flatMap(({ page, to, in: under, needs }): SettingsEntry[] => {
      if (under !== "settings.title" || !has(needs) || lacks?.includes(page)) return [];
      const { title, keywords } = pageEntry(t, page);
      const place = settingsPlaceAt(to);
      return [
        {
          id: page,
          to,
          title,
          ...(keywords ? { keywords } : {}),
          ...(place && place.to !== to ? { subtitle: t(`settings.sections.${place.id}`) } : {}),
        },
      ];
    });
    const settings = PALETTE_SETTINGS.filter((each) => has(each.needs) && (wide || !each.wide)).map(
      ({ setting, to, marks }): SettingsEntry => ({
        id: setting,
        to,
        mark: marks[0],
        ...settingEntry(t, setting),
      }),
    );
    return prepareRankable([...pages, ...settings]);
  }, [t, owner, wide, lacks]);
  return useMemo(
    () =>
      rankPrepared(prepared, query)
        .slice(0, SHOWN)
        .map(({ entry: { id, to, mark, title, subtitle }, marks }) => ({
          id,
          to,
          title,
          marks,
          ...(mark ? { mark } : {}),
          ...(subtitle ? { detail: subtitle } : {}),
        })),
    [prepared, query],
  );
}
