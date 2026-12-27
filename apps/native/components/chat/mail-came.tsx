import type { MailCame } from "@novogent/api/schemas/mail-came";
import { joinList, useTranslation } from "@novogent/i18n";
import { Icon } from "@novogent/ui-native/components/icon";
import { Text } from "@novogent/ui-native/components/text";
import { Mail } from "lucide-react-native";
import { View } from "react-native";

import { PersonBubble } from "./bubbles";

/** A mail a person sent to the Bot: who, about what, and the words they wrote in it themselves. */
export function MailCameLine({ mail, dimmed }: { mail: MailCame; dimmed: boolean }) {
  const { t, i18n } = useTranslation();
  const { by, subject, words, files } = mail;
  return (
    <View testID="wake-mail" className={`gap-2 ${dimmed ? "opacity-40" : ""}`}>
      <View className="flex-row items-center justify-center gap-2 px-3">
        <Icon icon={Mail} size={14} tone="ink-2" />
        <Text size="footnote" tone="ink-2" numberOfLines={2} className="shrink">
          {subject
            ? t("mail.chat.line", { name: by, subject })
            : t("mail.chat.noSubject", { name: by })}
        </Text>
      </View>
      {files.length > 0 ? (
        <Text size="footnote" tone="ink-2" className="text-center">
          {t("mail.chat.files", { files: joinList(files, i18n.language) })}
        </Text>
      ) : null}
      {words ? <PersonBubble text={words} /> : null}
    </View>
  );
}
