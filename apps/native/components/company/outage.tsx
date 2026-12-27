import type { TouchedRoutine } from "@novogent/core";
import { useServerOutage } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Text } from "@novogent/ui-native/components/text";
import { PowerOff, WifiOff } from "lucide-react-native";
import { View } from "react-native";

import { NoticeCard } from "@/components/for-you/notice-card";
import { go } from "@/lib/go";

/** On an owner's Hub until they close it: from when to when the server was off, and what it missed. */
export function HubOutage() {
  const { t } = useTranslation();
  const outage = useServerOutage();
  if (!outage) return null;
  const { kind, title, time, routines, closing, close } = outage;
  const none = routines !== null && routines.missed.length + routines.late.length === 0;
  return (
    <NoticeCard
      testID="hub-outage"
      icon={kind === "off" ? PowerOff : WifiOff}
      title={title}
      lines={[
        time,
        ...(kind === "cut" ? [t("notifications.outage.cutNote")] : []),
        ...(none ? [t("notifications.outage.none")] : []),
      ]}
      actions={
        <Button testID="close-outage" size="sm" busy={closing} onPress={close}>
          {t("notifications.outage.close")}
        </Button>
      }
    >
      {routines ? (
        <>
          <Routines label={t("notifications.outage.missed")} routines={routines.missed} />
          <Routines label={t("notifications.outage.late")} routines={routines.late} />
        </>
      ) : null}
    </NoticeCard>
  );
}

function Routines({ label, routines }: { label: string; routines: readonly TouchedRoutine[] }) {
  if (routines.length === 0) return null;
  return (
    <View className="mt-2 gap-1.5">
      <Text size="footnote" tone="ink-2">
        {label}
      </Text>
      <View className="flex-row flex-wrap gap-2">
        {routines.map(({ botId, routineId, routine }) => (
          <Button
            key={`${botId}/${routineId}`}
            size="sm"
            onPress={() => go(`/bots/${botId}/routines/${encodeURIComponent(routineId)}`)}
          >
            {routine}
          </Button>
        ))}
      </View>
    </View>
  );
}
