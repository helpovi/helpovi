import type { BotTalk } from "@helpovi/api/schemas/between-bots";
import { useBetweenBots, useWhen } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { Icon } from "@helpovi/ui-native/components/icon";
import { Pressable } from "@helpovi/ui-native/components/pressable";
import { EmptyState, ListSkeleton, LoadError, Notice } from "@helpovi/ui-native/components/states";
import { Text } from "@helpovi/ui-native/components/text";
import { ChevronDown, ChevronUp, Info } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { Markdown } from "@/components/chat/markdown";
import { useBotNames } from "@/components/company/rule-change";
import { go } from "@/lib/go";

import { StillFace } from "./face";

type Words = ReturnType<ReturnType<typeof useBetweenBots>["words"]>;

/** One question: who asked whom and what, with its answer folded until the reader opens it. */
function Talk({
  talk,
  words,
  open: startsOpen = false,
  link = false,
}: {
  talk: BotTalk;
  words: Words;
  open?: boolean;
  /** Names the card it was asked for, which its own page need not. */
  link?: boolean;
}) {
  const when = useWhen();
  const [open, setOpen] = useState(startsOpen);
  const { card } = talk;
  return (
    <View testID={`talk-${talk.state}`} className="rounded-3xl bg-elevated shadow-card">
      <Pressable
        accessibilityState={{ expanded: open }}
        accessibilityLabel={[words.title, when.stamp(talk.at), open ? null : talk.message]
          .filter(Boolean)
          .join(", ")}
        onPress={() => setOpen((was) => !was)}
        className="min-h-14 flex-row items-start gap-3 px-3.5 py-3"
      >
        <StillFace botId={talk.botId} size={32} />
        <View className="flex-1 gap-0.5">
          <View className="flex-row flex-wrap items-baseline gap-x-3">
            <Text size="subhead" strong className="min-w-3/5 shrink grow">
              {words.title}
            </Text>
            <Text size="caption" tone="ink-3" className="tabular-nums">
              {when.stamp(talk.at)}
            </Text>
          </View>
          {open ? null : (
            <Text size="footnote" tone="ink-2" numberOfLines={2}>
              {talk.message}
            </Text>
          )}
        </View>
        <Icon icon={open ? ChevronUp : ChevronDown} size={16} tone="ink-3" />
      </Pressable>
      {open ? (
        <View className="gap-3 px-3.5 pb-3.5">
          <View testID="asked" className="rounded-xl bg-fill-1 px-3.5 py-3">
            <Markdown text={talk.message} />
          </View>
          {words.answer ? (
            <Text size="footnote" tone="ink-2">
              {words.answer}
            </Text>
          ) : null}
          {talk.reply ? (
            <View testID="answer" className="rounded-xl bg-fill-1 px-3.5 py-3">
              <Markdown text={talk.reply} />
            </View>
          ) : null}
          {link && card && words.card ? (
            <Pressable
              accessibilityRole="link"
              onPress={() => go(`/board/${encodeURIComponent(card.id)}`)}
              className="min-h-11 justify-center"
            >
              <Text size="footnote" tone="ink-2" className="underline">
                {words.card}
              </Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

/** What Bots asked each other while they worked on a card; nothing when they asked nothing. */
export function useCardTalks(cardId: string, live: boolean) {
  const { query, talks, unread, words } = useBetweenBots(useBotNames(), { cardId, live });
  if (!talks.length && !unread && !query.isError) return null;
  return { talks, unread, words, failed: query.isError && talks.length === 0 };
}

export function CardTalks({ talks }: { talks: NonNullable<ReturnType<typeof useCardTalks>> }) {
  const { t } = useTranslation();
  if (talks.failed)
    return (
      <Text size="footnote" tone="ink-2">
        {t("activity.between.loadFailed")}
      </Text>
    );
  return (
    <View className="gap-2">
      {talks.talks.map((talk) => (
        <Talk key={talk.id} talk={talk} words={talks.words(talk)} open />
      ))}
      {talks.unread ? (
        <Text size="footnote" tone="ink-2">
          {talks.unread}
        </Text>
      ) : null}
    </View>
  );
}

/** What the Bots of the company asked each other lately, one line for each question. */
export function BetweenBots() {
  const { t } = useTranslation();
  const { query, talks, days, unread, words } = useBetweenBots(useBotNames());
  if (query.isPending) return <ListSkeleton rows={4} />;
  if (query.isError && talks.length === 0)
    return (
      <LoadError message={t("activity.between.loadFailed")} onRetry={() => void query.refetch()} />
    );
  return (
    <View testID="between-bots" className="gap-3">
      <Text size="footnote" tone="ink-2" className="px-1">
        {t("activity.between.intro", { count: days })}
      </Text>
      {unread ? <Notice icon={Info}>{unread}</Notice> : null}
      {talks.length === 0 && !query.hasNextPage ? (
        <EmptyState title={t("activity.between.empty")} />
      ) : (
        talks.map((talk) => <Talk key={talk.id} talk={talk} words={words(talk)} link />)
      )}
      {query.hasNextPage ? (
        <View className="items-center">
          <Button
            testID="earlier-talks"
            busy={query.isFetchingNextPage}
            onPress={() => void query.fetchNextPage()}
          >
            {t("activity.between.earlier")}
          </Button>
        </View>
      ) : null}
    </View>
  );
}
