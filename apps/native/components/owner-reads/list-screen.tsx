import type { ReadEntry } from "@helpovi/core";
import { type ReadsFilter, useOwnerReads } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { ListGroup } from "@helpovi/ui-native/components/list";
import { Page } from "@helpovi/ui-native/components/page";
import { SearchField } from "@helpovi/ui-native/components/search-field";
import { Select } from "@helpovi/ui-native/components/select";
import { EmptyState, ListSkeleton, LoadError } from "@helpovi/ui-native/components/states";
import { useState } from "react";
import { View } from "react-native";

import { ConversationRow } from "@/components/channel-chats/conversation-row";
import { back, type Path } from "@/lib/go";

import { READ_KIND_ICONS } from "./kind-icon";

/** Everyone's conversations with the Bots and in groups, narrowed by person, Bot and words. */
export function OwnerReadsScreen({ from }: { from: ReadsFilter }) {
  const { t } = useTranslation();
  const [filter, setFilter] = useState(from);
  const view = useOwnerReads(filter);
  const { words, entries, pending, refused, failed, any } = view;
  return (
    <Page
      title={t("people.chats.title")}
      intro={t("people.chats.intro")}
      onBack={() => back("/people")}
    >
      {refused ? (
        <EmptyState title={t("people.chats.refused")} />
      ) : (
        <>
          <SearchField
            testID="search-conversations"
            label={t("people.chats.search")}
            value={view.typed}
            onChange={view.setTyped}
          />
          <Select
            testID="filter-person"
            label={t("people.chats.person")}
            options={view.people}
            value={filter.person ?? ""}
            onChange={(person) => setFilter({ ...filter, person: person || null })}
          />
          <Select
            testID="filter-bot"
            label={t("people.chats.bot")}
            options={view.bots}
            value={filter.bot ?? ""}
            onChange={(bot) => setFilter({ ...filter, bot: bot || null })}
          />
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
          ) : failed ? null : (
            <View accessibilityLiveRegion="polite">
              <EmptyState title={t(any ? "people.chats.noMatch" : "people.chats.empty")} />
            </View>
          )}
          {view.more ? (
            <View className="items-center">
              <Button testID="more-conversations" onPress={view.more}>
                {t("people.chats.more")}
              </Button>
            </View>
          ) : null}
        </>
      )}
    </Page>
  );
}

function EntryRow({ entry, title, line }: { entry: ReadEntry; title: string; line: string }) {
  const { place, kind, at, key } = entry;
  const path: Path =
    "groupId" in place
      ? `/conversations/groups/${encodeURIComponent(place.groupId)}`
      : `/conversations/${place.botId}/${encodeURIComponent(place.session)}`;
  return (
    <ConversationRow id={key} path={path} icon={READ_KIND_ICONS[kind]} title={title} at={at}>
      {line}
    </ConversationRow>
  );
}
