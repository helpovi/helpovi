import type { Translated } from "../../translation";

export const invitations: Translated = {
  open: "Invitar personas",
  intro:
    "Con un enlace de invitación, una persona puede crear una cuenta. Cada enlace funciona una sola vez.",
  label: "¿Para quién es?",
  labelHint: "Opcional. Solo lo ves tú.",
  bots: "Bots para esta persona",
  botsHint:
    "Solo ven los Bots que actives aquí. Cada persona tiene sus propios chats y no ve los de nadie más. Los propietarios pueden leer los chats de todos, y la invitación lo dice. Con los chats compartidos también leen los temas de un Bot abiertos a todos, desde el primer mensaje. Puedes cambiarlo después en Organigrama.",
  newPerson: "La nueva persona",
  first: "Se abre primero",
  theyChoose: "Que elija esa persona",
  gives: "Bots: {{names}}",
  create: "Crear enlace de invitación",
  creating: "Creando…",
  readyTitle: "El enlace de invitación está listo",
  readyNote: "Cópialo y envíalo a esa persona. No se vuelve a mostrar.",
  onlyHere:
    "Este enlace solo se abre en esta computadora. Configura el acceso remoto antes de invitar a alguien, para que el enlace le funcione.",
  link: "Enlace de invitación",
  copy: "Copiar enlace",
  copied: "Copiado",
  expires: "Válido hasta: {{time}}",
  listTitle: "Todas las invitaciones",
  empty: "Aún no hay invitaciones.",
  loadError: "No se pudieron cargar las invitaciones.",
  untitled: "Invitación",
  created: "Creada: {{time}}",
  pending: "Pendiente hasta: {{time}}",
  used: "La usó {{name}}",
  usedUnknown: "Usada",
  expired: "Vencida",
  revoked: "Cancelada",
  revoke: "Cancelar",
};
