import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Potvrzeno",
  script: "Provedeno skriptem, služba nepotvrdila",
  unconfirmed: "Nepotvrzeno",
  title: {
    proven: "Záznam ukazuje, že je to hotové",
    script: "Služba to nepotvrdila",
    unconfirmed: "Záznam to neukazuje",
  },
  explain: {
    proven: "Bot {{name}} provedl tato volání a všechna prošla.",
    script:
      "Bot {{name}} použil skript nebo webovou stránku. Proběhlo to, ale samotná služba neoznámila, že je to hotové.",
    unconfirmed: "Bot {{name}} tvrdí, že je to hotové, ale nestojí za tím žádné úspěšné volání.",
  },
  said: "Co říká {{name}}",
  open: "Otevřít na {{site}}",
  number: "Číslo: {{number}}",
  check: "Zkontrolovat",
  ask: "Podívej se přímo do služby, jestli se to opravdu udělalo, a řekni mi, co zjistíš. Nedělej to znovu, dokud to nebudeš vědět:\n\n{{words}}",
  nobodyChecked: "Tohle nikdo nezkontroloval.",
};
