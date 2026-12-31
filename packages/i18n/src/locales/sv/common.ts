import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "Försök igen",
  copyFailed: "Det gick inte att kopiera. Markera och kopiera själv.",
  loadFailed: "En del av sidan kunde inte laddas.",
  refreshFailed: "Det gick inte att uppdatera. Det du ser kan vara inaktuellt.",
  ownerOnly: "Bara en ägare kan öppna det här. Fråga en om du behöver det.",
  loading: "Laddar…",
  refreshing: "Laddar om sidan…",
  back: "Tillbaka",
  previousPicture: "Föregående bild",
  nextPicture: "Nästa bild",
  pictureOf: "{{at}} av {{count}}",
  close: "Stäng",
  fullScreen: "Helskärm",
  print: "Skriv ut eller spara som PDF",
  search: "Sök",
  noMatch: "Inga träffar på ”{{query}}”",
  serverDays: "Dagarna här följer serverns klocka ({{zone}}).",
  colour: {
    system: "Öppna färgväljaren",
    label: "Egen färg, som hex eller rgb",
    placeholder: "Egen, t.ex. #0ea5e9",
    invalid: "Skriv en färg som #0ea5e9 eller rgb(14, 165, 233).",
  },
  time: {
    hour: "Timme",
    minute: "Minut",
    half: "Förmiddag eller eftermiddag",
  },
  date: {
    previousMonth: "Föregående månad",
    nextMonth: "Nästa månad",
  },
};
