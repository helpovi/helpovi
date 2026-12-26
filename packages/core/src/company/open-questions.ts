import type { Ask } from "@novogent/api/schemas/chat";
import type { KeptAnswer } from "@novogent/api/schemas/drafts";
import type { OpenQuestion } from "@novogent/api/schemas/open-questions";

import { askNeed, type RosterRow, type WaitingCard } from "../roster.ts";

/** The question as the ask it was, for the same card and form. */
export const openAsk = ({ id, questions }: OpenQuestion): Ask => ({
  kind: "question",
  id,
  questions,
});

/** What Bots asked and nobody answered in time, as the cards their chats' own asks are. */
export const openCards = (
  open: readonly OpenQuestion[],
  rows: readonly RosterRow[],
): WaitingCard[] =>
  open.flatMap((question) => {
    const bot = rows.find((row) => row.id === question.botId)?.bot;
    const ask = openAsk(question);
    const kept = { topic: question.topic, at: question.askedAt };
    return bot ? [{ bot, need: askNeed(ask), ask, kept }] : [];
  });

type Begun = Pick<KeptAnswer, "botId" | "topic" | "title">;

/** Whether `later` was begun to the question of `first`, while the Bot still waited for it. */
export const sameQuestion = (first: Begun, later: Begun): boolean =>
  first.botId === later.botId && first.topic === later.topic && first.title === later.title;

/** Whether an answer begun on this device still has a question it can answer. */
export const stillAsked = (
  open: readonly OpenQuestion[],
  answer: Begun & Pick<KeptAnswer, "key">,
): boolean =>
  open.some(
    ({ id, botId, topic, questions }) =>
      answer.key === `ask:${botId}:${id}` ||
      (answer.key.startsWith("ask:") &&
        sameQuestion({ botId, topic, title: questions[0]?.text ?? "" }, answer)),
  );
