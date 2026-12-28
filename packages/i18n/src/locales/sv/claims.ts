import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Bekräftat",
  script: "Gjort av ett skript, inte bekräftat av tjänsten",
  unconfirmed: "Inte bekräftat",
  title: {
    proven: "Posten visar att det är gjort",
    script: "Tjänsten bekräftade det inte",
    unconfirmed: "Posten visar det inte",
  },
  explain: {
    proven: "{{name}} gjorde de här anropen och de gick igenom.",
    script:
      "{{name}} använde ett skript eller en webbsida. Det kördes, men själva tjänsten sa inte att det var gjort.",
    unconfirmed: "{{name}} säger att det här är gjort, men inget lyckat anrop visar det.",
  },
  said: "Vad {{name}} sa",
  open: "Öppna på {{site}}",
  number: "Nummer: {{number}}",
  check: "Kontrollera",
  ask: "Titta i själva tjänsten om det här verkligen har gjorts och berätta vad du hittar. Gör det inte igen innan du vet:\n\n{{words}}",
  nobodyChecked: "Ingen har kontrollerat det här.",
};
