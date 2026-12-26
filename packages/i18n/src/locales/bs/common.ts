import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "Pokušaj ponovo",
  copyFailed: "Kopiranje nije uspjelo. Odaberite tekst i kopirajte ga sami.",
  loadFailed: "Dio ove stranice nije učitan.",
  refreshFailed: "Osvježavanje nije uspjelo. Ono što vidite možda nije najnovije.",
  ownerOnly: "Ovo može otvoriti samo vlasnik. Ako vam treba, zamolite vlasnika.",
  loading: "Učitavanje…",
  refreshing: "Stranica se ponovo učitava…",
  back: "Nazad",
  close: "Zatvori",
  fullScreen: "Cijeli ekran",
  search: "Pretraži",
  noMatch: "Nema rezultata za „{{query}}”.",
  serverDays: "Dani se ovdje računaju po satu servera ({{zone}}).",
  colour: {
    system: "Otvori birač boja",
    label: "Vlastita boja, kao hex ili rgb",
    placeholder: "Vlastita, npr. #0ea5e9",
    invalid: "Upišite boju kao #0ea5e9 ili rgb(14, 165, 233).",
  },
  time: {
    hour: "Sat",
    minute: "Minuta",
    half: "Prijepodne ili poslijepodne",
  },
  date: {
    previousMonth: "Prethodni mjesec",
    nextMonth: "Sljedeći mjesec",
  },
};
