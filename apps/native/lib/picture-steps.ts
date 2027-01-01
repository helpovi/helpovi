import type { PanelFile } from "@helpovi/core/queries";
import { useNavigation } from "expo-router";
import {
  createContext,
  type ReactNode,
  type RefObject,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { View } from "react-native";

/** A picture of a conversation as its Bot's files know it, so a comment on it can name it. */
export interface ChatPicture {
  botId: string;
  file: PanelFile;
}

/** A picture as its thumbnail hands it to the screen it opens over. */
export interface StepPicture {
  /** A file on this phone, or an address of the server with the session's `headers`. */
  src: string;
  headers?: Record<string, string>;
  alt: string;
  name: string;
  download?: ReactNode;
  chat?: ChatPicture;
}

/** Where an open picture stands among those around it, and the way to the others. */
export interface PictureSteps {
  at: number;
  first: boolean;
  last: boolean;
  go: (step: -1 | 1) => void;
}

interface PictureRow<T> {
  all: T[];
  at: number;
}

/** The pictures one window shows, one at a time; `shown` is null while none is open. */
export function usePictureRow<T>() {
  const [row, show] = useState<PictureRow<T> | null>(null);
  const steps: PictureSteps | null =
    row && row.all.length > 1
      ? {
          at: row.at,
          first: row.at === 0,
          last: row.at === row.all.length - 1,
          go: (step) =>
            show((now) => (now && now.all[now.at + step] ? { ...now, at: now.at + step } : now)),
        }
      : null;
  return { shown: row?.all[row.at] ?? null, show, steps, close: () => show(null) };
}

/**
 * Opens a conversation's pictures in the window its screen holds, which also holds the field of a
 * comment: iOS shows no sheet of the screen over a window a message opened. Null on other pages.
 */
export const ChatPicturesContext = createContext<((row: PictureRow<ChatPicture>) => void) | null>(
  null,
);

interface Thumbnail {
  view: RefObject<View | null>;
  picture: StepPicture;
  /** Whether its page is the one on the screen; the pages under it stay drawn. */
  here: () => boolean;
}

const drawn = new Set<Thumbnail>();

const placeOf = ({ view }: Thumbnail) =>
  new Promise<{ x: number; y: number } | null>((done) => {
    if (view.current) view.current.measureInWindow((x, y) => done({ x, y }));
    else done(null);
  });

/** The pictures of the page on the screen, in the order they stand there. */
async function around(): Promise<Thumbnail[]> {
  const all = [...drawn].filter((each) => each.here());
  const placed = await Promise.all(
    all.map(async (thumbnail) => ({ thumbnail, place: await placeOf(thumbnail) })),
  );
  return placed
    .flatMap(({ thumbnail, place }) => (place ? [{ thumbnail, ...place }] : []))
    .toSorted((a, b) => a.y - b.y || a.x - b.x)
    .map(({ thumbnail }) => thumbnail);
}

/**
 * A thumbnail that opens over the screen, from where the person goes on to the pictures before and
 * after it. One window shows them all, because iOS cannot open one while another closes. A long
 * chat draws only what is near, so the others are those near the one that was pressed.
 */
export function usePictureSteps(picture: StepPicture) {
  const view = useRef<View>(null);
  const mine = useRef<Thumbnail | null>(null);
  const navigation = useNavigation();
  const inChat = useContext(ChatPicturesContext);
  const { shown, show, steps, close } = usePictureRow<StepPicture>();
  useEffect(() => {
    const thumbnail = { view, picture, here: () => navigation.isFocused() };
    mine.current = thumbnail;
    drawn.add(thumbnail);
    return () => void drawn.delete(thumbnail);
  }, [picture, navigation]);

  const open = () => {
    const { chat } = picture;
    if (inChat && chat) {
      void around().then((near) => {
        const all = near.filter((each) => each.picture.chat);
        const at = all.findIndex((each) => each === mine.current);
        inChat(
          at < 0
            ? { all: [chat], at: 0 }
            : { all: all.flatMap((each) => each.picture.chat ?? []), at },
        );
      });
      return;
    }
    show({ all: [picture], at: 0 });
    void around().then((all) => {
      const at = all.findIndex((each) => each === mine.current);
      if (at < 0) return;
      const pictures = all.map((each) => each.picture);
      show((now) => now && { all: pictures, at });
    });
  };
  return { view, shown, open, close, steps };
}
