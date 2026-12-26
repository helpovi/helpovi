import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Gelöschtes",
  intro: "Bots und Themen bleiben 30 Tage hier. Danach werden sie endgültig gelöscht.",
  restoreNote:
    "Ein Bot kommt mit Chats, Gedächtnis, Skills und den Personen zurück, die ihn nutzen durften. Seine Routinen kommen pausiert zurück. Arbeit, die ein anderer Bot übernommen hat, bleibt dort.",
  empty: "In den letzten 30 Tagen wurde nichts gelöscht.",
  loadError: "Das Gelöschte konnte nicht gelesen werden.",
  bots: "Bots",
  topics: "Themen",
  untitled: "Ein Thema ohne Namen",
  deletedOn: "Gelöscht: {{date}}",
  deletedBy: "Gelöscht von {{name}}: {{date}}",
  goesOn: "Endgültig weg: {{date}}",
  with: "Mit {{name}}",
  botFirst: "Stelle zuerst {{name}} wieder her. Dann kann das Thema hier wiederhergestellt werden.",
  botFirstUnnamed:
    "Stelle zuerst den Bot wieder her. Dann kann das Thema hier wiederhergestellt werden.",
  notYours: "Wer dieses Thema begonnen hat, kann es wiederherstellen.",
  failed: {
    unreachable:
      "Konnte nicht endgültig gelöscht werden: Der Computer hat nicht geantwortet. Der Server versucht es erneut.",
    busy: "Konnte nicht endgültig gelöscht werden: Ein Bot arbeitet darin. Der Server versucht es erneut.",
    refused: "Konnte nicht endgültig gelöscht werden. Der Server versucht es erneut.",
  },
  restore: "Wiederherstellen",
  restoreNamed: "{{name}} wiederherstellen",
  undo: "Rückgängig",
  botRestored: "{{name}} ist zurück. Die Routinen sind pausiert.",
  topicRestored: "{{name}} ist zurück.",
  restoreFailed:
    "{{name}} konnte nicht wiederhergestellt werden. Es liegt noch unter Einstellungen > Gelöschtes.",
  purge: "Jetzt löschen",
  options: "Optionen für {{name}}",
  confirm: {
    title: "{{name}} endgültig löschen?",
    bot: "Chats, Gedächtnis, Skills, Einstellungen und Gesprächsnotizen werden jetzt für alle gelöscht. Nichts holt sie zurück.",
    topic:
      "Die Nachrichten werden jetzt für alle gelöscht, die mitlesen. Nichts holt sie zurück. Was der Bot daraus gelernt hat, bleibt in seinem Gedächtnis.",
    cancel: "Behalten",
    confirm: "Endgültig löschen",
  },
  purged: "{{name}} endgültig gelöscht.",
  purgeLater:
    "{{name}} konnte noch nicht endgültig gelöscht werden. Der Server versucht es erneut.",
  purgeFailed: "{{name}} konnte nicht endgültig gelöscht werden. Versuch es noch einmal.",
};
