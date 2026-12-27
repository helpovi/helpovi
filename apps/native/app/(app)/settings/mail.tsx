import { useTranslation } from "@novogent/i18n";
import { router, useLocalSearchParams } from "expo-router";

import { MyMail } from "@/components/mail/my-mail";
import { SettingsPage } from "@/components/settings/settings-page";

/**
 * The addresses from which the signed-in person's mail starts work. `?confirm=` is the key of a
 * link that a mail brought.
 */
export default function MailScreen() {
  const { t } = useTranslation();
  const { confirm } = useLocalSearchParams<{ confirm?: string }>();
  return (
    <SettingsPage title={t("mail.my.title")} intro={t("mail.my.intro")}>
      <MyMail
        {...(confirm ? { link: confirm } : {})}
        onLinkUsed={() => router.setParams({ confirm: undefined })}
      />
    </SettingsPage>
  );
}
