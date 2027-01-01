import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "Einstellungen",
  loadError:
    "Der Server ist gerade nicht erreichbar. Prüfe, ob er läuft, und versuch es noch einmal.",
  hermesOffline:
    "Hermes ist gerade nicht erreichbar. Prüfe, ob Hermes läuft, und versuch es noch einmal.",
  repair: {
    intro:
      "Die Reparatur sucht Hermes neu, aktualisiert den Gateway-Dienst und prüft die Verbindung. Die Daten deines Workspace bleiben, wie sie sind.",
    start: "Verbindung reparieren",
    running: "Wird repariert…",
    reason: "Meldung von Hermes",
    done: "Repariert. Helpovi erreicht Hermes wieder.",
    restarting: "Repariert. Helpovi startet dafür neu…",
    notDone:
      "Helpovi erreicht Hermes immer noch nicht. Den Grund nennen die letzten Schritte oben.",
    failed: "Die Reparatur wurde vorzeitig abgebrochen. Versuch es noch einmal.",
    notInstalled: "Dieser Server wurde nicht so installiert, dass Helpovi ihn reparieren kann.",
  },
  readOnly: "Nur ein Admin kann das ändern.",
  mainBot: {
    fallback: "Dein Haupt-Bot",
  },
  sections: {
    label: "Bereiche der Einstellungen",
    setup: "Einrichtung",
    account: "Konto",
    company: "Workspace",
    models: "Modelle",
    notifications: "Benachrichtigungen",
    security: "Sicherheit",
    assistants: "KI-Assistenten",
    remoteAccess: "Fernzugriff",
    backups: "Backups",
    memory: "Gedächtnis",
    server: "Server",
    changes: "Änderungsverlauf",
    deleted: "Gelöschtes",
    about: "Info",
  },
  groups: {
    you: "Du",
    workspace: "Workspace und Bots",
    server: "Server und Zugriff",
  },
  search: {
    label: "Einstellungen suchen",
    results: "Gefundene Einstellungen",
    found_one: "{{count}} Einstellung gefunden",
    found_other: "{{count}} Einstellungen gefunden",
    none: "Keine passende Einstellung gefunden. Versuch es mit einem anderen Wort.",
    everywhere: "In ganz Helpovi suchen",
  },
  frame: {
    person: "{{name}}, {{title}}",
    line: "{{company}} · {{person}}",
  },
  index: {
    titleEmail: "{{title}} · {{email}}",
    services_one: "{{count}} Dienst",
    services_other: "{{count}} Dienste",
    quiet: "Ruhezeit {{start}}–{{end}}",
    devices_one: "{{count}} Gerät",
    devices_other: "{{count}} Geräte",
    version: "Version {{version}}",
    serverHealthy: "Läuft gut",
    serverDegraded: "Prüfen nötig",
    serverUnreachable: "Hermes nicht erreichbar",
  },
  account: {
    title: "Konto",
    intro: "Alle in diesem Workspace sehen deinen Namen und dein Profilbild.",
  },
  company: {
    title: "Workspace",
    intro: "Alle in diesem Workspace sehen denselben Namen, dieselbe Farbe und dasselbe Logo.",
    name: "Name",
    nameHint: "Steht neben dem Icon des Workspace, in Menüs und auf der Seite „Workspace“.",
    nameFailed: "Der Name wurde nicht gespeichert. Versuch es noch einmal.",
    saveName: "Namen speichern",
    timeZone: "Zeitzone",
    timeZoneNote:
      "Neue Routinen und die Wochenberichte richten sich nach dieser Uhr. Vorhandene Routinen behalten ihre.",
    timeZoneFailed: "Die Zeitzone wurde nicht gespeichert. Versuch es noch einmal.",
    contents: "In diesem Workspace",
    teams: "Teams",
    budget: "Budget",
    monthlyLimit: "Monatslimit",
    noLimit: "Keins",
    spent: "Diesen Monat ausgegeben",
    spentShare: "{{spent}} · {{share}} %",
  },
  rows: {
    models: "Modelle",
    modelsNone: "Noch keine",
    bots: "Bots",
    people: "Personen",
    transfer: "Umziehen und übergeben",
    backupsOn: "An",
    backupsOff: "Aus",
  },
  chat: {
    title: "Chat",
    steps: "Schritte anzeigen, während ein Bot arbeitet",
    stepsNote: "Ausgeschaltet siehst du nur den letzten Schritt. Tippe darauf, um alle zu sehen.",
    lookout: "Randnotizen, während ein Bot arbeitet",
    lookoutNote:
      "Hat ein Bot länger für dich gearbeitet, wird der Chat kurz durchgesehen. Gibt es etwas, das du nicht verpassen solltest, bekommst du einen Hinweis. Das läuft auf dem Modell des Bots.",
    suggest: "Nächste Nachricht vorschlagen",
    suggestNote:
      "Nach einer Antwort zeigt das leere Eingabefeld, was du als Nächstes fragen könntest. Gesendet wird erst, wenn du sie sendest. Jeder Vorschlag ist eine weitere kurze Anfrage an das Modell des Bots und kostet ein wenig.",
  },
  appearance: {
    title: "Darstellung",
    theme: "Design",
    system: "System",
    light: "Hell",
    dark: "Dunkel",
    sample: "A",
    textSize: "Textgröße",
    small: "Kleiner Text",
    default: "Standardgröße",
    large: "Großer Text",
    larger: "Größerer Text",
    largest: "Größter Text",
    note: "Wird mit deinem Konto gespeichert und gilt auf jedem Gerät, auf dem du dich anmeldest.",
    columnsNote: "Nur die Seite bleibt auf dem Bildschirm. Hol die Leisten mit {{keys}} zurück",
    companyColour: "Farbe des Workspace",
    companyColourNote:
      "Das Icon oben im Menü hat für alle diese Farbe. Wähle eine, an der du deine Workspaces leicht unterscheidest.",
    companyColourFailed: "Die Farbe wurde nicht geändert. Versuch es noch einmal.",
    companyLogo: "Logo des Workspace",
    companyLogoNote:
      "Alle sehen dieses Logo links auf breiten Bildschirmen, im Browser-Tab und in der Workspace-Liste der Desktop-App.",
    companyLogoFailed: "Das Logo wurde nicht geändert. Versuch es noch einmal.",
  },
  picture: {
    choose: "Bild auswählen",
    change: "Ändern",
    remove: "Entfernen",
    unreadable:
      "Helpovi kann diese Datei nicht als Bild lesen. Wähle ein PNG, JPEG, WebP oder SVG.",
  },
  profile: {
    title: "Profil",
    picture: "Dein Profilbild",
    pictureNote: "Alle in diesem Workspace sehen es neben deinem Namen.",
    pictureFailed: "Das Profilbild wurde nicht geändert. Versuch es noch einmal.",
    name: "Name",
    nameHint: "So sehen dich andere in diesem Workspace.",
    nameEmpty: "Gib einen Namen ein.",
    nameFailed: "Der Name wurde nicht geändert. Versuch es noch einmal.",
    save: "Speichern",
    email: "E-Mail",
  },
  language: {
    title: "Sprache",
    beta: "{{name}} (Beta)",
  },
  timeZone: {
    title: "Zeitzone",
    note: "In dieser Zeitzone siehst du Uhrzeiten und gibst sie ein.",
    device: "Automatisch ({{zone}})",
    server: "Uhr des Servers",
    company: "Uhr des Workspace",
  },
  signOut: "Abmelden",
  signingOut: "Wird abgemeldet…",
  signOutFailed:
    "Das Abmelden hat nicht geklappt. Prüfe deine Verbindung und versuch es noch einmal.",
  backups: {
    title: "Backups",
    intro:
      "Helpovi sichert nach deinem Zeitplan die Daten und Konten, den Arbeitsordner und das Gedächtnis des Workspace. Dazu kommen die Bots, Unterhaltungen und Routinen auf jedem verbundenen Computer.",
    unavailable:
      "Dieser Server läuft ohne Installationsordner und erstellt deshalb keine Backups. Stopp Helpovi und kopiere den Datenordner selbst.",
    unavailableRestore:
      "Um zu einem früheren Stand zurückzukehren, stopp Helpovi, setze den Datenordner aus deiner eigenen Kopie zurück und starte es wieder.",
    off: {
      title: "Workspace nach Zeitplan sichern",
      body: "Jedes Backup wird mit einem Wiederherstellungsschlüssel verschlüsselt, den nur du hast. Ohne ihn kann niemand ein Backup öffnen, auch Helpovi nicht.",
      start: "Backups einschalten",
      bodyKept:
        "Backups laufen mit dem Wiederherstellungsschlüssel weiter, den du früher gespeichert hast. Hast du ihn nicht mehr, erstelle einen neuen.",
      resume: "Mit gespeichertem Schlüssel einschalten",
    },
    key: {
      title: "Dein Wiederherstellungsschlüssel",
      body: "Bewahre ihn in einem Passwortmanager auf oder druck ihn aus und leg ihn an einen sicheren Ort. Er öffnet alle Backups, die ab jetzt entstehen. Helpovi speichert ihn nicht und kann ihn nicht noch einmal anzeigen.",
      replacing:
        "Ältere Backups lassen sich weiterhin nur mit dem alten Schlüssel öffnen. Heb ihn auf, bis es sie nicht mehr gibt.",
      copy: "Kopieren",
      copied: "Kopiert",
      save: "Als Datei speichern",
      fileName: "helpovi-wiederherstellungsschluessel.txt",
      fileText:
        "# Helpovi-Wiederherstellungsschlüssel\n# Er öffnet die Backups, die mit ihm erstellt wurden: helpovi restore --key-file <diese Datei> oder age -d -i <diese Datei>.\n{{key}}\n",
      saved: "Ich habe den Schlüssel gespeichert",
      turnOn: "Backups einschalten",
      useNew: "Neuen Schlüssel verwenden",
      cancel: "Abbrechen",
      failed: "Der Schlüssel konnte nicht erstellt werden. Versuch es noch einmal.",
      gone: "Nach diesem Schlüssel wurde ein weiterer erstellt, deshalb verwenden die Backups diesen nicht. Erstelle einen neuen Schlüssel und speichere ihn.",
    },
    status: {
      title: "Status",
      last: "Letztes Backup",
      never: "Noch keins",
      next: "Nächstes Backup",
      soon: "In wenigen Minuten",
      running: "Wird gesichert",
      now: "Jetzt sichern",
      failed: "Das letzte Backup ist fehlgeschlagen",
    },
    steps: {
      hermes: "Bots werden gesichert",
      database: "Daten von Helpovi werden gesichert",
      memory: "Gedächtnis wird gesichert",
      archive: "Backup wird verschlüsselt",
      folder: "Wird in den Ordner kopiert",
      s3: "Wird in den S3-Speicher hochgeladen",
    },
    problems: {
      off: "Für Backups fehlt noch der Wiederherstellungsschlüssel.",
      notInstalled: "Dieser Server erstellt keine Backups.",
      busy: "Gerade läuft schon ein Backup oder eine Wiederherstellung. Versuch es danach noch einmal.",
      changed:
        "Während des Backups haben Bots gearbeitet, deshalb wurde keines behalten. Versuch es noch einmal, wenn sie fertig sind.",
      hermes:
        "Hermes konnte sich nicht sichern. Prüfe, ob Hermes läuft, und versuch es noch einmal.",
      database: "Die Daten von Helpovi konnten nicht gelesen werden.",
      archive:
        "Das Backup konnte nicht geschrieben werden. Prüfe den freien Speicherplatz auf dem Server.",
    },
    missingMachines:
      "Im letzten Backup fehlen Daten von mindestens einem gekoppelten Computer. Verbinde ihn wieder und erstelle ein neues Backup, bevor du den Workspace wiederherstellst.",
    missingMemory:
      "Die Datenbank des Gedächtnisses fehlt im letzten Backup, weil der Dienst dafür nicht lief. Mehr dazu unter Einstellungen > Gedächtnis.",
    missingHermesFiles:
      "Hermes hat im letzten Backup ein paar Dateien ausgelassen. Alles andere ist enthalten.",
    missingMemoryElsewhere:
      "Das Gedächtnis läuft als eigener Dienst, den Helpovi von hier nicht sichern kann, deshalb ist seine Datenbank nicht im Backup. Sichere sie dort, wo er läuft. Eine Wiederherstellung lässt sie unverändert.",
    sameVolume:
      "Helpovi läuft in einem Container, und diese Backups liegen im selben Volume wie der Workspace. Geht das Volume verloren, sind auch sie weg. Richte unten „Auf S3-Speicher kopieren“ ein oder lade ein Backup herunter und bewahre es anderswo auf.",
    leftOut: {
      title: "Nicht im Backup",
      signIns:
        "Die Seiten, bei denen Bots im Browser angemeldet sind. Melde sie nach einer Wiederherstellung neu an.",
      downloads:
        "Was die Tools der Bots erneut herunterladen können, etwa lokale Modelle, Programme und Caches. Die erste Nutzung nach einer Wiederherstellung dauert länger.",
      memory: "Die Datenbank eines Gedächtnisdienstes, den Helpovi nicht selbst betreibt.",
    },
    folderFailed: "Das letzte Backup konnte nicht in den Ordner kopiert werden.",
    s3Failed: "Das letzte Backup konnte nicht in den S3-Speicher hochgeladen werden.",
    kept: {
      title: "Auf dem Server",
      footer_one: "Auf dem Server in {{location}}. An jedem Ort bleibt nur das neueste erhalten.",
      footer_other:
        "Auf dem Server in {{location}}. An jedem Ort bleiben die neuesten {{count}} erhalten.",
      incomplete: "Unvollständiges Backup",
      memory: "mit Gedächtnis",
      beforeRestore: "vor einer Wiederherstellung erstellt",
      download: "Backup herunterladen: {{date}}",
      none: "Das erste Backup erscheint hier, sobald es fertig ist.",
    },
    schedule: {
      title: "Zeitplan",
      shortcuts: "Schnellauswahl",
      nightly: "Jede Nacht um 04:00 Uhr",
      sixHours: "Alle 6 Stunden",
      hourly: "Jede Stunde",
      weekly: "Sonntags um 04:00 Uhr",
      custom: "Eigener Zeitplan",
      clock: "Nach der Uhr des Servers ({{zone}}).",
      label: "Cron-Ausdruck",
      hint: "Minute, Stunde, Tag des Monats, Monat und Wochentag, nach der Uhr des Servers ({{zone}}).",
      next: "Als Nächstes: {{runs}}.",
      invalid:
        "Dieser Zeitplan funktioniert nicht. Gib fünf Felder ein, z. B. 0 4 * * * für jede Nacht um 04:00 Uhr.",
      save: "Speichern",
      footer:
        "Verpasst der Server ein Backup, weil er aus ist, holt er es nach, sobald er wieder läuft. Mit „Jetzt sichern“ erstellst du jederzeit eins.",
    },
    keep: {
      title: "Aufbewahrung",
      label: "Backups pro Ort",
      roomLabel: "Maximaler Platz pro Ort (GB)",
      roomHint:
        "Ohne Angabe gibt es kein Limit. Die ältesten werden zuerst gelöscht, und das neueste bleibt, auch wenn es größer ist.",
      roomInvalid: "Gib eine ganze Zahl in GB ein oder lass das Feld leer.",
      hint: "Kommt ein neues dazu, wird das älteste gelöscht.",
      invalid: "Gib eine ganze Zahl von 1 bis {{max}} ein.",
      save: "Speichern",
    },
    folder: {
      title: "In einen Ordner kopieren",
      footer:
        "Ein Ordner auf dem Computer des Servers, etwa auf einer zweiten Festplatte oder im Ordner einer Sync-App. Jedes Backup wird auch dorthin kopiert.",
      label: "Ordner",
      hint: "Der vollständige Pfad eines vorhandenen Ordners, z. B. /mnt/backup/helpovi",
      none: "Keiner",
      save: "Speichern",
      remove: "Nicht mehr kopieren",
      unwritable:
        "Helpovi kann nicht in diesen Ordner schreiben. Prüfe, ob es ihn gibt und ob der Server dort schreiben darf.",
    },
    s3: {
      title: "In S3-Speicher kopieren",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2 oder ein anderer Speicher mit S3-API. Jedes Backup wird verschlüsselt auch dorthin hochgeladen.",
      endpoint: "Endpunkt",
      endpointHint:
        "Z. B. https://<account>.r2.cloudflarestorage.com oder https://s3.eu-central-1.amazonaws.com",
      region: "Region",
      regionHint: "auto für Cloudflare R2",
      bucket: "Bucket",
      prefix: "Ordner im Bucket",
      prefixHint: "Optional, mit / am Ende, z. B. helpovi/",
      accessKeyId: "Access Key ID",
      secretAccessKey: "Secret Access Key",
      secretKept: "Leer lassen, um den gespeicherten zu behalten",
      save: "Prüfen und speichern",
      remove: "Nicht mehr hochladen",
      refused:
        "Der Speicher hat die Schlüssel abgelehnt ({{code}}). Prüfe den Bucket und die Berechtigungen des Schlüssels.",
      unreachable: "Der Speicher ist nicht erreichbar. Prüfe den Endpunkt.",
      needsSecret: "Gib den Secret Access Key ein.",
    },
    recovery: {
      title: "Wiederherstellungsschlüssel",
      newKey: "Neuen Schlüssel erstellen",
      newKeyHint: "Falls jemand anderes den alten gesehen haben könnte",
    },
    turnOff: "Backups ausschalten",
    turnedOff: "Backups sind aus",
    undo: "Rückgängig",
    saved: "Backup-Einstellungen gespeichert",
    row: {
      failed: "Letztes Backup fehlgeschlagen",
      copyFailed: "Letzte Kopie fehlgeschlagen",
    },
    tell: {
      title: "Backups funktionieren nicht",
      copyTitle: "Backups werden nicht kopiert",
      body: "{{why}} Helpovi versucht es zum nächsten geplanten Zeitpunkt noch einmal. Was fehlt, steht unter [Einstellungen > Backups](/settings/backups).",
    },
    restore: {
      title: "Wiederherstellung",
      footer:
        "Helpovi sichert zuerst diesen Server, damit du die Wiederherstellung rückgängig machen kannst. Sie ersetzt die Daten des Workspace und meldet alle ab. Wurde jemandem nach dem Backup ein Bot entzogen, bleibt es dabei. Auf einem neuen Computer behalten zunächst nur Admins ihre Bots. Mit „Rückgängig“ unter „Letzte Änderungen am Organigramm“ im Organigramm bekommen alle ihre Bots auf einmal zurück.",
      pairing:
        "Öffne auf jedem gekoppelten Computer die Helpovi-Desktop-App. Verwende das Archiv dieses Computers aus dem wiederhergestellten Backup und einen neuen Kopplungscode aus dem Workspace.",
      start: "Backup wiederherstellen",
      startHint: "Vom Server, aus dem Ordner, dem S3-Speicher oder einer Datei auf diesem Gerät",
      container:
        "Helpovi läuft hier in einem Container. Eine Wiederherstellung stoppt den Container und setzt das Backup ein, wenn er wieder startet. Docker und Coolify starten ihn von selbst, außer die Neustartregel ist aus. Dann starte ihn selbst.",
      noService: {
        title: "Dieser Server kann sich nicht selbst neu starten",
        body: "Helpovi stoppt, um ein Backup einzuspielen, und hier gibt es keinen Dienst, der es wieder startet. Führe auf dem Computer des Servers helpovi restore mit der Backup-Datei aus.",
      },
      last: "Letzte Wiederherstellung",
      stages: {
        fetching: "Backup wird aus dem S3-Speicher heruntergeladen",
        opening: "Backup wird geöffnet",
        undoPoint: "Der jetzige Stand wird gesichert, damit du zurückkannst",
        stopping: "Helpovi und die Bots werden gestoppt",
        hermes: "Bots werden wiederhergestellt",
        database: "Daten von Helpovi werden wiederhergestellt",
        workspace: "Arbeitsordner wird wiederhergestellt",
        memory: "Gedächtnis wird wiederhergestellt",
        starting: "Helpovi wird wieder gestartet",
      },
      restarting:
        "Helpovi ist gestoppt, während das Backup eingespielt wird. Danach geht es auf dieser Seite von selbst weiter.",
      done: "Dieser Server wurde aus einem Backup wiederhergestellt. Stand: {{date}}.",
      undo: "Um das rückgängig zu machen, stell das unmittelbar davor erstellte Backup ({{backup}}) mit demselben Wiederherstellungsschlüssel wieder her.",
      changedUndo:
        "Ein Teil des Backups ist schon eingespielt. Um zurückzukehren, stell das unmittelbar davor erstellte Backup ({{backup}}) mit demselben Wiederherstellungsschlüssel wieder her.",
      hermesNote: "Hermes hat einige Dateien ausgelassen.",
      hermesSays: "Meldung von Hermes",
      workspaceAside: "Der bisherige Arbeitsordner liegt jetzt auf dem Server unter {{folder}}.",
      memoryFailed:
        "Das Gedächtnis konnte nicht wiederhergestellt werden. Was fehlt, steht unter Einstellungen > Gedächtnis.",
      signIn:
        "Helpovi ist mit den Konten aus dem Backup zurück. Melde dich mit den Zugangsdaten von damals an, um zu sehen, wie die Wiederherstellung ausgegangen ist.",
      signInAction: "Anmelden",
      notBack:
        "Helpovi ist noch nicht zurück. Lade diese Seite in ein paar Minuten neu. Tut sich nichts, starte Helpovi oder den Container, in dem es läuft, auf dem Computer des Servers.",
      problems: {
        notInstalled:
          "Auf diesem Server gibt es keine Installation, die sich wiederherstellen lässt.",
        noService:
          "Nach einer Wiederherstellung startet kein Dienst diesen Server neu. Führe helpovi restore auf dem Computer des Servers aus.",
        busy: "Gerade läuft ein Backup oder eine andere Wiederherstellung. Versuch es danach noch einmal.",
        updating:
          "Hermes wird gerade aktualisiert. Starte die Wiederherstellung, wenn das Update fertig ist.",
        noFile: "Das Backup liegt nicht mehr dort, wo es war. Wähle es noch einmal aus.",
        fetch:
          "Das Backup konnte nicht aus dem S3-Speicher heruntergeladen werden. Prüfe „In S3-Speicher kopieren“ und versuch es noch einmal.",
        wrongKey: "Dieser Wiederherstellungsschlüssel öffnet das Backup nicht.",
        notABackup:
          "Helpovi konnte dieses Backup nicht überprüfen. Wähle ein anderes vollständiges Backup.",
        otherVersion:
          "Eine neuere Version von Helpovi oder Hermes hat dieses Backup erstellt, deshalb wurde nichts geändert. Aktualisiere zuerst Helpovi hier und stelle das Backup dann wieder her.",
        otherAccess:
          "Die Konten oder Erlaubnisse hier haben sich seit diesem Backup geändert, oder es stammt aus einem anderen Workspace, deshalb wurde nichts geändert. Stelle es in ein neues, leeres Helpovi wieder her, bevor dort jemand ein Konto erstellt.",
        undoPoint:
          "Der jetzige Stand konnte nicht gesichert werden. Deshalb wurde nichts wiederhergestellt.",
        hermesRefused:
          "Hermes hat das Backup abgelehnt und nichts wiederhergestellt. Dieses Helpovi ist unverändert.",
        failed: "Die Wiederherstellung wurde vorzeitig abgebrochen.",
        lost: "Die Wiederherstellung endete, ohne ein Ergebnis zu melden.",
      },
      sheet: {
        title: "Backup wiederherstellen",
        description: "Das Backup, das du auswählst, ersetzt die Workspace-Daten auf diesem Server.",
        backup: "Backup",
        choose: "Backup auswählen",
        loadFailed: "Die Backups können gerade nicht aufgelistet werden.",
        none: "Hier gibt es noch kein Backup. Lade eins von diesem Gerät hoch.",
        incomplete:
          "Um den Workspace wiederherzustellen, brauchst du ein vollständiges Backup. Wähle ein anderes oder lade eine Datei hoch.",
        unverified: "Nicht überprüft",
        checkOnOpen:
          "Diese Datei wurde noch nicht überprüft. Helpovi prüft sie mit deinem Wiederherstellungsschlüssel, bevor Daten ersetzt werden.",
        places: {
          here: "Auf dem Server",
          folder: "Im Ordner",
          s3: "Im S3-Speicher",
        },
        unread: {
          folder:
            "Der Ordner für die Backups konnte nicht gelesen werden. Die Backups darin fehlen deshalb in der Liste.",
          s3: "Der S3-Speicher war nicht erreichbar. Die Backups darin fehlen deshalb in der Liste.",
        },
        upload: "Backup-Datei hochladen",
        uploading: "{{name}} wird hochgeladen: {{percent}}",
        uploaded: "Von diesem Gerät: {{name}}",
        uploadFailed: "Das Hochladen wurde abgebrochen. Versuch es noch einmal.",
        uploadNoRoom:
          "Auf dem Server ist nicht genug Platz für dieses Backup. Gib Speicherplatz frei und versuch es noch einmal.",
        cancelUpload: "Hochladen abbrechen",
        key: "Wiederherstellungsschlüssel",
        keyHint:
          "Der Schlüssel, den du beim Einschalten der Backups gespeichert hast. Er beginnt mit AGE-SECRET-KEY-PQ-1.",
        warning:
          "Helpovi sichert die aktuellen Daten, ersetzt sie und meldet alle ab. Melde dich nach dem Neustart mit einem Konto aus dem Backup an.",
        run: "Wiederherstellen",
      },
    },
    moving: {
      title: "Umzug auf einen anderen Computer",
      steps:
        "Erstelle ein vollständiges Backup und schalte den alten Server aus, damit die Bots nur an einem Ort laufen. Installiere dieselbe Version von Helpovi auf dem neuen Computer. Führe dort, bevor jemand ein Konto erstellt, helpovi restore mit der Backup-Datei und deinem Wiederherstellungsschlüssel aus.",
    },
  },
  remoteAccess: {
    title: "Fernzugriff",
    intro:
      "Wie Handys und andere Computer dieses Helpovi erreichen, zu Hause, im Büro oder unterwegs.",
    now: "Aktuell",
    alsoAt: "Auch erreichbar unter {{addresses}}.",
    reach: {
      checking: "Erreichbarkeit wird geprüft",
      open: "Erreichbar",
      silent: "Nicht erreichbar",
      silentWith: {
        cloudflare:
          "Helpovi hat versucht, den Tunnel neu zu starten. Prüfe die Internetverbindung dieses Computers und die Domain in deinem Cloudflare-Konto.",
        cloudflareToken:
          "Prüfe im Cloudflare-Dashboard, ob der Tunnel verbunden ist und sein Public Hostname auf diesen Computer zeigt.",
        tailscale: "Prüfe, ob Tailscale auf diesem Computer verbunden ist.",
        proxy: "Prüfe, ob der Proxy läuft und diese Adresse an Helpovi weiterleitet.",
        local: "Die Adresse öffnet sich nur auf diesem Computer.",
        lan: "Die Adresse öffnet sich nur auf Geräten im selben Netzwerk.",
      },
      again: "Erneut prüfen",
    },
    choose: "Umstellen auf",
    kinds: {
      local: "Nur dieser Computer",
      lan: "Lokales Netzwerk",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel mit Token",
      tailscale: "Tailscale",
      proxy: "Eigene Domain und Reverse-Proxy",
    },
    hints: {
      local: "Öffnet sich nur auf diesem Computer, unter {{address}}.",
      lan: "Geräte im selben Netzwerk erreichen Helpovi unter {{address}}. Passkeys und Benachrichtigungen brauchen HTTPS, melde dich dort also mit deinem Passwort an.",
      lanNone: "Dieser Computer hat keine Adresse im lokalen Netzwerk.",
      cloudflare:
        "Empfohlen für den Zugriff von überall: eine feste https-Adresse unter deiner eigenen Domain, ganz ohne offenen Port. Du brauchst ein Cloudflare-Konto, in dem die Domain liegt.",
      cloudflareToken:
        "Für einen Tunnel, den du im Cloudflare-Dashboard erstellst: Füge sein Token hier ein.",
      tailscaleReady:
        "Deine Geräte im Tailnet erreichen Helpovi unter https://{{name}}, solange Tailscale an ist.",
      tailscaleStopped: "Tailscale ist auf diesem Computer installiert, aber nicht verbunden.",
      tailscaleMissing: "Tailscale ist auf diesem Computer nicht installiert.",
      proxy: "Caddy, nginx oder ein anderer Reverse-Proxy, den du vor diesem Computer betreibst.",
    },
    hostname: "Adresse unter deiner Domain",
    hostnameHint:
      "Z. B. helpovi.example.com, ohne https://. Die Domain muss in deinem Cloudflare-Konto liegen.",
    signedIn: "Dieser Computer ist bei Cloudflare angemeldet.",
    signInFirst:
      "Cloudflare verlangt zuerst eine Anmeldung: Hier erscheint ein Link, dort wählst du die Domain aus und bestätigst.",
    tokenSteps:
      "Öffne im Cloudflare-Dashboard Zero Trust, Networks, Tunnels und erstelle einen Tunnel (Cloudflared). Füge einen Public Hostname mit dem Service http://127.0.0.1:{{port}} hinzu. Kopiere dann das Token aus dem Installationsbefehl, der dort steht: den langen Text nach --token.",
    tokenStepsSocket:
      "Öffne im Cloudflare-Dashboard Zero Trust, Networks, Tunnels und erstelle einen Tunnel (Cloudflared). Füge einen Public Hostname mit dem Service unix:{{socket}} hinzu. Kopiere dann das Token aus dem Installationsbefehl, der dort steht: den langen Text nach --token.",
    token: "Tunnel-Token",
    tokenHint: "Es bleibt auf diesem Computer, und nur Helpovi kann es lesen.",
    proxyUrl: "Die Adresse, die alle öffnen",
    proxyUrlHint: "Z. B. https://helpovi.example.com.",
    remoteProxy: "Der Proxy läuft auf einem anderen Computer",
    remoteProxyHint: "Helpovi ist dann im Netzwerk erreichbar, nicht nur auf diesem Computer.",
    proxyAddress: "IP-Adresse des Proxy-Computers",
    proxyAddressHint:
      "Z. B. 192.168.1.10. Helpovi begrenzt die Anmeldeversuche pro Person und erfährt nur über diese Adresse, von wem sie kommen.",
    onlyThere:
      "Das lässt sich nur auf dem Computer ändern, auf dem Helpovi läuft, denn eine Änderung könnte die Verbindung dieses Geräts trennen.",
    onlyThereHow:
      "Öffne auf diesem Computer {{address}}. Führe auf einem Server ohne Bildschirm helpovi connect aus.",
    leaving:
      "Handys und andere Computer können {{address}} nach der Änderung nicht mehr öffnen. Sie öffnen stattdessen {{next}}.",
    leavingAll:
      "Handys und andere Computer können {{address}} nach der Änderung nicht mehr öffnen. Helpovi öffnet sich dann nur noch auf diesem Computer.",
    passkeys:
      "Ein Passkey funktioniert nur unter der Adresse, unter der er erstellt wurde. Melde dich unter der neuen Adresse einmal mit deinem Passwort an und füge dort einen Passkey hinzu.",
    apply: "Übernehmen",
    applying: "Wird übernommen…",
    stop: "Stoppen",
    stopped: "Gestoppt. Es wurde nichts geändert.",
    steps: {
      download: "cloudflared wird heruntergeladen",
      signIn: "Warten auf die Anmeldung bei Cloudflare",
      tunnel: "Tunnel wird eingerichtet",
      route: "Adresse wird mit dem Tunnel verbunden",
      serve: "Tailnet-Adresse wird eingeschaltet",
    },
    starting: "Wird gestartet",
    signInTitle: "Bei Cloudflare anmelden",
    signInBody:
      "Öffne die Anmeldung, wähle die Domain und bestätige. Danach geht es hier von selbst weiter. Der Link funktioniert auf jedem Gerät.",
    signInOpen: "Cloudflare-Anmeldung öffnen",
    restarting: "Gespeichert. Helpovi startet mit der neuen Adresse neu…",
    back: "Fernzugriff geändert. Helpovi ist unter {{address}} erreichbar.",
    later: "Gespeichert. Das gilt ab dem nächsten Start von Helpovi.",
    timeout: "Helpovi ist noch nicht zurück. Warte einen Moment und lade die Seite dann neu.",
    proxySettings: "Übernimm diese Einstellungen in deinen Proxy. Sie liegen auch in {{folder}}.",
    done: "Fertig",
    tryAgain: "Erneut versuchen",
    replaceRecord: "Hierher umleiten",
    notInstalled:
      "Dieses Helpovi läuft ohne das Installationsprogramm, zum Beispiel in einem Container. Die Adresse wird deshalb dort eingestellt, wo es läuft.",
    answersAt: "Erreichbar unter {{addresses}}.",
    problems: {
      busy: "Gerade läuft eine andere Änderung. Versuch es danach noch einmal.",
      notInstalled:
        "Dieses Helpovi läuft ohne das Installationsprogramm. Die Adresse wird deshalb dort eingestellt, wo es läuft.",
      hostname: "Gib eine Adresse wie helpovi.example.com ein, ohne https://.",
      token: "Das sieht nicht nach einem Tunnel-Token aus.",
      proxyUrl: "Gib eine vollständige Adresse ein, z. B. https://helpovi.example.com.",
      proxyAddress: "Gib eine IP-Adresse ein, z. B. 192.168.1.10.",
      noLanAddress: "Dieser Computer hat keine Adresse im lokalen Netzwerk.",
      download:
        "cloudflared konnte nicht heruntergeladen werden. Prüfe die Internetverbindung dieses Computers und versuch es noch einmal.",
      signIn:
        "Die Anmeldung bei Cloudflare wurde nicht abgeschlossen. Versuch es noch einmal und bestätige auf der Seite, die sich öffnet.",
      tunnel: "Cloudflare hat den Tunnel nicht eingerichtet. Versuch es gleich noch einmal.",
      recordExists: "{{host}} führt schon woandershin. Stattdessen auf diesen Tunnel umleiten?",
      route:
        "Cloudflare hat die Adresse nicht erstellt. Prüfe, ob die Domain in dem Cloudflare-Konto liegt, mit dem du dich angemeldet hast.",
      tailscaleMissing:
        "Tailscale ist auf diesem Computer nicht installiert. Installiere es von tailscale.com, verbinde es und versuch es noch einmal.",
      tailscaleStopped:
        "Tailscale ist installiert, aber nicht verbunden. Verbinde es und versuch es noch einmal.",
      addressUsed:
        "Diese Adresse nutzt schon ein anderer Workspace. Wähle einen anderen Hostnamen.",
      tailscaleServe:
        "Tailscale hat die Adresse nicht geöffnet. Vielleicht muss HTTPS für das Tailnet erst in der Admin Console von Tailscale eingeschaltet werden.",
      failed: "Der Fernzugriff konnte nicht geändert werden. Versuch es noch einmal.",
    },
  },
  keepAwake: {
    title: "Diesen Computer wach halten",
    off: "Aus",
    offHint: "Der Computer geht wie gewohnt in den Ruhezustand, auch während Bots arbeiten.",
    working: "Während Bots arbeiten",
    workingHint: "Der Computer bleibt wach, solange ein Bot darauf arbeitet.",
    always: "Immer",
    alwaysHint: "Der Computer bleibt wach, solange Helpovi läuft.",
    holding: "Wird gerade wach gehalten.",
    resting: "Wird gerade nicht wach gehalten.",
    lid: "Wenn du den Laptop zuklappst, geht er trotzdem in den Ruhezustand.",
    notHere:
      "Helpovi läuft hier in einem Container und kann den Computer nicht wach halten. Stell den Ruhezustand auf dem Computer ein, auf dem der Container läuft.",
    failed: "Das konnte nicht geändert werden. Versuch es noch einmal.",
  },
  health: {
    title: "Zustand",
    logs: "Protokolle",
    logsLine: "Was Hermes und dieser Server bei der Arbeit aufgezeichnet haben",
    hermesLogs: "Was Hermes auf diesem Computer aufgezeichnet hat",
    issues: "Probleme in den Einstellungen",
    issuesNone: "Hermes findet auf diesem Computer bei keinem Bot Probleme in den Einstellungen.",
    issuesCount_one: "{{count}} Problem",
    issuesCount_other: "{{count}} Probleme",
    issuesFailed: "Die Probleme in den Einstellungen konnten nicht gelesen werden.",
    codex:
      "Bei OpenAI-Modellen antwortet für diesen Bot Codex statt Hermes. Helpovi unterstützt das nicht: Der Bot kann dort weder sein Gedächtnis noch die Tools von Helpovi nutzen.",
    codexLeave: "Hermes verwenden",
    codexLeaveFor: "Hermes für {{name}} verwenden",
    codexLeft: "Ab der nächsten Nachricht antwortet Hermes für {{name}}",
    codexFailed: "Das konnte nicht geändert werden. Versuch es noch einmal.",
    error: "Fehler",
    warning: "Warnung",
    audit: "Sicherheitsprüfung",
    auditRun: "Jetzt prüfen",
    auditRunning: "Die Pakete, auf denen Hermes läuft, werden geprüft…",
    auditNever: "Noch nicht geprüft",
    auditClean_one: "Keine bekannten Sicherheitslücken in {{count}} Paket",
    auditClean_other: "Keine bekannten Sicherheitslücken in {{count}} Paketen",
    auditFound_one: "{{count}} bekannte Sicherheitslücke, geprüfte Pakete: {{components}}",
    auditFound_other: "{{count}} bekannte Sicherheitslücken, geprüfte Pakete: {{components}}",
    auditAt: "Geprüft: {{day}}, {{time}}",
    auditFailed: "Die Prüfung wurde nicht abgeschlossen. Meldung von Hermes:",
    auditStartFailed: "Die Prüfung konnte nicht gestartet werden. Versuch es noch einmal.",
    auditPrivacy:
      "Hermes prüft die Pakete, die Hermes selbst, die Plugins und die Verbindungen des Standard-Bots auf diesem Computer nutzen. Nur Namen und Versionen der Pakete gehen an OSV.dev, eine öffentliche Datenbank für Sicherheitslücken.",
    fixedIn: "Behoben in {{versions}}",
    noFix: "Noch keine Version, die das behebt",
    severity: {
      critical: "Kritisch",
      high: "Hoch",
      moderate: "Mittel",
      low: "Niedrig",
      unknown: "Nicht bewertet",
    },
  },
  problems: {
    what: {
      value: "Die Einstellung „{{setting}}“ hat einen Wert, den Hermes nicht nutzen kann: {{now}}.",
      hidden: "Die Einstellung „{{setting}}“ hat einen Wert, den Hermes nicht nutzen kann.",
      timezone:
        "Die Zeitzone „{{now}}“ dieses Bots gibt es nicht, deshalb nutzen Uhr und Routinen die Zeit des Servers.",
      list: "Die Einstellung „{{setting}}“ enthält eine Liste als reinen Text, deshalb ignoriert Hermes sie: {{now}}",
      misplaced: "Die Einstellung „{{setting}}“ steht an einer Stelle, die Hermes nicht liest.",
      twice:
        "Die Einstellung „{{setting}}“ ist doppelt vorhanden, und Hermes liest nur eine davon.",
      differs:
        "Die Einstellung „{{setting}}“ hat zwei verschiedene Werte: {{next}}, den das Modell dieses Bots nutzt, und {{now}}, den Hermes nicht liest.",
      servers: "Die Liste der Modellserver, die dieser Bot nutzen kann, enthält einen Fehler.",
      backup:
        "Das Ersatzmodell dieses Bots ist nicht richtig eingerichtet, deshalb springt es vielleicht nicht ein, wenn das Hauptmodell ausfällt.",
      unreadable:
        "Die Einstellungen dieses Bots lassen sich nicht lesen, deshalb antwortet er vielleicht nicht.",
      other: "Etwas in den Einstellungen dieses Bots stimmt nicht.",
    },
    repair: {
      usual: "„Reparieren“ setzt den eigenen Wert von Hermes wieder ein: {{next}}.",
      cleared: "„Reparieren“ nimmt diesen Wert heraus, und Hermes arbeitet ohne.",
      timezone: "„Reparieren“ nimmt ihn heraus, und der Bot behält die Zeitzone des Servers.",
      list: "„Reparieren“ macht aus dem Text die Liste, die er enthält, und sie gilt ab dann: {{next}}",
      twice: "„Reparieren“ entfernt den Wert, den Hermes nicht liest. Sonst ändert sich nichts.",
    },
    fix: "Reparieren",
    fixFor: "Diese Einstellung von {{name}} reparieren",
    fixed: "Einstellung von {{name}} repariert",
    stays: "Hermes findet dieses Problem noch immer in den Einstellungen von {{name}}",
    fixFailed: "Reparieren hat nicht geklappt. Versuch es noch einmal.",
    undoFailed: "Der alte Wert konnte nicht zurückgeholt werden. Versuch es noch einmal.",
    ask: "Von einem Bot beheben lassen",
    askFor: "Diese Einstellung von {{name}} von einem Bot beheben lassen",
    mainOut:
      "Dein Haupt-Bot {{bot}} ist gerade nicht erreichbar. Repariere die Verbindung des Servers zu Hermes und versuch es noch einmal.",
    details: "Details",
    message:
      "Hermes findet ein Problem in den Einstellungen von {{name}}. Behebe es: Sieh dir zuerst die Einstellung an, ändere sie mit der Aktion für Einstellungen, damit ich es rückgängig machen kann, und prüfe dann, ob das Problem weg ist. Falls du sie nicht ändern darfst oder zwei Werte sich unterscheiden und du nicht sagen kannst, welcher richtig ist, ändere nichts und sag mir in einfachen Worten, was zu tun ist. Das sagt Hermes:",
  },
  logs: {
    title: "Protokolle",
    intro:
      "Die neuesten Zeilen, die allerneueste am Ende. Sie können enthalten, was ein Bot gelesen oder geschrieben hat, deshalb siehst nur du sie.",
    source: "Protokoll",
    bot: "Bot",
    level: "Stufe",
    search: "Suchen",
    searchHint: "Zeigt nur Zeilen mit diesen Wörtern.",
    refresh: "Aktualisieren",
    sources: {
      errors: "Fehler",
      agent: "Arbeit der Bots",
      gateway: "Gateway",
      mcp: "Verbindungen",
      update: "Hermes-Updates",
      server: "Helpovi-Server",
    },
    levels: {
      all: "Alle",
      info: "Info",
      warning: "Warnungen",
      error: "Fehler",
    },
    lines: "Protokollzeilen",
    empty: "Keine passenden Zeilen gefunden.",
    noServerLog:
      "Dieser Server ist hier nicht als Dienst installiert. Sein Protokoll findest du dort, wo Helpovi gestartet wurde.",
    failed: "Das Protokoll konnte nicht gelesen werden.",
  },
  server: {
    title: "Server",
    intro: "So läuft Hermes auf diesem Computer.",
    status: "Status",
    healthy: "Läuft gut",
    degraded: "Prüfen nötig",
    hermes: "Hermes",
    plugin: "Helpovi-Plugin",
    pluginOff: "Nicht eingeschaltet",
    pluginStopped:
      "Die Funktionen des Workspace bleiben ausgeblendet, bis das Plugin eingeschaltet ist. Bitte {{name}} im Chat, das Plugin helpovi in Hermes einzuschalten.",
    background: "Messenger und Routinen",
    running: "Läuft",
    stopped: "Gestoppt",
    backgroundStopped:
      "Routinen und Messenger warten, bis das wieder läuft. Bitte {{name}} im Chat, es zu starten.",
    storage: "Datenspeicher",
    storageOk: "In Ordnung",
    storageDegraded: "Prüfen nötig",
    unknown: "Unbekannt",
    apps: "Messenger",
    appsCount: "{{connected}} von {{configured}} verbunden",
    memory: "Arbeitsspeicher",
    disk: "Festplatte",
    free: "{{free}} von {{total}} frei",
    memoryElevated: "Der Arbeitsspeicher wird knapp. Bots können langsamer werden.",
    memoryCritical:
      "Der Arbeitsspeicher ist fast voll. Hermes kann anhalten, bis wieder etwas frei ist.",
    diskElevated: "Der Speicherplatz wird knapp.",
    diskCritical:
      "Die Festplatte ist fast voll. Neue Arbeit wird vielleicht nicht gespeichert, bis wieder Platz ist.",
    data: "Wo Hermes Daten speichert",
    dataLine:
      "Hier speichert Hermes die Chats, das Gedächtnis, die Routinen und das Aufgaben-Board dieses Computers.",
    update: "Hermes-Updates",
    checking: "Wird geprüft…",
    upToDate: "Auf dem neuesten Stand",
    updateAvailable: "Ein neueres Hermes ist verfügbar",
    behind_one: "{{count}} Änderung im Rückstand",
    behind_other: "{{count}} Änderungen im Rückstand",
    updateUnknown: "Helpovi kann gerade nicht nach Updates suchen.",
  },
  workspaces: {
    title: "Andere Workspaces auf diesem Server",
    refresh: "Workspaces aktualisieren",
    loadFailed: "Die Liste der Workspaces konnte nicht geladen werden. Aktualisiere sie.",
    empty: "Das ist der einzige Workspace auf diesem Server.",
    name: "Name des neuen Workspace",
    hint: "Jeder Workspace hat eigene Konten, Bots und Dateien.",
    invalid: "Gib einen Namen mit 1 bis 80 Zeichen ein.",
    create: "Workspace erstellen",
    making:
      "Das kann etwa eine Minute dauern, dann öffnet er sich von selbst. Wenn du diese Seite verlässt, läuft die Einrichtung weiter, und du kannst den Workspace in den Einstellungen öffnen.",
    steps: {
      hermes: "Sein eigener Platz in Hermes",
      plugin: "Die Verbindung zwischen Hermes und Helpovi",
      start: "Seine Datenbank und der erste Start",
    },
    createFailed:
      "Es ist unklar, ob der neue Workspace erstellt wurde. Sieh in der Liste nach, bevor du es noch einmal versuchst.",
    open: "Öffnen",
    openNamed: "{{name}} öffnen",
    openFailed: "Dieser Workspace konnte nicht geöffnet werden. Versuch es noch einmal.",
    unavailable: "Nicht verfügbar. Aktualisiere die Liste, um es noch einmal zu prüfen.",
  },
  machines: {
    title: "Hermes-Computer",
    primary: "Dieser Server",
    unnamed: "Computer {{id}}",
    add: "Weiteren Computer koppeln",
    empty: "Noch keine Computer gekoppelt.",
    refresh: "Computer aktualisieren",
    loadFailed: "Die Computer dieses Workspace konnten nicht geladen werden.",
    state: {
      online: "Online",
      pending: "Prüfung steht aus",
      offline: "Offline",
      paused: "Pausiert",
      unpaired: "Kopplung nötig",
    },
    pending:
      "Hier beginnt keine Arbeit, bis Helpovi die Regeln, Budgets, Plugins und den Dateizugriff des Workspace geprüft hat.",
    paused: "Verbinde diesen Computer wieder, damit er auf den Workspace zugreifen kann.",
    unpaired: "Erstelle einen neuen Kopplungscode, um diesen Computer wieder zu verbinden.",
    address: "Adresse des Computers",
    version: "Hermes-Version",
    identity: "ID der Hermes-Installation",
    seen: "Zuletzt verbunden",
    never: "Nie",
    capabilities: "Gemeldete Funktionen",
    pluginFailed: "Das Helpovi-Plugin konnte nicht geprüft werden.",
    noModules: "Keine Module",
    roster: "Bot-Liste",
    busyInput: "Nachrichten, während ein Bot arbeitet",
    none: "Keine gemeldet",
    name: "Name des Computers",
    invalid:
      "Verwende 1 bis 64 Zeichen. Erlaubt sind Buchstaben, Ziffern, Leerzeichen, Punkte, Unterstriche, Bindestriche und Klammern.",
    create: "Kopplungscode holen",
    pairHelp:
      "Öffne auf dem anderen Computer das Installationsprogramm der Begleit-App. Gib dort die HTTPS-Adresse deines Workspace und diesen Einmalcode ein.",
    expires: "Dieser Code läuft um {{time}} Uhr ab und verschwindet, wenn du das Fenster schließt.",
    expired: "Der Code ist abgelaufen. Schließe das Fenster und hol dir einen neuen.",
    pairFailed:
      "Es kam kein Code an. Sieh in der Liste der Computer nach, bevor du es noch einmal versuchst.",
    rename: "Umbenennen",
    save: "Namen speichern",
    test: "Verbindung testen",
    testing: "Verbindung wird getestet…",
    testOk: "Der Computer hat geantwortet.",
    testFailed: "Keine Antwort. Prüfe, ob die Begleit-App läuft, und versuch es noch einmal.",
    disconnect: "Verbindung pausieren",
    reconnect: "Wieder verbinden",
    rotate: "Kopplungsschlüssel ersetzen",
    recoveryId: "Computer-ID für die Wiederherstellung aus einem Backup",
    rotateWarning:
      "Sobald du einen Code erstellst, ist der jetzige Schlüssel ungültig. Der Computer muss dann neu gekoppelt werden, bevor er sich wieder verbinden kann.",
    revoke: "Zugriff entziehen",
    revokeWarning:
      "Dieser Computer verliert endgültig den Zugriff auf den Workspace. Das lässt sich nicht rückgängig machen. Die Daten auf dem anderen Computer bleiben dort.",
    saving: "Änderungen werden gespeichert…",
    failed:
      "Es ist unklar, ob die Änderung angekommen ist. Aktualisiere die Liste der Computer, bevor du es noch einmal versuchst.",
  },
  maintenanceRisk:
    "Die Wartung kann auch die Arbeit auf diesen Computern unterbrechen: {{names}}. Verbinde Computer wieder, die offline sind, und stimme Update oder Reparatur auf allen ab, die sich ein Hermes teilen.",
  unknownMachine: "unbekannter Computer",
  updates: {
    title: "Helpovi-Updates",
    notSetUp:
      "In dieser Version sind automatische Updates nicht eingerichtet. Helpovi sucht nicht von selbst nach neuen Versionen.",
    neverChecked: "Noch nicht geprüft",
    checked: "Auf dem neuesten Stand. Zuletzt geprüft: {{time}}.",
    checkedWaiting: "Zuletzt geprüft: {{time}}",
    check: "Jetzt prüfen",
    checking: "Wird geprüft…",
    checkFailed: "Die Suche nach Updates hat nicht geklappt. Versuch es noch einmal.",
    loadFailed: "Die Helpovi-Updates konnten nicht geladen werden.",
    problem: {
      unreachable:
        "Bei der letzten Prüfung kam keine Antwort. Helpovi versucht es innerhalb von etwa einer Stunde noch einmal.",
      refused:
        "Die letzte Prüfung hat etwas gefunden, das nicht vom Helpovi-Team signiert ist. Es wurde nicht verwendet, und diese Version läuft weiter.",
      tooNew:
        "Es gibt eine neue Version, die dieses Helpovi nicht lesen kann. Führe auf dem Server helpovi update aus oder installiere die neueste Desktop-App.",
      older:
        "Die letzte Prüfung hat eine Version gefunden, die älter ist als eine schon bekannte. Sie wurde nicht verwendet.",
    },
    quiet: {
      unreached:
        "Helpovi erreicht seine Update-Adresse seit zwei Wochen nicht. Vielleicht fehlen deshalb Sicherheitsupdates. Prüfe die Internetverbindung des Servers.",
      old: "Helpovi hat seit Monaten nichts Neues gefunden. Falls du von einer neueren Version weißt, erreicht dieser Server sie vielleicht nicht.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Dringendes Sicherheitsupdate",
      security: "Sicherheitsupdate",
      ordinary: "Neue Version",
    },
    when: "Installiert sich von selbst, sobald deine Bots mit ihrer Arbeit fertig sind. Frühestens: {{from}}. Spätestens: {{latest}}.",
    whenQuiet:
      "Installiert sich von selbst, sobald niemand Helpovi nutzt und deine Bots mit ihrer Arbeit fertig sind. Frühestens: {{from}}. Spätestens: {{latest}}.",
    postponed:
      "Verschoben bis {{from}}. Danach installiert sich das Update von selbst. Spätestens: {{latest}}.",
    hold: {
      hermes:
        "Dafür ist Hermes {{hermes}} oder neuer nötig. Aktualisiere zuerst weiter unten Hermes. Ein Hermes-Update lässt sich nicht rückgängig machen, deshalb startet Helpovi es nicht von selbst.",
      shared:
        "Ein anderes Helpovi auf diesem Computer nutzt dasselbe Hermes, deshalb installiert sich das Update nicht von selbst. Installiere es hier, wenn es gut passt.",
      off: "Die automatische Installation ist aus, das Update wartet auf dich.",
      takenBack:
        "Jemand ist zur Version davor zurückgekehrt, deshalb installiert sich das Update nicht von selbst.",
      failed:
        "Die Installation ist mehrmals fehlgeschlagen, deshalb versucht Helpovi es nicht noch einmal von selbst.",
    },
    way: {
      container:
        "Dieses Helpovi läuft aus einem Docker-Image. Erstelle vor dem Aktualisieren ein Backup und lade es herunter oder kopiere es auf einen S3-Speicher. Aktualisiere dann das Image dort, wo du es hostest.",
      noService:
        "Dieser Server hat keinen Hintergrunddienst und kann sich deshalb nicht selbst neu starten. Neue Versionen bekommst du, wenn du auf dem Server helpovi update ausführst.",
      development: "Das ist eine Entwicklungskopie. Neue Versionen kommen mit dem Code.",
      workspace:
        "Der erste Workspace auf diesem Server kümmert sich für alle um die Updates. Du findest sie in dessen Einstellungen.",
    },
    backUpFirst: "Zu den Backups",
    notes: "Was sich ändert",
    install: "Jetzt installieren",
    postpone: "Um einen Tag verschieben",
    installHint:
      "Während der Installation ist Helpovi ein bis zwei Minuten nicht erreichbar. Deine Bots arbeiten weiter.",
    failedAction: "Das hat nicht geklappt. Die Seite zeigt jetzt den aktuellen Stand.",
    running: {
      starting: "Helpovi {{version}} wird installiert. Vorbereitung läuft…",
      downloading: "Helpovi {{version}} wird installiert. Download läuft…",
      checking: "Helpovi {{version}} wird installiert. Download wird geprüft…",
      installing:
        "Helpovi {{version}} wird installiert. Helpovi ist gleich ein bis zwei Minuten nicht erreichbar…",
    },
    lastDone: "Helpovi {{version}} wurde installiert: {{time}}.",
    lastFailed: "Helpovi {{version}} konnte nicht installiert werden: {{time}}. {{why}}",
    why: {
      busy: "Gerade lief ein Backup oder eine andere Änderung. Helpovi versucht es noch einmal.",
      download: "Der Download wurde nicht abgeschlossen.",
      refused: "Der Download war nicht die signierte Version und wurde deshalb nicht verwendet.",
      hermes: "Das installierte Hermes ist dafür zu alt.",
      update: "Die vorherige Version läuft weiter.",
      interrupted: "Die Installation wurde unterbrochen, die vorherige Version läuft weiter.",
    },
    automatic: "Updates automatisch installieren",
    automaticHint:
      "Helpovi bereitet neue Versionen im Hintergrund vor und wechselt, wenn es gerade niemand nutzt. Vor und nach einem Sicherheitsupdate bekommst du eine Nachricht.",
    automaticFailed: "Das konnte nicht geändert werden. Versuch es noch einmal.",
    tell: {
      willTitle: "Helpovi {{version}} behebt ein Sicherheitsproblem",
      willBody:
        "Das Update installiert sich von selbst, sobald deine Bots mit ihrer Arbeit fertig sind. Frühestens: {{from}}. Spätestens: {{latest}}. Unter Einstellungen > Server kannst du es verschieben.\n\n{{notes}}",
      newTitle: "Helpovi {{version}} ist da",
      newBody: "Installiere es unter Einstellungen > Server, wenn es dir passt.\n\n{{notes}}",
      needsTitle: "Helpovi {{version}} behebt ein Sicherheitsproblem und braucht dich",
      needs: {
        hermes:
          "Dafür ist Hermes {{hermes}} oder neuer nötig. Ein Hermes-Update lässt sich nicht rückgängig machen. Aktualisiere deshalb unter Einstellungen > Server zuerst Hermes und installiere dort dann Helpovi.",
        shared:
          "Ein anderes Helpovi auf diesem Computer nutzt dasselbe Hermes, deshalb installiert sich das Update nicht von selbst. Installiere es unter Einstellungen > Server, wenn es gut passt.",
        off: "Die automatische Installation ist aus. Installiere das Update unter Einstellungen > Server.",
        container:
          "Dieses Helpovi läuft aus einem Docker-Image. Erstelle zuerst unter Einstellungen > Backups ein Backup und lade es herunter. Aktualisiere dann das Image dort, wo du es hostest.",
        noService: "Führe zum Installieren auf dem Server helpovi update aus.",
      },
      doneTitle: "Helpovi {{version}} ist installiert",
      doneBody: "Das Update hat Version {{from}} ersetzt. Alles läuft wieder.",
      failedTitle: "Helpovi {{version}} konnte nicht installiert werden",
      failedBody:
        "Version {{from}} läuft weiter, und Helpovi versucht es nicht noch einmal von selbst. Was passiert ist, steht unter Einstellungen > Server.",
      failedAgain:
        "Version {{from}} läuft weiter. Helpovi versucht es von selbst noch einmal. Was passiert ist, steht unter Einstellungen > Server.",
      quietTitle: "Helpovi verpasst vielleicht Updates",
      quietBody:
        "Dieser Server hat schon lange keinen neuen Hinweis auf Updates bekommen. Den Grund findest du unter Einstellungen > Server.",
    },
  },
  hermesCheck: {
    works: "Geprüft: Nachricht und Routine funktionieren",
    chats: "Geprüft: Routine funktioniert, Nachricht nicht",
    routines: "Geprüft: Nachricht funktioniert, Routine nicht",
    chatsAndRoutines: "Geprüft: Nachricht und Routine funktionieren nicht",
    waiting: "Eine Nachricht und eine Routine werden bald ausprobiert",
    running: "Nachricht und Routine werden ausprobiert…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}, geprüft: {{when}}",
    messageSaid: "Meldung von Hermes zur Nachricht: {{reason}}",
    routineSaid: "Meldung von Hermes zur Routine: {{reason}}",
    next: "Die dadurch angehaltene Arbeit wartet. Unter „Für dich“ kannst du erneut prüfen.",
    cost: "Nach jedem Hermes-Update bekommt dein Haupt-Bot eine kurze Nachricht und führt eine Routine aus, die nichts sendet. Beides kostet je eine kleine Runde.",
  },
  hermesUpdate: {
    start: "Aktualisieren",
    startUntested: "Trotzdem aktualisieren",
    untested: "Hermes {{version}} ist da, aber noch nicht mit diesem Helpovi getestet",
    untestedAny: "Ein neueres Hermes ist da, aber noch nicht mit diesem Helpovi getestet",
    untestedHint:
      "Die getestete Version kommt mit einem Update von Helpovi. Wenn du Hermes jetzt aktualisierst, funktionieren Teile von Helpovi vielleicht nicht mehr, und Helpovi kann Hermes nicht auf die alte Version zurücksetzen.",
    ahead: "Hermes {{version}} ist neuer als die Version, mit der dieses Helpovi getestet wurde",
    aheadFine:
      "Alles, was Helpovi aufruft, ist noch da. Ob sich Hermes anders verhält, ist hier nicht zu sehen.",
    aheadUnknown: "Helpovi konnte nicht prüfen, ob alles, was es aufruft, noch da ist.",
    aheadAffected:
      "Diese Teile funktionieren vielleicht nicht, bis Helpovi aktualisiert ist: {{parts}}. Hermes bietet etwas nicht mehr an, das sie aufrufen.",
    part: {
      connection: "die Verbindung zu Hermes",
      plugin: "das Helpovi-Plugin in Hermes",
      chat: "Chat",
      bots: "Bots",
      groups: "Gruppen",
      models: "Modelle und Konten",
      connections: "Verbindungen",
      passwords: "Passwörter und Schlüssel",
      abilities: "Fähigkeiten",
      tasks: "Aufgaben",
      routines: "Routinen",
      memory: "Gedächtnis",
      files: "Dateien",
      messaging: "Messenger",
      computer: "der Computer der Bots",
      voice: "Stimme",
      apps: "Apps",
      settings: "Servereinstellungen",
    },
    starting: "Update wird gestartet…",
    waiting: "Es wird noch gearbeitet: {{names}}. Bis das erledigt ist, ändert Hermes nichts.",
    waitingAnyone:
      "Das Update wartet, bis die laufende Arbeit erledigt ist. Bis dahin ändert Hermes nichts.",
    waitLeft_one:
      "Dauert die Arbeit länger als {{count}} Minute, bricht das Update ab, ohne etwas zu ändern.",
    waitLeft_other:
      "Dauert die Arbeit länger als {{count}} Minuten, bricht das Update ab, ohne etwas zu ändern.",
    stopWork: "Arbeit stoppen und jetzt aktualisieren",
    cancel: "Update abbrechen",
    cancelling: "Update wird abgebrochen…",
    updating: "Hermes wird aktualisiert…",
    fitting: "Hermes ist aktualisiert. Helpovi stellt sich darauf ein…",
    steps: "Schritte von Hermes",
    passed: "Diese Auswahl gibt es nicht mehr.",
    restarting: "Das neue Hermes ist installiert. Helpovi startet dafür neu…",
    restartingVersion: "Hermes {{version}} ist installiert. Helpovi startet dafür neu…",
    done: "Das neue Hermes ist bereit, und deine Bots sind wieder erreichbar.",
    doneVersion: "Hermes {{version}} ist bereit, und deine Bots sind wieder erreichbar.",
    note: "Eine Sache überlässt Hermes dir:",
    notReached:
      "Hermes wurde aktualisiert, aber Helpovi erreicht es noch nicht. Reparier die Verbindung, dann geht es wieder.",
    failed:
      "Das Update wurde nicht abgeschlossen. Falls ein Bot nicht antwortet, reparier die Verbindung.",
    refused: "Hermes hat das Update nicht gestartet.",
    lost: "Helpovi weiß nicht, wie weit das Update ist. Sieh gleich noch einmal nach und reparier die Verbindung, falls ein Bot nicht antwortet.",
    cancelled: "Das Update wurde abgebrochen. Es wurde nichts geändert.",
    notInstalled:
      "Dieser Server wurde nicht so installiert, dass Helpovi ihn aktualisieren kann. Hermes wird deshalb dort aktualisiert, wo es installiert wurde.",
    elsewhere:
      "Dieses Hermes wird nicht hier aktualisiert, sondern mit seiner Umgebung, etwa dem Container-Image.",
    hermesSays: "Meldung von Hermes",
  },
  whatsNew: {
    title: "Neuigkeiten",
    heading: "Neu in Helpovi {{version}}",
    intro: "Helpovi wurde aktualisiert. Das ist neu.",
    row: "Neuigkeiten",
    rowHint: "Was in dieser Version von Helpovi neu ist",
    done: "Verstanden",
    open: "Öffnen",
    notes: {
      restingFaces: {
        title: "Weniger Arbeit für dein Handy",
        body: "Das Gesicht eines Bots ruht jetzt, solange nichts passiert. So arbeitet die Handy-App weniger, während ein Chat offen ist.",
      },
      appLockTime: {
        title: "Wähle, wann sich die Handy-App sperrt",
        body: "Mit eingeschalteter App-Sperre fragt ein kurzer Blick in eine andere App nicht mehr, wer du bist. Du wählst, wie lange du weg sein kannst.",
      },
      accessAtHome: {
        title: "Fernzugriff lässt sich sicherer ändern",
        body: "Er lässt sich jetzt nur noch auf dem Computer ändern, auf dem Helpovi läuft. So trennt niemand aus Versehen das eigene Handy.",
      },
      quietUpdates: {
        title: "Updates installieren sich von selbst",
        body: "Neue Versionen werden jetzt installiert, wenn niemand Helpovi nutzt und kein Bot arbeitet. Du musst nichts dafür tun. Ein Admin kann das ausschalten.",
      },
      worksLocally: {
        title: "Keine Unterbrechung auf dem Computer von Helpovi",
        body: "Die Desktop-App braucht dort keine Verbindung nach außen mehr. Im Browser wird dir dort angeboten, dieselbe Seite mit einem Klick ohne diese Verbindung zu öffnen.",
      },
      everyDevice: {
        title: "Benachrichtigungen kommen auf allen Geräten an",
        body: "Handy, Browser und Desktop-App erfahren Neues jetzt gleichzeitig. Kommt eine Benachrichtigung nicht an, wird sie noch einmal gesendet.",
      },
      findSettings: {
        title: "Jede Einstellung finden",
        body: "Die Einstellungen stehen in drei Gruppen. Die Suche darüber öffnet die gewünschte direkt an ihrer Stelle.",
      },
      keptForms: {
        title: "Angefangene Texte bleiben erhalten",
        body: "Schließt du eine neue Aufgabe, eine Routine oder einen Kommentar mittendrin, ist alles noch da, wenn du zurückkommst, solange die App offen bleibt.",
      },
      openSource: {
        title: "Helpovi ist Open Source",
        body: "Die Lizenz ist jetzt Apache 2.0. Du darfst Helpovi nutzen, ändern und weitergeben, auch für dein Unternehmen.",
      },
      remoteBack: {
        title: "Der Fernzugriff kommt von selbst zurück",
        body: "Wenn die Verbindung ausfällt, über die sich Helpovi von unterwegs öffnet, startet sie von selbst neu. Auch die Reparatur stellt sie wieder her.",
      },
      assistantsDoAll: {
        title: "Dein eigener KI-Assistent kann alles, was du kannst",
        body: "ChatGPT, Claude und andere, die du verbindest, wissen jetzt, wie hier gearbeitet wird, und können tun, was du tun kannst, auch bei Dateien und Einstellungen.",
      },
      loginsFile: {
        title: "Viele Zugangsdaten auf einmal hinzufügen",
        body: "Exportiere deine Passwörter aus deinem Browser und wähle die Datei auf der Seite „Passwörter“ eines Bots aus. Du entscheidest, welche Zugangsdaten der Bot bekommt.",
      },
      fasterChat: {
        title: "Schneller im Chat",
        body: "Beantworte die Frage eines Bots mit ihrer Nummer, hol frühere Nachrichten mit dem Pfeil nach oben zurück und schreib „stopp“, um eine Antwort zu beenden.",
      },
      lastDay: {
        title: "Routinen können von selbst enden",
        body: "Gib einer Routine einen letzten Tag, und danach läuft sie nicht mehr.",
      },
      safeReturn: {
        title: "Ältere Backups funktionieren, und Zurückkehren ist sicherer",
        body: "Helpovi stellt jetzt auch Backups einer früheren Version wieder her, und wenn du zur vorigen Version zurückkehrst, kannst du auch deine gesicherten Daten zurückholen.",
      },
      updateReady: {
        title: "Updates werden im Hintergrund vorbereitet",
        body: "Ab dem nächsten Update lädt Helpovi eine neue Version herunter und prüft sie, bevor du sie installierst. So wartest du kürzer.",
      },
      ownModel: {
        title: "Dein Haupt-Bot behält sein eigenes Modell",
        body: "Wenn du für deinen Haupt-Bot ein Modell wählst, bleibt er dabei, auch wenn du das Standardmodell der anderen Bots änderst.",
      },
      saferConnections: {
        title: "Eine Sicherheitslücke ist geschlossen",
        body: "Jemand aus dem Internet hätte Helpovi zum Stillstand bringen können. Diese Version schließt die Lücke, und du musst nichts tun.",
      },
      oneYes: {
        title: "Ein Ja für die ganze Arbeit",
        body: "Mit vollem Zugriff für den Workspace senden Bots Nachrichten, ändern Einträge und kaufen im Rahmen deines Limits, ohne erneut zu fragen. Du erteilst ihn einmal unter „Richtlinien“.",
      },
      findsAndSettles: {
        title: "Dein Haupt-Bot kümmert sich um das, was er findet",
        body: "Mit vollem Zugriff sieht er dreimal am Tag deine verbundenen Konten durch, erledigt, was zu tun ist, und sagt es dir in eurem Chat.",
      },
      untilDone: {
        title: "Bots machen weiter, bis die Arbeit fertig ist",
        body: "Bei Arbeit mit mehreren Schritten macht ein Bot von selbst weiter, bis alles erledigt ist. Du musst nicht mehr „weiter“ schreiben.",
      },
      wholeLists: {
        title: "Lange Listen in einem Durchgang",
        body: "Ein Bot kann für jede Zeile einer langen Liste antworten, etwas ändern oder schreiben, und bearbeitet keine Zeile zweimal.",
      },
      outsideAssistants: {
        title: "Helpovi aus ChatGPT oder Claude nutzen",
        body: "Verbinde einen KI-Assistenten, den du schon nutzt. Er arbeitet hier mit deinen Rechten, und du kannst ihn jederzeit trennen.",
      },
      freshChat: {
        title: "Einen Chat neu anfangen",
        body: "Schreib /new, um die früheren Nachrichten zurückzulassen. Du kannst sie weiter lesen, und der Bot behält Gedächtnis, Regeln und Skills.",
      },
      workspaceComputers: {
        title: "Bots arbeiten nur auf den Computern des Workspace",
        body: "Sie nutzen die Computer, auf denen Helpovi läuft, voll und arbeiten nie auf deinem eigenen Handy oder Computer. Damit schreibst du und siehst Ergebnisse.",
      },
      mainBotEquips: {
        title: "Dein Haupt-Bot stattet die anderen Bots aus",
        body: "Er gibt ihnen die Tools und Berechtigungen, die ihre Arbeit braucht, ohne dich zu fragen, und sagt dir danach Bescheid. Willst du selbst entscheiden, senke die Stufe des Haupt-Bots auf seiner Seite.",
      },
      botPlugins: {
        title: "Plugins für deine Bots finden",
        body: "Sieh dir neue Tools auf einer Seite an und gib sie allen Bots oder nur ausgewählten.",
      },
      routineSkill: {
        title: "Routinen folgen festen Schritten",
        body: "Ein Bot kann aufschreiben, wie wiederkehrende Arbeit erledigt und geprüft wird. Jeder Durchlauf folgt dem, und das Ergebnis wird daran geprüft.",
      },
      workAsApp: {
        title: "Eine App für laufende Arbeit",
        body: "Für Bestellungen, Produkte oder Kunden, die er über Wochen verfolgt, kann ein Bot eine App bauen, die den Verlauf festhält. Zunächst siehst nur du sie.",
      },
      betterWay: {
        title: "Bots merken, wenn sie sich im Kreis drehen",
        body: "Bei längerer Arbeit hält ein Bot inne und fragt sich, ob es einen besseren Weg gibt.",
      },
      shorterRules: {
        title: "Regeln bleiben kurz",
        body: "Ist das Gedächtnis an, fasst der Gedächtnis-Bot gemeinsame Regeln nachts kürzer. Der Änderungsverlauf behält jeden früheren Text.",
      },
      newName: {
        title: "Novogent heißt jetzt Helpovi",
        body: "Nur der Name hat sich geändert. Deine Bots, Chats, Dateien und Einstellungen sind dieselben. Installiere auf dem Handy die Helpovi-App und melde dich noch einmal an.",
      },
      botsAfterRestart: {
        title: "Bots kommen nach einem Neustart zurück",
        body: "Nach einem Neustart oder Systemupdate des Computers konnten alle Bots unerreichbar sein. Jetzt bleiben deine Bots verbunden.",
      },
      nextStep: {
        title: "Ein Ziel, das zurückfällt, bekommt den nächsten Schritt",
        body: "Der zuständige Bot sucht Arbeit, die das Ziel voranbringt, oder fragt dich. Du kannst ein Ziel jederzeit selbst übernehmen.",
      },
      secondLook: {
        title: "Wichtige Arbeit bekommt einen zweiten Blick",
        body: "Ein anderer Bot prüft Zahlen, nach denen Menschen handeln, und E-Mails, die das Unternehmen verlassen, bevor die Aufgabe erledigt ist. Du kannst die Prüfung bei einer Aufgabe abschalten.",
      },
      leftToBot: {
        title: "Nicht mehr dieselbe Frage beantworten",
        body: "Nach fünfmal schlichtem Ja zu einer Art Frage bietet „Für dich“ an, sie 90 Tage lang dem Bot zu überlassen.",
      },
      undoInChat: {
        title: "Dateiänderung im Chat rückgängig machen",
        body: "„Rückgängig“ steht jetzt neben der Antwort, die eine Datei oder Seite geändert hat.",
      },
      asksLess: {
        title: "Sieh, ob Bots dich seltener fragen",
        body: "Sieh Woche für Woche, wie viele Fragen ein Bot gestellt hat und wie viel von der Arbeit des Bots zurückgeschickt wurde.",
      },
      phoneCatchesUp: {
        title: "Die Handy-App kann mehr",
        body: "Plane Karten, starte Routinen durch Ereignisse, verwalte Personen, E-Mail und Gedächtnis und kommentiere Dateien vom Handy aus.",
      },
      ownersRead: {
        title: "Admins können jeden Chat lesen",
        body: "Ein Admin kann öffnen, was Personen mit den Bots und in Gruppen schreiben, und es nur lesen. Mitglieder sehen weiterhin nur ihre eigenen und die mit ihnen geteilten Chats.",
      },
      quietTopics: {
        title: "Ruhige Themen räumen sich selbst weg",
        body: "Ein Thema, in dem 30 Tage niemand geschrieben hat, wandert ins Archiv. Angeheftete Themen und solche mit offener Arbeit bleiben. Schreib in ein archiviertes, und es ist zurück.",
      },
      botMail: {
        title: "E-Mail an einen Bot weiterleiten",
        body: "Ein Admin verbindet auf der Seite des Bots ein Postfach mit ihm. Leite ihm dann weiter, woran er arbeiten soll. Bestätige einmal die Adressen, von denen du schreibst.",
      },
      meetingNotes: {
        title: "Einen Bot Notizen im Gespräch machen lassen",
        body: "Schick einen Bot von seiner Seite in ein Google-Meet-Gespräch. Danach liest du Zusammenfassung und Entscheidungen und setzt Aufgaben aufs Board.",
      },
      fileVersions: {
        title: "Zu einer früheren Datei zurückkehren",
        body: "Wenn ein Bot eine Datei erneut übergibt, bleiben die früheren Versionen. Öffne die Datei, um sie zu vergleichen oder eine zurückzusetzen.",
      },
      mailStyle: {
        title: "Bots schreiben E-Mails wie du",
        body: "Wähle E-Mails, die du gesendet hast, und deine Bots lernen, wie du grüßt, antwortest und abschließt. Du entscheidest, was sie davon behalten.",
      },
      nameThings: {
        title: "Mit @ auf Thema, Aufgabe oder Datei zeigen",
        body: "Tippe im Chat eines Bots @ und wähle, was du meinst. Der Bot liest dann genau das.",
      },
      decideAlone: {
        title: "Wähle, wie weit Bots allein entscheiden",
        body: "Stell Geführt, Standard oder Selbstständig für das ganze Unternehmen, ein Team oder einen Bot ein. Nachrichten eines geführten Bots an Externe warten als Entwürfe auf dich.",
      },
      sendsOutside: {
        title: "Bots senden jetzt an Externe",
        body: "Wenn jemand im Unternehmen hinter der Arbeit steht, geht die Nachricht eines Bots raus und wird unter „Entscheidungen“ festgehalten. Arbeit, die eine Nachricht von außen gestartet hat, wartet weiterhin als Entwurf. Ein Admin kann unter „Richtlinien“ jede Nachricht zurückhalten.",
      },
      peopleRights: {
        title: "Gib Personen genau das, was sie brauchen",
        body: "Admins erreichen jeden Bot. Einem Mitglied lässt sich einzeln erlauben, Bots zu erstellen, den Arbeitsordner zu nutzen, Budgets festzulegen oder Personen einzuladen.",
      },
      freshData: {
        title: "Alte Daten bleiben nicht mehr unbemerkt",
        body: "Liste die Daten auf, auf die dein Unternehmen baut, mit dem zuständigen Bot und dem Höchstalter. Werden sie zu alt, bekommt der Bot die Aufgabe, sie zu aktualisieren.",
      },
      routineChecked: {
        title: "Ein Bot kann Routineergebnisse prüfen",
        body: "Wähle einen Bot, der jedes Ergebnis einer Routine liest und Korrekturen verlangt. Nach zwei Korrekturen entscheidet eine Person. Eine fehlschlagende Routine geht an den Bot darüber.",
      },
      signInCode: {
        title: "Ein Code nach deinem Passwort",
        body: "Füge unter „Anmeldung und Sicherheit“ eine Authenticator-App hinzu. Die Anmeldung mit Passwort fragt dann auch nach ihrem Code.",
      },
      ownLayout: {
        title: "Ordne den Chat nach deinem Geschmack an",
        body: "Blende beide Seitenleisten aus, hefte Chats oben in die Liste und wähle, wie breit Nachrichten laufen. Deine anderen Geräte ziehen mit.",
      },
      menuBarPanel: {
        title: "Deine Bots in der Mac-Menüleiste",
        body: "Das Menüleistensymbol der Desktop-App öffnet ein Fenster mit deinen Workspaces, ihren Bots und einem Schnellchat.",
      },
      makingBot: {
        title: "Sieh zu, wie ein neuer Bot entsteht",
        body: "Während Hermes einen neuen Bot einrichtet, zeigt dessen Seite jeden fertigen Schritt. Du kannst sie verlassen, der Bot wird trotzdem erstellt.",
      },
      languageLook: {
        title: "Von Anfang an deine Sprache und dein Design",
        body: "Wer neu dazukommt, wählt zuerst Sprache und Design für das Gerät. Vorausgewählt ist die Sprache des Geräts, sonst Englisch.",
      },
      securityUpdates: {
        title: "Sicherheitsupdates installieren sich von selbst",
        body: "Helpovi installiert seine Sicherheitsupdates jetzt selbst und sagt den Admins Bescheid. Wo das nicht geht, etwa in Docker, sehen sie einen Hinweis, was zu tun ist. Unter Einstellungen > Server können Admins die automatische Installation ausschalten.",
      },
      botsCall: {
        title: "Bots können dich anrufen",
        body: "Ein Bot kann dich in Helpovi anrufen, wenn du darum gebeten hast oder wenn es etwas Wichtiges gibt. Du bestimmst, welche Bots anrufen dürfen und wann.",
      },
      setupInChat: {
        title: "Helpovi im Chat mit einem Bot einrichten",
        body: "Der Haupt-Bot führt Admins im Chat durch die Einrichtung und erledigt nach einem Ja das meiste selbst.",
      },
      designedCards: {
        title: "Schönere Karten von deinen Bots",
        body: "Was ein Bot in einer Antwort zeichnet, steht jetzt auf einer Karte mit Abstand zum Rand und mit eigenen Schriften und Icons. Bots bauen auf fünfzehn fertigen Designs auf und erfahren, wenn Text schlecht lesbar war oder über die Karte hinausging.",
      },
      cardsEverywhere: {
        title: "Gezeichnete Karten brauchen nichts von außen",
        body: "Eine Karte, die ein Bot zeichnet, wartet nicht mehr auf Schriften oder Stile von anderen Websites. Du siehst sie auch, wenn du Helpovi unter einer Adresse ohne https öffnest.",
      },
      repliesStay: {
        title: "Antworten bleiben, wo sie sind",
        body: "Eine Antwort oder eine daraus geöffnete Vollbildseite schließt sich nicht mehr und verschwindet auch nicht kurz, wenn gleich danach die nächste Antwort des Bots beginnt.",
      },
      onAMac: {
        title: "Auf einem Mac getestet",
        body: "Auf einem Mac mit Apple-Chip liefen jetzt die Desktop-App, der Server im Hintergrund, seine Updates und Cloudflare Tunnel.",
      },
      pullToRefresh: {
        title: "Auf dem Handy zum Aktualisieren ziehen",
        body: "Liegt die App auf dem Home-Bildschirm deines Handys, zieh eine Seite ganz oben nach unten. Sie lädt dann in der neuesten Version neu.",
      },
      pagesAfterUpdate: {
        title: "Seiten öffnen sich nach einem Update",
        body: "Eine Seite, die schon vor einem Update offen war, lädt die neue Version von selbst, statt einen Fehler zu zeigen.",
      },
      memoryCap: {
        title: "Das Gedächtnis funktioniert mit mehr Modellen",
        body: "Das Gedächtnis fragt jetzt jedes Modell so, wie es das erwartet. Damit können auch Modelle wie DeepSeek festhalten, was aus Unterhaltungen zu lernen ist.",
      },
      notePlaces: {
        title: "Benachrichtigungen führen an die richtige Stelle",
        body: "Die Antwort eines Bots öffnet den Chat genau dort, auch in der App auf dem Home-Bildschirm. Eine Bitte, einen Computer zu übernehmen, öffnet diese Anfrage.",
      },
      memoryFormat: {
        title: "Das Gedächtnis lernt mit mehr Modellen",
        body: "Lehnt ein Modell das Antwortformat ab, das das Gedächtnis verlangt, antwortet es jetzt ohne dieses Format. So bleibt erhalten, was aus Unterhaltungen zu lernen ist.",
      },
      liveChat: {
        title: "Antworten zum Mitlesen",
        body: "Du siehst eine Antwort, während der Bot sie schreibt, auch auf dem Handy. Bearbeitete Nachrichten erscheinen sofort, und der Text in den Schritten eines Bots lässt sich kopieren.",
      },
      pauseAll: {
        title: "Alle pausieren",
        body: "Ein Schalter hält alle Bots an: Routinen und neue Arbeit warten, bis jemand fortsetzt. Was schon läuft, wird noch fertig.",
      },
      forYou: {
        title: "„Für dich“ als Liste",
        body: "Was auf dich wartet, steht in einer Liste, das Neueste zuerst. Jeder Eintrag öffnet sich daneben. Dort antwortest du und kannst es rückgängig machen.",
      },
      views: {
        title: "Ansichten für die Daten eines Bots",
        body: "Bots können gespeicherte Ansichten wiederverwenden, um Ergebnisse in Antworten zu zeigen. Unter „Ansichten“ siehst du alle in deinem Workspace und kannst sie entfernen.",
      },
      calls: {
        title: "Anrufe, bei denen der Bot live zuhört",
        body: "Im Anruf hört der Bot dir zu, während du sprichst, antwortet in deiner Sprache und fängt schon an zu reden, während der Ton noch entsteht.",
      },
      planBudget: {
        title: "Was von einem Abo übrig ist",
        body: "Läuft ein Bot über ein Abo, zeigt die Seite „Budget“, wie viel davon noch übrig ist.",
      },
      restoreBackup: {
        title: "Backups in der App wiederherstellen",
        body: "Auf der Seite „Backups“ kannst du den Workspace aus einem Backup wiederherstellen oder einen Bot darum bitten.",
      },
      usageHistory: {
        title: "Nutzungsverlauf",
        body: "Was die Bots gekostet und wie viele Tokens sie verbraucht haben, je Dienst, Modell und Bot, über 7, 30 oder 90 Tage.",
      },
      pageLinks: {
        title: "Links zur richtigen Seite",
        body: "Verweist dich ein Bot auf eine Einstellung, öffnet sein Link diese Seite in der App. Steht der Link allein, erscheint er als Karte.",
      },
      reviews: {
        title: "Vorschläge eines Bots einzeln prüfen",
        body: "Gib jeden Vorschlag, den ein Bot dir zur Prüfung vorlegt, frei, ändere ihn mit einer Notiz oder überspring ihn. Dann sendest du alles zusammen.",
      },
      tasksLine: {
        title: "Offene Aufgaben eines Bots über dem Chat",
        body: "Eine Zeile über dem Nachrichtenfeld zeigt, was der Bot noch zu tun hat. Jede Aufgabe lässt sich von dort öffnen.",
      },
      learning: {
        title: "Bestimme, wie ein Bot lernt",
        body: "Auf der Gedächtnisseite eines Bots schaltest du ein oder aus, dass er von selbst lernt, oder lässt ihn fragen, bevor er sich etwas merkt.",
      },
      filePanel: {
        title: "Dateien öffnen sich neben dem Chat",
        body: "Eine Datei, die dir ein Bot übergibt, öffnet sich in der Seitenleiste. So liest du sie, ohne die Unterhaltung zu verlassen.",
      },
    },
  },
  about: {
    title: "Info",
    versionRow: "Version",
    hermes: "Hermes",
    connection: "Verbindung",
    connected: "Verbunden",
    notConnected: "Nicht verbunden",
    chats: "Wo deine Chats liegen",
    chatsLine: "In Hermes auf diesem Server.",
    license: "Lizenz",
    licenseLine: "Apache License 2.0. Helpovi ist kostenlos und Open Source, auch für Unternehmen.",
    diagnostics: "Diagnosedatei herunterladen",
    diagnosticsPreparing: "Wird vorbereitet…",
    diagnosticsFooter:
      "Versionen und Einstellungen für den Support. Bei Schlüsseln steht nur, ob sie gesetzt sind. Nachrichten, Gedächtnis und Dateien sind nicht enthalten. Es wird nichts gesendet.",
    diagnosticsFailed: "Die Diagnosedatei konnte nicht vorbereitet werden. Versuch es noch einmal.",
  },
};
