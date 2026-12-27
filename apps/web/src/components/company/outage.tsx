import type { TouchedRoutine } from "@novogent/core";
import { useServerOutage } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui/components/button";
import { Link } from "@tanstack/react-router";
import { PowerOff, WifiOff } from "lucide-react";

import { Notice } from "@/components/states";

/** On an owner's Hub until they close it: from when to when the server was off, and what it missed. */
export function HubOutage() {
  const { t } = useTranslation();
  const outage = useServerOutage();
  if (!outage) return null;
  const { kind, title, time, routines, closing, close } = outage;
  return (
    <Notice
      id="hub-outage"
      data-kind={kind}
      icon={kind === "off" ? <PowerOff /> : <WifiOff />}
      action={
        <Button size="sm" data-action="close-outage" busy={closing} onClick={close}>
          {t("notifications.outage.close")}
        </Button>
      }
    >
      <h2 className="font-medium">{title}</h2>
      <p className="mt-0.5 text-ink-2">{time}</p>
      {kind === "cut" ? (
        <p className="mt-0.5 text-ink-2">{t("notifications.outage.cutNote")}</p>
      ) : null}
      {routines ? (
        routines.missed.length + routines.late.length === 0 ? (
          <p className="mt-0.5 text-ink-2">{t("notifications.outage.none")}</p>
        ) : (
          <>
            <Routines
              of="missed"
              label={t("notifications.outage.missed")}
              routines={routines.missed}
            />
            <Routines of="late" label={t("notifications.outage.late")} routines={routines.late} />
          </>
        )
      ) : null}
    </Notice>
  );
}

function Routines({
  of,
  label,
  routines,
}: {
  of: "missed" | "late";
  label: string;
  routines: readonly TouchedRoutine[];
}) {
  if (routines.length === 0) return null;
  return (
    <div data-routines={of} className="mt-1 flex flex-wrap items-baseline gap-x-3">
      <span className="text-ink-2">{label}</span>
      {routines.map(({ botId, routineId, routine }) => (
        <Link
          key={`${botId}/${routineId}`}
          to="/bots/$botId/routines/$routineId"
          params={{ botId, routineId }}
          className="py-1 font-medium break-words underline underline-offset-2"
        >
          {routine}
        </Link>
      ))}
    </div>
  );
}
