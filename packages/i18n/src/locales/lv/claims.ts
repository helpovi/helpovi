import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Apstiprināts",
  script: "Paveica skripts, pakalpojums neapstiprināja",
  unconfirmed: "Nav apstiprināts",
  title: {
    proven: "Ieraksts rāda, ka tas ir izdarīts",
    script: "Pakalpojums to neapstiprināja",
    unconfirmed: "Ieraksts to nerāda",
  },
  explain: {
    proven: "Šos izsaukumus veica {{name}}, un tie visi izdevās.",
    script:
      "{{name}} izmantoja skriptu vai tīmekļa lapu. Tas nostrādāja, bet pats pakalpojums nepaziņoja, ka tas ir izdarīts.",
    unconfirmed: "{{name}} saka, ka tas ir izdarīts, bet aiz tā nav neviena izdevušos izsaukuma.",
  },
  said: "Ko saka {{name}}",
  open: "Atvērt vietnē {{site}}",
  number: "Numurs: {{number}}",
  check: "Pārbaudīt",
  ask: "Apskaties pašā pakalpojumā, vai tas tiešām ir izdarīts, un pastāsti, ko atrodi. Kamēr nezini, nedari to vēlreiz:\n\n{{words}}",
  nobodyChecked: "To neviens nepārbaudīja.",
};
