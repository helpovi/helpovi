import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Personer",
  intro: "Hvem der har en konto, hvilke Bots hver person bruger, og hvad de ellers må.",
  introInviter: "De invitationslinks, du har lavet. Hvert lader én person oprette en konto.",
  forbidden: "Kun en ejer eller en, en ejer lader invitere folk, kan åbne siden.",
  loadError: "Personerne kunne ikke hentes.",
  list: "Konti",
  closed: "Lukkede konti",
  closedSince: "Lukket {{date}}",
  you: "{{name}} (dig)",
  everything: "Ejer · alle Bots og alle tilladelser",
  role: {
    label: "Rolle",
    owner: "Ejer",
    member: "Medlem",
    ownerHint:
      "Gør alt i arbejdsområdet og arbejder med alle Bots. Andres private chats forbliver lukkede.",
    memberHint: "Bruger de Bots, du giver dem, og gør det, du slår til nedenfor.",
    last: "Arbejdsområdet skal have en ejer, så gør først en anden til ejer.",
    made: "{{name}} er nu ejer.",
    removed: "{{name}} er nu medlem.",
    failed: "Kunne ikke ændre det. Prøv igen.",
  },
  permissions: {
    title: "I arbejdsområdet",
    makeBots: "Oprette Bots",
    files: "Arbejdsmappe",
    budget: "Budget",
    invite: "Invitere folk",
  },
  hints: {
    makeBots:
      "Deres Bots kører kommandoer i en container, men trin i browseren kører på selve serveren. Slå kun dette til for folk, du vil betro serveren.",
    files: "Åbne, ændre og slette alle filer, Botterne arbejder med.",
    budget: "Se priserne og ændre budgetterne for arbejdsområdet og for de Bots, de bruger.",
    invite: "Kan ikke give en ny person mere, end de selv har.",
  },
  switch: {
    makeBots: "{{name}} må oprette Bots",
    files: "{{name}} må bruge arbejdsmappen",
    budget: "{{name}} må ændre budgetter",
    invite: "{{name}} må invitere folk",
  },
  changedMeanwhile: "Nogen har ændret det imens. Se på det igen, og ændr det så.",
  saveFailed: "Kunne ikke gemme det. Prøv igen.",
  close: {
    title: "Luk kontoen",
    hint: "De logges ud alle steder og kan ikke logge ind. Deres chats og Bots bliver, til du åbner den igen.",
    own: "Du kan ikke lukke din egen konto. Det kan en anden ejer.",
    reopen: "Åbn kontoen igen",
    reopenHint: "De logger ind som før og får deres Bots og chats tilbage.",
    done: "Kontoen for {{name}} er lukket.",
    undo: "Fortryd",
    reopened: "Kontoen for {{name}} er åben igen.",
    failed: "Kunne ikke ændre kontoen. Prøv igen.",
  },
};
