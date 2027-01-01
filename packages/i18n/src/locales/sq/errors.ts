import type { Translated } from "../../translation";

export const errors: Translated = {
  signUpClosed:
    "Për një llogari të re duhet ftesë. Kërkoji një link një pronari të hapësirës së punës.",
  invitationInvalid:
    "Ky link ftese nuk vlen. Kontrollo nëse e ke kopjuar të plotë ose kërko një të ri.",
  invitationExpired: "Kjo ftesë ka skaduar. Kërko një link të ri.",
  invitationUsed: "Kjo ftesë është përdorur tashmë. Kërko një link të ri.",
  invitationRevoked: "Kjo ftesë u anulua. Kërko një link të ri.",
  ownerCodeInvalid:
    "Ky kod konfigurimi nuk është i saktë. Përdor atë që u shfaq në fund të instalimit.",
  invitationNotPending: "Kjo ftesë nuk anulohet dot më.",
  accountClosed: "Këtë llogari e mbylli një pronar. Kërkoji ta hapë përsëri.",
  wrongCredentials: "Emaili dhe fjalëkalimi nuk përputhen.",
  emailTaken: "Ekziston tashmë një llogari me këtë email. Hyr me të.",
  passwordTooShort: "Ky fjalëkalim është shumë i shkurtër.",
  passwordTooLong: "Ky fjalëkalim është shumë i gjatë.",
  wrongPassword: "Fjalëkalimi nuk është i saktë.",
  passwordAlreadySet: "Kjo llogari ka tashmë një fjalëkalim. Për ta ndryshuar, ringarko faqen.",
  passkeyCancelled: "Dritarja e çelësit të kalimit u mbyll. Provo përsëri kur të duash.",
  passkeyWrongAddress:
    "Çelësat e kalimit punojnë te adresa kryesore e kësaj hapësire pune. Hape Helpovi atje ose përdor fjalëkalimin.",
  passkeyExists: "Kjo pajisje ka tashmë një çelës kalimi për këtë llogari.",
  passkeyNotRecognized:
    "Ky çelës kalimi nuk është më i regjistruar këtu. Hyr me fjalëkalim, pastaj shto një të ri.",
  passkeyUnsupported: "Kjo pajisje nuk ruan dot çelësa kalimi. Përdor një fjalëkalim.",
  signUpExpired: "Krijimi i llogarisë zgjati shumë dhe skadoi. Fillo nga e para.",
  sessionNotFresh: "Për sigurinë tënde, hyr përsëri para se ta ndryshosh këtë.",
  wrongCode: "Ai kod nuk është i saktë. Shkruaj atë që shfaq tani aplikacioni.",
  wrongBackupCode: "Ai kod rezervë nuk është i saktë ose është përdorur tashmë.",
  codeExpired: "Kodi vonoi shumë. Hyr përsëri.",
  codeTries: "Tepër kode të gabuara. Hyr përsëri.",
  codeLocked: "Tepër kode të gabuara. Prit 15 minuta, pastaj provo përsëri.",
  tooMany: "Tepër përpjekje. Prit pak, pastaj provo përsëri.",
  forbidden: "Llogaria jote nuk e ka lejen për këtë. Pyet një pronar.",
  unknown: "Diçka shkoi keq. Provo përsëri.",
  page: "Kjo faqe nuk u hap.",
  pageUpdated: "Helpovi u përditësua. Po ngarkohet versioni i ri…",
  pageRetry: "Ringarko",
  noPage: "Në këtë adresë nuk ka asgjë.",
  noPageBody: "Linku mund të jetë i vjetër ose i mungon një pjesë.",
  noPageAction: "Shko te Botët",
};
