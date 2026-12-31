import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "Reîncearcă",
  copyFailed: "Nu s-a putut copia. Selectează textul și copiază-l tu.",
  loadFailed: "O parte din pagină nu s-a încărcat.",
  refreshFailed: "Nu s-a putut reîmprospăta. Ce vezi poate fi depășit.",
  ownerOnly: "Doar un proprietar poate deschide asta. Cere unuia, dacă ai nevoie.",
  loading: "Se încarcă…",
  refreshing: "Se reîncarcă pagina…",
  back: "Înapoi",
  previousPicture: "Imaginea anterioară",
  nextPicture: "Imaginea următoare",
  pictureOf: "{{at}} din {{count}}",
  close: "Închide",
  fullScreen: "Ecran complet",
  print: "Tipărește sau salvează ca PDF",
  search: "Caută",
  noMatch: "Niciun rezultat pentru „{{query}}”",
  serverDays: "Zilele de aici urmează ora serverului ({{zone}}).",
  colour: {
    system: "Deschide selectorul de culori",
    label: "Culoare personalizată, în format hex sau rgb",
    placeholder: "Personalizată, de exemplu #0ea5e9",
    invalid: "Scrie o culoare de forma #0ea5e9 sau rgb(14, 165, 233).",
  },
  time: {
    hour: "Ora",
    minute: "Minutul",
    half: "AM sau PM",
  },
  date: {
    previousMonth: "Luna anterioară",
    nextMonth: "Luna următoare",
  },
};
