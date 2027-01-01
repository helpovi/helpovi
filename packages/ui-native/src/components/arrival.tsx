import {
  type ComponentRef,
  createContext,
  type ReactNode,
  type RefObject,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { AccessibilityInfo, View } from "react-native";
import type { KeyboardAwareScrollViewRef } from "react-native-keyboard-controller";
import Animated, { FadeOut } from "react-native-reanimated";

/** How long the place stays lit. */
const LIT_MS = 2_000;
/** How long the page must stay still before another mark stands in for one it lacks. */
const QUIET_MS = 1_200;
/** After this the page has drawn what it will draw on its own. */
const GIVE_UP_MS = 15_000;

type Marks = readonly [string, ...string[]];
type Box = ComponentRef<typeof View>;
type Place = RefObject<Box | null>;

interface Arrivals {
  marks: Marks;
  lit: Place | null;
  /** Says that `place` holds the mark; returns what takes it back. */
  put: (mark: string, place: Place) => () => void;
}

const ArrivalsContext = createContext<Arrivals | null>(null);
const PlaceContext = createContext<Place | null>(null);

/** Finds the first mark the page draws, lights its place and keeps it in view while the page grows. */
function arrivalAt(
  [own, ...standIns]: Marks,
  center: (place: Place) => void,
  light: (place: Place | null) => void,
  onEnd: () => void,
) {
  const places = new Map<string, Place>();
  let lit: Place | null = null;
  let over = false;
  let quiet: ReturnType<typeof setTimeout> | undefined;
  let end: ReturnType<typeof setTimeout> | undefined;

  const stop = () => {
    over = true;
    clearTimeout(quiet);
    clearTimeout(end);
  };
  const finish = () => {
    stop();
    light(null);
    onEnd();
  };
  const show = (mark: string): boolean => {
    const place = places.get(mark);
    if (!place?.current) return false;
    lit = place;
    center(place);
    light(place);
    AccessibilityInfo.sendAccessibilityEvent(place.current, "focus");
    clearTimeout(quiet);
    clearTimeout(end);
    end = setTimeout(finish, LIT_MS);
    return true;
  };
  const look = () => {
    if (over) return;
    // Parts of the page that arrive above the place push it away.
    if (lit) center(lit);
    else {
      clearTimeout(quiet);
      if (!show(own)) quiet = setTimeout(() => [own, ...standIns].some(show), QUIET_MS);
    }
  };
  return {
    start: () => {
      over = false;
      end = setTimeout(finish, GIVE_UP_MS);
    },
    stop,
    look,
    /** Someone who carries on by themselves is not pulled back. */
    taken: () => {
      if (over) return;
      if (lit) over = true;
      else finish();
    },
    put: (mark: string, place: Place) => {
      places.set(mark, place);
      // One that takes the room of what stood there before does not change the page's size.
      requestAnimationFrame(look);
      return () => {
        if (places.get(mark) === place) places.delete(mark);
      };
    },
  };
}

/** The part of a page its address opens it on. */
export interface Arrival {
  /** The part's own mark, then those that stand for it while it is not drawn. */
  marks: Marks;
  /** Takes the part out of the address, so a page drawn again stays where the person is. */
  onEnd: () => void;
}

/** Scrolls a page opened on one of its parts there, and lights the part for a moment. */
export function useArrivals(opened: Arrival | undefined, top: number) {
  const scroll = useRef<KeyboardAwareScrollViewRef>(null);
  const content = useRef<Box>(null);
  const height = useRef(0);
  const [lit, setLit] = useState<Place | null>(null);
  const [arrival] = useState(() => {
    if (!opened) return null;
    const center = (place: Place) =>
      content.current?.measureInWindow((_left, start) =>
        place.current?.measureInWindow((_x, y, _width, tall) => {
          const room = Math.max(top + 8, (height.current - tall) / 2);
          scroll.current?.scrollTo({ y: Math.max(0, y - start + top - room), animated: false });
        }),
      );
    const { marks, onEnd } = opened;
    return { marks, ...arrivalAt(marks, center, setLit, onEnd) };
  });
  useEffect(() => {
    arrival?.start();
    return arrival?.stop;
  }, [arrival]);
  return {
    arrivals: arrival ? { marks: arrival.marks, lit, put: arrival.put } : null,
    content,
    /** What the page's scroll view takes. */
    follow: arrival
      ? {
          ref: scroll,
          onLayout: ({ nativeEvent }: { nativeEvent: { layout: { height: number } } }) => {
            height.current = nativeEvent.layout.height;
          },
          onContentSizeChange: arrival.look,
          onTouchStart: arrival.taken,
        }
      : {},
  };
}

export const ArrivalsProvider = ArrivalsContext.Provider;

/** Names a control by the mark an address can hold; its row or card is what the page opens on. */
export function useMark(mark: string | undefined): void {
  const place = useContext(PlaceContext);
  const arrivals = useContext(ArrivalsContext);
  const put = mark !== undefined && arrivals?.marks.includes(mark) ? arrivals.put : undefined;
  useEffect(
    () => (put && place && mark !== undefined ? put(mark, place) : undefined),
    [put, place, mark],
  );
}

interface LandingProps {
  /** The mark of this place itself; its controls name theirs. */
  mark?: string;
  /** Lit with the corners of a card instead of a row's. */
  card?: boolean;
  children: ReactNode;
}

/** A row or a card a page can open on. On any other page it is only what it holds. */
export function Landing(props: LandingProps) {
  return useContext(ArrivalsContext) ? <Spot {...props} /> : props.children;
}

function Spot({ mark, card = false, children }: LandingProps) {
  const place = useRef<Box>(null);
  const lit = useContext(ArrivalsContext)?.lit === place;
  return (
    <PlaceContext.Provider value={place}>
      <View ref={place} collapsable={false}>
        {children}
        {mark === undefined ? null : <Mark name={mark} />}
        {lit ? (
          <Animated.View
            exiting={FadeOut.duration(400)}
            pointerEvents="none"
            className="absolute inset-0"
          >
            <View className={`flex-1 bg-mark opacity-25 ${card ? "rounded-3xl" : ""}`} />
          </Animated.View>
        ) : null}
      </View>
    </PlaceContext.Provider>
  );
}

function Mark({ name }: { name: string }) {
  useMark(name);
  return null;
}
