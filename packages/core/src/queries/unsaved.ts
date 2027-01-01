import { useCallback, useMemo, useState, useSyncExternalStore } from "react";

import { type Api, useApi } from "./api.ts";

// What a person typed into a page and has not saved, by the place it belongs to. It lives as long
// as the app is open, so a look at another page costs nothing they wrote. Each workspace has its own.
const kept = new Map<Api["client"], Map<string, unknown>>();
const listeners = new Set<() => void>();

/** Calls `listener` whenever something typed is kept or let go of. */
export const watchUnsaved = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};
const tell = () => {
  for (const listener of listeners) listener();
};

/** Whether anything typed waits to be saved, which loading the app again would lose. */
export const holdsUnsaved = (): boolean => [...kept.values()].some(({ size }) => size > 0);

/** Lets go of everything typed and not saved: the person signed out here. */
export function forgetUnsaved(): void {
  kept.clear();
  tell();
}

/**
 * Lets go of what is kept at `place`, once it was saved or sent. It works after the page that kept
 * it is gone; `when` spares words that are no longer the ones that went.
 */
export function dropUnsaved<T>(
  client: Api["client"],
  place: string,
  when: (now: T) => boolean = () => true,
): void {
  const here = kept.get(client);
  if (!here?.has(place) || !when(here.get(place) as T)) return;
  here.delete(place);
  tell();
}

/**
 * What a form keeps after a change: the whole form, or null once it stands as it started, so that
 * a form nobody filled in is not kept.
 */
export function changedForm<T extends object>(now: T | null, blank: T, part: Partial<T>): T | null {
  const next = { ...(now ?? blank), ...part };
  const parts = Object.keys(next) as (keyof T)[];
  return parts.every((key) => JSON.stringify(next[key]) === JSON.stringify(blank[key]))
    ? null
    : next;
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/**
 * An edit begun on `from`, over what is saved `now`: the parts the person changed stay and the rest
 * follows `now`. `clash` says that both changed the same part, where the person's stands.
 */
export function rebasedForm<T extends object>(
  mine: T,
  from: T,
  now: T,
): { form: T; clash: boolean } {
  const form = { ...now };
  let clash = false;
  for (const key of Object.keys(now) as (keyof T)[]) {
    if (same(mine[key], from[key])) continue;
    form[key] = mine[key];
    if (!same(from[key], now[key]) && !same(mine[key], now[key])) clash = true;
  }
  return { form, clash };
}

/**
 * What is typed at `place` and not saved yet, null while nothing is. It stays when the page is left
 * and is there again when the person comes back; setting null lets go of it.
 */
export function useUnsaved<T>(
  place: string,
): [T | null, (next: T | null | ((now: T | null) => T | null)) => void] {
  const { client } = useApi();
  // A place belongs to one page, which writes one shape there.
  const read = useCallback(
    () => (kept.get(client)?.get(place) as T | undefined) ?? null,
    [client, place],
  );
  const value = useSyncExternalStore(watchUnsaved, read, read);
  const set = useCallback(
    (next: T | null | ((now: T | null) => T | null)) => {
      const now = read();
      const after = typeof next === "function" ? (next as (now: T | null) => T | null)(now) : next;
      const here = kept.get(client) ?? new Map<string, unknown>();
      if (after === null) here.delete(place);
      else here.set(place, after);
      kept.set(client, here);
      tell();
    },
    [client, place, read],
  );
  return [value, set];
}

/**
 * A form kept at `place` until it is sent or discarded, over the `blank` it starts from. `found`
 * says that it opened on words from an earlier visit, which the person may not expect.
 */
export function useUnsavedForm<T extends object>(place: string, blank: T) {
  const [typed, setTyped] = useUnsaved<T>(place);
  const [opened, setOpened] = useState({ place, found: typed !== null });
  if (opened.place !== place) setOpened({ place, found: typed !== null });
  return {
    form: typed ?? blank,
    change: (part: Partial<T> | ((form: T) => Partial<T>)) =>
      setTyped((now) =>
        changedForm(now, blank, typeof part === "function" ? part(now ?? blank) : part),
      ),
    found: opened.found && typed !== null,
    discard: () => {
      setOpened({ place, found: false });
      setTyped(null);
    },
  };
}

/**
 * An edit of something saved, kept at `place` until it is saved or discarded. `saved` is that thing
 * as it is now and has to keep its identity while it stays the same; what somebody else changed
 * meanwhile comes in around the person's own changes. `found` is as in `useUnsavedForm`, told anew
 * at each opening.
 */
export function useUnsavedEdit<T extends object>(place: string, saved: T, open = true) {
  const { client } = useApi();
  const [kept, setKept] = useUnsaved<{ mine: T; from: T; clash: boolean }>(place);
  const [opened, setOpened] = useState({ place, open, found: kept !== null });
  if (opened.place !== place || opened.open !== open)
    setOpened({ place, open, found: kept !== null });
  const over = useMemo(() => kept && rebasedForm(kept.mine, kept.from, saved), [kept, saved]);
  const changed = over !== null && !same(over.form, saved);
  return {
    form: over?.form ?? saved,
    change: (part: Partial<T>) =>
      setKept((now) => {
        const before = now && rebasedForm(now.mine, now.from, saved);
        const mine = { ...(before?.form ?? saved), ...part };
        return same(mine, saved)
          ? null
          : { mine, from: saved, clash: (now?.clash || before?.clash) ?? false };
      }),
    found: opened.found && changed,
    clash: changed && (over.clash || kept?.clash === true),
    discard: () => setKept(null),
    /** Lets go of the edit once it was saved, also after its page is gone. */
    done: () => dropUnsaved(client, place),
  };
}
