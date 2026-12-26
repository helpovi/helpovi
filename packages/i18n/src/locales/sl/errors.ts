import type { Translated } from "../../translation";

export const errors: Translated = {
  signUpClosed:
    "Za nov račun potrebujete vabilo. Za povezavo prosite osebo, ki je namestila Novogent.",
  invitationInvalid:
    "Ta povezava z vabilom ne deluje. Preverite, ali ste jo kopirali v celoti, ali prosite za novo.",
  invitationExpired: "To vabilo je poteklo. Prosite za novo povezavo.",
  invitationUsed: "To vabilo je že bilo uporabljeno. Prosite za novo povezavo.",
  invitationRevoked: "To vabilo je bilo preklicano. Prosite za novo povezavo.",
  ownerCodeInvalid:
    "Ta koda za nastavitev se ne ujema. Uporabite tisto, ki se izpiše na koncu namestitve.",
  invitationNotPending: "Tega vabila ni več mogoče preklicati.",
  accountClosed: "Lastnik je zaprl ta račun. Prosite ga, naj ga znova odpre.",
  wrongCredentials: "E-poštni naslov in geslo se ne ujemata.",
  emailTaken: "Račun s tem e-poštnim naslovom že obstaja. Prijavite se vanj.",
  passwordTooShort: "To geslo je prekratko.",
  passwordTooLong: "To geslo je predolgo.",
  wrongPassword: "Geslo ni pravilno.",
  passwordAlreadySet: "Ta račun že ima geslo. Če ga želite spremeniti, znova naložite stran.",
  passkeyCancelled: "Okno za ključ za dostop se je zaprlo. Ko boste pripravljeni, poskusite znova.",
  passkeyWrongAddress:
    "Ključi za dostop delujejo na glavnem naslovu tega delovnega prostora. Odprite Novogent tam ali uporabite geslo.",
  passkeyExists: "Ta naprava že ima ključ za dostop do tega računa.",
  passkeyNotRecognized:
    "Ta ključ za dostop tukaj ni več registriran. Prijavite se z geslom in nato dodajte novega.",
  passkeyUnsupported: "Ta naprava ne more shraniti ključa za dostop. Uporabite geslo.",
  signUpExpired: "Registracija je trajala predolgo in je potekla. Začnite znova.",
  sessionNotFresh: "Zaradi varnosti se pred to spremembo znova prijavite.",
  wrongCode: "Ta koda ni prava. Vnesite tisto, ki jo aplikacija kaže zdaj.",
  wrongBackupCode: "Ta rezervna koda ni prava ali je že bila uporabljena.",
  codeExpired: "Vnos kode je trajal predolgo. Prijavite se znova.",
  codeTries: "Preveč napačnih kod. Prijavite se znova.",
  codeLocked: "Preveč napačnih kod. Počakajte 15 minut in poskusite znova.",
  tooMany: "Preveč poskusov. Počakajte trenutek in poskusite znova.",
  forbidden: "Vaš račun tega ne sme. Prosite lastnika.",
  unknown: "Prišlo je do napake. Poskusite znova.",
  page: "Te strani ni bilo mogoče odpreti.",
  pageUpdated: "Novogent je posodobljen. Nalaganje nove različice…",
  pageRetry: "Znova naloži",
  noPage: "Na tem naslovu ni ničesar.",
  noPageBody: "Povezava je morda stara ali pa del manjka.",
  noPageAction: "Pojdi na Bote",
};
