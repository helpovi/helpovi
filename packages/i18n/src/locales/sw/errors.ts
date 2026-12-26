import type { Translated } from "../../translation";

export const errors: Translated = {
  signUpClosed:
    "Ili kufungua akaunti mpya unahitaji mwaliko. Mwombe mtu aliyesakinisha Novogent akupe kiungo.",
  invitationInvalid:
    "Kiungo hiki cha mwaliko hakifanyi kazi. Hakikisha umekinakili chote, au omba kingine.",
  invitationExpired: "Muda wa mwaliko huu umekwisha. Omba kiungo kipya.",
  invitationUsed: "Mwaliko huu umeshatumika. Omba kiungo kipya.",
  invitationRevoked: "Mwaliko huu ulighairiwa. Omba kiungo kipya.",
  ownerCodeInvalid:
    "Msimbo huu wa maandalizi haulingani. Tumia ulioonyeshwa mwishoni mwa usakinishaji.",
  invitationNotPending: "Mwaliko huu hauwezi kughairiwa tena.",
  accountClosed: "Mmiliki amefunga akaunti hii. Mwombe aifungue tena.",
  wrongCredentials: "Barua pepe na nenosiri havilingani.",
  emailTaken: "Tayari kuna akaunti yenye barua pepe hii. Ingia badala yake.",
  passwordTooShort: "Nenosiri hili ni fupi mno.",
  passwordTooLong: "Nenosiri hili ni refu mno.",
  wrongPassword: "Nenosiri si sahihi.",
  passwordAlreadySet: "Akaunti hii tayari ina nenosiri. Pakia ukurasa upya ili kulibadilisha.",
  passkeyCancelled: "Dirisha la ufunguo wa siri limefungwa. Jaribu tena ukiwa tayari.",
  passkeyWrongAddress:
    "Funguo za siri hufanya kazi kwenye anwani kuu ya eneo hili la kazi. Fungua Novogent huko, au tumia nenosiri.",
  passkeyExists: "Kifaa hiki tayari kina ufunguo wa siri wa akaunti hii.",
  passkeyNotRecognized:
    "Ufunguo huu wa siri hautambuliki tena hapa. Ingia kwa nenosiri, kisha uongeze mpya.",
  passkeyUnsupported: "Kifaa hiki hakiwezi kuhifadhi ufunguo wa siri. Tumia nenosiri badala yake.",
  signUpExpired: "Umechukua muda mrefu kufungua akaunti, na muda umekwisha. Anza tena.",
  sessionNotFresh: "Kwa usalama wako, ingia tena kabla ya kubadilisha hii.",
  wrongCode: "Msimbo huo si sahihi. Weka ule unaoonyeshwa na programu sasa.",
  wrongBackupCode: "Msimbo huo mbadala si sahihi, au umeshatumika.",
  codeExpired: "Msimbo ulichukua muda mrefu mno. Ingia tena.",
  codeTries: "Misimbo mingi mno si sahihi. Ingia tena.",
  codeLocked: "Misimbo mingi mno si sahihi. Subiri dakika 15, kisha ujaribu tena.",
  tooMany: "Umejaribu mara nyingi mno. Subiri kidogo, kisha ujaribu tena.",
  forbidden: "Akaunti yako hairuhusiwi kufanya hivi. Mwombe mmiliki.",
  unknown: "Kuna hitilafu imetokea. Jaribu tena.",
  page: "Ukurasa huu umeshindwa kufunguka.",
  pageUpdated: "Novogent imesasishwa. Inapakia toleo jipya…",
  pageRetry: "Pakia upya",
  noPage: "Hakuna kitu kwenye anwani hii.",
  noPageBody: "Huenda kiungo ni cha zamani, au sehemu yake inakosekana.",
  noPageAction: "Nenda kwa Bot",
};
