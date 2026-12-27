import type { HostedAccount } from "@novogent/api/schemas/hosted-apps";
import { hostedAccountName } from "@novogent/core";
import type { useHostedApp } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Card } from "@novogent/ui-native/components/list";
import { Text } from "@novogent/ui-native/components/text";
import { useState } from "react";
import { View } from "react-native";

import { useSession } from "@/lib/session";

import { TextField } from "./fields";

/** What the person is about to connect: a new mailbox, or their own one `again`. */
export type OwnMailboxWish = { again: HostedAccount | null };

/**
 * How somebody who is no owner connects their own mailbox: first who else sees and uses it, then
 * the person goes on to the sign-in or leaves.
 */
export function OwnMailbox({
  name,
  page,
  wish,
  onWish,
}: {
  /** The Bot's name. */
  name: string;
  page: ReturnType<typeof useHostedApp>;
  wish: OwnMailboxWish | null;
  onWish: (wish: OwnMailboxWish | null) => void;
}) {
  const { t } = useTranslation();
  const { person } = useSession();
  const [typed, setTyped] = useState<string | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  if (page.busy) return null;
  if (!wish)
    return (
      <Button
        testID="own-mailbox"
        variant="primary"
        size="lg"
        onPress={() => onWish({ again: null })}
      >
        {t("connections.apps.own.connect")}
      </Button>
    );

  const { again } = wish;
  const text = typed ?? hostedAccountName(person.name) ?? "";
  const close = () => {
    setTyped(null);
    setProblem(null);
    onWish(null);
  };
  const goOn = () => {
    const wrong = page.signInOwn({ name: text, again });
    if (wrong) setProblem(wrong);
    else close();
  };
  return (
    <Card className="gap-4 p-4">
      <View className="gap-2">
        <Text strong accessibilityRole="header">
          {t("connections.apps.own.title")}
        </Text>
        <Text size="subhead">{t("connections.apps.own.who", { name })}</Text>
        <Text size="subhead" tone="ink-2">
          {t("connections.apps.own.off")}
        </Text>
      </View>
      {again ? null : (
        <TextField
          id="own-mailbox-name"
          label={t("connections.apps.name")}
          hint={t("connections.apps.nameHint")}
          error={problem}
          value={text}
          onChange={setTyped}
          maxLength={32}
          autoComplete="off"
          onSubmitEditing={goOn}
        />
      )}
      <View className="flex-row flex-wrap gap-2">
        <Button testID="own-mailbox-go" variant="primary" onPress={goOn}>
          {t("connections.apps.own.goOn")}
        </Button>
        <Button testID="own-mailbox-leave" onPress={close}>
          {t("connections.apps.own.leave")}
        </Button>
      </View>
    </Card>
  );
}
