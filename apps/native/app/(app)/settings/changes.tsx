import { CHANGE_KINDS, parseChangeKind } from "@helpovi/core";
import { useAccessStatus, useChangeLog } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { FilterPills } from "@helpovi/ui-native/components/filter-pills";
import { ListGroup, Row, Tile } from "@helpovi/ui-native/components/list";
import { EmptyState, ListSkeleton, LoadError } from "@helpovi/ui-native/components/states";
import { Text } from "@helpovi/ui-native/components/text";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ScrollText, Undo2 } from "lucide-react-native";
import { View } from "react-native";

import { useChangeLines, useUndoChange } from "@/components/company/changes";
import { useRosterWords } from "@/components/roster/words";
import { AccessUnread } from "@/components/settings/owner-only";
import { SettingsPage } from "@/components/settings/settings-page";

/**
 * The audit log (ADR-004): every company-layer change with who made it, newest first, or those of
 * one kind, which the address names. The latest change can be undone, and the undo shows as a change
 * of its own. Only the superadmin reads it.
 */
export default function ChangesScreen() {
  const { t } = useTranslation();
  const words = useRosterWords();
  const router = useRouter();
  const asked = parseChangeKind(useLocalSearchParams().kind);
  const kind = asked ?? "all";
  const access = useAccessStatus();
  const { log, entries } = useChangeLog(access.owner, asked);
  const lines = useChangeLines();
  const undo = useUndoChange();

  return (
    <SettingsPage title={t("company.changes.title")} intro={t("company.changes.intro")}>
      {access.owner ? (
        <FilterPills
          label={t("company.changes.kinds")}
          value={kind}
          options={(["all", ...CHANGE_KINDS] as const).map((value) => ({
            value,
            label: t(`company.changes.kind.${value}`),
          }))}
          onChange={(next) => router.setParams({ kind: next === "all" ? undefined : next })}
        />
      ) : null}
      {access.data?.superadmin === false ? (
        <EmptyState title={t("common.ownerOnly")} />
      ) : access.unread ? (
        <AccessUnread retry={access.retry} />
      ) : log.isPending ? (
        <ListSkeleton rows={4} />
      ) : log.isError ? (
        <LoadError message={t("company.changes.loadError")} onRetry={() => void log.refetch()} />
      ) : entries.length === 0 ? (
        <EmptyState
          title={t(kind === "all" ? "company.changes.empty" : "company.changes.noneOfKind")}
        />
      ) : (
        <ListGroup>
          {entries.map((entry) => {
            const title = lines.title(entry);
            return (
              <Row
                key={entry.id}
                testID={`change-${entry.id}`}
                leading={<Tile icon={entry.undoes ? Undo2 : ScrollText} />}
                title={title}
                subtitle={[lines.detail(entry), words.time(entry.at, Date.now())]
                  .filter(Boolean)
                  .join(" · ")}
                trailing={
                  entry.undone ? (
                    <Text size="footnote" tone="ink-3">
                      {t("company.changes.undone")}
                    </Text>
                  ) : entry.undoable ? (
                    <Button
                      testID="undo-change"
                      size="sm"
                      disabled={undo.isPending}
                      accessibilityLabel={`${t("company.changes.undo")} ${title}`}
                      onPress={() => undo.mutate(entry.id)}
                    >
                      {t("company.changes.undo")}
                    </Button>
                  ) : undefined
                }
              />
            );
          })}
        </ListGroup>
      )}
      {log.hasNextPage ? (
        <View className="items-center">
          <Button busy={log.isFetchingNextPage} onPress={() => void log.fetchNextPage()}>
            {t("company.changes.older")}
          </Button>
        </View>
      ) : null}
    </SettingsPage>
  );
}
