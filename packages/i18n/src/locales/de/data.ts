import type { Translated } from "../../translation";

export const data: Translated = {
  title: "Daten",
  intro:
    "Die Listen und Einträge, mit denen deine Bots arbeiten. Zu jeder gehört ein Bot, der sie richtig hält, und wenn sie zu alt wird, bekommt dieser Bot die Arbeit von selbst.",
  rowDetail: "Womit deine Bots arbeiten und wer es richtig hält",
  count_one: "{{count}} Datensatz",
  count_other: "{{count}} Datensätze",
  countStale_one: "{{count}} ist veraltet",
  countStale_other: "{{count}} sind veraltet",
  loadError:
    "Die Daten können gerade nicht geladen werden. Prüfe, ob der Server läuft, und versuch es noch einmal.",
  empty: "Noch keine Daten",
  emptyDetail:
    "Sag einem Bot, welche Liste du richtig gehalten haben willst, etwa Lieferantenpreise oder Bestand. Der Bot richtet sie ein, füllt sie und fügt sie hier hinzu.",
  stale: "Veraltet",
  fresh: "Aktuell",
  staleFooter: "Der Bot jedes Datensatzes oder der Bot darüber hat die Arbeit bekommen.",
  line: "{{bot}} · {{when}}",
  asked: "Wird bearbeitet",
  missing: "Dort ist noch nichts",
  sheet: {
    place: "Wo es liegt",
    file: "{{file}} unter „Dateien“",
    app: "Einträge der App {{app}}",
    outside: "Außerhalb von Novogent",
    source: "Woher es kommt",
    freshAt: "Zuletzt richtig",
    keeper: "Gepflegt von",
    valid: "Veraltet nach",
    validHint: "Dann liest der Bot es neu aus der Quelle.",
    never: "Nie",
    hours_one: "{{count}} Stunde",
    hours_other: "{{count}} Stunden",
    days_one: "{{count}} Tag",
    days_other: "{{count}} Tage",
    wakes: "Dem Bot neue Einträge melden",
    wakesHint:
      "Wenn jemand etwas hinzufügt oder ändert, sieht sich der Bot das innerhalb weniger Minuten an.",
    save: "Speichern",
    remove: "Von der Liste nehmen",
    readOnly: "Wer {{bot}} Arbeit geben darf, kann das ändern.",
  },
  saved: "Gespeichert",
  removed: "Von der Liste genommen. Die Daten selbst sind noch da.",
  gone: "Das hat sich inzwischen geändert. Schließe es und öffne es noch einmal.",
  failed: "Das konnte nicht gespeichert werden. Versuch es noch einmal.",
};
