import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Accesso effettuato come {{name}}",
    workspaces: "I tuoi spazi di lavoro",
    remove: "Rimuovi da questo telefono",
    connected: "{{host}} è Novogent.",
    offline: "Nessuna risposta da {{host}}. Controlla la connessione, o se il server è acceso.",
    serverTooOld: {
      title: "Questo spazio di lavoro va aggiornato",
      body: "{{host}} usa un Novogent più vecchio di quello con cui funziona questa app. Il proprietario può aggiornarlo dal web, in Impostazioni > Server.",
    },
    appTooOld: {
      title: "Questa app va aggiornata",
      reopen: "{{host}} usa un Novogent più recente e ha l’aggiornamento. Chiudi l’app e riaprila.",
      install:
        "{{host}} usa un Novogent più recente di quello con cui funziona questa app. Installa l’app più recente e riaprila.",
    },
  },
  signIn: {
    title: "Accedi a {{host}}",
    waiting: "Accedi lì e approva questo codice. L’app accede da sola.",
    wrongPassword: "Email o password errate.",
    tooMany: "Troppi tentativi. Aspetta un minuto e riprova.",
    denied: "L’accesso è stato rifiutato nel browser.",
    expired: "Il codice è scaduto prima dell’approvazione. Riprova.",
    failed: "Accesso non riuscito. Controlla la connessione e riprova.",
  },
  pair: {
    scan: "Scansiona un codice",
    where:
      "Su un computer in cui hai l’accesso, apri Impostazioni > Accesso e sicurezza e mostra un codice.",
    body: "Continua solo se hai appena scansionato un codice dal tuo Novogent.",
    noCamera:
      "L’app non può usare la fotocamera. Consentila nelle impostazioni del telefono, oppure inserisci l’indirizzo.",
    unreachable:
      "Nessuna risposta da {{host}}. Controlla che il telefono sia online e possa raggiungerlo.",
    used: "Il codice è scaduto o già usato. Mostrane uno nuovo e scansionalo.",
    other:
      "Questo codice è per un altro account su {{host}}. Per cambiare account su questo telefono, prima esci lì.",
    failed: "Accesso non riuscito. Riprova.",
  },
  lock: {
    title: "Blocco app",
    body: "L’app chiede volto, impronta o codice quando ci torni, e il selettore delle app nasconde ciò che contiene.",
    bodyAndroid:
      "L’app chiede volto, impronta o blocco schermo quando ci torni. Il selettore delle app nasconde ciò che contiene, e gli screenshot dell’app sono disattivati.",
    noPasscode: "Imposta prima un blocco schermo nelle impostazioni del telefono.",
    locked: "Novogent è bloccato",
    unlock: "Sblocca",
    ask: "Sblocca Novogent",
  },
  files: {
    from: "Da dove?",
    library: "Foto e video",
    camera: "Scatta una foto",
    documents: "File",
    paste: "Incolla un’immagine",
    noPicture: "Negli appunti non c’è nessuna immagine.",
    noCamera: "L’app non può usare la fotocamera. Consentila nelle impostazioni del telefono.",
    notRead: "Impossibile leggere il file. Riprova.",
    sending: "{{percent}}%",
    share: "Salva o condividi",
    shareNamed: "Salva o condividi {{name}}",
    openElsewhere: "Apri in un’altra app",
    noApp: "Nessuna app di questo telefono apre {{name}}.",
    refused: "Non puoi aprire questo file.",
    options: "Filtra e ordina",
    seek: "Posizione in {{name}}",
    zoom: "Pizzica o tocca due volte per guardare più da vicino.",
  },
  push: {
    blocked:
      "Il telefono blocca le notifiche di Novogent. Consentile nelle impostazioni del telefono, poi attiva questa opzione.",
    noPush:
      "Il telefono non ha potuto registrarsi per le notifiche con Google Play. Riprova più tardi.",
    general: "Ci sono novità. Apri Novogent per vederle.",
    sending: "Invio della risposta",
    failed: "La tua risposta non è stata accettata. Apri Novogent per rispondere.",
    gone: "Ciò di cui parlava questa notifica non c’è più.",
    channel: {
      requests: "Richieste e decisioni",
      messages: "Messaggi",
      calls: "Chiamate perse",
      routines: "Routine",
      company: "Lavoro e budget",
    },
  },
  progress: {
    channel: "Bot al lavoro",
    stopping: "Arresto…",
    failed: "Impossibile fermare. Apri Novogent",
  },
  board: {
    choose: "Scegli",
  },
  chat: {
    select: "Seleziona testo",
    selectHint: "Tieni premuta una parola e trascina fino all’ultima che vuoi.",
    emojiHint: "Scrivi un’emoji dalla tastiera.",
  },
  groups: {
    link: {
      title: "Questo telefono non conosce quello spazio di lavoro",
      body: "Il link appartiene a {{host}}. Aggiungi quello spazio di lavoro e accedi, poi riapri il link.",
    },
  },
  cards: {
    frameAsks: "Lasciare continuare questa pagina?",
    frameOpens: "Aprire questo indirizzo?",
    frameSends: "Inviare questo al Bot?",
    frameYes: "Continua",
  },
  company: {
    moveUnder: "Sposta sotto un’altra persona",
    moved: "{{name}} ora fa capo a {{to}}.",
    movedToTop: "{{name}} ora non fa capo a nessuno.",
  },
  abilities: {
    toApp: "Ritorno all’app per completare l’accesso a {{service}}.",
    openApp: "Apri l’app",
    shareCode: "Salva o condividi il codice",
    codeName: "codice",
    shareFailed: "Impossibile condividere il codice. Riprova.",
  },
  settings: {
    textSize: "Segue la dimensione del testo nelle impostazioni del telefono.",
    otherPerson: "Lì ha effettuato l’accesso un’altra persona. Accedi tu.",
    passkeyInBrowser: "Apre questo spazio di lavoro nel browser del telefono.",
    pairAnother: "Accedi con un altro telefono senza scrivere indirizzo o password.",
    sendLink: "Invia il link",
    openPhoneSettings: "Apri le impostazioni del telefono",
    notifyAlways:
      "Novogent ti avvisa quando un Bot finisce, ha bisogno di te o ha novità da una routine, anche quando è chiuso.",
    notifyWhileOpen:
      "Novogent ti avvisa quando un Bot finisce, ha bisogno di te o ha novità da una routine, mentre l’app è aperta. Quando è chiusa, qui non arriva nulla.",
    notifyUnsupported:
      "Questo telefono non ha i servizi Google Play, che portano le notifiche, quindi qui non ne arrivano.",
    menuHint:
      "Sposta una pagina o un gruppo con il suo pulsante delle opzioni. Le pagine nascoste restano in Altro.",
    menuEmpty: "Ancora nessuna pagina. Spostane una qui con il suo pulsante delle opzioni.",
    menuAllShown: "Tutte le pagine sono nel menu.",
    moveTo: "Sposta in {{name}}",
    colour: {
      title: "Scegli un colore",
      use: "Usa questo colore",
      hue: "Tonalità",
      saturation: "Saturazione",
      brightness: "Luminosità",
    },
  },
  voice: {
    micDenied:
      "L’app non può usare il microfono. Consentilo nelle impostazioni del telefono. Puoi sempre scrivere.",
    paused: "Qualcos’altro sul telefono ha preso l’audio. La chiamata è in attesa.",
    resume: "Continua la chiamata",
    speed: "Velocità di riproduzione {{speed}}",
    tooLong: "La registrazione è troppo lunga per essere riprodotta qui. Aprila da File.",
    gestures:
      "Tocca per fare clic, tieni premuto per il clic destro e trascina per selezionare. Due dita scorrono e un pizzico ingrandisce.",
    whole: "Mostra tutto lo schermo",
  },
  apps: {
    saves: "Salvare questo file?",
    noMicrophone:
      "L’app non può usare il microfono. Consentilo nelle impostazioni del telefono e riprova.",
  },
  server: {
    workspaceThere:
      "Questo spazio di lavoro si apre solo sul computer del server. Per aprirlo qui, configura l’accesso remoto nelle sue impostazioni.",
    copyCode: "Copia il codice",
    codeCopied: "Copiato",
    sendThere: "Invia a un altro dispositivo",
    leavingPhone:
      "Questo telefono perderà lo spazio di lavoro all’indirizzo {{address}}. Poi aprilo qui all’indirizzo {{next}}.",
    leavingPhoneThere:
      "Questo telefono perderà lo spazio di lavoro. Poi si aprirà solo sul computer del server, su http://localhost:{{port}}.",
    elsewhere: "Novogent si sta spostando a un nuovo indirizzo. Aprilo lì tra poco.",
    onlyThere: "Novogent ora si apre solo sul computer del server. Usa questo indirizzo lì.",
    notThereYet:
      "Da questo telefono al nuovo indirizzo non risponde ancora nulla. Riprova tra poco.",
  },
  notFound: {
    title: "Questa pagina non esiste",
    home: "Vai all’inizio",
  },
};
