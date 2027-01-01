/** Seconds the phone app may be away before its lock asks who is there; 0 asks at every return. */
export const LOCK_AFTER = [0, 15, 30, 60, 300] as const;
export type LockAfter = (typeof LOCK_AFTER)[number];

const USUAL: LockAfter = 30;

/** The stored choice, or the usual time where none is stored or this version does not know it. */
export const readLockAfter = (stored: string | null): LockAfter =>
  LOCK_AFTER.find((after) => `${after}` === stored) ?? USUAL;

/** Whether the lock asks at `now`. A clock that was set back proves nothing, so it asks then too. */
export const asksAgain = (leftAt: number, now: number, after: LockAfter): boolean =>
  now < leftAt || now - leftAt >= after * 1000;
