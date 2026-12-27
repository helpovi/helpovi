import type { ChannelPeer } from "@novogent/api/schemas/channel-chats";
import { platformName } from "@novogent/core";
import { useChannelChats, useWhen } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Icon } from "@novogent/ui-native/components/icon";
import { ListGroup, Tile } from "@novogent/ui-native/components/list";
import { SearchField } from "@novogent/ui-native/components/search-field";
import { EmptyState, ListSkeleton, LoadError } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { Lock } from "lucide-react-native";
import type { ReactNode } from "react";
import { Pressable, View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { BotSubpage } from "@/components/connections/bot-subpage";
import { MarkedWords } from "@/components/marked-words";
import { platformIcon } from "@/components/messaging/glyph";
import { go } from "@/lib/go";

type Chats = ReturnType<typeof useChannelChats>;

/** What people write to a Bot in messaging apps, the latest first, with a search of its own. */
export function ChannelChatsScreen({ botId }: { botId: string }) {
  const { t } = useTranslation();
  const view = useChannelChats(botId);
  const { query, name, chats, closed, any, words } = view;
  return (
    <BotSubpage
      botId={botId}
      title={t("messaging.chats.title")}
      intro={t("messaging.chats.intro", { name })}
    >
      {query.isPending ? (
        <ListSkeleton rows={4} />
      ) : query.isError && !any ? (
        <LoadError
          art={<BotFace botId={botId} size={48} state="offline" />}
          message={t("messaging.chats.failed", { name })}
          onRetry={() => void query.refetch()}
        />
      ) : !any ? (
        <EmptyState title={t("messaging.chats.empty", { name })} />
      ) : (
        <>
          {chats.length > 0 || query.hasNextPage ? (
            <SearchField
              testID="search-conversations"
              label={t("messaging.chats.search")}
              value={view.typed}
              onChange={view.setTyped}
            />
          ) : null}
          {view.searching ? (
            <Found botId={botId} view={view} />
          ) : (
            <>
              {chats.length > 0 ? (
                <ListGroup>
                  {chats.map((chat) => (
                    <ChatRow
                      key={chat.id}
                      botId={botId}
                      chat={chat}
                      title={words.name(chat)}
                      at={chat.at}
                      line={chat.last ? words.line(chat.last) : null}
                    />
                  ))}
                </ListGroup>
              ) : null}
              {query.hasNextPage ? (
                <View className="items-center">
                  <Button
                    testID="older-conversations"
                    onPress={() => void query.fetchNextPage()}
                    busy={query.isFetchingNextPage}
                  >
                    {t("messaging.chats.older")}
                  </Button>
                </View>
              ) : null}
              {closed.length > 0 ? (
                <View testID="conversations-closed" className="flex-row gap-3 px-1">
                  <Icon icon={Lock} size={16} tone="ink-2" />
                  <View className="flex-1">
                    {closed.map((each) => (
                      <Text key={each[0]} size="footnote" tone="ink-2">
                        {words.closed(each)}
                      </Text>
                    ))}
                    <Text size="footnote" tone="ink-2">
                      {t("messaging.chats.closedWhy")}
                    </Text>
                  </View>
                </View>
              ) : null}
            </>
          )}
        </>
      )}
    </BotSubpage>
  );
}

function ChatRow({
  botId,
  chat,
  title,
  at,
  line,
}: {
  botId: string;
  chat: Pick<ChannelPeer, "id" | "platform">;
  title: string;
  at: number | null;
  /** Its last words, or the found passage; stands inside a `Text`. */
  line: ReactNode;
}) {
  const when = useWhen();
  return (
    <Pressable
      testID={`conversation-${chat.id}`}
      accessibilityRole="button"
      onPress={() => go(`/bots/${botId}/conversations/${encodeURIComponent(chat.id)}`)}
      className="min-h-14 flex-row items-center gap-3 px-4 py-2 active:bg-fill-2"
    >
      <Tile icon={platformIcon(chat.platform)} />
      <View className="flex-1">
        <View className="flex-row items-baseline gap-2">
          <Text size="subhead" strong numberOfLines={1} className="flex-1">
            {title}
          </Text>
          {at === null ? null : (
            <Text size="caption" tone="ink-2">
              {when.day(at)}
            </Text>
          )}
        </View>
        <Text size="footnote" tone="ink-2" numberOfLines={2}>
          {platformName(chat.platform)}
          {line ? <> · {line}</> : null}
        </Text>
      </View>
    </Pressable>
  );
}

/** The conversations that hold the words, each with its newest passage. */
function Found({ botId, view: { found, words, name } }: { botId: string; view: Chats }) {
  const { t } = useTranslation();
  if (found.isPending) return <ListSkeleton rows={3} />;
  if (found.isError)
    return (
      <LoadError
        message={t("messaging.chats.searchFailed", { name })}
        onRetry={() => void found.refetch()}
      />
    );
  const { found: hits } = found.data;
  if (hits.length === 0)
    return (
      <View accessibilityLiveRegion="polite">
        <EmptyState title={t("messaging.chats.noMatch")} />
      </View>
    );
  return (
    <ListGroup>
      {hits.map(({ chat, parts, at }) => (
        <ChatRow
          key={chat.id}
          botId={botId}
          chat={chat}
          title={words.name(chat)}
          at={at}
          line={<MarkedWords parts={parts} />}
        />
      ))}
    </ListGroup>
  );
}
