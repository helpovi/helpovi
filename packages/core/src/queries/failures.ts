import { useTranslation } from "@novogent/i18n";
import { notifyManager, useQueryClient, type QueryKey } from "@tanstack/react-query";
import { useCallback, useEffect, useSyncExternalStore } from "react";

import type { Notice } from "./api.ts";
import { isRefusal } from "./client.ts";
import { followQueryFailures } from "./follow-failures.ts";

/**
 * Tells that a query failed, with Try again, unless its screen shows its own error state
 * (`meta: { ownErrorState: true }`). What was read before stays on the screen when its refresh
 * fails, so that is told whatever the screen shows. The error's own text stays out: it is the
 * server's, in English. A notice takes the place of the one with the same `id`.
 */
export function useQueryFailures(tell: (notice: Notice & { id: string }) => void): void {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  useEffect(
    () =>
      followQueryFailures(queryClient, ({ what, id, retry }) =>
        tell({
          id,
          tone: "error",
          text: t(what === "load" ? "common.loadFailed" : "common.refreshFailed"),
          action: { label: t("common.retry"), onPress: retry },
        }),
      ),
    [queryClient, t, tell],
  );
}

/**
 * Whether one of the queries under these keys failed with nothing to show, for a page that lists
 * several together, and the press that reads those again. A refusal is no failure: there is nothing
 * for the person there. `reading` holds while one is on its first try, so that the page can show
 * them together; a try after a failure does not keep the others waiting.
 */
export function useUnread(keys: readonly QueryKey[]): {
  unread: boolean;
  reading: boolean;
  reread: () => void;
} {
  const queryClient = useQueryClient();
  const cache = queryClient.getQueryCache();
  const failed = () =>
    keys.flatMap((queryKey) =>
      cache.findAll({
        queryKey,
        type: "active",
        predicate: ({ state }) =>
          state.data === undefined && state.status === "error" && !isRefusal(state.error),
      }),
    );
  const follow = useCallback(
    (changed: () => void) => cache.subscribe(notifyManager.batchCalls(changed)),
    [cache],
  );
  const unread = useSyncExternalStore(
    follow,
    () => failed().length > 0,
    () => false,
  );
  const reading = useSyncExternalStore(
    follow,
    () =>
      keys.some(
        (queryKey) =>
          cache.find({
            queryKey,
            exact: false,
            type: "active",
            predicate: ({ state }) =>
              state.status === "pending" &&
              state.fetchStatus === "fetching" &&
              state.fetchFailureCount === 0,
          }) !== undefined,
      ),
    () => false,
  );
  return {
    unread,
    reading,
    reread: () => {
      for (const query of failed())
        void queryClient.invalidateQueries({ queryKey: query.queryKey, exact: true });
    },
  };
}
