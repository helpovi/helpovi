import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

/** How much of a card has to show, in pixels, to count as in view. */
const IN_VIEW = 56;

/**
 * The first open ask (`section[data-ask]`) the reader has scrolled out of view, by its place among
 * the conversation's open asks, or null while each is in view; `show` brings it back.
 */
export function useAskAway(scroller: RefObject<HTMLElement | null>) {
  const [away, setAway] = useState<number | null>(null);
  const watched = useRef<{ cards: Element[]; watch: IntersectionObserver | null }>({
    cards: [],
    watch: null,
  });

  // The cards come and go with the entries, so each render compares what is drawn with what is watched.
  useEffect(() => {
    const root = scroller.current;
    const cards = root ? [...root.querySelectorAll("section[data-ask]")] : [];
    const { cards: before } = watched.current;
    if (cards.length === before.length && cards.every((card, index) => card === before[index]))
      return;
    watched.current.watch?.disconnect();
    watched.current = { cards, watch: null };
    if (!root || cards.length === 0) return setAway(null);
    const hidden = new Set<Element>();
    const watch = new IntersectionObserver(
      (seen) => {
        for (const { target, isIntersecting } of seen)
          if (isIntersecting) hidden.delete(target);
          else hidden.add(target);
        const first = cards.findIndex((card) => hidden.has(card));
        setAway(first === -1 ? null : first);
      },
      { root, rootMargin: `-${IN_VIEW}px 0px` },
    );
    for (const card of cards) watch.observe(card);
    watched.current.watch = watch;
  });
  useEffect(
    () => () => {
      watched.current.watch?.disconnect();
      watched.current = { cards: [], watch: null };
    },
    [],
  );

  const show = useCallback(() => {
    const card = away === null ? undefined : watched.current.cards[away];
    if (!(card instanceof HTMLElement)) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    card.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
    // The line that was pressed goes away, so the keyboard goes on from the card.
    card.tabIndex = -1;
    card.focus({ preventScroll: true });
  }, [away]);
  return { away, show };
}
