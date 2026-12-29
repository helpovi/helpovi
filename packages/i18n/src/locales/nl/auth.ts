import type { Translated } from "../../translation";

export const auth: Translated = {
  signIn: "Inloggen",
  signOut: "Uitloggen",
  welcomeBack: "Welkom terug",
  signInHint: "Nieuw hier? Vraag een uitnodigingslink aan degene die Helpovi heeft geïnstalleerd.",
  ownerTitle: "Helpovi instellen",
  ownerIntro: "Je bent hier de eerste. Je kunt deze werkruimte beheren en anderen uitnodigen.",
  dataMissing:
    "Had deze Helpovi al een bedrijf? Stop dan hier: de gegevens daarvan zijn niet met deze server verbonden.",
  dataMissingCheck:
    "Maak dan hier geen account aan. Koppel het volume of de map met het bedrijf weer aan /opt/data en start Helpovi opnieuw. Je bedrijf komt terug zoals het was. Is dit een nieuwe Helpovi, ga dan hieronder verder.",
  dataLost:
    "Deze server bewaart zijn gegevens niet. Alles erin gaat verloren als de server wordt bijgewerkt of vervangen. Koppel een benoemd volume of een map aan /opt/data voordat je het account aanmaakt.",
  ownerCode: "Installatiecode",
  ownerCodeHint:
    "De code die je aan het eind van de installatie kreeg, of HELPOVI_OWNER_CODE bij een container.",
  ownerCodeMissing: "Vul de installatiecode in",
  invitedTitle: "Je bent uitgenodigd",
  invitedIntro:
    "Maak een account om met de Bots in deze werkruimte te werken. De eigenaren kunnen lezen wat je met ze schrijft.",
  createAccount: "Account aanmaken",
  toSignIn: "Naar inloggen",
  unreachable: "Helpovi is nu niet bereikbaar.",
  name: "Naam",
  email: "E-mailadres",
  password: "Wachtwoord",
  submitting: "Bezig…",
  invalidEmail: "Vul een geldig e-mailadres in",
  shortName: "Gebruik minstens 2 tekens",
  shortPassword: "Gebruik minstens 8 tekens",
  signInWithPasskey: "Inloggen met een toegangssleutel",
  signInWithPassword: "Inloggen met wachtwoord",
  orPassword: "Of gebruik je e-mailadres en wachtwoord",
  passkeyWaiting: "Wachten op je toegangssleutel…",
  createAccountWithPasskey: "Account aanmaken met een toegangssleutel",
  createAccountWithPassword: "Account aanmaken met een wachtwoord",
  usePasswordInstead: "Liever een wachtwoord gebruiken",
  usePasskeyInstead: "Liever een toegangssleutel gebruiken",
  code: {
    title: "Voer je code in",
    body: "Open je authenticator-app en voer de zes cijfers in die hij voor deze werkruimte toont.",
    label: "Code van zes cijfers",
    backupTitle: "Voer een back-upcode in",
    backupBody:
      "Gebruik een van de codes die je bewaarde toen je de app aanzette. Elke code werkt één keer.",
    backupLabel: "Back-upcode",
    useBackup: "Back-upcode gebruiken",
    useApp: "Authenticator-app gebruiken",
    trust: "30 dagen geen code vragen op dit apparaat",
    submit: "Doorgaan",
    checking: "Controleren…",
  },
  passkeyNotHere:
    "Toegangssleutels werken niet op dit adres. Daarom krijgt dit account een wachtwoord.",
};
