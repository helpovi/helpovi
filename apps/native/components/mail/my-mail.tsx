import { useMyMail } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Card, ListGroup } from "@novogent/ui-native/components/list";
import { Loaded, Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { TriangleAlert } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { TextField } from "@/components/connections/fields";

/**
 * The addresses a person forwards mail to their Bots from. `link` is the key of the link a mail
 * brought them here with; pressing the button confirms it, opening the page alone does not.
 */
export function MyMail({ link, onLinkUsed }: { link?: string; onLinkUsed: () => void }) {
  const { t } = useTranslation();
  const [text, setText] = useState("");
  const [tried, setTried] = useState(false);
  const mail = useMyMail();
  const { list, add, remove, confirm } = mail;
  const known = mail.isAddress(text);
  const submit = () => {
    setTried(true);
    if (known && !add.isPending) add.mutate(text, { onSuccess: () => setText("") });
  };
  return (
    <>
      {link ? (
        <View className="gap-3 rounded-xl bg-accent-soft p-4">
          <View className="gap-1">
            <Text strong accessibilityRole="header">
              {t("mail.my.confirmTitle")}
            </Text>
            <Text size="subhead">{t("mail.my.confirmBody")}</Text>
          </View>
          {mail.confirmProblem ? (
            <Notice tone="danger" icon={TriangleAlert}>
              {mail.confirmProblem}
            </Notice>
          ) : null}
          <View className="items-end">
            <Button
              testID="mail-confirm"
              variant="primary"
              busy={confirm.isPending}
              onPress={() => confirm.mutate(link, { onSuccess: onLinkUsed })}
            >
              {t("mail.my.confirm")}
            </Button>
          </View>
        </View>
      ) : null}
      <Loaded query={list} failed={t("mail.my.loadError")} rows={2}>
        {(addresses) => (
          <ListGroup>
            {addresses.length === 0 ? (
              <Text size="subhead" tone="ink-2" className="px-4 py-3">
                {t("mail.my.empty")}
              </Text>
            ) : (
              addresses.map(({ address, confirmed }) => (
                <View key={address} className="gap-2 px-4 py-3">
                  <View>
                    <Text size="subhead">{address}</Text>
                    <Text size="footnote" tone="ink-2">
                      {t(confirmed ? "mail.my.confirmed" : "mail.my.waiting")}
                    </Text>
                  </View>
                  <View className="flex-row flex-wrap gap-2">
                    {confirmed ? null : (
                      <Button
                        size="sm"
                        accessibilityLabel={`${t("mail.my.again")} ${address}`}
                        busy={add.isPending && add.variables === address}
                        disabled={add.isPending}
                        onPress={() => add.mutate(address)}
                      >
                        {t("mail.my.again")}
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="quietDanger"
                      accessibilityLabel={t("mail.my.removeLabel", { address })}
                      busy={remove.isPending && remove.variables === address}
                      disabled={remove.isPending}
                      onPress={() => remove.mutate(address)}
                    >
                      {t("mail.my.remove")}
                    </Button>
                  </View>
                </View>
              ))
            )}
          </ListGroup>
        )}
      </Loaded>
      <Card className="gap-4 p-4">
        <TextField
          id="mail-own-address"
          label={t("mail.my.label")}
          hint={t("mail.my.hint")}
          error={tried && text && !known ? t("mail.setUp.invalid") : null}
          keyboardType="email-address"
          autoComplete="email"
          maxLength={254}
          value={text}
          onChange={setText}
          onSubmitEditing={submit}
        />
        {mail.addProblem ? (
          <Notice tone="danger" icon={TriangleAlert}>
            {mail.addProblem}
          </Notice>
        ) : null}
        <View className="items-end">
          <Button
            testID="mail-add"
            variant="primary"
            busy={add.isPending}
            disabled={text.trim() === ""}
            onPress={submit}
          >
            {t("mail.my.add")}
          </Button>
        </View>
      </Card>
    </>
  );
}
