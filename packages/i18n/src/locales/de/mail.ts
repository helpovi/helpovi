import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "E-Mail-Adresse",
  open: "E-Mail-Adresse von {{name}}",
  none: "Noch keine",
  intro:
    "Leite eine E-Mail an {{name}} weiter, schreib darüber, was du willst, und die Antwort kommt im selben E-Mail-Verlauf zurück, nur an dich. Die Arbeit findest du auch hier in der App.",
  loadError: "Die E-Mail-Adresse konnte nicht geladen werden.",
  notSetUp: {
    title: "{{name}} hat noch keine E-Mail-Adresse",
    body: "Ein Admin kann eine mit einem Postfach einrichten, das du schon hast.",
  },
  address: {
    copy: "Adresse kopieren",
    copied: "Kopiert",
    contact: "Als Kontakt speichern",
    looked: "Geprüft: {{when}}",
    soon: "Das Postfach wird innerhalb einer Minute geprüft.",
    behind: "Postfach: {{mailbox}}",
  },
  mine: {
    counts: "E-Mails, die du von {{addresses}} sendest, starten Arbeit.",
    none: "Noch startet keine deiner E-Mails Arbeit. Bestätige zuerst die Adresse, von der du schreibst.",
    open: "Deine E-Mail-Adressen",
  },
  trouble: {
    signIn:
      "Das Postfach nimmt das Passwort nicht mehr an. E-Mails warten dort, bis du ein neues eingibst.",
    unreachable: "Das Postfach ist gerade nicht erreichbar. E-Mails warten dort.",
    channel:
      "Dieser Bot beantwortet E-Mails jetzt als Messenger. Schalte E-Mail dort aus oder entferne diese Adresse.",
    missing: "Die Anmeldung des Postfachs ist weg. Richte die Adresse neu ein.",
  },
  setUp: {
    title: "Vorhandenes Postfach nutzen",
    change: "Postfach ändern",
    note: "Nimm eines, das diesem Bot gehört, etwa ein neues Postfach, das du dafür eröffnet hast. {{name}} liest nur neue E-Mails an diese Adresse und lässt den Rest in Ruhe.",
    mailbox: "Postfach",
    mailboxHint: "Die Adresse, mit der du dich dort anmeldest",
    invalid: "Schreib eine ganze Adresse, etwa ada@company.com.",
    password: "Passwort dazu",
    passwordHint:
      "Gmail, iCloud, Yahoo und die meisten Dienste mit Bestätigung in zwei Schritten wollen hier ein App-Passwort. Du erstellst es in den Sicherheitseinstellungen des Postfachs.",
    imap: "Server für eingehende E-Mails (IMAP)",
    smtp: "Server für ausgehende E-Mails (SMTP)",
    serverHint: "Dein E-Mail-Dienst nennt beide auf seinen Hilfeseiten.",
    other: "Andere schreiben an eine andere Adresse",
    otherHint:
      "Nur wenn E-Mails an diese Adresse in diesem Postfach ankommen, etwa eine Weiterleitungsadresse deiner eigenen Domain. Lass es sonst leer.",
    submit: "Einrichten",
    working: "Anmeldung am Postfach läuft. Das kann eine Minute dauern.",
    done: "{{name}} hat jetzt eine E-Mail-Adresse.",
    failed: "Die Einrichtung hat nicht geklappt. Versuch es noch einmal.",
  },
  refused: {
    signIn: "Das Postfach hat diese Adresse und dieses Passwort nicht angenommen.",
    unreachable: "Der E-Mail-Server hat nicht geantwortet. Prüfe die Namen der beiden Server.",
    channel:
      "Ein Bot beantwortet dieses Postfach schon als Messenger. Schalte dort zuerst E-Mail aus.",
    missing: "Die Anmeldung konnte nicht gespeichert werden. Versuch es noch einmal.",
    receiver:
      "Dieses Postfach zeigt noch nicht, wer eine E-Mail wirklich gesendet hat, sodass ein Fälscher dem Bot Arbeit geben könnte. Sende ihm mindestens drei E-Mails von zwei verschiedenen E-Mail-Diensten und versuch es dann noch einmal. Bleibt es so, nimm ein Postfach eines anderen Dienstes.",
    taken: "Ein anderer Bot bekommt diese E-Mails schon. Wähle eine andere Adresse.",
  },
  turnOff: {
    action: "Adresse entfernen",
    title: "Adresse entfernen?",
    body: "{{name}} liest und beantwortet dann keine E-Mails mehr, und das Passwort des Postfachs wird hier entfernt. Das Postfach behält seine E-Mails.",
    confirm: "Entfernen",
    done: "Die Adresse ist entfernt.",
    failed: "Entfernen hat nicht geklappt. Versuch es noch einmal.",
  },
  others: {
    title: "E-Mails von anderen",
    note: "Diese E-Mails haben nichts gestartet, und niemand hat eine Antwort bekommen. Sie stehen 30 Tage lang hier.",
    empty: "Sonst kam keine E-Mail an.",
    loadError: "Die übrigen E-Mails konnten nicht geladen werden.",
    noSubject: "Kein Betreff",
    reason: {
      unknown: "Niemand hier hat diese Adresse bestätigt",
      automated: "Von einer Maschine gesendet, etwa eine Abwesenheitsnotiz",
      unproven: "Der Absender ließ sich nicht prüfen",
      rights: "Diese Person darf dem Bot keine Arbeit geben",
      large: "Größer als {{size}} MB",
      many: "Mehr als {{count}} E-Mails von dieser Person in einer Stunde",
    },
    add: "Absender hinzufügen",
    addTitle: "Wessen Adresse ist das?",
    addNote:
      "{{address}} bekommt eine E-Mail mit einem Link. Sobald diese Person ihn hier angemeldet öffnet, starten E-Mails von dort Arbeit. Diese E-Mail wird nicht bearbeitet, bitte also um erneutes Senden.",
    person: "Person",
    choose: "Person wählen",
    send: "Link senden",
    sent: "Der Link ist unterwegs an {{address}}.",
    delete: "Löschen",
    deleteLabel: "E-Mail „{{subject}}“ löschen",
    deleted: "In den Papierkorb des Postfachs verschoben.",
    onlyHere: "Von dieser Liste genommen. Die E-Mail selbst ist noch im Postfach.",
    deleteFailed: "Löschen hat nicht geklappt. Versuch es noch einmal.",
  },
  my: {
    title: "Deine E-Mail-Adressen",
    row: "E-Mails, die du einem Bot von einer dieser Adressen sendest, starten Arbeit",
    intro:
      "Ein Bot mit E-Mail-Adresse bearbeitet, was du ihm weiterleitest. Er hält eine E-Mail nur dann für deine, wenn sie von einer hier bestätigten Adresse kommt. Der Inhalt bleibt dann in deinem Chat, und Absender und Betreff werden 90 Tage lang gespeichert, damit deine nächste E-Mail im selben Verlauf dort weitergeht.",
    loadError: "Deine Adressen konnten nicht geladen werden.",
    empty: "Du hast noch keine Adresse bestätigt.",
    confirmed: "Bestätigt",
    waiting: "Wartet darauf, dass du den Link öffnest",
    remove: "Entfernen",
    removeLabel: "{{address}} entfernen",
    removed: "{{address}} startet keine Arbeit mehr.",
    removeFailed: "Entfernen hat nicht geklappt. Versuch es noch einmal.",
    label: "Adresse hinzufügen",
    hint: "Du bekommst eine E-Mail mit einem Link, der einen Tag gilt.",
    add: "Link senden",
    sent: "Der Link ist unterwegs an {{address}}.",
    again: "Erneut senden",
    confirmTitle: "Bestätige deine Adresse",
    confirmBody:
      "E-Mails von der Adresse, an die dieser Link ging, starten Arbeit in deinem Namen. Bestätige sie nur, wenn du um diesen Link gebeten hast oder ein Admin ihn für dich gesendet hat.",
    confirm: "Bestätigen",
    done: "E-Mails von {{address}} starten jetzt Arbeit.",
    expired:
      "Dieser Link ist zu alt, wurde schon benutzt oder an das Konto einer anderen Person gesendet. Fordere unten einen neuen an.",
    confirmFailed: "Bestätigen hat nicht geklappt. Versuch es noch einmal.",
  },
  link: {
    noMailbox:
      "Noch hat kein Bot, dem du schreiben kannst, eine E-Mail-Adresse, deshalb kann nichts den Link senden.",
    tooMany:
      "Das sind vorerst zu viele Adressen oder Links. Versuch es in einer Stunde noch einmal oder entferne eine.",
    taken: "Diese Adresse ist schon für ein Konto bestätigt.",
    unsent:
      "Die E-Mail konnte nicht gesendet werden. Prüfe die Adresse und versuch es noch einmal.",
    failed: "Der Link konnte nicht gesendet werden. Versuch es noch einmal.",
  },
  notice: {
    list: "E-Mails in deinem Namen",
    title: {
      unproven: "Eine E-Mail in deinem Namen kam an und ließ sich nicht prüfen",
      unknown: "Eine E-Mail in deinem Namen hat nichts gestartet",
      automated: "Eine automatische E-Mail in deinem Namen hat nichts gestartet",
      rights: "Du kannst {{name}} keine Arbeit per E-Mail geben",
      large: "Deine E-Mail war zu groß für {{name}}",
      many: "Du hast {{name}} in einer Stunde viele E-Mails gesendet",
      read: "{{name}} konnte deine E-Mail nicht lesen",
      work: "{{name}} hat die Arbeit aus deiner E-Mail nicht abgeschlossen",
      unsent: "Die Antwort von {{name}} auf deine E-Mail ist vielleicht nicht angekommen",
    },
    body: {
      unproven:
        "Nichts wurde gestartet und niemand hat eine Antwort bekommen. Wenn du sie gesendet hast, setze die Adresse von {{name}} unter „An“ und sende sie noch einmal. Stand sie schon dort, hat dein E-Mail-Dienst nicht belegt, dass du es warst, schreib dann von einer anderen deiner Adressen. Wenn du sie nicht gesendet hast, hat jemand deine Adresse benutzt.",
      unknown: "Sende sie noch einmal von einer Adresse, die du bestätigt hast.",
      automated:
        "Nichts zu tun, außer du hast sie selbst geschrieben. Sende sie dann als neue E-Mail noch einmal.",
      rights:
        "Bitte einen Admin um das Recht, diesem Bot Arbeit zu geben, und sende sie dann noch einmal.",
      large:
        "E-Mails bis {{size}} MB werden angenommen. Sende sie mit kleineren Dateien oder füge diese im Chat hinzu.",
      many: "Diese lag über den {{count}} pro Stunde und wurde nicht bearbeitet. Sende sie später noch einmal.",
      read: "Sie ist nicht mehr im Postfach, oder ihr Absender ließ sich nicht erneut prüfen. Sende sie noch einmal.",
      work: "Öffne den Chat, um zu sehen, wie weit es kam, oder sende die E-Mail noch einmal.",
      unsent: "Sie wurde nicht ein zweites Mal gesendet. Du kannst sie im Chat lesen.",
    },
    line: "„{{subject}}“ an {{address}}, {{when}}",
    seen: "Fertig",
    seenFailed: "Ausblenden hat nicht geklappt. Versuch es noch einmal.",
  },
  chat: {
    line: "E-Mail von {{name}}: {{subject}}",
    noSubject: "E-Mail von {{name}}",
    files: "Dabei: {{files}}",
  },
  letter: {
    answer: "{{name}} hat darauf in Novogent geantwortet. Die ganze Unterhaltung: {{url}}",
    confirmSubject: "Bestätige deine E-Mail-Adresse für Novogent",
    confirm:
      "Hallo,\n\nwenn du {{address}} bestätigst, kannst du von dort E-Mails an {{name}} weiterleiten und bekommst die Antwort hier.\n\nÖffne diesen Link, angemeldet bei deinem eigenen Novogent-Konto. Er gilt einen Tag:\n{{url}}\n\nWenn du nicht weißt, worum es geht, tu nichts.",
  },
};
