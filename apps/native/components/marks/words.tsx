import { linesOf, type MarkPlace, wordsAround } from "@novogent/core";
import { usePlaceText } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { Text } from "@novogent/ui-native/components/text";
import { MOST_GROWTH } from "@novogent/ui-native/large-text";
import { MessageSquarePlus } from "lucide-react-native";
import { type ReactNode, useRef, useState } from "react";
import { Platform, TextInput, View } from "react-native";

import { CommentButton, type FileMarks, MarkList } from "./marking";

/** A field with more text than this holds the phone up, so the comment is on the whole file. */
const PICKED_FROM = 40_000;

interface Picked {
  words: string;
  place: MarkPlace;
}

/** The words of `text` between two marks as a comment names them, or the whole file for none. */
function pickedIn(text: string, start: number, end: number, own: boolean): Picked {
  const raw = text.slice(start, end);
  const words = raw.trim();
  if (!words) return { words: "", place: { kind: "file" } };
  const from = start + raw.length - raw.trimStart().length;
  const to = from + words.length;
  return {
    words,
    place: {
      kind: "words",
      around: wordsAround(text, from, to),
      lines: own ? linesOf(text, from, to) : null,
    },
  };
}

/** The file's text to pick words from, with the phone's own handles. */
function PickWords({
  text,
  own,
  open,
  onClose,
  onPick,
}: {
  text: string;
  own: boolean;
  open: boolean;
  onClose: () => void;
  onPick: (picked: Picked) => void;
}) {
  const { t } = useTranslation();
  const placeText = usePlaceText();
  const [range, setRange] = useState({ start: 0, end: 0 });
  const chosen = useRef<Picked | null>(null);
  const picked = pickedIn(text, range.start, range.end, own);
  return (
    <Sheet
      open={open}
      onClose={onClose}
      // The comment's own field opens in a sheet too, which iOS shows only once this one has left.
      onGone={() => {
        const pick = chosen.current;
        chosen.current = null;
        setRange({ start: 0, end: 0 });
        if (pick) onPick(pick);
      }}
      title={t("files.marks.comment")}
      footer={
        <Button
          testID="comment-selection"
          variant="primary"
          size="lg"
          icon={MessageSquarePlus}
          onPress={() => {
            chosen.current = picked;
            onClose();
          }}
        >
          {t("files.marks.commentOn", { place: placeText(picked.place) })}
        </Button>
      }
    >
      <View className="gap-2 px-5">
        <Text size="footnote" tone="ink-2">
          {t("files.marks.wordsHint")}
        </Text>
        <TextInput
          testID="file-words"
          maxFontSizeMultiplier={MOST_GROWTH}
          accessibilityLabel={t("files.marks.comment")}
          multiline
          scrollEnabled={false}
          // Android picks no words in a field that is off, so its keyboard and changes are.
          editable={Platform.OS === "android"}
          showSoftInputOnFocus={false}
          value={text}
          onSelectionChange={(event) => setRange(event.nativeEvent.selection)}
          className="rounded-xl bg-fill-1 px-3.5 py-3 font-regular text-subhead text-ink"
        />
      </View>
    </Sheet>
  );
}

/**
 * A text file's reader with its comments. `text` is what words are picked from, and `own` says that
 * it is the file's text as it is, so a place can name its lines.
 */
export function MarkedText({
  marks,
  text,
  own = true,
  children,
}: {
  marks: FileMarks | null;
  text: string;
  own?: boolean;
  children: ReactNode;
}) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  if (!marks) return children;
  const picks = text.trim() !== "" && text.length <= PICKED_FROM;
  return (
    <View className="gap-2">
      <View className="items-end">
        <CommentButton
          marks={marks}
          hint={t(picks ? "files.marks.wordsHint" : "files.marks.fileHint")}
          onPress={() => (picks ? setOpen(true) : void marks.add("", { kind: "file" }))}
        />
      </View>
      <MarkList marks={marks} />
      {children}
      {picks ? (
        <PickWords
          text={text}
          own={own}
          open={open}
          onClose={() => setOpen(false)}
          onPick={({ words, place }) => marks.add(words, place)}
        />
      ) : null}
    </View>
  );
}

/** A reader whose inside the phone draws on its own, with comments on the file as a whole. */
export function MarkedWhole({
  marks,
  place = { kind: "file" },
  children,
}: {
  marks: FileMarks | null;
  place?: MarkPlace;
  children: ReactNode;
}) {
  const { t } = useTranslation();
  if (!marks) return children;
  return (
    <View className="gap-2">
      <View className="items-end">
        <CommentButton
          marks={marks}
          hint={t("files.marks.fileHint")}
          onPress={() => void marks.add("", place)}
        />
      </View>
      <MarkList marks={marks} />
      {children}
    </View>
  );
}
