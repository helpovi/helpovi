import type { Translated } from "../../translation";

export const security: Translated = {
  title: "Anmeldung und Sicherheit",
  loadFailed: "Das konnte nicht geladen werden. Versuch es noch einmal.",
  confirm: {
    title: "Bestätige, dass du es bist",
    body: "Melde dich zu deiner Sicherheit noch einmal an, bevor es weitergeht.",
    passkey: "Mit Passkey bestätigen",
    password: "Passwort",
    submit: "Mit Passwort bestätigen",
    working: "Wird geprüft…",
  },
  passkeys: {
    title: "Passkeys",
    footer:
      "Mit einem Passkey meldest du dich per Fingerabdruck, Gesicht oder Geräte-PIN an. Er funktioniert unter der Hauptadresse dieses Workspace.",
    unnamed: "Passkey",
    added: "Hinzugefügt: {{date}}",
    empty: "Noch keine Passkeys",
    add: "Passkey hinzufügen",
    adding: "Warten auf deinen Passkey…",
    remove: "Entfernen",
    lastWayIn:
      "Füge ein Passwort oder einen weiteren Passkey hinzu, bevor du deinen einzigen Passkey entfernst.",
    notHere: "In diesem Fenster oder unter dieser Adresse funktionieren keine Passkeys.",
  },
  password: {
    title: "Passwort",
    footer:
      "Dein Passwort brauchst du dort, wo Passkeys nicht funktionieren, etwa in der Desktop-App.",
    isSet: "Festgelegt",
    none: "Keins",
    setUp: "Passwort als Ersatz festlegen",
    change: "Passwort ändern",
    current: "Aktuelles Passwort",
    new: "Neues Passwort",
    save: "Passwort speichern",
    saving: "Wird gespeichert…",
    saved: "Passwort gespeichert.",
    changed:
      "Passwort geändert. Deine anderen Geräte sind abgemeldet und deine KI-Assistenten getrennt.",
    cancel: "Abbrechen",
  },
  authenticator: {
    title: "Authenticator-App",
    footer:
      "Nach deinem Passwort fragt Helpovi nach dem Code, den eine App auf deinem Handy anzeigt. Ein Passkey braucht keinen Code.",
    on: "An",
    off: "Aus",
    needsPassword: "Lege zuerst ein Passwort fest. Ein Passkey braucht keinen Code.",
    turnOn: "Einschalten",
    turnOff: "Ausschalten",
    newCodes: "Neue Ersatzcodes erstellen",
    password: "Dein Passwort",
    continue: "Weiter",
    cancel: "Abbrechen",
    codesTitle: "Speichere deine Ersatzcodes",
    codesBody:
      "Wenn du dein Handy verlierst, meldet dich jeder davon einmal an. Bewahre sie an einem anderen Ort als auf deinem Handy auf. Sie werden nicht noch einmal angezeigt.",
    codesReplace: "Die alten Ersatzcodes funktionieren nicht mehr.",
    copy: "Kopieren",
    copied: "Kopiert",
    download: "Herunterladen",
    share: "Speichern oder teilen",
    saved: "Ich habe sie gespeichert",
    fileName: "helpovi-ersatzcodes",
    appTitle: "Helpovi zu deiner App hinzufügen",
    appBody:
      "Scanne das mit deiner Authenticator-App und gib dann die sechs angezeigten Ziffern ein.",
    appHere:
      "Füge Helpovi zur Authenticator-App auf diesem Handy hinzu und gib dann die sechs angezeigten Ziffern ein.",
    openApp: "In der App öffnen",
    noApp:
      "Keine App auf diesem Handy nimmt den Schlüssel an. Kopiere ihn und füge ihn von Hand hinzu.",
    key: "Oder tippe diesen Schlüssel ein",
    copyKey: "Schlüssel kopieren",
    qr: "Einrichtungscode für eine Authenticator-App",
    doneOn: "Die Authenticator-App ist an.",
    doneOff: "Die Authenticator-App ist aus. Dein Passwort allein meldet dich an.",
    doneCodes: "Deine neuen Ersatzcodes sind bereit.",
  },
  pairing: {
    title: "Handy-App",
    body: "Melde dein Handy an, ohne Adresse oder Passwort zu tippen.",
    show: "Code anzeigen",
    scan: "Scanne diesen Code mit deinem Handy. Er funktioniert einmal, fünf Minuten lang, und meldet das Handy als dich an, also zeig ihn niemandem.",
    done: "Dein Handy ist angemeldet.",
    unreachable:
      "Ein Handy kann dieses Helpovi noch nicht erreichen, weil es nur auf dem eigenen Computer antwortet. Der Admin kann das unter Einstellungen > Fernzugriff ändern.",
    failed:
      "Der Code konnte nicht erstellt werden. Prüfe die Verbindung und versuch es noch einmal.",
  },
  devices: {
    phoneApp: "Helpovi-Handy-App",
    title: "Geräte",
    footer:
      "Wenn du ein Gerät abmeldest, endet die Anmeldung dort. Du kannst dich auf dem Gerät wieder anmelden. Wenn du alle anderen abmeldest, werden auch deine KI-Assistenten getrennt.",
    thisDevice: "Dieses Gerät",
    lastActive: "Zuletzt aktiv: {{time}}",
    desktop: "Helpovi-Desktop-App",
    unknown: "Unbekanntes Gerät",
    signOut: "Abmelden",
    signOutOthers: "Alle anderen Geräte abmelden",
  },
};
