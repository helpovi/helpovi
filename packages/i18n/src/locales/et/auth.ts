import type { Translated } from "../../translation";

export const auth: Translated = {
  signIn: "Logi sisse",
  signOut: "Logi välja",
  welcomeBack: "Tere tulemast tagasi",
  signInHint: "Oled siin esimest korda? Küsi Helpovi seadistajalt kutselinki.",
  ownerTitle: "Seadista Helpovi",
  ownerIntro: "Oled siin esimene. Saad seda tööruumi hallata ja teisi kutsuda.",
  dataMissing:
    "Kui selles Helpovis oli juba ettevõte, peatu siin: selle andmed pole selle serveriga ühendatud.",
  dataMissingCheck:
    "Sel juhul ära loo siin kontot. Ühenda uuesti kohta /opt/data andmekandja või kaust, kus ettevõtte andmed olid, ja taaskäivita Helpovi. Sinu ettevõte tuleb tagasi täpselt sellisena, nagu oli. Kui see on uus Helpovi, jätka allpool.",
  dataLost:
    "See server ei säilita oma andmeid. Kui server uuendatakse või asendatakse, läheb kõik selles kaduma. Enne konto loomist ühenda kohta /opt/data nimega andmekandja või kaust.",
  ownerCode: "Seadistuskood",
  ownerCodeHint:
    "Installimise lõpus näidatud kood või konteineri puhul HELPOVI_OWNER_CODE väärtus.",
  ownerCodeMissing: "Sisesta seadistuskood",
  invitedTitle: "Oled kutsutud",
  invitedIntro:
    "Loo konto, et selle tööruumi Botidega koos töötada. Omanikud saavad lugeda, mida sa neile kirjutad.",
  createAccount: "Loo konto",
  toSignIn: "Mine sisse logima",
  unreachable: "Helpoviga ei saa praegu ühendust.",
  name: "Nimi",
  email: "E-post",
  password: "Parool",
  submitting: "Saatmine…",
  invalidEmail: "Sisesta kehtiv e-posti aadress",
  shortName: "Kasuta vähemalt 2 tähemärki",
  shortPassword: "Kasuta vähemalt 8 tähemärki",
  signInWithPasskey: "Logi sisse pääsuvõtmega",
  signInWithPassword: "Logi sisse parooliga",
  orPassword: "Või kasuta e-posti ja parooli",
  passkeyWaiting: "Pääsuvõtme ootamine…",
  createAccountWithPasskey: "Loo konto pääsuvõtmega",
  createAccountWithPassword: "Loo konto parooliga",
  usePasswordInstead: "Kasuta hoopis parooli",
  usePasskeyInstead: "Kasuta hoopis pääsuvõtit",
  code: {
    title: "Sisesta kood",
    body: "Ava autentimisrakendus ja sisesta kuus numbrit, mida see selle tööruumi jaoks näitab.",
    label: "Kuuekohaline kood",
    backupTitle: "Sisesta varukood",
    backupBody:
      "Kasuta üht koodidest, mille salvestasid rakendust sisse lülitades. Iga kood töötab ühe korra.",
    backupLabel: "Varukood",
    useBackup: "Kasuta varukoodi",
    useApp: "Kasuta autentimisrakendust",
    trust: "Ära küsi selles seadmes 30 päeva jooksul koodi",
    submit: "Jätka",
    checking: "Kontrollimine…",
  },
  passkeyNotHere: "Pääsuvõtmed sellel aadressil ei tööta, seega kasutab see konto parooli.",
};
