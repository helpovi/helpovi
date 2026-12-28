import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Bekreftet",
  script: "Gjort av et skript, ikke bekreftet av tjenesten",
  unconfirmed: "Ikke bekreftet",
  title: {
    proven: "Oppføringen viser at det er gjort",
    script: "Tjenesten bekreftet det ikke",
    unconfirmed: "Oppføringen viser det ikke",
  },
  explain: {
    proven: "{{name}} gjorde disse kallene, og de gikk gjennom.",
    script:
      "{{name}} brukte et skript eller en nettside. Det kjørte, men selve tjenesten sa ikke at det var gjort.",
    unconfirmed: "{{name}} sier at dette er gjort, men ingen vellykkede kall viser det.",
  },
  said: "Dette sa {{name}}",
  open: "Åpne på {{site}}",
  number: "Nummer: {{number}}",
  check: "Sjekk det",
  ask: "Se i selve tjenesten om dette virkelig er gjort, og si meg hva du finner. Ikke gjør det på nytt før du vet det:\n\n{{words}}",
  nobodyChecked: "Ingen har sjekket dette.",
};
