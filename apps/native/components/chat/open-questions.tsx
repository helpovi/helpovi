import type { OpenQuestion } from "@novogent/api/schemas/open-questions";
import { useOpenQuestionCard, useOpenQuestionsIn } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { View } from "react-native";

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
  const open = useOpenQuestionsIn(botId, topic);
  if (open.length === 0) return null;
  return (
    <View
      testID="open-questions"
      accessibilityLabel={t("asks.question.open", { name })}
      className="gap-3"
    >
      {open.map((question) => (
        <OpenQuestionCard key={question.id} question={question} name={name} hue={hue} />
      ))}
    </View>
  );
}

function OpenQuestionCard(shown: { question: OpenQuestion; name: string; hue: number }) {
  const { question, name, hue } = shown;
  const asker = useAsker(question.botId, question.askedAt);
  return <AskCard hue={hue} {...useOpenQuestionCard(question, name, asker.meta)} />;
}
