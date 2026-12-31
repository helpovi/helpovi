import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "Erneut versuchen",
  copyFailed: "Kopieren hat nicht geklappt. Markiere den Text und kopiere ihn selbst.",
  loadFailed: "Ein Teil dieser Seite wurde nicht geladen.",
  refreshFailed: "Aktualisieren hat nicht geklappt. Was du siehst, ist vielleicht veraltet.",
  ownerOnly: "Das kann nur ein Admin öffnen. Frag einen, wenn du es brauchst.",
  loading: "Wird geladen…",
  refreshing: "Seite wird neu geladen…",
  back: "Zurück",
  previousPicture: "Vorheriges Bild",
  nextPicture: "Nächstes Bild",
  pictureOf: "{{at}} von {{count}}",
  close: "Schließen",
  fullScreen: "Vollbild",
  print: "Drucken oder als PDF speichern",
  search: "Suchen",
  noMatch: "Nichts gefunden für „{{query}}“",
  serverDays: "Die Tage hier richten sich nach der Uhr des Servers ({{zone}}).",
  colour: {
    system: "Farbauswahl öffnen",
    label: "Eigene Farbe, als Hex- oder RGB-Wert",
    placeholder: "Eigene, z. B. #0ea5e9",
    invalid: "Gib eine Farbe wie #0ea5e9 oder rgb(14, 165, 233) ein.",
  },
  time: {
    hour: "Stunde",
    minute: "Minute",
    half: "Vormittags oder nachmittags",
  },
  date: {
    previousMonth: "Vorheriger Monat",
    nextMonth: "Nächster Monat",
  },
};
