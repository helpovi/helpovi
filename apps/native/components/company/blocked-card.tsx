import type { Bot } from "@novogent/api/schemas/bots";
import type { BlockedCard } from "@novogent/api/schemas/hub";
import { answeredCard, cardQuestions, type CardQuestions, withFiles } from "@novogent/core";
import {
  type AnswerPlace,
  cardAnswerKey,
  laterCount,
  useAnswerCard,
  useAnswerDraft,
  useAnswerFiles,
  useBlockedLine,
  type Written,
} from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Icon } from "@novogent/ui-native/components/icon";
import { Pressable } from "@novogent/ui-native/components/pressable";
import { Text } from "@novogent/ui-native/components/text";
import { ChevronDown, ChevronUp, RotateCw, Send } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { AnswerWords } from "@/components/chat/answer-words";
import { QuestionsForm } from "@/components/chat/ask-card";
import { Folded } from "@/components/settings/server-parts";
import { go } from "@/lib/go";

export { useAnswerCard, useBlockedLine };

type Waiting = Pick<BlockedCard, "id" | "title" | "botId" | "since">;

/** Where the answer to a blocked card is kept until it is sent. */
export const cardPlace = (card: Waiting): AnswerPlace => ({
  key: cardAnswerKey(card.id, card.since),
  title: card.title,
  botId: card.botId,
  topic: null,
});

/** The one field of an answer without choices. */
export const OWN_WORDS = "text";

/** What a person wrote to a blocked card, with the files they gave, as its Bot reads it. */
export const wordsAnswer = ({ words, files }: Written): string =>
  withFiles(
    (words[OWN_WORDS] ?? "").trim(),
    (files[OWN_WORDS] ?? []).map(({ path }) => path),
  );

const taken = (sending: Promise<unknown>): Promise<boolean> =>
  sending.then(
    () => true,
    () => false,
  );

/**
 * The questions a blocked card asks, in the form a chat's question has; one Send answers them all,
 * as one comment on the card.
 */
export function CardQuestionsForm({
  card,
  asks,
  bot,
}: {
  card: Waiting;
  asks: CardQuestions;
  bot: Pick<Bot, "name"> | undefined;
}) {
  const { t } = useTranslation();
  const answer = useAnswerCard(card.id, bot, card.since);
  if (answer.isSuccess) return null;
  return (
    <View testID="card-questions" className="gap-3">
      {asks.intro ? (
        <Text size="subhead" selectable>
          {asks.intro}
        </Text>
      ) : null}
      {asks.questions.length === 1 ? (
        <Text size="subhead" strong>
          {asks.questions[0]?.text}
        </Text>
      ) : null}
      <QuestionsForm
        questions={asks.questions}
        botName={bot?.name ?? t("company.hub.card.nobody")}
        busy={answer.isPending ? "send" : null}
        place={cardPlace(card)}
        onSend={(values) =>
          taken(
            answer.mutateAsync(
              answeredCard(
                asks.questions,
                Object.fromEntries(
                  asks.questions.map(({ id }, index) => [id, values[index] ?? ""]),
                ),
              ),
            ),
          )
        }
      />
    </View>
  );
}

/** How many tasks cannot start before this one is answered; it opens to their titles. */
export function LaterWork({ card }: { card: BlockedCard }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const count = laterCount(card);
  if (count === 0) return null;
  const label = t("company.hub.card.later", { count });
  return (
    <View testID="later-work" className="rounded-lg bg-fill-1 px-3">
      <Pressable
        accessibilityState={{ expanded: open }}
        accessibilityLabel={label}
        onPress={() => setOpen((was) => !was)}
        className="min-h-11 flex-row items-center gap-2"
      >
        <Text size="footnote" strong className="flex-1">
          {label}
        </Text>
        <Icon icon={open ? ChevronUp : ChevronDown} size={14} tone="ink-3" />
      </Pressable>
      {open ? (
        <View className="pb-1.5">
          {card.later?.map(({ id, title }) => (
            <Pressable
              key={id}
              onPress={() => go(`/board/${encodeURIComponent(id)}`)}
              className="min-h-11 justify-center"
            >
              <Text size="footnote">{title}</Text>
            </Pressable>
          ))}
          {card.laterHidden ? (
            <Text size="footnote" tone="ink-2" className="py-3">
              {t("company.hub.card.laterHidden", { count: card.laterHidden })}
            </Text>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

/** What a blocked card needs in its Bot's words, and what answers it: a form, or a field. */
export function CardAnswer({
  card,
  bot,
}: {
  card: BlockedCard;
  bot: Pick<Bot, "name"> | undefined;
}) {
  const asks = card.kind === "failed" ? null : cardQuestions(card.reason);
  // A card that blocks again asks something new, so nothing typed for the last question stays in it.
  const key = cardAnswerKey(card.id, card.since);
  return asks ? (
    <CardQuestionsForm key={key} card={card} asks={asks} bot={bot} />
  ) : (
    <CardWords key={key} card={card} bot={bot} />
  );
}

/** Why the card stopped: what its service refused, what Hermes says of a failure, or its Bot's words. */
function CardReason({ card }: { card: BlockedCard }) {
  const { t } = useTranslation();
  if (!card.reason) return null;
  if (card.refused)
    return (
      <Text size="subhead" selectable>
        {t("chat.run.refusedReason", { reason: card.reason })}
      </Text>
    );
  if (card.kind === "failed")
    return <Folded label={t("settings.hermesUpdate.hermesSays")} text={card.reason} />;
  return (
    <View className="rounded-lg bg-fill-2 px-3 py-2">
      <Text size="subhead" selectable>
        {card.reason}
      </Text>
    </View>
  );
}

function CardWords({ card, bot }: { card: BlockedCard; bot: Pick<Bot, "name"> | undefined }) {
  const { t } = useTranslation();
  const answer = useAnswerCard(card.id, bot, card.since);
  const draft = useAnswerDraft(cardPlace(card), wordsAnswer);
  const given = useAnswerFiles(draft.written, draft.change);
  const value = wordsAnswer(draft.written);
  const failed = card.kind === "failed";
  return (
    <View className="gap-3">
      <CardReason card={card} />
      <AnswerWords
        testID="card-answer"
        label={t("company.hub.card.answerLabel", { title: card.title })}
        files={given.of(OWN_WORDS)}
        value={draft.written.words[OWN_WORDS] ?? ""}
        placeholder={t(
          failed ? "company.hub.card.notePlaceholder" : "company.hub.card.placeholder",
        )}
        onValue={(text) => draft.change((was) => ({ ...was, words: { [OWN_WORDS]: text } }))}
      />
      <Button
        testID="answer-card"
        variant="primary"
        icon={failed ? RotateCw : Send}
        busy={answer.isPending}
        disabled={(!failed && value === "") || given.uploading}
        onPress={() => void draft.send(() => taken(answer.mutateAsync(value)))}
      >
        {t(failed ? "company.hub.card.retry" : "company.hub.card.send")}
      </Button>
    </View>
  );
}
