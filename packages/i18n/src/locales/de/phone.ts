import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Angemeldet als {{name}}",
    workspaces: "Deine Workspaces",
    remove: "Von diesem Handy entfernen",
    connected: "Unter {{host}} läuft Novogent.",
    offline: "{{host}} hat nicht geantwortet. Prüfe deine Verbindung oder ob der Server an ist.",
    serverTooOld: {
      title: "Dieser Workspace braucht ein Update",
      body: "Unter {{host}} läuft ein älteres Novogent, als diese App unterstützt. Ein Admin kann es im Web unter Einstellungen > Server aktualisieren.",
    },
    appTooOld: {
      title: "Diese App braucht ein Update",
      reopen:
        "Unter {{host}} läuft ein neueres Novogent mit dem Update. Schließe die App und öffne sie wieder.",
      install:
        "Unter {{host}} läuft ein neueres Novogent, als diese App unterstützt. Installiere die neueste App und öffne sie wieder.",
    },
  },
  signIn: {
    title: "Bei {{host}} anmelden",
    waiting: "Melde dich dort an und gib diesen Code frei. Die App meldet sich dann selbst an.",
    wrongPassword: "Die E-Mail-Adresse oder das Passwort ist falsch.",
    tooMany: "Zu viele Versuche. Warte eine Minute und versuch es noch einmal.",
    denied: "Die Anmeldung wurde im Browser abgelehnt.",
    expired: "Der Code ist abgelaufen, bevor er freigegeben wurde. Versuch es noch einmal.",
    failed: "Die Anmeldung hat nicht geklappt. Prüfe die Verbindung und versuch es noch einmal.",
  },
  pair: {
    scan: "Code scannen",
    where:
      "Öffne auf einem Computer, auf dem du angemeldet bist, Einstellungen > Anmeldung und Sicherheit und lass dir einen Code anzeigen.",
    body: "Mach nur weiter, wenn du gerade einen Code von deinem eigenen Novogent gescannt hast.",
    noCamera:
      "Die App darf die Kamera nicht nutzen. Erlaube das in den Einstellungen deines Handys oder gib die Adresse ein.",
    unreachable:
      "{{host}} hat nicht geantwortet. Prüfe, ob dein Handy online ist und den Server erreicht.",
    used: "Dieser Code ist abgelaufen oder wurde schon verwendet. Zeige einen neuen an und scanne ihn.",
    other:
      "Dieser Code ist für ein anderes Konto bei {{host}}. Um auf diesem Handy das Konto zu wechseln, melde dich dort zuerst ab.",
    failed: "Die Anmeldung hat nicht geklappt. Versuch es noch einmal.",
  },
  lock: {
    title: "App-Sperre",
    body: "Die App fragt nach deinem Gesicht, Fingerabdruck oder Code, wenn du zu ihr zurückkehrst, und der App-Umschalter verbirgt ihren Inhalt.",
    bodyAndroid:
      "Die App fragt nach deinem Gesicht, Fingerabdruck oder der Displaysperre, wenn du zu ihr zurückkehrst. Der App-Umschalter verbirgt ihren Inhalt, und Screenshots der App sind aus.",
    noPasscode: "Richte zuerst in den Einstellungen deines Handys eine Displaysperre ein.",
    locked: "Novogent ist gesperrt",
    unlock: "Entsperren",
    ask: "Novogent entsperren",
  },
  files: {
    from: "Woher?",
    library: "Fotos und Videos",
    camera: "Foto aufnehmen",
    documents: "Dateien",
    paste: "Bild einfügen",
    noPicture: "Kein Bild in der Zwischenablage.",
    noCamera:
      "Die App darf die Kamera nicht nutzen. Erlaube das in den Einstellungen deines Handys.",
    notRead: "Diese Datei konnte nicht gelesen werden. Versuch es noch einmal.",
    sending: "{{percent}} %",
    share: "Speichern oder teilen",
    shareNamed: "{{name}} speichern oder teilen",
    openElsewhere: "In anderer App öffnen",
    noApp: "Keine App auf diesem Handy öffnet {{name}}.",
    refused: "Du darfst diese Datei nicht öffnen.",
    options: "Filtern und sortieren",
    seek: "Stelle in {{name}}",
    zoom: "Zum Vergrößern mit zwei Fingern auseinanderziehen oder zweimal tippen.",
  },
  push: {
    blocked:
      "Dein Handy blockiert die Benachrichtigungen von Novogent. Erlaube sie in den Einstellungen deines Handys und schalte das dann ein.",
    noPush:
      "Dieses Handy konnte sich nicht für Benachrichtigungen über Google Play anmelden. Versuch es später noch einmal.",
    general: "Es gibt Neuigkeiten. Öffne Novogent, um sie zu sehen.",
    sending: "Deine Antwort wird gesendet",
    failed: "Deine Antwort wurde nicht angenommen. Öffne Novogent, um zu antworten.",
    gone: "Worum es in dieser Benachrichtigung ging, ist nicht mehr da.",
    channel: {
      requests: "Anfragen und Entscheidungen",
      messages: "Nachrichten",
      calls: "Verpasste Anrufe",
      routines: "Routinen",
      company: "Arbeit und Budget",
    },
  },
  progress: {
    channel: "Arbeitende Bots",
    stopping: "Wird angehalten",
    failed: "Anhalten ging nicht. Öffne Novogent",
  },
  board: {
    choose: "Wählen",
  },
  chat: {
    select: "Text markieren",
    selectHint: "Halte ein Wort gedrückt und ziehe bis zum letzten gewünschten.",
    emojiHint: "Tippe ein beliebiges Emoji über deine Tastatur ein.",
  },
  groups: {
    link: {
      title: "Dieses Handy kennt diesen Workspace nicht",
      body: "Der Link gehört zu {{host}}. Füge diesen Workspace hinzu, melde dich an und öffne den Link noch einmal.",
    },
  },
  cards: {
    frameAsks: "Darf diese Seite weitermachen?",
    frameOpens: "Diese Adresse öffnen?",
    frameSends: "Das an den Bot senden?",
    frameYes: "Weiter",
  },
  company: {
    moveUnder: "Unter eine andere Person verschieben",
    moved: "{{name}} berichtet jetzt an {{to}}.",
    movedToTop: "{{name}} berichtet jetzt an niemanden.",
  },
  abilities: {
    toApp: "Zurück zur App, um die Anmeldung bei {{service}} abzuschließen.",
    openApp: "App öffnen",
    shareCode: "Code speichern oder teilen",
    codeName: "Code",
    shareFailed: "Der Code konnte nicht geteilt werden. Versuch es noch einmal.",
  },
  settings: {
    textSize: "Folgt der Textgröße in den Einstellungen deines Handys.",
    otherPerson: "Dort hat sich eine andere Person angemeldet. Melde dich selbst an.",
    passkeyInBrowser: "Öffnet diesen Workspace im Browser deines Handys.",
    pairAnother: "Ein weiteres Handy anmelden, ohne Adresse oder Passwort zu tippen.",
    sendLink: "Link senden",
    openPhoneSettings: "Handy-Einstellungen öffnen",
    notifyAlways:
      "Novogent meldet dir, wenn ein Bot fertig ist, dich braucht oder etwas aus einer Routine zu berichten hat, auch wenn die App geschlossen ist.",
    notifyWhileOpen:
      "Novogent meldet dir, wenn ein Bot fertig ist, dich braucht oder etwas aus einer Routine zu berichten hat, solange die App offen ist. Ist sie geschlossen, kommt hier nichts an.",
    notifyUnsupported:
      "Dieses Handy hat keine Google-Play-Dienste, die Benachrichtigungen übermitteln, deshalb kommen hier keine an.",
    menuHint:
      "Verschiebe eine Seite oder Gruppe über ihre Optionsschaltfläche. Ausgeblendete Seiten bleiben unter „Mehr“.",
    menuEmpty: "Noch keine Seiten. Verschiebe eine über ihre Optionsschaltfläche hierher.",
    menuAllShown: "Alle Seiten sind im Menü.",
    moveTo: "Nach {{name}} verschieben",
    colour: {
      title: "Farbe wählen",
      use: "Diese Farbe nutzen",
      hue: "Farbton",
      saturation: "Sättigung",
      brightness: "Helligkeit",
    },
  },
  voice: {
    micDenied:
      "Die App darf das Mikrofon nicht nutzen. Erlaube das in den Einstellungen deines Handys. Tippen geht weiterhin.",
    paused: "Etwas anderes auf deinem Handy hat den Ton übernommen. Der Anruf ist angehalten.",
    resume: "Anruf fortsetzen",
    speed: "Wiedergabetempo {{speed}}",
    tooLong: "Diese Aufnahme ist zu lang, um sie hier abzuspielen. Öffne sie unter „Dateien“.",
    gestures:
      "Zum Klicken tippen, für Rechtsklick halten, zum Markieren ziehen. Zwei Finger scrollen, Auseinanderziehen vergrößert.",
    whole: "Ganzen Bildschirm zeigen",
  },
  apps: {
    saves: "Diese Datei speichern?",
    noMicrophone:
      "Die App darf das Mikrofon nicht nutzen. Erlaube das in den Einstellungen deines Handys und versuch es noch einmal.",
  },
  server: {
    workspaceThere:
      "Dieser Workspace öffnet sich nur auf dem Computer des Servers selbst. Richte dort in den Einstellungen den Fernzugriff ein, um ihn hier zu öffnen.",
    copyCode: "Code kopieren",
    codeCopied: "Kopiert",
    sendThere: "An ein anderes Gerät senden",
    leavingPhone:
      "Dieses Handy verliert den Workspace unter {{address}}. Öffne ihn hier danach unter {{next}}.",
    leavingPhoneThere:
      "Dieses Handy verliert den Workspace. Danach öffnet er sich nur auf dem Computer des Servers selbst, unter http://localhost:{{port}}.",
    elsewhere: "Novogent zieht auf eine neue Adresse um. Öffne es dort in einem Moment.",
    onlyThere:
      "Novogent öffnet sich jetzt nur noch auf dem Computer des Servers selbst. Nutze dort diese Adresse.",
    notThereYet:
      "Unter der neuen Adresse antwortet von diesem Handy aus noch nichts. Versuch es gleich noch einmal.",
  },
  notFound: {
    title: "Diese Seite gibt es nicht",
    home: "Zum Start",
  },
};
