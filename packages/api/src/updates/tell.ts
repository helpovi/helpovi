import { loadFixedT, type Language } from "@helpovi/i18n/catalog";

import type { CompanySource } from "../company/installations";
import { raiseForOwners } from "../company/tell-owners";

// The main Bot's messages about Helpovi's own updates.

/** What a message is about, with the values its words need; times are epoch milliseconds. */
export type UpdateNews =
  | { kind: "will"; version: string; from: number; latest: number; notes: Notes }
  | { kind: "new"; version: string; notes: Notes }
  | { kind: "needs"; version: string; why: Need; minHermes: string; security: boolean }
  | { kind: "done"; version: string; from: string }
  | { kind: "failed"; version: string; from: string; again: boolean }
  | { kind: "quiet" };
type Notes = { en: string; tr: string };
type Need = "hermes" | "shared" | "off" | "container" | "noService";

async function wordsOf(news: UpdateNews, language: Language, zone: string) {
  const { t } = await loadFixedT(language);
  const time = (at: number) =>
    new Intl.DateTimeFormat(language, {
      weekday: "long",
      day: "numeric",
      month: "long",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: zone,
      timeZoneName: "short",
    }).format(at);
  const notes = (each: Notes) => (language === "tr" ? each.tr : each.en);
  switch (news.kind) {
    case "will":
      return {
        title: t("settings.updates.tell.willTitle", { version: news.version }),
        body: t("settings.updates.tell.willBody", {
          from: time(news.from),
          latest: time(news.latest),
          notes: notes(news.notes),
        }),
      };
    case "new":
      return {
        title: t("settings.updates.tell.newTitle", { version: news.version }),
        body: t("settings.updates.tell.newBody", { notes: notes(news.notes) }),
      };
    case "needs":
      return {
        title: t(`settings.updates.tell.${news.security ? "needsTitle" : "newTitle"}`, {
          version: news.version,
        }),
        body: t(`settings.updates.tell.needs.${news.why}`, { hermes: news.minHermes }),
      };
    case "done":
      return {
        title: t("settings.updates.tell.doneTitle", { version: news.version }),
        body: t("settings.updates.tell.doneBody", { from: news.from }),
      };
    case "failed":
      return {
        title: t("settings.updates.tell.failedTitle", { version: news.version }),
        body: t(`settings.updates.tell.${news.again ? "failedAgain" : "failedBody"}`, {
          from: news.from,
        }),
      };
    case "quiet":
      return {
        title: t("settings.updates.tell.quietTitle"),
        body: t("settings.updates.tell.quietBody"),
      };
  }
}

/** Tells every owner, as `raiseForOwners` does. */
export const tellOwners = (source: CompanySource, news: UpdateNews, fallback: Language) =>
  raiseForOwners(source, (language, zone) => wordsOf(news, language, zone), fallback);
