import type { Translated } from "../../translation";

export const auth: Translated = {
  signIn: "Pierakstīties",
  signOut: "Izrakstīties",
  welcomeBack: "Prieks jūs atkal redzēt",
  signInHint:
    "Vai esat šeit pirmo reizi? Palūdziet uzaicinājuma saiti cilvēkam, kurš instalēja Helpovi.",
  ownerTitle: "Iestatīt Helpovi",
  ownerIntro: "Jūs šeit esat pirmais cilvēks. Varat pārvaldīt šo darbvietu un uzaicināt citus.",
  dataMissing:
    "Ja šajā Helpovi jau bija uzņēmums, apstājieties: tā dati nav pieslēgti šim serverim.",
  dataMissingCheck:
    "Tādā gadījumā neveidojiet šeit kontu. Pievienojiet /opt/data sējumu vai mapi, kurā bija uzņēmuma dati, un restartējiet Helpovi. Uzņēmums atgriezīsies tāds, kāds bija. Ja šis ir jauns Helpovi, turpiniet zemāk.",
  dataLost:
    "Šis serveris nepatur datus. Atjauninot vai nomainot serveri, viss tajā esošais pazūd. Pirms konta izveides pievienojiet /opt/data nosauktu sējumu vai mapi.",
  ownerCode: "Iestatīšanas kods",
  ownerCodeHint: "Kods, ko parādīja instalēšanas beigās, vai konteinera HELPOVI_OWNER_CODE.",
  ownerCodeMissing: "Ievadiet iestatīšanas kodu",
  invitedTitle: "Jums ir uzaicinājums",
  invitedIntro:
    "Izveidojiet kontu, lai strādātu ar šīs darbvietas Botiem. Tās īpašnieki var lasīt, ko tiem rakstāt.",
  createAccount: "Izveidot kontu",
  toSignIn: "Pāriet uz pierakstīšanos",
  unreachable: "Helpovi pašlaik nav sasniedzams.",
  name: "Vārds",
  email: "E-pasts",
  password: "Parole",
  submitting: "Apstrādā…",
  invalidEmail: "Ievadiet derīgu e-pasta adresi",
  shortName: "Vajadzīgas vismaz 2 rakstzīmes",
  shortPassword: "Vajadzīgas vismaz 8 rakstzīmes",
  signInWithPasskey: "Pierakstīties ar piekļuves atslēgu",
  signInWithPassword: "Pierakstīties ar paroli",
  orPassword: "Vai izmantojiet e-pastu un paroli",
  passkeyWaiting: "Gaida piekļuves atslēgu…",
  createAccountWithPasskey: "Izveidot kontu ar piekļuves atslēgu",
  createAccountWithPassword: "Izveidot kontu ar paroli",
  usePasswordInstead: "Izmantot paroli",
  usePasskeyInstead: "Izmantot piekļuves atslēgu",
  code: {
    title: "Ievadiet kodu",
    body: "Atveriet autentifikatora lietotni un ievadiet sešus ciparus, ko tā rāda šai darbvietai.",
    label: "Sešciparu kods",
    backupTitle: "Ievadiet rezerves kodu",
    backupBody:
      "Izmantojiet kādu no kodiem, ko saglabājāt, ieslēdzot lietotni. Katrs der vienu reizi.",
    backupLabel: "Rezerves kods",
    useBackup: "Izmantot rezerves kodu",
    useApp: "Izmantot autentifikatora lietotni",
    trust: "Šajā ierīcē 30 dienas neprasīt kodu",
    submit: "Turpināt",
    checking: "Pārbauda…",
  },
  passkeyNotHere: "Šajā adresē piekļuves atslēgas nedarbojas, tāpēc šim kontam vajadzīga parole.",
};
