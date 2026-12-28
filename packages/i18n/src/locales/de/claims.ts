import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Bestätigt",
  script: "Per Skript erledigt, vom Dienst nicht bestätigt",
  unconfirmed: "Nicht bestätigt",
  title: {
    proven: "Der Eintrag zeigt, dass es erledigt wurde",
    script: "Der Dienst hat es nicht bestätigt",
    unconfirmed: "Im Eintrag ist es nicht zu sehen",
  },
  explain: {
    proven: "Diese Aufrufe stammen von {{name}}, und sie sind durchgegangen.",
    script:
      "{{name}} hat ein Skript oder eine Webseite genutzt. Es lief, aber der Dienst selbst hat nicht gemeldet, dass es erledigt ist.",
    unconfirmed: "Laut {{name}} ist das erledigt, aber kein erfolgreicher Aufruf belegt es.",
  },
  said: "Was {{name}} gesagt hat",
  open: "Auf {{site}} öffnen",
  number: "Nummer: {{number}}",
  check: "Prüfen",
  ask: "Sieh im Dienst selbst nach, ob das wirklich erledigt wurde, und sag mir, was du findest. Mach es nicht noch einmal, bevor du das weißt:\n\n{{words}}",
  nobodyChecked: "Das hat niemand geprüft.",
};
