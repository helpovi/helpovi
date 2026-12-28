import { rosterWords, type RosterWords } from "@helpovi/core";
import { useTranslation } from "@helpovi/i18n";
import { useMemo } from "react";

/** The roster's words in the person's language: times, live lines and what a Bot needs. */
export function useRosterWords(): RosterWords {
  const { t, i18n } = useTranslation();
  const language = i18n.language;
  return useMemo(() => rosterWords((key, values) => t(key, values ?? {}), language), [t, language]);
}
