import { useServerAlarm } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Switch } from "@novogent/ui/components/switch";
import { Coffee, PowerOff } from "lucide-react";

import { LinkRow, ListGroup, Row, Tile } from "@/components/settings/list";
import { ListSkeleton, LoadError } from "@/components/states";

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
        id="server-alarm"
        icon={
          <Tile>
            <PowerOff />
          </Tile>
        }
        title={t("notifications.settings.serverOff.toggle")}
        subtitle={
          <span id="server-alarm-state" data-state={standing} aria-live="polite">
            {t(`notifications.settings.serverOff.${standing}`)}
          </span>
        }
        wrap
        trailing={
          <Switch
            label={t("notifications.settings.serverOff.toggle")}
            describedBy="server-alarm-state"
            checked={pending ?? alarm.data.on}
            busy={pending !== null}
            disabled={locked}
            onCheckedChange={set}
          />
        }
      />
      {standing === "sleeps" ? (
        <LinkRow
          id="server-alarm-awake"
          to="/settings/server"
          icon={
            <Tile>
              <Coffee />
            </Tile>
          }
          title={t("notifications.settings.serverOff.keepAwake")}
        />
      ) : null}
    </ListGroup>
  );
}
