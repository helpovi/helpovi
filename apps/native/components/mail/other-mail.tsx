import type { KeptMail } from "@novogent/api/schemas/mail";
import { useOtherMail, usePeople } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { ListGroup } from "@novogent/ui-native/components/list";
import { Select } from "@novogent/ui-native/components/select";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { Loaded, Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { TriangleAlert } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

/** Mail to the Bot that started nothing, for an owner: who wrote, why it was left, and what to do. */
export function OtherMail({ botId }: { botId: string }) {
  const { t } = useTranslation();
  const { list, remove, add, addProblem, words } = useOtherMail(botId);
  const [adding, setAdding] = useState<KeptMail | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const close = () => {
    setAdding(null);
    setPicked(null);
    add.reset();
  };
  return (
    <>
      <Loaded query={list} failed={t("mail.others.loadError")} rows={2}>
        {(mails) => (
          <ListGroup title={t("mail.others.title")} footer={t("mail.others.note")}>
            {mails.length === 0 ? (
              <Text size="subhead" tone="ink-2" className="px-4 py-3">
                {t("mail.others.empty")}
              </Text>
            ) : (
              mails.map((mail) => {
                const { subject, from, why } = words(mail);
                return (
                  <View key={mail.id} className="gap-0.5 px-4 py-3">
                    <Text size="subhead" strong>
                      {subject}
                    </Text>
                    <Text size="footnote" tone="ink-2">
                      {from}
                    </Text>
                    <Text size="footnote" tone="ink-2">
                      {why}
                    </Text>
                    <View className="mt-1.5 flex-row flex-wrap gap-2">
                      {mail.reason === "unknown" && mail.from ? (
                        <Button
                          testID="add-sender"
                          size="sm"
                          accessibilityLabel={`${t("mail.others.add")} ${mail.from}`}
                          onPress={() => setAdding(mail)}
                        >
                          {t("mail.others.add")}
                        </Button>
                      ) : null}
                      <Button
                        testID="delete-mail"
                        size="sm"
                        variant="quietDanger"
                        accessibilityLabel={t("mail.others.deleteLabel", { subject })}
                        busy={remove.isPending && remove.variables === mail.id}
                        disabled={remove.isPending}
                        onPress={() => remove.mutate(mail.id)}
                      >
                        {t("mail.others.delete")}
                      </Button>
                    </View>
                  </View>
                );
              })
            )}
          </ListGroup>
        )}
      </Loaded>
      <Sheet
        open={adding !== null}
        onClose={close}
        title={t("mail.others.addTitle")}
        footer={
          <Button
            testID="mail-person-send"
            variant="primary"
            size="lg"
            busy={add.isPending}
            disabled={!picked}
            onPress={() => {
              if (adding && picked && !add.isPending)
                add.mutate({ mail: adding, userId: picked }, { onSuccess: close });
            }}
          >
            {t("mail.others.send")}
          </Button>
        }
      >
        {adding ? (
          <WhoseAddress
            address={adding.from}
            problem={addProblem}
            picked={picked}
            onPick={setPicked}
          />
        ) : null}
      </Sheet>
    </>
  );
}

function WhoseAddress({
  address,
  problem,
  picked,
  onPick,
}: {
  address: string;
  problem: string | null;
  picked: string | null;
  onPick: (userId: string) => void;
}) {
  const { t } = useTranslation();
  const { open } = usePeople(true);
  return (
    <View className="gap-4 px-5">
      <Text size="subhead" tone="ink-2">
        {t("mail.others.addNote", { address })}
      </Text>
      <Select
        testID="mail-person"
        label={t("mail.others.person")}
        value={picked}
        placeholder={t("mail.others.choose")}
        options={open.map((person) => ({
          value: person.id,
          label: person.name,
          detail: person.email,
        }))}
        onChange={onPick}
      />
      {problem ? (
        <Notice tone="danger" icon={TriangleAlert}>
          {problem}
        </Notice>
      ) : null}
    </View>
  );
}
