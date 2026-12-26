import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Mensen",
  intro: "Wie een account heeft, welke Bots ieder gebruikt en wat ze verder mogen.",
  introInviter:
    "De uitnodigingslinks die je hebt gemaakt. Met elke link kan één persoon een account aanmaken.",
  forbidden:
    "Alleen een eigenaar, of iemand die van een eigenaar mensen mag uitnodigen, kan dit openen.",
  loadError: "De mensen laden is niet gelukt.",
  list: "Accounts",
  closed: "Gesloten accounts",
  closedSince: "Gesloten op {{date}}",
  you: "{{name}} (jij)",
  everything: "Eigenaar · elke Bot en elk recht",
  role: {
    label: "Rol",
    owner: "Eigenaar",
    member: "Lid",
    ownerHint:
      "Doet alles in de werkruimte en werkt met elke Bot. Privéchats van anderen blijven dicht.",
    memberHint: "Gebruikt de Bots die je geeft en doet wat je hieronder aanzet.",
    last: "De werkruimte heeft minstens één eigenaar nodig, maak dus eerst iemand anders eigenaar.",
    made: "{{name}} is nu eigenaar.",
    removed: "{{name}} is nu lid.",
    failed: "Wijzigen is niet gelukt. Probeer het opnieuw.",
  },
  permissions: {
    title: "In de werkruimte",
    makeBots: "Bots maken",
    files: "Werkmap",
    budget: "Budget",
    invite: "Mensen uitnodigen",
  },
  hints: {
    makeBots:
      "Hun Bots voeren commando’s uit in een container, maar stappen in de browser draaien op de server zelf. Zet dit alleen aan voor mensen die je de server toevertrouwt.",
    files: "Elk bestand waarmee de Bots werken openen, wijzigen en verwijderen.",
    budget:
      "De kosten zien en de budgetten wijzigen van de werkruimte en van de Bots die ze gebruiken.",
    invite: "Een nieuwe persoon niet meer geven dan ze zelf hebben.",
  },
  switch: {
    makeBots: "{{name}} mag Bots maken",
    files: "{{name}} mag de werkmap gebruiken",
    budget: "{{name}} mag budgetten wijzigen",
    invite: "{{name}} mag mensen uitnodigen",
  },
  changedMeanwhile: "Iemand heeft dit intussen gewijzigd. Kijk nog eens en wijzig het dan.",
  saveFailed: "Opslaan is niet gelukt. Probeer het opnieuw.",
  close: {
    title: "Het account sluiten",
    hint: "Die persoon wordt overal uitgelogd en kan niet inloggen. Chats en Bots blijven voor als je het weer opent.",
    own: "Je kunt je eigen account niet sluiten. Een andere eigenaar wel.",
    reopen: "Het account weer openen",
    reopenHint: "Die persoon logt in zoals eerder en krijgt Bots en chats terug.",
    done: "Het account van {{name}} is gesloten.",
    undo: "Ongedaan maken",
    reopened: "Het account van {{name}} is weer open.",
    failed: "Het account wijzigen is niet gelukt. Probeer het opnieuw.",
  },
};
