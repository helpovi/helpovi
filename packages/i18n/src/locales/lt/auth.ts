import type { Translated } from "../../translation";

export const auth: Translated = {
  signIn: "Prisijungti",
  signOut: "Atsijungti",
  welcomeBack: "Sveiki sugrįžę",
  signInHint:
    "Esate čia pirmą kartą? Paprašykite kvietimo nuorodos žmogaus, kuris įdiegė „Helpovi“.",
  ownerTitle: "Nustatykite „Helpovi“",
  ownerIntro: "Jūs čia pirmas žmogus. Galite tvarkyti šią darbo erdvę ir kviesti kitus.",
  dataMissing:
    "Jei šiame „Helpovi“ jau buvo įmonė, sustokite: jos duomenys neprijungti prie šio serverio.",
  dataMissingCheck:
    "Tuomet nekurkite čia paskyros. Vėl prijunkite tomą ar aplanką, kuriame buvo įmonė, prie /opt/data ir paleiskite „Helpovi“ iš naujo. Įmonė grįš tokia, kokia buvo. Jei tai naujas „Helpovi“, tęskite žemiau.",
  dataLost:
    "Šis serveris neišsaugo savo duomenų. Atnaujinus ar pakeitus serverį, viskas jame dings. Prieš kurdami paskyrą, prie /opt/data prijunkite pavadintą tomą ar aplanką.",
  ownerCode: "Sąrankos kodas",
  ownerCodeHint: "Kodas, parodytas diegimo pabaigoje, o konteineryje HELPOVI_OWNER_CODE.",
  ownerCodeMissing: "Įveskite sąrankos kodą",
  invitedTitle: "Jus pakvietė",
  invitedIntro:
    "Susikurkite paskyrą ir dirbkite su šios darbo erdvės Botais. Jos savininkai gali skaityti, ką jiems rašote.",
  createAccount: "Susikurti paskyrą",
  toSignIn: "Eiti į prisijungimo puslapį",
  unreachable: "Šiuo metu „Helpovi“ nepasiekiamas.",
  name: "Vardas",
  email: "El. paštas",
  password: "Slaptažodis",
  submitting: "Palaukite…",
  invalidEmail: "Įveskite tinkamą el. pašto adresą",
  shortName: "Įveskite bent 2 simbolius",
  shortPassword: "Įveskite bent 8 simbolius",
  signInWithPasskey: "Prisijungti su prieigos raktu",
  signInWithPassword: "Prisijungti su slaptažodžiu",
  orPassword: "Arba naudokite el. paštą ir slaptažodį",
  passkeyWaiting: "Laukiama prieigos rakto…",
  createAccountWithPasskey: "Susikurti paskyrą su prieigos raktu",
  createAccountWithPassword: "Susikurti paskyrą su slaptažodžiu",
  usePasswordInstead: "Naudoti slaptažodį",
  usePasskeyInstead: "Naudoti prieigos raktą",
  code: {
    title: "Įveskite kodą",
    body: "Atidarykite autentifikavimo programėlę ir įveskite šešis skaitmenis, kuriuos ji rodo šiai darbo erdvei.",
    label: "Šešių skaitmenų kodas",
    backupTitle: "Įveskite atsarginį kodą",
    backupBody:
      "Panaudokite vieną iš kodų, kuriuos išsaugojote įjungdami programėlę. Kiekvienas veikia vieną kartą.",
    backupLabel: "Atsarginis kodas",
    useBackup: "Naudoti atsarginį kodą",
    useApp: "Naudoti autentifikavimo programėlę",
    trust: "30 dienų neprašyti kodo šiame įrenginyje",
    submit: "Tęsti",
    checking: "Tikrinama…",
  },
  passkeyNotHere:
    "Šiuo adresu prieigos raktai neveikia, todėl prie paskyros jungsitės su slaptažodžiu.",
};
