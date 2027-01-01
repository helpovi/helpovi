import type { ChatInfo } from "@helpovi/api/schemas/chat";
import type { MemoryStanding } from "@helpovi/api/schemas/missing-parts";
import { useTranslation } from "@helpovi/i18n";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

import { costlyReply } from "../index.ts";
import { MEMORY_PLACES, memoryStep, type MemoryPlace } from "./memory-trouble.ts";

// The lines over a message box that the person can close. What was closed is remembered while the app
// is open, by chat and by what the line was about, so a new reason shows again.

const closed = new Map<string, string>();
const listeners = new Set<() => void>();
const listen = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

/** Whether the person closed the line `name` for its `reason`, and closing it. */
export function useClosedLine(name: string, reason: string | null): [boolean, () => void] {
  const held = useSyncExternalStore(
    listen,
    () => closed.get(name) ?? null,
    () => null,
  );
  const close = useCallback(() => {
    if (reason === null) return;
    closed.set(name, reason);
    for (const listener of listeners) listener();
  }, [name, reason]);
  return [reason !== null && held === reason, close];
}

/**
 * What a chat says of the Bot's memory: that it is silent and why, once per outage and cause however
 * many chats show it, or afterwards that something was not saved, or may not have been. Null while
 * there is nothing to say. `opens` is where an owner settles it.
 */
export function useMemoryLine(
  botId: string,
  name: string,
  { since, cause, lost, unsure }: MemoryStanding,
): { text: string; opens: MemoryPlace; label: string; close: () => void } | null {
  const { t } = useTranslation();
  const silence = useClosedLine("memory", since === null ? null : `${since}:${cause ?? ""}`);
  const loss = useClosedLine(`memory-lost:${botId}`, lost === null ? null : String(lost));
  const kind = since !== null ? "silent" : lost !== null ? (unsure ? "unsure" : "lost") : null;
  const [hidden, close] = kind === "silent" ? silence : loss;
  if (kind === null || hidden) return null;
  const step = kind === "silent" && cause ? memoryStep(cause) : null;
  return {
    text:
      kind === "silent" && cause
        ? t("chat.above.memory.because", { why: t(`memory.trouble.${cause}`), name })
        : t(`chat.above.memory.${kind}`, { name }),
    ...(step === "accounts" || step === "budget"
      ? { opens: MEMORY_PLACES[step], label: t(`memory.trouble.open.${step}`) }
      : { opens: "/settings/memory", label: t("chat.above.memory.open") }),
    close,
  };
}

/** True once `moment` (ms) has passed; the longest a timer sleeps is past any cache's life. */
function usePassed(moment: number | undefined): boolean {
  const [, tick] = useState(0);
  const left = moment === undefined ? 0 : moment - Date.now();
  useEffect(() => {
    if (left <= 0) return;
    const timer = setTimeout(() => tick((count) => count + 1), Math.min(left, 2 ** 31 - 1));
    return () => clearTimeout(timer);
  }, [left, moment]);
  return moment !== undefined && left <= 0;
}

/**
 * What the next reply of a chat costs to begin, when the person should know before sending; null
 * otherwise. Closing it lasts until the next reply, which warms the cache again.
 */
export function useCostlyReply(
  chat: string,
  info: ChatInfo,
): { usd: number; close: () => void } | null {
  const cold = usePassed(info.cacheWarmUntil);
  const [hidden, close] = useClosedLine(`cost:${chat}`, String(info.cacheWarmUntil ?? ""));
  const usd = cold ? costlyReply(info, Date.now()) : null;
  return usd === null || hidden ? null : { usd, close };
}
