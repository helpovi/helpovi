import type { Translated } from "../../translation";

export const desktopSignIn: Translated = {
  withBrowser: "Logi sisse brauseris",
  withBrowserHint: "Brauseris saad kasutada oma pääsuvõtit.",
  starting: "Brauseri avamine…",
  waitingTitle: "Jätka brauseris",
  waitingBody:
    "Logi seal sisse ja kiida see kood heaks. Siin aknas toimub sisselogimine seejärel iseenesest.",
  code: "Kood",
  openAgain: "Ava brauser uuesti",
  cancel: "Loobu",
  denied: "Sisselogimine lükati brauseris tagasi.",
  expired: "Kood aegus enne, kui see heaks kiideti.",
  failed: "Sisselogimist ei õnnestunud alustada. Kontrolli ühendust ja proovi uuesti.",
  tryAgain: "Proovi uuesti",
  approval: {
    title: "Rakendusse sisselogimine",
    signInFirst: "Logi enne siia sisse. Seejärel kiida heaks kood, mida rakendus näitab.",
    body: "Novogenti rakendus soovib sisse logida kasutajana {{name}}. Kiida heaks ainult siis, kui sinu rakendus näitab praegu sedasama koodi.",
    approve: "Kiida heaks",
    deny: "Lükka tagasi",
    working: "Salvestamine…",
    approved: "Rakendus on sisse logitud. Võid selle lehe sulgeda.",
    denied: "Tagasi lükatud. Rakendus jääb välja logituks.",
    invalid: "See kood ei tööta. Alusta rakenduses uuesti.",
    expired: "See kood on aegunud. Alusta rakenduses uuesti.",
    used: "Seda koodi on juba kasutatud. Vajaduse korral alusta rakenduses uuesti.",
    enterCode: "Rakenduse kood",
    continue: "Jätka",
    loadFailed: "Koodi ei õnnestunud kontrollida. Proovi uuesti.",
  },
};
