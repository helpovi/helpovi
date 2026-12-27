import { useServerAlarm } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { ListGroup, Row, Tile } from "@novogent/ui-native/components/list";
import { ListSkeleton, LoadError } from "@novogent/ui-native/components/states";
import { Switch } from "@novogent/ui-native/components/switch";
import { Coffee, PowerOff } from "lucide-react-native";

import { go } from "@/lib/go";

/**
 * Whether the owner's iPhone says that the server is off. It names what leaves the server for it,
 * which devices stay silent, and what keeps it from being turned on.
 */
export function ServerAlarmSetting() {
  const { t } = useTranslation();
  const { owner, alarm, standing, locked, pending, set } = useServerAlarm();
  if (!owner) return null;
  if (alarm.isPending) return <ListSkeleton rows={1} />;
  if (alarm.isError || !standing)
    return (
      <LoadError
        message={t("notifications.settings.serverOff.loadError")}
        onRetry={() => void alarm.refetch()}
      />
    );
  return (
    <ListGroup
      title={t("notifications.settings.serverOff.title")}
      footer={`${t("notifications.settings.serverOff.about")} ${t("notifications.settings.serverOff.others")}`}
    >
      <Row
        leading={<Tile icon={PowerOff} />}
        title={t("notifications.settings.serverOff.toggle")}
        subtitle={t(`notifications.settings.serverOff.${standing}`)}
        trailing={
          <Switch
            testID="server-alarm"
            label={t("notifications.settings.serverOff.toggle")}
            checked={pending ?? alarm.data.on}
            busy={pending !== null}
            disabled={locked}
            onCheckedChange={set}
          />
        }
      />
      {standing === "sleeps" ? (
        <Row
          testID="server-alarm-awake"
          leading={<Tile icon={Coffee} />}
          title={t("notifications.settings.serverOff.keepAwake")}
          opens
          onPress={() => go("/settings/server")}
        />
      ) : null}
    </ListGroup>
  );
}
