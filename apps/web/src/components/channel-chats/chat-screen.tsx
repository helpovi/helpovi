import type { ChannelMessage } from "@helpovi/api/schemas/channel-chats";
import { platformName } from "@helpovi/core";
import { useChannelChat } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { buttonVariants } from "@helpovi/ui/components/button";
import { cn } from "@helpovi/ui/lib/utils";
import { ArrowUpRight, Paperclip } from "lucide-react";

import { botBubble } from "@/components/chat/bubbles";
import { Markdown } from "@/components/chat/markdown";
import { WithoutMentions } from "@/components/chat/mention";
import { platformIcon } from "@/components/messaging/glyph";

import { ReadingScreen } from "./reading-screen";

/**
 * One conversation a Bot has in a messaging app, drawn as a chat and only to read: the other side
 * at the end, the Bot at the start, and where the conversation runs in place of a message box.
 */
export function ChannelChatScreen({ botId, chatId }: { botId: string; chatId: string }) {
  const { t } = useTranslation();
  const { query, name, words, chat, rows, over } = useChannelChat(botId, chatId);
  const shown = over ? null : chat;
  const title = shown ? words.name(shown) : t("messaging.chats.title");
  const Icon = platformIcon(shown?.platform ?? "");
  const gone = over === "gone";
  return (
    <ReadingScreen
      back={{ to: "/bots/$botId/conversations", params: { botId } }}
      mark={<Icon className="size-4.5" strokeWidth={2} />}
      title={title}
      subtitle={
        shown && t("messaging.chats.with", { platform: platformName(shown.platform), name })
      }
      label={t("messaging.chats.messages")}
      query={query}
      over={
        over && {
          id: gone ? "conversation-gone" : "conversation-refused",
          title: gone ? t("messaging.chats.gone") : undefined,
          body: t(gone ? "messaging.chats.goneBody" : "messaging.chats.refused"),
        }
      }
      failed={t("messaging.chats.readFailed", { name })}
      botId={botId}
      ready={shown !== null}
      rows={rows}
      message={(message, opens) => (
        <Message
          key={message.id}
          message={message}
          opens={opens}
          writer={message.from === "bot" ? name : (message.name ?? title)}
          group={shown?.group ?? false}
        />
      )}
      foot={
        shown ? (
          <>
            <div className="min-w-48 flex-1 text-subhead text-pretty">
              <p>{words.where(shown)}</p>
              {shown.mine ? (
                <p className="text-footnote text-ink-2">{t("messaging.chats.mine")}</p>
              ) : null}
            </div>
            {shown.link ? (
              <a
                href={shown.link}
                target="_blank"
                rel="noreferrer"
                className={cn(buttonVariants(), "shrink-0")}
              >
                {t("messaging.chats.open", { platform: platformName(shown.platform) })}
                <ArrowUpRight aria-hidden className="size-4" strokeWidth={2} />
              </a>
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
  return (
    <div
      data-from={from}
      className={cn("flex flex-col gap-1", theirs ? "items-end" : "items-start", opens && "mt-3")}
    >
      <span className={opens && group ? "px-1 text-caption text-ink-2" : "sr-only"}>{writer}</span>
      {!text ? null : theirs ? (
        // Drawn as it was typed: a stranger's words become no link, card or mention here.
        <div className="bubble max-w-[min(80vw,36rem)] min-w-0 rounded-3xl rounded-ee-sm px-3.5 py-2.5 text-body break-words whitespace-pre-wrap select-text [unicode-bidi:plaintext]">
          {text}
        </div>
      ) : (
        <div className={cn(botBubble, "text-body break-words select-text")}>
          <WithoutMentions>
            <Markdown text={text} />
          </WithoutMentions>
        </div>
      )}
      {files.map((file, index) => (
        <span
          key={index}
          className="flex max-w-full items-center gap-1.5 rounded-xl bg-fill-1 px-3 py-2 text-footnote"
        >
          <Paperclip aria-hidden className="size-4 shrink-0 text-ink-2" strokeWidth={2} />
          <span className="truncate">{file}</span>
        </span>
      ))}
    </div>
  );
}
