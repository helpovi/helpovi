import type {
  AccessChangeEvent,
  AccessChoice,
  AccessKind,
  AccessProblem,
  AccessStep,
  RemoteAccess,
} from "@helpovi/api/schemas/remote-access";
import { joinList, useTranslation } from "@helpovi/i18n";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";

import { hostOf, isLoopbackHost } from "../server-address.ts";
import { useApi } from "./api.ts";
import { useAccessStatus } from "./settings.ts";

// How people reach this Helpovi, and switching it to another way without a terminal.

export type InstalledAccess = Extract<RemoteAccess, { installed: true }>;

const KINDS: readonly AccessKind[] = [
  "local",
  "lan",
  "cloudflare",
  "cloudflare-token",
  "tailscale",
  "proxy",
];

/** The translation key of each way of access; `cloudflare-token` is not a key's shape. */
const KEY = {
  local: "local",
  lan: "lan",
  cloudflare: "cloudflare",
  "cloudflare-token": "cloudflareToken",
  tailscale: "tailscale",
  proxy: "proxy",
} as const satisfies Record<AccessKind, string>;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** How long a restart gets before the page says it takes longer than it should. */
const RESTART_TRIES = 60;
const RESTART_POLL_MS = 1_500;

const originOf = (text: string) => {
  const typed = text.trim();
  if (!URL.canParse(typed)) return null;
  const url = new URL(typed);
  return url.protocol === "https:" || url.protocol === "http:" ? url.origin : null;
};

/** How people reach this server now, for its owner. */
export function useRemoteAccess() {
  const { orpc } = useApi();
  const { owner } = useAccessStatus();
  return useQuery({
    ...orpc.remoteAccess.status.queryOptions(),
    enabled: owner,
    retry: 1,
    meta: { ownErrorState: true },
  });
}

/** Whether the address people open from elsewhere answers, in words; null where there is none to ask. */
export function useAccessReach(status: InstalledAccess) {
  const { t } = useTranslation();
  const { orpc } = useApi();
  const check = useQuery({
    ...orpc.remoteAccess.check.queryOptions(),
    enabled: status.kind !== "local" && status.kind !== "lan",
    retry: false,
    meta: { ownErrorState: true },
  });
  if (!check.isEnabled || check.data === null) return null;
  const state: "checking" | "open" | "silent" = check.isFetching
    ? "checking"
    : (check.data ?? "silent");
  return {
    state,
    text: t(`settings.remoteAccess.reach.${state}`),
    /** What the owner looks at, while it does not answer. */
    note:
      state === "silent" ? t(`settings.remoteAccess.reach.silentWith.${KEY[status.kind]}`) : null,
    again: () => void check.refetch(),
  };
}

/** The way in use, in words, and the other addresses the server answers at. */
export function useAccessNow(status: InstalledAccess) {
  const { t, i18n } = useTranslation();
  const others = status.addresses.filter((address) => address !== status.url);
  return {
    kind: t(`settings.remoteAccess.kinds.${KEY[status.kind]}`),
    also:
      others.length > 0
        ? t("settings.remoteAccess.alsoAt", { addresses: joinList(others, i18n.language) })
        : undefined,
  };
}

const atLoopback = (address: string) =>
  URL.canParse(address) && isLoopbackHost(new URL(address).hostname);

/** Where the server's own computer opens Helpovi, the one place that changes the way of access. */
export const serverOwnAddress = (status: InstalledAccess) =>
  status.addresses.find(atLoopback) ?? `http://localhost:${status.port}`;

/** Where other devices would open Helpovi after switching to `choice`; null where none could. */
function addressAfter(status: InstalledAccess, choice: AccessChoice): string | null {
  switch (choice.kind) {
    case "local":
      return null;
    case "lan":
      return status.lan;
    case "cloudflare":
    case "cloudflare-token":
      return `https://${choice.hostname.trim().toLowerCase()}`;
    case "tailscale":
      return status.tailnetName ? `https://${status.tailnetName}` : null;
    case "proxy":
      return originOf(choice.url);
  }
}

/** The problems their own field shows; any other is told above the button. */
const FIELD_PROBLEMS = ["hostname", "token", "proxyUrl", "proxyAddress"] as const;
type FieldProblem = (typeof FIELD_PROBLEMS)[number];
const isFieldProblem = (problem: AccessProblem): problem is FieldProblem =>
  FIELD_PROBLEMS.some((field) => field === problem);

type Done = Extract<AccessChangeEvent, { type: "done" }>;
export type AccessPhase =
  | { name: "form"; problem: AccessProblem | null; stopped: boolean }
  | { name: "running"; steps: AccessStep[]; signIn: string | null }
  | {
      name: "done";
      event: Done;
      state: "restarting" | "back" | "later" | "timeout";
    };

const FORM: AccessPhase = { name: "form", problem: null, stopped: false };

/**
 * Switching the way of access: the choice with what it needs, then the server setting it up step
 * by step, saving it and restarting with it. Only the server's own computer may, whose address
 * every way of access keeps.
 */
export function useAccessChange(status: InstalledAccess) {
  const { t } = useTranslation();
  const { client, orpc } = useApi();
  const queryClient = useQueryClient();
  const [kind, setKind] = useState<AccessKind>(status.kind);
  const [hostname, setHostname] = useState(
    status.kind === "cloudflare" || status.kind === "cloudflare-token" ? hostOf(status.url) : "",
  );
  const [token, setToken] = useState("");
  const [proxyUrl, setProxyUrl] = useState(status.kind === "proxy" ? status.url : "");
  const [remote, setRemote] = useState(false);
  const [proxyAddress, setProxyAddress] = useState("");
  const [phase, setPhase] = useState<AccessPhase>(FORM);
  const running = useRef<AbortController | null>(null);

  // Leaving the page stops a change that has not been saved yet.
  useEffect(() => () => running.current?.abort(), []);

  const choice = ((): AccessChoice | null => {
    switch (kind) {
      case "local":
        return { kind };
      case "lan":
        return status.lan ? { kind } : null;
      case "cloudflare":
        return hostname.trim() ? { kind, hostname, overwriteDns: false } : null;
      case "cloudflare-token":
        return hostname.trim() && token.trim() ? { kind, hostname, token } : null;
      case "tailscale":
        return status.tailscale === "ready" ? { kind } : null;
      case "proxy":
        return proxyUrl.trim() && (!remote || proxyAddress.trim())
          ? { kind, url: proxyUrl, remote: remote ? proxyAddress : null }
          : null;
    }
  })();
  const next = choice && addressAfter(status, choice);
  const leaves = choice !== null && !atLoopback(status.url) && next !== status.url;

  const finish = async (event: Done) => {
    if (!event.restarts) return setPhase({ name: "done", event, state: "later" });
    setPhase({ name: "done", event, state: "restarting" });
    await sleep(2_000);
    for (let left = RESTART_TRIES; left > 0; left -= 1) {
      const now = await client.remoteAccess.status().catch(() => null);
      if (now?.installed && now.startedAt > status.startedAt) {
        setPhase({ name: "done", event, state: "back" });
        await queryClient.invalidateQueries();
        return;
      }
      await sleep(RESTART_POLL_MS);
    }
    setPhase({ name: "done", event, state: "timeout" });
  };

  const apply = async (chosen: AccessChoice) => {
    const controller = new AbortController();
    running.current = controller;
    setPhase({ name: "running", steps: [], signIn: null });
    let problem: AccessProblem = "failed";
    try {
      const stream = await client.remoteAccess.change(chosen, { signal: controller.signal });
      for await (const event of stream) {
        if (event.type === "step")
          setPhase((now) =>
            now.name === "running" ? { ...now, steps: [...now.steps, event.step] } : now,
          );
        else if (event.type === "signIn")
          setPhase((now) => (now.name === "running" ? { ...now, signIn: event.url } : now));
        else if (event.type === "done") {
          running.current = null;
          setToken("");
          return void (await finish(event));
        } else {
          problem = event.problem;
          break;
        }
      }
    } catch {
      // The stream broke: the server went away or the person stopped it.
    }
    running.current = null;
    setPhase({
      name: "form",
      problem: controller.signal.aborted ? null : problem,
      stopped: controller.signal.aborted,
    });
  };

  const hint = (option: AccessKind): string => {
    switch (option) {
      case "local":
        return t("settings.remoteAccess.hints.local", {
          address: `http://localhost:${status.port}`,
        });
      case "lan":
        return status.lan
          ? t("settings.remoteAccess.hints.lan", { address: status.lan })
          : t("settings.remoteAccess.hints.lanNone");
      case "cloudflare":
        return t("settings.remoteAccess.hints.cloudflare");
      case "cloudflare-token":
        return t("settings.remoteAccess.hints.cloudflareToken");
      case "tailscale":
        return status.tailscale === "ready"
          ? t("settings.remoteAccess.hints.tailscaleReady", { name: status.tailnetName ?? "" })
          : status.tailscale === "stopped"
            ? t("settings.remoteAccess.hints.tailscaleStopped")
            : t("settings.remoteAccess.hints.tailscaleMissing");
      case "proxy":
        return t("settings.remoteAccess.hints.proxy");
    }
  };

  const problem = phase.name === "form" ? phase.problem : null;
  return {
    phase,
    kind,
    setKind: (value: AccessKind) => {
      setKind(value);
      setPhase(FORM);
    },
    kinds: KINDS.map((option) => ({
      value: option,
      label: t(`settings.remoteAccess.kinds.${KEY[option]}`),
      hint: hint(option),
    })),
    hostname,
    setHostname,
    hostnameHint:
      kind === "cloudflare"
        ? `${t("settings.remoteAccess.hostnameHint")} ${t(
            status.cloudflareSignedIn
              ? "settings.remoteAccess.signedIn"
              : "settings.remoteAccess.signInFirst",
          )}`
        : t("settings.remoteAccess.hostnameHint"),
    token,
    setToken,
    tokenSteps: status.socket
      ? t("settings.remoteAccess.tokenStepsSocket", { socket: status.socket })
      : t("settings.remoteAccess.tokenSteps", { port: status.port }),
    proxyUrl,
    setProxyUrl,
    remote,
    setRemote,
    proxyAddress,
    setProxyAddress,
    fieldProblem: (field: FieldProblem) =>
      problem === field ? t(`settings.remoteAccess.problems.${field}`) : null,
    /** A problem no field shows. */
    problem:
      problem && !isFieldProblem(problem)
        ? t(`settings.remoteAccess.problems.${problem}`, { host: hostname.trim() })
        : null,
    /** Points a DNS record that names another place here, once the owner says so. */
    replaceRecord:
      problem === "recordExists" && choice?.kind === "cloudflare"
        ? () => void apply({ ...choice, overwriteDns: true })
        : null,
    /** The change takes away the address other devices open, said before it is made. */
    leaving: !leaves
      ? null
      : next
        ? t("settings.remoteAccess.leaving", { address: status.url, next })
        : t("settings.remoteAccess.leavingAll", { address: status.url }),
    canApply: choice !== null,
    apply: () => {
      if (choice) void apply(choice);
    },
    stop: () => running.current?.abort(),
    close: () => {
      setPhase(FORM);
      void queryClient.invalidateQueries({ queryKey: orpc.remoteAccess.key() });
    },
  };
}
