import type { ReadMessage } from "@helpovi/api/schemas/owner-reads";
import { useOwnerReadChat, useOwnerReadGroup } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Text } from "@helpovi/ui-native/components/text";
import { MessagesSquare } from "lucide-react-native";
import { View } from "react-native";

import { ReadingScreen } from "@/components/channel-chats/reading-screen";
import { botBubble, PersonBubble } from "@/components/chat/bubbles";
import { Markdown } from "@/components/chat/markdown";
import { WithoutMentions } from "@/components/chat/mention";
import { AttachedFile } from "@/components/chat/message";
import { PreviewProvider } from "@/components/chat/preview-card";
import { ReplyFiles } from "@/components/chat/reply-files";
import { StepImage } from "@/components/chat/step-image";
import { MessageFiles } from "@/components/group/message-files";
import { VoiceNote } from "@/components/voice/voice-note";
import { useSession } from "@/lib/session";

import { READ_KIND_ICONS } from "./kind-icon";

type Read = ReturnType<typeof useOwnerReadChat> | ReturnType<typeof useOwnerReadGroup>;

/** What somebody writes with a Bot, for an owner to read only. */
export function OwnerReadChatScreen({ botId, session }: { botId: string; session: string }) {
  return <Reading view={useOwnerReadChat(botId, session)} botId={botId} />;
}

/** What is said in a group, for an owner to read only. */
export function OwnerReadGroupScreen({ groupId }: { groupId: string }) {
  return <Reading view={useOwnerReadGroup(groupId)} groupId={groupId} />;
}

function Reading({ view, botId, groupId }: { view: Read; botId?: string; groupId?: string }) {
  const { t } = useTranslation();
  const { query, words, chat, rows, paths, over } = view;
  const only = chat?.people.length === 1 ? chat.people[0]?.name : undefined;
  const gone = over === "gone";
  const writer = ({ from, name, botId: wrote }: ReadMessage) =>
    from === "bot"
      ? (name ?? (wrote ? words.bot(wrote) : t("people.chats.bot")))
      : from === "routine"
        ? (name ?? t("people.chats.routine"))
        : (name ?? only ?? t("people.chats.nobody"));
  return (
    <PreviewProvider
      value={
        botId
          ? { botId, botName: words.bot(botId), onSend: null, paths, reports: false, version: 0 }
          : null
      }
    >
      <WithoutMentions>
        <ReadingScreen
          back="/conversations"
          icon={chat ? READ_KIND_ICONS[chat.kind] : MessagesSquare}
          title={chat && !over ? words.who(chat) : t("people.chats.title")}
          subtitle={chat ? words.line(chat) : null}
          label={t("people.chats.messages")}
          query={query}
          over={
            over && {
              id: gone ? "conversation-gone" : "conversation-refused",
              title: t(gone ? "people.chats.gone" : "people.chats.refused"),
              body: gone ? t("people.chats.goneBody") : undefined,
            }
          }
          failed={t("people.chats.readFailed")}
          {...(botId ? { botId } : {})}
          ready={chat !== null}
          rows={rows}
          message={(message, opens) => (
            <Message
              message={message}
              opens={opens}
              writer={writer(message)}
              botId={botId}
              botName={botId ? words.bot(botId) : ""}
              groupId={groupId}
            />
          )}
          foot={
            chat ? (
              <View>
                <Text size="subhead">{t("people.chats.onlyRead")}</Text>
                <Text size="footnote" tone="ink-2">
                  {words.foot(chat)}
                </Text>
              </View>
            ) : null
          }
        />
      </WithoutMentions>
    </PreviewProvider>
  );
}

function Message({
  message: { id, from, text, attachments, files, groupFiles },
  opens,
  writer,
  botId,
  botName,
  groupId,
}: {
  message: ReadMessage;
  opens: boolean;
  writer: string;
  botId: string | undefined;
  botName: string;
  groupId: string | undefined;
}) {
  const { client } = useSession();
  const person = from === "person";
  const sent = (kind: "image" | "audio" | "file") =>
    attachments.filter((each) => each.kind === kind);
  return (
    <View
      testID={`message-${from}`}
      className={`gap-1 pt-2 ${person ? "items-end ps-12" : "items-start"} ${opens ? "mt-3" : ""}`}
    >
      {opens ? (
        <Text size="caption" tone="ink-2" className="px-1">
          {writer}
        </Text>
      ) : null}
      {botId && sent("image").length > 0 ? (
        <View className="flex-row flex-wrap justify-end gap-2">
          {sent("image").map(({ path }) => (
            <StepImage key={path} botId={botId} path={path} botName={botName} size="sm" />
          ))}
        </View>
      ) : null}
      {botId
        ? sent("audio").map(({ path }) => <VoiceNote key={path} botId={botId} path={path} mine />)
        : null}
      {botId && sent("file").length > 0 ? (
        <View className="flex-row flex-wrap justify-end gap-2">
          {sent("file").map(({ name, path, folderPath }) => (
            <View key={path} className="max-w-52">
              <AttachedFile botId={botId} name={name} path={path} folderPath={folderPath} />
            </View>
          ))}
        </View>
      ) : null}
      {groupId && groupFiles.length > 0 ? (
        <MessageFiles
          groupId={groupId}
          messageId={id}
          files={groupFiles}
          readFile={client.ownerReads.groupFile}
        />
      ) : null}
      {!text ? null : person ? (
        <PersonBubble text={text} by={writer} />
      ) : (
        <View className={botBubble}>
          <Markdown text={text} />
        </View>
      )}
      {botId && files.length > 0 ? (
        <ReplyFiles files={files} botId={botId} botName={botName} />
      ) : null}
    </View>
  );
}
