import { setTimeout as sleep } from "node:timers/promises";

import {
  readAccess,
  restartTunnel,
  serviceHome,
  tunnelAddress,
  wakeTunnel,
} from "@helpovi/installer/access";
import { z } from "zod";

import type { AccessReach } from "../schemas/remote-access";

/** Sibling address changes compete for the same hostnames and service restart. */
export const changing = new Set<string>();

const healthSchema = z.object({ ok: z.literal(true) });
/** Cloudflare's answer for an address whose tunnel holds no connection to it (its error 1033). */
const NO_TUNNEL = 530;
/** A tunnel just started needs some seconds to connect. */
const TUNNEL_TRIES = 5;
const TUNNEL_WAIT_MS = 2_000;

/** `disconnected`: the internet is there and Cloudflare answers, but the tunnel is not. */
export type Answer = "open" | "disconnected" | "silent";

/** What answers at `address`, asked the way a phone elsewhere asks. */
export async function answerAt(address: string): Promise<Answer> {
  try {
    const response = await fetch(new URL("/api/health", address), {
      redirect: "error",
      signal: AbortSignal.timeout(8_000),
    });
    if (response.status === NO_TUNNEL) {
      await response.body?.cancel();
      return "disconnected";
    }
    return healthSchema.safeParse(await response.json()).success ? "open" : "silent";
  } catch {
    return "silent";
  }
}

// @allow-console
const logError = (line: string) => console.error(line);

/** Whether people elsewhere reach the installation at `home`, after trying to start its tunnel. */
export async function reachOf(home: string | undefined): Promise<AccessReach> {
  const found = home ? await readAccess(home) : null;
  if (!home || !found || found.access.kind === "local" || found.access.kind === "lan") return null;
  const answer = await answerAt(found.url);
  if (answer === "open") return "open";
  // A change under way starts the tunnel itself.
  if (tunnelAddress(home) === null || changing.has(serviceHome(home))) return "silent";
  try {
    if (answer === "disconnected") await restartTunnel(home);
    else await wakeTunnel(home, logError);
  } catch (error) {
    logError(`The tunnel did not start: ${String(error)}`);
    return "silent";
  }
  for (let tries = 0; tries < TUNNEL_TRIES; tries++) {
    await sleep(TUNNEL_WAIT_MS);
    if ((await answerAt(found.url)) === "open") return "open";
  }
  return "silent";
}

const LOOK_MS = 30_000;
/** How soon a disconnected tunnel is looked at again: one that is just connecting stays alone. */
const CONFIRM_MS = 5_000;
/** The wait after a restart, doubled while restarts do not help. */
const REST_MS = 60_000;
const LONGEST_REST_MS = 15 * 60_000;

export interface TunnelWatch {
  /** The address the tunnel serves; null while there is none to look after. */
  address(): string | null;
  answer(address: string): Promise<Answer>;
  restart(): Promise<void>;
  log(line: string): void;
}

/**
 * One look at a tunnel after another; each says how long to wait for the next. After the network
 * was away or the computer slept, `cloudflared` waits up to a minute and more before it connects
 * again, and a restart connects at once. Without internet nothing answers and nothing restarts.
 */
export function tunnelWatch({ address, answer, restart, log }: TunnelWatch): () => Promise<number> {
  let seen = false;
  let rest = REST_MS;
  return async () => {
    const url = address();
    const now = url === null ? "silent" : await answer(url);
    if (now === "open") rest = REST_MS;
    if (now !== "disconnected") {
      seen = false;
      return LOOK_MS;
    }
    if (!seen) {
      seen = true;
      return CONFIRM_MS;
    }
    seen = false;
    log("remote access: the tunnel lost its connection and is started again");
    await restart().catch((error: unknown) => log(`remote access: ${String(error)}`));
    const wait = rest;
    rest = Math.min(rest * 2, LONGEST_REST_MS);
    return wait;
  };
}

/** Keeps the tunnel of the installation at `home` connected; returns the stop. */
export function followTunnel(home: string, log: (line: string) => void): () => void {
  const look = tunnelWatch({
    address: () => (changing.has(serviceHome(home)) ? null : tunnelAddress(home)),
    answer: answerAt,
    restart: () => restartTunnel(home),
    log,
  });
  const stop = new AbortController();
  void (async () => {
    let wait = LOOK_MS;
    while (!stop.signal.aborted) {
      await sleep(wait, undefined, { ref: false, signal: stop.signal });
      wait = await look().catch((error: unknown) => {
        log(`remote access: ${String(error)}`);
        return REST_MS;
      });
    }
  })().catch(() => undefined);
  return () => stop.abort();
}
