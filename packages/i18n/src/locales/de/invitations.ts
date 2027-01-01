import type { Translated } from "../../translation";

export const invitations: Translated = {
  open: "Personen einladen",
  intro:
    "Mit einem Einladungslink kann eine Person ein Konto erstellen. Jeder Link funktioniert einmal.",
  label: "Für wen ist die Einladung?",
  labelHint: "Optional. Nur du siehst das.",
  bots: "Bots für diese Person",
  botsHint:
    "Die Person sieht nur die Bots, die du hier öffnest. Jede Person hat eigene Chats und sieht die der anderen nicht. Admins können alle Chats lesen, und das steht auch in der Einladung. Mit „Gemeinsame Chats“ liest sie außerdem die Themen eines Bots, die allen offenstehen, ab der ersten Nachricht. Ändern kannst du das später im Organigramm.",
  newPerson: "Die neue Person",
  first: "Startet mit",
  theyChoose: "Freie Wahl",
  gives: "Bots: {{names}}",
  create: "Einladungslink erstellen",
  creating: "Wird erstellt…",
  readyTitle: "Dein Einladungslink ist bereit",
  readyNote: "Kopiere ihn und sende ihn der Person. Er wird nicht noch einmal angezeigt.",
  onlyHere:
    "Dieser Link öffnet sich nur auf diesem Computer. Richte den Fernzugriff ein, bevor du jemanden einlädst, damit der Link auch dort funktioniert.",
  link: "Einladungslink",
  copy: "Link kopieren",
  copied: "Kopiert",
  expires: "Gültig bis {{time}}",
  listTitle: "Alle Einladungen",
  empty: "Noch keine Einladungen.",
  loadError: "Die Einladungen konnten nicht geladen werden.",
  untitled: "Einladung",
  created: "Erstellt: {{time}}",
  pending: "Offen bis {{time}}",
  used: "Angenommen von {{name}}",
  usedUnknown: "Angenommen",
  expired: "Abgelaufen",
  revoked: "Zurückgezogen",
  revoke: "Zurückziehen",
};
