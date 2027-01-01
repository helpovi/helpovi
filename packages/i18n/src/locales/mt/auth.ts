import type { Translated } from "../../translation";

export const auth: Translated = {
  signIn: "Idħol",
  signOut: "Oħroġ",
  welcomeBack: "Merħba mill-ġdid",
  signInHint:
    "L-ewwel darba hawn? Itlob link ta’ stedina lil wieħed mis-sidien tal-ispazju tax-xogħol.",
  ownerTitle: "Issettja Helpovi",
  ownerIntro:
    "Int l-ewwel persuna hawn. Tista’ tmexxi dan l-ispazju tax-xogħol u tistieden lil ħaddieħor.",
  dataMissing:
    "Jekk dan in-Helpovi diġà kellu kumpanija, ieqaf hawn: id-dejta tagħha mhix ikkonnettjata ma’ dan is-server.",
  dataMissingCheck:
    "F’dak il-każ toħloqx kont hawn. Erġa’ kkonnettja f’/opt/data l-volum jew il-folder li kien iżomm il-kumpanija u rristartja Helpovi. Il-kumpanija terġa’ tiġi kif kienet. Jekk dan hu Helpovi ġdid, kompli hawn taħt.",
  dataLost:
    "Dan is-server ma jżommx id-dejta tiegħu. Kull ma fih jintilef meta s-server jiġi aġġornat jew mibdul. Ikkonnettja volum b’isem jew folder f’/opt/data qabel ma toħloq il-kont.",
  ownerCode: "Kodiċi tal-issettjar",
  ownerCodeHint:
    "Il-kodiċi li ħareġ fi tmiem l-installazzjoni, jew HELPOVI_OWNER_CODE f’container.",
  ownerCodeMissing: "Daħħal il-kodiċi tal-issettjar",
  invitedTitle: "Għandek stedina",
  invitedIntro:
    "Oħloq kont biex taħdem mal-Bots f’dan l-ispazju tax-xogħol. Is-sidien tiegħu jistgħu jaqraw dak li tikteb magħhom.",
  createAccount: "Oħloq kont",
  toSignIn: "Mur għad-dħul",
  unreachable: "Helpovi mhux qed jirrispondi bħalissa.",
  name: "Isem",
  email: "Email",
  password: "Password",
  submitting: "Qed jintbagħat…",
  invalidEmail: "Daħħal indirizz tal-email validu",
  shortName: "Uża mill-inqas 2 karattri",
  shortPassword: "Uża mill-inqas 8 karattri",
  signInWithPasskey: "Idħol b’passkey",
  signInWithPassword: "Idħol bil-password",
  orPassword: "Jew uża l-email u l-password",
  passkeyWaiting: "Qed jistenna l-passkey…",
  createAccountWithPasskey: "Oħloq kont b’passkey",
  createAccountWithPassword: "Oħloq kont b’password",
  usePasswordInstead: "Uża password minflok",
  usePasskeyInstead: "Uża passkey minflok",
  code: {
    title: "Daħħal il-kodiċi tiegħek",
    body: "Iftaħ l-authenticator app u daħħal is-sitt numri li turi għal dan l-ispazju tax-xogħol.",
    label: "Kodiċi ta’ sitt numri",
    backupTitle: "Daħħal kodiċi ta’ riżerva",
    backupBody:
      "Uża wieħed mill-kodiċijiet li ssejvjajt meta xgħelt l-app. Kull wieħed jaħdem darba.",
    backupLabel: "Kodiċi ta’ riżerva",
    useBackup: "Uża kodiċi ta’ riżerva",
    useApp: "Uża l-authenticator app",
    trust: "Titlobx kodiċi fuq dan l-apparat għal 30 ġurnata",
    submit: "Kompli",
    checking: "Qed jiċċekkja…",
  },
  passkeyNotHere: "Il-passkeys ma jaħdmux f’dan l-indirizz, għalhekk dan il-kont juża password.",
};
