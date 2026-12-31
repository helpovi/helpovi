/** The part of a key-value store this needs: localStorage and the phone's secure store fit it. */
export interface KeptStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

/** What tells whether a stored value has the present form; a zod schema fits it. */
export interface KeptForm<T> {
  safeParse(value: unknown): { success: true; data: T } | { success: false };
}

/** Where a value goes that this version replaced or cannot read; a dot, as a secure store allows. */
export const asideKey = (key: string) => `${key}.before`;

/**
 * Reads what a device keeps as JSON under `key`, or null for nothing readable. Installed apps go to
 * a newer version, and back, with what they stored, so a value in another form is never just gone:
 * `earlier` turns the form of a past release into the present one, which is written back at once,
 * and the original lies aside. What nothing can read lies aside too, since the next write takes its
 * place. With `orAside`, an app that went back takes up again what a later version had put aside;
 * leave it out where a stale value is worse than none.
 */
export function readKept<T>(
  storage: KeptStorage | null,
  key: string,
  form: KeptForm<T>,
  {
    earlier = [],
    orAside = false,
  }: { earlier?: readonly ((value: unknown) => unknown)[]; orAside?: boolean } = {},
): T | null {
  const read = (raw: string | null, turn: (value: unknown) => unknown = (value) => value) => {
    if (raw === null) return null;
    try {
      const read = form.safeParse(turn(JSON.parse(raw)));
      return read.success ? { value: read.data } : null;
    } catch {
      return null;
    }
  };
  try {
    const raw = storage?.getItem(key) ?? null;
    if (!storage || raw === null) return null;
    const now = read(raw);
    if (now) return now.value;
    const aside = storage.getItem(asideKey(key));
    let found: { value: T; text: string } | null = null;
    for (const turn of earlier) {
      const turned = read(raw, turn);
      if (!turned) continue;
      found = { ...turned, text: JSON.stringify(turned.value) };
      break;
    }
    if (!found && orAside) {
      const before = read(aside);
      if (before && aside !== null) found = { ...before, text: aside };
    }
    try {
      // The original first: a store that is full keeps it in its place and is asked again.
      if (raw !== aside) storage.setItem(asideKey(key), raw);
      if (found) storage.setItem(key, found.text);
    } catch {
      // What was read still serves this visit.
    }
    return found?.value ?? null;
  } catch {
    return null;
  }
}
