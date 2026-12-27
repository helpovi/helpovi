import type { OrgMember } from "@novogent/api/schemas/organization";
import { CHART_SUBJECTS, useCrew, useOrganization } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Page } from "@novogent/ui-native/components/page";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { ListSkeleton, LoadError, Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { Info } from "lucide-react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { View } from "react-native";

import { AccessList, AccessSheet, useAccessState } from "@/components/company/bot-access";
import { RecentChanges } from "@/components/company/changes";
import { ChartCanvas } from "@/components/company/chart-canvas";
import {
  HandOverSheet,
  MemberDetail,
  MemberSheet,
  type MemberTask,
  MoveSheet,
  PhoneChart,
  StateCounts,
  WideChart,
} from "@/components/company/organization";
import { TeamModelSheet } from "@/components/company/team-work";
import { useShell } from "@/components/shell/shell-context";
import { useRoomy } from "@/lib/device";
import { back } from "@/lib/go";
import { useSession } from "@/lib/session";

interface Task {
  kind: MemberTask;
  key: string;
}

/**
 * The organization (ADR-024): every person and Bot in one chart, each under the one it reports to,
 * with what each Bot is doing now. A phone reads it as a list that opens level by level; an iPad
 * draws it on a canvas that moves and zooms, with the picked member in a panel over it. Everyone
 * reads it; the superadmin changes it. `?bot=` opens who uses that Bot, for an owner.
 */
export default function OrganizationRoute() {
  const { t } = useTranslation();
  const { roster, wide } = useShell();
  const floating = useRoomy();
  const { person } = useSession();
  const { bot: asked } = useLocalSearchParams<{ bot?: string }>();
  const crew = useCrew();
  const { chart, view, budget } = useOrganization({
    rows: roster.rows,
    now: roster.now,
    personId: person.id,
  });
  const access = useAccessState(chart.data?.canEdit === true);
  const [picked, setPicked] = useState<string | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  // Opened once the member's own sheet has left, since iOS shows no sheet over another.
  const [next, setNext] = useState<Task | null>(null);
  const [task, setTask] = useState<Task | null>(null);
  const [taskOpen, setTaskOpen] = useState(false);
  // Each opening is a form of its own, while the last one may still be on its way out.
  const [round, setRound] = useState(0);

  const members = view?.chart.members ?? [];
  const named = (key: string | undefined) => members.find((member) => member.key === key);
  const current = named(picked ?? undefined);
  const subject = named(task?.key);
  const counts = view ? crew(members) : null;

  const start = (opened: Task) => {
    setTask(opened);
    setRound((last) => last + 1);
    setTaskOpen(true);
  };
  const pick = (member: OrgMember) => {
    setPicked(member.key);
    if (!floating) setDetailOpen(true);
  };
  const ask = (member: OrgMember, kind: MemberTask) => {
    const opened = { kind, key: member.key };
    if (floating) {
      start(opened);
      return;
    }
    setNext(opened);
    setDetailOpen(false);
  };
  const grant = (member: OrgMember) => start({ kind: "access", key: member.key });

  const askedFor = view?.chart.canEdit
    ? members.find((member) => member.kind === "bot" && member.ref === asked)
    : undefined;

  const detail =
    view && current ? (
      <MemberDetail
        view={view}
        member={current}
        budget={budget}
        inSheet={!floating}
        onTask={(kind) => ask(current, kind)}
        onTalk={() => setDetailOpen(false)}
      />
    ) : null;

  const taskSheet = () => {
    if (view && askedFor)
      return (
        <AccessSheet
          key={`asked-${askedFor.key}`}
          open
          onOpenChange={() => router.setParams({ bot: undefined })}
          view={view}
          member={askedFor}
        />
      );
    if (!view || !task || !subject) return null;
    const shared = {
      key: round,
      open: taskOpen,
      onOpenChange: setTaskOpen,
      member: subject,
    };
    const { key, ...props } = shared;
    if (task.kind === "access") return <AccessSheet key={key} {...props} view={view} />;
    if (task.kind === "model") return <TeamModelSheet key={key} {...props} />;
    if (task.kind === "move") return <MoveSheet key={key} {...props} chart={view.chart} />;
    if (task.kind === "change") return <MemberSheet key={key} {...props} chart={view.chart} />;
    return <HandOverSheet key={key} {...props} chart={view.chart} />;
  };

  return (
    <Page
      title={t("company.organization.title")}
      intro={
        counts
          ? t(wide ? "company.organization.intro" : "company.organization.introShort", {
              crew: counts,
            })
          : undefined
      }
      onBack={() => back("/company")}
      full={wide}
    >
      {chart.isPending ? (
        <ListSkeleton rows={4} />
      ) : chart.isError || !view ? (
        <LoadError
          message={t("company.organization.loadError")}
          onRetry={() => void chart.refetch()}
        />
      ) : (
        <>
          {view.chart.botsRead ? null : (
            <Notice icon={Info}>{t("company.organization.botsUnread")}</Notice>
          )}
          <StateCounts view={view} />
          {wide ? (
            <ChartCanvas
              label={t("company.organization.canvas.label")}
              panel={
                floating && current
                  ? {
                      label: t("company.organization.detail.label", { name: current.name }),
                      content: detail,
                      onClose: () => setPicked(null),
                    }
                  : null
              }
            >
              <WideChart
                view={view}
                picked={floating ? picked : undefined}
                onPick={pick}
                access={access.data}
              />
            </ChartCanvas>
          ) : (
            <PhoneChart view={view} onOpen={pick} />
          )}
          <Text size="footnote" tone="ink-2" className="px-1">
            {t("company.organization.footerShort")}
          </Text>
          {view.chart.canEdit ? (
            <View className="gap-6 pt-3">
              <AccessList view={view} onOpen={grant} />
              <RecentChanges
                id="organization-changes"
                title={t("company.organization.recentChanges")}
                subjects={CHART_SUBJECTS}
              />
            </View>
          ) : null}
        </>
      )}
      {floating ? null : (
        <Sheet
          open={detailOpen}
          onClose={() => setDetailOpen(false)}
          onGone={() => {
            if (next) start(next);
            setNext(null);
          }}
          title={current?.name ?? t("company.organization.title")}
        >
          <View className="px-5">{detail}</View>
        </Sheet>
      )}
      {taskSheet()}
    </Page>
  );
}
