import type { OpenQuestion } from "@novogent/api/schemas/open-questions";
import { openAsk } from "@novogent/core";
import { useAnswerOpen, useOpenQuestions } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";

import { useAsker } from "@/components/for-you/ask-card";

import { AskCard } from "./ask-card";

/**
 * What the Bot asked in this chat and went on without: each question in the card it was asked in,
 * answered or let go here until it is over.
 */
export function OpenQuestions({
  botId,
  topic,
  name,
  hue,
}: {
  botId: string;
  topic: string | null;
  name: string;
  hue: number;
}) {
  const { t } = useTranslation();
  const open = useOpenQuestions()
    .filter((each) => each.botId === botId && each.topic === topic)
    .sort((a, b) => a.askedAt - b.askedAt);
  if (open.length === 0) return null;
  return (
    <ul aria-label={t("asks.question.open", { name })} className="flex flex-col gap-3">
      {open.map((question) => (
        <li key={question.id} data-open-question={question.id}>
          <OpenQuestionCard question={question} name={name} hue={hue} />
        </li>
      ))}
    </ul>
  );
}

function OpenQuestionCard({
  question,
  name,
  hue,
}: {
  question: OpenQuestion;
  name: string;
  hue: number;
}) {
  const { t } = useTranslation();
  const { id, botId, topic, askedAt } = question;
  const asker = useAsker(botId, askedAt);
  const answer = useAnswerOpen();
  return (
    <AskCard
      ask={openAsk(question)}
      botId={botId}
      hue={hue}
      botName={name}
      meta={[t("asks.question.stillOpen"), asker.meta].filter(Boolean).join(" · ")}
      topic={topic}
      reopened
      onRespond={async (value) => (await answer(id, value)).answered}
    />
  );
}
