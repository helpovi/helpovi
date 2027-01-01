import type { ConnectedAssistant } from "@helpovi/api/schemas/assistants";
import { useTranslation } from "@helpovi/i18n";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useApi } from "./api.ts";

/** The outside assistants connected as this person, and the way to end one's connection. */
export function useAssistants() {
  const { orpc } = useApi();
  const queryClient = useQueryClient();
  const list = useQuery(orpc.assistants.list.queryOptions());
  const disconnect = useMutation(
    orpc.assistants.disconnect.mutationOptions({
      onSettled: () => queryClient.invalidateQueries({ queryKey: orpc.assistants.list.key() }),
    }),
  );
  return { list, disconnect };
}

/** Where a connected assistant works from and when it last did. */
export function useAssistantLine(time: (at: number, now: number) => string) {
  const { t } = useTranslation();
  const now = Date.now();
  return ({ host, lastUsedAt }: ConnectedAssistant): string => {
    const used =
      lastUsedAt === null
        ? t("assistants.connected.neverUsed")
        : t("assistants.connected.lastUsed", { time: time(lastUsedAt, now) });
    return host ? t("assistants.connected.where", { host, used }) : used;
  };
}
