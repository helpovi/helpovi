import type { useHostedApps } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { ListGroup, Row } from "@novogent/ui-native/components/list";
import { ListSkeleton, Notice } from "@novogent/ui-native/components/states";
import { TriangleAlert } from "lucide-react-native";

import { go } from "@/lib/go";

import { ConnectionMark } from "./connection-mark";

/** The apps Hermes connects through its maker, above the Bot's own connections. */
export function EverydayApps({
  botId,
  apps,
}: {
  botId: string;
  apps: ReturnType<typeof useHostedApps>;
}) {
  const { t } = useTranslation();
  if (apps.loading) return <ListSkeleton rows={4} />;
  if (apps.failed)
    return (
      <Notice
        tone="warning"
        icon={TriangleAlert}
        action={
          <Button size="sm" onPress={apps.retry}>
            {t("common.retry")}
          </Button>
        }
      >
        {t("connections.apps.loadFailed")}
      </Notice>
    );
  if (apps.apps.length === 0) return null;
  return (
    <ListGroup title={t("connections.apps.title")} footer={t("connections.apps.asked")}>
      {apps.apps.map((app) => {
        const accounts = apps.accountsOf(app.slug);
        const needsSignIn = accounts.some((account) => account.state === "ended");
        const connected = accounts.some((account) => account.state === "active");
        return (
          <Row
            key={app.slug}
            testID={`app-${app.slug}`}
            leading={<ConnectionMark name={app.name} />}
            title={app.name}
            subtitle={
              needsSignIn
                ? t("connections.apps.endedAccount")
                : connected
                  ? t("connections.apps.connected")
                  : app.description
            }
            subtitleTone={needsSignIn ? "warning" : "ink-2"}
            opens
            onPress={() => go(`/bots/${botId}/connections?app=${encodeURIComponent(app.slug)}`)}
          />
        );
      })}
      {apps.more === null ? null : (
        <Row
          testID="everyday-apps-all"
          title={t("connections.apps.showAll", { total: apps.more })}
          onPress={apps.showAll}
        />
      )}
    </ListGroup>
  );
}
