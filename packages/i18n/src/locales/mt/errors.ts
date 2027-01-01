import type { Translated } from "../../translation";

export const errors: Translated = {
  signUpClosed:
    "Biex tiftaħ kont trid stedina. Itlob link lil wieħed mis-sidien tal-ispazju tax-xogħol.",
  invitationInvalid:
    "Dan il-link tal-istedina ma jaħdimx. Ara li kkupjajtu kollu, jew itlob wieħed ġdid.",
  invitationExpired: "Din l-istedina skadiet. Itlob link ġdid.",
  invitationUsed: "Din l-istedina diġà ntużat. Itlob link ġdid.",
  invitationRevoked: "Din l-istedina ġiet ikkanċellata. Itlob link ġdid.",
  ownerCodeInvalid:
    "Dan il-kodiċi tal-issettjar ma jaqbilx. Uża dak li ħareġ fi tmiem l-installazzjoni.",
  invitationNotPending: "Din l-istedina m’għadekx tista’ tikkanċellaha.",
  accountClosed: "Wieħed mis-sidien għalaq dan il-kont. Itolbu jerġa’ jiftħu.",
  wrongCredentials: "L-email u l-password ma jaqblux.",
  emailTaken: "Diġà hemm kont b’din l-email. Idħol minflok.",
  passwordTooShort: "Din il-password qasira wisq.",
  passwordTooLong: "Din il-password twila wisq.",
  wrongPassword: "Il-password mhix tajba.",
  passwordAlreadySet: "Dan il-kont diġà għandu password. Biex tibdilha, erġa’ llowdja l-paġna.",
  passkeyCancelled: "It-tieqa tal-passkey ingħalqet. Erġa’ pprova meta tkun trid.",
  passkeyWrongAddress:
    "Il-passkeys jaħdmu mill-indirizz prinċipali ta’ dan l-ispazju tax-xogħol. Iftaħ Helpovi minn hemm jew uża l-password.",
  passkeyExists: "Dan l-apparat diġà għandu passkey għal dan il-kont.",
  passkeyNotRecognized:
    "Din il-passkey m’għadhiex irreġistrata hawn. Idħol bil-password, imbagħad żid waħda ġdida.",
  passkeyUnsupported: "Dan l-apparat ma jistax jissejvja passkey. Uża password minflok.",
  signUpExpired: "Ir-reġistrazzjoni damet wisq u skadiet. Erġa’ ibda.",
  sessionNotFresh: "Għas-sigurtà tiegħek, erġa’ idħol qabel ma tibdel dan.",
  wrongCode: "Dan il-kodiċi mhux tajjeb. Daħħal dak li turi l-app issa.",
  wrongBackupCode: "Dan il-kodiċi ta’ riżerva mhux tajjeb, jew diġà ntuża.",
  codeExpired: "Il-kodiċi dam wisq. Erġa’ idħol.",
  codeTries: "Wisq kodiċijiet ħżiena. Erġa’ idħol.",
  codeLocked: "Wisq kodiċijiet ħżiena. Stenna 15-il minuta, imbagħad erġa’ pprova.",
  tooMany: "Wisq tentattivi. Stenna ftit, imbagħad erġa’ pprova.",
  forbidden: "Il-kont tiegħek ma jistax jagħmel dan. Staqsi lil wieħed mis-sidien.",
  unknown: "Inqalgħet problema. Erġa’ pprova.",
  page: "Din il-paġna ma nfetħitx.",
  pageUpdated: "Helpovi ġie aġġornat. Qed tillowdja l-verżjoni l-ġdida…",
  pageRetry: "Erġa’ llowdja",
  noPage: "M’hemm xejn f’dan l-indirizz.",
  noPageBody: "Il-link jista’ jkun antik, jew hemm parti nieqsa minnu.",
  noPageAction: "Mur għall-Bots",
};
