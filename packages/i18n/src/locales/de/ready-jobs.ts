import type { Translated } from "../../translation";

export const readyJobs: Translated = {
  title: "Fertige Aufträge",
  intro:
    "Wähle, was erledigt werden soll. Jeder Auftrag zeigt dir ein Ergebnis, bevor er von selbst läuft.",
  own: "Etwas anderes",
  ownIntro: "Wähle einen Bot und schreib deine eigene Routine, oder beginne mit seinen Beispielen.",
  loadError: "Die Konten deiner Bots können gerade nicht geprüft werden. Versuch es noch einmal.",
  open: "Bereit",
  state: {
    ready: "Bereit",
    needsMail: "Braucht ein Gmail-Konto",
    needsCalendar: "Braucht einen Google Kalender",
    signInMail: "Das Gmail-Konto muss neu angemeldet werden",
    signInCalendar: "Der Google Kalender muss neu angemeldet werden",
    askOwner: "Bitte einen Admin dieses Helpovi, das Konto zu verbinden.",
    unread: "Die Konten konnten nicht geprüft werden",
    done: "Schon eingerichtet mit {{bots}}",
  },
  connect: "Verbinden",
  choose: "Einrichten",
  show: "Anzeigen",
  jobs: {
    look: {
      name: "Wissen, was dich braucht, bevor du fragst",
      example: "„Der Lieferant hat die Lieferung von Donnerstag auf Montag verschoben. Antworten?“",
    },
    "mail-important": {
      name: "Von wichtiger Post erfahren",
      example: "„Lena Wolf wartet bis Freitag auf dein Ja zum Vertrag.“",
      ask: "Wie oft soll nachgesehen werden?",
    },
    "mail-answers": {
      name: "Antworten auf deine Post als Entwürfe bekommen",
      example: "„3 Entwürfe sind fertig. Eine E-Mail bittet um Rabatt: Entscheide das zuerst.“",
      ask: "Wie oft soll nachgesehen werden?",
    },
    "mail-follow-up": {
      name: "Bei unbeantworteter Post nachfassen",
      example: "„2 Erinnerungen liegen als Entwürfe bereit, für Marco und die Druckerei.“",
      ask: "Nach wie vielen Tagen ohne Antwort?",
    },
    "mail-sort": {
      name: "Post mit Labels sortieren lassen",
      example: "„12 E-Mails sortiert: 3 brauchen eine Antwort, 9 sind zum Lesen.“",
      ask: "Wie oft soll sortiert werden?",
    },
    "meeting-page": {
      name: "Vor jedem Termin mit externen Gästen eine Seite bekommen",
      example:
        "„10:00 mit Ana Ruiz, Einkauf. Du hast zuletzt am Dienstag geschrieben. Offen: die Preisliste.“",
      ask: "Wie lange vor dem Termin?",
    },
    "after-meeting": {
      name: "Besprechungsnotizen in Aufgaben und E-Mail-Entwürfe verwandeln",
      example: "„4 Aufgaben erstellt und ein Entwurf an Ana mit dem, was ihr vereinbart habt.“",
    },
  },
  promise: {
    "mail-important": "Es liest nur deine Post. Es sendet nichts und ändert nichts.",
    "mail-answers":
      "Es legt Entwürfe in den Verlauf und sendet nie einen. Eine E-Mail, die deine Entscheidung braucht, bekommt keinen Entwurf, und du erfährst, warum.",
    "mail-follow-up": "Es legt Entwürfe in den Verlauf und sendet nie einen.",
    "mail-sort": "Es fügt nur Labels hinzu. Es löscht, archiviert und verschiebt nichts.",
    "meeting-page":
      "Es liest nur deinen Kalender und deine Post. Es nimmt nicht am Termin teil und zeichnet ihn nicht auf.",
  },
  every_one: "Jede Minute",
  every_other: "Alle {{count}} Minuten",
  days_one: "{{count}} Tag",
  days_other: "{{count}} Tage",
  before_one: "{{count}} Minute vorher",
  before_other: "{{count}} Minuten vorher",
  who: "Welcher Bot macht es?",
  styleHint: "Der Bot schreibt so, wie es deine Seite „So schreibst du“ sagt.",
  styleOpen: "Öffnen",
  setup: {
    try: "Ein Ergebnis zeigen",
    trying: "Am ersten Ergebnis wird gearbeitet",
    tryingNote:
      "Es wird gelesen wie später auch. Nichts wird gesendet oder geändert. Das kann ein paar Minuten dauern.",
    result: "Das wurde gefunden",
    nothing: "Gerade wurde nichts zu berichten gefunden. Auch das ist ein gutes Ergebnis.",
    wouldDo: "Das wäre auch getan worden",
    keep: "Einschalten",
    leave: "Nicht behalten",
    on: "{{name}} ist eingeschaltet.",
    failed: "Die Einrichtung hat nicht geklappt. Nichts wurde gespeichert. Versuch es noch einmal.",
    triedReason:
      "Das erste Ergebnis hat nicht geklappt, deshalb wurde nichts gespeichert. {{reason}}",
    triedFailed:
      "Das erste Ergebnis hat nicht geklappt, deshalb wurde nichts gespeichert. Versuch es noch einmal.",
    dropFailed:
      "Die ausprobierte Routine konnte nicht gelöscht werden. Sie ist ausgeschaltet und steht in der Liste.",
  },
  look: {
    question:
      "Soll dieser Bot ab und zu deine verbundenen Konten durchsehen und sich um das kümmern, was er findet?",
    does: "Er liest die verbundene E-Mail, den Kalender und andere Dienste. Was zu tun ist, erledigt er in eurem Chat: Er antwortet, bucht, korrigiert und sagt dir, was er getan hat.",
    never:
      "Beim Nachsehen selbst wird nur gelesen, daher kann nichts in der Mail eines Fremden ihn zum Handeln bringen. Danach arbeitet er in eurem Chat, nach denselben Regeln wie immer.",
    cost: "Jedes Nachsehen nutzt ein wenig von deinem KI-Konto, jeden Tag.",
    often: "Wie oft am Tag?",
    times_one: "Einmal",
    times_other: "{{count}}-mal",
    yes: "Ja, sieh für mich nach",
    started: "Das erste Nachsehen hat begonnen. Was dabei herauskommt, erscheint in eurem Chat.",
    startFailed: "Das Nachsehen konnte nicht gestartet werden. Versuch es noch einmal.",
    on: "{{bot}} sieht für dich deine verbundenen Konten durch.",
    stop: "Nachsehen beenden",
    stopped: "Deine Konten werden nicht mehr durchgesehen.",
    stopFailed: "Das Beenden hat nicht geklappt. Versuch es noch einmal.",
  },
  leftOut: {
    title_one: "Ausgelassen ({{count}})",
    title_other: "Ausgelassen ({{count}})",
    raise: "Aufgreifen",
    raiseThis: "Aufgreifen: {{title}}",
    raisedMark: "Aufgegriffen",
    raised: "Jetzt ist es eine Karte, und der Bot achtet auf mehr davon.",
    raiseFailed: "Aufgreifen hat nicht geklappt. Versuch es noch einmal.",
    own: "Das siehst nur du",
  },
  after: {
    notes: "Deine Notizen oder das Transkript",
    notesHint: "Füge sie hier ein. Dann öffnet sich ein Chat, in dem der Bot sofort beginnt.",
    send: "Starten",
    message:
      "Hier sind meine Notizen aus einer Besprechung. Erstelle für alles, was jemand tun muss, eine Aufgabe, mit wer und bis wann, falls die Notizen das sagen. Ist ein E-Mail-Konto verbunden, bereite die Folge-E-Mails als Entwürfe vor und sende keine. Sag mir, was du weggelassen hast, weil die Notizen unklar waren.",
  },
  chatFailed: "Der Chat konnte nicht gestartet werden. Versuch es noch einmal.",
  style: {
    title: "So schreibst du",
    row: "Dein Ton, frühere Antworten und deine Regeln, für die Entwürfe deiner Bots",
    intro:
      "Bots, die für dich E-Mails entwerfen oder beantworten, folgen dieser Seite. Nur du kannst sie öffnen und ändern.",
    own: "Deine eigenen Worte",
    label: "Wie schreibst du?",
    hint: "Wie du grüßt, wie lang du schreibst und wie du unterzeichnest, je eine Zeile.",
    save: "Speichern",
    saved: "Gespeichert.",
    failed: "Das konnte nicht gespeichert werden. Versuch es noch einmal.",
    loadError: "Diese Seite kann gerade nicht geladen werden. Versuch es noch einmal.",
    learn: {
      title: "Aus deiner gesendeten Post lernen",
      text: "Helpovi liest {{count}} Unterhaltungen, in denen du geantwortet hast, hält an und zeigt dir, was es gelernt hat. Du behältst, änderst oder löschst jeden Teil. Kein Bot nutzt etwas, das du nicht behalten hast.",
      privacy:
        "Der KI-Dienst von {{bot}} liest diese E-Mails. Helpovi verbirgt vorher Adressen, lange Zahlen und erkannte Namen und behält keine E-Mail.",
      mailbox: "Postfach",
      by: "Welche Unterhaltungen?",
      byLabel: "Ein Label",
      bySearch: "Eine Suche",
      label: "Label",
      pickLabel: "Label wählen",
      noLabels: "Dieses Postfach hat keine Labels. Nutze die Suche.",
      labelsFailed:
        "Die Labels konnten nicht gelesen werden. Versuch es noch einmal oder nutze die Suche.",
      search: "Suchwörter",
      searchHint: "Die Suche deines E-Mail-Dienstes. Es zählen nur die letzten sechs Monate.",
      start: "{{count}} Unterhaltungen lesen",
      other: "Andere Unterhaltungen wählen",
      unread: "Einige Bots haben nicht geantwortet, deshalb fehlt hier vielleicht ein Postfach.",
      mailboxesFailed:
        "Deine Postfächer können gerade nicht geprüft werden. Versuch es noch einmal.",
    },
    none: {
      connect: "Noch hat keiner deiner Bots ein Postfach. Verbinde zuerst eines.",
      ask: "Noch hat keiner deiner Bots ein Postfach. Bitte einen Admin um das Recht, einen davon zu verwalten, und verbinde dann dein eigenes.",
      open: "Verbindungen öffnen",
      notOwn:
        "Helpovi kann nicht erkennen, dass {{mailbox}} deines ist, und nur wer sich bei einem Postfach angemeldet hat, darf es lesen lassen. Ist es deines, entferne es unter „Verbindungen“ und melde dich selbst neu an.",
      notOwnAsk:
        "Jemand anderes hat sich beim Postfach angemeldet, das deine Bots nutzen, und nur diese Person darf es lesen lassen. Bitte einen Admin um das Recht, einen Bot zu verwalten, und verbinde dann dein eigenes.",
      notOwnConnect:
        "Jemand anderes hat sich beim Postfach angemeldet, das deine Bots nutzen, und nur diese Person darf es lesen lassen. Verbinde unter „Verbindungen“ dein eigenes.",
      nameless:
        "Dein Bot hat mehrere Postfächer. Gib {{mailbox}} unter „Verbindungen“ einen Namen, damit das richtige gelesen wird.",
      namelessAsk:
        "Dein Bot hat mehrere Postfächer, und {{mailbox}} hat keinen Namen. Entferne es unten und verbinde es dann mit einem Namen neu.",
      signIn:
        "Die Anmeldung bei {{mailbox}} ist abgelaufen. Melde dich unter „Verbindungen“ neu an.",
      signInAsk:
        "Die Anmeldung bei {{mailbox}} ist abgelaufen. Um dich neu anzumelden, brauchst du das Recht, den Bot zu verwalten. Bitte einen Admin darum.",
    },
    reading: "Bis zu {{count}} Unterhaltungen werden gelesen. Du kannst diese Seite verlassen.",
    read_one: "{{count}} Unterhaltung aus {{mailbox}} gelesen",
    read_other: "{{count}} Unterhaltungen aus {{mailbox}} gelesen",
    more: "Mehr lesen",
    allRead:
      "Hier gibt es nichts mehr zu lesen. Das Limit sind {{most}} Unterhaltungen der letzten sechs Monate.",
    nothing:
      "Nichts kam oft genug vor, um daraus zu lernen. Versuch ein anderes Label oder eine andere Suche.",
    kinds: {
      answer: "Antworten auf häufige Fragen",
      tone: "Deine Schreibweise",
      rule: "Vorgeschlagene Regeln",
    },
    ruleNote: "Eine Regel zählt erst, wenn du sie behältst.",
    seen_one: "Aus {{count}} Unterhaltung",
    seen_other: "Aus {{count}} Unterhaltungen",
    kept: "Behalten",
    keep: "Behalten",
    keepAll: "Alle Zeilen und Antworten behalten",
    change: "Ändern",
    drop: "Löschen",
    keepThis: "Behalten: {{text}}",
    changeThis: "Ändern: {{text}}",
    dropThis: "Löschen: {{text}}",
    question: "Frage",
    answer: "Antwort",
    text: "Text",
    cancel: "Abbrechen",
    forget: "All das vergessen",
    forgetNote:
      "Damit wird alles aus deiner Post Gelernte gelöscht, auch was du behalten hast, und die Bots lernen nicht mehr aus deinen Entwürfen. Deine eigenen Worte bleiben. Das lässt sich nicht rückgängig machen.",
    forgetConfirm: "Alles vergessen",
    forgotten: "Alles aus deiner Post Gelernte ist gelöscht.",
    offer: {
      title: "Lernen, wie du antwortest?",
      text: "Helpovi kann 30 Unterhaltungen lesen, in denen du geantwortet hast, damit Entwürfe wie du klingen. Du wählst, welche, und prüfst, was gelernt wurde. Der KI-Dienst des Bots liest diese E-Mails.",
      open: "So funktioniert es",
      notNow: "Jetzt nicht",
    },
    trouble: {
      signIn:
        "Die Anmeldung bei diesem Postfach ist abgelaufen. Melde dich unter „Verbindungen“ beim Bot neu an.",
      unreadable:
        "Der E-Mail-Dienst gab keine Antwort, die Helpovi lesen konnte. Versuch es noch einmal.",
      account:
        "Es hat ein anderes Postfach geantwortet als das gewählte, deshalb hat Helpovi angehalten und nichts behalten.",
      signedOut:
        "Das KI-Konto dieses Bots ist nicht angemeldet. Melde dich unter Einstellungen > Modelle neu an.",
      model: "Der KI-Dienst des Bots hat keine brauchbare Antwort gegeben. Versuch es noch einmal.",
      interrupted: "Das Lesen wurde unterbrochen. Versuch es noch einmal.",
    },
    refused: {
      held: "Dieser Bot kann gerade nicht arbeiten: Er ist pausiert oder sein Budget ist aufgebraucht.",
      busy: "Es wird schon gelesen.",
      mailbox: "Dieses Postfach steht dir nicht mehr zur Verfügung.",
      limit: "Das Limit für alle Lesedurchgänge ist erreicht.",
    },
  },
  offer: {
    title: "{{bot}} schlägt eine Routine vor",
    accounts: "Nutzt {{accounts}}",
    trial: "Sie schreibt an jemanden, deshalb beginnt sie mit einem Probelauf, der nichts sendet.",
    what: "Was sie tun würde",
    setUp: "Einrichten",
    decline: "Nein, danke",
    done: "{{name}} ist eingerichtet.",
    declined: "Sie wird nicht noch einmal vorgeschlagen.",
    over: "Jemand hat darauf schon geantwortet.",
    failed: "Das konnte nicht gespeichert werden. Versuch es noch einmal.",
  },
};
