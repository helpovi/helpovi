import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Personas",
  intro: "Quién tiene cuenta, qué Bots usa cada persona y qué más puede hacer.",
  introInviter:
    "Los enlaces de invitación que creaste. Cada uno permite a una persona crear una cuenta.",
  forbidden:
    "Esto solo lo puede abrir un propietario o alguien a quien un propietario le permite invitar personas.",
  loadError: "No se pudieron cargar las personas.",
  list: "Cuentas",
  closed: "Cuentas cerradas",
  closedSince: "Cerrada el {{date}}",
  you: "{{name}} (tú)",
  everything: "Rol de propietario · todos los Bots y permisos",
  role: {
    label: "Rol",
    owner: "Propietario",
    member: "Miembro",
    ownerHint:
      "Hace de todo en el espacio de trabajo y trabaja con todos los Bots. Los chats privados de otras personas siguen cerrados.",
    memberHint: "Usa los Bots que le des y hace lo que actives abajo.",
    last: "El espacio de trabajo necesita un propietario, así que primero haz propietaria a otra persona.",
    made: "Ahora {{name}} tiene el rol de propietario.",
    removed: "Ahora {{name}} tiene el rol de miembro.",
    failed: "No se pudo cambiar. Inténtalo de nuevo.",
  },
  permissions: {
    title: "En el espacio de trabajo",
    makeBots: "Crear Bots",
    files: "Carpeta de trabajo",
    budget: "Presupuesto",
    invite: "Invitar personas",
  },
  hints: {
    makeBots:
      "Sus Bots ejecutan comandos en un contenedor, pero los pasos en el navegador se ejecutan en el propio servidor. Actívalo solo para personas a las que confiarías el servidor.",
    files: "Abrir, cambiar y eliminar todos los archivos con los que trabajan los Bots.",
    budget:
      "Ver los costos y cambiar los presupuestos del espacio de trabajo y de los Bots que usa.",
    invite: "A una persona nueva no puede darle más de lo que ya tiene.",
  },
  switch: {
    makeBots: "{{name}} puede crear Bots",
    files: "{{name}} puede usar la carpeta de trabajo",
    budget: "{{name}} puede cambiar presupuestos",
    invite: "{{name}} puede invitar personas",
  },
  changedMeanwhile: "Alguien cambió esto mientras tanto. Míralo de nuevo y luego cámbialo.",
  saveFailed: "No se pudo guardar. Inténtalo de nuevo.",
  close: {
    title: "Cerrar la cuenta",
    hint: "Se cierra su sesión en todas partes y no puede volver a iniciarla. Sus chats y Bots se conservan para cuando la abras de nuevo.",
    own: "No puedes cerrar tu propia cuenta. Otro propietario sí puede.",
    reopen: "Volver a abrir la cuenta",
    reopenHint: "Inicia sesión como antes y recupera sus Bots y chats.",
    done: "Se cerró la cuenta de {{name}}.",
    undo: "Deshacer",
    reopened: "La cuenta de {{name}} está abierta de nuevo.",
    failed: "No se pudo cambiar la cuenta. Inténtalo de nuevo.",
  },
};
