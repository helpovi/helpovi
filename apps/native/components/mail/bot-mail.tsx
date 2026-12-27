import type { BotMailAddress } from "@novogent/api/schemas/mail";
import { mailContact } from "@novogent/core";
import { useBotMail, useMailSetUp } from "@novogent/core/queries";
import { joinList, useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Card, ListGroup, Row } from "@novogent/ui-native/components/list";
import { EmptyState, Loaded, Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { CircleAlert } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { useBotRights } from "@/components/bot-page/rights";
import { useCopy } from "@/components/chat/use-copy";
import { BotSubpage, useBotOf } from "@/components/connections/bot-subpage";
import { InlineConfirm } from "@/components/messaging/confirm";
import { shareFile } from "@/components/settings/share-file";
import { go } from "@/lib/go";

import { MailSetUpForm } from "./mail-set-up";
import { OtherMail } from "./other-mail";

/**
 * A Bot's mail address (/bots/<id>/mail): what people forward mail to, which of the reader's
 * addresses start work, and for an owner the mailbox behind it and the mail that started nothing.
 */
export function BotMailScreen({ botId }: { botId: string }) {
  const { t, i18n } = useTranslation();
  const { name } = useBotOf(botId);
  const owner = useBotRights(botId).may("owner");
  const { query, trouble, looked } = useBotMail(botId);
  const [changing, setChanging] = useState(false);
  return (
    <BotSubpage botId={botId} title={t("mail.title")} intro={t("mail.intro", { name })}>
      <Loaded query={query} failed={t("mail.loadError")} rows={2}>
        {(held) =>
          held.address === null ? (
            owner ? (
              <MailSetUpForm botId={botId} name={name} onDone={() => undefined} />
            ) : (
              <EmptyState
                title={t("mail.notSetUp.title", { name })}
                body={t("mail.notSetUp.body")}
              />
            )
          ) : (
            <>
              {trouble ? (
                <Notice tone="warning" icon={CircleAlert}>
                  {trouble}
                </Notice>
              ) : null}
              <AddressCard name={name} address={held.address} looked={looked} held={held} />
              <ListGroup
                footer={
                  held.mine.length > 0
                    ? t("mail.mine.counts", { addresses: joinList(held.mine, i18n.language) })
                    : t("mail.mine.none")
                }
              >
                <Row
                  testID="mail-mine"
                  title={t("mail.mine.open")}
                  opens
                  onPress={() => go("/settings/mail")}
                />
              </ListGroup>
              {owner ? (
                <>
                  <OtherMail botId={botId} />
                  {changing ? (
                    <MailSetUpForm
                      botId={botId}
                      name={name}
                      mailbox={held.mailbox ?? ""}
                      address={held.address === held.mailbox ? "" : held.address}
                      onDone={() => setChanging(false)}
                      onCancel={() => setChanging(false)}
                    />
                  ) : (
                    <MailboxActions botId={botId} name={name} onChange={() => setChanging(true)} />
                  )}
                </>
              ) : null}
            </>
          )
        }
      </Loaded>
    </BotSubpage>
  );
}

function AddressCard({
  name,
  address,
  looked,
  held,
}: {
  name: string;
  address: string;
  looked: string;
  held: BotMailAddress;
}) {
  const { t } = useTranslation();
  const { copied, copy } = useCopy();
  // The share sheet is where a phone keeps a contact.
  const saveContact = () =>
    shareFile(`${name.trim() || "Bot"}.vcf`, async (file) => file.write(mailContact(name, address)))
      // Closing the sheet keeps nothing, which is the person's answer.
      .catch(() => undefined);
  return (
    <Card className="gap-3 p-4">
      <View className="gap-1">
        <Text testID="mail-address-shown" size="title" selectable>
          {address}
        </Text>
        <Text size="footnote" tone="ink-2">
          {looked}
        </Text>
        {held.mailbox && held.mailbox !== address ? (
          <Text size="footnote" tone="ink-2">
            {t("mail.address.behind", { mailbox: held.mailbox })}
          </Text>
        ) : null}
      </View>
      <View className="flex-row flex-wrap gap-2">
        <Button testID="copy-address" variant="primary" onPress={() => void copy(address)}>
          {t(copied ? "mail.address.copied" : "mail.address.copy")}
        </Button>
        <Button testID="save-contact" onPress={() => void saveContact()}>
          {t("mail.address.contact")}
        </Button>
      </View>
    </Card>
  );
}

function MailboxActions({
  botId,
  name,
  onChange,
}: {
  botId: string;
  name: string;
  onChange: () => void;
}) {
  const { t } = useTranslation();
  const { turnOff } = useMailSetUp(botId, name, () => undefined);
  return (
    <View className="gap-2">
      <View className="items-start">
        <Button testID="change-mailbox" onPress={onChange}>
          {t("mail.setUp.change")}
        </Button>
      </View>
      <InlineConfirm
        trigger={(open) => (
          <View className="items-start">
            <Button testID="turn-off-mail" variant="quietDanger" onPress={open}>
              {t("mail.turnOff.action")}
            </Button>
          </View>
        )}
        title={t("mail.turnOff.title")}
        body={t("mail.turnOff.body", { name })}
        confirm={t("mail.turnOff.confirm")}
        working={t("mail.turnOff.confirm")}
        failed={t("mail.turnOff.failed")}
        onConfirm={turnOff}
      />
    </View>
  );
}
