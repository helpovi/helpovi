import type { FlashListRef } from "@shopify/flash-list";
import {
  createContext,
  type ReactNode,
  type RefObject,
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { View } from "react-native";

/** How much of a card has to show, in points, to count as in view. */
const IN_VIEW = 56;
/** How long a scroll goes on before the cards are measured again. */
const LOOK_MS = 150;
/** The room left over a card that is brought into view. */
export const ABOVE_CARD = 16;

type Place = (id: string, view: View | null) => void;

/** Where the open asks of a conversation tell its list which view they stand in. */
export const AskPlaces = createContext<Place | null>(null);

/** Around an open ask's card, so that its conversation knows when it is out of view. */
export function AskPlace({ id, children }: { id: string; children: ReactNode }) {
  const place = use(AskPlaces);
  const ref = useCallback(
    (view: View | null) => {
      place?.(id, view);
    },
    [place, id],
  );
  return (
    <View ref={ref} collapsable={false}>
      {children}
    </View>
  );
}

/** Where a view stands in the window. */
export const frameOf = (view: Pick<View, "measureInWindow">) =>
  new Promise<{ top: number; height: number }>((resolve) => {
    view.measureInWindow((_x, top, _width, height) => resolve({ top, height }));
  });

/**
 * The first of a conversation's open asks (`waiting`, in order) that is out of view, told through
 * `onAway`; `show` brings it back. The list drops a row far from the reader, so an ask with no view
 * is out of view, and `rowOf` names the row that draws it.
 */
export function useAskAway<T>({
  list,
  box,
  waiting,
  rowOf,
  leave,
  onAway,
}: {
  list: RefObject<FlashListRef<T> | null>;
  box: RefObject<View | null>;
  waiting: readonly string[];
  rowOf?: (id: string) => number;
  /** Stops following the end. */
  leave: () => void;
  onAway: (id: string | null) => void;
}) {
  const views = useRef(new Map<string, View>());
  const [away, setAway] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const key = waiting.join("\n");

  const look = useCallback(async () => {
    const ids = key ? key.split("\n") : [];
    if (ids.length === 0 || !box.current) return setAway(null);
    const frame = await frameOf(box.current);
    for (const id of ids) {
      const view = views.current.get(id);
      const card = view ? await frameOf(view) : null;
      const shown =
        card !== null &&
        Math.min(card.top + card.height, frame.top + frame.height) - Math.max(card.top, frame.top) >
          Math.min(IN_VIEW, card.height / 2);
      if (!shown) return setAway(id);
    }
    setAway(null);
  }, [box, key]);
  /** Looks once the cards or the scroll have settled for a moment. */
  const lookSoon = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => void look(), LOOK_MS);
  }, [look]);
  useEffect(() => {
    lookSoon();
    return () => clearTimeout(timer.current);
  }, [lookSoon]);
  useEffect(() => onAway(away), [away, onAway]);

  const place = useCallback<Place>(
    (id, view) => {
      if (view) views.current.set(id, view);
      else views.current.delete(id);
      lookSoon();
    },
    [lookSoon],
  );
  const show = useCallback(async () => {
    if (away === null) return;
    leave();
    const row = views.current.has(away) ? -1 : (rowOf?.(away) ?? -1);
    if (row !== -1) await list.current?.scrollToIndex({ index: row, animated: false });
    const view = views.current.get(away);
    if (!view || !box.current || !list.current) return;
    const [card, frame] = await Promise.all([frameOf(view), frameOf(box.current)]);
    list.current.scrollToOffset({
      offset: Math.max(
        0,
        list.current.getAbsoluteLastScrollOffset() + card.top - frame.top - ABOVE_CARD,
      ),
      animated: false,
    });
    lookSoon();
  }, [away, leave, rowOf, list, box, lookSoon]);
  return useMemo(() => ({ place, show, lookSoon }), [place, show, lookSoon]);
}
