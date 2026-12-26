import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Raderat",
  intro: "Botar och ämnen finns kvar här i 30 dagar. Sedan raderas de för gott.",
  restoreNote:
    "En Bot kommer tillbaka med chattar, minne, färdigheter och de personer som fick använda den. Rutinerna kommer tillbaka pausade. Arbete som en annan Bot tog över stannar där.",
  empty: "Inget har raderats de senaste 30 dagarna.",
  loadError: "Det gick inte att läsa det som raderats.",
  bots: "Botar",
  topics: "Ämnen",
  untitled: "Ett ämne utan namn",
  deletedOn: "Raderat {{date}}",
  deletedBy: "Raderat av {{name}} {{date}}",
  goesOn: "Försvinner för gott {{date}}",
  with: "Med {{name}}",
  botFirst: "Återställ {{name}} först. Sedan kan ämnet återställas här.",
  botFirstUnnamed: "Återställ Boten först. Sedan kan ämnet återställas här.",
  notYours: "Den som startade ämnet kan återställa det.",
  failed: {
    unreachable:
      "Kunde inte raderas för gott: datorn det finns på svarade inte. Servern försöker igen.",
    busy: "Kunde inte raderas för gott: en Bot jobbar i det. Servern försöker igen.",
    refused: "Kunde inte raderas för gott. Servern försöker igen.",
  },
  restore: "Återställ",
  restoreNamed: "Återställ {{name}}",
  undo: "Ångra",
  botRestored: "{{name}} är tillbaka. Rutinerna är pausade.",
  topicRestored: "{{name}} är tillbaka.",
  restoreFailed:
    "Det gick inte att återställa {{name}}. Det finns kvar under Inställningar, Raderat.",
  purge: "Radera nu",
  options: "Alternativ för {{name}}",
  confirm: {
    title: "Radera {{name}} för gott?",
    bot: "Chattarna, minnet, färdigheterna, inställningarna och mötesanteckningarna raderas nu, för alla. Inget kan få tillbaka dem.",
    topic:
      "Meddelandena raderas nu, för alla som läser ämnet. Inget kan få tillbaka dem. Det Boten har lärt sig där finns kvar i minnet.",
    cancel: "Behåll",
    confirm: "Radera för gott",
  },
  purged: "{{name}} har raderats för gott.",
  purgeLater: "{{name}} kunde inte raderas för gott än. Servern försöker igen.",
  purgeFailed: "Det gick inte att radera {{name}} för gott. Försök igen.",
};
