import { foldText } from "../schemas/fold-text";

/** A text's words of three letters and more, folded for comparing. */
export const foldedWords = (text: string): string[] =>
  foldText(text)
    .folded.split(/[^\p{L}\p{N}]+/u)
    .filter((word) => word.length >= 3);

/**
 * Whether two folded words are forms of one, as "renewal" and "renew" or "yenileme" and "yeniledik":
 * they begin alike for at least four letters and most of the shorter one.
 */
export function sameStem(a: string, b: string): boolean {
  if (a === b) return true;
  const shorter = Math.min(a.length, b.length);
  let alike = 0;
  while (alike < shorter && a[alike] === b[alike]) alike++;
  return alike >= 4 && alike >= shorter * 0.7;
}

/** One kind of question in words: the last ones of it, as their Bot asked them. */
export const kindWords = (titles: readonly string[]): string =>
  [...new Set(titles)].slice(0, 3).join(" · ").slice(0, 300);

/** The share of the longer question's words that two questions of one kind have in common. */
const KIND_SHARE = 0.6;

/**
 * Whether two questions ask the same thing of different cases, by their words alone. A number names
 * the case, so none counts, and one common word is too little to tell.
 */
export function sameKind(a: string, b: string): boolean {
  const wordsOf = (text: string) => [
    ...new Set(foldedWords(text).filter((word) => !/\p{N}/u.test(word))),
  ];
  const [one, other] = [wordsOf(a), wordsOf(b)];
  const [longer, shorter] = one.length >= other.length ? [one, other] : [other, one];
  const shared = longer.filter((word) => shorter.some((each) => sameStem(word, each))).length;
  return shared >= 2 && shared >= longer.length * KIND_SHARE;
}
