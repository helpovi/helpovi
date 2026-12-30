import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "Asistentes de IA",
  intro:
    "Un asistente de IA que usas en otro lugar, como ChatGPT o Claude, puede trabajar en Helpovi por ti. Puede hacer todo lo que tú puedes hacer aquí.",
  loadFailed: "No se pudieron cargar los asistentes.",
  address: {
    title: "Dirección para asistentes",
    row: "Dirección de este Helpovi",
    copy: "Copiar dirección",
    copied: "Copiada",
    footer:
      "Dásela a un asistente que uses tú. El asistente te pregunta aquí antes de poder hacer nada.",
    localOnly:
      "Esta dirección solo funciona con una app de asistente en esta computadora. ChatGPT y otros asistentes en internet necesitan una dirección https que llegue a este Helpovi desde fuera.",
    setUp: "Configurar acceso remoto",
    askOwner: "Un propietario lo configura en Ajustes > Acceso remoto.",
  },
  steps: {
    title: "Cómo conectar",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "En los ajustes de ChatGPT, agrega un conector personalizado, también llamado servidor MCP. Pega la dirección de arriba y elige OAuth como forma de inicio de sesión. ChatGPT abre este Helpovi: inicia sesión y elige Permitir.",
    othersTitle: "Claude, Cursor, Codex y otros",
    others:
      "Agrega un servidor MCP remoto con la dirección de arriba. El asistente abre este Helpovi y te pregunta de la misma forma.",
  },
  connected: {
    title: "Asistentes conectados",
    empty: "Aún no hay ninguno. Un asistente aparece aquí cuando le das permiso.",
    lastUsed: "Último uso: {{time}}",
    neverUsed: "Aún sin usar",
    where: "{{host}} · {{used}}",
    disconnect: "Desconectar",
    disconnectFailed: "No se pudo desconectar. Inténtalo de nuevo.",
    footer: "Un asistente desconectado se detiene al instante. Puede volver a pedírtelo.",
  },
  consent: {
    title: "Conectar un asistente",
    signInFirst:
      "Primero inicia sesión. Después decide si el asistente puede trabajar aquí en tu nombre.",
    body: "{{assistant}} pide trabajar en Helpovi en nombre de {{name}}.",
    unnamed: "Un asistente",
    can: "Podrá hacer todo lo que tú puedes hacer aquí: hablar con tus Bots, encargar y seguir tareas, leer archivos y cambiar ajustes.",
    returns: "Cuando elijas, volverás a {{host}}. Permítelo solo si tú iniciaste esto allí.",
    returnsToApp:
      "Cuando elijas, volverás a una app en esta computadora. Permítelo solo si tú iniciaste esto en esa app.",
    undo: "Puedes desconectarlo cuando quieras en Ajustes > Asistentes de IA.",
    allow: "Permitir",
    deny: "Rechazar",
    working: "Conectando…",
    left: "Listo. Puedes volver a tu asistente.",
    nothing:
      "Aquí no hay nada que aprobar. Empieza en tu asistente: abre esta página cuando te necesita.",
    stale: "Esta solicitud ya no sirve. Vuelve a empezar en tu asistente.",
    failed: "No se pudo conectar con el servidor. Inténtalo de nuevo.",
  },
};
