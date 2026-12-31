import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "Poskusi znova",
  copyFailed: "Kopiranje ni uspelo. Izberite besedilo in ga kopirajte sami.",
  loadFailed: "Dela strani ni bilo mogoče naložiti.",
  refreshFailed: "Osvežitev ni uspela. Kar vidite, je morda zastarelo.",
  ownerOnly: "To lahko odpre samo lastnik. Če to potrebujete, ga prosite.",
  loading: "Nalaganje…",
  refreshing: "Vnovično nalaganje strani…",
  back: "Nazaj",
  previousPicture: "Prejšnja slika",
  nextPicture: "Naslednja slika",
  pictureOf: "{{at}} od {{count}}",
  close: "Zapri",
  fullScreen: "Celozaslonsko",
  print: "Natisni ali shrani kot PDF",
  search: "Iskanje",
  noMatch: "Ni zadetkov za »{{query}}«",
  serverDays: "Dnevi so prikazani po uri strežnika ({{zone}}).",
  colour: {
    system: "Odpri izbirnik barv",
    label: "Barva po meri v zapisu hex ali rgb",
    placeholder: "Po meri, npr. #0ea5e9",
    invalid: "Barvo zapišite kot #0ea5e9 ali rgb(14, 165, 233).",
  },
  time: {
    hour: "Ura",
    minute: "Minuta",
    half: "Dopoldne ali popoldne",
  },
  date: {
    previousMonth: "Prejšnji mesec",
    nextMonth: "Naslednji mesec",
  },
};
