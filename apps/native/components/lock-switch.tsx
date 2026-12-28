import { useTranslation } from "@helpovi/i18n";
import { ListGroup, Row } from "@helpovi/ui-native/components/list";
import { Switch } from "@helpovi/ui-native/components/switch";
import { useToast } from "@helpovi/ui-native/components/toast";
import { useState } from "react";
import { Platform } from "react-native";

import { setAppLock, useAppLock } from "@/lib/app-lock";

/** Turns the app lock on or off for this phone, whichever workspace is open. */
export function LockSwitch() {
  const { t } = useTranslation();
  const { on } = useAppLock();
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const change = async (next: boolean) => {
    setBusy(true);
    const done = await setAppLock(next, t("phone.lock.ask"), t("desktopSignIn.cancel"));
    setBusy(false);
    if (done === "noPasscode") toast({ text: t("phone.lock.noPasscode") });
  };
  return (
    <ListGroup>
      <Row
        title={t("phone.lock.title")}
        subtitle={t(Platform.OS === "android" ? "phone.lock.bodyAndroid" : "phone.lock.body")}
        trailing={
          <Switch
            testID="lock-switch"
            label={t("phone.lock.title")}
            checked={on}
            busy={busy}
            onCheckedChange={(next) => void change(next)}
          />
        }
      />
    </ListGroup>
  );
}
