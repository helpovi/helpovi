import {
  type InstalledAccess,
  serverOwnAddress,
  useAccessNow,
  useAccessReach,
  useAccessStatus,
  useRemoteAccess,
} from "@helpovi/core/queries";
import { joinList, useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { ListGroup, Row, Tile } from "@helpovi/ui-native/components/list";
import { EmptyState, Notice } from "@helpovi/ui-native/components/states";
import { Check, Globe, Monitor, TriangleAlert } from "lucide-react-native";
import { View } from "react-native";

import { OwnerOnly } from "@/components/settings/owner-only";
import { SettingsPage } from "@/components/settings/settings-page";

/**
 * Remote access (ADR-013): the owner sees how people reach this Helpovi and whether its address
 * answers. Only the server's own computer changes it, which a phone never is.
 */
export default function RemoteAccessScreen() {
  const { t, i18n } = useTranslation();
  const access = useAccessStatus();
  const status = useRemoteAccess();
  return (
    <SettingsPage title={t("settings.remoteAccess.title")} intro={t("settings.remoteAccess.intro")}>
      <OwnerOnly access={access} status={status}>
        {(data) =>
          data.installed ? (
            <Reading status={data} />
          ) : (
            <EmptyState
              art={<Tile icon={Globe} />}
              title={t("settings.remoteAccess.notInstalled")}
              body={t("settings.remoteAccess.answersAt", {
                addresses: joinList(data.addresses, i18n.language),
              })}
            />
          )
        }
      </OwnerOnly>
    </SettingsPage>
  );
}

const REACH_ICONS = { checking: Globe, open: Check, silent: TriangleAlert } as const;

function Current({ status }: { status: InstalledAccess }) {
  const { t } = useTranslation();
  const { kind, also } = useAccessNow(status);
  const reach = useAccessReach(status);
  return (
    <ListGroup title={t("settings.remoteAccess.now")} footer={also}>
      <Row
        testID="remote-access-now"
        leading={<Tile icon={Globe} />}
        title={kind}
        subtitle={status.url}
      />
      {reach ? (
        <Row
          testID="remote-access-reach"
          leading={<Tile icon={REACH_ICONS[reach.state]} />}
          title={reach.text}
          subtitle={reach.note ?? undefined}
          trailing={
            reach.state === "silent" ? (
              <Button size="sm" onPress={reach.again}>
                {t("settings.remoteAccess.reach.again")}
              </Button>
            ) : undefined
          }
        />
      ) : null}
    </ListGroup>
  );
}

/** How people reach Helpovi, and why this device only reads it. */
function Reading({ status }: { status: InstalledAccess }) {
  const { t } = useTranslation();
  return (
    <>
      <Current status={status} />
      <View testID="remote-access-read-only">
        <Notice icon={Monitor}>
          {[
            t("settings.remoteAccess.onlyThere"),
            t("settings.remoteAccess.onlyThereHow", { address: serverOwnAddress(status) }),
          ].join("\n")}
        </Notice>
      </View>
    </>
  );
}
