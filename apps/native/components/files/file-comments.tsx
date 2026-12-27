import type { Bot } from "@novogent/api/schemas/bots";
import {
  botAbove,
  type DraftQuote,
  homeRosterRow,
  markedFileKey,
  MAX_QUOTES,
} from "@novogent/core";
import { useApi } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Pressable } from "@novogent/ui-native/components/pressable";
import { Select } from "@novogent/ui-native/components/select";
import { Icon } from "@novogent/ui-native/components/icon";
import { Text } from "@novogent/ui-native/components/text";
import { ChevronDown } from "lucide-react-native";
import { type ReactNode, useEffect, useEffectEvent, useMemo, useState } from "react";

import { useBotOptions } from "@/components/bot-options";
import { useCommentsTo } from "@/components/marks/comments-to";
import { MarkingContext } from "@/components/marks/marking";
import { useShell } from "@/components/shell/shell-context";
import { useSession } from "@/lib/session";
import { useDraft } from "@/lib/use-draft";

const CHOSEN_KEY = "files.commentBot";

/**
 * Comments on a working-folder file read outside a chat. They join the unsent message to one Bot:
 * the one whose folder holds the file, else the one last chosen, else the person's usual one. The
 * reader is shown alone to a person who may write to no Bot.
 */
export function FileComments({ path, children }: { path: string; children: ReactNode }) {
  const { roster } = useShell();
  const { storage } = useSession();
  const rows = useMemo(() => roster.rows.filter((row) => row.can.message), [roster.rows]);
  const bots = useMemo(() => rows.flatMap((row) => (row.bot ? [row.bot] : [])), [rows]);
  const [chosen, setChosen] = useState<string | null>(null);
  const known = (id: string | null | undefined) => bots.find((bot) => bot.id === id);
  const bot =
    known(chosen) ??
    known(botAbove(path)) ??
    known(storage.getItem(CHOSEN_KEY)) ??
    known(homeRosterRow(rows, null)?.id) ??
    bots[0];
  if (!bot) return children;
  return (
    <CommentsTo
      bot={bot}
      bots={bots}
      path={path}
      onBot={(next) => {
        storage.setItem(CHOSEN_KEY, next);
        setChosen(next);
      }}
    >
      {children}
    </CommentsTo>
  );
}

function CommentsTo({
  bot,
  bots,
  path,
  onBot,
  children,
}: {
  bot: Bot;
  bots: readonly Bot[];
  path: string;
  onBot: (id: string) => void;
  children: ReactNode;
}) {
  const { t } = useTranslation();
  const { tell } = useApi();
  const options = useBotOptions(bots);
  const here = markedFileKey({ kind: "folder", path });
  const comments = useCommentsTo(bot, { kind: "folder", path });
  const [next, setNext] = useState<string | null>(null);
  const marking = {
    ...comments.marking,
    target:
      options.length > 1 ? (
        <Select
          testID="comment-bot"
          label={t("files.marks.to")}
          options={options}
          value={bot.id}
          onChange={(id) => {
            if (id !== bot.id) setNext(id);
          }}
          trigger={(open) => (
            <Pressable
              testID="comment-bot"
              accessibilityLabel={`${t("files.marks.to")}: ${bot.name}`}
              onPress={open}
              className="min-h-control-md flex-row items-center gap-1.5 rounded-full bg-elevated px-3 shadow-card"
            >
              {options.find(({ value }) => value === bot.id)?.art}
              <Text size="subhead" strong numberOfLines={1} className="max-w-32 shrink">
                {bot.name}
              </Text>
              <Icon icon={ChevronDown} size={16} tone="ink-3" />
            </Pressable>
          )}
        />
      ) : null,
  };
  return (
    <MarkingContext value={marking}>
      {children}
      {comments.waiting}
      {comments.surface}
      {next ? (
        <MoveComments
          from={bot.id}
          to={next}
          of={here}
          onDone={(moved) => {
            setNext(null);
            if (moved) onBot(next);
            else tell({ tone: "error", text: t("files.marks.tooMany", { count: MAX_QUOTES }) });
          }}
        />
      ) : null}
    </MarkingContext>
  );
}

/** Moves the comments on one file from the unsent message to one Bot to the end of another's. */
function MoveComments({
  from,
  to,
  of,
  onDone,
}: {
  from: string;
  to: string;
  of: string;
  /** False, with nothing moved, when the other message has no room for them. */
  onDone: (moved: boolean) => void;
}) {
  const { client } = useSession();
  const here = useDraft(from);
  const there = useDraft(to);
  const move = useEffectEvent(() => {
    const ofFile = ({ mark }: DraftQuote) => mark !== undefined && markedFileKey(mark.file) === of;
    const moved = here.quotes.filter(ofFile);
    const fits = there.quotes.length + moved.length <= MAX_QUOTES;
    if (fits && moved.length) {
      there.setQuotes((quotes) => [...quotes, ...moved]);
      here.setQuotes((quotes) => quotes.filter((quote) => !ofFile(quote)));
    }
    onDone(fits);
  });
  useEffect(() => {
    let open = true;
    // The message may have grown on another device: it is read, as `useDraft` does, before it changes.
    void client.drafts
      .get({ chat: to })
      .catch(() => null)
      .then(() => {
        if (open) move();
      });
    return () => {
      open = false;
    };
  }, [client, to]);
  return null;
}
