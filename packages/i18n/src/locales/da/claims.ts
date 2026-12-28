import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Bekræftet",
  script: "Lavet af et script, ikke bekræftet af tjenesten",
  unconfirmed: "Ikke bekræftet",
  title: {
    proven: "Posten viser, at det er gjort",
    script: "Tjenesten bekræftede det ikke",
    unconfirmed: "Posten viser det ikke",
  },
  explain: {
    proven: "{{name}} lavede disse kald, og de gik igennem.",
    script:
      "{{name}} brugte et script eller en webside. Det kørte, men selve tjenesten sagde ikke, at det var gjort.",
    unconfirmed: "{{name}} siger, at det er gjort, men der er intet vellykket kald bag det.",
  },
  said: "Det sagde {{name}}",
  open: "Åbn på {{site}}",
  number: "Nummer: {{number}}",
  check: "Tjek det",
  ask: "Kig i selve tjenesten, om det virkelig er gjort, og fortæl mig, hvad du finder. Gør det ikke igen, før du ved det:\n\n{{words}}",
  nobodyChecked: "Ingen har tjekket det.",
};
