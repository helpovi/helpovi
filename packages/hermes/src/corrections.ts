/** What Hermes puts between corrections it takes into a turn at once (`_redirect_text`). */
export const NEXT_CORRECTION = "\n\n[Additional user correction]\n";
/** Words that join between two steps wait in one buffer, one below the other (`_set_steer_parts`). */
const NEXT_STEER = "\n";
/** The marker Hermes stores such words in (`format_steer_marker`), found by its fixed beginning. */
const STEER_ROW = /^\[OUT-OF-BAND USER MESSAGE[^\n]*\]\n([\s\S]*)\n\[\/OUT-OF-BAND USER MESSAGE\]$/;
/** The note Hermes puts before the words for each picture that came with them (`steer_media_text`). */
const PICTURE_NOTE =
  /\[The user attached an image with this message\. It is saved at: [^\n]* instead of asking the user to describe it\.\](?:\n\n)?/g;

/** Words a person changed a running turn with, as they were handed to Hermes. */
export interface SaidIntoTurn {
  author: string;
  text: string;
}

/**
 * The one person who wrote a stored row of words that joined a running turn. Null unless `said`
 * accounts for all of it, and when more than one person may have written it.
 */
export function correctionAuthor(row: string, said: readonly SaidIntoTurn[]): string | null {
  const text = row.trim();
  const words = (STEER_ROW.exec(text)?.[1] ?? text).replace(PICTURE_NOTE, "").trim();
  const read = new Map<number, ReadonlySet<string>>();
  // Everyone who may have written `words` from `at` on; nobody when a part of it is not theirs.
  const writers = (at: number): ReadonlySet<string> => {
    const known = read.get(at);
    if (known) return known;
    const found = new Set<string>();
    for (const { author, text: part } of said) {
      if (part === "" || !words.startsWith(part, at)) continue;
      const end = at + part.length;
      if (end === words.length) found.add(author);
      for (const next of [NEXT_CORRECTION, NEXT_STEER]) {
        if (!words.startsWith(next, end)) continue;
        const rest = writers(end + next.length);
        if (rest.size > 0) for (const each of [author, ...rest]) found.add(each);
      }
    }
    read.set(at, found);
    return found;
  };
  const [author, ...others] = writers(0);
  return author !== undefined && others.length === 0 ? author : null;
}
