import type { CardView } from "@novogent/api/schemas/board";
import { useTranslation } from "@novogent/i18n";
import { useMutation } from "@tanstack/react-query";

import { useApi } from "./api.ts";
import { plannable, useCardChange } from "./board.ts";
import { useNumbers } from "./settings-numbers.ts";

/** Whether attempts at a card may use as much as they need, and the switch for it. */
export function useCardCeiling(card: CardView) {
  const { t } = useTranslation();
  const { orpc, tell } = useApi();
  const change = useCardChange(card.id);
  const lift = useMutation(
    orpc.board.liftCeiling.mutationOptions({
      onSuccess: (next, { lifted }) => {
        change.settle(next);
        tell({ tone: "success", text: t(lifted ? "board.ceiling.lifted" : "board.ceiling.back") });
      },
      onError: change.failed,
    }),
  );
  return {
    lifted: lift.isPending ? lift.variables.lifted : card.ceiling?.lifted === true,
    /** The ceiling stops a card once, so afterwards there is nothing left to lift. */
    open: plannable(card) && !card.ceiling?.stopped,
    busy: lift.isPending,
    set: (lifted: boolean) => lift.mutate({ id: card.id, lifted }),
  };
}

/** That an attempt at the card was stopped for its use, with the numbers and who goes on; else null. */
export function useCeilingNote(): (
  card: Pick<CardView, "ceiling" | "status">,
  botName: (id: string) => string,
) => string | null {
  const { t } = useTranslation();
  const numbers = useNumbers();
  return ({ ceiling, status }, botName) => {
    const stopped = ceiling?.stopped;
    if (!stopped) return null;
    const { botId, toBotId, usual } = stopped;
    const bot = botName(botId);
    const used = numbers.count(stopped.used);
    const line =
      usual === null
        ? t("board.ceiling.stoppedEarly", { bot, used })
        : t("board.ceiling.stopped", { bot, used, usual: numbers.count(usual) });
    if (status === "done" || status === "archived") return line;
    const next = toBotId
      ? t("board.ceiling.handedUp", { bot: botName(toBotId) })
      : t("board.ceiling.goesOn");
    return `${line} ${next}`;
  };
}
