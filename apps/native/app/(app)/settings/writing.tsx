import { useWritingPage } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { ListSkeleton, LoadError } from "@novogent/ui-native/components/states";

import { OwnMailboxes } from "@/components/settings/own-mailboxes";
import { SentMailLearning } from "@/components/settings/sent-mail-learning";
import { SettingsPage } from "@/components/settings/settings-page";
import { OwnWords } from "@/components/settings/writing-style";

/**
 * How the signed-in person writes, for the Bots that draft for them: their own words, and what was
 * learned from mail they sent, which they start, check and delete here. Under it stand the mailboxes
 * they connected, to take off.
 */
export default function WritingScreen() {
  const { t } = useTranslation();
  const page = useWritingPage();
  return (
    <SettingsPage title={t("readyJobs.style.title")} intro={t("readyJobs.style.intro")}>
      {page.pending ? (
        <ListSkeleton rows={3} />
      ) : page.failed ? (
        <LoadError message={t("readyJobs.style.loadError")} onRetry={page.retry} />
      ) : (
        <>
          <OwnWords page={page} />
          <SentMailLearning page={page} />
          <OwnMailboxes />
        </>
      )}
    </SettingsPage>
  );
}
