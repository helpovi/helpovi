import type { AskAnswer } from "@novogent/api/schemas/chat";
import type { OpenQuestion } from "@novogent/api/schemas/open-questions";
import { useTranslation } from "@novogent/i18n";
import { useQuery, useQueryClient } from "@tanstack/react-query";

import { useApi } from "./api.ts";

const NONE: OpenQuestion[] = [];

/** What Bots asked the person that nobody answered in time and that still takes an answer. */
export function useOpenQuestions(): readonly OpenQuestion[] {
  const { orpc } = useApi();
  const { data } = useQuery({
    ...orpc.openQuestions.list.queryOptions(),
    meta: { ownErrorState: true },
  });
  return data?.questions ?? NONE;
}

/**
 * Answers an open question by its id, or lets it go, which says so with Undo. `answered` is false
 * once it was over already, and `answer` names the kept answer.
 */
export function useAnswerOpen() {
  const { t } = useTranslation();
  const { client, orpc, tell } = useApi();
  const queryClient = useQueryClient();
  const refresh = () => queryClient.invalidateQueries({ queryKey: orpc.openQuestions.key() });
  const bringBack = (id: string) =>
    void client.openQuestions
      .dismiss({ id, dismissed: false })
      .catch(() => tell({ tone: "error", text: t("chat.waits.notChanged") }))
      .finally(refresh);
  return async (
    id: string,
    answer: AskAnswer,
  ): Promise<{ answered: boolean; answer: string | null }> => {
    try {
      if (answer.kind === "question") {
        const kept = await client.openQuestions.answer({ id, answers: answer.answers });
        if (kept.answered)
          void queryClient.invalidateQueries({ queryKey: orpc.bots.answers.key() });
        return kept;
      }
      const { ok } = await client.openQuestions.dismiss({ id });
      if (ok)
        tell({
          text: t("asks.question.letGo"),
          action: { label: t("asks.done.undo"), onPress: () => bringBack(id) },
        });
      return { answered: ok, answer: null };
    } finally {
      void refresh();
    }
  };
}
