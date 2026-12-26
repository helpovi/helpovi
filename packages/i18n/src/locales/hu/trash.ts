import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Töröltek",
  intro: "A Botok és a témák 30 napig maradnak itt. Utána véglegesen törlődnek.",
  restoreNote:
    "A Bot a csevegéseivel, memóriájával, készségeivel és az őt használni jogosult emberekkel együtt tér vissza. A rutinjai szüneteltetve jönnek vissza. Amit egy másik Bot átvett, az nála marad.",
  empty: "Az elmúlt 30 napban semmit sem töröltek.",
  loadError: "Nem sikerült beolvasni a törölteket.",
  bots: "Botok",
  topics: "Témák",
  untitled: "Névtelen téma",
  deletedOn: "Törölve: {{date}}",
  deletedBy: "{{name}} törölte: {{date}}",
  goesOn: "Végleges törlés: {{date}}",
  with: "Bot: {{name}}",
  botFirst: "Előbb állítsd vissza ezt a Botot: {{name}}. Utána a téma itt visszaállítható.",
  botFirstUnnamed: "Előbb állítsd vissza a Botját. Utána a téma itt visszaállítható.",
  notYours: "Ezt a témát az állíthatja vissza, aki elindította.",
  failed: {
    unreachable:
      "Nem sikerült véglegesen törölni: a számítógépe nem válaszolt. A szerver újra próbálja.",
    busy: "Nem sikerült véglegesen törölni: egy Bot dolgozik benne. A szerver újra próbálja.",
    refused: "Nem sikerült véglegesen törölni. A szerver újra próbálja.",
  },
  restore: "Visszaállítás",
  restoreNamed: "Visszaállítás: {{name}}",
  undo: "Visszavonás",
  botRestored: "{{name}} visszatért. A rutinjai szünetelnek.",
  topicRestored: "Visszaállítva: {{name}}.",
  restoreFailed:
    "Nem sikerült visszaállítani: {{name}}. Még a Beállítások „Töröltek” részében van.",
  purge: "Törlés most",
  options: "{{name}} beállításai",
  confirm: {
    title: "Törlöd véglegesen? ({{name}})",
    bot: "A csevegései, memóriája, készségei, beállításai és értekezlet-jegyzetei most törlődnek, mindenki számára. Semmi sem hozza vissza őket.",
    topic:
      "Az üzenetei most törlődnek mindenkinek, aki olvassa. Semmi sem hozza vissza őket. Amit a Bot ebből tanult, a memóriájában marad.",
    cancel: "Maradjon",
    confirm: "Végleges törlés",
  },
  purged: "Véglegesen törölve: {{name}}.",
  purgeLater: "Még nem sikerült véglegesen törölni: {{name}}. A szerver újra próbálja.",
  purgeFailed: "Nem sikerült véglegesen törölni: {{name}}. Próbáld újra.",
};
