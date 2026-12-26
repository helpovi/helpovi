import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Slettet",
  intro: "Bots og emner bliver her i 30 dage. Derefter slettes de for altid.",
  restoreNote:
    "En Bot kommer tilbage med sine chats, hukommelse, færdigheder og de folk, der kunne bruge den. Dens rutiner kommer tilbage på pause. Arbejde, en anden Bot har overtaget, bliver dér.",
  empty: "Intet er slettet de sidste 30 dage.",
  loadError: "Det slettede kunne ikke læses.",
  bots: "Bots",
  topics: "Emner",
  untitled: "Et emne uden navn",
  deletedOn: "Slettet {{date}}",
  deletedBy: "Slettet af {{name}} {{date}}",
  goesOn: "Forsvinder for altid {{date}}",
  with: "Med {{name}}",
  botFirst: "Gendan først {{name}}. Så kan emnet gendannes her.",
  botFirstUnnamed: "Gendan først dets Bot. Så kan emnet gendannes her.",
  notYours: "Den, der startede emnet, kan gendanne det.",
  failed: {
    unreachable: "Kunne ikke slettes for altid: computeren svarede ikke. Serveren prøver igen.",
    busy: "Kunne ikke slettes for altid: en Bot arbejder i det. Serveren prøver igen.",
    refused: "Kunne ikke slettes for altid. Serveren prøver igen.",
  },
  restore: "Gendan",
  restoreNamed: "Gendan {{name}}",
  undo: "Fortryd",
  botRestored: "{{name}} er tilbage. Dens rutiner er sat på pause.",
  topicRestored: "{{name}} er tilbage.",
  restoreFailed: "Kunne ikke gendanne {{name}}. Det ligger stadig under Indstillinger, Slettet.",
  purge: "Slet nu",
  options: "Valgmuligheder for {{name}}",
  confirm: {
    title: "Vil du slette {{name}} for altid?",
    bot: "Chats, hukommelse, færdigheder, indstillinger og mødenoter slettes nu, for alle. Intet kan hente dem tilbage.",
    topic:
      "Beskederne slettes nu, for alle, der læser det. Intet kan hente dem tilbage. Det, Botten har lært af det, bliver i dens hukommelse.",
    cancel: "Behold det",
    confirm: "Slet for altid",
  },
  purged: "{{name}} er slettet for altid.",
  purgeLater: "{{name}} kunne ikke slettes for altid endnu. Serveren prøver igen.",
  purgeFailed: "Kunne ikke slette {{name}} for altid. Prøv igen.",
};
