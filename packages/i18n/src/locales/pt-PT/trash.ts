import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Eliminados",
  intro: "Os Bots e tópicos ficam aqui 30 dias. Depois são eliminados de vez.",
  restoreNote:
    "Um Bot volta com as conversas, a memória, as competências e as pessoas que o podiam usar. As rotinas voltam em pausa. O trabalho que outro Bot assumiu fica com ele.",
  empty: "Nada foi eliminado nos últimos 30 dias.",
  loadError: "Não foi possível ler o que foi eliminado.",
  bots: "Bots",
  topics: "Tópicos",
  untitled: "Um tópico sem nome",
  deletedOn: "Eliminação a {{date}}",
  deletedBy: "{{name}} eliminou a {{date}}",
  goesOn: "Eliminação definitiva a {{date}}",
  with: "Com {{name}}",
  botFirst: "Restaura primeiro {{name}}. Depois podes restaurar o tópico aqui.",
  botFirstUnnamed: "Restaura primeiro o Bot respetivo. Depois podes restaurar o tópico aqui.",
  notYours: "Quem começou este tópico pode restaurá-lo.",
  failed: {
    unreachable:
      "Não foi possível eliminar de vez: o computador onde está não respondeu. O servidor volta a tentar.",
    busy: "Não foi possível eliminar de vez: um Bot está a trabalhar lá. O servidor volta a tentar.",
    refused: "Não foi possível eliminar de vez. O servidor volta a tentar.",
  },
  restore: "Restaurar",
  restoreNamed: "Restaurar {{name}}",
  undo: "Anular",
  botRestored: "{{name}} está de volta. As rotinas estão em pausa.",
  topicRestored: "{{name}} está de volta.",
  restoreFailed: "Não foi possível restaurar {{name}}. Continua em Definições > Eliminados.",
  purge: "Eliminar agora",
  options: "Opções de {{name}}",
  confirm: {
    title: "Eliminar {{name}} de vez?",
    bot: "As conversas, a memória, as competências, as definições e as notas de reuniões são eliminadas agora, para toda a gente. Nada as traz de volta.",
    topic:
      "As mensagens são eliminadas agora, para toda a gente que o lê. Nada as traz de volta. O que o Bot aprendeu aqui continua na sua memória.",
    cancel: "Manter",
    confirm: "Eliminar de vez",
  },
  purged: "Eliminaste {{name}} de vez.",
  purgeLater: "Ainda não foi possível eliminar {{name}} de vez. O servidor volta a tentar.",
  purgeFailed: "Não foi possível eliminar {{name}} de vez. Tenta novamente.",
};
