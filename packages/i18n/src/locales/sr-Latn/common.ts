import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "Pokušaj ponovo",
  copyFailed: "Kopiranje nije uspelo. Izaberite tekst i kopirajte ga sami.",
  loadFailed: "Deo ove stranice nije učitan.",
  refreshFailed: "Osvežavanje nije uspelo. Ono što vidite možda nije najnovije.",
  ownerOnly: "Ovo može da otvori samo vlasnik. Ako vam treba, zamolite vlasnika.",
  loading: "Učitava se…",
  refreshing: "Stranica se ponovo učitava…",
  back: "Nazad",
  previousPicture: "Prethodna slika",
  nextPicture: "Sledeća slika",
  pictureOf: "{{at}} od {{count}}",
  close: "Zatvori",
  fullScreen: "Ceo ekran",
  print: "Odštampaj ili sačuvaj kao PDF",
  search: "Pretraži",
  noMatch: "Nema rezultata za „{{query}}“",
  serverDays: "Dani se ovde računaju po satu servera ({{zone}}).",
  colour: {
    system: "Otvori birač boja",
    label: "Posebna boja, kao hex ili rgb",
    placeholder: "Posebna, npr. #0ea5e9",
    invalid: "Unesite boju kao #0ea5e9 ili rgb(14, 165, 233).",
  },
  time: {
    hour: "Sat",
    minute: "Minut",
    half: "Pre ili posle podne",
  },
  date: {
    previousMonth: "Prethodni mesec",
    nextMonth: "Sledeći mesec",
  },
};
