import type { Translated } from "../../translation";

export const errors: Translated = {
  signUpClosed:
    "Du trenger en invitasjon for å opprette konto. Be den som satte opp Novogent, om en lenke.",
  invitationInvalid:
    "Denne invitasjonslenken fungerer ikke. Sjekk at du kopierte hele, eller be om en ny.",
  invitationExpired: "Invitasjonen er utløpt. Be om en ny lenke.",
  invitationUsed: "Invitasjonen er allerede brukt. Be om en ny lenke.",
  invitationRevoked: "Invitasjonen er trukket tilbake. Be om en ny lenke.",
  ownerCodeInvalid: "Oppsettkoden stemmer ikke. Bruk den du fikk på slutten av installasjonen.",
  invitationNotPending: "Denne invitasjonen kan ikke trekkes tilbake lenger.",
  accountClosed: "En eier har stengt denne kontoen. Be eieren åpne den igjen.",
  wrongCredentials: "Feil e-postadresse eller passord.",
  emailTaken: "Det finnes allerede en konto med denne e-postadressen. Logg inn i stedet.",
  passwordTooShort: "Passordet er for kort.",
  passwordTooLong: "Passordet er for langt.",
  wrongPassword: "Passordet er feil.",
  passwordAlreadySet:
    "Denne kontoen har allerede et passord. Last inn siden på nytt for å endre det.",
  passkeyCancelled: "Vinduet for tilgangsnøkkelen ble lukket. Prøv igjen når du er klar.",
  passkeyWrongAddress:
    "Tilgangsnøkler fungerer på hovedadressen til dette arbeidsområdet. Åpne Novogent der, eller bruk passordet ditt.",
  passkeyExists: "Denne enheten har allerede en tilgangsnøkkel for denne kontoen.",
  passkeyNotRecognized:
    "Denne tilgangsnøkkelen er ikke registrert her lenger. Logg inn med passordet ditt, og legg til en ny.",
  passkeyUnsupported: "Denne enheten kan ikke lagre en tilgangsnøkkel. Bruk et passord i stedet.",
  signUpExpired: "Registreringen tok for lang tid og er utløpt. Start på nytt.",
  sessionNotFresh: "Av sikkerhetshensyn må du logge inn på nytt før du endrer dette.",
  wrongCode: "Koden er ikke riktig. Skriv den appen viser nå.",
  wrongBackupCode: "Reservekoden er ikke riktig, eller den er allerede brukt.",
  codeExpired: "Koden tok for lang tid. Logg inn på nytt.",
  codeTries: "For mange feil koder. Logg inn på nytt.",
  codeLocked: "For mange feil koder. Vent 15 minutter og prøv igjen.",
  tooMany: "For mange forsøk. Vent litt og prøv igjen.",
  forbidden: "Kontoen din kan ikke gjøre dette. Spør en eier.",
  unknown: "Noe gikk galt. Prøv igjen.",
  page: "Kunne ikke åpne denne siden.",
  pageUpdated: "Novogent er oppdatert. Laster inn den nye versjonen…",
  pageRetry: "Last inn på nytt",
  noPage: "Det er ingenting på denne adressen.",
  noPageBody: "Lenken kan være gammel, eller en del mangler.",
  noPageAction: "Gå til Botene",
};
