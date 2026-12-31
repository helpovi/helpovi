import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "Újra",
  copyFailed: "Nem sikerült másolni. Jelöld ki, és másold ki te magad.",
  loadFailed: "Az oldal egy része nem töltődött be.",
  refreshFailed: "Nem sikerült frissíteni a nézetet. Lehet, hogy elavult, amit látsz.",
  ownerOnly: "Ezt csak egy tulajdonos nyithatja meg. Ha szükséged van rá, kérd meg valamelyiküket.",
  loading: "Betöltés…",
  refreshing: "Oldal újratöltése…",
  back: "Vissza",
  previousPicture: "Előző kép",
  nextPicture: "Következő kép",
  pictureOf: "{{at}} / {{count}}",
  close: "Bezárás",
  fullScreen: "Teljes képernyő",
  print: "Nyomtatás vagy mentés PDF-ként",
  search: "Keresés",
  noMatch: "Nincs találat erre: „{{query}}”.",
  serverDays: "Itt a napok a szerver idejét követik ({{zone}}).",
  colour: {
    system: "Színválasztó megnyitása",
    label: "Egyéni szín, hex vagy rgb formában",
    placeholder: "Egyéni, például #0ea5e9",
    invalid: "Írj be egy színt, például #0ea5e9 vagy rgb(14, 165, 233).",
  },
  time: {
    hour: "Óra",
    minute: "Perc",
    half: "Délelőtt vagy délután",
  },
  date: {
    previousMonth: "Előző hónap",
    nextMonth: "Következő hónap",
  },
};
