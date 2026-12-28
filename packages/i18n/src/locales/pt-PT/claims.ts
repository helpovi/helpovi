import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Confirmado",
  script: "Feito por um script, sem confirmação do serviço",
  unconfirmed: "Não confirmado",
  title: {
    proven: "O registo mostra que foi feito",
    script: "O serviço não confirmou",
    unconfirmed: "O registo não o mostra",
  },
  explain: {
    proven: "{{name}} fez estas chamadas e todas foram bem-sucedidas.",
    script:
      "{{name}} usou um script ou uma página Web. Correu, mas o próprio serviço não disse que foi feito.",
    unconfirmed:
      "{{name}} diz que isto foi feito, mas não há nenhuma chamada bem-sucedida que o sustente.",
  },
  said: "O que {{name}} disse",
  open: "Abrir em {{site}}",
  number: "Número: {{number}}",
  check: "Verificar",
  ask: "Verifica no próprio serviço se isto foi mesmo feito e diz-me o que encontrares. Não o voltes a fazer antes de saberes:\n\n{{words}}",
  nobodyChecked: "Ninguém verificou isto.",
};
