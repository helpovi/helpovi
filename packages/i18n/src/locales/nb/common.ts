import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "Prøv igjen",
  copyFailed: "Kunne ikke kopiere. Merk det og kopier selv.",
  loadFailed: "Deler av denne siden ble ikke lastet inn.",
  refreshFailed: "Kunne ikke laste inn på nytt. Det du ser, kan være utdatert.",
  ownerOnly: "Bare en eier kan åpne dette. Spør en hvis du trenger det.",
  loading: "Laster inn…",
  refreshing: "Laster inn siden på nytt…",
  back: "Tilbake",
  previousPicture: "Forrige bilde",
  nextPicture: "Neste bilde",
  pictureOf: "{{at}} av {{count}}",
  close: "Lukk",
  fullScreen: "Fullskjerm",
  print: "Skriv ut eller lagre som PDF",
  search: "Søk",
  noMatch: "Ingen treff på «{{query}}»",
  serverDays: "Dagene her følger klokken på serveren ({{zone}}).",
  colour: {
    system: "Åpne fargevelgeren",
    label: "Egen farge, som hex eller rgb",
    placeholder: "Egen, f.eks. #0ea5e9",
    invalid: "Skriv en farge som #0ea5e9 eller rgb(14, 165, 233).",
  },
  time: {
    hour: "Time",
    minute: "Minutt",
    half: "AM eller PM",
  },
  date: {
    previousMonth: "Forrige måned",
    nextMonth: "Neste måned",
  },
};
