import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Bevestigd",
  script: "Gedaan door een script, niet bevestigd door de dienst",
  unconfirmed: "Niet bevestigd",
  title: {
    proven: "Het item laat zien dat het is gedaan",
    script: "De dienst heeft het niet bevestigd",
    unconfirmed: "Het item laat het niet zien",
  },
  explain: {
    proven: "{{name}} heeft deze aanroepen gedaan en ze zijn gelukt.",
    script:
      "{{name}} heeft een script of webpagina gebruikt. Het is uitgevoerd, maar de dienst zelf heeft niet gemeld dat het is gedaan.",
    unconfirmed:
      "Volgens {{name}} is dit gedaan, maar geen enkele geslaagde aanroep bevestigt dat.",
  },
  said: "Wat {{name}} zei",
  open: "Openen op {{site}}",
  number: "Nummer: {{number}}",
  check: "Controleren",
  ask: "Kijk in de dienst zelf of dit echt is gedaan en vertel me wat je vindt. Doe het niet opnieuw voordat je dat weet:\n\n{{words}}",
  nobodyChecked: "Niemand heeft dit gecontroleerd.",
};
