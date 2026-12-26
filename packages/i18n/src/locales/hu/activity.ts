import type { Translated } from "../../translation";

export const activity: Translated = {
  title: "Tevékenység",
  intro: "Mit csináltak a Botjaid, és mikor.",
  views: "Mi jelenjen meg",
  worked: {
    title: "Ki mikor dolgozott",
    period: "Időszak",
    day: "24 óra",
    week: "7 nap",
    waits: "Rád vár",
    waiting: "Rád vár",
    busy: "Elfoglalt",
    busyNote:
      "Az „Elfoglalt” olyan munka, amelyet nem nyithatsz meg, például valaki más csevegése.",
    runs: "{{name}}, {{count}} alkalommal",
    several_one: "Egy munka",
    several_other: "{{count}} munka",
    kinds: {
      cards: "Feladatok",
      routines: "Rutinok",
      chats: "Csevegések",
      busy: "Elfoglalt",
    },
    empty: "Ebben az időszakban egy Bot sem dolgozott.",
    loadFailed: "Most nem tölthető be, ki mikor dolgozott.",
  },
  between: {
    title: "Botok között",
    intro_one: "Amit a Botjaid az elmúlt napban kérdeztek egymástól.",
    intro_other: "Amit a Botjaid az elmúlt {{count}} napban kérdeztek egymástól.",
    empty: "Mostanában egyik Bot sem kérdezett semmit a másiktól.",
    loadFailed: "Most nem tölthető be, mit kérdeztek egymástól a Botjaid.",
    unread: "{{names}}: most nem olvasható, ezért valami hiányozhat.",
    earlier: "Korábbiak megjelenítése",
    forCard: "Ehhez: „{{title}}”",
    answer: "Válaszolt: {{name}}",
    why: "Miért nincs válasz",
    line: {
      answered: "{{from}} megkérdezte {{to}} Botot",
      waiting: "{{from}} {{to}} Botra vár",
      elsewhere: "{{from}} megkérdezte {{to}} Botot",
      failed: "{{from}} nem kapott választ {{to}} Bottól",
      told: "{{from}} írt {{to}} Botnak",
    },
    note: {
      waiting: "Még nincs válasz.",
      elsewhere: "A válasz később érkezett, {{to}} csevegésében.",
      failed: "A kérdés válasz nélkül zárult le.",
      told: "Nem kért választ.",
    },
  },
};
