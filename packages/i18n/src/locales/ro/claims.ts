import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Confirmat",
  script: "Făcut de un script, neconfirmat de serviciu",
  unconfirmed: "Neconfirmat",
  title: {
    proven: "Înregistrarea arată că s-a făcut",
    script: "Serviciul nu a confirmat",
    unconfirmed: "Înregistrarea nu arată asta",
  },
  explain: {
    proven: "{{name}} a făcut aceste apeluri și toate au reușit.",
    script:
      "{{name}} a folosit un script sau o pagină web. A rulat, dar serviciul însuși nu a spus că s-a făcut.",
    unconfirmed: "{{name}} spune că s-a făcut, dar niciun apel reușit nu susține asta.",
  },
  said: "Ce a spus {{name}}",
  open: "Deschide pe {{site}}",
  number: "Număr: {{number}}",
  check: "Verifică",
  ask: "Verifică în serviciul în sine dacă asta chiar s-a făcut și spune-mi ce găsești. Nu o face din nou înainte să știi:\n\n{{words}}",
  nobodyChecked: "Nimeni nu a verificat asta.",
};
