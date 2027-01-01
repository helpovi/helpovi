import type { Translated } from "../../translation";

export const auth: Translated = {
  signIn: "Accedi",
  signOut: "Esci",
  welcomeBack: "Che bello rivederti",
  signInHint:
    "È la prima volta? Chiedi un link di invito a un proprietario dello spazio di lavoro.",
  ownerTitle: "Configura Helpovi",
  ownerIntro:
    "Qui non c’è ancora nessun altro. Puoi gestire questo spazio di lavoro e invitare altre persone.",
  dataMissing:
    "Se questo Helpovi aveva già un’azienda, fermati qui: i suoi dati non sono collegati a questo server.",
  dataMissingCheck:
    "In questo caso non creare un account qui. Collega di nuovo in /opt/data il volume o la cartella che conteneva l’azienda e riavvia Helpovi. La tua azienda torna com’era. Se è un nuovo Helpovi, continua qui sotto.",
  dataLost:
    "Questo server non conserva i suoi dati. Tutto ciò che contiene si perde quando il server viene aggiornato o sostituito. Collega un volume con nome o una cartella in /opt/data prima di creare l’account.",
  ownerCode: "Codice di configurazione",
  ownerCodeHint:
    "Il codice mostrato alla fine dell’installazione oppure, in un container, HELPOVI_OWNER_CODE.",
  ownerCodeMissing: "Inserisci il codice di configurazione",
  invitedTitle: "Hai ricevuto un invito",
  invitedIntro:
    "Crea un account per lavorare con i Bot di questo spazio di lavoro. I proprietari possono leggere ciò che scrivi con loro.",
  createAccount: "Crea account",
  toSignIn: "Vai all’accesso",
  unreachable: "Helpovi non risponde al momento.",
  name: "Nome",
  email: "Email",
  password: "Password",
  submitting: "Un attimo…",
  invalidEmail: "Inserisci un indirizzo email valido",
  shortName: "Usa almeno 2 caratteri",
  shortPassword: "Usa almeno 8 caratteri",
  signInWithPasskey: "Accedi con passkey",
  signInWithPassword: "Accedi con password",
  orPassword: "Oppure usa email e password",
  passkeyWaiting: "In attesa della passkey…",
  createAccountWithPasskey: "Crea account con passkey",
  createAccountWithPassword: "Crea account con password",
  usePasswordInstead: "Usa una password",
  usePasskeyInstead: "Usa una passkey",
  code: {
    title: "Inserisci il codice",
    body: "Apri l’app di autenticazione e inserisci le sei cifre che mostra per questo spazio di lavoro.",
    label: "Codice di sei cifre",
    backupTitle: "Inserisci un codice di backup",
    backupBody:
      "Usa uno dei codici che hai salvato quando hai attivato l’app. Ognuno vale una volta.",
    backupLabel: "Codice di backup",
    useBackup: "Usa un codice di backup",
    useApp: "Usa l’app di autenticazione",
    trust: "Non chiedere il codice su questo dispositivo per 30 giorni",
    submit: "Continua",
    checking: "Controllo…",
  },
  passkeyNotHere:
    "Le passkey non funzionano a questo indirizzo, quindi questo account usa una password.",
};
