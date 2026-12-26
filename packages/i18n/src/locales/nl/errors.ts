import type { Translated } from "../../translation";

export const errors: Translated = {
  signUpClosed:
    "Voor een nieuw account heb je een uitnodiging nodig. Vraag een link aan degene die Novogent heeft geïnstalleerd.",
  invitationInvalid:
    "Deze uitnodigingslink werkt niet. Controleer of je de hele link hebt gekopieerd of vraag om een nieuwe.",
  invitationExpired: "Deze uitnodiging is verlopen. Vraag om een nieuwe link.",
  invitationUsed: "Deze uitnodiging is al gebruikt. Vraag om een nieuwe link.",
  invitationRevoked: "Deze uitnodiging is ingetrokken. Vraag om een nieuwe link.",
  ownerCodeInvalid:
    "Deze installatiecode klopt niet. Gebruik de code die je aan het eind van de installatie zag.",
  invitationNotPending: "Deze uitnodiging kun je niet meer intrekken.",
  accountClosed: "Een eigenaar heeft dit account gesloten. Vraag die persoon het weer te openen.",
  wrongCredentials: "Dit e-mailadres en wachtwoord horen niet bij elkaar.",
  emailTaken: "Er is al een account met dit e-mailadres. Log daarmee in.",
  passwordTooShort: "Dit wachtwoord is te kort.",
  passwordTooLong: "Dit wachtwoord is te lang.",
  wrongPassword: "Dat wachtwoord klopt niet.",
  passwordAlreadySet:
    "Dit account heeft al een wachtwoord. Laad de pagina opnieuw om het te wijzigen.",
  passkeyCancelled:
    "Het venster voor de toegangssleutel is gesloten. Probeer het opnieuw als je zover bent.",
  passkeyWrongAddress:
    "Toegangssleutels werken op het hoofdadres van deze werkruimte. Open Novogent daar of gebruik je wachtwoord.",
  passkeyExists: "Dit apparaat heeft al een toegangssleutel voor dit account.",
  passkeyNotRecognized:
    "Deze toegangssleutel is hier niet meer bekend. Log in met je wachtwoord en voeg een nieuwe toe.",
  passkeyUnsupported: "Dit apparaat kan geen toegangssleutel bewaren. Gebruik een wachtwoord.",
  signUpExpired: "Het aanmaken van je account heeft te lang geduurd. Begin opnieuw.",
  sessionNotFresh: "Log voor je veiligheid opnieuw in voordat je dit wijzigt.",
  wrongCode: "Die code klopt niet. Voer de code in die de app nu toont.",
  wrongBackupCode: "Die back-upcode klopt niet of is al gebruikt.",
  codeExpired: "De code duurde te lang. Log opnieuw in.",
  codeTries: "Te veel foute codes. Log opnieuw in.",
  codeLocked: "Te veel foute codes. Wacht 15 minuten en probeer het opnieuw.",
  tooMany: "Te veel pogingen. Wacht even en probeer het opnieuw.",
  forbidden: "Je account mag dit niet. Vraag het een eigenaar.",
  unknown: "Er is iets misgegaan. Probeer het opnieuw.",
  page: "Deze pagina openen is niet gelukt.",
  pageUpdated: "Novogent is bijgewerkt. De nieuwe versie wordt geladen…",
  pageRetry: "Opnieuw laden",
  noPage: "Er staat niets op dit adres.",
  noPageBody: "De link is misschien oud, of er ontbreekt een stuk.",
  noPageAction: "Naar de Bots",
};
