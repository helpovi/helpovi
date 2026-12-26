import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Slettet",
  intro: "Boter og emner blir liggende her i 30 dager. Etter det slettes de for godt.",
  restoreNote:
    "En Bot kommer tilbake med chattene, minnet, ferdighetene og folkene som kunne bruke den. Rutinene kommer tilbake satt på pause. Arbeid en annen Bot har tatt over, blir der.",
  empty: "Ingenting er slettet de siste 30 dagene.",
  loadError: "Kunne ikke lese det som er slettet.",
  bots: "Boter",
  topics: "Emner",
  untitled: "Et emne uten navn",
  deletedOn: "Slettet {{date}}",
  deletedBy: "Slettet av {{name}} {{date}}",
  goesOn: "Slettes for godt {{date}}",
  with: "Hos {{name}}",
  botFirst: "Gjenopprett {{name}} først. Da kan emnet gjenopprettes her.",
  botFirstUnnamed: "Gjenopprett Boten først. Da kan emnet gjenopprettes her.",
  notYours: "Den som startet dette emnet, kan gjenopprette det.",
  failed: {
    unreachable: "Kunne ikke slettes for godt: datamaskinen svarte ikke. Serveren prøver igjen.",
    busy: "Kunne ikke slettes for godt: en Bot jobber i det. Serveren prøver igjen.",
    refused: "Kunne ikke slettes for godt. Serveren prøver igjen.",
  },
  restore: "Gjenopprett",
  restoreNamed: "Gjenopprett {{name}}",
  undo: "Angre",
  botRestored: "{{name}} er tilbake. Rutinene er på pause.",
  topicRestored: "{{name}} er tilbake.",
  restoreFailed:
    "Kunne ikke gjenopprette {{name}}. Den ligger fortsatt under Innstillinger, Slettet.",
  purge: "Slett nå",
  options: "Valg for {{name}}",
  confirm: {
    title: "Vil du slette {{name}} for godt?",
    bot: "Chattene, minnet, ferdighetene, innstillingene og møtenotatene slettes nå, for alle. Ingenting henter dem tilbake.",
    topic:
      "Meldingene slettes nå, for alle som leser emnet. Ingenting henter dem tilbake. Det Boten har lært av det, blir værende i minnet.",
    cancel: "Behold",
    confirm: "Slett for godt",
  },
  purged: "{{name}} er slettet for godt.",
  purgeLater: "{{name}} kunne ikke slettes for godt ennå. Serveren prøver igjen.",
  purgeFailed: "Kunne ikke slette {{name}} for godt. Prøv igjen.",
};
