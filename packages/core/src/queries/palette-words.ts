import type { useTranslation } from "@helpovi/i18n";

import { palettePlace, PALETTE_PLACES, type PalettePage } from "../palette/places.ts";
import type { Rankable } from "../palette/rank.ts";
import { paletteSetting, type PaletteSetting } from "../palette/settings.ts";

type Translate = ReturnType<typeof useTranslation>["t"];

/** A page in the words the search shows and finds it by. */
export function pageEntry(t: Translate, page: PalettePage): Rankable {
  const place = palettePlace(page);
  return {
    title: t(place.label),
    ...(place.in ? { subtitle: t(place.in) } : {}),
    keywords: t(`palette.pageWords.${page}`),
  };
}

/** A single setting in the words the search shows and finds it by, under the name of its page. */
export function settingEntry(t: Translate, setting: PaletteSetting): Rankable {
  const { to, label } = paletteSetting(setting);
  const page = PALETTE_PLACES.find((place) => place.to === to);
  return {
    title: t(label),
    ...(page ? { subtitle: t(page.label) } : {}),
    keywords: t(`palette.settingWords.${setting}`),
  };
}
