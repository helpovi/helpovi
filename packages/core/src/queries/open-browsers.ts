import type { OpenBrowser } from "@novogent/api/schemas/repairs";
import { useTranslation } from "@novogent/i18n";
import { useQuery } from "@tanstack/react-query";

import { useApi } from "./api.ts";
import { useJoinNames } from "./group-members.ts";
import { useAccessStatus } from "./settings.ts";

const NONE: OpenBrowser[] = [];

/**
 * The Bots in a container whose browser runs code on the server while people who are no owners use
 * them, longest first; empty for anyone but an owner.
 */
export function useOpenBrowsers(): OpenBrowser[] {
  const { orpc } = useApi();
  const { owner } = useAccessStatus();
  const list = useQuery({
    ...orpc.repairs.openBrowsers.queryOptions(),
    enabled: owner,
    meta: { ownErrorState: true },
  });
  return list.data ?? NONE;
}

/** One of them in words: what holds, and what its people could reach through the Bot. */
export function useOpenBrowserWords() {
  const { t } = useTranslation();
  const join = useJoinNames();
  return ({ people }: OpenBrowser, name: string) => ({
    title: t("computer.openBrowser.title", { name }),
    text: t("computer.openBrowser.text", { name, people: join(people) }),
  });
}
