import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Eytt",
  intro: "Bottar og þræðir eru hér í 30 daga. Eftir það er þeim eytt fyrir fullt og allt.",
  restoreNote:
    "Botti kemur aftur með samtölin, minnið, færnina og fólkið sem mátti nota hann. Rútínurnar hans koma aftur í hléi. Vinna sem annar Botti tók við verður áfram hjá honum.",
  empty: "Engu var eytt síðustu 30 daga.",
  loadError: "Ekki tókst að lesa það sem var eytt.",
  bots: "Bottar",
  topics: "Þræðir",
  untitled: "Nafnlaus þráður",
  deletedOn: "Eytt {{date}}",
  deletedBy: "{{name}} eyddi {{date}}",
  goesOn: "Eyðist endanlega {{date}}",
  with: "Botti: {{name}}",
  botFirst: "Endurheimtu fyrst Bottann {{name}}. Þá er hægt að endurheimta þráðinn hér.",
  botFirstUnnamed: "Endurheimtu fyrst Bottann hans. Þá er hægt að endurheimta þráðinn hér.",
  notYours: "Sá sem byrjaði þráðinn getur endurheimt hann.",
  failed: {
    unreachable:
      "Ekki tókst að eyða endanlega: tölvan þar sem þetta er svaraði ekki. Netþjónninn reynir aftur.",
    busy: "Ekki tókst að eyða endanlega: Botti er að vinna í þessu. Netþjónninn reynir aftur.",
    refused: "Ekki tókst að eyða endanlega. Netþjónninn reynir aftur.",
  },
  restore: "Endurheimta",
  restoreNamed: "Endurheimta: {{name}}",
  undo: "Afturkalla",
  botRestored: "Endurheimt: {{name}}. Rútínurnar eru í hléi.",
  topicRestored: "Endurheimt: {{name}}.",
  restoreFailed: "Ekki tókst að endurheimta {{name}}. Það er enn undir Stillingar > Eytt.",
  purge: "Eyða núna",
  options: "Valkostir: {{name}}",
  confirm: {
    title: "Eyða {{name}} fyrir fullt og allt?",
    bot: "Samtölunum, minninu, færninni, stillingunum og fundarpunktunum er eytt núna, hjá öllum. Ekkert getur fengið þetta til baka.",
    topic:
      "Skilaboðunum er eytt núna, hjá öllum sem lesa þráðinn. Ekkert getur fengið þau til baka. Það sem Bottinn lærði af þræðinum verður áfram í minni hans.",
    cancel: "Halda því",
    confirm: "Eyða endanlega",
  },
  purged: "Eytt endanlega: {{name}}.",
  purgeLater: "Ekki enn tókst að eyða {{name}} endanlega. Netþjónninn reynir aftur.",
  purgeFailed: "Ekki tókst að eyða {{name}} endanlega. Reyndu aftur.",
};
