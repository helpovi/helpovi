import { pickLanguage } from "@helpovi/i18n";
import { getLocales } from "expo-localization";

/** The phone's own languages, the first one Helpovi speaks. */
export const deviceLanguage = () => pickLanguage(getLocales().map((locale) => locale.languageTag));
