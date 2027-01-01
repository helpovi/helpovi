import type { Translated } from "../../translation";

export const auth: Translated = {
  signIn: "Conectează-te",
  signOut: "Deconectează-te",
  welcomeBack: "Bine ai revenit",
  signInHint: "Nu ai cont? Cere un link de invitație de la un proprietar al spațiului de lucru.",
  ownerTitle: "Configurează Helpovi",
  ownerIntro:
    "Ești prima persoană de aici. Poți administra acest spațiu de lucru și poți invita alți oameni.",
  dataMissing:
    "Dacă acest Helpovi avea deja o companie, oprește-te aici: datele ei nu sunt conectate la acest server.",
  dataMissingCheck:
    "Atunci nu crea un cont aici. Conectează din nou volumul sau folderul care conținea compania la /opt/data și repornește Helpovi. Compania revine cum era. Dacă este un Helpovi nou, continuă mai jos.",
  dataLost:
    "Acest server nu își păstrează datele. Tot ce conține se pierde când serverul este actualizat sau înlocuit. Conectează un volum numit sau un folder la /opt/data înainte să creezi contul.",
  ownerCode: "Cod de configurare",
  ownerCodeHint: "Codul de la finalul instalării sau HELPOVI_OWNER_CODE într-un container.",
  ownerCodeMissing: "Introdu codul de configurare",
  invitedTitle: "Ai primit o invitație",
  invitedIntro:
    "Creează un cont ca să lucrezi cu Boții din acest spațiu de lucru. Proprietarii pot citi ce scrii cu ei.",
  createAccount: "Creează un cont",
  toSignIn: "Mergi la conectare",
  unreachable: "Helpovi nu răspunde momentan.",
  name: "Nume",
  email: "E-mail",
  password: "Parolă",
  submitting: "Se trimite…",
  invalidEmail: "Introdu o adresă de e-mail validă",
  shortName: "Folosește cel puțin 2 caractere",
  shortPassword: "Folosește cel puțin 8 caractere",
  signInWithPasskey: "Conectează-te cu o cheie de acces",
  signInWithPassword: "Conectează-te cu parola",
  orPassword: "Sau folosește e-mailul și parola",
  passkeyWaiting: "Se așteaptă cheia de acces…",
  createAccountWithPasskey: "Creează un cont cu o cheie de acces",
  createAccountWithPassword: "Creează un cont cu parolă",
  usePasswordInstead: "Folosește o parolă",
  usePasskeyInstead: "Folosește o cheie de acces",
  code: {
    title: "Introdu codul",
    body: "Deschide aplicația de autentificare și introdu cele șase cifre pe care le afișează pentru acest spațiu de lucru.",
    label: "Cod din șase cifre",
    backupTitle: "Introdu un cod de rezervă",
    backupBody:
      "Folosește unul dintre codurile salvate când ai activat aplicația. Fiecare merge o singură dată.",
    backupLabel: "Cod de rezervă",
    useBackup: "Folosește un cod de rezervă",
    useApp: "Folosește aplicația de autentificare",
    trust: "Nu cere cod pe acest dispozitiv timp de 30 de zile",
    submit: "Continuă",
    checking: "Se verifică…",
  },
  passkeyNotHere:
    "Cheile de acces nu funcționează la această adresă, așa că acest cont folosește o parolă.",
};
