import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Eliminados",
  intro: "Los Bots y los temas se quedan aquí 30 días. Después se eliminan para siempre.",
  restoreNote:
    "Un Bot vuelve con sus chats, memoria, habilidades y las personas que podían usarlo. Sus rutinas vuelven en pausa. El trabajo que tomó otro Bot se queda ahí.",
  empty: "No se eliminó nada en los últimos 30 días.",
  loadError: "No se pudo leer lo eliminado.",
  bots: "Bots",
  topics: "Temas",
  untitled: "Un tema sin nombre",
  deletedOn: "Fecha de eliminación: {{date}}",
  deletedBy: "{{name}} lo eliminó el {{date}}",
  goesOn: "Desaparece para siempre el {{date}}",
  with: "Con {{name}}",
  botFirst: "Primero restaura a {{name}}. Después podrás restaurar el tema aquí.",
  botFirstUnnamed: "Primero restaura su Bot. Después podrás restaurar el tema aquí.",
  notYours: "Quien empezó este tema puede restaurarlo.",
  failed: {
    unreachable:
      "No se pudo eliminar para siempre: su computadora no respondió. El servidor lo intenta de nuevo.",
    busy: "No se pudo eliminar para siempre: hay un Bot trabajando en él. El servidor lo intenta de nuevo.",
    refused: "No se pudo eliminar para siempre. El servidor lo intenta de nuevo.",
  },
  restore: "Restaurar",
  restoreNamed: "Restaurar {{name}}",
  undo: "Deshacer",
  botRestored: "{{name}} volvió. Sus rutinas están en pausa.",
  topicRestored: "{{name}} volvió.",
  restoreFailed: "No se pudo restaurar {{name}}. Sigue en Ajustes > Eliminados.",
  purge: "Eliminar ahora",
  options: "Opciones de {{name}}",
  confirm: {
    title: "¿Eliminar {{name}} para siempre?",
    bot: "Sus chats, memoria, habilidades, ajustes y notas de reuniones se eliminan ahora, para todos. Nada los recupera.",
    topic:
      "Sus mensajes se eliminan ahora, para todos los que lo leen. Nada los recupera. Lo que el Bot aprendió de él sigue en su memoria.",
    cancel: "Conservarlo",
    confirm: "Eliminar para siempre",
  },
  purged: "{{name}} se eliminó para siempre.",
  purgeLater: "Todavía no se pudo eliminar {{name}} para siempre. El servidor lo intenta de nuevo.",
  purgeFailed: "No se pudo eliminar {{name}} para siempre. Inténtalo de nuevo.",
};
