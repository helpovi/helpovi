import type { ReadEntry } from "@helpovi/core";
import { type ReadsFilter, useOwnerReads, useWhen } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui/components/button";
import { SearchField } from "@helpovi/ui/components/search-field";
import { Select } from "@helpovi/ui/components/select";

import { Page } from "@/components/page";
import { LinkRow, ListGroup, Tile } from "@/components/settings/list";
import { EmptyState, ListSkeleton, LoadError } from "@/components/states";

import { ReadKindIcon } from "./kind-icon";

/** Everyone's conversations with the Bots and in groups, narrowed by person, Bot and words. */
export function OwnerReadsScreen({
  filter,
  onFilter,
}: {
  filter: ReadsFilter;
  onFilter: (filter: ReadsFilter) => void;
}) {
  const { t } = useTranslation();
  const view = useOwnerReads(filter);
  const { words, entries, pending, refused, failed, any } = view;
  return (
    <Page
      title={t("people.chats.title")}
      intro={t("people.chats.intro")}
      back={{ to: "/people" }}
      together
    >
      {refused ? (
        <EmptyState id="conversations-refused">{t("people.chats.refused")}</EmptyState>
      ) : (
        <>
          <div className="space-y-2">
            <SearchField
              label={t("people.chats.search")}
              value={view.typed}
              onChange={view.setTyped}
            />
            <div className="grid grid-cols-2 gap-2">
              <Select
                name="person"
                aria-label={t("people.chats.person")}
                options={view.people}
                value={filter.person ?? ""}
                onValueChange={(person) => onFilter({ ...filter, person: person || null })}
              />
              <Select
                name="bot"
                aria-label={t("people.chats.bot")}
                options={view.bots}
                value={filter.bot ?? ""}
                onValueChange={(bot) => onFilter({ ...filter, bot: bot || null })}
              />
            </div>
          </div>
          {failed ? (
            <LoadError
              message={
                view.missing
                  ? t("people.chats.failed", { names: view.missing })
                  : t("people.chats.readFailed")
              }
              onRetry={view.retry}
            />
          ) : null}
          {pending ? (
            <ListSkeleton rows={5} />
          ) : entries.length > 0 ? (
            <div id="conversations">
              <ListGroup>
                {entries.map((entry) => (
                  <EntryRow
                    key={entry.key}
                    entry={entry}
                    title={words.who(entry)}
                    line={words.line(entry)}
                  />
                ))}
              </ListGroup>
            </div>
          ) : failed ? null : (
            <div role="status">
              <EmptyState id="conversations-none">
                {t(any ? "people.chats.noMatch" : "people.chats.empty")}
              </EmptyState>
            </div>
          )}
          {view.more ? (
            <div className="flex justify-center">
              <Button onClick={view.more}>{t("people.chats.more")}</Button>
            </div>
          ) : null}
        </>
      )}
    </Page>
  );
}

function EntryRow({ entry, title, line }: { entry: ReadEntry; title: string; line: string }) {
  const when = useWhen();
  const { place, kind, at } = entry;
  const to =
    "groupId" in place
      ? { to: "/conversations/groups/$groupId" as const, params: place }
      : { to: "/conversations/$botId/$session" as const, params: place };
  return (
    <LinkRow
      {...to}
      icon={
        <Tile>
          <ReadKindIcon kind={kind} />
        </Tile>
      }
      title={title}
      subtitle={line}
      detail={at === null ? undefined : when.day(at)}
    />
  );
}
