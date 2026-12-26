import type { Translated } from "../../translation";

export const errors: Translated = {
  signUpClosed:
    "Naujai paskyrai reikia kvietimo. Nuorodos paprašykite žmogaus, kuris įdiegė „Novogent“.",
  invitationInvalid:
    "Ši kvietimo nuoroda neveikia. Patikrinkite, ar nukopijavote ją visą, arba paprašykite naujos.",
  invitationExpired: "Šis kvietimas nebegalioja. Paprašykite naujos nuorodos.",
  invitationUsed: "Šis kvietimas jau panaudotas. Paprašykite naujos nuorodos.",
  invitationRevoked: "Šis kvietimas atšauktas. Paprašykite naujos nuorodos.",
  ownerCodeInvalid:
    "Sąrankos kodas neteisingas. Įveskite tą, kuris buvo parodytas diegimo pabaigoje.",
  invitationNotPending: "Šio kvietimo atšaukti nebegalima.",
  accountClosed: "Šią paskyrą uždarė savininkas. Paprašykite jį atidaryti iš naujo.",
  wrongCredentials: "Neteisingas el. paštas arba slaptažodis.",
  emailTaken: "Paskyra su šiuo el. pašto adresu jau yra. Prisijunkite prie jos.",
  passwordTooShort: "Šis slaptažodis per trumpas.",
  passwordTooLong: "Šis slaptažodis per ilgas.",
  wrongPassword: "Slaptažodis neteisingas.",
  passwordAlreadySet:
    "Ši paskyra jau turi slaptažodį. Jei norite jį pakeisti, įkelkite puslapį iš naujo.",
  passkeyCancelled: "Prieigos rakto langas uždarytas. Kai būsite pasiruošę, bandykite dar kartą.",
  passkeyWrongAddress:
    "Prieigos raktai veikia pagrindiniu šios darbo erdvės adresu. Atidarykite „Novogent“ tuo adresu arba įveskite slaptažodį.",
  passkeyExists: "Šiame įrenginyje šios paskyros prieigos raktas jau yra.",
  passkeyNotRecognized:
    "Šis prieigos raktas čia nebeužregistruotas. Prisijunkite su slaptažodžiu ir pridėkite naują.",
  passkeyUnsupported: "Šis įrenginys negali išsaugoti prieigos rakto. Naudokite slaptažodį.",
  signUpExpired: "Registracija užtruko per ilgai ir nebegalioja. Pradėkite iš naujo.",
  sessionNotFresh: "Dėl saugumo prieš tai keisdami prisijunkite iš naujo.",
  wrongCode: "Šis kodas neteisingas. Įveskite tą, kurį programėlė rodo dabar.",
  wrongBackupCode: "Šis atsarginis kodas neteisingas arba jau panaudotas.",
  codeExpired: "Kodas užtruko per ilgai. Prisijunkite iš naujo.",
  codeTries: "Per daug neteisingų kodų. Prisijunkite iš naujo.",
  codeLocked: "Per daug neteisingų kodų. Palaukite 15 min. ir bandykite dar kartą.",
  tooMany: "Per daug bandymų. Palaukite ir bandykite dar kartą.",
  forbidden: "Jūsų paskyrai to daryti negalima. Kreipkitės į savininką.",
  unknown: "Įvyko klaida. Bandykite dar kartą.",
  page: "Šio puslapio atidaryti nepavyko.",
  pageUpdated: "„Novogent“ atnaujintas. Įkeliama nauja versija…",
  pageRetry: "Įkelti iš naujo",
  noPage: "Šiuo adresu nieko nėra.",
  noPageBody: "Nuoroda gali būti sena arba jai trūksta dalies.",
  noPageAction: "Eiti į Botus",
};
