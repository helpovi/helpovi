import type { Translated } from "../../translation";

export const errors: Translated = {
  signUpClosed:
    "Per creare un account serve un invito. Chiedi un link a un proprietario dello spazio di lavoro.",
  invitationInvalid:
    "Questo link di invito non funziona. Controlla di averlo copiato per intero oppure chiedine uno nuovo.",
  invitationExpired: "Questo invito è scaduto. Chiedi un nuovo link.",
  invitationUsed: "Questo invito è già stato usato. Chiedi un nuovo link.",
  invitationRevoked: "Questo invito è stato revocato. Chiedi un nuovo link.",
  ownerCodeInvalid:
    "Il codice di configurazione non corrisponde. Usa quello mostrato alla fine dell’installazione.",
  invitationNotPending: "Questo invito non si può più revocare.",
  accountClosed: "Un proprietario ha chiuso questo account. Chiedigli di riaprirlo.",
  wrongCredentials: "Email e password non corrispondono.",
  emailTaken: "Esiste già un account con questa email. Accedi con quello.",
  passwordTooShort: "Questa password è troppo corta.",
  passwordTooLong: "Questa password è troppo lunga.",
  wrongPassword: "La password non è corretta.",
  passwordAlreadySet: "Questo account ha già una password. Per cambiarla, ricarica la pagina.",
  passkeyCancelled: "La richiesta della passkey è stata chiusa. Riprova quando vuoi.",
  passkeyWrongAddress:
    "Le passkey funzionano all’indirizzo principale di questo spazio di lavoro. Apri Helpovi da lì o usa la password.",
  passkeyExists: "Questo dispositivo ha già una passkey per questo account.",
  passkeyNotRecognized:
    "Questa passkey non è più registrata qui. Accedi con la password, poi aggiungine una nuova.",
  passkeyUnsupported: "Questo dispositivo non può salvare passkey. Usa una password.",
  signUpExpired: "La registrazione è durata troppo ed è scaduta. Ricomincia.",
  sessionNotFresh: "Per sicurezza, accedi di nuovo prima di modificare questa impostazione.",
  wrongCode: "Codice non corretto. Inserisci quello che l’app mostra ora.",
  wrongBackupCode: "Codice di backup non corretto, o già usato.",
  codeExpired: "Il codice ha richiesto troppo tempo. Accedi di nuovo.",
  codeTries: "Troppi codici errati. Accedi di nuovo.",
  codeLocked: "Troppi codici errati. Aspetta 15 minuti e riprova.",
  tooMany: "Troppi tentativi. Aspetta un momento e riprova.",
  forbidden: "Il tuo account non può farlo. Chiedi a un proprietario.",
  unknown: "Qualcosa è andato storto. Riprova.",
  page: "Impossibile aprire questa pagina.",
  pageUpdated: "Helpovi è stato aggiornato. Caricamento della nuova versione…",
  pageRetry: "Ricarica",
  noPage: "A questo indirizzo non c’è nulla.",
  noPageBody: "Il link potrebbe essere vecchio, o ne manca una parte.",
  noPageAction: "Vai ai Bot",
};
