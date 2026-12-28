import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Potvrdené",
  script: "Vykonané skriptom, služba nepotvrdila",
  unconfirmed: "Nepotvrdené",
  title: {
    proven: "Záznam ukazuje, že je to hotové",
    script: "Služba to nepotvrdila",
    unconfirmed: "Záznam to neukazuje",
  },
  explain: {
    proven: "Bot {{name}} vykonal tieto volania a všetky prešli.",
    script:
      "Bot {{name}} použil skript alebo webovú stránku. Prebehlo to, ale samotná služba neoznámila, že je to hotové.",
    unconfirmed: "Bot {{name}} tvrdí, že je to hotové, ale nestojí za tým žiadne úspešné volanie.",
  },
  said: "Čo hovorí {{name}}",
  open: "Otvoriť na {{site}}",
  number: "Číslo: {{number}}",
  check: "Skontrolovať",
  ask: "Pozri sa priamo v službe, či sa to naozaj urobilo, a povedz mi, čo zistíš. Nerob to znova, kým to nebudeš vedieť:\n\n{{words}}",
  nobodyChecked: "Toto nikto neskontroloval.",
};
