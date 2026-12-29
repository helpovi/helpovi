import type { ChannelPeer } from "@helpovi/api/schemas/channel-chats";
import { platformName } from "@helpovi/core";
import { useChannelChats } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { Icon } from "@helpovi/ui-native/components/icon";
import { ListGroup } from "@helpovi/ui-native/components/list";
import { SearchField } from "@helpovi/ui-native/components/search-field";
import { EmptyState, ListSkeleton, LoadError } from "@helpovi/ui-native/components/states";
import { Text } from "@helpovi/ui-native/components/text";
import { Lock } from "lucide-react-native";
import type { ReactNode } from "react";
import { View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { BotSubpage } from "@/components/connections/bot-subpage";
import { MarkedWords } from "@/components/marked-words";
import { platformIcon } from "@/components/messaging/glyph";

import { ConversationRow } from "./conversation-row";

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
  return (
    <ConversationRow
      id={chat.id}
      path={`/bots/${botId}/conversations/${encodeURIComponent(chat.id)}`}
      icon={platformIcon(chat.platform)}
      title={title}
      at={at}
    >
      {platformName(chat.platform)}
      {line ? <> · {line}</> : null}
    </ConversationRow>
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
