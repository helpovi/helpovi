import {
  DECIDE_ALONE_DAYS,
  DECIDE_LEFT_DAYS,
  type DecideAloneOffer,
} from "@novogent/api/schemas/decide-alone";
import { useTranslation } from "@novogent/i18n";
import { ORPCError } from "@orpc/client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { decisionAmount } from "../index.ts";
import { useApi } from "./api.ts";
import { refreshDecisionLists } from "./company-live.ts";

const NONE: DecideAloneOffer[] = [];

/** The kinds of question the owner may leave to a Bot that is still here; empty for everybody else. */
export function useDecideAlone(): DecideAloneOffer[] {
  const { orpc } = useApi();
  const access = useQuery({ ...orpc.access.status.queryOptions(), meta: { ownErrorState: true } });
  const offers = useQuery({
    ...orpc.company.decideAlone.queryOptions(),
    enabled: access.data?.superadmin === true,
    meta: { ownErrorState: true },
  });
  const bots = useQuery({ ...orpc.bots.list.queryOptions(), meta: { ownErrorState: true } });
  if (!offers.data || !bots.data) return NONE;
  const here = new Set(bots.data.map(({ id }) => id));
  return offers.data.filter(({ botId }) => here.has(botId));
}

/** One offer in words, with the owner's yes and the no that keeps it away for a while. */
export function useDecideAloneOffer(offer: DecideAloneOffer, botName: string) {
  const { t, i18n } = useTranslation();
  const { orpc, tell } = useApi();
  const queryClient = useQueryClient();
  const answer = useMutation(
    orpc.company.answerDecideAlone.mutationOptions({
      onSuccess: (offers, { yes }) => {
        queryClient.setQueryData(orpc.company.decideAlone.queryKey(), offers);
        refreshDecisionLists(orpc, queryClient);
        tell({
          text: yes
            ? t("shell.forYou.decideAlone.done", { bot: botName })
            : t("shell.forYou.decideAlone.left", { count: DECIDE_LEFT_DAYS }),
        });
      },
      onError: (error) => {
        void queryClient.invalidateQueries({ queryKey: orpc.company.decideAlone.key() });
        const over = error instanceof ORPCError && error.code === "NOT_FOUND";
        tell({
          ...(over ? {} : { tone: "error" as const }),
          text: t(over ? "shell.forYou.decideAlone.over" : "shell.forYou.decideAlone.failed"),
        });
      },
    }),
  );
  const amount = decisionAmount({ amount: offer.each }, i18n.language);
  return {
    title: t("shell.forYou.decideAlone.title", { bot: botName }),
    line: t("shell.forYou.decideAlone.line", { bot: botName, of: offer.questions.length }),
    questions: offer.questions,
    reach: [
      t("shell.forYou.decideAlone.reach", { bot: botName, count: DECIDE_ALONE_DAYS }),
      amount
        ? t("company.decisions.lasting.each", { amount })
        : t("company.decisions.lasting.noSpending"),
      ...(offer.own ? [t("shell.forYou.decideAlone.own", { bot: botName })] : []),
      t("shell.forYou.decideAlone.end"),
    ].join(" "),
    yes: t("shell.forYou.decideAlone.yes"),
    no: t("shell.forYou.decideAlone.no"),
    busy: answer.isPending,
    answer: (yes: boolean) => answer.mutate({ id: offer.id, yes }),
  };
}
