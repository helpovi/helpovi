import type { HostedAccount } from "@novogent/api/schemas/hosted-apps";
import { useTranslation } from "@novogent/i18n";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useApi } from "./api.ts";
import { hostedAccountTitle } from "./hosted-apps.ts";

/** The mailboxes the reader connected themselves, on every Bot's computer, and taking one off. */
export function useOwnMailboxes(enabled = true) {
  const { t } = useTranslation();
  const { orpc, tell } = useApi();
  const queryClient = useQueryClient();
  const found = useQuery({
    ...orpc.connections.ownMailboxes.queryOptions(),
    enabled,
    meta: { ownErrorState: true },
  });
  const remove = useMutation(
    orpc.connections.removeOwnMailbox.mutationOptions({
      onSettled: () => {
        for (const queryKey of [
          orpc.connections.apps.key(),
          orpc.connections.ownMailboxes.key(),
          orpc.style.mailboxes.key(),
        ])
          void queryClient.invalidateQueries({ queryKey });
      },
      onError: () => tell({ tone: "error", text: t("connections.apps.removeFailed") }),
    }),
  );
  const mailboxes = found.data?.mailboxes ?? [];
  return {
    mailboxes,
    /** Some computer did not answer, so one may be missing. */
    unread: found.isError || (found.data?.unread ?? false),
    has: ({ id }: HostedAccount) => mailboxes.some((each) => each.id === id),
    removing: remove.isPending,
    remove: (account: HostedAccount, onDone: () => void) =>
      remove.mutate(
        { accountId: account.id },
        {
          onSuccess: () => {
            tell({ text: t("connections.apps.removed", { account: hostedAccountTitle(account) }) });
            onDone();
          },
        },
      ),
  };
}
