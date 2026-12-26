import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Persone",
  intro: "Chi ha un account, quali Bot usa ogni persona e cos’altro può fare.",
  introInviter:
    "I link di invito che hai creato. Ognuno permette a una persona di creare un account.",
  forbidden:
    "Solo un proprietario, o chi un proprietario autorizza a invitare persone, può aprire questa parte.",
  loadError: "Impossibile caricare le persone.",
  list: "Account",
  closed: "Account chiusi",
  closedSince: "Chiusura: {{date}}",
  you: "{{name}} (tu)",
  everything: "Proprietario · tutti i Bot e tutti i permessi",
  role: {
    label: "Ruolo",
    owner: "Proprietario",
    member: "Membro",
    ownerHint:
      "Fa tutto nello spazio di lavoro e lavora con tutti i Bot. Le chat private degli altri restano chiuse.",
    memberHint: "Usa i Bot che gli dai e fa ciò che attivi qui sotto.",
    last: "Lo spazio di lavoro ha bisogno di un proprietario, quindi prima rendi proprietaria un’altra persona.",
    made: "{{name}} ora ha il ruolo di proprietario.",
    removed: "{{name}} ora ha il ruolo di membro.",
    failed: "Impossibile modificare. Riprova.",
  },
  permissions: {
    title: "Nello spazio di lavoro",
    makeBots: "Creare Bot",
    files: "Cartella di lavoro",
    budget: "Budget",
    invite: "Invitare persone",
  },
  hints: {
    makeBots:
      "I Bot di questa persona eseguono comandi in un container, ma i passaggi nel browser girano sul server stesso. Attiva questo solo per persone a cui affidi il server.",
    files: "Aprire, modificare ed eliminare tutti i file con cui lavorano i Bot.",
    budget: "Vedere i costi e modificare i budget dello spazio di lavoro e dei Bot che usa.",
    invite: "Una nuova persona non può ricevere più di quanto ha chi la invita.",
  },
  switch: {
    makeBots: "{{name}} può creare Bot",
    files: "{{name}} può usare la cartella di lavoro",
    budget: "{{name}} può modificare i budget",
    invite: "{{name}} può invitare persone",
  },
  changedMeanwhile: "Qualcuno l’ha modificato nel frattempo. Guardalo di nuovo, poi modificalo.",
  saveFailed: "Impossibile salvare. Riprova.",
  close: {
    title: "Chiudi l’account",
    hint: "Esce da tutti i dispositivi e non può accedere. Le sue chat e i suoi Bot restano per quando lo riapri.",
    own: "Non puoi chiudere il tuo account. Può farlo un altro proprietario.",
    reopen: "Riapri l’account",
    reopenHint: "Accede come prima e ritrova Bot e chat.",
    done: "L’account di {{name}} è chiuso.",
    undo: "Annulla",
    reopened: "L’account di {{name}} è di nuovo aperto.",
    failed: "Impossibile modificare l’account. Riprova.",
  },
};
