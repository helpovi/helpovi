import { useApi, useServerWorkspaces } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Landing } from "@helpovi/ui-native/components/arrival";
import { Button, IconButton } from "@helpovi/ui-native/components/button";
import { ListGroup, Row, Tile } from "@helpovi/ui-native/components/list";
import { ListSkeleton, LoadError, Notice } from "@helpovi/ui-native/components/states";
import { openBrowserAsync } from "expo-web-browser";
import { PanelsTopLeft, Plus, RefreshCw, TriangleAlert } from "lucide-react-native";
import { View } from "react-native";

import { go } from "@/lib/go";
import { workspaceBehind } from "@/lib/address";
import { findServer } from "@/lib/server";
import { openWorkspace } from "@/lib/workspaces";

import { isLoopback } from "./server-parts";

/**
 * Opens another workspace of the server on this phone, with a sign-in of its own. One that nobody
 * owns yet opens in the browser, where its owner's account is made. False for one that answers only
 * on the server's own computer.
 */
async function show(address: string): Promise<boolean> {
  const { origin, pathname, search, hash } = new URL(address);
  if (isLoopback(origin)) return false;
  if (pathname !== "/" || search || hash) {
    await openBrowserAsync(address);
    return true;
  }
  const found = await findServer([origin]);
  if (!found.ok) throw new Error("the workspace did not answer");
  openWorkspace(found.origin, undefined, await workspaceBehind(found.origin));
  return true;
}

export function Workspaces() {
  const { t } = useTranslation();
  const { tell } = useApi();
  const { list, refresh, open, opening, failed } = useServerWorkspaces(async (url) => {
    if (!(await show(url))) tell({ text: t("phone.server.workspaceThere") });
  });
  if (list.data === null) return null;
  if (list.isPending) return <ListSkeleton rows={2} />;
  if (!list.data)
    return <LoadError message={t("settings.workspaces.loadFailed")} onRetry={refresh} />;
  return (
    <View testID="workspaces" className="gap-3">
      <Landing mark="workspaces" card>
        <ListGroup
          title={t("settings.workspaces.title")}
          aside={
            <IconButton
              icon={RefreshCw}
              label={t("settings.workspaces.refresh")}
              disabled={list.isFetching}
              onPress={refresh}
            />
          }
        >
          {!list.isError && list.data.length === 0 ? (
            <Row title={t("settings.workspaces.empty")} />
          ) : null}
          {list.data.map((workspace) => (
            <Row
              key={workspace.id}
              leading={<Tile icon={PanelsTopLeft} />}
              title={workspace.name}
              subtitle={
                !workspace.available
                  ? t("settings.workspaces.unavailable")
                  : failed === workspace.id
                    ? t("settings.workspaces.openFailed")
                    : undefined
              }
              subtitleTone={workspace.available ? "danger" : "ink-2"}
              trailing={
                <Button
                  testID={`workspace-open-${workspace.id}`}
                  size="sm"
                  accessibilityLabel={t("settings.workspaces.openNamed", { name: workspace.name })}
                  busy={opening === workspace.id}
                  disabled={!workspace.available || opening !== null}
                  onPress={() => open(workspace.id)}
                >
                  {t("settings.workspaces.open")}
                </Button>
              }
            />
          ))}
        </ListGroup>
      </Landing>
      <Button
        testID="create-workspace"
        size="lg"
        icon={Plus}
        onPress={() => go("/welcome/workspace")}
      >
        {t("settings.workspaces.create")}
      </Button>
      {list.isError ? (
        <Notice tone="danger" icon={TriangleAlert}>
          {t("settings.workspaces.loadFailed")}
        </Notice>
      ) : null}
    </View>
  );
}
