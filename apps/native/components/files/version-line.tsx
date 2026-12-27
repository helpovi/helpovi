import type { OpenVersion } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Icon } from "@novogent/ui-native/components/icon";
import { Text } from "@novogent/ui-native/components/text";
import { Check } from "lucide-react-native";
import type { ReactNode } from "react";
import { View } from "react-native";

/** One line over an open file about its versions, with what the person can do about it. */
export function VersionNote({
  kind,
  children,
  actions,
}: {
  kind: string;
  children: string;
  actions?: ReactNode;
}) {
  return (
    <View testID={`file-version-${kind}`} className="gap-2 rounded-xl bg-fill-1 px-4 py-2.5">
      <Text size="footnote" tone="ink-2" accessibilityLiveRegion="polite">
        {children}
      </Text>
      {actions ? <View className="flex-row flex-wrap gap-2">{actions}</View> : null}
    </View>
  );
}

/**
 * What an open file says of its versions: that a newer one just took its place, waits to be shown,
 * or that the file is gone. `older` says that a comment stands on an earlier version.
 */
export function VersionLine({ version, older = false }: { version: OpenVersion; older?: boolean }) {
  const { t } = useTranslation();
  const { notice, held } = version;
  if (notice === "updated")
    return (
      <View testID="file-version-updated" className="flex-row items-center gap-1.5 px-1">
        <Icon icon={Check} size={14} tone="ink-2" />
        <Text size="footnote" tone="ink-2" accessibilityLiveRegion="polite" className="flex-1">
          {t("files.fresh.updated")}
        </Text>
      </View>
    );
  if (notice === "newer")
    return (
      <VersionNote
        kind="newer"
        actions={
          <>
            <Button testID="show-newer" size="sm" onPress={version.showNewest}>
              {t(held ? "files.fresh.showNewer" : "files.fresh.show")}
            </Button>
            {held ? (
              <Button testID="keep-mine" size="sm" variant="quiet" onPress={version.keep}>
                {t("files.fresh.keep")}
              </Button>
            ) : null}
          </>
        }
      >
        {t(held ? "files.marks.newer" : "files.fresh.newer")}
      </VersionNote>
    );
  if (notice) return <VersionNote kind={notice}>{t(`files.fresh.${notice}`)}</VersionNote>;
  return older ? <VersionNote kind="older">{t("files.marks.older")}</VersionNote> : null;
}
