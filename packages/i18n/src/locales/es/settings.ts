import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "Ajustes",
  loadError: "No hay conexión con el servidor. Revisa que esté en marcha e inténtalo de nuevo.",
  hermesOffline: "No hay conexión con Hermes. Revisa que esté en marcha e inténtalo de nuevo.",
  repair: {
    intro:
      "La reparación vuelve a localizar Hermes, actualiza su servicio de gateway y revisa la conexión. Los datos de tu espacio de trabajo no cambian.",
    start: "Reparar la conexión",
    running: "Reparando…",
    reason: "Lo que dice Hermes",
    done: "Conexión reparada. Helpovi vuelve a comunicarse con Hermes.",
    restarting: "Conexión reparada. Helpovi se está reiniciando para usarla…",
    notDone: "Helpovi sigue sin conexión con Hermes. Los últimos pasos de arriba explican por qué.",
    failed: "La reparación se detuvo antes de terminar. Inténtalo de nuevo.",
    notInstalled: "Este servidor no usa una instalación que Helpovi pueda reparar.",
  },
  readOnly: "Solo un propietario puede cambiar esto.",
  mainBot: {
    fallback: "Tu Bot principal",
  },
  sections: {
    label: "Secciones de ajustes",
    setup: "Configuración",
    account: "Cuenta",
    company: "Espacio de trabajo",
    models: "Modelos",
    notifications: "Notificaciones",
    security: "Seguridad",
    assistants: "Asistentes de IA",
    remoteAccess: "Acceso remoto",
    backups: "Copias de seguridad",
    memory: "Memoria",
    server: "Servidor",
    changes: "Historial de cambios",
    deleted: "Eliminados",
    about: "Acerca de",
  },
  groups: {
    you: "Tú",
    workspace: "Espacio de trabajo y Bots",
    server: "Servidor y acceso",
  },
  search: {
    label: "Buscar ajustes",
    results: "Ajustes encontrados",
    found_one: "{{count}} ajuste encontrado",
    found_many: "{{count}} de ajustes encontrados",
    found_other: "{{count}} ajustes encontrados",
    none: "Ningún ajuste coincide. Prueba con otra palabra.",
    everywhere: "Buscar en todo Helpovi",
  },
  frame: {
    person: "{{name}}, {{title}}",
    line: "{{company}} · {{person}}",
  },
  index: {
    titleEmail: "{{title}} · {{email}}",
    services_one: "{{count}} servicio",
    services_many: "{{count}} de servicios",
    services_other: "{{count}} servicios",
    quiet: "Silencio de {{start}} a {{end}}",
    devices_one: "{{count}} dispositivo",
    devices_many: "{{count}} de dispositivos",
    devices_other: "{{count}} dispositivos",
    version: "Versión {{version}}",
    serverHealthy: "Funciona bien",
    serverDegraded: "Requiere atención",
    serverUnreachable: "Sin conexión con Hermes",
  },
  account: {
    title: "Cuenta",
    intro: "Las personas de este espacio de trabajo ven tu nombre y tu foto.",
  },
  company: {
    title: "Espacio de trabajo",
    intro: "Todas las personas de este espacio de trabajo ven el mismo nombre, color y logotipo.",
    name: "Nombre",
    nameHint:
      "Aparece junto al icono del espacio de trabajo, en los menús y en la página Espacio de trabajo.",
    nameFailed: "El nombre no se guardó. Inténtalo de nuevo.",
    saveName: "Guardar nombre",
    timeZone: "Zona horaria",
    timeZoneNote:
      "Las rutinas nuevas y los informes semanales siguen esta hora. Las rutinas que ya tienes conservan la suya.",
    timeZoneFailed: "La zona horaria no se guardó. Inténtalo de nuevo.",
    contents: "En este espacio de trabajo",
    teams: "Equipos",
    budget: "Presupuesto",
    monthlyLimit: "Límite mensual",
    noLimit: "Sin límite",
    spent: "Gasto de este mes",
    spentShare: "{{spent}} · {{share}} %",
  },
  rows: {
    models: "Modelos",
    modelsNone: "Aún no hay",
    bots: "Bots",
    people: "Personas",
    transfer: "Mover y traspasar",
    backupsOn: "Activadas",
    backupsOff: "Desactivadas",
  },
  chat: {
    title: "Chat",
    steps: "Mostrar los pasos mientras trabaja un Bot",
    stepsNote: "Si lo desactivas, solo se ve el último paso. Tócalo para verlos todos.",
    lookout: "Notas al margen mientras trabaja un Bot",
    lookoutNote:
      "Cuando un Bot termina un trabajo largo para ti, un repaso rápido del chat puede señalarte algo que no querrías pasar por alto. Usa el modelo del propio Bot.",
    suggest: "Sugerir mi próximo mensaje",
    suggestNote:
      "Después de una respuesta, el cuadro de mensaje vacío muestra qué podrías pedir a continuación. Solo se envía cuando tú lo envías. Cada sugerencia es una petición corta más al modelo del propio Bot, que cuesta un poco.",
  },
  appearance: {
    title: "Apariencia",
    theme: "Modo",
    system: "Sistema",
    light: "Claro",
    dark: "Oscuro",
    sample: "A",
    textSize: "Tamaño del texto",
    small: "Texto pequeño",
    default: "Tamaño predeterminado",
    large: "Texto grande",
    larger: "Texto muy grande",
    largest: "Tamaño máximo",
    note: "Se guarda en tu cuenta, así que verás lo mismo en todos los dispositivos donde inicies sesión.",
    columnsNote: "Solo queda la página en pantalla. Recupéralas con {{keys}}",
    companyColour: "Color del espacio de trabajo",
    companyColourNote:
      "El icono de la parte superior del menú lleva este color para todo el mundo. Elige uno que te ayude a distinguir tus espacios de trabajo.",
    companyColourFailed: "El color no cambió. Inténtalo de nuevo.",
    companyLogo: "Logotipo del espacio de trabajo",
    companyLogoNote:
      "Todo el mundo ve este logotipo a la izquierda en pantallas anchas, en la pestaña del navegador y en la lista de espacios de trabajo de la app de escritorio.",
    companyLogoFailed: "El logotipo no cambió. Inténtalo de nuevo.",
  },
  picture: {
    choose: "Elegir una imagen",
    change: "Cambiar",
    remove: "Quitar",
    unreadable: "Helpovi no puede leer ese archivo como imagen. Elige un PNG, JPEG, WebP o SVG.",
  },
  profile: {
    title: "Perfil",
    picture: "Tu foto",
    pictureNote: "Todas las personas de este espacio de trabajo la ven junto a tu nombre.",
    pictureFailed: "La foto no cambió. Inténtalo de nuevo.",
    name: "Nombre",
    nameHint: "El nombre que ven los demás en este espacio de trabajo.",
    nameEmpty: "Escribe un nombre.",
    nameFailed: "El nombre no cambió. Inténtalo de nuevo.",
    save: "Guardar",
    email: "Correo electrónico",
  },
  language: {
    title: "Idioma",
    beta: "{{name}} (beta)",
  },
  timeZone: {
    title: "Zona horaria",
    note: "Las horas se muestran y se eligen en esta zona.",
    device: "Automática ({{zone}})",
    server: "La del servidor",
    company: "La del espacio de trabajo",
  },
  signOut: "Cerrar sesión",
  signingOut: "Cerrando sesión…",
  signOutFailed: "No se pudo cerrar sesión. Revisa la conexión e inténtalo de nuevo.",
  backups: {
    title: "Copias de seguridad",
    intro:
      "Con la frecuencia que elijas, Helpovi hace una copia de los registros, las cuentas, la carpeta de trabajo y la memoria del espacio de trabajo. También copia los Bots, las conversaciones y las rutinas de cada computadora conectada.",
    unavailable:
      "Este servidor funciona sin carpeta de instalación, así que no hace copias de seguridad. Detén Helpovi y copia tú su carpeta de datos.",
    unavailableRestore:
      "Para volver a un estado anterior, detén Helpovi, vuelve a poner la carpeta de datos desde tu propia copia e inícialo de nuevo.",
    off: {
      title: "Programa copias de seguridad del espacio de trabajo",
      body: "Cada copia se cifra con una clave de recuperación que solo guardas tú. Sin la clave, nadie puede abrir una copia, ni siquiera Helpovi.",
      start: "Activar las copias",
      bodyKept:
        "Las copias continúan con la clave de recuperación que ya guardaste. Si ya no la tienes, crea una nueva.",
      resume: "Activar con la clave guardada",
    },
    key: {
      title: "Tu clave de recuperación",
      body: "Guárdala en un gestor de contraseñas o imprímela y ponla en un lugar seguro. Abre todas las copias que se hagan a partir de ahora. Helpovi no la conserva ni puede volver a mostrarla.",
      replacing:
        "Las copias anteriores se siguen abriendo solo con la clave antigua. Consérvala hasta que ya no quede ninguna.",
      copy: "Copiar",
      copied: "Copiada",
      save: "Guardar como archivo",
      fileName: "helpovi-clave-de-recuperacion.txt",
      fileText:
        "# Clave de recuperación de Helpovi\n# Abre las copias de seguridad hechas con ella: helpovi restore --key-file <este archivo>, o age -d -i <este archivo>.\n{{key}}\n",
      saved: "Ya guardé la clave de recuperación",
      turnOn: "Activar las copias",
      useNew: "Usar la clave nueva",
      cancel: "Cancelar",
      failed: "No se pudo crear la clave. Inténtalo de nuevo.",
      gone: "Después de esta se creó otra clave de recuperación, así que las copias no usan esta. Crea una clave nueva y guárdala.",
    },
    status: {
      title: "Estado",
      last: "Última copia",
      never: "Aún no hay",
      next: "Próxima copia",
      soon: "En unos minutos",
      running: "Haciendo la copia",
      now: "Hacer una copia ahora",
      failed: "La última copia falló",
    },
    steps: {
      hermes: "Copiando los Bots",
      database: "Copiando los registros de Helpovi",
      memory: "Copiando la memoria",
      archive: "Cifrando la copia",
      folder: "Guardándola en la carpeta",
      s3: "Subiéndola al almacenamiento",
    },
    problems: {
      off: "Las copias de seguridad aún no tienen clave de recuperación.",
      notInstalled: "Este servidor no hace copias de seguridad.",
      busy: "Hay otra copia o restauración en curso. Inténtalo de nuevo cuando termine.",
      changed:
        "Había Bots trabajando mientras se hacía la copia, así que no se conservó ninguna. Inténtalo de nuevo cuando terminen.",
      hermes:
        "Hermes no pudo hacer su propia copia. Revisa que esté en marcha e inténtalo de nuevo.",
      database: "No se pudieron leer los registros de Helpovi.",
      archive: "No se pudo escribir la copia. Revisa el espacio libre en el disco del servidor.",
    },
    missingMachines:
      "A la última copia le faltan los datos de al menos una computadora vinculada. Vuelve a conectar las que falten y haz otra copia antes de restaurar el espacio de trabajo.",
    missingMemory:
      "La última copia no incluye la base de datos de la memoria porque su servicio no estaba en marcha. Revísalo en Ajustes > Memoria.",
    missingHermesFiles:
      "Hermes dejó algunos archivos fuera de la última copia. Todo lo demás está incluido.",
    missingMemoryElsewhere:
      "La memoria funciona como un servicio aparte que Helpovi no puede respaldar desde aquí, así que su base de datos no está en la copia. Haz su copia donde se ejecuta. Una restauración la deja como está.",
    sameVolume:
      "Helpovi funciona en un contenedor y estas copias están en el mismo volumen que el espacio de trabajo. Si ese volumen se pierde, ellas también. Configura abajo Copiar a almacenamiento S3 o descarga una copia y guárdala en otro lugar.",
    leftOut: {
      title: "No incluido en una copia",
      signIns:
        "Los sitios en los que los Bots tienen sesión iniciada en su navegador. Después de una restauración, inicia sesión otra vez.",
      downloads:
        "Lo que las herramientas de los Bots pueden volver a descargar, como modelos locales, programas y cachés. El primer uso después de una restauración tarda más.",
      memory: "La base de datos de un servicio de memoria que Helpovi no ejecuta por sí mismo.",
    },
    folderFailed: "No se pudo guardar la última copia en la carpeta.",
    s3Failed: "No se pudo subir la última copia al almacenamiento.",
    kept: {
      title: "En el servidor",
      footer_one:
        "En {{location}}, dentro del servidor. Cada lugar conserva solo la copia más reciente.",
      footer_many:
        "En {{location}}, dentro del servidor. Cada lugar conserva los últimos {{count}} de copias.",
      footer_other:
        "En {{location}}, dentro del servidor. Cada lugar conserva las {{count}} copias más recientes.",
      incomplete: "Copia incompleta",
      memory: "con memoria",
      beforeRestore: "hecha antes de una restauración",
      download: "Descargar la copia del {{date}}",
      none: "La primera copia aparecerá aquí cuando termine.",
    },
    schedule: {
      title: "Cuándo",
      shortcuts: "Opciones rápidas",
      nightly: "Todos los días a las 04:00",
      sixHours: "Cada 6 horas",
      hourly: "Cada hora",
      weekly: "Los domingos a las 04:00",
      custom: "Personalizada",
      clock: "Según el reloj del servidor ({{zone}}).",
      label: "Expresión cron",
      hint: "Minuto, hora, día del mes, mes y día de la semana, según el reloj del servidor ({{zone}}).",
      next: "Próximas: {{runs}}.",
      invalid:
        "Esa programación no es válida. Escribe cinco campos; por ejemplo, 0 4 * * * para todos los días a las 04:00.",
      save: "Guardar",
      footer:
        "Si el servidor estaba apagado a la hora de una copia, la hace en cuanto vuelve. Con “Hacer una copia ahora” tienes una en cualquier momento.",
    },
    keep: {
      title: "Conservar",
      label: "Copias que conserva cada lugar",
      roomLabel: "Espacio máximo que ocupan en cada lugar, en GB",
      roomHint:
        "Déjalo vacío si no quieres límite. Primero se eliminan las más antiguas, y la más reciente se queda aunque ocupe más.",
      roomInvalid: "Escribe un número entero de GB o déjalo vacío.",
      hint: "Al hacer una nueva, se elimina la más antigua.",
      invalid: "Escribe un número entero de 1 a {{max}}.",
      save: "Guardar",
    },
    folder: {
      title: "Copiar a una carpeta",
      footer:
        "Una carpeta de la computadora del servidor, por ejemplo en otro disco o la que sube una app de sincronización. Cada copia se guarda también ahí.",
      label: "Carpeta",
      hint: "La ruta completa de una carpeta que ya exista, como /mnt/copias/helpovi",
      none: "Ninguna",
      save: "Guardar",
      remove: "Dejar de copiar",
      unwritable:
        "Helpovi no puede escribir en esta carpeta. Revisa que exista y que el servidor tenga permiso para escribir en ella.",
    },
    s3: {
      title: "Copiar a un almacenamiento S3",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2 o cualquier almacenamiento con la API de S3. Cada copia se sube también ahí, cifrada.",
      endpoint: "Dirección del servicio",
      endpointHint:
        "Por ejemplo, https://<account>.r2.cloudflarestorage.com o https://s3.eu-central-1.amazonaws.com",
      region: "Región",
      regionHint: "auto para Cloudflare R2",
      bucket: "Bucket",
      prefix: "Carpeta del bucket",
      prefixHint: "Opcional. Debe terminar en /, como helpovi/",
      accessKeyId: "ID de clave de acceso",
      secretAccessKey: "Clave de acceso secreta",
      secretKept: "Déjala vacía para conservar la guardada",
      save: "Revisar y guardar",
      remove: "Dejar de subir",
      refused:
        "El almacenamiento rechazó las claves ({{code}}). Revisa el bucket y los permisos de la clave.",
      unreachable: "No hay conexión con el almacenamiento. Revisa la dirección del servicio.",
      needsSecret: "Escribe la clave de acceso secreta.",
    },
    recovery: {
      title: "Clave de recuperación",
      newKey: "Crear otra clave de recuperación",
      newKeyHint: "Por si alguien más pudo ver la actual",
    },
    turnOff: "Desactivar las copias",
    turnedOff: "Las copias están desactivadas",
    undo: "Deshacer",
    saved: "Ajustes de las copias guardados",
    row: {
      failed: "La última copia falló",
      copyFailed: "La última copia no llegó a su destino",
    },
    tell: {
      title: "Las copias de seguridad no funcionan",
      copyTitle: "Las copias de seguridad no llegan a su destino",
      body: "{{why}} Helpovi lo intentará de nuevo a la próxima hora programada. Mira qué hace falta en [Ajustes > Copias de seguridad](/settings/backups).",
    },
    restore: {
      title: "Restaurar",
      footer:
        "Antes de restaurar, Helpovi hace una copia de este servidor para que puedas deshacerlo. La restauración reemplaza los datos del espacio de trabajo y cierra la sesión de todo el mundo. Si a alguien se le quitó un Bot después de la copia, sigue sin tenerlo. En una computadora nueva, al principio solo los propietarios conservan sus Bots. Para devolver a cada persona los suyos de una vez, usa Deshacer en “Cambios recientes en el organigrama”, en Organigrama.",
      pairing:
        "En cada computadora vinculada, abre la app de escritorio de Helpovi. Usa el archivo de esa computadora que viene en la copia restaurada y un código de vinculación nuevo del espacio de trabajo.",
      start: "Restaurar una copia",
      startHint:
        "Desde el servidor, la carpeta, el almacenamiento o un archivo de este dispositivo",
      container:
        "Aquí Helpovi funciona en un contenedor. Una restauración detiene el contenedor y coloca la copia cuando vuelve a arrancar. Docker y Coolify lo arrancan solos, a menos que su política de reinicio esté desactivada. En ese caso arráncalo tú.",
      noService: {
        title: "Este servidor no puede reiniciarse solo",
        body: "Helpovi se detiene para restaurar una copia, y aquí ningún servicio lo vuelve a iniciar. Ejecuta helpovi restore con el archivo de la copia en la computadora del servidor.",
      },
      last: "Última restauración",
      stages: {
        fetching: "Descargando la copia del almacenamiento",
        opening: "Abriendo la copia",
        undoPoint: "Copiando lo que hay ahora, para poder deshacer la restauración",
        stopping: "Deteniendo Helpovi y sus Bots",
        hermes: "Restaurando los Bots",
        database: "Restaurando los registros de Helpovi",
        workspace: "Restaurando la carpeta de trabajo",
        memory: "Restaurando la memoria",
        starting: "Iniciando Helpovi de nuevo",
      },
      restarting:
        "Helpovi está detenido mientras se restaura la copia. Esta página continúa sola cuando vuelva.",
      done: "Este servidor se restauró con la copia del {{date}}.",
      undo: "Para deshacerlo, restaura la copia que se hizo justo antes ({{backup}}) con la misma clave de recuperación.",
      changedUndo:
        "Solo se restauró una parte de la copia. Para volver atrás, restaura la que se hizo justo antes ({{backup}}) con la misma clave de recuperación.",
      hermesNote: "Hermes dejó fuera algunos archivos.",
      hermesSays: "Lo que dijo Hermes",
      workspaceAside:
        "La carpeta de trabajo que había aquí ahora está en {{folder}}, en el servidor.",
      memoryFailed: "No se pudo restaurar la memoria. En Ajustes > Memoria verás lo que le falta.",
      signIn:
        "Helpovi volvió con las cuentas de la copia. Para ver cómo terminó la restauración, inicia sesión con una de ellas y la contraseña que tenía entonces.",
      signInAction: "Iniciar sesión",
      notBack:
        "Helpovi aún no ha vuelto. Recarga esta página en unos minutos. Si no aparece, inicia Helpovi, o el contenedor en el que funciona, en la computadora del servidor.",
      problems: {
        notInstalled: "Este servidor no tiene una instalación que se pueda restaurar.",
        noService:
          "Ningún servicio vuelve a iniciar este servidor después de restaurar. Ejecuta helpovi restore en la computadora del servidor.",
        busy: "Hay una copia u otra restauración en curso. Inténtalo de nuevo cuando termine.",
        updating: "Hermes se está actualizando. Restaura la copia cuando termine.",
        noFile: "La copia ya no está donde estaba. Vuelve a elegirla.",
        fetch:
          "No se pudo descargar la copia del almacenamiento. Revisa la sección “Copiar a un almacenamiento S3” e inténtalo de nuevo.",
        wrongKey: "Esta clave de recuperación no abre la copia.",
        notABackup: "Helpovi no pudo verificar esta copia. Elige otra que esté completa.",
        otherVersion:
          "Una versión más reciente de Helpovi o de Hermes hizo esta copia, así que no se cambió nada. Actualiza primero Helpovi aquí y luego restaura la copia.",
        otherAccess:
          "Las cuentas o los permisos de aquí cambiaron desde esta copia, o es de otro espacio de trabajo, así que no se cambió nada. Restáurala en un Helpovi nuevo y vacío antes de que alguien cree una cuenta ahí.",
        undoPoint:
          "No se pudo hacer antes una copia de lo que hay ahora, así que no se restauró nada.",
        hermesRefused:
          "Hermes rechazó la copia y no restauró nada. Este Helpovi sigue igual que antes.",
        failed: "La restauración se detuvo antes de terminar.",
        lost: "La restauración terminó sin indicar el resultado.",
      },
      sheet: {
        title: "Restaurar una copia de seguridad",
        description:
          "La copia que elijas reemplaza los datos del espacio de trabajo en este servidor.",
        backup: "Copia de seguridad",
        choose: "Elige una copia",
        loadFailed: "Ahora no se puede mostrar la lista de copias.",
        none: "Aún no hay copias aquí. Sube una desde este dispositivo.",
        incomplete:
          "Para restaurar el espacio de trabajo hace falta una copia completa. Elige otra o sube un archivo.",
        unverified: "Sin verificar",
        checkOnOpen:
          "Este archivo no está verificado. Helpovi lo revisa con tu clave de recuperación antes de reemplazar ningún dato.",
        places: {
          here: "En el servidor",
          folder: "En la carpeta",
          s3: "En el almacenamiento",
        },
        unread: {
          folder:
            "No se pudo leer la carpeta donde se guardan las copias, así que las suyas no aparecen en la lista.",
          s3: "No hay conexión con el almacenamiento, así que sus copias no aparecen en la lista.",
        },
        upload: "Subir un archivo de copia",
        uploading: "Subiendo {{name}}: {{percent}}",
        uploaded: "De este dispositivo: {{name}}",
        uploadFailed: "La subida se interrumpió. Inténtalo de nuevo.",
        uploadNoRoom:
          "Esta copia no cabe en el disco del servidor. Libera espacio e inténtalo de nuevo.",
        cancelUpload: "Cancelar la subida",
        key: "Clave de recuperación",
        keyHint: "La clave que guardaste al activar las copias. Empieza con AGE-SECRET-KEY-PQ-1.",
        warning:
          "Helpovi hace una copia de los datos actuales, los reemplaza y cierra la sesión de todo el mundo. Cuando se reinicie, inicia sesión con una cuenta de la copia.",
        run: "Restaurar",
      },
    },
    moving: {
      title: "Mudarse a otra computadora",
      steps:
        "Haz una copia completa y apaga el servidor anterior para que los Bots funcionen en un solo lugar. Instala la misma versión de Helpovi en la computadora nueva. Antes de que alguien cree una cuenta ahí, ejecuta helpovi restore con el archivo de la copia y tu clave de recuperación.",
    },
  },
  remoteAccess: {
    title: "Acceso remoto",
    intro:
      "Cómo llegan a este Helpovi los teléfonos y otras computadoras, en casa, en la oficina o en cualquier lugar.",
    now: "Ahora",
    alsoAt: "También se abre en {{addresses}}.",
    reach: {
      checking: "Revisando si se abre",
      open: "Se abre",
      silent: "No se abre",
      silentWith: {
        cloudflare:
          "Helpovi intentó reiniciar el túnel. Revisa la conexión a internet de esta computadora y el dominio en tu cuenta de Cloudflare.",
        cloudflareToken:
          "Revisa en el panel de Cloudflare que el túnel esté conectado y que su public hostname apunte a esta computadora.",
        tailscale: "Revisa que Tailscale esté conectado en esta computadora.",
        proxy: "Revisa que el proxy esté en marcha y que pase esta dirección a Helpovi.",
        local: "Solo se abre en esta computadora.",
        lan: "Solo se abre en dispositivos de la misma red.",
      },
      again: "Volver a revisar",
    },
    choose: "Cambiar a",
    kinds: {
      local: "Solo esta computadora",
      lan: "Red local",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel con un token",
      tailscale: "Tailscale",
      proxy: "Dominio propio y proxy inverso",
    },
    hints: {
      local: "Solo se abre en esta computadora, en {{address}}.",
      lan: "Los dispositivos de la misma red abren {{address}}. Las llaves de acceso y las notificaciones necesitan HTTPS, así que ahí se inicia sesión con la contraseña.",
      lanNone: "Esta computadora no tiene una dirección de red local.",
      cloudflare:
        "Recomendado para entrar desde cualquier lugar: una dirección https fija en tu propio dominio, sin abrir puertos. Hace falta tener el dominio en una cuenta de Cloudflare.",
      cloudflareToken: "Para un túnel que creas en el panel de Cloudflare: pega aquí su token.",
      tailscaleReady:
        "Los dispositivos de tu tailnet abren https://{{name}} mientras Tailscale está activado.",
      tailscaleStopped: "Tailscale está instalado en esta computadora, pero sin conexión.",
      tailscaleMissing: "Tailscale no está instalado en esta computadora.",
      proxy: "Caddy, nginx u otro proxy inverso que tengas delante de esta computadora.",
    },
    hostname: "Dirección en tu dominio",
    hostnameHint:
      "Como helpovi.example.com, sin https://. El dominio debe estar en tu cuenta de Cloudflare.",
    signedIn: "Esta computadora ya tiene la sesión iniciada en Cloudflare.",
    signInFirst:
      "Cloudflare te pide iniciar sesión primero: aquí aparecerá un enlace para elegir el dominio y dar tu aprobación.",
    tokenSteps:
      "En el panel de Cloudflare, abre Zero Trust, Networks, Tunnels y crea un túnel (Cloudflared). Agrega un public hostname cuyo servicio sea http://127.0.0.1:{{port}} y copia el token del comando de instalación que aparece ahí: es el texto largo después de --token.",
    tokenStepsSocket:
      "En el panel de Cloudflare, abre Zero Trust, Networks, Tunnels y crea un túnel (Cloudflared). Agrega un public hostname cuyo servicio sea unix:{{socket}} y copia el token del comando de instalación que aparece ahí: es el texto largo después de --token.",
    token: "Token del túnel",
    tokenHint: "Se queda en esta computadora y solo Helpovi puede leerlo.",
    proxyUrl: "La dirección que abren las personas",
    proxyUrlHint: "Como https://helpovi.example.com.",
    remoteProxy: "El proxy está en otra computadora",
    remoteProxyHint:
      "En ese caso, Helpovi acepta conexiones de la red, no solo de esta computadora.",
    proxyAddress: "Dirección IP de la computadora del proxy",
    proxyAddressHint:
      "Como 192.168.1.10. Helpovi limita los intentos de inicio de sesión por visitante y solo confía en esta dirección para saber quién entra.",
    onlyThere:
      "Esto solo se puede cambiar en la computadora donde funciona Helpovi, porque un cambio podría dejar sin conexión a este dispositivo.",
    onlyThereHow:
      "En esa computadora, abre {{address}}. En un servidor sin pantalla, ejecuta helpovi connect.",
    leaving:
      "Después del cambio, los teléfonos y otras computadoras no podrán abrir {{address}}. Abrirán {{next}} en su lugar.",
    leavingAll:
      "Después del cambio, los teléfonos y otras computadoras no podrán abrir {{address}}. Helpovi se abrirá entonces solo en esta computadora.",
    passkeys:
      "Una llave de acceso solo funciona en la dirección donde se creó. En la nueva, inicia sesión una vez con tu contraseña y agrega otra llave de acceso.",
    apply: "Aplicar",
    applying: "Aplicando…",
    stop: "Detener",
    stopped: "Se detuvo. No cambió nada.",
    steps: {
      download: "Descargando cloudflared",
      signIn: "Esperando el inicio de sesión en Cloudflare",
      tunnel: "Configurando el túnel",
      route: "Apuntando la dirección al túnel",
      serve: "Activando la dirección de la tailnet",
    },
    starting: "Iniciando",
    signInTitle: "Inicia sesión en Cloudflare",
    signInBody:
      "Abre el inicio de sesión, elige el dominio y aprueba. Esta página continúa sola cuando lo hagas. El enlace funciona en cualquier dispositivo.",
    signInOpen: "Iniciar sesión en Cloudflare",
    restarting: "Cambios guardados. Helpovi se está reiniciando con la dirección nueva…",
    back: "El acceso remoto cambió. Ahora Helpovi se abre en {{address}}.",
    later: "Cambios guardados. Se aplicarán la próxima vez que se inicie Helpovi.",
    timeout: "Helpovi aún no ha vuelto. Espera un momento y recarga esta página.",
    proxySettings: "Pon estos ajustes en tu proxy. También están guardados en {{folder}}.",
    done: "Listo",
    tryAgain: "Reintentar",
    replaceRecord: "Apuntarla aquí",
    notInstalled:
      "Este Helpovi funciona sin el instalador, por ejemplo en un contenedor, así que su dirección se configura en el lugar donde se ejecuta.",
    answersAt: "Se abre en {{addresses}}.",
    problems: {
      busy: "Hay otro cambio en curso. Inténtalo de nuevo cuando termine.",
      notInstalled:
        "Este Helpovi funciona sin el instalador, así que su dirección se configura en el lugar donde se ejecuta.",
      hostname: "Escribe una dirección como helpovi.example.com, sin https://.",
      token: "Eso no parece el token de un túnel.",
      proxyUrl: "Escribe una dirección completa, como https://helpovi.example.com.",
      proxyAddress: "Escribe una dirección IP, como 192.168.1.10.",
      noLanAddress: "Esta computadora no tiene una dirección de red local.",
      download:
        "No se pudo descargar cloudflared. Revisa la conexión a internet de esta computadora e inténtalo de nuevo.",
      signIn:
        "El inicio de sesión en Cloudflare no terminó. Inténtalo de nuevo y aprueba en la página que se abre.",
      tunnel: "Cloudflare no configuró el túnel. Inténtalo de nuevo en un momento.",
      recordExists: "{{host}} ya apunta a otro lugar. ¿Quieres que apunte a este túnel?",
      route:
        "Cloudflare no creó la dirección. Revisa que el dominio esté en la cuenta de Cloudflare con la que iniciaste sesión.",
      tailscaleMissing:
        "Tailscale no está instalado en esta computadora. Instálalo desde tailscale.com, conéctalo e inténtalo de nuevo.",
      tailscaleStopped:
        "Tailscale está instalado, pero sin conexión. Conéctalo e inténtalo de nuevo.",
      addressUsed: "Otro espacio de trabajo usa esta dirección. Elige otra.",
      tailscaleServe:
        "Tailscale no abrió la dirección. Puede que haya que activar HTTPS para la tailnet en la consola de administración de Tailscale.",
      failed: "No se pudo cambiar el acceso remoto. Inténtalo de nuevo.",
    },
  },
  keepAwake: {
    title: "Mantener activa esta computadora",
    off: "Desactivado",
    offHint: "La computadora entra en reposo cuando le toca, aunque haya Bots trabajando.",
    working: "Mientras trabajan los Bots",
    workingHint: "La computadora no entra en reposo mientras alguno de sus Bots esté trabajando.",
    always: "Siempre",
    alwaysHint: "La computadora no entra en reposo mientras Helpovi esté en marcha.",
    holding: "Ahora se mantiene activa.",
    resting: "Ahora puede entrar en reposo.",
    lid: "Si es portátil, cerrar la tapa la pone en reposo de todos modos.",
    notHere:
      "Aquí Helpovi se ejecuta en un contenedor, así que no puede mantener activa la computadora. Ajusta el reposo en la computadora que ejecuta el contenedor.",
    failed: "No se pudo cambiar. Inténtalo de nuevo.",
  },
  health: {
    title: "Salud",
    logs: "Registros del sistema",
    logsLine: "Lo que Hermes y este servidor anotaron mientras trabajaban",
    hermesLogs: "Lo que Hermes registró en esta computadora",
    issues: "Problemas de ajustes",
    issuesNone:
      "Hermes no encuentra ningún problema en los ajustes de los Bots de esta computadora.",
    issuesCount_one: "{{count}} problema",
    issuesCount_many: "{{count}} de problemas",
    issuesCount_other: "{{count}} problemas",
    issuesFailed: "No se pudieron leer los problemas de ajustes.",
    codex:
      "Con los modelos de OpenAI, en este Bot responde Codex en lugar de Hermes. Helpovi no es compatible con eso: ahí el Bot no puede usar su memoria ni las herramientas de Helpovi.",
    codexLeave: "Usar Hermes",
    codexLeaveFor: "Usar Hermes para {{name}}",
    codexLeft: "{{name}} usará Hermes a partir de su próxima respuesta",
    codexFailed: "No se pudo cambiar. Inténtalo de nuevo.",
    error: "Error",
    warning: "Advertencia",
    audit: "Revisión de seguridad",
    auditRun: "Revisar ahora",
    auditRunning: "Revisando los paquetes que usa Hermes…",
    auditNever: "Aún sin revisar",
    auditClean_one: "Sin vulnerabilidades conocidas en {{count}} paquete",
    auditClean_many: "Sin vulnerabilidades conocidas en {{count}} de paquetes",
    auditClean_other: "Sin vulnerabilidades conocidas en {{count}} paquetes",
    auditFound_one: "{{count}} vulnerabilidad conocida, {{components}} paquetes revisados",
    auditFound_many: "{{count}} de vulnerabilidades conocidas, {{components}} paquetes revisados",
    auditFound_other: "{{count}} vulnerabilidades conocidas, {{components}} paquetes revisados",
    auditAt: "Última revisión: {{day}}, {{time}}",
    auditFailed: "La revisión no terminó. Hermes respondió:",
    auditStartFailed: "No se pudo iniciar la revisión. Inténtalo de nuevo.",
    auditPrivacy:
      "Hermes revisa los paquetes que usan en esta computadora el propio Hermes, sus plugins y las conexiones del Bot predeterminado. Solo envía nombres y versiones de paquetes a OSV.dev, una base de datos pública de vulnerabilidades.",
    fixedIn: "Corregida en {{versions}}",
    noFix: "Aún no hay una versión corregida",
    severity: {
      critical: "Crítica",
      high: "Alta",
      moderate: "Moderada",
      low: "Baja",
      unknown: "Sin clasificar",
    },
  },
  problems: {
    what: {
      value: "El ajuste “{{setting}}” tiene un valor que Hermes no puede usar: {{now}}.",
      hidden: "El ajuste “{{setting}}” tiene un valor que Hermes no puede usar.",
      timezone:
        "La zona horaria de este Bot, “{{now}}”, no existe, así que su reloj y sus rutinas usan la hora del servidor.",
      list: "El ajuste “{{setting}}” guarda una lista como texto plano, así que Hermes lo ignora: {{now}}",
      misplaced: "El ajuste “{{setting}}” está donde Hermes no lo lee.",
      twice: "El ajuste “{{setting}}” está dos veces y Hermes solo lee uno.",
      differs:
        "El ajuste “{{setting}}” tiene dos valores distintos: {{next}}, que usa el modelo de este Bot, y {{now}}, que Hermes no lee.",
      servers: "La lista de servidores de modelos que este Bot puede usar tiene un error.",
      backup:
        "El modelo de respaldo de este Bot no está bien configurado, así que puede que no entre cuando falle el modelo principal.",
      unreadable: "No se pueden leer los ajustes de este Bot, así que puede que no responda.",
      other: "Algo en los ajustes de este Bot no está bien.",
    },
    repair: {
      usual: "Reparar restaura el valor propio de Hermes: {{next}}.",
      cleared: "Reparar quita este valor y Hermes sigue sin él.",
      timezone: "Reparar lo quita y el Bot conserva la zona horaria del servidor.",
      list: "Reparar convierte el texto en la lista que contiene, que vale desde entonces: {{next}}",
      twice: "Reparar quita el que Hermes no lee. No cambia nada más.",
    },
    fix: "Reparar",
    fixFor: "Reparar este ajuste de {{name}}",
    fixed: "Se reparó el ajuste de {{name}}",
    stays: "Hermes sigue encontrando este problema en los ajustes de {{name}}",
    fixFailed: "No se pudo reparar. Inténtalo de nuevo.",
    undoFailed: "No se pudo recuperar el valor anterior. Inténtalo de nuevo.",
    ask: "Que lo repare un Bot",
    askFor: "Que un Bot repare este ajuste de {{name}}",
    mainOut:
      "Ahora no se puede pedir nada a tu Bot principal {{bot}}. Repara la conexión del servidor con Hermes e inténtalo de nuevo.",
    details: "Detalles",
    message:
      "Hermes encontró un problema en los ajustes de {{name}}. Arréglalo: primero mira el ajuste, cámbialo con la acción de ajustes para que yo pueda deshacerlo y luego revisa que el problema desapareció. Si no tienes permiso para cambiarlo, o si hay dos valores distintos y no puedes saber cuál es el correcto, no cambies nada y dime en palabras sencillas qué hacer. Esto es lo que dice Hermes:",
  },
  logs: {
    title: "Registros del sistema",
    intro:
      "Las líneas más recientes, con la última al final. Pueden incluir lo que leyó o escribió un Bot, por eso solo las ves tú.",
    source: "Registro",
    bot: "Bot",
    level: "Nivel",
    search: "Buscar",
    searchHint: "Muestra solo las líneas que contienen estas palabras.",
    refresh: "Recargar",
    sources: {
      errors: "Errores",
      agent: "Trabajo de los Bots",
      gateway: "Gateway",
      mcp: "Conexiones",
      update: "Actualizaciones de Hermes",
      server: "Servidor de Helpovi",
    },
    levels: {
      all: "Todos",
      info: "Información",
      warning: "Advertencias",
      error: "Errores",
    },
    lines: "Líneas del registro",
    empty: "Ninguna línea coincide.",
    noServerLog:
      "Aquí este servidor no está instalado como servicio, así que su registro está en el lugar donde se inició Helpovi.",
    failed: "No se pudo leer el registro.",
  },
  server: {
    title: "Servidor",
    intro: "Cómo está funcionando Hermes en esta computadora.",
    status: "Estado",
    healthy: "Funciona bien",
    degraded: "Requiere atención",
    hermes: "Hermes",
    plugin: "Plugin de Helpovi",
    pluginOff: "Desactivado",
    pluginStopped:
      "Las funciones del espacio de trabajo no aparecen hasta que el plugin esté activado. En el chat, pídele a {{name}} que active el plugin helpovi en Hermes.",
    background: "Mensajería y rutinas",
    running: "En marcha",
    stopped: "Detenido",
    backgroundStopped:
      "Las rutinas y las apps de mensajería esperan hasta que vuelva a estar en marcha. Pídele a {{name}} en el chat que lo inicie.",
    storage: "Almacenamiento",
    storageOk: "En buen estado",
    storageDegraded: "Requiere atención",
    unknown: "Se desconoce",
    apps: "Apps de mensajería",
    appsCount: "{{connected}} de {{configured}} con conexión",
    memory: "Memoria RAM",
    disk: "Disco",
    free: "{{free}} libres de {{total}}",
    memoryElevated: "Queda poca memoria RAM. Los Bots pueden ir más lentos.",
    memoryCritical:
      "La memoria RAM está casi llena. Hermes puede detenerse hasta que se libere un poco.",
    diskElevated: "Queda poco espacio en el disco.",
    diskCritical:
      "El disco está casi lleno. Es posible que el trabajo nuevo no se guarde hasta que haya espacio.",
    data: "Dónde guarda Hermes los datos",
    dataLine:
      "Aquí guarda Hermes los chats, la memoria, las rutinas y el tablero de tareas de esta computadora.",
    update: "Actualizaciones de Hermes",
    checking: "Revisando…",
    upToDate: "Al día",
    updateAvailable: "Hay una versión más reciente de Hermes",
    behind_one: "{{count}} cambio de retraso",
    behind_many: "{{count}} de cambios de retraso",
    behind_other: "{{count}} cambios de retraso",
    updateUnknown: "Ahora no se puede saber si hay actualizaciones.",
  },
  workspaces: {
    title: "Otros espacios de trabajo en este servidor",
    refresh: "Recargar los espacios de trabajo",
    loadFailed: "No se pudo cargar la lista de espacios de trabajo. Recárgala.",
    empty: "Este es el único espacio de trabajo del servidor.",
    name: "Nombre del nuevo espacio de trabajo",
    hint: "Cada espacio de trabajo tiene sus propias cuentas, Bots y archivos.",
    invalid: "Escribe un nombre de 1 a 80 caracteres.",
    create: "Crear espacio de trabajo",
    making:
      "Puede tardar alrededor de un minuto y luego se abre solo. Si sales de esta página, la preparación continúa y puedes abrir el espacio de trabajo desde Ajustes.",
    steps: {
      hermes: "Su propio lugar en Hermes",
      plugin: "La conexión entre Hermes y Helpovi",
      start: "Su base de datos y el primer inicio",
    },
    createFailed:
      "No se pudo confirmar si se creó el espacio de trabajo. Revisa la lista antes de volver a intentarlo.",
    open: "Abrir",
    openNamed: "Abrir {{name}}",
    openFailed: "No se pudo abrir este espacio de trabajo. Inténtalo de nuevo.",
    unavailable: "No disponible. Recarga la lista para volver a revisarlo.",
  },
  machines: {
    title: "Computadoras con Hermes",
    primary: "Este servidor",
    unnamed: "Computadora {{id}}",
    add: "Vincular otra computadora",
    empty: "Aún no hay computadoras vinculadas.",
    refresh: "Recargar la lista de computadoras",
    loadFailed: "No se pudieron cargar las computadoras vinculadas a este espacio de trabajo.",
    state: {
      online: "En línea",
      pending: "Revisión pendiente",
      offline: "Sin conexión",
      paused: "En pausa",
      unpaired: "Falta vincularla",
    },
    pending:
      "El trabajo queda en espera hasta que Helpovi revise las reglas del espacio de trabajo, los presupuestos, los plugins y el acceso a los archivos.",
    paused: "Vuelve a conectar esta computadora para que acceda otra vez al espacio de trabajo.",
    unpaired: "Crea un código de vinculación nuevo para volver a conectar esta computadora.",
    address: "Dirección de la computadora",
    version: "Versión de Hermes",
    identity: "ID de la instalación de Hermes",
    seen: "Última conexión",
    never: "Nunca",
    capabilities: "Funciones que ofrece",
    pluginFailed: "No se pudo revisar el plugin de Helpovi.",
    noModules: "Sin módulos",
    roster: "Lista de Bots",
    busyInput: "Mensajes mientras trabaja un Bot",
    none: "Ninguna",
    name: "Nombre de la computadora",
    invalid:
      "Usa de 1 a 64 caracteres: letras, números, espacios, puntos, guiones, guiones bajos y paréntesis.",
    create: "Obtener código de vinculación",
    pairHelp:
      "Abre el instalador de la app complementaria de Helpovi en la otra computadora. Escribe la dirección HTTPS de tu espacio de trabajo y este código de un solo uso.",
    expires: "Este código vence a las {{time}} y desaparece al cerrar esta ventana.",
    expired: "El código venció. Cierra esta ventana y pide otro.",
    pairFailed:
      "No se pudo obtener el código. Revisa la lista de computadoras antes de volver a intentarlo.",
    rename: "Cambiar nombre",
    save: "Guardar nombre",
    test: "Probar la conexión",
    testing: "Probando la conexión…",
    testOk: "La computadora respondió.",
    testFailed:
      "No hubo respuesta. Revisa que la app complementaria esté en marcha e inténtalo de nuevo.",
    disconnect: "Pausar la conexión",
    reconnect: "Volver a conectar",
    rotate: "Cambiar la clave de vinculación",
    recoveryId: "ID de la computadora, para recuperarla desde una copia de seguridad",
    rotateWarning:
      "Al crear un código, la clave actual deja de funcionar en el acto. Habrá que volver a vincular esta computadora para que se conecte.",
    revoke: "Retirar el acceso",
    revokeWarning:
      "Esta computadora pierde para siempre el acceso a este espacio de trabajo. Esta acción no se puede deshacer. Los datos de la otra computadora se quedan ahí.",
    saving: "Guardando los cambios…",
    failed:
      "No se pudo confirmar el cambio. Recarga la lista de computadoras antes de volver a intentarlo.",
  },
  maintenanceRisk:
    "El mantenimiento también puede interrumpir el trabajo en: {{names}}. Vuelve a conectar las computadoras sin conexión y coordina la actualización o la reparación entre las que comparten Hermes.",
  unknownMachine: "computadora sin identificar",
  updates: {
    title: "Actualizaciones de Helpovi",
    notSetUp:
      "Esta versión no tiene configuradas las actualizaciones automáticas. No busca versiones nuevas por su cuenta.",
    neverChecked: "Aún no se han buscado actualizaciones",
    checked: "Al día. Última búsqueda: {{time}}.",
    checkedWaiting: "Última búsqueda: {{time}}",
    check: "Buscar ahora",
    checking: "Buscando…",
    checkFailed: "No se pudieron buscar actualizaciones. Inténtalo de nuevo.",
    loadFailed: "No se pudieron cargar las actualizaciones de Helpovi.",
    problem: {
      unreachable:
        "La última búsqueda no obtuvo respuesta. Helpovi volverá a intentarlo en una hora, más o menos.",
      refused:
        "La última búsqueda encontró algo que no lleva la firma de quienes hacen Helpovi. No se usó, y esta versión sigue en marcha.",
      tooNew:
        "Hay una versión nueva que esta no puede leer. Ejecuta helpovi update en el servidor o instala la app de escritorio más reciente.",
      older: "La última búsqueda encontró una versión anterior a otra ya vista. No se usó.",
    },
    quiet: {
      unreached:
        "Helpovi lleva dos semanas sin poder conectarse a su dirección de actualizaciones, así que podrían faltarle actualizaciones de seguridad. Revisa la conexión a internet del servidor.",
      old: "Helpovi lleva meses sin ver nada nuevo. Si sabes que hay una versión más reciente, quizá este servidor no logre encontrarla.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Actualización de seguridad urgente",
      security: "Actualización de seguridad",
      ordinary: "Nueva versión",
    },
    when: "Se instala sola cuando tus Bots terminen lo que están haciendo, a partir del {{from}} y a más tardar el {{latest}}.",
    whenQuiet:
      "Se instala sola cuando nadie esté usando Helpovi y tus Bots terminen lo que están haciendo, a partir del {{from}} y a más tardar el {{latest}}.",
    postponed: "Aplazada hasta el {{from}}. Después se instala sola, a más tardar el {{latest}}.",
    hold: {
      hermes:
        "Necesita Hermes {{hermes}} o una versión más reciente. Primero actualiza Hermes más abajo. Una actualización de Hermes no se puede deshacer, así que Helpovi no la hace por su cuenta.",
      shared:
        "Otro Helpovi de esta computadora usa el mismo Hermes, así que esta versión no se instala sola. Elige un buen momento e instálala aquí.",
      off: "La instalación automática está desactivada, así que esta versión espera a que la instales.",
      takenBack: "Alguien volvió a la versión anterior, así que esta no se instala sola.",
      failed:
        "No se pudo instalar tras varios intentos, así que Helpovi ya no lo intenta por su cuenta.",
    },
    way: {
      container:
        "Este Helpovi se ejecuta desde una imagen de Docker. Antes de actualizarlo, haz una copia de seguridad y descárgala o cópiala a almacenamiento S3. Después actualiza la imagen donde la tengas alojada.",
      noService:
        "Este servidor no tiene servicio en segundo plano, así que no puede reiniciarse solo. Para recibir versiones nuevas, ejecuta helpovi update en el servidor.",
      development: "Esta es una copia de desarrollo. Las versiones nuevas llegan con su código.",
      workspace:
        "El primer espacio de trabajo de este servidor se encarga de las actualizaciones de todos. Para verlas, abre sus ajustes.",
    },
    backUpFirst: "Ir a Copias de seguridad",
    notes: "Qué cambia",
    install: "Instalar ahora",
    postpone: "Aplazar un día",
    installHint:
      "Helpovi no estará disponible durante uno o dos minutos mientras se instala. Tus Bots siguen trabajando.",
    failedAction: "No se pudo hacer. La página ya muestra el estado actual.",
    running: {
      starting: "Instalando Helpovi {{version}}. Preparando todo…",
      downloading: "Instalando Helpovi {{version}}. Descargando…",
      checking: "Instalando Helpovi {{version}}. Verificando la descarga…",
      installing:
        "Instalando Helpovi {{version}}. Helpovi no estará disponible durante uno o dos minutos…",
    },
    lastDone: "Helpovi {{version}} se instaló el {{time}}.",
    lastFailed: "Helpovi {{version}} no se pudo instalar el {{time}}. {{why}}",
    why: {
      busy: "Había una copia de seguridad u otro cambio en curso. Helpovi volverá a intentarlo.",
      download: "La descarga no terminó.",
      refused: "La descarga no era la versión firmada, así que no se usó.",
      hermes: "Necesita una versión más reciente de Hermes.",
      update: "La versión anterior sigue en marcha.",
      interrupted: "La instalación se interrumpió y la versión anterior sigue en marcha.",
    },
    automatic: "Instalar automáticamente las actualizaciones",
    automaticHint:
      "Helpovi prepara las versiones nuevas en segundo plano y hace el cambio cuando nadie lo está usando. Recibes un mensaje antes y después de una actualización de seguridad.",
    automaticFailed: "No se pudo cambiar este ajuste. Inténtalo de nuevo.",
    tell: {
      willTitle: "Helpovi {{version}} corrige un problema de seguridad",
      willBody:
        "Se instala por su cuenta cuando tus Bots terminen lo que están haciendo, a partir del {{from}} y a más tardar el {{latest}}. Puedes aplazar la instalación en Ajustes > Servidor.\n\n{{notes}}",
      newTitle: "Ya salió Helpovi {{version}}",
      newBody: "Instala esta versión en Ajustes > Servidor cuando te venga bien.\n\n{{notes}}",
      needsTitle: "Helpovi {{version}} corrige un problema de seguridad y te necesita",
      needs: {
        hermes:
          "Necesita Hermes {{hermes}} o una versión más reciente. Una actualización de Hermes no se puede deshacer, así que primero actualiza Hermes en Ajustes > Servidor y luego instala Helpovi allí mismo.",
        shared:
          "Otro Helpovi de esta computadora usa el mismo Hermes, así que esta versión no se instala sola. Elige un buen momento e instálala en Ajustes > Servidor.",
        off: "La instalación automática está desactivada. Instala esta versión en Ajustes > Servidor.",
        container:
          "Este Helpovi se ejecuta desde una imagen de Docker. Primero haz una copia de seguridad en Ajustes > Copias de seguridad y descárgala. Después actualiza la imagen donde la tengas alojada.",
        noService: "Para instalar esta versión, ejecuta helpovi update en el servidor.",
      },
      doneTitle: "Helpovi {{version}} ya está instalado",
      doneBody: "Reemplazó la versión {{from}}. Todo vuelve a estar en marcha.",
      failedTitle: "No se pudo instalar Helpovi {{version}}",
      failedBody:
        "La versión {{from}} sigue en marcha y Helpovi no volverá a intentarlo por su cuenta. En Ajustes > Servidor puedes ver qué pasó.",
      failedAgain:
        "La versión {{from}} sigue en marcha. Helpovi volverá a intentarlo por su cuenta. En Ajustes > Servidor puedes ver qué pasó.",
      quietTitle: "A Helpovi podrían faltarle actualizaciones",
      quietBody:
        "Este servidor lleva mucho tiempo sin recibir un aviso de actualización reciente. En Ajustes > Servidor puedes ver por qué.",
    },
  },
  hermesCheck: {
    works: "Comprobado: un mensaje y una rutina funcionan",
    chats: "Comprobado: una rutina funciona, un mensaje no",
    routines: "Comprobado: un mensaje funciona, una rutina no",
    chatsAndRoutines: "Comprobado: un mensaje y una rutina no funcionan",
    waiting: "Pronto se probarán un mensaje y una rutina",
    running: "Probando un mensaje y una rutina…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}, comprobado: {{when}}",
    messageSaid: "Lo que respondió Hermes sobre el mensaje: {{reason}}",
    routineSaid: "Lo que respondió Hermes sobre la rutina: {{reason}}",
    next: "El trabajo que esto detiene queda en espera. En Para ti puedes volver a revisar.",
    cost: "Después de cada actualización de Hermes, tu Bot principal recibe un mensaje corto y ejecuta una rutina que no envía nada. Cada uno cuesta un turno pequeño.",
  },
  hermesUpdate: {
    start: "Actualizar",
    startUntested: "Actualizar de todos modos",
    untested: "Ya salió Hermes {{version}}, aún sin probar con este Helpovi",
    untestedAny: "Ya salió una versión nueva de Hermes, aún sin probar con este Helpovi",
    untestedHint:
      "La versión probada llegará con una actualización de Helpovi. Si actualizas Hermes ahora, algunas partes de Helpovi pueden dejar de funcionar, y Helpovi no puede volver a la versión anterior de Hermes.",
    ahead: "Hermes {{version}} es más reciente que las versiones probadas con este Helpovi",
    aheadFine:
      "Todo lo que Helpovi usa de Hermes sigue ahí. Si Hermes cambió su forma de comportarse, aquí no se vería.",
    aheadUnknown: "Helpovi no pudo revisar si sigue ahí todo lo que usa de Hermes.",
    aheadAffected:
      "Hasta que se actualice Helpovi, puede que no funcionen estas partes: {{parts}}. Hermes ya no ofrece algo que necesitan.",
    part: {
      connection: "la conexión con Hermes",
      plugin: "el plugin de Helpovi en Hermes",
      chat: "el chat",
      bots: "los Bots",
      groups: "los grupos",
      models: "los modelos y las cuentas",
      connections: "las conexiones",
      passwords: "las contraseñas y las claves",
      abilities: "las capacidades",
      tasks: "las tareas",
      routines: "las rutinas",
      memory: "la memoria",
      files: "los archivos",
      messaging: "las apps de mensajería",
      computer: "la computadora de los Bots",
      voice: "la voz",
      apps: "las apps",
      settings: "los ajustes del servidor",
    },
    starting: "Iniciando la actualización…",
    waiting: "Falta que terminen su trabajo: {{names}}. Hasta entonces, Hermes no cambia nada.",
    waitingAnyone:
      "Esperando a que termine el trabajo en curso. Hasta entonces, Hermes no cambia nada.",
    waitLeft_one:
      "Si el trabajo dura más de {{count}} minuto, la actualización se detiene sin cambiar nada.",
    waitLeft_many:
      "Si el trabajo dura más de {{count}} de minutos, la actualización se detiene sin cambiar nada.",
    waitLeft_other:
      "Si el trabajo dura más de {{count}} minutos, la actualización se detiene sin cambiar nada.",
    stopWork: "Detener su trabajo y actualizar ya",
    cancel: "Cancelar la actualización",
    cancelling: "Cancelando la actualización…",
    updating: "Actualizando Hermes…",
    fitting: "Hermes ya se actualizó. Helpovi se está preparando para usarlo…",
    steps: "Pasos de Hermes",
    passed: "Esa opción ya no está disponible.",
    restarting: "El nuevo Hermes ya está instalado. Helpovi se está reiniciando para usarlo…",
    restartingVersion:
      "Hermes {{version}} ya está instalado. Helpovi se está reiniciando para usarlo…",
    done: "El nuevo Hermes está listo y ya puedes volver a hablar con tus Bots.",
    doneVersion: "Hermes {{version}} está listo y ya puedes volver a hablar con tus Bots.",
    note: "Hermes te dejó algo pendiente:",
    notReached:
      "Hermes se actualizó, pero Helpovi aún no logra conectarse. Repara la conexión para recuperarla.",
    failed: "La actualización no terminó. Si un Bot no responde, repara la conexión.",
    refused: "Hermes no inició la actualización.",
    lost: "Helpovi le perdió la pista a la actualización. Vuelve a revisar en un momento y, si un Bot no responde, repara la conexión.",
    cancelled: "Actualización cancelada. No cambió nada.",
    notInstalled:
      "Este servidor no usa una instalación que Helpovi pueda actualizar, así que Hermes se actualiza donde se instaló.",
    elsewhere:
      "Este Hermes no se actualiza desde aquí, sino con lo que lo ejecuta, por ejemplo la imagen de su contenedor.",
    hermesSays: "Lo que dice Hermes",
  },
  whatsNew: {
    title: "Novedades",
    heading: "Lo nuevo en Helpovi {{version}}",
    intro: "Helpovi se actualizó. Esto es lo que trae.",
    row: "Novedades",
    rowHint: "Lo que trae esta versión de Helpovi",
    done: "Entendido",
    open: "Abrir",
    notes: {
      restingFaces: {
        title: "Menos trabajo para tu teléfono",
        body: "La cara de un Bot ahora descansa cuando no pasa nada, así que la app del teléfono trabaja menos con un chat abierto.",
      },
      appLockTime: {
        title: "Elige cuándo se bloquea la app del teléfono",
        body: "Con el bloqueo activado, mirar un momento otra app ya no te pide que confirmes quién eres. Tú eliges cuánto tiempo puedes estar fuera.",
      },
      accessAtHome: {
        title: "Cambiar el acceso remoto es más seguro",
        body: "Ahora solo cambia en la computadora donde funciona Helpovi, así nadie deja sin conexión su propio teléfono por error.",
      },
      quietUpdates: {
        title: "Las actualizaciones se instalan solas",
        body: "Ahora las versiones nuevas se instalan cuando nadie usa Helpovi y ningún Bot trabaja, sin que tengas que hacer nada. Un propietario puede desactivarlo.",
      },
      worksLocally: {
        title: "Sin interrupciones en la computadora de Helpovi",
        body: "Ahí, la app de escritorio ya no necesita la conexión externa. Al navegador se le ofrece abrir la misma página sin ella, con un solo clic.",
      },
      everyDevice: {
        title: "Las notificaciones llegan a todos tus dispositivos",
        body: "Tu teléfono, tus navegadores y la app de escritorio ahora reciben las mismas novedades a la vez, y si una notificación no se pudo entregar, se vuelve a intentar.",
      },
      findSettings: {
        title: "Encuentra cualquier ajuste",
        body: "Los ajustes están en tres grupos, y la búsqueda de arriba abre el que buscas, justo en su lugar.",
      },
      keptForms: {
        title: "Lo que empezaste a escribir se conserva",
        body: "Cierra a medias una tarea nueva, una rutina o un comentario y lo encontrarás al volver, mientras la app siga abierta.",
      },
      openSource: {
        title: "Helpovi es de código abierto",
        body: "Ahora su licencia es Apache 2.0: puedes usarlo, modificarlo y compartirlo, también en tu negocio.",
      },
      remoteBack: {
        title: "El acceso remoto vuelve solo",
        body: "Si se detiene la conexión que abre Helpovi desde otros lugares, se inicia de nuevo sola. La reparación también la recupera.",
      },
      assistantsDoAll: {
        title: "Tu propio asistente de IA puede hacer todo lo que tú puedes",
        body: "ChatGPT, Claude y los demás que conectes ahora saben cómo se trabaja aquí y pueden hacer lo mismo que tú, también con los archivos y los ajustes.",
      },
      loginsFile: {
        title: "Agrega muchos inicios de sesión a la vez",
        body: "Exporta tus contraseñas desde tu navegador y elige el archivo en la página Contraseñas de un Bot. Tú decides qué inicios de sesión recibe el Bot.",
      },
      fasterChat: {
        title: "Más rapidez en el chat",
        body: "Responde a la pregunta de un Bot con su número, recupera tus mensajes anteriores con la flecha arriba y escribe “detente” para terminar una respuesta.",
      },
      lastDay: {
        title: "Las rutinas pueden terminar solas",
        body: "Ponle un último día a una rutina y después dejará de ejecutarse.",
      },
      safeReturn: {
        title: "Las copias antiguas funcionan y volver atrás es más seguro",
        body: "Helpovi ahora restaura copias de seguridad hechas por una versión anterior, y al volver a la versión previa también puede recuperar tus datos guardados.",
      },
      updateReady: {
        title: "Las actualizaciones se preparan en segundo plano",
        body: "A partir de la próxima actualización, Helpovi descarga y revisa la nueva versión antes de que la instales, así esperas menos.",
      },
      ownModel: {
        title: "Tu Bot principal conserva su propio modelo",
        body: "Cuando eliges un modelo para tu Bot principal, se queda con ese, aunque cambies el predeterminado de los demás Bots.",
      },
      saferConnections: {
        title: "Se cerró una falla de seguridad",
        body: "Alguien en internet habría podido hacer que Helpovi dejara de funcionar. Esta versión cierra esa falla y no tienes que hacer nada.",
      },
      oneYes: {
        title: "Un solo sí para todo el trabajo",
        body: "Con acceso total para el espacio de trabajo, los Bots envían mensajes, cambian registros y compran dentro de tu límite sin volver a preguntar. Lo das una sola vez en Política operativa.",
      },
      findsAndSettles: {
        title: "Tu Bot principal se ocupa de lo que encuentra",
        body: "Con acceso total revisa tus cuentas conectadas tres veces al día, resuelve lo que hay que hacer y te lo cuenta en tu chat.",
      },
      untilDone: {
        title: "Los Bots siguen hasta terminar el trabajo",
        body: "En un trabajo de varios pasos, un Bot sigue por su cuenta hasta terminarlo todo. Ya no hace falta escribir “sigue”.",
      },
      wholeLists: {
        title: "Listas largas de una sola vez",
        body: "Un Bot puede responder, cambiar o escribir algo para cada fila de una lista larga, sin repetir ninguna.",
      },
      outsideAssistants: {
        title: "Usa Helpovi desde ChatGPT o Claude",
        body: "Conecta un asistente de IA que ya usas. Trabaja aquí con tus permisos y puedes desconectarlo cuando quieras.",
      },
      freshChat: {
        title: "Empieza un chat de cero",
        body: "Escribe /new para dejar atrás los mensajes anteriores. Aún puedes leerlos, y el Bot conserva su memoria, sus reglas y sus habilidades.",
      },
      workspaceComputers: {
        title: "Los Bots solo trabajan en las computadoras del espacio de trabajo",
        body: "Usan por completo las computadoras donde funciona Helpovi y nunca trabajan en tu teléfono o computadora. Tú los usas para escribir y ver los resultados.",
      },
      mainBotEquips: {
        title: "Tu Bot principal equipa a los demás Bots",
        body: "Les da las herramientas y los permisos que su trabajo necesita sin preguntarte, y después te avisa. Si quieres decidir tú, baja el nivel del Bot principal en su página.",
      },
      botPlugins: {
        title: "Encuentra plugins para tus Bots",
        body: "Explora herramientas nuevas en una sola página y dáselas a todos los Bots o solo a los que elijas.",
      },
      routineSkill: {
        title: "Las rutinas siguen pasos escritos",
        body: "Un Bot puede escribir cómo se hace y se revisa un trabajo repetido. Cada ejecución lo sigue y el resultado se revisa según eso.",
      },
      workAsApp: {
        title: "Una app para el trabajo que continúa",
        body: "Para pedidos, productos o clientes que sigue durante semanas, un Bot puede crear una app que guarda el historial. Al principio solo la ves tú.",
      },
      betterWay: {
        title: "Los Bots notan cuando dan vueltas",
        body: "En un trabajo largo, un Bot se detiene a preguntarse si hay una manera mejor.",
      },
      shorterRules: {
        title: "Las reglas se mantienen cortas",
        body: "Con la memoria activada, el Bot de memoria resume por la noche las reglas compartidas en menos palabras. El historial de cambios conserva cada texto anterior.",
      },
      newName: {
        title: "Novogent ahora es Helpovi",
        body: "Solo cambió el nombre. Tus Bots, chats, archivos y ajustes son los mismos. En el teléfono, instala la app de Helpovi e inicia sesión de nuevo.",
      },
      botsAfterRestart: {
        title: "Los Bots vuelven tras un reinicio",
        body: "Un reinicio o una actualización del sistema de la computadora podía dejar todos los Bots fuera de alcance. Ahora tus Bots siguen conectados.",
      },
      nextStep: {
        title: "Un objetivo atrasado recibe su siguiente paso",
        body: "El Bot que responde por el objetivo busca trabajo que lo haga avanzar, o te pregunta. Puedes encargarte de un objetivo cuando quieras.",
      },
      secondLook: {
        title: "El trabajo importante recibe una segunda revisión",
        body: "Otro Bot revisa las cifras sobre las que se actúa y el correo que sale de la empresa antes de dar la tarea por hecha. Puedes quitar la revisión de una tarea.",
      },
      leftToBot: {
        title: "Deja de responder la misma pregunta",
        body: "Después de cinco sí directos a un mismo tipo de pregunta, Para ti te ofrece dejarlo en manos del Bot durante 90 días.",
      },
      undoInChat: {
        title: "Deshaz un cambio de archivo en el chat",
        body: "Deshacer está ahora junto a la respuesta que cambió un archivo o una página.",
      },
      asksLess: {
        title: "Mira si los Bots te preguntan menos",
        body: "Semana a semana, mira cuántas preguntas hizo un Bot y cuánto de su trabajo se devolvió.",
      },
      phoneCatchesUp: {
        title: "La app del teléfono hace más",
        body: "Planifica tarjetas, inicia rutinas con eventos, administra personas, correo y memoria, y comenta archivos desde tu teléfono.",
      },
      ownersRead: {
        title: "Los propietarios pueden leer todos los chats",
        body: "Un propietario puede abrir lo que las personas escriben con los Bots y en grupos, y solo leerlo. Los miembros siguen viendo solo sus chats y los que se comparten con ellos.",
      },
      quietTopics: {
        title: "Los temas sin actividad se archivan solos",
        body: "Un tema en el que nadie ha escrito en 30 días pasa al archivo. Los fijados y los que tienen trabajo abierto se quedan. Escribe en uno archivado y vuelve.",
      },
      botMail: {
        title: "Reenvía correo a un Bot",
        body: "Un propietario conecta un buzón a un Bot en la página del Bot. Después reenvíale aquello en lo que deba trabajar. Confirma una vez las direcciones desde las que escribes.",
      },
      meetingNotes: {
        title: "Deja que un Bot tome notas en una llamada",
        body: "Envía un Bot a una llamada de Google Meet desde su página. Después lees el resumen y las decisiones y pones tareas en el tablero.",
      },
      fileVersions: {
        title: "Vuelve a un archivo anterior",
        body: "Cuando un Bot vuelve a entregar un archivo, las versiones anteriores se conservan. Abre el archivo para compararlas o restaurar una.",
      },
      mailStyle: {
        title: "Los Bots escriben correos como tú",
        body: "Elige correos que enviaste y tus Bots aprenden cómo saludas, respondes y te despides. Tú decides qué conservan.",
      },
      nameThings: {
        title: "Señala un tema, una tarea o un archivo con @",
        body: "Escribe @ en el chat de un Bot y elige a qué te refieres. El Bot lee exactamente eso.",
      },
      decideAlone: {
        title: "Elige hasta dónde deciden los Bots solos",
        body: "Elige Con guía, Estándar o Independiente para toda la empresa, un equipo o un Bot. Los mensajes a personas externas de un Bot con guía te esperan como borradores.",
      },
      sendsOutside: {
        title: "Los Bots ya envían a personas externas",
        body: "Cuando alguien de la empresa respalda el trabajo, el mensaje de un Bot sale y queda registrado en Decisiones. El trabajo que empezó un mensaje de fuera sigue esperando como borrador. Un propietario puede retener todos los mensajes en Política operativa.",
      },
      peopleRights: {
        title: "Da a cada persona justo lo que necesita",
        body: "Los propietarios llegan a todos los Bots. A un miembro se le puede permitir crear Bots, usar la carpeta de trabajo, fijar presupuestos o invitar personas, cada cosa por separado.",
      },
      freshData: {
        title: "Los datos antiguos ya no pasan desapercibidos",
        body: "Anota los datos de los que depende tu empresa, el Bot que los mantiene y cuánto pueden envejecer. Cuando envejecen demasiado, ese Bot recibe la tarea de actualizarlos.",
      },
      routineChecked: {
        title: "Un Bot puede revisar los resultados de una rutina",
        body: "Elige un Bot que lea cada resultado de una rutina y pida correcciones. Después de dos correcciones decide una persona. Una rutina que falla pasa al Bot de arriba.",
      },
      signInCode: {
        title: "Un código después de tu contraseña",
        body: "Agrega una app de autenticación en Inicio de sesión y seguridad. Así, al iniciar sesión con tu contraseña también se pide su código.",
      },
      ownLayout: {
        title: "Organiza el chat a tu manera",
        body: "Oculta las dos barras laterales, fija chats arriba de la lista y elige lo ancho de los mensajes. Tus otros dispositivos lo siguen.",
      },
      menuBarPanel: {
        title: "Tus Bots en la barra de menús del Mac",
        body: "El icono de la app de escritorio en la barra de menús abre un panel con tus espacios de trabajo, sus Bots y un chat rápido.",
      },
      makingBot: {
        title: "Mira cómo se prepara un Bot nuevo",
        body: "Mientras Hermes configura un Bot nuevo, su página muestra cada paso a medida que termina. Puedes salir: el Bot se crea igual.",
      },
      languageLook: {
        title: "Tu idioma y tu apariencia desde el principio",
        body: "Quien entra por primera vez empieza por elegir el idioma y la apariencia en su dispositivo. El idioma inicial es el del dispositivo o, si no está disponible, el inglés.",
      },
      securityUpdates: {
        title: "Las actualizaciones de seguridad se instalan solas",
        body: "Helpovi ahora instala por su cuenta sus actualizaciones de seguridad y le avisa al propietario. Donde no puede hacerlo, como en Docker, le muestra un aviso con lo que hay que hacer. El propietario puede desactivar esta opción en Ajustes > Servidor.",
      },
      botsCall: {
        title: "Los Bots pueden llamarte",
        body: "Un Bot puede llamarte en Helpovi cuando se lo pides o cuando hay algo importante. Tú eliges qué Bots pueden llamar y cuándo.",
      },
      setupInChat: {
        title: "Configura Helpovi hablando con un Bot",
        body: "El Bot principal guía al propietario por la configuración en el chat y, en cuanto recibe su visto bueno, hace casi todo por su cuenta.",
      },
      designedCards: {
        title: "Tarjetas más bonitas en las respuestas",
        body: "Lo que un Bot dibuja en una respuesta aparece ahora en una tarjeta con margen, con sus propias fuentes e iconos. Los Bots parten de quince diseños terminados y se enteran si un texto se lee mal o se sale de la tarjeta.",
      },
      cardsEverywhere: {
        title: "Tarjetas que no esperan nada de fuera",
        body: "Las tarjetas que dibuja un Bot ya no esperan fuentes ni estilos de otro sitio, y también se ven cuando abres Helpovi en una dirección sin https.",
      },
      repliesStay: {
        title: "Las respuestas se quedan en su sitio",
        body: "Una respuesta, o una página que abriste desde ella en pantalla completa, ya no se cierra ni desaparece un instante cuando el Bot empieza a responder otra vez justo después.",
      },
      onAMac: {
        title: "Probado en una Mac",
        body: "Helpovi ya se probó en una Mac con chip de Apple: la app de escritorio, el servidor en segundo plano, sus actualizaciones y Cloudflare Tunnel.",
      },
      pullToRefresh: {
        title: "Desliza para recargar en el teléfono",
        body: "En la app agregada a la pantalla de inicio del teléfono, desliza hacia abajo desde el principio de una página para recargarla con la versión más reciente.",
      },
      pagesAfterUpdate: {
        title: "Las páginas se abren tras una actualización",
        body: "Una página que quedó abierta desde antes de una actualización carga sola la versión nueva, en lugar de quedarse en un error.",
      },
      memoryCap: {
        title: "La memoria funciona con más modelos",
        body: "La memoria ahora le pide la respuesta a cada modelo como ese modelo la espera, así que modelos como DeepSeek pueden extraer lo que enseñan las conversaciones.",
      },
      notePlaces: {
        title: "Cada notificación te lleva al lugar correcto",
        body: "La respuesta de un Bot abre su chat justo en esa respuesta, también en la app agregada a la pantalla de inicio del teléfono, y una solicitud para tomar el control de una computadora abre esa solicitud.",
      },
      memoryFormat: {
        title: "La memoria aprende con más modelos",
        body: "Si un modelo de memoria no acepta el formato de respuesta que se le pide, ahora responde sin él, y la memoria conserva lo que enseñan las conversaciones.",
      },
      liveChat: {
        title: "Respuestas que puedes seguir",
        body: "Las respuestas aparecen a medida que el Bot las escribe, también en el teléfono. Los mensajes editados se ven al momento y el texto de los pasos de un Bot se puede copiar.",
      },
      pauseAll: {
        title: "Pausar todo",
        body: "Un solo interruptor frena a todos los Bots: las rutinas y los turnos nuevos esperan hasta que alguien los reanude, y el trabajo en curso termina.",
      },
      forYou: {
        title: "“Para ti”, en una lista",
        body: "Lo que te espera está en una sola lista, con lo más reciente primero. Cada cosa se abre al lado, se responde ahí mismo y se puede deshacer.",
      },
      views: {
        title: "Vistas para los datos de un Bot",
        body: "Los Bots pueden reutilizar una vista guardada para mostrar resultados en sus respuestas. Abre Vistas para ver o quitar las de tu espacio de trabajo.",
      },
      calls: {
        title: "Llamadas que te escuchan en vivo",
        body: "En una llamada, el Bot te escucha mientras hablas, responde en tu idioma y empieza a hablar mientras se termina de generar el audio.",
      },
      planBudget: {
        title: "Lo que queda de un plan",
        body: "Si un Bot trabaja con un plan, la página Presupuesto muestra cuánto queda de ese plan.",
      },
      restoreBackup: {
        title: "Restaura una copia desde la app",
        body: "El espacio de trabajo se restaura desde la página Copias de seguridad. Hazlo tú o pídeselo a un Bot.",
      },
      usageHistory: {
        title: "Historial de uso",
        body: "Lo que costaron los Bots y los tokens que usaron, por servicio, modelo y Bot, en 7, 30 o 90 días.",
      },
      pageLinks: {
        title: "Enlaces a la página correcta",
        body: "Cuando un Bot te manda a un ajuste, su enlace abre esa página en la app. Si el enlace va solo, aparece como tarjeta.",
      },
      reviews: {
        title: "Revisa una a una las opciones de un Bot",
        body: "Aprueba, cambia con una nota u omite cada opción que un Bot te pide revisar y envíalas todas juntas.",
      },
      tasksLine: {
        title: "Las tareas abiertas de un Bot, sobre su chat",
        body: "Una línea encima del campo de mensaje muestra lo que el Bot tiene por hacer, y desde ahí se abre cada tarea.",
      },
      learning: {
        title: "Elige cómo aprende un Bot",
        body: "En la página de memoria de un Bot, activa o desactiva que aprenda por su cuenta, o haz que te pregunte antes de guardar algo.",
      },
      filePanel: {
        title: "Los archivos se abren junto al chat",
        body: "Los archivos que entrega un Bot se abren en el panel lateral, así que los lees sin salir de la conversación.",
      },
    },
  },
  about: {
    title: "Acerca de",
    versionRow: "Versión",
    hermes: "Hermes",
    connection: "Conexión",
    connected: "Activa",
    notConnected: "Sin conexión",
    chats: "Dónde están tus chats",
    chatsLine: "En Hermes, en este servidor.",
    license: "Licencia",
    licenseLine:
      "Apache License 2.0. Helpovi es gratis y de código abierto, también para empresas.",
    diagnostics: "Descargar un archivo de diagnóstico",
    diagnosticsPreparing: "Preparando…",
    diagnosticsFooter:
      "Versiones y ajustes para soporte. De las claves solo se indica si están configuradas o no, y no incluye mensajes, memoria ni archivos. No se envía a ningún lugar.",
    diagnosticsFailed: "No se pudo preparar el archivo de diagnóstico. Inténtalo de nuevo.",
  },
};
