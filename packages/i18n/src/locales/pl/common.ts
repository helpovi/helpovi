import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "Spróbuj ponownie",
  copyFailed: "Nie udało się skopiować. Zaznacz i skopiuj samodzielnie.",
  loadFailed: "Nie udało się wczytać części tej strony.",
  refreshFailed: "Nie udało się odświeżyć. To, co widzisz, może być nieaktualne.",
  ownerOnly: "To może otworzyć tylko właściciel. Poproś go, jeśli tego potrzebujesz.",
  loading: "Wczytywanie…",
  refreshing: "Odświeżanie strony…",
  back: "Wstecz",
  previousPicture: "Poprzedni obraz",
  nextPicture: "Następny obraz",
  pictureOf: "{{at}} z {{count}}",
  close: "Zamknij",
  fullScreen: "Pełny ekran",
  print: "Drukuj lub zapisz jako PDF",
  search: "Szukaj",
  noMatch: "Brak wyników dla „{{query}}”",
  serverDays: "Dni liczone są tu według zegara serwera ({{zone}}).",
  colour: {
    system: "Otwórz próbnik kolorów",
    label: "Własny kolor, w zapisie hex lub rgb",
    placeholder: "Własny, np. #0ea5e9",
    invalid: "Wpisz kolor w zapisie #0ea5e9 lub rgb(14, 165, 233).",
  },
  time: {
    hour: "Godzina",
    minute: "Minuta",
    half: "AM lub PM",
  },
  date: {
    previousMonth: "Poprzedni miesiąc",
    nextMonth: "Następny miesiąc",
  },
};
