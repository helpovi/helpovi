import { randomBytes } from "node:crypto";
import { request } from "node:https";
import { isIP } from "node:net";
import { networkInterfaces } from "node:os";

import type { ThisComputer } from "@helpovi/auth";
import { ownAddresses } from "@helpovi/installer/access";

/** Names the server's own question to itself, so it learns the address its network shows outside. */
export const SELF_HEADER = "x-helpovi-self";
/** A home connection's address changes now and then. */
const KNOWN_FOR_MS = 10 * 60_000;
const TIMEOUT_MS = 4_000;

/** An IPv4 address, or the network part of an IPv6 one, whose rest a computer changes by itself. */
export function networkOf(address: string): string {
  if (isIP(address) !== 6) return address;
  const [head = "", tail] = address.toLowerCase().split("::");
  const start = head ? head.split(":") : [];
  const end = tail ? tail.split(":") : [];
  const gap = tail === undefined ? 0 : 8 - start.length - end.length;
  return [...start, ...Array<string>(Math.max(gap, 0)).fill("0"), ...end]
    .slice(0, 4)
    .map((part) => Number.parseInt(part, 16).toString(16))
    .join(":");
}

const SYSTEMS: Partial<Record<NodeJS.Platform, RegExp>> = {
  darwin: /Macintosh/,
  win32: /Windows NT/,
  linux: /Linux(?!.*Android)/,
};

/** Whether a browser's own name fits this computer's system; a phone on the same network does not. */
export const sameSystem = (userAgent: string, platform: NodeJS.Platform = process.platform) =>
  SYSTEMS[platform]?.test(userAgent) ?? false;

/** Asks `url` once over IPv4 or IPv6, whichever `family` says; how it ends tells nothing here. */
const ask = (url: string, family: 4 | 6, key: string): Promise<void> =>
  new Promise((done) => {
    const asked = request(new URL("/api/health", url), {
      family,
      headers: { [SELF_HEADER]: key },
      timeout: TIMEOUT_MS,
    });
    asked.on("response", (response) => response.resume());
    asked.on("timeout", () => asked.destroy());
    asked.on("error", () => undefined);
    asked.on("close", done);
    asked.end();
  });

export interface OwnComputer extends ThisComputer {
  /** Hears each question for the server's health and where it came from. */
  asked(headers: Headers, address: string): void;
}

/**
 * Whether a visitor sits at the computer the installation at `home` runs on. On the local network
 * and on Tailscale its address is one of the computer's own, which is certain. Through a tunnel
 * only the network shows, so the browser's system has to fit too; another computer of the same kind
 * on that network then counts as well, and the move there says that it did not open.
 */
export function ownComputer(
  home: string | undefined,
  { addresses = ownAddresses, learn = ask, now = Date.now } = {},
): OwnComputer {
  const key = randomBytes(24).toString("hex");
  const outside = new Set<string>();
  let learnedAt = Number.NEGATIVE_INFINITY;
  let learning: Promise<void> | null = null;

  const refresh = async (url: string) => {
    outside.clear();
    await Promise.all([learn(url, 4, key), learn(url, 6, key)]);
    learnedAt = now();
  };
  return {
    origin: () => (home ? (addresses(home)?.local ?? null) : null),
    asked(headers, address) {
      if (headers.get(SELF_HEADER) === key) outside.add(networkOf(address));
    },
    async holds(address, userAgent) {
      const url = home ? addresses(home)?.url : undefined;
      if (!url || !isIP(address) || !sameSystem(userAgent)) return false;
      const own = Object.values(networkInterfaces()).flatMap((each) => each ?? []);
      if (own.some((each) => each.address === address)) return true;
      if (!url.startsWith("https:")) return false;
      if (now() - learnedAt > KNOWN_FOR_MS)
        await (learning ??= refresh(url).finally(() => {
          learning = null;
        }));
      return outside.has(networkOf(address));
    },
  };
}
