import type { HostedAccount } from "@novogent/api/schemas/hosted-apps";
import { hostedAccountTitle, useOwnMailboxes } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui/components/button";
import { useState } from "react";

import { RemoveAccount, type AccountRemoval } from "@/components/connections/remove-account";
import { Notice } from "@/components/states";

import { ListGroup } from "./list";

/**
 * The mailboxes the reader connected, to take off here also when they may no longer open the Bot's
 * Connections page. Nothing while there is none.
 */
export function OwnMailboxes() {
  const { t } = useTranslation();
  const own = useOwnMailboxes();
  if (own.mailboxes.length === 0 && !own.unread) return null;
  return (
    <div className="space-y-3" data-own-mailboxes>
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
      {own.unread ? <Notice tone="warning">{t("connections.apps.own.unread")}</Notice> : null}
    </div>
  );
}

function Mailbox({ account, removal }: { account: HostedAccount; removal: AccountRemoval }) {
  const { t } = useTranslation();
  const [asks, setAsks] = useState(false);
  return (
    <li className="space-y-2 px-4 py-3 not-first:separator-t" data-own-mailbox-row={account.id}>
      <p className="text-body font-medium break-words select-text">
        {account.label || account.name}
      </p>
      {asks ? (
        <RemoveAccount account={account} removal={removal} close={() => setAsks(false)} />
      ) : (
        <Button
          size="sm"
          variant="quietDanger"
          aria-label={t("connections.apps.removeAccount", { account: hostedAccountTitle(account) })}
          onClick={() => setAsks(true)}
        >
          {t("connections.apps.remove")}
        </Button>
      )}
    </li>
  );
}
