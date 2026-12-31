import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "Proovi uuesti",
  copyFailed: "Kopeerida ei õnnestunud. Märgista see ja kopeeri ise.",
  loadFailed: "Osa sellest lehest jäi laadimata.",
  refreshFailed: "Uuesti laadimine ei õnnestunud. Näidatav võib olla aegunud.",
  ownerOnly: "Selle saab avada ainult omanik. Vajadusel küsi omanikult.",
  loading: "Laadimine…",
  refreshing: "Lehe uuesti laadimine…",
  back: "Tagasi",
  previousPicture: "Eelmine pilt",
  nextPicture: "Järgmine pilt",
  pictureOf: "{{at}} / {{count}}",
  close: "Sulge",
  fullScreen: "Täisekraan",
  print: "Prindi või salvesta PDF-ina",
  search: "Otsi",
  noMatch: "Otsingule „{{query}}“ ei leitud vasteid",
  serverDays: "Päevi arvestatakse siin serveri kella järgi ({{zone}}).",
  colour: {
    system: "Ava värvivalija",
    label: "Oma värv, hex- või rgb-kujul",
    placeholder: "Oma värv, nt #0ea5e9",
    invalid: "Kirjuta värv kujul #0ea5e9 või rgb(14, 165, 233).",
  },
  time: {
    hour: "Tund",
    minute: "Minut",
    half: "Enne või pärast lõunat",
  },
  date: {
    previousMonth: "Eelmine kuu",
    nextMonth: "Järgmine kuu",
  },
};
