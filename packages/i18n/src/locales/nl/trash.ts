import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Verwijderd",
  intro: "Bots en onderwerpen blijven hier 30 dagen. Daarna worden ze definitief verwijderd.",
  restoreNote:
    "Een Bot komt terug met chats, geheugen, vaardigheden en de mensen die hem konden gebruiken. De routines komen gepauzeerd terug. Werk dat een andere Bot overnam, blijft daar.",
  empty: "In de laatste 30 dagen is niets verwijderd.",
  loadError: "Lezen wat is verwijderd is niet gelukt.",
  bots: "Bots",
  topics: "Onderwerpen",
  untitled: "Een onderwerp zonder naam",
  deletedOn: "Verwijderd op {{date}}",
  deletedBy: "Verwijderd door {{name}} op {{date}}",
  goesOn: "Verdwijnt definitief op {{date}}",
  with: "Met {{name}}",
  botFirst: "Zet eerst {{name}} terug. Daarna kan het onderwerp hier worden teruggezet.",
  botFirstUnnamed: "Zet eerst de Bot ervan terug. Daarna kan het onderwerp hier worden teruggezet.",
  notYours: "Wie dit onderwerp is begonnen, kan het terugzetten.",
  failed: {
    unreachable:
      "Definitief verwijderen is niet gelukt: de computer antwoordde niet. De server probeert het opnieuw.",
    busy: "Definitief verwijderen is niet gelukt: een Bot werkt erin. De server probeert het opnieuw.",
    refused: "Definitief verwijderen is niet gelukt. De server probeert het opnieuw.",
  },
  restore: "Terugzetten",
  restoreNamed: "{{name}} terugzetten",
  undo: "Ongedaan maken",
  botRestored: "{{name}} is terug. De routines zijn gepauzeerd.",
  topicRestored: "{{name}} is terug.",
  restoreFailed:
    "{{name}} terugzetten is niet gelukt. Het staat nog onder Instellingen, Verwijderd.",
  purge: "Nu verwijderen",
  options: "Opties voor {{name}}",
  confirm: {
    title: "{{name}} definitief verwijderen?",
    bot: "De chats, het geheugen, de vaardigheden, instellingen en gespreksnotities worden nu verwijderd, voor iedereen. Niets haalt ze terug.",
    topic:
      "De berichten worden nu verwijderd, voor iedereen die het leest. Niets haalt ze terug. Wat de Bot ervan heeft geleerd, blijft in het geheugen.",
    cancel: "Bewaren",
    confirm: "Definitief verwijderen",
  },
  purged: "{{name}} is definitief verwijderd.",
  purgeLater: "{{name}} kon nog niet definitief worden verwijderd. De server probeert het opnieuw.",
  purgeFailed: "{{name}} definitief verwijderen is niet gelukt. Probeer het opnieuw.",
};
