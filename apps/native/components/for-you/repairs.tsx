import type { Repair } from "@novogent/api/schemas/repairs";
import { serviceIdSchema } from "@novogent/api/schemas/service-id";
import { repairStanding } from "@novogent/core";
import { useRepairTitle, useRunAgain, useWaitingRepair } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Text } from "@novogent/ui-native/components/text";
import { CircleAlert, CircleCheck } from "lucide-react-native";
import { View } from "react-native";

import { useReturnOrigin, useSignInWindow } from "@/components/connections/sign-in-window";
import { go, type Path } from "@/lib/go";

import { NoticeCard } from "./notice-card";
import { RemoveItem } from "./put-off";

/**
 * What only an owner can put right before work goes on, one card for each account or connection
 * however many routines wait for it: what is wrong, what cannot run, and the press that fixes it.
 * Once it works again the card offers to run what failed, until each ran or it is left.
 */
export function Repairs({ repairs }: { repairs: readonly Repair[] }) {
  return repairs.map((repair) => <RepairCard key={repair.id} repair={repair} />);
}

/** A removed repair, named by what is wrong. */
export function RepairTitle({ repair }: { repair: Repair }) {
  return useRepairTitle(repair);
}

function RepairCard({ repair }: { repair: Repair }) {
  const { t } = useTranslation();
  const again = useRunAgain();
  const { title, lines, asked, signIn, checking, check, dismissing, dismiss } = useWaitingRepair(
    repair,
    { returnOrigin: useReturnOrigin(), openWindow: useSignInWindow("/waiting") },
  );
  return (
    <NoticeCard
      testID={`repair-${repair.fixed ? "fixed" : repair.cause}`}
      tone={repair.fixed ? "info" : "warning"}
      icon={repair.fixed ? CircleCheck : CircleAlert}
      title={title}
      lines={lines}
      actions={
        repair.fixed ? (
          <Button testID="leave" size="sm" busy={dismissing} onPress={dismiss}>
            {t("shell.forYou.repair.leave")}
          </Button>
        ) : (
          <>
            {signIn ? (
              <Button
                testID="fix"
                size="sm"
                variant="primary"
                busy={signIn.busy}
                onPress={signIn.start}
              >
                {t("shell.forYou.repair.fix.signIn")}
              </Button>
            ) : (
              <FixLink repair={repair} />
            )}
            {/* It still works, so there is nothing to check; a new sign-in takes the card away. */}
            {repair.cause === "ending" ? null : (
              <Button testID="check-again" size="sm" busy={checking} onPress={check}>
                {t("shell.forYou.repair.checkAgain")}
              </Button>
            )}
            <RemoveItem size="sm" standing={repairStanding(repair)} />
          </>
        )
      }
    >
      {asked ? (
        <Text size="footnote" tone="ink-2" className="mt-0.5">
          {asked}
        </Text>
      ) : null}
      {signIn?.said ? (
        <Text size="footnote" accessibilityLiveRegion="polite" className="mt-0.5">
          {signIn.said}
        </Text>
      ) : null}
      {repair.fixed ? (
        <View className="mt-2">
          {repair.routines.map((routine) => (
            <View
              key={`${routine.botId}/${routine.routineId}`}
              className="min-h-12 flex-row flex-wrap items-center gap-3 border-t border-line py-1.5"
            >
              <Text size="subhead" className="min-w-32 flex-1">
                {routine.name}
              </Text>
              <Button
                testID="run-now"
                size="sm"
                accessibilityLabel={t("shell.forYou.repair.runNowFor", { routine: routine.name })}
                busy={again.pending(routine)}
                onPress={() => again.start(routine)}
              >
                {t("shell.forYou.repair.runNow")}
              </Button>
            </View>
          ))}
        </View>
      ) : null}
    </NoticeCard>
  );
}

/** The page that puts the cause right: the connection or app, the Bot's model, or the account's sheet. */
function fixPath({ kind, cause, botId, name, service, app }: Repair): Path {
  if (cause === "chats" || cause === "routines" || cause === "chatsAndRoutines")
    return "/settings/server";
  if (kind !== "account")
    return app
      ? `/bots/${botId}/connections?app=${encodeURIComponent(app.slug)}`
      : `/bots/${botId}/connections?connection=${encodeURIComponent(name)}`;
  if (cause === "model") return `/bots/${botId}/about`;
  const known = serviceIdSchema.safeParse(service);
  return known.success && cause !== "none"
    ? `/settings/models?service=${encodeURIComponent(known.data)}`
    : "/settings/models";
}

function FixLink({ repair }: { repair: Repair }) {
  const { t } = useTranslation();
  const { cause } = repair;
  const hermes = cause === "chats" || cause === "routines" || cause === "chatsAndRoutines";
  return (
    <Button testID="fix" size="sm" variant="primary" onPress={() => go(fixPath(repair))}>
      {t(hermes ? "shell.forYou.repair.fix.hermes" : `shell.forYou.repair.fix.${cause}`)}
    </Button>
  );
}
