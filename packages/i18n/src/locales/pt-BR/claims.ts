import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Confirmado",
  script: "Feito por um script, sem confirmação do serviço",
  unconfirmed: "Não confirmado",
  title: {
    proven: "O registro mostra que foi feito",
    script: "O serviço não confirmou",
    unconfirmed: "O registro não mostra isso",
  },
  explain: {
    proven: "{{name}} fez estas chamadas, e todas deram certo.",
    script:
      "{{name}} usou um script ou uma página da web. Foi executado, mas o próprio serviço não disse que foi feito.",
    unconfirmed: "{{name}} diz que isto foi feito, mas nenhuma chamada bem-sucedida sustenta isso.",
  },
  said: "O que {{name}} disse",
  open: "Abrir em {{site}}",
  number: "Número: {{number}}",
  check: "Conferir",
  ask: "Confira no próprio serviço se isto foi feito de verdade e me diga o que encontrar. Não faça de novo antes de saber:\n\n{{words}}",
  nobodyChecked: "Ninguém conferiu isto.",
};
