import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Dzēstie",
  intro: "Boti un tēmas šeit paliek 30 dienas. Pēc tam tos izdzēš pavisam.",
  restoreNote:
    "Bots atgriežas ar saviem čatiem, atmiņu, prasmēm un cilvēkiem, kas to drīkstēja izmantot. Tā rutīnas atgriežas pauzētas. Darbs, ko pārņēma cits Bots, paliek pie tā.",
  empty: "Pēdējās 30 dienās nekas nav dzēsts.",
  loadError: "Neizdevās nolasīt dzēsto.",
  bots: "Boti",
  topics: "Tēmas",
  untitled: "Tēma bez nosaukuma",
  deletedOn: "Dzēsts: {{date}}",
  deletedBy: "Dzēsa {{name}}, {{date}}",
  goesOn: "Pavisam pazudīs: {{date}}",
  with: "Bots: {{name}}",
  botFirst: "Vispirms atjaunojiet Botu {{name}}. Tad šeit varēs atjaunot tēmu.",
  botFirstUnnamed: "Vispirms atjaunojiet tās Botu. Tad šeit varēs atjaunot tēmu.",
  notYours: "Šo tēmu var atjaunot cilvēks, kas to sāka.",
  failed: {
    unreachable: "Neizdevās izdzēst pavisam: tā dators neatbildēja. Serveris mēģinās vēlreiz.",
    busy: "Neizdevās izdzēst pavisam: tajā strādā Bots. Serveris mēģinās vēlreiz.",
    refused: "Neizdevās izdzēst pavisam. Serveris mēģinās vēlreiz.",
  },
  restore: "Atjaunot",
  restoreNamed: "Atjaunot: {{name}}",
  undo: "Atsaukt",
  botRestored: "{{name}} atkal ir šeit. Rutīnas ir pauzētas.",
  topicRestored: "{{name}} atkal ir šeit.",
  restoreFailed: "Neizdevās atjaunot: {{name}}. Tas joprojām ir sadaļā Iestatījumi > Dzēstie.",
  purge: "Dzēst tagad",
  options: "Iespējas: {{name}}",
  confirm: {
    title: "Vai izdzēst pavisam: {{name}}?",
    bot: "Tā čati, atmiņa, prasmes, iestatījumi un sapulču piezīmes tiek izdzēsti tagad, visiem. Nekas tos neatgriezīs.",
    topic:
      "Tās ziņas tiek izdzēstas tagad, visiem, kas to lasa. Nekas tās neatgriezīs. Tas, ko Bots no tās iemācījās, paliek tā atmiņā.",
    cancel: "Paturēt",
    confirm: "Dzēst pavisam",
  },
  purged: "Izdzēsts pavisam: {{name}}.",
  purgeLater: "Pagaidām neizdevās izdzēst pavisam: {{name}}. Serveris mēģinās vēlreiz.",
  purgeFailed: "Neizdevās izdzēst pavisam: {{name}}. Mēģiniet vēlreiz.",
};
