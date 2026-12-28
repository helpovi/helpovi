import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Confirmado",
  script: "Hecho con un script, sin confirmación del servicio",
  unconfirmed: "Sin confirmar",
  title: {
    proven: "El registro muestra que se hizo",
    script: "El servicio no lo confirmó",
    unconfirmed: "El registro no lo muestra",
  },
  explain: {
    proven: "{{name}} hizo estas llamadas y todas tuvieron éxito.",
    script:
      "{{name}} usó un script o una página web. Se ejecutó, pero el servicio no dijo que se hubiera hecho.",
    unconfirmed: "{{name}} dice que esto se hizo, pero ninguna llamada con éxito lo respalda.",
  },
  said: "Lo que dijo {{name}}",
  open: "Abrir en {{site}}",
  number: "Número: {{number}}",
  check: "Revisarlo",
  ask: "Revisa en el propio servicio si esto de verdad se hizo y dime qué encuentras. No lo vuelvas a hacer antes de saberlo:\n\n{{words}}",
  nobodyChecked: "Nadie revisó esto.",
};
