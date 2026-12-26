import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Sesión iniciada como {{name}}",
    workspaces: "Tus espacios de trabajo",
    remove: "Quitar de este teléfono",
    connected: "{{host}} es Novogent.",
    offline: "{{host}} no respondió. Revisa tu conexión o si el servidor está encendido.",
    serverTooOld: {
      title: "Este espacio de trabajo necesita actualizarse",
      body: "{{host}} usa un Novogent más antiguo que el que admite esta app. Su propietario puede actualizarlo en la web, en Ajustes, Servidor.",
    },
    appTooOld: {
      title: "Esta app necesita actualizarse",
      reopen:
        "{{host}} usa un Novogent más nuevo y ya tiene la actualización. Cierra la app y ábrela de nuevo.",
      install:
        "{{host}} usa un Novogent más nuevo que el que admite esta app. Instala la app más nueva y ábrela de nuevo.",
    },
  },
  signIn: {
    title: "Iniciar sesión en {{host}}",
    waiting: "Inicia sesión ahí y aprueba este código. La app inicia sesión sola.",
    wrongPassword: "El correo o la contraseña son incorrectos.",
    tooMany: "Demasiados intentos. Espera un minuto e inténtalo de nuevo.",
    denied: "El inicio de sesión se rechazó en el navegador.",
    expired: "El código venció antes de aprobarse. Inténtalo de nuevo.",
    failed: "No se pudo iniciar sesión. Revisa la conexión e inténtalo de nuevo.",
  },
  pair: {
    scan: "Escanear un código",
    where:
      "En una computadora donde hayas iniciado sesión, abre Ajustes, Inicio de sesión y seguridad y muestra un código.",
    body: "Continúa solo si acabas de escanear un código de tu propio Novogent.",
    noCamera:
      "La app no puede usar la cámara. Permítelo en los ajustes de tu teléfono o escribe la dirección.",
    unreachable: "{{host}} no respondió. Revisa que tu teléfono tenga conexión y pueda llegar ahí.",
    used: "Este código venció o ya se usó. Muestra uno nuevo y escanéalo.",
    other:
      "Este código es de otra cuenta en {{host}}. Para cambiar de cuenta en este teléfono, primero cierra sesión ahí.",
    failed: "No se pudo iniciar sesión. Inténtalo de nuevo.",
  },
  lock: {
    title: "Bloqueo de la app",
    body: "La app pide tu rostro, huella o código cuando vuelves a ella, y el selector de apps oculta lo que contiene.",
    bodyAndroid:
      "La app pide tu rostro, huella o bloqueo de pantalla cuando vuelves a ella. El selector de apps oculta lo que contiene y no se pueden hacer capturas de pantalla de la app.",
    noPasscode: "Primero configura un bloqueo de pantalla en los ajustes de tu teléfono.",
    locked: "Novogent está bloqueado",
    unlock: "Desbloquear",
    ask: "Desbloquear Novogent",
  },
  files: {
    from: "¿De dónde?",
    library: "Fotos y videos",
    camera: "Tomar una foto",
    documents: "Archivos",
    paste: "Pegar una imagen",
    noPicture: "No hay ninguna imagen en el portapapeles.",
    noCamera: "La app no puede usar la cámara. Permítelo en los ajustes de tu teléfono.",
    notRead: "No se pudo leer ese archivo. Inténtalo de nuevo.",
    sending: "{{percent}} %",
    share: "Guardar o compartir",
    shareNamed: "Guardar o compartir {{name}}",
    openElsewhere: "Abrir en otra app",
    noApp: "Ninguna app de este teléfono abre {{name}}.",
    refused: "No tienes permiso para abrir este archivo.",
    options: "Filtrar y ordenar",
    seek: "Posición en {{name}}",
    zoom: "Pellizca o toca dos veces para ver más de cerca.",
  },
  push: {
    blocked:
      "Tu teléfono bloquea las notificaciones de Novogent. Permítelas en los ajustes del teléfono y luego activa esto.",
    noPush:
      "Este teléfono no pudo registrarse para recibir notificaciones de Google Play. Inténtalo más tarde.",
    general: "Tienes novedades. Abre Novogent para verlas.",
    sending: "Enviando tu respuesta",
    failed: "No se recibió tu respuesta. Abre Novogent para responder.",
    gone: "Aquello de lo que trataba esta notificación ya no está aquí.",
    channel: {
      requests: "Solicitudes y decisiones",
      messages: "Mensajes",
      calls: "Llamadas perdidas",
      routines: "Rutinas",
      company: "Trabajo y presupuesto",
    },
  },
  progress: {
    channel: "Bots trabajando",
    stopping: "Deteniendo",
    failed: "No se pudo detener. Abre Novogent",
  },
  board: {
    choose: "Elegir",
  },
  chat: {
    select: "Seleccionar texto",
    selectHint: "Mantén presionada una palabra y arrastra hasta la última que quieras.",
    emojiHint: "Escribe cualquier emoji desde tu teclado.",
  },
  groups: {
    link: {
      title: "Este teléfono no conoce ese espacio de trabajo",
      body: "El enlace pertenece a {{host}}. Primero agrega ese espacio de trabajo e inicia sesión y luego abre el enlace de nuevo.",
    },
  },
  cards: {
    frameAsks: "¿Dejar que esta página continúe?",
    frameOpens: "¿Abrir esta dirección?",
    frameSends: "¿Enviar esto al Bot?",
    frameYes: "Continuar",
  },
  company: {
    moveUnder: "Mover bajo otra persona",
    moved: "Ahora {{name}} depende de {{to}}.",
    movedToTop: "Ahora {{name}} no depende de nadie.",
  },
  abilities: {
    toApp: "Volviendo a la app para terminar de iniciar sesión en {{service}}.",
    openApp: "Abrir la app",
    shareCode: "Guardar o compartir el código",
    codeName: "código",
    shareFailed: "No se pudo compartir el código. Inténtalo de nuevo.",
  },
  settings: {
    textSize: "Sigue el tamaño de texto de los ajustes de tu teléfono.",
    otherPerson: "Ahí inició sesión otra persona. Inicia sesión con tu cuenta.",
    passkeyInBrowser: "Abre este espacio de trabajo en el navegador de tu teléfono.",
    pairAnother: "Inicia sesión en otro teléfono sin escribir dirección ni contraseña.",
    sendLink: "Enviar el enlace",
    openPhoneSettings: "Abrir los ajustes del teléfono",
    notifyAlways:
      "Novogent te avisa cuando un Bot termina, te necesita o trae novedades de una rutina, aunque esté cerrado.",
    notifyWhileOpen:
      "Novogent te avisa cuando un Bot termina, te necesita o trae novedades de una rutina, mientras la app esté abierta. Cuando se cierra, aquí no llega nada.",
    notifyUnsupported:
      "Este teléfono no tiene los servicios de Google Play, que llevan las notificaciones, así que aquí no llega ninguna.",
    menuHint:
      "Mueve una página o un grupo con su botón de opciones. Las páginas ocultas quedan en Más.",
    menuEmpty: "Aún no hay páginas. Mueve una aquí con su botón de opciones.",
    menuAllShown: "Todas las páginas están en el menú.",
    moveTo: "Mover a {{name}}",
    colour: {
      title: "Elegir un color",
      use: "Usar este color",
      hue: "Tono",
      saturation: "Saturación",
      brightness: "Brillo",
    },
  },
  voice: {
    micDenied:
      "La app no puede usar el micrófono. Permítelo en los ajustes de tu teléfono. Todavía puedes escribir.",
    paused: "Otra cosa de tu teléfono tomó el sonido. La llamada está en espera.",
    resume: "Seguir con la llamada",
    speed: "Velocidad de reproducción {{speed}}",
    tooLong: "Esta grabación es demasiado larga para reproducirla aquí. Ábrela desde Archivos.",
    gestures:
      "Toca para hacer clic, mantén presionado para clic derecho y arrastra para seleccionar. Con dos dedos te desplazas y al pellizcar haces zoom.",
    whole: "Mostrar toda la pantalla",
  },
  apps: {
    saves: "¿Guardar este archivo?",
    noMicrophone:
      "La app no puede usar el micrófono. Permítelo en los ajustes de tu teléfono e inténtalo de nuevo.",
  },
  server: {
    workspaceThere:
      "Este espacio de trabajo solo se abre en la computadora del servidor. Configura ahí el acceso remoto, en sus ajustes, para abrirlo aquí.",
    copyCode: "Copiar el código",
    codeCopied: "Copiado",
    sendThere: "Enviarlo a otro dispositivo",
    leavingPhone:
      "Este teléfono perderá el espacio de trabajo en {{address}}. Después, ábrelo aquí en {{next}}.",
    leavingPhoneThere:
      "Este teléfono perderá el espacio de trabajo. Después solo se abrirá en la computadora del servidor, en http://localhost:{{port}}.",
    elsewhere: "Novogent se está mudando a una dirección nueva. Ábrelo ahí en un momento.",
    onlyThere:
      "Novogent ahora solo se abre en la computadora del servidor. Usa ahí esta dirección.",
    notThereYet:
      "La dirección nueva aún no responde desde este teléfono. Inténtalo de nuevo en un momento.",
  },
  notFound: {
    title: "Esta página no existe",
    home: "Ir al inicio",
  },
};
