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
      "Doet alles in de werkruimte en werkt met elke Bot. Kan ook ieders chats lezen, maar er niet in schrijven.",
    memberHint: "Gebruikt de Bots die je geeft en doet wat je hieronder aanzet.",
    last: "De werkruimte heeft minstens één eigenaar nodig, maak dus eerst iemand anders eigenaar.",
    made: "{{name}} is nu eigenaar.",
    removed: "{{name}} is nu lid.",
    failed: "Wijzigen is niet gelukt. Probeer het opnieuw.",
  },
  chats: {
    title: "Ieders chats",
    hint: "Lees wat mensen met de Bots en in groepen schrijven",
    botRow: "Chats met mensen",
    personRow: "Hun chats lezen",
    intro:
      "Wat iedereen met de Bots en in groepen schrijft. Een eigenaar kan het hier lezen, maar niet schrijven.",
    search: "Zoeken op naam of titel",
    person: "Persoon",
    everyone: "Iedereen",
    bot: "Bot",
    everyBot: "Elke Bot",
    nobody: "Niemand vastgelegd",
    kind: {
      main: "Hoofdchat",
      topic: "Onderwerp",
      shared: "Gedeeld onderwerp",
      group: "Groep",
    },
    archived: "Gearchiveerd",
    empty: "Nog niemand heeft iets geschreven.",
    noMatch: "Geen chat gevonden. Probeer een andere naam of kies iedereen.",
    failed:
      "Niet alle chats konden worden geladen. Ontbrekend: {{names}}. Controleer de computer van de Bot en probeer het opnieuw.",
    groupsFailed: "Groepen",
    more: "Meer tonen",
    messages: "Berichten",
    readFailed:
      "Deze chat laden is niet gelukt. Controleer of de computer van de Bot aanstaat en probeer het opnieuw.",
    gone: "Niet meer beschikbaar",
    goneBody: "Deze chat is verwijderd.",
    refused: "Alleen een eigenaar leest de chats van anderen.",
    with: "Geschreven door {{names}}",
    withNobody: "Voor deze chat is niemand vastgelegd",
    onlyRead: "Hier kun je alleen lezen.",
    routine: "Routine",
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
