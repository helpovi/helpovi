import type { HostedAccount } from "@novogent/api/schemas/hosted-apps";
import { hostedAccountTitle, useOwnMailboxes } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { ListGroup } from "@novogent/ui-native/components/list";
import { Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { TriangleAlert } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { type AccountRemoval, RemoveAccount } from "@/components/connections/remove-account";

/**
 * The mailboxes the reader connected, to take off here also when they may no longer open the Bot's
 * Connections page. Nothing while there is none.
 */
export function OwnMailboxes() {
  const { t } = useTranslation();
  const own = useOwnMailboxes();
  if (own.mailboxes.length === 0 && !own.unread) return null;
  return (
    <View className="gap-3">
      {own.mailboxes.length > 0 ? (
        <ListGroup
          title={t("connections.apps.own.list")}
          footer={t("connections.apps.own.listNote")}
        >
          {own.mailboxes.map((account) => (
            <Mailbox key={account.id} account={account} removal={own} />
          ))}
        </ListGroup>
      ) : null}
      {own.unread ? (
        <Notice tone="warning" icon={TriangleAlert}>
          {t("connections.apps.own.unread")}
        </Notice>
      ) : null}
    </View>
  );
}

function Mailbox({ account, removal }: { account: HostedAccount; removal: AccountRemoval }) {
  const { t } = useTranslation();
  const [asks, setAsks] = useState(false);
  return (
    <View className="gap-2 px-4 py-3">
      <Text strong selectable>
        {account.label || account.name}
      </Text>
      {asks ? (
        <RemoveAccount account={account} removal={removal} close={() => setAsks(false)} />
      ) : (
        <View className="items-start">
          <Button
            size="sm"
            variant="quietDanger"
            accessibilityLabel={t("connections.apps.removeAccount", {
              account: hostedAccountTitle(account),
            })}
            onPress={() => setAsks(true)}
          >
            {t("connections.apps.remove")}
          </Button>
        </View>
      )}
    </View>
  );
}
