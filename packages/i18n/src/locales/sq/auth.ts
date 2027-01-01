import type { Translated } from "../../translation";

export const auth: Translated = {
  signIn: "Hyr",
  signOut: "Dil",
  welcomeBack: "Mirë se u ktheve",
  signInHint: "Nuk ke llogari? Kërkoji një link ftese një pronari të hapësirës së punës.",
  ownerTitle: "Konfiguro Helpovi",
  ownerIntro:
    "Je personi i parë këtu. Mund ta administrosh këtë hapësirë pune dhe të ftosh të tjerë.",
  dataMissing:
    "Nëse ky Helpovi kishte tashmë një kompani, ndalu këtu: të dhënat e saj nuk janë të lidhura me këtë server.",
  dataMissingCheck:
    "Atëherë mos krijo llogari këtu. Lidhe përsëri te /opt/data vëllimin ose dosjen ku ishte kompania dhe rinise Helpovi. Kompania jote kthehet siç ishte. Nëse ky është një Helpovi i ri, vazhdo më poshtë.",
  dataLost:
    "Ky server nuk i ruan të dhënat e veta. Gjithçka në të humbet kur serveri përditësohet ose zëvendësohet. Lidh një vëllim me emër ose një dosje te /opt/data para se të krijosh llogarinë.",
  ownerCode: "Kodi i konfigurimit",
  ownerCodeHint: "Kodi që u shfaq në fund të instalimit, ose HELPOVI_OWNER_CODE në një kontejner.",
  ownerCodeMissing: "Shkruaj kodin e konfigurimit",
  invitedTitle: "Ke një ftesë",
  invitedIntro:
    "Krijo një llogari për të punuar me Botët e kësaj hapësire pune. Pronarët e saj mund të lexojnë atë që u shkruan.",
  createAccount: "Krijo llogarinë",
  toSignIn: "Shko te hyrja",
  unreachable: "Helpovi nuk përgjigjet tani.",
  name: "Emri",
  email: "Emaili",
  password: "Fjalëkalimi",
  submitting: "Po dërgohet…",
  invalidEmail: "Shkruaj një adresë emaili të vlefshme",
  shortName: "Përdor të paktën 2 karaktere",
  shortPassword: "Përdor të paktën 8 karaktere",
  signInWithPasskey: "Hyr me çelës kalimi",
  signInWithPassword: "Hyr me fjalëkalim",
  orPassword: "Ose përdor emailin dhe fjalëkalimin",
  passkeyWaiting: "Në pritje të çelësit të kalimit…",
  createAccountWithPasskey: "Krijo llogari me çelës kalimi",
  createAccountWithPassword: "Krijo llogari me fjalëkalim",
  usePasswordInstead: "Përdor më mirë një fjalëkalim",
  usePasskeyInstead: "Përdor më mirë një çelës kalimi",
  code: {
    title: "Shkruaj kodin",
    body: "Hap aplikacionin autentifikues dhe shkruaj gjashtë shifrat që shfaq për këtë hapësirë pune.",
    label: "Kodi me gjashtë shifra",
    backupTitle: "Shkruaj një kod rezervë",
    backupBody:
      "Përdor një nga kodet që ruajte kur e aktivizove aplikacionin. Secili vlen një herë.",
    backupLabel: "Kodi rezervë",
    useBackup: "Përdor një kod rezervë",
    useApp: "Përdor aplikacionin autentifikues",
    trust: "Mos kërko kod në këtë pajisje për 30 ditë",
    submit: "Vazhdo",
    checking: "Po kontrollohet…",
  },
  passkeyNotHere:
    "Çelësat e kalimit nuk funksionojnë në këtë adresë, ndaj kjo llogari përdor fjalëkalim.",
};
