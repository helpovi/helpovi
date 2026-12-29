import type { ReadMessage } from "@helpovi/api/schemas/owner-reads";
import { useOwnerReadChat, useOwnerReadGroup } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { cn } from "@helpovi/ui/lib/utils";
import { Lock } from "lucide-react";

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
import { client } from "@/utils/orpc";

import { ReadKindIcon } from "./kind-icon";

type View = ReturnType<typeof useOwnerReadChat> | ReturnType<typeof useOwnerReadGroup>;

/** What somebody writes with a Bot, for an owner to read only. */
export function OwnerReadChatScreen({ botId, session }: { botId: string; session: string }) {
  return <Reading view={useOwnerReadChat(botId, session)} botId={botId} />;
}

/** What is said in a group, for an owner to read only. */
export function OwnerReadGroupScreen({ groupId }: { groupId: string }) {
  return <Reading view={useOwnerReadGroup(groupId)} groupId={groupId} />;
}

function Reading({ view, botId, groupId }: { view: View; botId?: string; groupId?: string }) {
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
          back={{ to: "/conversations" }}
          mark={chat ? <ReadKindIcon kind={chat.kind} className="size-4.5" /> : null}
          title={chat && !over ? words.who(chat) : t("people.chats.title")}
          subtitle={chat ? words.line(chat) : null}
          label={t("people.chats.messages")}
          query={query}
          over={
            over && {
              id: gone ? "conversation-gone" : "conversation-refused",
              title: gone ? t("people.chats.gone") : undefined,
              body: t(gone ? "people.chats.goneBody" : "people.chats.refused"),
            }
          }
          failed={t("people.chats.readFailed")}
          {...(botId ? { botId } : {})}
          ready={chat !== null}
          rows={rows}
          message={(message, opens) => (
            <Message
              key={message.id}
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
              <>
                <Lock aria-hidden className="size-4 shrink-0 text-ink-2" strokeWidth={2} />
                <div className="min-w-48 flex-1 text-subhead text-pretty">
                  <p>{t("people.chats.onlyRead")}</p>
                  <p className="text-footnote text-ink-2">{words.foot(chat)}</p>
                </div>
              </>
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
  const person = from === "person";
  const sent = (kind: "image" | "audio" | "file") =>
    attachments.filter((each) => each.kind === kind);
  return (
    <div
      data-from={from}
      className={cn("flex flex-col gap-1", person ? "items-end" : "items-start", opens && "mt-3")}
    >
      <span className={opens ? "px-1 text-caption text-ink-2" : "sr-only"}>{writer}</span>
      {botId && sent("image").length > 0 ? (
        <div className="flex flex-wrap justify-end gap-2">
          {sent("image").map(({ path }) => (
            <StepImage key={path} botId={botId} path={path} botName={botName} size="sm" />
          ))}
        </div>
      ) : null}
      {botId
        ? sent("audio").map(({ path }) => <VoiceNote key={path} botId={botId} path={path} mine />)
        : null}
      {botId && sent("file").length > 0 ? (
        <ul className="flex flex-wrap justify-end gap-2">
          {sent("file").map(({ name, path, folderPath }) => (
            <li key={path} className="max-w-52">
              <AttachedFile botId={botId} name={name} path={path} folderPath={folderPath} />
            </li>
          ))}
        </ul>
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
        <PersonBubble text={text} />
      ) : (
        <div className={cn(botBubble, "text-body break-words select-text")}>
          <Markdown text={text} />
        </div>
      )}
      {botId && files.length > 0 ? (
        <ReplyFiles files={files} botId={botId} botName={botName} />
      ) : null}
    </div>
  );
}
