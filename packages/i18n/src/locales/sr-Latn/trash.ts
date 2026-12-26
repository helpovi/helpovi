import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Izbrisano",
  intro: "Botovi i teme ostaju ovde 30 dana. Posle toga se trajno brišu.",
  restoreNote:
    "Bot se vraća sa svojim ćaskanjima, memorijom, veštinama i ljudima koji su mogli da ga koriste. Njegove rutine se vraćaju pauzirane. Posao koji je preuzeo drugi Bot ostaje kod njega.",
  empty: "U poslednjih 30 dana ništa nije izbrisano.",
  loadError: "Nije moglo da se pročita šta je izbrisano.",
  bots: "Botovi",
  topics: "Teme",
  untitled: "Tema bez naziva",
  deletedOn: "Izbrisano {{date}}",
  deletedBy: "Brisanje: {{name}}, {{date}}",
  goesOn: "Nestaje zauvek {{date}}",
  with: "Bot: {{name}}",
  botFirst: "Prvo vratite Bota {{name}}. Zatim temu možete da vratite ovde.",
  botFirstUnnamed: "Prvo vratite njenog Bota. Zatim temu možete da vratite ovde.",
  notYours: "Temu može da vrati onaj ko ju je pokrenuo.",
  failed: {
    unreachable:
      "Trajno brisanje nije uspelo: njen računar nije odgovorio. Server pokušava ponovo.",
    busy: "Trajno brisanje nije uspelo: neki Bot radi u njoj. Server pokušava ponovo.",
    refused: "Trajno brisanje nije uspelo. Server pokušava ponovo.",
  },
  restore: "Vrati",
  restoreNamed: "Vrati: {{name}}",
  undo: "Opozovi",
  botRestored: "{{name}}: vraćeno. Njegove rutine su pauzirane.",
  topicRestored: "{{name}}: vraćeno.",
  restoreFailed: "{{name}}: vraćanje nije uspelo. I dalje je u „Podešavanja“, „Izbrisano“.",
  purge: "Izbriši odmah",
  options: "Opcije za: {{name}}",
  confirm: {
    title: "Zauvek izbrisati: {{name}}?",
    bot: "Njegova ćaskanja, memorija, veštine, podešavanja i beleške sa sastanaka brišu se sada, za sve. Ništa ih ne može vratiti.",
    topic:
      "Njene poruke se brišu sada, za sve koji je čitaju. Ništa ih ne može vratiti. Ono što je Bot iz nje naučio ostaje u njegovoj memoriji.",
    cancel: "Zadrži",
    confirm: "Izbriši zauvek",
  },
  purged: "{{name}}: izbrisano zauvek.",
  purgeLater: "{{name}}: trajno brisanje još nije uspelo. Server pokušava ponovo.",
  purgeFailed: "{{name}}: trajno brisanje nije uspelo. Pokušajte ponovo.",
};
