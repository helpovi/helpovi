import type { Database } from "@helpovi/db";
import { userAppearance } from "@helpovi/db/schema/appearance";
import { layoutOf, readInstallation } from "@helpovi/installer";
import { languages, type Language } from "@helpovi/i18n/catalog";
import { eq } from "drizzle-orm";

/** The language this installation was set up in, English while it has none. */
export const installationLanguage = (home: string | null | undefined): Language =>
  (home && readInstallation(layoutOf(home))?.language) || "en";

/** The language `userId` chose to read Helpovi in, or `fallback` while they follow their device. */
export async function personLanguage(
  db: Pick<Database, "select">,
  userId: string,
  fallback: Language,
): Promise<Language> {
  const [row] = await db
    .select({ language: userAppearance.language })
    .from(userAppearance)
    .where(eq(userAppearance.userId, userId));
  return languages.find((language) => language === row?.language) ?? fallback;
}
