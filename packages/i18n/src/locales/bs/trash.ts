import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Izbrisano",
  intro: "Botovi i teme ostaju ovdje 30 dana. Poslije se trajno brišu.",
  restoreNote:
    "Bot se vraća sa svojim razgovorima, memorijom, vještinama i ljudima koji su ga mogli koristiti. Njegove rutine vraćaju se pauzirane. Posao koji je preuzeo drugi Bot ostaje kod njega.",
  empty: "U posljednjih 30 dana ništa nije izbrisano.",
  loadError: "Nije se moglo pročitati šta je izbrisano.",
  bots: "Botovi",
  topics: "Teme",
  untitled: "Tema bez naziva",
  deletedOn: "Izbrisano: {{date}}",
  deletedBy: "Briše: {{name}}, {{date}}",
  goesOn: "Trajno se briše: {{date}}",
  with: "Bot: {{name}}",
  botFirst: "Prvo vratite Bota {{name}}. Tada se tema može vratiti ovdje.",
  botFirstUnnamed: "Prvo vratite njenog Bota. Tada se tema može vratiti ovdje.",
  notYours: "Vratiti je može onaj ko je započeo ovu temu.",
  failed: {
    unreachable:
      "Trajno brisanje nije uspjelo: njegov računar nije odgovorio. Server pokušava ponovo.",
    busy: "Trajno brisanje nije uspjelo: jedan Bot radi u tome. Server pokušava ponovo.",
    refused: "Trajno brisanje nije uspjelo. Server pokušava ponovo.",
  },
  restore: "Vrati",
  restoreNamed: "Vrati {{name}}",
  undo: "Opozovi",
  botRestored: "Bot {{name}} se vratio. Njegove rutine su pauzirane.",
  topicRestored: "{{name}} je opet tu.",
  restoreFailed: "Vraćanje nije uspjelo: {{name}}. I dalje je u „Postavke”, „Izbrisano”.",
  purge: "Izbriši sada",
  options: "Opcije za: {{name}}",
  confirm: {
    title: "Trajno izbrisati {{name}}?",
    bot: "Njegovi razgovori, memorija, vještine, postavke i bilješke sa sastanaka brišu se sada, za sve. Ništa ih ne može vratiti.",
    topic:
      "Njene poruke brišu se sada, za sve koji je čitaju. Ništa ih ne može vratiti. Ono što je Bot iz nje naučio ostaje u njegovoj memoriji.",
    cancel: "Zadrži",
    confirm: "Trajno izbriši",
  },
  purged: "Trajno izbrisano: {{name}}.",
  purgeLater: "Još nije trajno izbrisano: {{name}}. Server pokušava ponovo.",
  purgeFailed: "Trajno brisanje nije uspjelo: {{name}}. Pokušajte ponovo.",
};
