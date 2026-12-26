import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Șterse",
  intro: "Boții și subiectele rămân aici 30 de zile. După aceea se șterg definitiv.",
  restoreNote:
    "Un Bot revine cu conversațiile, memoria, competențele și oamenii care îl puteau folosi. Rutinele lui revin pe pauză. Munca preluată de alt Bot rămâne acolo.",
  empty: "Nu s-a șters nimic în ultimele 30 de zile.",
  loadError: "Nu s-a putut citi ce s-a șters.",
  bots: "Boți",
  topics: "Subiecte",
  untitled: "Un subiect fără nume",
  deletedOn: "Șters pe {{date}}",
  deletedBy: "Șters de {{name}} pe {{date}}",
  goesOn: "Dispare definitiv pe {{date}}",
  with: "Cu {{name}}",
  botFirst: "Restaurează mai întâi {{name}}. Apoi subiectul poate fi restaurat aici.",
  botFirstUnnamed: "Restaurează mai întâi Botul lui. Apoi subiectul poate fi restaurat aici.",
  notYours: "Îl poate restaura cine a început subiectul.",
  failed: {
    unreachable:
      "Nu s-a putut șterge definitiv: computerul lui nu a răspuns. Serverul încearcă din nou.",
    busy: "Nu s-a putut șterge definitiv: un Bot lucrează în el. Serverul încearcă din nou.",
    refused: "Nu s-a putut șterge definitiv. Serverul încearcă din nou.",
  },
  restore: "Restaurează",
  restoreNamed: "Restaurează {{name}}",
  undo: "Anulează",
  botRestored: "{{name}} a revenit. Rutinele lui sunt pe pauză.",
  topicRestored: "{{name}} a revenit.",
  restoreFailed: "Nu s-a putut restaura {{name}}. Este încă în Setări, Șterse.",
  purge: "Șterge acum",
  options: "Opțiuni pentru {{name}}",
  confirm: {
    title: "Ștergi definitiv {{name}}?",
    bot: "Conversațiile, memoria, competențele, setările și notițele de ședință se șterg acum, pentru toți. Nu se pot readuce.",
    topic:
      "Mesajele se șterg acum, pentru toți cei care îl citesc. Nu se pot readuce. Ce a învățat Botul din el rămâne în memoria lui.",
    cancel: "Păstrează-l",
    confirm: "Șterge definitiv",
  },
  purged: "{{name}} a fost șters definitiv.",
  purgeLater: "{{name}} nu a putut fi șters definitiv încă. Serverul încearcă din nou.",
  purgeFailed: "Nu s-a putut șterge definitiv {{name}}. Încearcă din nou.",
};
