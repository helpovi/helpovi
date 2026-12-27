import {
  type DraftQuote,
  type FileMark,
  markedFileKey,
  type MarkedFile,
  type MarkPlace,
  type SentMark,
} from "@novogent/core";
import { usePlaceText } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button, IconButton } from "@novogent/ui-native/components/button";
import { Pressable } from "@novogent/ui-native/components/pressable";
import { Text } from "@novogent/ui-native/components/text";
import { MessageSquarePlus } from "lucide-react-native";
import { createContext, type ReactNode, useContext, useEffect, useMemo } from "react";
import { type StyleProp, View, type ViewStyle } from "react-native";

/** A comment's place a person asked to see: one of the message being written, or one that was sent. */
export interface ShownMark {
  id: string;
  number: number;
  words: string;
  mark: FileMark;
  /** Grows with each asking, so the same place comes into view again. */
  turn: number;
}

/**
 * The comments on files the message being written carries, as the open files read and add to them.
 * Null where no message takes any: a task's files, a file someone sent.
 */
export interface Marking {
  quotes: readonly DraftQuote[];
  shown: ShownMark | null;
  /** Adds a comment and opens its field; false when the message is full. */
  add: (words: string, mark: FileMark) => boolean;
  /** Opens the field of a comment whose place is on the screen. */
  open: (id: string) => void;
  /** Says that a comment's pin is drawn, so its field can open. */
  placed: (id: string) => void;
  /** Beside the Comment button: whom the comments go to, where the page does not say it. */
  target?: ReactNode;
}

export const MarkingContext = createContext<Marking | null>(null);

/** Opens the file of a comment in a sent message, at its place; null where the page cannot. */
export const SentMarkContext = createContext<((mark: SentMark) => void) | null>(null);

/** A file as its reader knows it, so a comment on it can name it and its version. */
export interface MarkableFile {
  file: MarkedFile;
  name: string;
  at: number | null;
  size: number | null;
}

/** A comment as the reader of its file draws it. */
export interface ViewMark {
  id: string;
  number: number;
  words: string;
  place: MarkPlace;
  /** From a message already sent: it is shown, not opened. */
  sent: boolean;
}

export interface FileMarks {
  marks: readonly ViewMark[];
  /** The place to bring into view, a new object each time it is asked for. */
  shown: ShownMark | null;
  add: (words: string, place: MarkPlace) => boolean;
  open: (id: string) => void;
  placed: (id: string) => void;
  target: ReactNode;
}

/** The comments on one open file, or null where files take none. */
export function useFileMarks(file: MarkableFile | null): FileMarks | null {
  const marking = useContext(MarkingContext);
  const key = file && markedFileKey(file.file);
  return useMemo(() => {
    if (!marking || !file) return null;
    const { quotes, add, open, placed, target } = marking;
    const shown =
      marking.shown && markedFileKey(marking.shown.mark.file) === key ? marking.shown : null;
    const marks = quotes.flatMap(({ id, text, mark }, index): ViewMark[] =>
      mark && markedFileKey(mark.file) === key
        ? [{ id, number: index + 1, words: text, place: mark.place, sent: false }]
        : [],
    );
    if (shown && !quotes.some(({ id }) => id === shown.id))
      marks.push({
        id: shown.id,
        number: shown.number,
        words: shown.words,
        place: shown.mark.place,
        sent: true,
      });
    return {
      marks,
      shown,
      add: (words, place) =>
        add(words || file.name, {
          file: file.file,
          name: file.name.slice(0, 255),
          version: { at: file.at, size: file.size },
          place,
        }),
      open,
      placed,
      target,
    };
  }, [marking, file, key]);
}

/**
 * The Comment button of an open file, the same in every reader: it marks at once what the reader can
 * tell (`onPress`), or turns the marking on and off (`pressed`).
 */
export function CommentButton({
  marks,
  hint,
  pressed,
  onPress,
  compact,
}: {
  marks: FileMarks;
  /** What a press marks in this kind of file. */
  hint: string;
  pressed?: boolean;
  onPress: () => void;
  compact?: boolean;
}) {
  const { t } = useTranslation();
  const shared = {
    testID: "comment",
    icon: MessageSquarePlus,
    accessibilityHint: hint,
    accessibilityState: pressed === undefined ? {} : { selected: pressed },
    onPress,
  };
  return (
    <View className="flex-row flex-wrap items-center gap-1.5">
      {marks.target}
      {compact ? (
        <IconButton
          {...shared}
          label={t("files.marks.comment")}
          variant={pressed ? "primary" : "filled"}
        />
      ) : (
        <Button {...shared} variant={pressed ? "primary" : "secondary"}>
          {t("files.marks.comment")}
        </Button>
      )}
    </View>
  );
}

/** A comment's number at its place, opening its field. */
export function MarkPin({
  mark,
  marks,
  style,
}: {
  mark: ViewMark;
  marks: FileMarks;
  style?: StyleProp<ViewStyle>;
}) {
  const { t } = useTranslation();
  const { placed } = marks;
  useEffect(() => placed(mark.id), [placed, mark.id]);
  const number = (
    <View className="size-6 items-center justify-center rounded-full rounded-es-none border-2 border-elevated bg-accent">
      <Text size="caption" tone="accent-ink" strong maxFontSizeMultiplier={1}>
        {String(mark.number)}
      </Text>
    </View>
  );
  if (mark.sent)
    return (
      <View
        testID={`sent-pin-${mark.number}`}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        pointerEvents="none"
        style={style}
      >
        {number}
      </View>
    );
  return (
    <View style={style}>
      <Pressable
        testID={`quote-pin-${mark.number}`}
        accessibilityLabel={t("files.marks.pin", { number: mark.number })}
        hitSlop={10}
        onPress={() => marks.open(mark.id)}
      >
        {number}
      </Pressable>
    </View>
  );
}

/** The pins of comments that stand for the whole of what is shown, on its upper edge. */
export function CornerPins({ marks, list }: { marks: FileMarks; list: readonly ViewMark[] }) {
  if (list.length === 0) return null;
  return (
    <View pointerEvents="box-none" className="absolute start-4 -top-3 z-10 flex-row gap-5">
      {list.map((mark) => (
        <MarkPin key={mark.id} mark={mark} marks={marks} />
      ))}
    </View>
  );
}

/**
 * The comments on a file whose text the phone draws without telling where a word stands: each is its
 * number, its place and its words, and opens its field. The web marks the words themselves.
 */
export function MarkList({ marks }: { marks: FileMarks }) {
  const { t } = useTranslation();
  const placeText = usePlaceText();
  if (marks.marks.length === 0) return null;
  return (
    <View accessibilityLabel={t("files.marks.sent")} className="gap-1.5">
      {marks.marks.map((mark) => (
        <View
          key={mark.id}
          className={`flex-row items-center gap-3 rounded-xl px-3 py-2.5 ${
            marks.shown?.id === mark.id ? "bg-accent-soft" : "bg-fill-1"
          }`}
        >
          <MarkPin mark={mark} marks={marks} />
          <View className="flex-1">
            <Text size="footnote" tone="ink-2">
              {placeText(mark.place)}
            </Text>
            {mark.place.kind === "words" || mark.place.kind === "cells" ? (
              <Text size="footnote" numberOfLines={2}>
                {mark.words}
              </Text>
            ) : null}
          </View>
        </View>
      ))}
    </View>
  );
}
