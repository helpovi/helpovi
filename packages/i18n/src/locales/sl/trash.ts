import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Izbrisano",
  intro: "Boti in teme ostanejo tukaj 30 dni. Nato se trajno izbrišejo.",
  restoreNote:
    "Bot se vrne s klepeti, spominom, veščinami in ljudmi, ki so ga lahko uporabljali. Njegove rutine se vrnejo začasno ustavljene. Delo, ki ga je prevzel drug Bot, ostane pri njem.",
  empty: "V zadnjih 30 dneh ni bilo nič izbrisano.",
  loadError: "Ni bilo mogoče prebrati, kaj je bilo izbrisano.",
  bots: "Boti",
  topics: "Teme",
  untitled: "Tema brez imena",
  deletedOn: "Izbrisano: {{date}}",
  deletedBy: "Izbrisal: {{name}}, {{date}}",
  goesOn: "Trajni izbris: {{date}}",
  with: "Z Botom {{name}}",
  botFirst: "Najprej obnovite Bota {{name}}. Nato lahko tukaj obnovite temo.",
  botFirstUnnamed: "Najprej obnovite njenega Bota. Nato lahko tukaj obnovite temo.",
  notYours: "Obnovi jo lahko tisti, ki je začel to temo.",
  failed: {
    unreachable: "Trajni izbris ni uspel: njegov računalnik se ni odzval. Strežnik poskusi znova.",
    busy: "Trajni izbris ni uspel: v njem dela Bot. Strežnik poskusi znova.",
    refused: "Trajni izbris ni uspel. Strežnik poskusi znova.",
  },
  restore: "Obnovi",
  restoreNamed: "Obnovi: {{name}}",
  undo: "Razveljavi",
  botRestored: "{{name}} je spet tu. Njegove rutine so začasno ustavljene.",
  topicRestored: "Obnovljeno: {{name}}.",
  restoreFailed: "Obnovitev ni uspela: {{name}}. Še vedno je v Nastavitve > Izbrisano.",
  purge: "Izbriši zdaj",
  options: "Možnosti: {{name}}",
  confirm: {
    title: "Želite trajno izbrisati: {{name}}?",
    bot: "Klepeti, spomin, veščine, nastavitve in zapiski sestankov se zdaj izbrišejo za vse. Nič jih ne povrne.",
    topic:
      "Sporočila se zdaj izbrišejo za vse, ki temo berejo. Nič jih ne povrne. Kar se je Bot iz nje naučil, ostane v njegovem spominu.",
    cancel: "Obdrži",
    confirm: "Trajno izbriši",
  },
  purged: "Trajno izbrisano: {{name}}.",
  purgeLater: "Trajni izbris še ni uspel: {{name}}. Strežnik poskusi znova.",
  purgeFailed: "Trajni izbris ni uspel: {{name}}. Poskusite znova.",
};
