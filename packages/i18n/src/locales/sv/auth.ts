import type { Translated } from "../../translation";

export const auth: Translated = {
  signIn: "Logga in",
  signOut: "Logga ut",
  welcomeBack: "Välkommen tillbaka",
  signInHint: "Ny här? Be den som installerade Helpovi om en inbjudningslänk.",
  ownerTitle: "Kom igång med Helpovi",
  ownerIntro: "Du är först på plats. Du kan sköta arbetsytan och bjuda in andra.",
  dataMissing:
    "Om det redan fanns ett företag i det här Helpovi, stanna här: dess data är inte kopplade till den här servern.",
  dataMissingCheck:
    "Skapa i så fall inget konto här. Anslut volymen eller mappen som företaget låg i till /opt/data igen och starta om Helpovi. Företaget kommer tillbaka som det var. Är det här ett nytt Helpovi, fortsätt nedan.",
  dataLost:
    "Den här servern behåller inte sina data. Allt i den går förlorat när servern uppdateras eller byts ut. Anslut en namngiven volym eller en mapp till /opt/data innan du skapar kontot.",
  ownerCode: "Installationskod",
  ownerCodeHint:
    "Koden som visades när installationen var klar, eller HELPOVI_OWNER_CODE i en container.",
  ownerCodeMissing: "Skriv installationskoden",
  invitedTitle: "Du är inbjuden",
  invitedIntro:
    "Skapa ett konto för att jobba med Botarna i den här arbetsytan. Dess ägare kan läsa det du skriver med dem.",
  createAccount: "Skapa konto",
  toSignIn: "Till inloggningen",
  unreachable: "Helpovi går inte att nå just nu.",
  name: "Namn",
  email: "E-postadress",
  password: "Lösenord",
  submitting: "Ett ögonblick…",
  invalidEmail: "Skriv en giltig e-postadress",
  shortName: "Använd minst 2 tecken",
  shortPassword: "Använd minst 8 tecken",
  signInWithPasskey: "Logga in med lösennyckel",
  signInWithPassword: "Logga in med lösenord",
  orPassword: "Eller använd e-postadress och lösenord",
  passkeyWaiting: "Väntar på din lösennyckel…",
  createAccountWithPasskey: "Skapa konto med lösennyckel",
  createAccountWithPassword: "Skapa konto med lösenord",
  usePasswordInstead: "Använd lösenord i stället",
  usePasskeyInstead: "Använd lösennyckel i stället",
  code: {
    title: "Ange din kod",
    body: "Öppna autentiseringsappen och ange de sex siffror den visar för den här arbetsytan.",
    label: "Sexsiffrig kod",
    backupTitle: "Ange en reservkod",
    backupBody:
      "Använd en av koderna som du sparade när du slog på appen. Varje kod fungerar en gång.",
    backupLabel: "Reservkod",
    useBackup: "Använd en reservkod",
    useApp: "Använd autentiseringsappen",
    trust: "Fråga inte efter kod på den här enheten på 30 dagar",
    submit: "Fortsätt",
    checking: "Kontrollerar…",
  },
  passkeyNotHere: "Lösennycklar fungerar inte på den här adressen, så kontot får ett lösenord.",
};
