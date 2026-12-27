import { useTranslation } from "@novogent/i18n";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { alarmStanding, dateFormat, touchedRoutines } from "../index.ts";
import { useApi } from "./api.ts";
import { useAccessStatus } from "./settings.ts";

const MINUTE = 60_000;
const CATCH_UP_MS = 30 * MINUTE;
/** The most a list of runs answers at once. */
const RUNS = 300;

/** An owner's choice whether their iPhone says that the server is off, and what it still lacks. */
export function useServerAlarm() {
  const { orpc, tell } = useApi();
  const { t } = useTranslation();
  const { owner } = useAccessStatus();
  const queryClient = useQueryClient();
  const queryKey = orpc.notifications.serverAlarm.queryKey();
  const alarm = useQuery({
    ...orpc.notifications.serverAlarm.queryOptions(),
    enabled: owner,
    // The first note goes out within minutes of the switch.
    refetchInterval: ({ state }) =>
      state.data && alarmStanding(state.data) === "starting" ? MINUTE : false,
    meta: { ownErrorState: true },
  });
  const change = useMutation({
    ...orpc.notifications.setServerAlarm.mutationOptions(),
    onSuccess: (now) => queryClient.setQueryData(queryKey, now),
    onError: () => {
      tell({ tone: "error", text: t("notifications.settings.failed") });
      void queryClient.invalidateQueries({ queryKey });
    },
  });
  const standing = alarm.data ? alarmStanding(alarm.data) : null;
  return {
    owner,
    alarm,
    standing,
    /** What it lacks keeps it from being turned on, never from being turned off. */
    locked: !alarm.data?.on && standing !== "off",
    pending: change.isPending ? change.variables.on : null,
    set: (on: boolean) => change.mutate({ on }),
  };
}

/** The last time the server was off that this owner has not closed, with the routines it touched. */
export function useServerOutage() {
  const { orpc, tell } = useApi();
  const { t, i18n } = useTranslation();
  const { owner } = useAccessStatus();
  const queryClient = useQueryClient();
  const queryKey = orpc.notifications.outage.queryKey();
  const last = useQuery({
    ...orpc.notifications.outage.queryOptions(),
    enabled: owner,
    meta: { ownErrorState: true },
  });
  const outage = last.data ?? null;
  const runs = useQuery({
    ...orpc.routines.recentRuns.queryOptions({
      input: { since: outage?.from ?? 0, limit: RUNS },
    }),
    enabled: outage?.kind === "off",
    // A routine that catches up shows a little after the server is back.
    refetchInterval: () => (outage && Date.now() - outage.to < CATCH_UP_MS ? MINUTE : false),
    meta: { ownErrorState: true },
  });
  const close = useMutation({
    ...orpc.notifications.closeOutage.mutationOptions(),
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
    onError: () => tell({ tone: "error", text: t("notifications.outage.closeFailed") }),
  });
  if (!outage) return null;
  const moment = dateFormat(i18n.language, {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
  return {
    kind: outage.kind,
    title: t(`notifications.outage.${outage.kind}`),
    time: moment.formatRange(outage.from, outage.to),
    /** Null while they are not read, or for a server that was only cut off. */
    routines: outage.kind === "off" && runs.data ? touchedRoutines(runs.data, outage) : null,
    closing: close.isPending,
    close: () => close.mutate({ id: outage.id }),
  };
}
