import type { ChannelMessage } from "@novogent/api/schemas/channel-chats";
import { platformName, timeHeader } from "@novogent/core";
import { useChannelChat } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { FillPage } from "@novogent/ui-native/components/fill-page";
import { Icon } from "@novogent/ui-native/components/icon";
import { EmptyState, ListSkeleton, LoadError } from "@novogent/ui-native/components/states";
import { RawText, Text } from "@novogent/ui-native/components/text";
import { FlashList, type FlashListRef } from "@shopify/flash-list";
import { ArrowUpRight, Paperclip } from "lucide-react-native";
import { useRef } from "react";
import { View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { botBubble } from "@/components/chat/bubbles";
import { LatestButton } from "@/components/chat/latest-button";
import { Markdown } from "@/components/chat/markdown";
import { WithoutMentions } from "@/components/chat/mention";
import { useFollowEnd } from "@/components/chat/use-follow-end";
import { platformIcon } from "@/components/messaging/glyph";
import { openLink } from "@/lib/browser";
import { back } from "@/lib/go";
import { useSession } from "@/lib/session";

type ChannelRow = ReturnType<typeof useChannelChat>["rows"][number];

/**
 * One conversation a Bot has in a messaging app, drawn as a chat and only to read: the other side
 * at the end, the Bot at the start, and where the conversation runs in place of a message box.
 */
export function ChannelChatScreen({ botId, chatId }: { botId: string; chatId: string }) {
  const { t, i18n } = useTranslation();
  const { workspace } = useSession();
  const { query, name, words, chat, rows, over } = useChannelChat(botId, chatId);
  const list = useRef<FlashListRef<ChannelRow>>(null);
  const box = useRef<View>(null);
  const { atEnd, toEnd, scroll, frame } = useFollowEnd(list, box);
  const shown = over ? null : chat;
  const title = shown ? words.name(shown) : t("messaging.chats.title");
  const now = Date.now();
  const days = { today: t("chat.today"), yesterday: t("chat.yesterday") };
  const link = shown?.link;

  return (
    <FillPage title={title} onBack={() => back(`/bots/${botId}/conversations`)}>
      {shown ? (
        <View className="flex-row items-center gap-2 px-4">
          <Icon icon={platformIcon(shown.platform)} size={16} tone="ink-2" />
          <Text size="footnote" tone="ink-2" className="flex-1">
            {t("messaging.chats.with", { platform: platformName(shown.platform), name })}
          </Text>
        </View>
      ) : null}
      {!shown || query.isPending ? (
        <View className="px-4">
          {over ? (
            <View testID={over === "gone" ? "conversation-gone" : "conversation-refused"}>
              {over === "gone" ? (
                <EmptyState
                  title={t("messaging.chats.gone")}
                  body={t("messaging.chats.goneBody")}
                />
              ) : (
                <EmptyState title={t("messaging.chats.refused")} />
              )}
            </View>
          ) : query.isPending ? (
            <ListSkeleton rows={4} />
          ) : (
            <LoadError
              art={<BotFace botId={botId} size={48} state="offline" />}
              message={t("messaging.chats.readFailed", { name })}
              onRetry={() => void query.refetch()}
            />
          )}
        </View>
      ) : (
        <>
          <View {...frame} className="flex-1">
            <FlashList
              ref={list}
              testID="conversation"
              accessibilityLabel={t("messaging.chats.messages")}
              data={rows}
              keyExtractor={(row) => row.id}
              getItemType={(row) => row.kind}
              maintainVisibleContentPosition={{ startRenderingFromBottom: true }}
              contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 12 }}
              {...scroll}
              ListHeaderComponent={
                query.hasNextPage ? (
                  <View className="items-center pb-4">
                    <Button
                      testID="earlier-messages"
                      onPress={() => void query.fetchNextPage()}
                      busy={query.isFetchingNextPage}
                    >
                      {t(query.isFetchingNextPage ? "chat.loadingEarlier" : "chat.earlier")}
                    </Button>
                  </View>
                ) : null
              }
              renderItem={({ item: row }) => {
                if (row.kind === "message")
                  return (
                    <Message
                      message={row.message}
                      opens={row.opens}
                      writer={row.message.from === "bot" ? name : (row.message.name ?? title)}
                      group={shown.group}
                    />
                  );
                const { day, time } = timeHeader(row.at, now, i18n.language, days);
                return (
                  <Text size="caption" tone="ink-2" className="py-3 text-center">
                    <RawText className="font-strong">{day}</RawText> {time}
                  </Text>
                );
              }}
            />
          </View>
          <View className="px-4 pb-2">
            {atEnd ? null : <LatestButton onClick={() => toEnd(true)} />}
            <View
              testID="conversation-where"
              className="gap-3 rounded-3xl bg-elevated px-4 py-3 shadow-card"
            >
              <View>
                <Text size="subhead">{words.where(shown)}</Text>
                {shown.mine ? (
                  <Text size="footnote" tone="ink-2">
                    {t("messaging.chats.mine")}
                  </Text>
                ) : null}
              </View>
              {link ? (
                <View className="flex-row">
                  <Button
                    testID="open-channel"
                    icon={ArrowUpRight}
                    onPress={() => void openLink(link, workspace.origin)}
                  >
                    {t("messaging.chats.open", { platform: platformName(shown.platform) })}
                  </Button>
                </View>
              ) : null}
            </View>
          </View>
        </>
      )}
    </FillPage>
  );
}

function Message({
  message: { from, text, files },
  opens,
  writer,
  group,
}: {
  message: ChannelMessage;
  opens: boolean;
  writer: string;
  group: boolean;
}) {
  const theirs = from === "them";
  const named = opens && group;
  return (
    <View
      testID={`message-${from}`}
      className={`gap-1 pt-2 ${theirs ? "items-end ps-12" : "items-start"} ${opens ? "mt-3" : ""}`}
    >
      {named ? (
        <Text size="caption" tone="ink-2" className="px-1">
          {writer}
        </Text>
      ) : null}
      {!text ? null : theirs ? (
        // Drawn as it was typed: a stranger's words become no link, card or mention here.
        <View className="rounded-3xl rounded-ee-sm bg-accent px-3.5 py-2.5">
          <Text
            tone="accent-ink"
            selectable
            accessibilityLabel={named ? undefined : `${writer}: ${text}`}
          >
            {text}
          </Text>
        </View>
      ) : (
        <View className={botBubble}>
          <WithoutMentions>
            <Markdown text={text} />
          </WithoutMentions>
        </View>
      )}
      {files.map((file, index) => (
        <View
          key={index}
          className="max-w-full flex-row items-center gap-1.5 rounded-xl bg-fill-1 px-3 py-2"
        >
          <Icon icon={Paperclip} size={16} tone="ink-2" />
          <Text size="footnote" numberOfLines={1} className="shrink">
            {file}
          </Text>
        </View>
      ))}
    </View>
  );
}
