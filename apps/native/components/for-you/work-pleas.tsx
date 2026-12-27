import type { MissedRoutines, WorkPlea } from "@novogent/api/schemas/pleas";
import { pleaStanding } from "@novogent/core";
import { useMissed, useRoutineWords, useWorkPlea } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Text } from "@novogent/ui-native/components/text";
import { AlarmClockOff, CirclePause } from "lucide-react-native";
import { View } from "react-native";

import { useBotNames } from "@/components/company/rule-change";
import { go } from "@/lib/go";

import { NoticeCard } from "./notice-card";
import { RemoveItem } from "./put-off";

/** The stopped Bots people ask this owner about, one card each however many of them asked. */
export function WorkPleas({ pleas }: { pleas: readonly WorkPlea[] }) {
  return pleas.map((plea) => <PleaCard key={plea.botId ?? "company"} plea={plea} />);
}

/** A removed plea, named by the Bot that is stopped. */
export function PleaTitle({ plea }: { plea: WorkPlea }) {
  return useWorkPlea(plea, useBotNames()).title;
}

function PleaCard({ plea }: { plea: WorkPlea }) {
  const { t } = useTranslation();
  const { title, lines, resumeLabel, resuming, resume, raisable } = useWorkPlea(
    plea,
    useBotNames(),
  );
  return (
    <NoticeCard
      testID={`plea-${plea.botId ?? "company"}`}
      tone="warning"
      icon={CirclePause}
      title={title}
      lines={lines}
      actions={
        <>
          <Button testID="let-work" size="sm" variant="primary" busy={resuming} onPress={resume}>
            {resumeLabel}
          </Button>
          {raisable ? (
            <Button testID="raise-limit" size="sm" onPress={() => go("/company/budget")}>
              {t("shell.forYou.plea.raise")}
            </Button>
          ) : null}
          <RemoveItem size="sm" standing={pleaStanding(plea)} />
        </>
      }
    />
  );
}

/** The routines whose time passed while their Bot was stopped, one card for each Bot. */
export function MissedWork({ missed }: { missed: readonly MissedRoutines[] }) {
  return missed.map((each) => <MissedCard key={each.botId} missed={each} />);
}

function MissedCard({ missed: { botId, routines } }: { missed: MissedRoutines }) {
  const { t } = useTranslation();
  const { moment } = useRoutineWords();
  const name = useBotNames()(botId);
  const { pending, run, leaving, leaveAll } = useMissed(botId);
  return (
    <NoticeCard
      testID={`missed-${botId}`}
      icon={AlarmClockOff}
      title={t("shell.forYou.missed.title", { name })}
      lines={[t("shell.forYou.missed.body")]}
      actions={
        <Button testID="leave" size="sm" busy={leaving} onPress={leaveAll}>
          {t("shell.forYou.repair.leave")}
        </Button>
      }
    >
      <View className="mt-2">
        {routines.map((routine) => (
          <View
            key={routine.id}
            className="min-h-13 flex-row flex-wrap items-center gap-3 border-t border-line py-1.5"
          >
            <View accessible className="min-w-32 flex-1">
              <Text size="subhead">{routine.name}</Text>
              <Text size="footnote" tone="ink-2">
                {t("shell.forYou.missed.due", { when: moment(routine.dueAt) })}
              </Text>
            </View>
            <Button
              testID="run-now"
              size="sm"
              accessibilityLabel={t("shell.forYou.repair.runNowFor", { routine: routine.name })}
              busy={pending(routine.id)}
              onPress={() => run(routine.id)}
            >
              {t("shell.forYou.repair.runNow")}
            </Button>
          </View>
        ))}
      </View>
    </NoticeCard>
  );
}
