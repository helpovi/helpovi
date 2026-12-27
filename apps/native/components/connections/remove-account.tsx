import type { HostedAccount } from "@novogent/api/schemas/hosted-apps";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Text } from "@novogent/ui-native/components/text";
import { View } from "react-native";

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
    <View className="gap-2 pt-1">
      <Text size="footnote" tone="ink-2" accessibilityLiveRegion="polite">
        {t("connections.apps.removeNote")}
      </Text>
      <View className="flex-row flex-wrap gap-2">
        <Button
          testID="remove-account"
          variant="danger"
          busy={removal.removing}
          onPress={() => removal.remove(account, close)}
        >
          {t("connections.apps.removeConfirm")}
        </Button>
        <Button onPress={close}>{t("connections.detail.cancel")}</Button>
      </View>
    </View>
  );
}
