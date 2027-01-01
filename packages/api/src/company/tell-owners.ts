import { openOwner } from "@helpovi/auth/people";
import type { Database } from "@helpovi/db";
import { user } from "@helpovi/db/schema/auth";
import type { Language } from "@helpovi/i18n/catalog";

import { companyMain } from "../schemas/bot-id";
import { cardDesk } from "./cards";
import { personZone, serverZone } from "./clock";
import { directoryParts, type CompanySource } from "./installations";
import { personLanguage } from "./person-language";

// What the server itself has to tell the owners. It writes the message as the main Bot's card, which
// reaches the person's phone and stays until read: no model runs, so nothing is spent, a Bot that
// cannot answer still tells it, and no text a Bot read can change what it says.

/** Every owner of the company, with the language and the zone they read in. */
async function owners(db: Database, fallback: Language) {
  const rows = await db.select({ id: user.id }).from(user).where(openOwner);
  return Promise.all(
    rows.map(async ({ id }) => ({
      id,
      language: await personLanguage(db, id, fallback),
      zone: (await personZone(db, id)) ?? serverZone(),
    })),
  );
}

/**
 * Raises a card for every owner in their own words and answers the cards' ids, or null while the
 * company has no main Bot to tell it or no owner yet; the caller tries again. An open card with the
 * same title is kept, so telling twice after a crash shows it once.
 */
export async function raiseForOwners(
  source: CompanySource,
  wordsFor: (language: Language, zone: string) => Promise<{ title: string; body: string }>,
  fallback: Language,
): Promise<string[] | null> {
  const parts = await directoryParts(source);
  const main = companyMain(parts.find((part) => part.primary)?.bots ?? []);
  const people = await owners(source.db, fallback);
  if (!main || people.length === 0) return null;
  const cards: string[] = [];
  for (const { id, language, zone } of people) {
    const { title, body } = await wordsFor(language, zone);
    const card = await cardDesk(source).raise(
      main.id,
      { kind: "follow_up", title, body, sources: [], replies: [] },
      id,
    );
    if (typeof card.id === "string") cards.push(card.id);
  }
  return cards;
}
