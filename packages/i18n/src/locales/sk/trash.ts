import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Odstránené",
  intro: "Boty a témy tu zostávajú 30 dní. Potom sa natrvalo odstránia.",
  restoreNote:
    "Bot sa vráti so svojimi četmi, pamäťou, zručnosťami a ľuďmi, ktorí ho mohli používať. Jeho rutiny sa vrátia pozastavené. Práca, ktorú prevzal iný Bot, zostáva u neho.",
  empty: "Za posledných 30 dní sa nič neodstránilo.",
  loadError: "Nepodarilo sa prečítať, čo bolo odstránené.",
  bots: "Boty",
  topics: "Témy",
  untitled: "Téma bez názvu",
  deletedOn: "Odstránené: {{date}}",
  deletedBy: "Odstránenie: {{name}}, {{date}}",
  goesOn: "Natrvalo sa odstráni: {{date}}",
  with: "Bot: {{name}}",
  botFirst: "Najprv obnovte Bota {{name}}. Potom sa dá téma obnoviť tu.",
  botFirstUnnamed: "Najprv obnovte jej Bota. Potom sa dá téma obnoviť tu.",
  notYours: "Obnoviť ju môže ten, kto túto tému začal.",
  failed: {
    unreachable:
      "Nepodarilo sa natrvalo odstrániť: jeho počítač neodpovedal. Server to skúsi znova.",
    busy: "Nepodarilo sa natrvalo odstrániť: pracuje v tom Bot. Server to skúsi znova.",
    refused: "Nepodarilo sa natrvalo odstrániť. Server to skúsi znova.",
  },
  restore: "Obnoviť",
  restoreNamed: "Obnoviť: {{name}}",
  undo: "Vrátiť",
  botRestored: "{{name}} je späť. Jeho rutiny sú pozastavené.",
  topicRestored: "Obnovené: {{name}}.",
  restoreFailed: "Nepodarilo sa obnoviť: {{name}}. Stále je v Nastavenia > Odstránené.",
  purge: "Odstrániť teraz",
  options: "Možnosti: {{name}}",
  confirm: {
    title: "Natrvalo odstrániť: {{name}}?",
    bot: "Jeho čety, pamäť, zručnosti, nastavenia a poznámky zo stretnutí sa odstránia teraz, pre všetkých. Nič ich nevráti.",
    topic:
      "Jej správy sa odstránia teraz, pre všetkých, ktorí ju čítajú. Nič ich nevráti. Čo sa z nej Bot naučil, zostáva v jeho pamäti.",
    cancel: "Ponechať",
    confirm: "Odstrániť natrvalo",
  },
  purged: "Natrvalo odstránené: {{name}}.",
  purgeLater: "Zatiaľ sa nepodarilo natrvalo odstrániť: {{name}}. Server to skúsi znova.",
  purgeFailed: "Nepodarilo sa natrvalo odstrániť: {{name}}. Skúste to znova.",
};
