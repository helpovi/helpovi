import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Eliminati",
  intro: "Bot e argomenti restano qui per 30 giorni. Poi vengono eliminati per sempre.",
  restoreNote:
    "Un Bot torna con chat, memoria, competenze e persone che potevano usarlo. Le sue routine tornano in pausa. Il lavoro preso da un altro Bot resta a quel Bot.",
  empty: "Negli ultimi 30 giorni non è stato eliminato nulla.",
  loadError: "Impossibile leggere cosa è stato eliminato.",
  bots: "Bot",
  topics: "Argomenti",
  untitled: "Argomento senza nome",
  deletedOn: "Data di eliminazione: {{date}}",
  deletedBy: "Eliminato da {{name}} il {{date}}",
  goesOn: "Sparisce per sempre il {{date}}",
  with: "Con {{name}}",
  botFirst: "Ripristina prima {{name}}. Poi potrai ripristinare l’argomento qui.",
  botFirstUnnamed: "Ripristina prima il suo Bot. Poi potrai ripristinare l’argomento qui.",
  notYours: "Può ripristinarlo chi ha iniziato questo argomento.",
  failed: {
    unreachable:
      "Impossibile eliminarlo per sempre: il suo computer non ha risposto. Il server ci riprova.",
    busy: "Impossibile eliminarlo per sempre: un Bot ci sta lavorando. Il server ci riprova.",
    refused: "Impossibile eliminarlo per sempre. Il server ci riprova.",
  },
  restore: "Ripristina",
  restoreNamed: "Ripristina {{name}}",
  undo: "Annulla",
  botRestored: "Ripristino completato: {{name}}. Le sue routine sono in pausa.",
  topicRestored: "Ripristino completato: {{name}}.",
  restoreFailed: "Impossibile ripristinare {{name}}. Si trova ancora in Impostazioni > Eliminati.",
  purge: "Elimina ora",
  options: "Opzioni per {{name}}",
  confirm: {
    title: "Eliminare {{name}} per sempre?",
    bot: "Chat, memoria, competenze, impostazioni e note delle riunioni vengono eliminate ora, per tutti. Nulla le fa tornare.",
    topic:
      "I messaggi vengono eliminati ora, per tutte le persone che lo leggono. Nulla li fa tornare. Ciò che il Bot ne ha imparato resta nella sua memoria.",
    cancel: "Tienilo",
    confirm: "Elimina per sempre",
  },
  purged: "Hai eliminato per sempre {{name}}.",
  purgeLater: "Impossibile ancora eliminare per sempre {{name}}. Il server ci riprova.",
  purgeFailed: "Impossibile eliminare per sempre {{name}}. Riprova.",
};
