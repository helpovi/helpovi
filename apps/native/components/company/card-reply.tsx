import type { BotCard } from "@novogent/api/schemas/cards";
import type { MarkMessage } from "@novogent/core";
import { sourceList, useCardReply } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Field } from "@novogent/ui-native/components/field";
import { Text } from "@novogent/ui-native/components/text";
import { ChevronDown, ChevronUp } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { Markdown } from "@/components/chat/markdown";
import { go } from "@/lib/go";

/** A message sent from a phone names no computer a Bot could work on. */
export const fromPhone: MarkMessage = () => Promise.resolve({});

/** Why the Bot raised the card and where it comes from, folded under the title. */
export function CardWhy({ card }: { card: Pick<BotCard, "why" | "sources"> }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  if (!card.why && card.sources.length === 0) return null;
  return (
    <View testID="card-why" className="gap-1">
      <View className="-ms-3 items-start">
        <Button
          variant="quiet"
          size="sm"
          icon={open ? ChevronUp : ChevronDown}
          accessibilityState={{ expanded: open }}
          onPress={() => setOpen((was) => !was)}
        >
          {t(card.why ? "company.cards.why" : "company.cards.sources")}
        </Button>
      </View>
      {open ? (
        <View className="gap-2 rounded-xl bg-fill-1 px-3.5 py-3">
          {card.why ? <Text size="subhead">{card.why}</Text> : null}
          {card.sources.length > 0 ? (
            <View testID="card-sources">
              {card.why ? (
                <Text size="footnote" tone="ink-2" strong>
                  {t("company.cards.sources")}
                </Text>
              ) : null}
              <Markdown text={sourceList(card.sources)} />
            </View>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

/**
 * The answers a Bot offers on its card, and the person's own words. Either opens a new topic with
 * the Bot that starts with the card, and the card closes. Shown to whoever may message the Bot.
 */
export function CardReplies({ card, author }: { card: BotCard; author: string }) {
  const { t } = useTranslation();
  const [words, setWords] = useState<string | null>(null);
  const reply = useCardReply(card, {
    mark: fromPhone,
    open: (topic) => go(`/bots/${card.botId}?topic=${encodeURIComponent(topic)}`),
    // A press on an offered answer leaves the words somebody began to write in the box.
    back: (refused) => setWords((was) => (was?.trim() ? was : refused)),
  });
  const own = words?.trim() ?? "";
  return (
    <View testID="card-replies" className="gap-2">
      {card.replies.map((each) => (
        <Button key={each} testID="reply" disabled={reply.busy} onPress={() => reply.send(each)}>
          {each}
        </Button>
      ))}
      {words === null ? (
        <View className="-ms-3 items-start">
          <Button
            testID="reply-own"
            variant="quiet"
            disabled={reply.busy}
            onPress={() => setWords("")}
          >
            {t("company.cards.reply.own")}
          </Button>
        </View>
      ) : (
        <View className="gap-2">
          <Field
            testID="card-reply"
            label={t("company.cards.reply.label", { bot: author })}
            hint={t("company.cards.reply.hint", { bot: author })}
            autoFocus
            multiline
            maxLength={4000}
            value={words}
            onChangeText={setWords}
          />
          <View className="flex-row flex-wrap justify-end gap-2">
            <Button disabled={reply.busy} onPress={() => setWords(null)}>
              {t("company.cards.reply.cancel")}
            </Button>
            <Button
              testID="send-reply"
              variant="primary"
              busy={reply.busy}
              disabled={!own}
              onPress={() => reply.send(own)}
            >
              {t("company.cards.reply.send")}
            </Button>
          </View>
        </View>
      )}
    </View>
  );
}
