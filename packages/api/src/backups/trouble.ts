import { loadFixedT, type Language } from "@helpovi/i18n/catalog";
import {
  changeBackupSettings,
  readBackupSettings,
  type BackupSettings,
} from "@helpovi/installer/backup";

import { cardDesk } from "../company/cards";
import type { CompanySource } from "../company/installations";
import { installationLanguage } from "../company/person-language";
import { raiseForOwners } from "../company/tell-owners";
import type { BackupTrouble } from "../schemas/backups";

// Backups that stopped working, which their owners must hear of before they need one.

/** How long a due backup may wait for the Bots to be quiet before it counts as failing. */
const WAITING_MS = 24 * 60 * 60_000;

/** What keeps backups from doing their job now; null while they do, and while they are off. */
export function backupTrouble(
  { on, last, waiting }: Pick<BackupSettings, "on" | "last" | "waiting">,
  now = Date.now(),
): BackupTrouble | null {
  if (!on) return null;
  if (last?.problem) return last.problem;
  if (waiting && now - Date.parse(waiting) > WAITING_MS) return "changed";
  if (last?.folder === "failed") return "folder";
  return last?.s3 === "failed" ? "s3" : null;
}

/** How the owners hear of it: `tell` answers the cards it raised, null when nobody can be told yet. */
export interface TroubleOwners {
  tell: (trouble: BackupTrouble) => Promise<string[] | null>;
  withdraw: (cards: readonly string[]) => Promise<void>;
}

async function wordsOf(trouble: BackupTrouble, language: Language) {
  const { t } = await loadFixedT(language);
  const copy = trouble === "folder" || trouble === "s3";
  const why = copy
    ? t(`settings.backups.${trouble}Failed`)
    : t(`settings.backups.problems.${trouble}`);
  return {
    title: t(`settings.backups.tell.${copy ? "copyTitle" : "title"}`),
    body: t("settings.backups.tell.body", { why }),
  };
}

/** The owners of the company whose installation is `home`, told through the main Bot's cards. */
export const ownersOf = (source: CompanySource, home: string): TroubleOwners => ({
  tell: (trouble) =>
    raiseForOwners(source, (language) => wordsOf(trouble, language), installationLanguage(home)),
  withdraw: (cards) => cardDesk(source).withdraw(cards),
});

/** Tells the owners once when backups stop working, and takes that back once they work again. */
export async function settleTrouble(home: string, owners: TroubleOwners): Promise<void> {
  const settings = readBackupSettings(home);
  const trouble = backupTrouble(settings);
  if (trouble && settings.told.length === 0) {
    const told = await owners.tell(trouble);
    if (told?.length) changeBackupSettings(home, (now) => ({ ...now, told }));
  } else if (!trouble && settings.told.length > 0) {
    await owners.withdraw(settings.told);
    changeBackupSettings(home, (now) => ({ ...now, told: [] }));
  }
}
