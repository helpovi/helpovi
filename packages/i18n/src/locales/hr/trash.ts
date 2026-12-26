import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Izbrisano",
  intro: "Botovi i teme ostaju ovdje 30 dana. Nakon toga se trajno brišu.",
  restoreNote:
    "Bot se vraća sa svojim razgovorima, memorijom, vještinama i osobama koje su ga mogle koristiti. Rutine mu se vraćaju pauzirane. Posao koji je preuzeo drugi Bot ostaje kod njega.",
  empty: "U posljednjih 30 dana ništa nije izbrisano.",
  loadError: "Izbrisano se nije moglo pročitati.",
  bots: "Botovi",
  topics: "Teme",
  untitled: "Tema bez naziva",
  deletedOn: "Izbrisano {{date}}",
  deletedBy: "Brisanje: {{name}}, {{date}}",
  goesOn: "Trajno se briše {{date}}",
  with: "Bot: {{name}}",
  botFirst: "Najprije vratite Bota {{name}}. Tada se tema može vratiti ovdje.",
  botFirstUnnamed: "Najprije vratite njezina Bota. Tada se tema može vratiti ovdje.",
  notYours: "Ovu temu može vratiti osoba koja ju je pokrenula.",
  failed: {
    unreachable:
      "Nije se moglo trajno izbrisati: računalo na kojem se nalazi nije odgovorilo. Poslužitelj pokušava ponovno.",
    busy: "Nije se moglo trajno izbrisati: Bot radi u njemu. Poslužitelj pokušava ponovno.",
    refused: "Nije se moglo trajno izbrisati. Poslužitelj pokušava ponovno.",
  },
  restore: "Vrati",
  restoreNamed: "Vrati: {{name}}",
  undo: "Poništi",
  botRestored: "{{name}} je opet tu. Rutine su mu pauzirane.",
  topicRestored: "Vraćeno: {{name}}.",
  restoreFailed: "Vraćanje nije uspjelo: {{name}}. I dalje je u Postavke > Izbrisano.",
  purge: "Izbriši sada",
  options: "Opcije za: {{name}}",
  confirm: {
    title: "Trajno izbrisati {{name}}?",
    bot: "Njegovi razgovori, memorija, vještine, postavke i bilješke sa sastanaka brišu se sada, za sve. Ništa ih ne može vratiti.",
    topic:
      "Njezine poruke brišu se sada, za sve koji je čitaju. Ništa ih ne može vratiti. Ono što je Bot iz nje naučio ostaje u njegovoj memoriji.",
    cancel: "Zadrži",
    confirm: "Trajno izbriši",
  },
  purged: "Trajno izbrisano: {{name}}.",
  purgeLater: "{{name}} se još nije moglo trajno izbrisati. Poslužitelj pokušava ponovno.",
  purgeFailed: "Trajno brisanje nije uspjelo: {{name}}. Pokušajte ponovno.",
};
