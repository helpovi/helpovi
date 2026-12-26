import type { Translated } from "../../translation";

export const activity: Translated = {
  title: "Aktivität",
  intro: "Was deine Bots getan haben und wann.",
  views: "Was anzeigen",
  worked: {
    title: "Wer wann gearbeitet hat",
    period: "Zeitraum",
    day: "24 Stunden",
    week: "7 Tage",
    waits: "Wartet auf dich",
    waiting: "Warten auf dich",
    busy: "Beschäftigt",
    busyNote:
      "„Beschäftigt“ ist Arbeit, die du nicht öffnen kannst, etwa der Chat einer anderen Person.",
    runs: "{{name}}, {{count}}-mal",
    several_one: "Eine Arbeit",
    several_other: "{{count}} Arbeiten",
    kinds: {
      cards: "Aufgaben",
      routines: "Routinen",
      chats: "Chats",
      busy: "Beschäftigt",
    },
    empty: "In diesem Zeitraum hat kein Bot gearbeitet.",
    loadFailed: "Wer wann gearbeitet hat, kann gerade nicht geladen werden.",
  },
  between: {
    title: "Zwischen Bots",
    intro_one: "Was deine Bots sich im letzten Tag gefragt haben.",
    intro_other: "Was deine Bots sich in den letzten {{count}} Tagen gefragt haben.",
    empty: "In letzter Zeit hat kein Bot einen anderen etwas gefragt.",
    loadFailed: "Was deine Bots sich gefragt haben, kann gerade nicht geladen werden.",
    unread: "Gerade nicht lesbar: {{names}}. Deshalb kann etwas fehlen.",
    earlier: "Frühere anzeigen",
    forCard: "Für „{{title}}“",
    answer: "Antwort von {{name}}",
    why: "Warum es keine Antwort gibt",
    line: {
      answered: "{{from}} hat {{to}} gefragt",
      waiting: "{{from}} wartet auf {{to}}",
      elsewhere: "{{from}} hat {{to}} gefragt",
      failed: "{{from}} hat keine Antwort von {{to}} bekommen",
      told: "{{from}} hat an {{to}} geschrieben",
    },
    note: {
      waiting: "Noch keine Antwort.",
      elsewhere: "Die Antwort kam später, im Chat von {{to}}.",
      failed: "Die Frage endete ohne Antwort.",
      told: "Es wurde keine Antwort verlangt.",
    },
  },
};
