import { useEffect, useRef } from "react";

/** How many earlier pages are read to find a message that is not on the newest one. */
const PAGES = 8;

/** Brings the message `at` into view once, reading back to it if needed. */
export function usePointedMessage({
  at,
  entries,
  more,
  loading,
  onEarlier,
  show,
}: {
  at: string | undefined;
  /** What is drawn, by id; it changes as pages arrive. */
  entries: readonly { id: string }[];
  more: boolean;
  loading: boolean;
  onEarlier: () => void;
  /** Scrolls to the entry at this place. */
  show: (index: number) => void;
}): void {
  const search = useRef<{ at: string; pages: number; done: boolean } | null>(null);
  useEffect(() => {
    if (!at || loading) return;
    if (search.current?.at !== at) search.current = { at, pages: 0, done: false };
    const mine = search.current;
    if (mine.done) return;
    const index = entries.findIndex(({ id }) => id === at);
    if (index !== -1) {
      mine.done = true;
      show(index);
    } else if (more && mine.pages < PAGES) {
      mine.pages += 1;
      onEarlier();
    } else mine.done = true;
  }, [at, entries, more, loading, onEarlier, show]);
}
