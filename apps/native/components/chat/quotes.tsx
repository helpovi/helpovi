import { MOST_GROWTH } from "@novogent/ui-native/large-text";
import {
  cutQuote,
  type DraftQuote,
  type FileMark,
  holdsWords,
  type MarkPlace,
  type MarkSending,
  MAX_QUOTES,
  nthOf,
  QUOTE_NOTE_CHARS,
  type SentMark,
  type SentThing,
  type WordsAround,
} from "@novogent/core";
import { useApi, useMarkChanges, usePlaceText } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button, IconButton } from "@novogent/ui-native/components/button";
import { Field } from "@novogent/ui-native/components/field";
import { Icon } from "@novogent/ui-native/components/icon";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { Text } from "@novogent/ui-native/components/text";
import {
  FileSearch,
  ListTodo,
  MessageCircleQuestion,
  TextQuote,
  Trash2,
  X,
} from "lucide-react-native";
import { type ReactNode, useCallback, useMemo, useRef, useState } from "react";
import { Platform, Pressable, TextInput, View } from "react-native";

import type { Marking, ShownMark } from "@/components/marks/marking";

import { THING_ICONS } from "./at-list";

/** Where quoted words stand: the reply's paragraph and which of the same words in it. */
export type QuoteSource = NonNullable<DraftQuote["from"]>;
/** A microphone that adds what it hears to the words being written. */
type Mic = (onText: (text: string) => void) => ReactNode;

/** Asks about words of a reply beside the running work. */
export interface Asking {
  send: (quote: DraftQuote, question: string) => void;
  mic?: Mic;
}

const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`.slice(0, 32);

const withHeard = (words: string, heard: string) =>
  words.trim() ? `${words.trimEnd()} ${heard}` : heard;

const asWritten = (text: string) => text;
/** The field of a comment stands in a sheet here, so it waits for no pin to stand beside. */
const placed = () => undefined;

/** A place whose words around it left out what a quote leaves out. */
function cleanPlace(place: MarkPlace, clean: (text: string) => string): MarkPlace {
  const both = ({ before, after }: WordsAround) => ({ before: clean(before), after: clean(after) });
  if (place.kind === "words") return { ...place, around: both(place.around) };
  if (place.kind === "page" && place.around) return { ...place, around: both(place.around) };
  return place;
}

/**
 * The passages of replies and the places in files a person comments on in their next message, and
 * what it names with "@": each stands as a chip in the message box. A quote's and a place's takes a
 * comment of its own, which is kept as it is typed.
 */
export function useQuotes({
  quotes,
  onQuotes,
  focus,
  clean = asWritten,
  onFile,
  mic,
}: {
  quotes: DraftQuote[];
  onQuotes: (change: (quotes: DraftQuote[]) => DraftQuote[]) => void;
  /** Puts the cursor back into the message box. */
  focus: () => void;
  /** What a quote leaves out of the words (a group's mentions). */
  clean?: (text: string) => string;
  /** Opens a commented file, whose reader brings the comment's place into view. */
  onFile?: (mark: FileMark) => void;
  mic?: Mic;
}): {
  add: (text: string, from?: QuoteSource) => void;
  /** Keeps something the words name with "@", once however often they do. */
  name: (thing: SentThing) => void;
  strip: ReactNode;
  surface: ReactNode;
  /** What the open files' readers read the comments from and add them to. */
  marking: Marking;
  /** Shows the place of a comment that was sent. */
  showSent: (mark: FileMark, sent: SentMark) => void;
} {
  const { t } = useTranslation();
  const { tell } = useApi();
  const placeText = usePlaceText();
  const changes = useMarkChanges(quotes);
  const [open, setOpen] = useState<string | null>(null);
  const [shown, setShown] = useState<ShownMark | null>(null);
  // The file a comment's sheet leads to opens once the sheet has left.
  const next = useRef<(() => void) | null>(null);
  const count = quotes.length;

  const show = useCallback(
    (at: Omit<ShownMark, "turn">) => {
      setShown((now) => ({ ...at, turn: (now?.turn ?? 0) + 1 }));
      onFile?.(at.mark);
    },
    [onFile],
  );
  const showSent = useCallback(
    (mark: FileMark, { number, words }: SentMark) =>
      show({ id: `sent-${number}`, number, words: words ?? "", mark }),
    [show],
  );
  const comment = useCallback(
    (words: string, mark: FileMark): boolean => {
      if (count >= MAX_QUOTES) {
        tell({ tone: "error", text: t("files.marks.tooMany", { count: MAX_QUOTES }) });
        return false;
      }
      const id = newId();
      const place = cleanPlace(mark.place, clean);
      onQuotes((all) => [
        ...all,
        {
          id,
          text: cutQuote(clean(words)) || mark.name,
          note: "",
          from: null,
          mark: { ...mark, place },
        },
      ]);
      setOpen(id);
      return true;
    },
    [count, onQuotes, clean, tell, t],
  );
  const marking = useMemo<Marking>(
    () => ({ quotes, shown, add: comment, open: setOpen, placed }),
    [quotes, shown, comment],
  );
  const name = useCallback(
    ({ label, ...thing }: SentThing) => {
      if (count >= MAX_QUOTES) {
        tell({ tone: "error", text: t("chat.quotes.tooMany", { count: MAX_QUOTES }) });
        return;
      }
      onQuotes((all) =>
        all.some((quote) => quote.thing?.kind === thing.kind && quote.thing.id === thing.id)
          ? all
          : [...all, { id: newId(), text: cutQuote(label), note: "", from: null, thing }],
      );
    },
    [count, onQuotes, tell, t],
  );

  const add = useCallback(
    (text: string, from?: QuoteSource) => {
      if (count >= MAX_QUOTES) {
        tell({ tone: "error", text: t("chat.quotes.tooMany", { count: MAX_QUOTES }) });
        return;
      }
      const words = cutQuote(clean(text));
      if (!words) return;
      onQuotes((all) => [...all, { id: newId(), text: words, note: "", from: from ?? null }]);
      focus();
    },
    [count, onQuotes, clean, focus, tell, t],
  );
  const remove = (id: string) => {
    onQuotes((all) => all.filter((quote) => quote.id !== id));
    setOpen((now) => (now === id ? null : now));
    setShown((now) => (now?.id === id ? null : now));
  };
  const note = (id: string, words: string) =>
    onQuotes((all) =>
      all.map((quote) =>
        quote.id === id ? { ...quote, note: words.slice(0, QUOTE_NOTE_CHARS) } : quote,
      ),
    );
  const openedAt = quotes.findIndex((quote) => quote.id === open);
  const opened = quotes[openedAt];
  const marked = opened?.mark;
  const openLabel = (quote: DraftQuote, index: number) =>
    quote.mark
      ? t("files.marks.open", {
          number: index + 1,
          name: quote.mark.name,
          place: placeText(quote.mark.place),
        })
      : t("chat.quotes.open", { number: index + 1, words: quote.text });

  const strip = count ? (
    <View
      accessibilityLabel={t(
        quotes.every((quote) => quote.thing) ? "chat.named.sent" : "chat.quotes.label",
      )}
      className="flex-row flex-wrap gap-2"
    >
      {quotes.map((quote, index) =>
        quote.thing ? (
          <View
            key={quote.id}
            testID={`thing-${quote.thing.kind}`}
            className="max-w-full flex-row items-center gap-2 rounded-xl bg-fill-1 ps-2.5"
          >
            <Icon icon={THING_ICONS[quote.thing.kind]} size={16} tone="ink-2" />
            <Text size="footnote" strong numberOfLines={1} className="max-w-56 shrink">
              {quote.text}
            </Text>
            <IconButton
              icon={X}
              label={t("chat.named.remove", { name: quote.text })}
              onPress={() => remove(quote.id)}
            />
          </View>
        ) : (
          <View key={quote.id} className="max-w-full flex-row items-center rounded-xl bg-fill-1">
            <Pressable
              testID={`quote-${index + 1}`}
              accessibilityRole="button"
              accessibilityLabel={openLabel(quote, index)}
              accessibilityValue={quote.note.trim() ? { text: quote.note } : undefined}
              onPress={() => setOpen(quote.id)}
              className="min-h-11 shrink flex-row items-center gap-2 py-1.5 ps-2.5 active:opacity-70"
            >
              <QuoteNumber number={index + 1} />
              {quote.mark ? (
                <MarkWords
                  name={quote.mark.name}
                  place={placeText(quote.mark.place)}
                  words={holdsWords(quote.mark.place) ? quote.text : null}
                  note={quote.note}
                  change={changes.get(quote.id)}
                  app={quote.mark.file.kind === "app"}
                />
              ) : (
                <View className="max-w-56 shrink">
                  <Text size="footnote" tone="ink-2" numberOfLines={1}>
                    {quote.text}
                  </Text>
                  {quote.note.trim() ? (
                    <Text size="footnote" strong numberOfLines={1}>
                      {quote.note}
                    </Text>
                  ) : null}
                </View>
              )}
            </Pressable>
            <IconButton
              icon={X}
              label={t(quote.mark ? "files.marks.remove" : "chat.quotes.remove", {
                number: index + 1,
              })}
              onPress={() => remove(quote.id)}
            />
          </View>
        ),
      )}
    </View>
  ) : null;

  const surface = (
    <Sheet
      open={opened !== undefined}
      onClose={() => setOpen(null)}
      onGone={() => {
        const then = next.current;
        next.current = null;
        then?.();
      }}
      title={marked ? t("files.marks.title", { name: marked.name }) : t("chat.quotes.comment")}
      action={
        opened ? (
          <>
            {marked && onFile ? (
              <IconButton
                testID="mark-open"
                icon={FileSearch}
                label={openLabel(opened, openedAt)}
                onPress={() => {
                  const { id, text } = opened;
                  next.current = () =>
                    show({ id, number: openedAt + 1, words: text, mark: marked });
                  setOpen(null);
                }}
              />
            ) : null}
            <IconButton
              icon={Trash2}
              label={t(marked ? "files.marks.drop" : "chat.quotes.drop")}
              onPress={() => remove(opened.id)}
            />
          </>
        ) : undefined
      }
      footer={
        <Button testID="quote-done" variant="primary" size="lg" onPress={() => setOpen(null)}>
          {t("chat.quotes.done")}
        </Button>
      }
    >
      {opened ? (
        <WordsForm
          words={
            marked && !holdsWords(marked.place)
              ? `${marked.name}, ${placeText(marked.place)}`
              : opened.text
          }
          value={opened.note}
          onValue={(words) => note(opened.id, words)}
          label={t(marked ? "files.marks.comment" : "chat.quotes.comment")}
          placeholder={t(marked ? "files.marks.placeholder" : "chat.quotes.placeholder")}
          maxLength={QUOTE_NOTE_CHARS}
          mic={mic?.((heard) => note(opened.id, withHeard(opened.note, heard)))}
        />
      ) : null}
    </Sheet>
  );
  return { add, name, strip, surface, marking, showSent };
}

/** What a chip says of a comment on a file: the file and the place, then the note or the words. */
function MarkWords({
  name,
  place,
  words,
  note,
  change,
  app,
}: {
  name: string;
  place: string;
  words: string | null;
  note: string;
  /** What became of the file since it was marked. */
  change?: MarkSending["change"];
  /** The comment is on a company app. */
  app: boolean;
}) {
  const { t } = useTranslation();
  const second = note.trim() || words;
  return (
    <View className="max-w-64 shrink">
      <View className="flex-row gap-1.5">
        <Text size="footnote" tone="ink-2" numberOfLines={1} className="shrink">
          {name}
        </Text>
        <Text size="footnote" tone="ink-2" numberOfLines={1}>
          {place}
        </Text>
      </View>
      {second ? (
        <Text size="footnote" strong={note.trim() !== ""} numberOfLines={1}>
          {second}
        </Text>
      ) : null}
      {change ? (
        <Text testID={`mark-${change}`} size="caption" tone="warning">
          {change === "gone"
            ? t(app ? "files.marks.appGone" : "files.marks.gone")
            : t(app ? "files.marks.appChanged" : "files.marks.changed")}
        </Text>
      ) : null}
    </View>
  );
}

function QuoteNumber({ number }: { number: number }) {
  return (
    <View className="size-5 items-center justify-center rounded-full bg-accent">
      <Text size="caption" tone="accent-ink" strong maxFontSizeMultiplier={1.2}>
        {String(number)}
      </Text>
    </View>
  );
}

/** Words about quoted words: the quote, the field and a microphone. */
function WordsForm({
  words,
  value,
  onValue,
  label,
  placeholder,
  maxLength,
  mic,
}: {
  words: string;
  value: string;
  onValue: (value: string) => void;
  label: string;
  placeholder: string;
  maxLength?: number;
  mic: ReactNode;
}) {
  return (
    <View className="gap-3 px-5">
      <View className="border-s-2 border-line-strong ps-3">
        <Text size="subhead" tone="ink-2" numberOfLines={4}>
          {words}
        </Text>
      </View>
      <Field
        testID="quote-words"
        label={label}
        value={value}
        onChangeText={onValue}
        placeholder={placeholder}
        maxLength={maxLength}
        multiline
        autoFocus
      />
      {mic ? <View className="self-end">{mic}</View> : null}
    </View>
  );
}

/**
 * A reply's words to pick from, opened by a held press on it: the picked ones are quoted in the
 * next message, asked about beside the running work, or copied with the phone's own menu.
 */
export function SelectWords({
  id,
  text,
  open,
  onClose,
  onQuote,
  asking,
  onTask,
}: {
  /** The reply's paragraph, by which a quote finds its words again. */
  id: string;
  text: string;
  open: boolean;
  onClose: () => void;
  onQuote: (text: string, from: QuoteSource) => void;
  asking?: Asking;
  /** Makes the words a task; absent where the person gives none. */
  onTask?: (text: string) => void;
}) {
  const { t } = useTranslation();
  // What opens another sheet waits until this one has left.
  const next = useRef<(() => void) | null>(null);
  const [range, setRange] = useState({ start: 0, end: 0 });
  const [asked, setAsked] = useState<{ quote: DraftQuote; question: string } | null>(null);
  const picked = text.slice(range.start, range.end).trim();
  const from = (): QuoteSource => ({
    id,
    nth: nthOf(text, cutQuote(picked), text.slice(0, range.start)),
  });
  const close = () => {
    onClose();
    setRange({ start: 0, end: 0 });
    setAsked(null);
  };
  return (
    <Sheet
      open={open}
      onClose={close}
      onGone={() => {
        const then = next.current;
        next.current = null;
        then?.();
      }}
      title={asked ? t("chat.quotes.ask") : t("phone.chat.select")}
      footer={
        asked ? (
          <Button
            testID="ask-aside"
            variant="primary"
            size="lg"
            disabled={!asked.question.trim()}
            onPress={() => {
              asking?.send(asked.quote, asked.question.trim());
              close();
            }}
          >
            {t("chat.quotes.send")}
          </Button>
        ) : (
          <View className="gap-2">
            <Button
              testID="quote-selected"
              variant="primary"
              size="lg"
              icon={TextQuote}
              disabled={!picked}
              onPress={() => {
                const place = from();
                close();
                onQuote(picked, place);
              }}
            >
              {t("chat.actions.quote")}
            </Button>
            {asking ? (
              <Button
                testID="ask-selected"
                size="lg"
                icon={MessageCircleQuestion}
                disabled={!picked}
                onPress={() =>
                  setAsked({
                    quote: { id: "aside", text: cutQuote(picked), note: "", from: from() },
                    question: "",
                  })
                }
              >
                {t("chat.quotes.ask")}
              </Button>
            ) : null}
            {onTask ? (
              <Button
                testID="task-selection"
                size="lg"
                icon={ListTodo}
                disabled={!picked}
                onPress={() => {
                  next.current = () => onTask(picked);
                  close();
                }}
              >
                {t("chat.take.passage")}
              </Button>
            ) : null}
          </View>
        )
      }
    >
      {asked ? (
        <WordsForm
          words={asked.quote.text}
          value={asked.question}
          onValue={(question) => setAsked({ ...asked, question })}
          label={t("chat.quotes.ask")}
          placeholder={t("chat.quotes.askPlaceholder")}
          mic={asking?.mic?.((heard) =>
            setAsked((now) => now && { ...now, question: withHeard(now.question, heard) }),
          )}
        />
      ) : (
        <View className="gap-2 px-5">
          <Text size="footnote" tone="ink-2">
            {t("phone.chat.selectHint")}
          </Text>
          <TextInput
            maxFontSizeMultiplier={MOST_GROWTH}
            testID="reply-words"
            accessibilityLabel={t("phone.chat.select")}
            multiline
            scrollEnabled={false}
            // Android picks no words in a field that is off, so its keyboard and changes are.
            editable={Platform.OS === "android"}
            showSoftInputOnFocus={false}
            value={text}
            onSelectionChange={(event) => setRange(event.nativeEvent.selection)}
            className="rounded-xl bg-fill-1 px-3.5 py-3 font-regular text-body text-ink"
          />
        </View>
      )}
    </Sheet>
  );
}
