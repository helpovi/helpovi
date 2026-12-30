import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "KI-Assistenten",
  intro:
    "Ein KI-Assistent, den du anderswo nutzt, etwa ChatGPT oder Claude, kann für dich in Helpovi arbeiten. Er kann alles tun, was du hier tun kannst.",
  loadFailed: "Die Assistenten konnten nicht geladen werden.",
  address: {
    title: "Adresse für Assistenten",
    row: "Adresse dieses Helpovi",
    copy: "Adresse kopieren",
    copied: "Kopiert",
    footer:
      "Gib sie nur einem Assistenten, den du selbst nutzt. Er fragt dich hier, bevor er etwas tun kann.",
    localOnly:
      "Diese Adresse funktioniert nur für eine Assistenten-App auf diesem Computer. ChatGPT und andere Assistenten im Internet brauchen eine https-Adresse, die dieses Helpovi von außen erreicht.",
    setUp: "Fernzugriff einrichten",
    askOwner: "Das richtet ein Admin unter Einstellungen > Fernzugriff ein.",
  },
  steps: {
    title: "So verbindest du",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "Füge in den Einstellungen von ChatGPT einen eigenen Connector hinzu, auch MCP-Server genannt. Füge die Adresse von oben ein und wähle OAuth als Anmeldung. ChatGPT öffnet dann dieses Helpovi, wo du dich anmeldest und „Erlauben“ wählst.",
    othersTitle: "Claude, Cursor, Codex und andere",
    others:
      "Füge einen entfernten MCP-Server mit der Adresse von oben hinzu. Der Assistent öffnet dieses Helpovi und fragt dich auf dieselbe Weise.",
  },
  connected: {
    title: "Verbundene Assistenten",
    empty: "Noch keine. Ein Assistent erscheint hier, sobald du ihn erlaubst.",
    lastUsed: "Zuletzt verwendet: {{time}}",
    neverUsed: "Noch nicht verwendet",
    where: "{{host}} · {{used}}",
    disconnect: "Trennen",
    disconnectFailed: "Die Verbindung konnte nicht getrennt werden. Versuch es noch einmal.",
    footer: "Ein getrennter Assistent stoppt sofort. Er kann dich erneut fragen.",
  },
  consent: {
    title: "Assistenten verbinden",
    signInFirst:
      "Melde dich zuerst an. Dann entscheide, ob der Assistent hier in deinem Namen arbeiten darf.",
    body: "{{assistant}} möchte in Helpovi als {{name}} arbeiten.",
    unnamed: "Ein Assistent",
    can: "Der Assistent kann dann alles tun, was du hier tun kannst: mit deinen Bots schreiben, Aufgaben vergeben und verfolgen, Dateien lesen und Einstellungen ändern.",
    returns:
      "Nach deiner Wahl kehrst du zu {{host}} zurück. Erlaube es nur, wenn du das dort selbst gestartet hast.",
    returnsToApp:
      "Nach deiner Wahl kehrst du zu einer App auf diesem Computer zurück. Erlaube es nur, wenn du das in dieser App selbst gestartet hast.",
    undo: "Du kannst die Verbindung jederzeit unter Einstellungen > KI-Assistenten trennen.",
    allow: "Erlauben",
    deny: "Ablehnen",
    working: "Wird verbunden…",
    left: "Fertig. Du kannst zu deinem Assistenten zurückkehren.",
    nothing:
      "Hier gibt es nichts zu bestätigen. Starte in deinem Assistenten. Er öffnet diese Seite, wenn er dich braucht.",
    stale: "Diese Anfrage gilt nicht mehr. Starte noch einmal in deinem Assistenten.",
    failed: "Der Server ist nicht erreichbar. Versuch es noch einmal.",
  },
};
