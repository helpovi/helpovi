import { LOCK_AFTER, type LockAfter } from "@helpovi/core";
import { useTranslation } from "@helpovi/i18n";
import { ListGroup, Row } from "@helpovi/ui-native/components/list";
import { Select } from "@helpovi/ui-native/components/select";
import { Switch } from "@helpovi/ui-native/components/switch";
import { useToast } from "@helpovi/ui-native/components/toast";
import { useState } from "react";
import { Platform } from "react-native";

import { setAppLock, setLockAfter, useAppLock } from "@/lib/app-lock";

/** The app lock of this phone and how soon it asks, whichever workspace is open. */
export function LockSwitch() {
  const { t } = useTranslation();
  const { on, after } = useAppLock();
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const change = async (next: boolean) => {
    setBusy(true);
    const done = await setAppLock(next, t("phone.lock.ask"), t("desktopSignIn.cancel"));
    setBusy(false);
    if (done === "noPasscode") toast({ text: t("phone.lock.noPasscode") });
  };
  const label = (seconds: LockAfter) =>
    seconds === 0
      ? t("phone.lock.after.now")
      : seconds < 60
        ? t("phone.lock.after.seconds", { count: seconds })
        : t("phone.lock.after.minutes", { count: seconds / 60 });
  const choose = async (next: LockAfter) => {
    if (next === after) return;
    setBusy(true);
    await setLockAfter(next, t("phone.lock.ask"), t("desktopSignIn.cancel"));
    setBusy(false);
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
      {on ? (
        <Select
          label={t("phone.lock.after.title")}
          value={`${after}`}
          options={LOCK_AFTER.map((seconds) => ({ value: `${seconds}`, label: label(seconds) }))}
          onChange={(next) =>
            void choose(LOCK_AFTER.find((seconds) => `${seconds}` === next) ?? after)
          }
          trigger={(open) => (
            <Row
              testID="lock-after"
              title={t("phone.lock.after.title")}
              detail={label(after)}
              opens
              disabled={busy}
              onPress={open}
            />
          )}
        />
      ) : null}
    </ListGroup>
  );
}
