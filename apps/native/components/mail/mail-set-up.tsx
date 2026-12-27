import { type MailSetUp, mailSetUpGaps, useMailSetUp } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Card } from "@novogent/ui-native/components/list";
import { Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { TriangleAlert } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { SecretField, TextField } from "@/components/connections/fields";

/**
 * Gives a Bot the address of a mailbox its owner has. A service the app knows needs only the
 * address and the password; for any other the owner names the two servers.
 */
export function MailSetUpForm({
  botId,
  name,
  mailbox = "",
  address = "",
  onDone,
  onCancel,
}: {
  botId: string;
  name: string;
  mailbox?: string;
  /** The other address people write to, when it is not the mailbox. */
  address?: string;
  onDone: () => void;
  onCancel?: () => void;
}) {
  const { t } = useTranslation();
  const [form, setForm] = useState<MailSetUp>({
    mailbox,
    address,
    password: "",
    imap: "",
    smtp: "",
  });
  const [tried, setTried] = useState(false);
  const { setUp, problem } = useMailSetUp(botId, name, onDone);
  const gaps = mailSetUpGaps(form);
  const field = (key: keyof MailSetUp) => ({
    value: form[key],
    onChange: (value: string) => setForm((was) => ({ ...was, [key]: value })),
  });
  const invalid = (wrong: boolean) => (tried && wrong ? t("mail.setUp.invalid") : null);
  const submit = () => {
    setTried(true);
    if (!setUp.isPending && !gaps.mailbox && !gaps.address && !gaps.incomplete) setUp.mutate(form);
  };
  return (
    <Card className="gap-4 p-4">
      <View className="gap-1">
        <Text size="title" accessibilityRole="header">
          {t(mailbox ? "mail.setUp.change" : "mail.setUp.title")}
        </Text>
        <Text size="subhead" tone="ink-2">
          {t("mail.setUp.note", { name })}
        </Text>
      </View>
      <TextField
        id="mail-mailbox"
        label={t("mail.setUp.mailbox")}
        hint={t("mail.setUp.mailboxHint")}
        error={invalid(gaps.mailbox)}
        keyboardType="email-address"
        autoComplete="off"
        maxLength={254}
        {...field("mailbox")}
      />
      <SecretField
        id="mail-password"
        label={t("mail.setUp.password")}
        hint={t("mail.setUp.passwordHint")}
        maxLength={1000}
        {...field("password")}
      />
      {/* A half-typed address is of no known service either, so the servers wait for a whole one. */}
      {gaps.known || gaps.mailbox ? null : (
        <>
          <TextField
            id="mail-imap"
            label={t("mail.setUp.imap")}
            keyboardType="url"
            autoComplete="off"
            maxLength={253}
            {...field("imap")}
          />
          <TextField
            id="mail-smtp"
            label={t("mail.setUp.smtp")}
            hint={t("mail.setUp.serverHint")}
            keyboardType="url"
            autoComplete="off"
            maxLength={253}
            {...field("smtp")}
          />
        </>
      )}
      <TextField
        id="mail-address"
        label={t("mail.setUp.other")}
        hint={t("mail.setUp.otherHint")}
        error={invalid(gaps.address)}
        keyboardType="email-address"
        autoComplete="off"
        maxLength={254}
        {...field("address")}
      />
      {problem ? (
        <Notice tone="danger" icon={TriangleAlert}>
          {problem}
        </Notice>
      ) : null}
      {setUp.isPending ? (
        <Text size="footnote" tone="ink-2" accessibilityLiveRegion="polite">
          {t("mail.setUp.working")}
        </Text>
      ) : null}
      <View className="flex-row flex-wrap justify-end gap-2">
        {onCancel ? (
          <Button variant="quiet" disabled={setUp.isPending} onPress={onCancel}>
            {t("messaging.cancel")}
          </Button>
        ) : null}
        <Button
          testID="mail-set-up"
          variant="primary"
          busy={setUp.isPending}
          disabled={!form.mailbox.trim() || gaps.incomplete}
          onPress={submit}
        >
          {t("mail.setUp.submit")}
        </Button>
      </View>
    </Card>
  );
}
