import type { HostedAccount } from "@novogent/api/schemas/hosted-apps";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui/components/button";

/** What removes an account: every one for an owner, their own mailbox for anybody else. */
export interface AccountRemoval {
  removing: boolean;
  remove: (account: HostedAccount, onDone: () => void) => void;
}

/** The one question before an account goes, because only a new sign-in brings it back. */
export function RemoveAccount({
  account,
  removal,
  close,
}: {
  account: HostedAccount;
  removal: AccountRemoval;
  close: () => void;
}) {
  const { t } = useTranslation();
  return (
    <div className="space-y-2 pt-1" role="group">
      <p className="text-footnote text-pretty text-ink-2">{t("connections.apps.removeNote")}</p>
      <div className="flex flex-wrap gap-2">
        <Button
          variant="danger"
          data-action="remove-account"
          busy={removal.removing}
          onClick={() => removal.remove(account, close)}
        >
          {t("connections.apps.removeConfirm")}
        </Button>
        <Button onClick={close} autoFocus>
          {t("connections.detail.cancel")}
        </Button>
      </div>
    </div>
  );
}
