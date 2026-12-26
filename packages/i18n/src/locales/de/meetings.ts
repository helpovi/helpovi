import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Notizen für {{company}}",
  notice:
    "Hallo, ich bin ein KI-Assistent von {{company}} und mache in diesem Gespräch Notizen für die Person, die mich darum gebeten hat. Ich lese die Untertitel von Google mit und nehme weder Ton noch Bild auf. Wenn keine Notizen gemacht werden sollen, entfernt mich aus dem Gespräch.",
  title: "Gesprächsnotizen",
  untitled: "Google-Meet-Gespräch",
  intro:
    "Schick {{name}} in ein Google-Meet-Gespräch, das du startest oder zu dem du eingeladen bist. Danach hast du hier eine Zusammenfassung, die Entscheidungen und die Aufgaben.",
  loadError: "Deine Gespräche konnten nicht geladen werden.",
  setUp: {
    title: "{{name}} für Gespräche vorbereiten",
    body: "{{name}} braucht dafür die Google-Meet-Erweiterung für Hermes Agent und einen eigenen Browser. Der Download dauert ein paar Minuten und kostet nichts.",
    action: "Einrichten",
    working:
      "Gespräche werden vorbereitet. Das dauert ein paar Minuten, du kannst diese Seite verlassen.",
    failed:
      "Die Einrichtung wurde nicht abgeschlossen. Prüfe, ob der Server eine Verbindung und freien Platz hat, und versuch es noch einmal.",
    failedStart: "Die Einrichtung konnte nicht gestartet werden.",
    owner: "Ein Admin muss das zuerst einrichten. Es braucht einen Druck auf dieser Seite.",
  },
  unfit: {
    title: "{{name}} kann hier an keinen Gesprächen teilnehmen",
    body: "Der Computer oder die Version der Google-Meet-Erweiterung darauf passt dafür nicht. Ein Update von Novogent bringt das vielleicht zurück.",
  },
  away: "Der Computer von {{name}} antwortet gerade nicht, deshalb ist keine Teilnahme an einem Gespräch möglich.",
  noRight:
    "Du kannst hier deine Notizen lesen. Um {{name}} in ein Gespräch zu schicken, brauchst du das Recht, dem Bot Arbeit zu geben.",
  start: {
    title: "Notizen in einem Gespräch machen",
    link: "Google-Meet-Link",
    linkHint: "Ein Gespräch zur Zeit, etwa meet.google.com/abc-defg-hij",
    language: "Sprache im Gespräch",
    action: "Notizen machen",
    failed: "{{name}} konnte nicht in das Gespräch geschickt werden. Versuch es noch einmal.",
    refused: {
      link: "Das ist nicht der Link eines Google-Meet-Gesprächs. Kopiere ihn aus der Einladung oder aus dem Gespräch selbst.",
      busy: "Ein Bot ist hier schon für jemanden in einem Gespräch. Notizen werden immer nur in einem Gespräch gemacht.",
      held: "{{name}} ist pausiert oder das Budget für den Monat ist aufgebraucht.",
      notReady:
        "{{name}} ist noch nicht für Gespräche bereit. Sieh in einem Moment noch einmal auf diese Seite.",
    },
  },
  upcoming: {
    title: "Aus deinem Kalender",
    footer: "Gespräche der nächsten 24 Stunden. Wähle eines und drücke dann auf „Notizen machen“.",
    none: "Kein Google-Meet-Gespräch in den nächsten 24 Stunden.",
    failed: "Dein Kalender konnte nicht gelesen werden.",
    connect: "Google Kalender verbinden",
    connectNote: "Dann wählst du hier ein Gespräch, statt seinen Link einzufügen.",
  },
  facts: {
    title: "Bevor du startest",
    notice:
      "{{name}} schreibt zuerst in den Gesprächschat, dass Notizen gemacht werden. Geht das nicht, verlässt {{name}} das Gespräch und macht keine.",
    enters:
      "Der Beitritt erfolgt unter einem Namen, der sagt, dass Notizen gemacht werden, und jemand im Gespräch muss ihn hereinlassen. Nach {{minutes}} Minuten vor der Tür geht der Bot wieder.",
    server:
      "Google Meet weist einen Server in einem Rechenzentrum möglicherweise ab. Wenn das passiert, siehst du es hier.",
    source:
      "Die Notizen stammen aus den Untertiteln von Google, deshalb kann ein Name oder eine Zahl falsch sein. Ton und Bild werden nicht aufgenommen.",
    kept: "Der Wortlaut des Gesprächs wird {{days}} Tage nur für dich behalten und dann gelöscht. Der KI-Dienst von {{name}} liest ihn einmal, um die Notizen zu schreiben.",
  },
  list: {
    title: "Deine Gespräche",
    footer:
      "Nur du siehst sie. Die Notizen bleiben, bis du sie löschst oder der Bot endgültig gelöscht wird.",
    empty: "Noch keine Gespräche.",
  },
  stage: {
    starting: "Tritt dem Gespräch bei",
    waiting: "Wartet auf Einlass",
    joined: "Informiert die Teilnehmenden",
    noting: "Macht Notizen",
    notingFor_one: "Macht seit {{count}} Minute Notizen",
    notingFor_other: "Macht seit {{count}} Minuten Notizen",
    writing: "Notizen werden geschrieben",
    done: "Die Notizen sind fertig",
    failed: "Die Notizen wurden nicht geschrieben",
    empty: "Niemand hat gesprochen, deshalb gibt es keine Notizen",
    ended: "Beendet",
  },
  hint: {
    waiting:
      "Lass den Bot aus dem Gespräch herein. Sein Name dort sagt, dass Notizen gemacht werden.",
    captions:
      "Die Untertitel von Google haben sich nicht eingeschaltet, deshalb wird noch nichts festgehalten.",
    language: "Die Untertitel von Google bleiben in einer anderen Sprache als der gewählten.",
  },
  reason: {
    nobody:
      "Niemand hat {{name}} innerhalb von {{minutes}} Minuten hereingelassen, deshalb ist der Bot gegangen.",
    refused:
      "Google Meet oder die einladende Person hat {{name}} abgewiesen. Das kann passieren, wenn der Computer ein Server in einem Rechenzentrum ist.",
    notice:
      "{{name}} konnte nicht in den Gesprächschat schreiben und ist deshalb gegangen, ohne Notizen zu machen.",
    over: "Alle haben das Gespräch verlassen.",
    left: "{{name}} hat das Gespräch vor dem Ende verlassen.",
    removed: "Jemand hat {{name}} aus dem Gespräch entfernt.",
    long: "{{name}} hat das Gespräch nach {{hours}} Stunden verlassen, länger bleibt der Bot nicht.",
    unfit:
      "Die Google-Meet-Erweiterung hat sich geändert, und {{name}} kann sich nicht mehr ankündigen. Kein Beitritt.",
    failed: "Die Verbindung zum Gespräch ging verloren.",
  },
  trouble: {
    held: "{{name}} ist pausiert oder das Budget für den Monat ist aufgebraucht. Der Wortlaut ist gespeichert, du kannst es noch einmal versuchen.",
    signedOut:
      "Der KI-Dienst von {{name}} hat dafür keine Anmeldung. Der Wortlaut ist gespeichert, du kannst es noch einmal versuchen.",
    model:
      "Der KI-Dienst von {{name}} hat keine brauchbare Antwort gegeben. Versuch es noch einmal.",
    interrupted: "Der Computer von {{name}} hat nicht geantwortet. Versuch es noch einmal.",
  },
  leave: "Jetzt verlassen",
  leaveFailed:
    "Die Nachricht ist nicht bei {{name}} angekommen. Entferne den Bot selbst aus dem Gespräch, wenn er bleibt.",
  open: "Notizen öffnen",
  close: "Schließen",
  again: "Notizen schreiben",
  againFailed: "Das Schreiben konnte nicht gestartet werden. Versuch es noch einmal.",
  loadOne: "Dieses Gespräch konnte nicht geladen werden.",
  gone: "Dieses Gespräch ist nicht mehr hier.",
  summary: "Zusammenfassung",
  decisions: "Entscheidungen",
  tasks: {
    title: "Aufgaben",
    footer:
      "Eine Karte auf dem Board sehen alle, die dort arbeiten. Sie zeigt, wer die Aufgabe übernommen hat.",
    nobody: "Niemand genannt",
    outside: "{{who}}, nicht in diesem Workspace",
    add: "Karte hinzufügen",
    added: "Auf dem Board",
    all_one: "{{count}} Karte hinzufügen",
    all_other: "{{count}} Karten hinzufügen",
    failed: "Die Karte konnte nicht hinzugefügt werden. Versuch es noch einmal.",
  },
  card: {
    who: "Übernommen von {{name}}",
    when: "Wann: {{when}}",
    from: "Aus den Gesprächsnotizen: {{title}}",
  },
  words: {
    title: "Gesagtes",
    footer: "Bis {{date}} nur für dich aufbewahrt. Ein vorher erstelltes Backup enthält es noch.",
    forget: "Wortlaut löschen",
    ask: "Gesagtes löschen?",
    body: "Die Notizen bleiben. Danach können sie nicht neu geschrieben werden.",
    failed: "Der Wortlaut konnte nicht gelöscht werden.",
  },
  delete: {
    action: "Gespräch löschen",
    ask: "Dieses Gespräch löschen?",
    body: "Notizen und Wortlaut sind dann endgültig weg. Hinzugefügte Karten bleiben.",
    failed: "Das Gespräch konnte nicht gelöscht werden.",
    done: "Gespräch gelöscht",
  },
};
