import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "Yritä uudelleen",
  copyFailed: "Kopiointi ei onnistunut. Valitse teksti ja kopioi se itse.",
  loadFailed: "Osaa sivusta ei voitu ladata.",
  refreshFailed: "Päivitys ei onnistunut. Näkemäsi voi olla vanhentunutta.",
  ownerOnly: "Vain omistaja voi avata tämän. Jos tarvitset sitä, pyydä omistajalta.",
  loading: "Ladataan…",
  refreshing: "Ladataan sivua uudelleen…",
  back: "Takaisin",
  previousPicture: "Edellinen kuva",
  nextPicture: "Seuraava kuva",
  pictureOf: "{{at}} / {{count}}",
  close: "Sulje",
  fullScreen: "Koko näyttö",
  print: "Tulosta tai tallenna PDF-tiedostona",
  search: "Hae",
  noMatch: "Ei tuloksia haulle ”{{query}}”",
  serverDays: "Päivät lasketaan tässä palvelimen ajan mukaan ({{zone}}).",
  colour: {
    system: "Avaa värivalitsin",
    label: "Oma väri hex- tai rgb-muodossa",
    placeholder: "Oma, kuten #0ea5e9",
    invalid: "Kirjoita väri muodossa #0ea5e9 tai rgb(14, 165, 233).",
  },
  time: {
    hour: "Tunnit",
    minute: "Minuutit",
    half: "AP tai IP",
  },
  date: {
    previousMonth: "Edellinen kuukausi",
    nextMonth: "Seuraava kuukausi",
  },
};
