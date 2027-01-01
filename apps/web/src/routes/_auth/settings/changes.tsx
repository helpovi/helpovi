import { CHANGE_KINDS, parseChangeKind, type ChangeKind } from "@helpovi/core";
import { useAccessStatus, useChangeLog } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui/components/button";
import { FilterPills } from "@helpovi/ui/components/filter-pills";
import { createFileRoute } from "@tanstack/react-router";
import { ScrollText, Undo2 } from "lucide-react";

import { useChangeLines, useUndoChange } from "@/components/company/changes";
import { useRosterWords } from "@/components/roster/words";
import { ListGroup, Row, Tile } from "@/components/settings/list";
import { SettingsPage } from "@/components/settings/settings-page";
import { EmptyState, ListSkeleton, LoadError } from "@/components/states";

export const Route = createFileRoute("/_auth/settings/changes")({
  validateSearch: (search: Record<string, unknown>): { kind?: ChangeKind } => ({
    kind: parseChangeKind(search.kind),
  }),
  component: ChangesScreen,
});

/**
 * The audit log (ADR-004): every company-layer change with who made it, newest first, or those of
 * one kind, which the address keeps. The latest change can be undone, and the undo shows as a change of its own. Only the superadmin reads it.
 */
function ChangesScreen() {
  const { t } = useTranslation();
  const words = useRosterWords();
  const { kind } = Route.useSearch();
  const navigate = Route.useNavigate();
  const access = useAccessStatus();
  const { log, entries } = useChangeLog(access.owner, kind);
  const lines = useChangeLines();
  const undo = useUndoChange();

  return (
    <SettingsPage title={t("company.changes.title")} intro={t("company.changes.intro")}>
      {access.owner ? (
        <FilterPills
          label={t("company.changes.kinds")}
          value={kind ?? "all"}
          options={(["all", ...CHANGE_KINDS] as const).map((value) => ({
            value,
            label: t(`company.changes.kind.${value}`),
          }))}
          onChange={(next) =>
            void navigate({ search: { kind: next === "all" ? undefined : next }, replace: true })
          }
        />
      ) : null}
      {access.data?.superadmin === false ? (
        <EmptyState id="changes-owner">{t("common.ownerOnly")}</EmptyState>
      ) : log.isPending ? (
        <ListSkeleton label={t("common.loading")} rows={4} />
      ) : log.isError ? (
        <LoadError
          message={t("company.changes.loadError")}
          retry={t("common.retry")}
          onRetry={() => void log.refetch()}
        />
      ) : entries.length === 0 ? (
        <EmptyState id="changes-empty">
          {t(kind ? "company.changes.noneOfKind" : "company.changes.empty")}
        </EmptyState>
      ) : (
        <ListGroup>
          {entries.map((entry) => {
            const title = lines.title(entry);
            const fields = lines.detail(entry);
            return (
              <Row
                key={entry.id}
                id={`change-${entry.id}`}
                icon={<Tile>{entry.undoes ? <Undo2 /> : <ScrollText />}</Tile>}
                title={title}
                wrap
                subtitle={[fields, words.time(entry.at, Date.now())].filter(Boolean).join(" · ")}
                trailing={
                  entry.undone ? (
                    <span className="shrink-0 text-footnote text-ink-3">
                      {t("company.changes.undone")}
                    </span>
                  ) : entry.undoable ? (
                    <Button
                      size="sm"
                      onClick={() => undo.mutate(entry.id)}
                      disabled={undo.isPending}
                      data-action="undo"
                    >
                      {t("company.changes.undo")}
                      <span className="sr-only"> {title}</span>
                    </Button>
                  ) : null
                }
              />
            );
          })}
        </ListGroup>
      )}
      {log.hasNextPage ? (
        <div className="flex justify-center">
          <Button onClick={() => void log.fetchNextPage()} busy={log.isFetchingNextPage}>
            {t("company.changes.older")}
          </Button>
        </div>
      ) : null}
    </SettingsPage>
  );
}
