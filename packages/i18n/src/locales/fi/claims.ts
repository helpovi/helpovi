import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Vahvistettu",
  script: "Skripti teki, palvelu ei vahvistanut",
  unconfirmed: "Ei vahvistettu",
  title: {
    proven: "Tiedot näyttävät, että se tehtiin",
    script: "Palvelu ei vahvistanut sitä",
    unconfirmed: "Tiedoissa sitä ei näy",
  },
  explain: {
    proven: "{{name}} teki nämä kutsut, ja ne menivät läpi.",
    script:
      "{{name}} käytti skriptiä tai verkkosivua. Se toimi, mutta palvelu itse ei ilmoittanut, että asia on tehty.",
    unconfirmed: "{{name}} sanoo, että tämä on tehty, mutta sen takana ei ole onnistunutta kutsua.",
  },
  said: "Mitä {{name}} sanoi",
  open: "Avaa: {{site}}",
  number: "Numero: {{number}}",
  check: "Tarkista",
  ask: "Katso itse palvelusta, onko tämä todella tehty, ja kerro, mitä löydät. Älä tee sitä uudelleen ennen kuin tiedät:\n\n{{words}}",
  nobodyChecked: "Kukaan ei tarkistanut tätä.",
};
