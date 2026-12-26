import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Personen",
  intro: "Wer ein Konto hat, welche Bots jede Person nutzt und was sie sonst darf.",
  introInviter:
    "Die Einladungslinks, die du erstellt hast. Jeder ermöglicht einer Person, ein Konto zu erstellen.",
  forbidden: "Das können nur Admins öffnen oder Personen, denen ein Admin das Einladen erlaubt.",
  loadError: "Die Personen konnten nicht geladen werden.",
  list: "Konten",
  closed: "Geschlossene Konten",
  closedSince: "Geschlossen: {{date}}",
  you: "{{name}} (du)",
  everything: "Admin · jeder Bot und jede Erlaubnis",
  role: {
    label: "Rolle",
    owner: "Admin",
    member: "Mitglied",
    ownerHint:
      "Darf alles im Workspace und arbeitet mit jedem Bot. Private Chats anderer bleiben verschlossen.",
    memberHint: "Nutzt die Bots, die du zuweist, und darf, was du unten einschaltest.",
    last: "Der Workspace braucht einen Admin, mach also zuerst eine andere Person zum Admin.",
    made: "{{name}} ist jetzt Admin.",
    removed: "{{name}} ist jetzt Mitglied.",
    failed: "Das konnte nicht geändert werden. Versuch es noch einmal.",
  },
  permissions: {
    title: "Im Workspace",
    makeBots: "Bots erstellen",
    files: "Arbeitsordner",
    budget: "Budget",
    invite: "Personen einladen",
  },
  hints: {
    makeBots:
      "Deren Bots führen Befehle in einem Container aus, aber Schritte im Browser laufen auf dem Server selbst. Schalte das nur für Personen ein, denen du den Server anvertraust.",
    files: "Jede Datei öffnen, ändern und löschen, mit der die Bots arbeiten.",
    budget: "Die Kosten sehen und die Budgets des Workspace und der genutzten Bots ändern.",
    invite: "Einer neuen Person nicht mehr geben, als man selbst hat.",
  },
  switch: {
    makeBots: "{{name}} darf Bots erstellen",
    files: "{{name}} darf den Arbeitsordner nutzen",
    budget: "{{name}} darf Budgets ändern",
    invite: "{{name}} darf Personen einladen",
  },
  changedMeanwhile:
    "Jemand hat das inzwischen geändert. Sieh es dir noch einmal an und ändere es dann.",
  saveFailed: "Das konnte nicht gespeichert werden. Versuch es noch einmal.",
  close: {
    title: "Konto schließen",
    hint: "Die Person wird überall abgemeldet und kann sich nicht anmelden. Die Chats und Bots bleiben, bis du das Konto wieder öffnest.",
    own: "Dein eigenes Konto kannst du nicht schließen. Ein anderer Admin kann das.",
    reopen: "Konto wieder öffnen",
    reopenHint: "Die Person meldet sich an wie vorher und bekommt ihre Bots und Chats zurück.",
    done: "Konto von {{name}} geschlossen.",
    undo: "Rückgängig",
    reopened: "Das Konto von {{name}} ist wieder offen.",
    failed: "Das Konto konnte nicht geändert werden. Versuch es noch einmal.",
  },
};
