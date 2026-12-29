import { useSecurityUpdate } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { Icon } from "@helpovi/ui-native/components/icon";
import { Pressable } from "@helpovi/ui-native/components/pressable";
import { Notice } from "@helpovi/ui-native/components/states";
import { Text } from "@helpovi/ui-native/components/text";
import { ShieldAlert } from "lucide-react-native";

import { go } from "@/lib/go";

/** A row of the menu that stays until the security update is installed; owners alone see it. */
export function SecurityUpdateRow({
  folded = false,
  onOpen,
}: {
  folded?: boolean;
  onOpen: () => void;
}) {
  const update = useSecurityUpdate();
  if (!update) return null;
  return (
    <Pressable
      testID="security-update"
      accessibilityRole="button"
      accessibilityLabel={update.title}
      onPress={onOpen}
      className={`min-h-11 flex-row items-center gap-3 rounded-full ${folded ? "size-11 justify-center self-center" : "px-2.5"}`}
    >
      <Icon icon={ShieldAlert} size={19} tone="warning" />
      {folded ? null : (
        <Text size="subhead" numberOfLines={2} className="flex-1">
          {update.urgency}
        </Text>
      )}
    </Pressable>
  );
}

/** The same in words: what waits and what the owner does about it. */
export function SecurityUpdateNotice() {
  const { t } = useTranslation();
  const update = useSecurityUpdate();
  if (!update) return null;
  return (
    <Notice
      tone="warning"
      icon={ShieldAlert}
      action={
        <Button testID="security-notice" size="sm" onPress={() => go("/settings/server")}>
          {t("settings.server.title")}
        </Button>
      }
    >
      {`${update.title}\n${update.body}`}
    </Notice>
  );
}
