import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Kinnitatud",
  script: "Tegi skript, teenus ei kinnitanud",
  unconfirmed: "Kinnitamata",
  title: {
    proven: "Andmed näitavad, et see tehti",
    script: "Teenus ei kinnitanud seda",
    unconfirmed: "Andmetest seda ei näe",
  },
  explain: {
    proven: "{{name}} tegi need päringud ja need läksid läbi.",
    script:
      "{{name}} kasutas skripti või veebilehte. See töötas, kuid teenus ise ei teatanud, et see on tehtud.",
    unconfirmed:
      "{{name}} ütleb, et see on tehtud, kuid ühtegi õnnestunud päringut selle taga pole.",
  },
  said: "Mida {{name}} ütles",
  open: "Ava: {{site}}",
  number: "Number: {{number}}",
  check: "Kontrolli",
  ask: "Vaata teenusest endast, kas see tõesti tehti, ja ütle mulle, mis leiad. Ära tee seda enne uuesti, kui tead:\n\n{{words}}",
  nobodyChecked: "Keegi ei kontrollinud seda.",
};
