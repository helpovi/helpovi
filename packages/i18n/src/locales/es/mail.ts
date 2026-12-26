import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "Dirección de correo",
  open: "Dirección de correo de {{name}}",
  none: "Aún no tiene",
  intro:
    "Reenvía un correo a {{name}}, escribe encima lo que quieres y la respuesta vuelve en el mismo hilo, solo para ti. El trabajo también lo encuentras aquí en la app.",
  loadError: "No se pudo cargar la dirección de correo.",
  notSetUp: {
    title: "{{name}} aún no tiene dirección de correo",
    body: "Un propietario puede configurar una con un buzón que ya tengas.",
  },
  address: {
    copy: "Copiar la dirección",
    copied: "Copiada",
    contact: "Guardar como contacto",
    looked: "Revisado: {{when}}",
    soon: "El buzón se revisa en menos de un minuto.",
    behind: "Buzón: {{mailbox}}",
  },
  mine: {
    counts: "El correo que envías desde estas direcciones inicia trabajo: {{addresses}}",
    none: "Tu correo aún no inicia trabajo. Primero confirma la dirección desde la que escribes.",
    open: "Tus direcciones de correo",
  },
  trouble: {
    signIn:
      "El buzón ya no acepta su contraseña. El correo espera ahí hasta que escribas una nueva.",
    unreachable: "Ahora no hay conexión con el buzón. El correo espera ahí.",
    channel:
      "Este Bot ahora responde al correo como app de mensajería. Desactiva ahí Correo electrónico o quita esta dirección.",
    missing: "El inicio de sesión del buzón ya no está. Configura la dirección de nuevo.",
  },
  setUp: {
    title: "Usar un buzón que tengas",
    change: "Cambiar el buzón",
    note: "Usa uno que sea de este Bot, como un buzón nuevo que hayas abierto para él. {{name}} solo lee el correo nuevo enviado a su dirección y deja el resto como está.",
    mailbox: "Buzón",
    mailboxHint: "La dirección con la que inicias sesión en él",
    invalid: "Escribe una dirección completa, como ada@company.com.",
    password: "Su contraseña",
    passwordHint:
      "Gmail, iCloud, Yahoo y la mayoría de los servicios con inicio de sesión en dos pasos piden aquí una contraseña de app. La creas en los ajustes de seguridad del buzón.",
    imap: "Servidor de correo entrante (IMAP)",
    smtp: "Servidor de correo saliente (SMTP)",
    serverHint: "Tu servicio de correo indica ambos en sus páginas de ayuda.",
    other: "La gente escribe a otra dirección",
    otherHint:
      "Solo si el correo para esa dirección llega a este buzón, como una dirección de reenvío de tu propio dominio. Si no, déjalo vacío.",
    submit: "Configurar",
    working: "Iniciando sesión en el buzón. Puede tardar un minuto.",
    done: "{{name}} ya tiene una dirección de correo.",
    failed: "No se pudo configurar. Inténtalo de nuevo.",
  },
  refused: {
    signIn: "El buzón no aceptó esta dirección y contraseña.",
    unreachable: "El servidor de correo no respondió. Revisa los nombres de los dos servidores.",
    channel:
      "Un Bot ya responde a este buzón como app de mensajería. Primero desactiva ahí Correo electrónico.",
    missing: "No se pudo guardar el inicio de sesión. Inténtalo de nuevo.",
    receiver:
      "Este buzón aún no muestra quién envió de verdad un correo, así que un falsificador podría darle trabajo al Bot. Envíale al menos tres correos desde dos servicios de correo distintos y vuelve a intentarlo. Si sigue igual, usa un buzón de otro servicio.",
    taken: "Otro Bot ya recibe este correo. Elige otra dirección.",
  },
  turnOff: {
    action: "Quitar la dirección",
    title: "¿Quitar la dirección?",
    body: "{{name}} deja de leer y responder correo, y la contraseña del buzón se elimina de aquí. El buzón conserva sus correos.",
    confirm: "Quitar",
    done: "Se quitó la dirección.",
    failed: "No se pudo quitar. Inténtalo de nuevo.",
  },
  others: {
    title: "Correo de otras personas",
    note: "Este correo no inició nada y nadie recibió respuesta. Aparece en la lista 30 días.",
    empty: "No llegó otro correo.",
    loadError: "No se pudo cargar el otro correo.",
    noSubject: "Sin asunto",
    reason: {
      unknown: "Nadie aquí ha confirmado esta dirección",
      automated: "Lo envió una máquina, como una respuesta de ausencia",
      unproven: "No se pudo verificar quién lo envió",
      rights: "Esta persona no puede darle trabajo al Bot",
      large: "Pesa más de {{size}} MB",
      many: "Más de {{count}} correos de esta persona en una hora",
    },
    add: "Agregar remitente",
    addTitle: "¿De quién es la dirección?",
    addNote:
      "{{address}} recibe un correo con un enlace. Cuando esta persona lo abra aquí, con sesión iniciada, su correo inicia trabajo. Este correo no se procesa, así que pídele que lo envíe de nuevo.",
    person: "Persona",
    choose: "Elige una persona",
    send: "Enviar el enlace",
    sent: "El enlace va en camino a {{address}}.",
    delete: "Eliminar",
    deleteLabel: "Eliminar el correo “{{subject}}”",
    deleted: "Se movió a la papelera del buzón.",
    onlyHere: "Se quitó de esta lista. El correo sigue en el buzón.",
    deleteFailed: "No se pudo eliminar. Inténtalo de nuevo.",
  },
  my: {
    title: "Tus direcciones de correo",
    row: "El correo que envías a un Bot desde una de ellas inicia trabajo",
    intro:
      "Un Bot con dirección de correo trabaja con lo que le reenvías. Considera un correo tuyo solo si viene de una dirección que confirmaste aquí. Su contenido se queda en tu chat, y el remitente y el asunto se guardan 90 días para que tu próximo correo del mismo hilo siga ahí.",
    loadError: "No se pudieron cargar tus direcciones.",
    empty: "Aún no has confirmado ninguna dirección.",
    confirmed: "Confirmada",
    waiting: "Esperando a que abras el enlace",
    remove: "Quitar",
    removeLabel: "Quitar {{address}}",
    removed: "{{address}} ya no inicia trabajo.",
    removeFailed: "No se pudo quitar. Inténtalo de nuevo.",
    label: "Agregar una dirección",
    hint: "Recibes un correo con un enlace que funciona durante un día.",
    add: "Enviar el enlace",
    sent: "El enlace va en camino a {{address}}.",
    again: "Enviar de nuevo",
    confirmTitle: "Confirma tu dirección",
    confirmBody:
      "El correo desde la dirección a la que se envió este enlace iniciará trabajo a tu nombre. Confírmala solo si pediste este enlace o si un propietario te lo envió.",
    confirm: "Confirmar",
    done: "Ahora el correo desde {{address}} inicia trabajo.",
    expired:
      "Este enlace es demasiado antiguo, ya se usó o se envió a la cuenta de otra persona. Pide uno nuevo abajo.",
    confirmFailed: "No se pudo confirmar. Inténtalo de nuevo.",
  },
  link: {
    noMailbox:
      "Aún ningún Bot al que puedas escribir tiene dirección de correo, así que nada puede enviar el enlace.",
    tooMany: "Por ahora son demasiadas direcciones o enlaces. Inténtalo en una hora o quita una.",
    taken: "Esta dirección ya está confirmada en una cuenta.",
    unsent: "No se pudo enviar el correo. Revisa la dirección e inténtalo de nuevo.",
    failed: "No se pudo enviar el enlace. Inténtalo de nuevo.",
  },
  notice: {
    list: "Correo a tu nombre",
    title: {
      unproven: "Llegó un correo a tu nombre que no se pudo verificar",
      unknown: "Un correo a tu nombre no inició nada",
      automated: "Un correo automático a tu nombre no inició nada",
      rights: "No puedes darle trabajo a {{name}} por correo",
      large: "Tu correo era demasiado grande para {{name}}",
      many: "Enviaste muchos correos a {{name}} en una hora",
      read: "{{name}} no pudo leer tu correo",
      work: "{{name}} no terminó el trabajo de tu correo",
      unsent: "Puede que la respuesta de {{name}} a tu correo no haya llegado",
    },
    body: {
      unproven:
        "No empezó nada y nadie recibió respuesta. Si lo enviaste tú, pon la dirección de {{name}} en Para y envíalo de nuevo. Si ya estaba ahí, tu servicio de correo no dio prueba de que fueras tú, así que escribe desde otra dirección tuya. Si no lo enviaste, alguien usó tu dirección.",
      unknown: "Envíalo de nuevo desde una dirección que hayas confirmado.",
      automated:
        "No hay que hacer nada, a menos que lo hayas escrito tú. En ese caso, envíalo de nuevo como un correo nuevo.",
      rights: "Pídele a un propietario permiso para darle trabajo a este Bot y envíalo de nuevo.",
      large:
        "Se aceptan correos de hasta {{size}} MB. Envíalo con archivos más pequeños o adjúntalos en el chat.",
      many: "Este superó el límite de {{count}} por hora y no se procesó. Envíalo de nuevo más tarde.",
      read: "Ya no está en el buzón o no se pudo volver a verificar quién lo envió. Envíalo una vez más.",
      work: "Abre el chat para ver hasta dónde llegó, o envía el correo de nuevo.",
      unsent: "No se envió por segunda vez. Puedes leerla en el chat.",
    },
    line: "“{{subject}}” para {{address}}, {{when}}",
    seen: "Listo",
    seenFailed: "No se pudo quitar. Inténtalo de nuevo.",
  },
  chat: {
    line: "Correo de {{name}}: {{subject}}",
    noSubject: "Correo de {{name}}",
    files: "Con: {{files}}",
  },
  letter: {
    answer: "{{name}} respondió esto en Novogent. La conversación completa: {{url}}",
    confirmSubject: "Confirma tu dirección de correo para Novogent",
    confirm:
      "Hola:\n\nsi confirmas {{address}}, puedes reenviar correo a {{name}} desde ella y recibir la respuesta aquí.\n\nAbre este enlace con tu propia cuenta de Novogent iniciada. Funciona durante un día:\n{{url}}\n\nSi no sabes de qué se trata, no hagas nada.",
  },
};
