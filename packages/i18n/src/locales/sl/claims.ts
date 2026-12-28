import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Potrjeno",
  script: "Opravil skript, storitev ni potrdila",
  unconfirmed: "Ni potrjeno",
  title: {
    proven: "Zapis kaže, da je bilo opravljeno",
    script: "Storitev tega ni potrdila",
    unconfirmed: "Zapis tega ne kaže",
  },
  explain: {
    proven: "Te klice je izvedel Bot {{name}} in vsi so uspeli.",
    script:
      "{{name}} uporablja skript ali spletno stran. Izvajanje je uspelo, sama storitev pa ni sporočila, da je opravljeno.",
    unconfirmed: "{{name}} pravi, da je to opravljeno, a za tem ni nobenega uspešnega klica.",
  },
  said: "Kaj pravi {{name}}",
  open: "Odpri na {{site}}",
  number: "Številka: {{number}}",
  check: "Preveri",
  ask: "Poglej v sami storitvi, ali je to res opravljeno, in mi sporoči, kaj najdeš. Dokler ne veš, tega ne ponavljaj:\n\n{{words}}",
  nobodyChecked: "Tega ni nihče preveril.",
};
