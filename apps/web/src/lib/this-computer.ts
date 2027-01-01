import { z } from "zod";

import { deviceStorage } from "./device-storage";
import { SERVER_URL } from "./server-url";
import { returnTo } from "./session";

// Moving from the address other devices use to this computer's own, when the server runs here.

const ARRIVED = "helpovi:arrived";
const LATER_KEY = "helpovi:this-computer-later";
const LATER_MS = 30 * 24 * 60 * 60 * 1000;
/** A tab on this computer opens in a second or two; past this it is not going to. */
const WAIT_MS = 12_000;

async function ask<T>(path: string, shape: z.ZodType<T>, body?: object): Promise<T | null> {
  try {
    const answer = await fetch(`${SERVER_URL}/api/auth/this-computer${path}`, {
      credentials: "include",
      ...(body
        ? {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(body),
          }
        : {}),
    });
    return answer.ok ? shape.parse(await answer.json()) : null;
  } catch {
    return null;
  }
}

/** Whether to ask at all: not in the desktop app, which moves by itself, nor after "Not now". */
export function mayBeHere(): boolean {
  if ("helpoviDesktop" in window) return false;
  // An iPad's browser calls itself a Mac, which has no touch screen.
  if (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1) return false;
  return Date.now() - Number(deviceStorage()?.getItem(LATER_KEY) ?? 0) > LATER_MS;
}

export function askLater(): void {
  try {
    deviceStorage()?.setItem(LATER_KEY, String(Date.now()));
  } catch {
    // Unwritable storage asks again at the next visit.
  }
}

/** The address of Helpovi on this computer, or null where the server sees the browser elsewhere. */
export const readThisComputer = async (): Promise<string | null> =>
  (await ask("", z.object({ origin: z.string().nullable() })))?.origin ?? null;

/**
 * Opens the page at `origin` in a new tab that signs in by itself. Resolves to whether that tab
 * came up: on another computer of the same network nothing answers there.
 */
export async function openHere(origin: string): Promise<boolean> {
  // Before anything is waited for, or the browser takes the tab for a pop-up.
  const tab = window.open("about:blank", "_blank");
  if (!tab) return false;
  const made = await ask("/code", z.object({ code: z.string() }), {});
  if (!made) {
    tab.close();
    return false;
  }
  const { pathname, search, hash } = window.location;
  const place = new URLSearchParams({ code: made.code, to: pathname + search + hash });
  return new Promise((done) => {
    const end = (came: boolean) => {
      window.clearTimeout(late);
      window.removeEventListener("message", heard);
      done(came);
    };
    const heard = (event: MessageEvent<unknown>) => {
      if (event.source === tab && event.origin === origin && event.data === ARRIVED) end(true);
    };
    const late = window.setTimeout(() => end(false), WAIT_MS);
    window.addEventListener("message", heard);
    tab.location.href = `${origin}/arrive#${place.toString()}`;
  });
}

/** What the new tab was given: the one-time code, and the page inside the app to go on to. */
export function arrivalOf(hash: string): { code: string; to: string } | null {
  const given = new URLSearchParams(hash.replace(/^#/, ""));
  const code = given.get("code");
  return code ? { code, to: returnTo(given.get("to")) ?? "/" } : null;
}

/** Signs this tab in with the code and tells the one it came from; false when the code is over. */
export async function arrive(code: string): Promise<boolean> {
  const answer = await ask("/arrive", z.object({ from: z.string() }), { code });
  if (!answer) return false;
  const opener: Window | null = window.opener;
  if (opener && URL.canParse(answer.from)) opener.postMessage(ARRIVED, answer.from);
  window.opener = null;
  return true;
}
