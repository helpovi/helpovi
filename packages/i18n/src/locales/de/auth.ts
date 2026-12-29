import type { Translated } from "../../translation";

export const auth: Translated = {
  signIn: "Anmelden",
  signOut: "Abmelden",
  welcomeBack: "Willkommen zurück",
  signInHint: "Neu hier? Frag die Person, die Helpovi eingerichtet hat, nach einem Einladungslink.",
  ownerTitle: "Helpovi einrichten",
  ownerIntro:
    "Du bist die erste Person hier. Du kannst diesen Workspace verwalten und andere einladen.",
  dataMissing:
    "Wenn dieses Helpovi schon ein Unternehmen hatte, hör hier auf: Dessen Daten sind nicht mit diesem Server verbunden.",
  dataMissingCheck:
    "Erstelle dann hier kein Konto. Verbinde das Volume oder den Ordner, in dem das Unternehmen lag, wieder unter /opt/data und starte Helpovi neu. Dein Unternehmen ist dann wie vorher. Ist dies ein neues Helpovi, mach unten weiter.",
  dataLost:
    "Dieser Server behält seine Daten nicht. Alles darauf geht verloren, wenn der Server aktualisiert oder ersetzt wird. Verbinde ein benanntes Volume oder einen Ordner unter /opt/data, bevor du das Konto erstellst.",
  ownerCode: "Einrichtungscode",
  ownerCodeHint:
    "Der Code vom Ende der Installation, in einem Container der Wert von HELPOVI_OWNER_CODE.",
  ownerCodeMissing: "Gib den Einrichtungscode ein",
  invitedTitle: "Du bist eingeladen",
  invitedIntro:
    "Erstelle ein Konto, um mit den Bots in diesem Workspace zu arbeiten. Die Admins können lesen, was du ihnen schreibst.",
  createAccount: "Konto erstellen",
  toSignIn: "Zur Anmeldung",
  unreachable: "Helpovi ist gerade nicht erreichbar.",
  name: "Name",
  email: "E-Mail",
  password: "Passwort",
  submitting: "Einen Moment…",
  invalidEmail: "Gib eine gültige E-Mail-Adresse ein",
  shortName: "Mindestens 2 Zeichen",
  shortPassword: "Mindestens 8 Zeichen",
  signInWithPasskey: "Mit Passkey anmelden",
  signInWithPassword: "Mit Passwort anmelden",
  orPassword: "Oder mit E-Mail und Passwort",
  passkeyWaiting: "Warten auf deinen Passkey…",
  createAccountWithPasskey: "Konto mit Passkey erstellen",
  createAccountWithPassword: "Konto mit Passwort erstellen",
  usePasswordInstead: "Stattdessen Passwort verwenden",
  usePasskeyInstead: "Stattdessen Passkey verwenden",
  code: {
    title: "Gib deinen Code ein",
    body: "Öffne deine Authenticator-App und gib die sechs Ziffern ein, die sie für diesen Workspace zeigt.",
    label: "Sechsstelliger Code",
    backupTitle: "Gib einen Ersatzcode ein",
    backupBody:
      "Nimm einen der Codes, die du beim Einschalten der App gespeichert hast. Jeder funktioniert einmal.",
    backupLabel: "Ersatzcode",
    useBackup: "Ersatzcode verwenden",
    useApp: "Authenticator-App verwenden",
    trust: "Auf diesem Gerät 30 Tage lang nicht nach einem Code fragen",
    submit: "Weiter",
    checking: "Wird geprüft…",
  },
  passkeyNotHere:
    "Unter dieser Adresse funktionieren keine Passkeys. Dieses Konto nutzt deshalb ein Passwort.",
};
