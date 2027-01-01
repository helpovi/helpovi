import type { ServerStatus } from "@helpovi/api/schemas/settings";
import { type ServerHome, useAccessStatus, useDiagnosis } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { ListGroup, Row, Tile } from "@helpovi/ui-native/components/list";
import { EmptyState, ListSkeleton, LoadError, Notice } from "@helpovi/ui-native/components/states";
import { Text } from "@helpovi/ui-native/components/text";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Activity,
  Blocks,
  Database,
  HardDrive,
  Info,
  type LucideIcon,
  MemoryStick,
  MessageCircle,
} from "lucide-react-native";

import { OwnComputerNotice } from "@/components/company/work-place";
import { HomeChoice } from "@/components/roster/home-choice";
import { StatusDot } from "@/components/settings/frame";
import { HermesMachines } from "@/components/settings/hermes-machines";
import { HermesOffline } from "@/components/settings/hermes-offline";
import { HermesUpdatePanel } from "@/components/settings/hermes-update";
import { KeepAwake } from "@/components/settings/keep-awake";
import { modelSearch } from "@/components/settings/model-home";
import { HelpoviUpdatePanel } from "@/components/settings/helpovi-update";
import { AccessUnread } from "@/components/settings/owner-only";
import { ServerHealth, useServerHome } from "@/components/settings/server-health";
import { NoteRow, ToolText } from "@/components/settings/server-parts";
import { SettingsPage } from "@/components/settings/settings-page";
import { Workspaces } from "@/components/settings/workspaces";
import { go } from "@/lib/go";

/** How the server and each computer's Hermes are doing, with its updates and its repair. */
export default function ServerScreen() {
  const { t } = useTranslation();
  const { home = "primary" } = modelSearch(useLocalSearchParams());
  const router = useRouter();
  const selection = useServerHome(home);
  const { choice, primary } = selection;
  const access = useAccessStatus();
  const { owner } = access;
  return (
    <SettingsPage title={t("settings.server.title")} intro={t("settings.server.intro")}>
      {owner ? <Workspaces /> : null}
      <OwnComputerNotice />
      {access.unread ? <AccessUnread retry={access.retry} /> : null}
      {owner ? <HelpoviUpdatePanel /> : null}
      {owner ? (
        <HomeChoice
          id="server-home"
          choice={choice}
          onChange={(next) => router.setParams({ home: next === "primary" ? undefined : next })}
        />
      ) : null}
      {!primary && !owner ? (
        access.isPending ? (
          <ListSkeleton />
        ) : access.unread ? null : (
          <EmptyState title={t("common.ownerOnly")} />
        )
      ) : primary || choice.available ? (
        <Diagnostics key={home} selection={selection} owner={owner} />
      ) : null}
      {owner ? <HermesMachines /> : null}
    </SettingsPage>
  );
}

function Diagnostics({ selection, owner }: { selection: ServerHome; owner: boolean }) {
  const { t } = useTranslation();
  const {
    primary,
    bots,
    defaultBot,
    choice: { home },
  } = selection;
  const { status, capabilities, failed, offline, retry, mainName, room } = useDiagnosis(selection);
  const ask = (what: "background" | "plugin") =>
    owner && defaultBot ? (
      <Button
        testID={`server-ask-${what}`}
        size="sm"
        onPress={() =>
          go(`/bots/${defaultBot.id}?text=${encodeURIComponent(t(`readiness.server.${what}`))}`)
        }
      >
        {t("readiness.server.ask", { name: mainName })}
      </Button>
    ) : null;
  const pressure = (
    icon: LucideIcon,
    kind: "memory" | "disk",
    title: string,
    usage: ServerStatus["memory"],
  ) => {
    const { known, tone, words, note } = room(kind, usage);
    return (
      <Row
        leading={<Tile icon={icon} />}
        title={title}
        subtitle={[words, note].filter(Boolean).join("\n")}
        trailing={known ? <StatusDot tone={tone} /> : undefined}
      />
    );
  };

  if (failed || status.isError)
    return offline ? (
      <HermesOffline onRetry={retry} />
    ) : (
      <LoadError message={t("settings.hermesOffline")} onRetry={retry} />
    );
  const { data } = status;
  const plugin = capabilities.data?.plugin;
  return (
    <>
      <ListGroup title={t("settings.server.status")}>
        <Row
          testID="server-hermes"
          leading={<Tile icon={Activity} />}
          title={t("settings.server.hermes")}
          subtitle={t(
            !data
              ? "settings.server.checking"
              : data.healthy
                ? "settings.server.healthy"
                : "settings.server.degraded",
          )}
          detail={data?.hermesVersion ?? undefined}
          trailing={data ? <StatusDot tone={data.healthy ? "success" : "warning"} /> : undefined}
        />
        <Row
          testID="helpovi-plugin"
          leading={<Tile icon={Blocks} />}
          title={t("settings.server.plugin")}
          detail={
            capabilities.isPending
              ? t("settings.server.checking")
              : capabilities.isError
                ? t("settings.server.unknown")
                : (plugin?.version ?? t("settings.server.pluginOff"))
          }
          trailing={
            capabilities.isSuccess ? <StatusDot tone={plugin ? "success" : "warning"} /> : undefined
          }
        />
        {data ? (
          <Row
            leading={<Tile icon={MessageCircle} />}
            title={t("settings.server.background")}
            detail={t(
              data.background.running ? "settings.server.running" : "settings.server.stopped",
            )}
            trailing={<StatusDot tone={data.background.running ? "success" : "danger"} />}
          />
        ) : null}
        {data?.apps ? (
          <Row
            title={t("settings.server.apps")}
            detail={t("settings.server.appsCount", data.apps)}
          />
        ) : null}
        {data ? (
          <Row
            leading={<Tile icon={Database} />}
            title={t("settings.server.storage")}
            detail={t(
              data.storage === "ok"
                ? "settings.server.storageOk"
                : data.storage === "degraded"
                  ? "settings.server.storageDegraded"
                  : "settings.server.unknown",
            )}
          />
        ) : null}
      </ListGroup>
      {data && !data.background.running ? (
        <Notice icon={Info} action={ask("background")}>
          {t("settings.server.backgroundStopped", { name: mainName })}
        </Notice>
      ) : null}
      {data && capabilities.isSuccess && !plugin ? (
        <Notice icon={Info} action={ask("plugin")}>
          {t("settings.server.pluginStopped", { name: mainName })}
        </Notice>
      ) : null}
      {data ? (
        <>
          <ListGroup>
            {pressure(MemoryStick, "memory", t("settings.server.memory"), data.memory)}
            {pressure(HardDrive, "disk", t("settings.server.disk"), data.disk)}
          </ListGroup>
          <ListGroup>
            <NoteRow title={t("settings.server.data")}>
              <Text size="footnote" tone="ink-2">
                {t("settings.server.dataLine")}
              </Text>
              {data.dataFolder ? <ToolText>{data.dataFolder}</ToolText> : null}
            </NoteRow>
          </ListGroup>
          {owner ? (
            <>
              <KeepAwake home={home} />
              <ServerHealth home={home} bots={bots} />
              {primary ? <HermesUpdatePanel /> : null}
            </>
          ) : null}
        </>
      ) : (
        <ListSkeleton rows={3} />
      )}
    </>
  );
}
