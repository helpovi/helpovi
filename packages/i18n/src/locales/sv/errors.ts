import type { Translated } from "../../translation";

export const errors: Translated = {
  signUpClosed:
    "Det krävs en inbjudan för att skapa konto. Be den som installerade Novogent om en länk.",
  invitationInvalid:
    "Inbjudningslänken fungerar inte. Kontrollera att du fick med hela länken eller be om en ny.",
  invitationExpired: "Inbjudan har gått ut. Be om en ny länk.",
  invitationUsed: "Inbjudan har redan använts. Be om en ny länk.",
  invitationRevoked: "Inbjudan har återkallats. Be om en ny länk.",
  ownerCodeInvalid:
    "Installationskoden stämmer inte. Använd den som visades i slutet av installationen.",
  invitationNotPending: "Inbjudan går inte längre att återkalla.",
  accountClosed: "En ägare har stängt kontot. Be dem öppna det igen.",
  wrongCredentials: "E-postadressen och lösenordet stämmer inte överens.",
  emailTaken: "Det finns redan ett konto med den e-postadressen. Logga in i stället.",
  passwordTooShort: "Lösenordet är för kort.",
  passwordTooLong: "Lösenordet är för långt.",
  wrongPassword: "Fel lösenord.",
  passwordAlreadySet: "Kontot har redan ett lösenord. Ladda om sidan om du vill ändra det.",
  passkeyCancelled: "Rutan för lösennyckeln stängdes. Försök igen när du är redo.",
  passkeyWrongAddress:
    "Lösennycklar fungerar på arbetsytans huvudadress. Öppna Novogent där eller använd ditt lösenord.",
  passkeyExists: "Den här enheten har redan en lösennyckel för kontot.",
  passkeyNotRecognized:
    "Lösennyckeln är inte längre registrerad här. Logga in med lösenordet och lägg till en ny.",
  passkeyUnsupported: "Den här enheten kan inte spara lösennycklar. Använd ett lösenord i stället.",
  signUpExpired: "Det tog för lång tid att skapa kontot. Börja om från början.",
  sessionNotFresh: "För din säkerhet, logga in igen innan du ändrar det här.",
  wrongCode: "Koden är fel. Ange den som appen visar nu.",
  wrongBackupCode: "Reservkoden är fel eller har redan använts.",
  codeExpired: "Det tog för lång tid med koden. Logga in igen.",
  codeTries: "För många felaktiga koder. Logga in igen.",
  codeLocked: "För många felaktiga koder. Vänta 15 minuter och försök sedan igen.",
  tooMany: "För många försök. Vänta en stund och försök igen.",
  forbidden: "Ditt konto får inte göra det här. Fråga en ägare.",
  unknown: "Något gick fel. Försök igen.",
  page: "Det gick inte att öppna sidan.",
  pageUpdated: "Novogent har uppdaterats. Laddar den nya versionen…",
  pageRetry: "Ladda om",
  noPage: "Det finns inget på den här adressen.",
  noPageBody: "Länken kan vara gammal eller sakna en del.",
  noPageAction: "Gå till Botarna",
};
