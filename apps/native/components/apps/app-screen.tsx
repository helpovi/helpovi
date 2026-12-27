import { usePointing } from "@novogent/core";
import { useCompanyApps } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { IconButton } from "@novogent/ui-native/components/button";
import { FillPage } from "@novogent/ui-native/components/fill-page";
import { EmptyState, ListSkeleton, LoadError } from "@novogent/ui-native/components/states";
import { Info } from "lucide-react-native";
import { View } from "react-native";

import { PointButton } from "@/components/marks/pointing";
import { useShell } from "@/components/shell/shell-context";
import { back, go } from "@/lib/go";

import { AppComments } from "./app-comments";
import { AppFrame } from "./app-frame";
import { AppPages } from "./app-pages";
import { AppVersions, EarlierVersion, useShownVersion } from "./versions";

/**
 * A company app open (ADR-028): its page fills the screen under its title, with its versions and the
 * way to what it is at the title's end. One screen holds every page of the app. The pages the app
 * lists are pills over its frame, unless the menu beside it lists them. `page` is null until the
 * address is read.
 */
export function AppScreen({ name, page }: { name: string; page: string | null }) {
  const { t } = useTranslation();
  const { wide, roster } = useShell();
  const list = useCompanyApps();
  const app = list.data?.find((entry) => entry.name === name);
  const { earlier, show } = useShownVersion(app);
  const pointing = usePointing();
  // Whether comments surround the app hangs on the roster, and an app drawn before it would load twice.
  const waits = list.isPending || (roster.status === "loading" && roster.rows.length === 0);
  return (
    <AppComments app={app?.access.opens ? app : undefined} page={page ?? ""}>
      {(waiting) => (
        <FillPage
          title={app?.title ?? t("apps.title")}
          onBack={() => back("/company/apps")}
          actions={
            app ? (
              <>
                {app.access.opens ? (
                  <>
                    <PointButton pointing={pointing} look="bar" />
                    <AppVersions app={app} earlier={earlier} onShow={show} size="lg" />
                  </>
                ) : null}
                <IconButton
                  testID="app-about"
                  icon={Info}
                  variant="raised"
                  label={t("apps.about", { app: app.title })}
                  onPress={() => go(`/company/apps?app=${encodeURIComponent(app.name)}`)}
                />
              </>
            ) : undefined
          }
        >
          {!waits && app?.access.opens ? (
            <>
              {wide ? null : (
                <AppPages
                  app={app}
                  page={page ?? ""}
                  onPage={(next) => go(next ? `/apps/${name}/${next}` : `/apps/${name}`)}
                />
              )}
              {earlier ? (
                <EarlierVersion app={app} version={earlier} onNewest={() => show(null)} />
              ) : null}
              {page === null ? null : (
                <AppFrame app={app} page={page} earlier={earlier} pointing={pointing} />
              )}
              {waiting ? <View className="px-4 pt-3">{waiting}</View> : null}
            </>
          ) : (
            <View className="px-4">
              {waits ? (
                <ListSkeleton rows={3} />
              ) : app ? (
                <EmptyState title={t("apps.closed.title")} body={t("apps.closed.body")} />
              ) : list.isError ? (
                <LoadError message={t("apps.loadError")} onRetry={() => void list.refetch()} />
              ) : (
                <EmptyState title={t("apps.missing.title")} body={t("apps.missing.body")} />
              )}
            </View>
          )}
        </FillPage>
      )}
    </AppComments>
  );
}
