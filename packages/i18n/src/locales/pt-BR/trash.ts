import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Excluídos",
  intro: "Bots e tópicos ficam aqui por 30 dias. Depois são excluídos para sempre.",
  restoreNote:
    "Um Bot volta com as conversas, a memória, as habilidades e as pessoas que podiam usá-lo. As rotinas voltam em pausa. O trabalho que outro Bot assumiu continua com ele.",
  empty: "Nada foi excluído nos últimos 30 dias.",
  loadError: "Não foi possível ler o que foi excluído.",
  bots: "Bots",
  topics: "Tópicos",
  untitled: "Um tópico sem nome",
  deletedOn: "Data da exclusão: {{date}}",
  deletedBy: "{{name}} excluiu em {{date}}",
  goesOn: "Some para sempre em {{date}}",
  with: "Com {{name}}",
  botFirst: "Restaure {{name}} primeiro. Depois o tópico pode ser restaurado aqui.",
  botFirstUnnamed: "Restaure o Bot dele primeiro. Depois o tópico pode ser restaurado aqui.",
  notYours: "Quem começou este tópico pode restaurá-lo.",
  failed: {
    unreachable:
      "Não foi possível excluir para sempre: o computador não respondeu. O servidor tenta de novo.",
    busy: "Não foi possível excluir para sempre: um Bot está trabalhando nele. O servidor tenta de novo.",
    refused: "Não foi possível excluir para sempre. O servidor tenta de novo.",
  },
  restore: "Restaurar",
  restoreNamed: "Restaurar {{name}}",
  undo: "Desfazer",
  botRestored: "{{name}} voltou. As rotinas estão em pausa.",
  topicRestored: "{{name}} voltou.",
  restoreFailed: "Não foi possível restaurar {{name}}. Continua em Configurações > Excluídos.",
  purge: "Excluir agora",
  options: "Opções de {{name}}",
  confirm: {
    title: "Excluir {{name}} para sempre?",
    bot: "Conversas, memória, habilidades, configurações e notas de reunião são excluídas agora, para todos. Nada as traz de volta.",
    topic:
      "As mensagens são excluídas agora, para todos que o leem. Nada as traz de volta. O que o Bot aprendeu com ele continua na memória.",
    cancel: "Manter",
    confirm: "Excluir para sempre",
  },
  purged: "{{name}}: exclusão definitiva concluída.",
  purgeLater: "Ainda não foi possível excluir {{name}} para sempre. O servidor tenta de novo.",
  purgeFailed: "Não foi possível excluir {{name}} para sempre. Tente de novo.",
};
