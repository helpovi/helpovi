import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Deimhnithe",
  script: "Déanta ag script, gan deimhniú ón tseirbhís",
  unconfirmed: "Gan deimhniú",
  title: {
    proven: "Léiríonn an taifead go ndearnadh é",
    script: "Níor dheimhnigh an tseirbhís é",
    unconfirmed: "Ní léiríonn an taifead é",
  },
  explain: {
    proven: "Rinne {{name}} na glaonna seo, agus d’éirigh leo go léir.",
    script:
      "D’úsáid {{name}} script nó leathanach gréasáin. Ritheadh é, ach ní dúirt an tseirbhís féin go ndearnadh é.",
    unconfirmed: "Deir {{name}} go ndearnadh é seo, ach níl aon ghlao rathúil taobh thiar de.",
  },
  said: "An méid a dúirt {{name}}",
  open: "Oscail ar {{site}}",
  number: "Uimhir: {{number}}",
  check: "Seiceáil é",
  ask: "Féach sa tseirbhís féin an ndearnadh é seo i ndáiríre, agus inis dom cad a fhaigheann tú. Ná déan arís é sula mbeidh a fhios agat:\n\n{{words}}",
  nobodyChecked: "Níor sheiceáil aon duine é seo.",
};
