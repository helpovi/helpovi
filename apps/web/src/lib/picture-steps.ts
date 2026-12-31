import { useCallback, useLayoutEffect, useMemo, useRef, useState, type RefObject } from "react";

type Step = -1 | 1;

/** Where an open picture stands among those shown around it, and the way to the others. */
export interface PictureSteps {
  /** Its place, from 1. */
  at: number;
  count: number;
  /** The way it was reached from the picture beside it; 0 for one opened from the page. */
  stepped: Step | 0;
  /** What opens it on the page, which focus goes back to. */
  thumbnail: RefObject<HTMLButtonElement | null>;
  go: (step: Step) => void;
}

/** What opens each thumbnail on the page in place of the picture that is open. */
const openers = new WeakMap<Element, (step: Step) => void>();

/** The thumbnails of the conversation, or else of the page, that `thumbnail` stands in, in order. */
function around(thumbnail: Element): HTMLElement[] {
  const place = thumbnail.closest('[role="log"], dialog, main') ?? document.body;
  return [...place.querySelectorAll<HTMLElement>("button[data-picture]")].filter((each) =>
    openers.has(each),
  );
}

/**
 * A thumbnail that opens large, from where the person goes on to the pictures before and after it
 * as they stand on the page. `steps` is null for a picture that is the only one there.
 */
export function usePictureSteps() {
  const thumbnail = useRef<HTMLButtonElement>(null);
  const [shown, setShown] = useState<{ at: number; count: number; stepped: Step | 0 } | null>(null);
  const show = useCallback((stepped: Step | 0) => {
    if (!thumbnail.current) return;
    const all = around(thumbnail.current);
    setShown({ at: all.indexOf(thumbnail.current) + 1, count: all.length, stepped });
  }, []);
  useLayoutEffect(() => {
    const button = thumbnail.current;
    if (!button) return;
    openers.set(button, show);
    return () => void openers.delete(button);
  }, [show]);
  const go = useCallback((step: Step) => {
    if (!thumbnail.current) return;
    // Read anew: a reply may have brought another picture since this one opened.
    const all = around(thumbnail.current);
    const next = all[all.indexOf(thumbnail.current) + step];
    if (!next) return;
    setShown(null);
    openers.get(next)?.(step);
    next.scrollIntoView({ block: "nearest" });
  }, []);
  const steps = useMemo<PictureSteps | null>(
    () => (shown && shown.count > 1 ? { ...shown, thumbnail, go } : null),
    [shown, go],
  );
  return {
    thumbnail,
    full: shown !== null,
    open: useCallback(() => show(0), [show]),
    close: useCallback(() => setShown(null), []),
    steps,
  };
}
