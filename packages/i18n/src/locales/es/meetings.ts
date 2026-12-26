import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Notas para {{company}}",
  notice:
    "Hola, soy un asistente de IA de {{company}} y tomo notas en esta llamada para la persona que me lo pidió. Leo los subtítulos de Google y no grabo audio ni video. Para que no se tomen notas, sáquenme de la llamada.",
  title: "Notas de reuniones",
  untitled: "Llamada de Google Meet",
  intro:
    "Envía a {{name}} a una llamada de Google Meet que tú inicies o a la que te inviten. Después tienes aquí un resumen, las decisiones y las tareas.",
  loadError: "No se pudieron cargar tus reuniones.",
  setUp: {
    title: "Preparar a {{name}} para llamadas",
    body: "{{name}} necesita el complemento de Google Meet para Hermes Agent y un navegador propio. La descarga tarda unos minutos y no cuesta nada.",
    action: "Configurar",
    working: "Preparando las llamadas. Tarda unos minutos y puedes salir de esta página.",
    failed:
      "La configuración no terminó. Revisa que el servidor tenga conexión y espacio libre e inténtalo de nuevo.",
    failedStart: "No se pudo empezar la configuración.",
    owner: "Primero un propietario debe configurarlo. Basta un toque en esta página.",
  },
  unfit: {
    title: "{{name}} no puede unirse a llamadas aquí",
    body: "Su computadora, o la versión del complemento de Google Meet que tiene, no sirve para esto. Una actualización de Novogent puede resolverlo.",
  },
  away: "La computadora de {{name}} no responde ahora, así que no puede unirse a una llamada.",
  noRight:
    "Aquí puedes leer tus notas. Para enviar a {{name}} a una llamada, necesitas permiso para encargarle trabajo.",
  start: {
    title: "Tomar notas en una llamada",
    link: "Enlace de Google Meet",
    linkHint: "Una llamada a la vez, como meet.google.com/abc-defg-hij",
    language: "Idioma que se habla en la llamada",
    action: "Tomar notas",
    failed: "No se pudo enviar a {{name}} a la llamada. Inténtalo de nuevo.",
    refused: {
      link: "Este no es el enlace de una llamada de Google Meet. Cópialo de la invitación o de la propia llamada.",
      busy: "Ya hay un Bot en una llamada para alguien de aquí. Solo se toman notas en una llamada a la vez.",
      held: "{{name}} está en pausa o se agotó su presupuesto del mes.",
      notReady:
        "{{name}} aún no puede unirse a llamadas. Vuelve a mirar esta página en un momento.",
    },
  },
  upcoming: {
    title: "De tu calendario",
    footer: "Llamadas de las próximas 24 horas. Elige una y presiona Tomar notas.",
    none: "No hay ninguna llamada de Google Meet en las próximas 24 horas.",
    failed: "No se pudo leer tu calendario.",
    connect: "Conecta tu Google Calendar",
    connectNote: "Así eliges aquí una llamada en lugar de pegar su enlace.",
  },
  facts: {
    title: "Antes de empezar",
    notice:
      "{{name}} primero escribe en el chat de la llamada que toma notas. Si no puede, se va y no toma ninguna.",
    enters:
      "Entra con un nombre que dice que toma notas y alguien de la llamada tiene que admitirlo. Después de {{minutes}} minutos en la puerta se va.",
    server: "Google Meet puede rechazar un servidor de un centro de datos. Si pasa, lo verás aquí.",
    source:
      "Las notas salen de los subtítulos de Google, así que un nombre o un número puede estar mal. No se graba audio ni video.",
    kept: "Lo dicho en la llamada se guarda {{days}} días, solo para ti, y después se elimina. El servicio de IA de {{name}} lo lee una vez para escribir las notas.",
  },
  list: {
    title: "Tus llamadas",
    footer:
      "Solo tú las ves. Las notas se quedan hasta que las elimines o el Bot se elimine para siempre.",
    empty: "Aún no hay llamadas.",
  },
  stage: {
    starting: "Uniéndose a la llamada",
    waiting: "Esperando que lo admitan",
    joined: "Avisando a quienes están en la llamada",
    noting: "Tomando notas",
    notingFor_one: "Tomando notas hace {{count}} minuto",
    notingFor_many: "Tomando notas hace {{count}} de minutos",
    notingFor_other: "Tomando notas hace {{count}} minutos",
    writing: "Escribiendo las notas",
    done: "Las notas están listas",
    failed: "No se escribieron las notas",
    empty: "Nadie habló, así que no hay notas",
    ended: "Terminada",
  },
  hint: {
    waiting: "Admítelo desde la llamada. Ahí su nombre dice que toma notas.",
    captions: "Los subtítulos de Google no se activaron, así que aún no se anota nada.",
    language: "Los subtítulos de Google siguen en un idioma distinto del que elegiste.",
  },
  reason: {
    nobody: "Nadie admitió a {{name}} en {{minutes}} minutos, así que se fue.",
    refused:
      "Google Meet o quien organiza rechazó a {{name}}. Puede pasar cuando su computadora es un servidor de un centro de datos.",
    notice: "{{name}} no pudo escribir en el chat de la llamada, así que se fue sin tomar notas.",
    over: "Todos salieron de la llamada.",
    left: "{{name}} salió antes de que terminara la llamada.",
    removed: "Alguien sacó a {{name}} de la llamada.",
    long: "{{name}} salió después de {{hours}} horas, el máximo que se queda en una llamada.",
    unfit: "El complemento de Google Meet cambió y {{name}} ya no puede anunciarse. No se unió.",
    failed: "Se perdió la conexión con la llamada.",
  },
  trouble: {
    held: "{{name}} está en pausa o se agotó su presupuesto del mes. Lo dicho se guardó, así que puedes intentarlo de nuevo.",
    signedOut:
      "El servicio de IA de {{name}} no tiene sesión iniciada para esto. Lo dicho se guardó, así que puedes intentarlo de nuevo.",
    model: "El servicio de IA de {{name}} no dio una respuesta útil. Inténtalo de nuevo.",
    interrupted: "La computadora de {{name}} no respondió. Inténtalo de nuevo.",
  },
  leave: "Salir ahora",
  leaveFailed: "{{name}} no recibió el mensaje. Si se queda en la llamada, sácalo tú.",
  open: "Abrir las notas",
  close: "Cerrar",
  again: "Escribir las notas",
  againFailed: "No se pudo empezar a escribir. Inténtalo de nuevo.",
  loadOne: "No se pudo cargar esta llamada.",
  gone: "Esta llamada ya no está aquí.",
  summary: "Resumen",
  decisions: "Decisiones",
  tasks: {
    title: "Tareas",
    footer:
      "Una tarjeta del tablero la ven todos los que trabajan ahí. Dice quién se encargó de la tarea.",
    nobody: "No se nombró a nadie",
    outside: "{{who}}, fuera de este espacio de trabajo",
    add: "Agregar tarjeta",
    added: "En el tablero",
    all_one: "Agregar {{count}} tarjeta",
    all_many: "Agregar {{count}} de tarjetas",
    all_other: "Agregar {{count}} tarjetas",
    failed: "No se pudo agregar la tarjeta. Inténtalo de nuevo.",
  },
  card: {
    who: "Se encarga: {{name}}",
    when: "Cuándo: {{when}}",
    from: "De las notas de una llamada: {{title}}",
  },
  words: {
    title: "Lo que se dijo",
    footer:
      "Se guarda hasta el {{date}} solo para ti. Una copia de seguridad hecha antes aún lo contiene.",
    forget: "Eliminar lo dicho",
    ask: "¿Eliminar lo que se dijo?",
    body: "Las notas se quedan. Después ya no se pueden volver a escribir.",
    failed: "No se pudo eliminar lo dicho.",
  },
  delete: {
    action: "Eliminar esta llamada",
    ask: "¿Eliminar esta llamada?",
    body: "Sus notas y lo dicho se eliminan para siempre. Las tarjetas que agregaste se quedan.",
    failed: "No se pudo eliminar la llamada.",
    done: "Llamada eliminada",
  },
};
