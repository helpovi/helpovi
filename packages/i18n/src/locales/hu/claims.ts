import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Megerősítve",
  script: "Szkript végezte, a szolgáltatás nem erősítette meg",
  unconfirmed: "Nincs megerősítve",
  title: {
    proven: "A bejegyzés szerint megtörtént",
    script: "A szolgáltatás nem erősítette meg",
    unconfirmed: "A bejegyzés nem mutatja",
  },
  explain: {
    proven: "{{name}} indította ezeket a hívásokat, és mind sikerült.",
    script:
      "{{name}} szkriptet vagy weboldalt használt. Lefutott, de maga a szolgáltatás nem jelezte, hogy megtörtént.",
    unconfirmed: "{{name}} szerint ez megtörtént, de nincs mögötte sikeres hívás.",
  },
  said: "Amit {{name}} mondott",
  open: "Megnyitás itt: {{site}}",
  number: "Szám: {{number}}",
  check: "Ellenőrzés",
  ask: "Nézd meg magában a szolgáltatásban, hogy ez tényleg megtörtént-e, és mondd el, mit találsz. Amíg nem tudod, ne csináld meg újra:\n\n{{words}}",
  nobodyChecked: "Ezt senki nem ellenőrizte.",
};
