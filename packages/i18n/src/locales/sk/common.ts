import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "Skúsiť znova",
  copyFailed: "Nepodarilo sa skopírovať. Označte to a skopírujte sami.",
  loadFailed: "Časť tejto stránky sa nenačítala.",
  refreshFailed: "Nepodarilo sa obnoviť. To, čo vidíte, môže byť neaktuálne.",
  ownerOnly: "Toto môže otvoriť len vlastník. Ak to potrebujete, požiadajte ho.",
  loading: "Načítava sa…",
  refreshing: "Stránka sa načítava znova…",
  back: "Späť",
  previousPicture: "Predchádzajúci obrázok",
  nextPicture: "Ďalší obrázok",
  pictureOf: "{{at}} z {{count}}",
  close: "Zavrieť",
  fullScreen: "Celá obrazovka",
  print: "Vytlačiť alebo uložiť ako PDF",
  search: "Hľadať",
  noMatch: "Pre „{{query}}“ sa nič nenašlo",
  serverDays: "Dni sa tu počítajú podľa hodín servera ({{zone}}).",
  colour: {
    system: "Otvoriť výber farby",
    label: "Vlastná farba v zápise hex alebo rgb",
    placeholder: "Vlastná, napríklad #0ea5e9",
    invalid: "Farbu zapíšte ako #0ea5e9 alebo rgb(14, 165, 233).",
  },
  time: {
    hour: "Hodina",
    minute: "Minúta",
    half: "Dopoludnia alebo popoludní",
  },
  date: {
    previousMonth: "Predchádzajúci mesiac",
    nextMonth: "Nasledujúci mesiac",
  },
};
