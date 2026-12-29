import type { ChannelMessage } from "@helpovi/api/schemas/channel-chats";
import { platformName } from "@helpovi/core";
import { useChannelChat } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { Icon } from "@helpovi/ui-native/components/icon";
import { Text } from "@helpovi/ui-native/components/text";
import { ArrowUpRight, Paperclip } from "lucide-react-native";
import { View } from "react-native";

import { botBubble } from "@/components/chat/bubbles";
import { Markdown } from "@/components/chat/markdown";
import { WithoutMentions } from "@/components/chat/mention";
import { platformIcon } from "@/components/messaging/glyph";
import { openLink } from "@/lib/browser";
import { useSession } from "@/lib/session";

import { ReadingScreen } from "./reading-screen";

/**
 * One conversation a Bot has in a messaging app, drawn as a chat and only to read: the other side
 * at the end, the Bot at the start, and where the conversation runs in place of a message box.
 */
export function ChannelChatScreen({ botId, chatId }: { botId: string; chatId: string }) {
  const { t } = useTranslation();
  const { workspace } = useSession();
  const { query, name, words, chat, rows, over } = useChannelChat(botId, chatId);
  const shown = over ? null : chat;
  const title = shown ? words.name(shown) : t("messaging.chats.title");
  const link = shown?.link;
  const gone = over === "gone";
  return (
    <ReadingScreen
      back={`/bots/${botId}/conversations`}
      icon={platformIcon(shown?.platform ?? "")}
      title={title}
      subtitle={
        shown && t("messaging.chats.with", { platform: platformName(shown.platform), name })
      }
      label={t("messaging.chats.messages")}
      query={query}
      over={
        over && {
          id: gone ? "conversation-gone" : "conversation-refused",
          title: t(gone ? "messaging.chats.gone" : "messaging.chats.refused"),
          body: gone ? t("messaging.chats.goneBody") : undefined,
        }
      }
      failed={t("messaging.chats.readFailed", { name })}
      botId={botId}
      ready={shown !== null}
      rows={rows}
      message={(message, opens) => (
        <Message
          message={message}
          opens={opens}
          writer={message.from === "bot" ? name : (message.name ?? title)}
          group={shown?.group ?? false}
        />
      )}
      foot={
        shown ? (
          <>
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
          </>
        ) : null
      }
    />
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
