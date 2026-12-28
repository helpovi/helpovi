import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Confermato",
  script: "Fatto da uno script, non confermato dal servizio",
  unconfirmed: "Non confermato",
  title: {
    proven: "Il record mostra che è stato fatto",
    script: "Il servizio non lo ha confermato",
    unconfirmed: "Il record non lo mostra",
  },
  explain: {
    proven: "{{name}} ha fatto queste chiamate, e sono andate tutte a buon fine.",
    script:
      "{{name}} ha usato uno script o una pagina web. È stato eseguito, ma il servizio stesso non ha detto che è stato fatto.",
    unconfirmed: "{{name}} dice che è stato fatto, ma nessuna chiamata riuscita lo conferma.",
  },
  said: "Cosa ha detto {{name}}",
  open: "Apri su {{site}}",
  number: "Numero: {{number}}",
  check: "Controlla",
  ask: "Controlla nel servizio stesso se è stato davvero fatto e dimmi cosa trovi. Non rifarlo prima di saperlo:\n\n{{words}}",
  nobodyChecked: "Nessuno lo ha controllato.",
};
