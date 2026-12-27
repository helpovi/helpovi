import type { WaitingCard } from "@novogent/core";
import {
  type OnAskAnswered,
  useRespond,
  useWaitingEntries,
  type WaitingEntry,
} from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { hueForBot } from "@novogent/tokens";
import { Icon } from "@novogent/ui-native/components/icon";
import { Pressable } from "@novogent/ui-native/components/pressable";
import { Text } from "@novogent/ui-native/components/text";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react-native";
import { I18nManager, View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { AnsweredAsk, AskCard } from "@/components/chat/ask-card";
import { useAsker } from "@/components/for-you/ask-card";
import { useShell } from "@/components/shell/shell-context";
import { go, type Path } from "@/lib/go";

import { NeedTag, useRosterWords } from "./row";

export { useWaitingEntries };

/** The chat a card opens: the topic a question stayed open in, else the Bot Chat. */
const chatOf = ({ bot, kept }: WaitingCard): Path =>
  `/bots/${bot.id}${kept?.topic ? `?topic=${encodeURIComponent(kept.topic)}` : ""}`;

/**
 * One Bot that waits on the person in its chat. Roomy (For you, the Hub), it is the chat's own ask
 * card, answered where it shows, and once answered it closes to a line with Undo (`entry.done`).
 * Compact, it is a row with the face, the name and what it needs, opening the chat.
 */
export function WaitingBotLink({
  entry,
  density,
  onAnswered,
}: {
  entry: WaitingEntry;
  density: "roomy" | "compact";
  onAnswered?: OnAskAnswered;
}) {
  const words = useRosterWords();
  const { card } = entry;
  if (density === "roomy") return <WaitingAsk entry={entry} onAnswered={onAnswered} />;
  const need = words.need(card.need);
  return (
    <Pressable
      testID={`waiting-${card.bot.id}`}
      accessibilityLabel={`${card.bot.name}, ${need}`}
      onPress={() => go(chatOf(card))}
      className="min-h-12 flex-row items-center gap-2.5 rounded-2xl bg-elevated p-2.5 shadow-card"
    >
      <BotFace botId={card.bot.id} hue={hueForBot(card.bot)} size={28} state="waiting" />
      <View className="flex-1">
        <Text size="footnote" strong numberOfLines={1}>
          {card.bot.name}
        </Text>
        <Text size="caption" tone="ink-2" numberOfLines={2}>
          {need}
        </Text>
      </View>
      <Icon icon={I18nManager.isRTL ? ChevronLeft : ChevronRight} size={16} tone="ink-3" />
    </Pressable>
  );
}

function WaitingAsk({ entry, onAnswered }: { entry: WaitingEntry; onAnswered?: OnAskAnswered }) {
  const { card } = entry;
  const { asker, respond, answered } = useWaitingAsk(entry, onAnswered);
  if (answered) return answered;
  return (
    <AskCard
      ask={card.ask}
      botId={card.bot.id}
      hue={asker.hue}
      botName={card.bot.name}
      meta={asker.meta}
      topic={card.kept?.topic ?? null}
      reopened={card.kept !== undefined}
      onRespond={respond}
    />
  );
}

/**
 * A waiting ask's parts for its card: who asked and when, how to answer it, and `answered`, the
 * card that takes its place once answered here (with Undo while the answer allows).
 */
export function useWaitingAsk(entry: WaitingEntry, onAnswered?: OnAskAnswered) {
  const { card, done } = entry;
  const { group, kept } = card;
  const { t } = useTranslation();
  const { roster } = useShell();
  // The Bot last changed in the roster when it asked.
  const askedAt = roster.rows.find((row) => row.id === card.bot.id)?.at ?? null;
  const bot = useAsker(card.bot.id, kept?.at ?? group?.at ?? askedAt);
  const first = kept ? t("asks.question.stillOpen") : group?.name;
  const asker = first ? { ...bot, meta: [first, bot.meta].filter(Boolean).join(" · ") } : bot;
  const respond = useRespond(card, onAnswered);
  const answered = done ? (
    <AnsweredAsk
      ask={card.ask}
      receipt={done.receipt}
      answer={done.answer}
      botId={card.bot.id}
      hue={asker.hue}
      botName={card.bot.name}
      meta={asker.meta}
    />
  ) : null;
  return { asker, respond, answered };
}

/**
 * One Bot that waits on the person as a tile of an iPad's home: its face, its name and the lime tag
 * of what it waits for, two lines of the request, and Reply; it opens the chat, or the group it
 * asks in, which it then names.
 */
export function WaitingTile({ card }: { card: WaitingCard }) {
  const { t } = useTranslation();
  const words = useRosterWords();
  const { group } = card;
  const need = group ? `${group.name} · ${words.need(card.need)}` : words.need(card.need);
  const action = t(group ? "roster.now.openGroup" : "roster.pane.reply");
  return (
    <Pressable
      fill
      testID={`waiting-tile-${card.bot.id}`}
      accessibilityLabel={`${card.bot.name}, ${need}, ${action}`}
      onPress={() => go(group ? `/groups/${group.id}` : chatOf(card))}
      className="gap-2.5 rounded-2xl bg-elevated p-3.5"
    >
      <View className="flex-row items-center gap-2">
        <BotFace botId={card.bot.id} hue={hueForBot(card.bot)} size={28} state="waiting" />
        <Text size="subhead" strong numberOfLines={1} className="flex-1">
          {card.bot.name}
        </Text>
        <NeedTag need={card.need} />
      </View>
      <Text size="footnote" numberOfLines={2} className="flex-1">
        {need}
      </Text>
      <View className="flex-row items-center gap-1">
        <Text size="footnote" tone="ink-2" className="shrink">
          {action}
        </Text>
        <Icon icon={I18nManager.isRTL ? ArrowLeft : ArrowRight} size={14} tone="ink-2" />
      </View>
    </Pressable>
  );
}
