import { bySomeoneElse, type Reader, type TimelineEntry } from "./timeline.ts";

// The arrow keys in a message box bring back what the person sent before, as a terminal does.

/** A sent message standing in the box: its place in the list, newest first, and its words. */
export interface Recalled {
  at: number;
  text: string;
}

/** The words of sent messages, newest first; the same words in a row count once. */
export function sentWords(texts: readonly string[]): string[] {
  const sent: string[] = [];
  for (let index = texts.length - 1; index >= 0; index--) {
    const text = texts[index];
    if (text?.trim() && text !== sent.at(-1)) sent.push(text);
  }
  return sent;
}

/** The words the reader sent in a chat, newest first. */
export const sentInChat = (entries: readonly TimelineEntry[], reader: Reader | null): string[] =>
  sentWords(
    entries.flatMap((entry) =>
      entry.kind === "user" && !bySomeoneElse(entry.author, reader) ? [entry.text] : [],
    ),
  );

/**
 * What an arrow key puts in the box, or null when the key keeps its own meaning: the box holds words
 * of the person's own, or the caret stands inside what was brought back. Down from the newest one
 * leaves the box empty (`at` -1).
 */
export function recallSent(
  sent: readonly string[],
  box: { text: string; caret: number; recalled: Recalled | null },
  direction: "older" | "newer",
): Recalled | null {
  const { text, caret, recalled } = box;
  const standing = recalled !== null && text !== "" && recalled.text === text;
  if (text !== "" && !(standing && (caret === 0 || caret === text.length))) return null;
  // By its words, because a message sent or loaded meanwhile moves the places.
  const found = standing ? sent.indexOf(text, Math.max(0, recalled.at)) : -1;
  const at = standing && found === -1 ? recalled.at : found;
  if (direction === "newer" && !standing) return null;
  const next = direction === "older" ? at + 1 : at - 1;
  if (next < 0) return { at: -1, text: "" };
  const words = sent[next];
  return words === undefined ? null : { at: next, text: words };
}
