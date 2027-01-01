import type { Translated } from "../../translation";

export const auth: Translated = {
  signIn: "Bejelentkezés",
  signOut: "Kijelentkezés",
  welcomeBack: "Üdv újra itt",
  signInHint: "Még nincs fiókod? Kérj meghívólinket a munkaterület egyik tulajdonosától.",
  ownerTitle: "A Helpovi beállítása",
  ownerIntro: "Te vagy itt az első. Te kezeled ezt a munkaterületet, és másokat is meghívhatsz.",
  dataMissing:
    "Ha ebben a Helpoviban már volt cég, itt állj meg: az adatai nincsenek ehhez a szerverhez csatlakoztatva.",
  dataMissingCheck:
    "Akkor ne hozz itt létre fiókot. Csatlakoztasd újra a /opt/data helyre azt a kötetet vagy mappát, amelyen a cég volt, és indítsd újra a Helpovit. A céged úgy tér vissza, ahogy volt. Ha ez egy új Helpovi, folytasd lent.",
  dataLost:
    "Ez a szerver nem őrzi meg az adatait. A szerver frissítésekor vagy cseréjekor minden elvész. Mielőtt létrehozod a fiókot, csatlakoztass egy elnevezett kötetet vagy egy mappát a /opt/data helyre.",
  ownerCode: "Beállítási kód",
  ownerCodeHint: "A telepítés végén megjelenő kód, konténerben pedig a HELPOVI_OWNER_CODE értéke.",
  ownerCodeMissing: "Add meg a beállítási kódot",
  invitedTitle: "Meghívót kaptál",
  invitedIntro:
    "Hozz létre egy fiókot, és dolgozz együtt a munkaterület Botjaival. A tulajdonosok olvashatják, amit nekik írsz.",
  createAccount: "Fiók létrehozása",
  toSignIn: "Tovább a bejelentkezéshez",
  unreachable: "A Helpovi most nem érhető el.",
  name: "Név",
  email: "E-mail-cím",
  password: "Jelszó",
  submitting: "Folyamatban…",
  invalidEmail: "Érvényes e-mail-címet adj meg",
  shortName: "Legalább 2 karaktert írj be",
  shortPassword: "Legalább 8 karaktert írj be",
  signInWithPasskey: "Bejelentkezés azonosítókulccsal",
  signInWithPassword: "Bejelentkezés jelszóval",
  orPassword: "Vagy az e-mail-címeddel és a jelszavaddal",
  passkeyWaiting: "Várakozás az azonosítókulcsra…",
  createAccountWithPasskey: "Fiók létrehozása azonosítókulccsal",
  createAccountWithPassword: "Fiók létrehozása jelszóval",
  usePasswordInstead: "Inkább jelszóval",
  usePasskeyInstead: "Inkább azonosítókulccsal",
  code: {
    title: "Írd be a kódot",
    body: "Nyisd meg a hitelesítő alkalmazást, és írd be azt a hat számjegyet, amelyet ehhez a munkaterülethez mutat.",
    label: "Hatjegyű kód",
    backupTitle: "Írj be egy tartalék kódot",
    backupBody:
      "Használj egyet azok közül a kódok közül, amelyeket az alkalmazás bekapcsolásakor mentettél el. Mindegyik egyszer működik.",
    backupLabel: "Tartalék kód",
    useBackup: "Tartalék kód használata",
    useApp: "Hitelesítő alkalmazás használata",
    trust: "Ezen a készüléken 30 napig ne kérjen kódot",
    submit: "Folytatás",
    checking: "Ellenőrzés…",
  },
  passkeyNotHere:
    "Az azonosítókulcs ezen a címen nem működik, ezért ehhez a fiókhoz jelszó tartozik.",
};
