import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Folk",
  intro: "Hvem som har konto, hvilke Boter hver person bruker, og hva de ellers kan gjøre.",
  introInviter: "Invitasjonslenkene du har laget. Hver av dem lar én person opprette konto.",
  forbidden: "Bare en eier, eller noen en eier lar invitere folk, kan åpne dette.",
  loadError: "Kunne ikke laste inn folkene.",
  list: "Kontoer",
  closed: "Stengte kontoer",
  closedSince: "Stengt {{date}}",
  you: "{{name}} (deg)",
  everything: "Eier · alle Boter og alle tillatelser",
  role: {
    label: "Rolle",
    owner: "Eier",
    member: "Medlem",
    ownerHint:
      "Gjør alt i arbeidsområdet og jobber med alle Boter. Andres private chatter forblir lukket for eieren.",
    memberHint: "Bruker Botene du gir, og gjør det du slår på nedenfor.",
    last: "Arbeidsområdet trenger én eier, så gjør noen andre til eier først.",
    made: "{{name}} er eier nå.",
    removed: "{{name}} er medlem nå.",
    failed: "Kunne ikke endre det. Prøv igjen.",
  },
  permissions: {
    title: "I arbeidsområdet",
    makeBots: "Opprette Boter",
    files: "Arbeidsmappen",
    budget: "Budsjett",
    invite: "Invitere folk",
  },
  hints: {
    makeBots:
      "Botene deres kjører kommandoer i en container, men trinn i nettleseren kjører på selve serveren. Slå dette på bare for folk du stoler på med serveren.",
    files: "Åpne, endre og slette alle filer Botene jobber med.",
    budget: "Se kostnadene og endre budsjettene for arbeidsområdet og for Botene de bruker.",
    invite: "Gi en ny person ikke mer enn det de selv har.",
  },
  switch: {
    makeBots: "{{name}} kan opprette Boter",
    files: "{{name}} kan bruke arbeidsmappen",
    budget: "{{name}} kan endre budsjetter",
    invite: "{{name}} kan invitere folk",
  },
  changedMeanwhile: "Noen har endret dette i mellomtiden. Se på det igjen, og endre så.",
  saveFailed: "Kunne ikke lagre det. Prøv igjen.",
  close: {
    title: "Steng kontoen",
    hint: "Personen logges ut overalt og kan ikke logge inn. Chattene og Botene blir liggende til du åpner den igjen.",
    own: "Du kan ikke stenge din egen konto. En annen eier kan.",
    reopen: "Åpne kontoen igjen",
    reopenHint: "Personen logger inn som før og får Botene og chattene tilbake.",
    done: "Kontoen til {{name}} er stengt.",
    undo: "Angre",
    reopened: "Kontoen til {{name}} er åpen igjen.",
    failed: "Kunne ikke endre kontoen. Prøv igjen.",
  },
};
