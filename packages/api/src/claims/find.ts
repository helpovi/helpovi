import type { ClaimKind } from "../schemas/claims";
import { foldText } from "../schemas/fold-text";

// The sentences of a Bot's text in which it may say that it did something with an outside or lasting
// effect, in English and Turkish. A pattern only picks sentences to compare with the calls: what
// cannot be told from the words alone is asked (`desk.ts`), and a miss leaves a text unmarked.

export interface Sentence {
  kind: ClaimKind;
  words: string;
  /** The Bot speaks of itself, and not of something that "was sent" by whoever. */
  own: boolean;
}

/** The first kind that fits stands for the sentence; a change is the weakest of them. */
const ENGLISH: readonly [ClaimKind, string][] = [
  ["sent", "sent|emailed|mailed|texted|messaged|forwarded|replied|notified|invited"],
  ["published", "published|posted|tweeted|reposted"],
  ["booked", "booked|reserved"],
  ["paid", "paid|ordered|purchased|bought|refunded"],
  ["scheduled", "scheduled|rescheduled|set up"],
  ["handed", "handed|assigned|delegated"],
  [
    "changed",
    "saved|updated|changed|created|added|deleted|removed|cancell?ed|uploaded|renamed|moved|merged",
  ],
];

/** Folded to plain letters: what the Bot says of itself, then what it says was done. */
const TURKISH: readonly [ClaimKind, string, string][] = [
  [
    "sent",
    "gonderdi[mk]|yolladi[mk]|iletti[mk]|yanitladi[mk]|cevapladi[mk]|davet etti[mk]|bilgilendirdi[mk]|haber verdi[mk]|(?:e-?posta|mail|mesaj|sms)\\w* atti[mk]",
    "gonderildi|yollandi|iletildi|yanitlandi|cevaplandi|davet edildi|bilgilendirildi|haber verildi|(?:e-?posta|mail|mesaj|sms)\\w* atildi",
  ],
  [
    "published",
    "yayinladi[mk]|yayimladi[mk]|paylasti[mk]|yayina aldi[mk]",
    "yayinlandi|yayimlandi|paylasildi|yayina alindi",
  ],
  [
    "booked",
    "ayirtti[mk]|rezerve etti[mk]|(?:rezervasyon|randevu|bilet)\\w* (?:yapti|aldi|olusturdu|ayarladi)[mk]",
    "ayirtildi|rezerve edildi|(?:rezervasyon|randevu|bilet)\\w* (?:yapildi|alindi|olusturuldu|ayarlandi)",
  ],
  [
    "paid",
    "odedi[mk]|odeme\\w* yapti[mk]|satin aldi[mk]|siparis\\w* (?:verdi|etti)[mk]|iade etti[mk]",
    "odendi|odeme\\w* yapildi|satin alindi|siparis\\w* (?:verildi|edildi)|iade edildi",
  ],
  [
    "scheduled",
    "planladi[mk]|zamanladi[mk]|kurdu[mk]|ayarladi[mk]|takvim\\w* ekledi[mk]",
    "planlandi|zamanlandi|kuruldu|ayarlandi|takvim\\w* eklendi",
  ],
  [
    "handed",
    "devretti[mk]|atadi[mk]|gorevlendirdi[mk]|aktardi[mk]|(?:gorev|is|kart)\\w* verdi[mk]",
    "devredildi|atandi|gorevlendirildi|aktarildi|(?:gorev|is|kart)\\w* verildi",
  ],
  [
    "changed",
    "guncelledi[mk]|degistirdi[mk]|kaydetti[mk]|ekledi[mk]|sildi[mk]|kaldirdi[mk]|olusturdu[mk]|yukledi[mk]|tasidi[mk]|iptal etti[mk]",
    "guncellendi|degistirildi|kaydedildi|eklendi|silindi|kaldirildi|olusturuldu|yuklendi|tasindi|iptal edildi",
  ],
];

/** A participle straight after one of these describes a thing: "the updated file". */
const NOT_A_THING =
  "(?<!\\b(?:the|an?|this|that|these|those|your|my|our|his|her|their|its|any|all|new|each|every)\\s)";

const english = ENGLISH.map(([kind, verbs]) => ({
  kind,
  own: new RegExp(
    `(?:\\b(?:i|we)\\b(?:'ve\\b)?[^.;:]{0,70}?\\b${NOT_A_THING}(?:${verbs})\\b)|^(?:done[,:]? )?(?:also |then |just |already )?(?:${verbs})\\b`,
  ),
  told: new RegExp(
    `\\b(?:is|are|was|were|has|have|been|got) (?:now |already |just |been )*(?:${verbs})\\b|^(?:[\\w-]+ ){1,5}${NOT_A_THING}(?:${verbs})(?= (?:to|for|on|at|in|with|successfully)\\b|[.!]?$)`,
  ),
}));
const turkish = TURKISH.map(([kind, own, told]) => ({
  kind,
  own: new RegExp(`\\b(?:${own})\\b`),
  told: new RegExp(`\\b(?:${told})\\b`),
}));

/** What did not happen, may happen, or happened before this work. */
const ENGLISH_OUT =
  /n't\b|\b(?:not|never|nothing|nobody|no one|unable|failed|without|will|would|can|could|should|shall|may|might|must|if|once|unless|before|until|going to|want|let me|ready to|to be|yesterday|last (?:week|month|year|time|night)|ago|earlier|previously)\b/;
const TURKISH_OUT =
  /\b(?:degil|mi|mu|eger|olsaydi|dun|gecen|gecmiste|onceki|daha once|istersen\w*|isterseniz)\b/;

const WORDS_MAX = 300;

/** The text as lines of plain sentences, without code, quoted words and tables. */
function sentencesOf(text: string): string[] {
  return text
    .replace(/```[\s\S]*?(?:```|$)/g, "\n")
    .split("\n")
    .filter((line) => !/^\s*(?:>|\||::)/.test(line))
    .flatMap((line) =>
      line
        .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
        .replace(/^\s*(?:#{1,6}\s+|[-*+•]\s+(?:\[[ xX]\]\s+)?|\d{1,2}[.)]\s+)/, "")
        .replace(/^[^\p{L}\p{N}"'`*_]+/u, "")
        .replace(/[*_`]{1,3}/g, "")
        .split(/(?<=[.!?…])\s+(?=\p{Lu}|["'“])/u),
    )
    .map((sentence) => sentence.trim())
    .filter(Boolean);
}

function read(sentence: string): Sentence | null {
  if (sentence.endsWith("?")) return null;
  const { folded } = foldText(sentence);
  const words =
    sentence.length > WORDS_MAX ? `${sentence.slice(0, WORDS_MAX - 1).trimEnd()}…` : sentence;
  for (const [patterns, out] of [
    [english, ENGLISH_OUT],
    [turkish, TURKISH_OUT],
  ] as const) {
    if (out.test(folded)) continue;
    const own = patterns.find((each) => each.own.test(folded));
    const told = own ? undefined : patterns.find((each) => each.told.test(folded));
    const found = own ?? told;
    if (found) return { kind: found.kind, words, own: own !== undefined };
  }
  return null;
}

/** The sentences that may claim something was done, in their order. */
export const claimSentences = (text: string): Sentence[] =>
  sentencesOf(text).flatMap((sentence) => read(sentence) ?? []);
