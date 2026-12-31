import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "Prøv igen",
  copyFailed: "Det kunne ikke kopieres. Marker det, og kopiér det selv.",
  loadFailed: "En del af siden kunne ikke hentes.",
  refreshFailed: "Der kunne ikke opdateres. Det, du ser, kan være forældet.",
  ownerOnly: "Kun en ejer kan åbne det her. Spørg en, hvis du har brug for det.",
  loading: "Indlæser…",
  refreshing: "Genindlæser siden…",
  back: "Tilbage",
  previousPicture: "Forrige billede",
  nextPicture: "Næste billede",
  pictureOf: "{{at}} af {{count}}",
  close: "Luk",
  fullScreen: "Fuld skærm",
  print: "Udskriv eller gem som PDF",
  search: "Søg",
  noMatch: "Ingen resultater for “{{query}}”",
  serverDays: "Dagene her følger serverens ur ({{zone}}).",
  colour: {
    system: "Åbn farvevælgeren",
    label: "Egen farve som hex eller rgb",
    placeholder: "Egen farve, f.eks. #0ea5e9",
    invalid: "Skriv en farve som #0ea5e9 eller rgb(14, 165, 233).",
  },
  time: {
    hour: "Time",
    minute: "Minut",
    half: "AM eller PM",
  },
  date: {
    previousMonth: "Forrige måned",
    nextMonth: "Næste måned",
  },
};
