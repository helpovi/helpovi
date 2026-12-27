import { type ListedJob, useReadyJobs } from "@novogent/core/queries";
import { joinList, useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Card } from "@novogent/ui-native/components/list";
import { ListSkeleton, LoadError } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { View } from "react-native";

import { useBotNames } from "@/components/company/rule-change";
import { go } from "@/lib/go";

/** The app whose account each kind of job reads, as a Bot's Connections page opens it. */
const APP = { mail: "gmail", calendar: "googlecalendar" } as const;

/** A job somebody chose, with the Bots that could do it at that moment. */
export interface ChosenJob {
  key: ListedJob["key"];
  bots: readonly string[];
}

/**
 * The ready jobs, one a row: named by what comes out of it, with an example of a result and whether
 * it can start now. The page holds the sheet of the chosen one: this list goes as soon as the first
 * routine is made, and the sheet has to stay to show its result.
 */
export function ReadyJobs({ onChoose }: { onChoose: (job: ChosenJob) => void }) {
  const { t } = useTranslation();
  const { jobs, pending, failed, retry } = useReadyJobs();
  if (pending) return <ListSkeleton rows={4} />;
  if (failed) return <LoadError message={t("readyJobs.loadError")} onRetry={retry} />;
  return (
    <View testID="ready-jobs">
      <Card>
        {jobs.map((job, index) => (
          <View key={job.key}>
            {index > 0 ? <View className="mx-4 h-px bg-line" /> : null}
            <JobRow job={job} onChoose={(bots) => onChoose({ key: job.key, bots })} />
          </View>
        ))}
      </Card>
    </View>
  );
}

function JobRow({
  job,
  onChoose,
}: {
  job: ListedJob;
  onChoose: (bots: readonly string[]) => void;
}) {
  const { t, i18n } = useTranslation();
  const botName = useBotNames();
  const { key, state, done } = job;
  const name = t(`readyJobs.jobs.${key}.name`);
  const first = done[0];
  const lacks =
    state?.state === "connect" || state?.state === "askOwner"
      ? t(
          state.account === "mail"
            ? state.signIn
              ? "readyJobs.state.signInMail"
              : "readyJobs.state.needsMail"
            : state.signIn
              ? "readyJobs.state.signInCalendar"
              : "readyJobs.state.needsCalendar",
        )
      : null;
  const line = first
    ? t("readyJobs.state.done", {
        bots: joinList([...new Set(done.map(({ botId }) => botName(botId)))], i18n.language),
      })
    : state?.state === "ready"
      ? t("readyJobs.state.ready")
      : state?.state === "askOwner"
        ? `${lacks}. ${t("readyJobs.state.askOwner")}`
        : (lacks ?? t("readyJobs.state.unread"));
  const act = first
    ? {
        testID: `show-job-${key}`,
        label: t("readyJobs.show"),
        press: () => go(`/bots/${first.botId}/routines/${first.routineId}`),
      }
    : state?.state === "ready"
      ? {
          testID: "choose-job",
          label: t("readyJobs.choose"),
          press: () => onChoose(state.bots),
        }
      : state?.state === "connect"
        ? {
            testID: `connect-job-${key}`,
            label: t("readyJobs.connect"),
            press: () => go(`/bots/${state.botId}/connections?app=${APP[state.account]}`),
          }
        : null;
  return (
    <View testID={`job-${key}`} className="flex-row flex-wrap items-center gap-x-3 gap-y-2.5 p-4">
      <View className="min-w-52 flex-1 gap-0.5">
        <Text strong accessibilityRole="header">
          {name}
        </Text>
        <Text size="footnote" tone="ink-2">
          {t(`readyJobs.jobs.${key}.example`)}
        </Text>
        <Text size="footnote" strong>
          {line}
        </Text>
      </View>
      {act ? (
        <Button
          testID={act.testID}
          accessibilityLabel={`${act.label}: ${name}`}
          onPress={act.press}
        >
          {act.label}
        </Button>
      ) : null}
    </View>
  );
}
