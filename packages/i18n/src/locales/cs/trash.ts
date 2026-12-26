import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Smazané",
  intro: "Boti a témata tu zůstávají 30 dní. Potom se smažou natrvalo.",
  restoreNote:
    "Bot se vrátí se svými chaty, pamětí, dovednostmi a lidmi, kteří ho mohli používat. Jeho rutiny se vrátí pozastavené. Práce, kterou převzal jiný Bot, zůstane u něj.",
  empty: "Za posledních 30 dní se nic nesmazalo.",
  loadError: "Nepodařilo se přečíst, co bylo smazáno.",
  bots: "Boti",
  topics: "Témata",
  untitled: "Téma bez názvu",
  deletedOn: "Smazáno {{date}}",
  deletedBy: "Smazáno {{date}}, smazal člověk: {{name}}",
  goesOn: "Natrvalo zmizí {{date}}",
  with: "S Botem {{name}}",
  botFirst: "Nejdřív obnovte Bota {{name}}. Potom půjde téma obnovit tady.",
  botFirstUnnamed: "Nejdřív obnovte jeho Bota. Potom půjde téma obnovit tady.",
  notYours: "Toto téma může obnovit ten, kdo ho začal.",
  failed: {
    unreachable: "Natrvalo se smazat nepodařilo: jeho počítač neodpověděl. Server to zkusí znovu.",
    busy: "Natrvalo se smazat nepodařilo: pracuje v tom Bot. Server to zkusí znovu.",
    refused: "Natrvalo se smazat nepodařilo. Server to zkusí znovu.",
  },
  restore: "Obnovit",
  restoreNamed: "Obnovit: {{name}}",
  undo: "Vrátit zpět",
  botRestored: "{{name}}: obnoveno. Rutiny jsou pozastavené.",
  topicRestored: "{{name}}: obnoveno.",
  restoreFailed: "{{name}}: obnovení se nepovedlo. Pořád je to v Nastavení, Smazané.",
  purge: "Smazat teď",
  options: "Další možnosti: {{name}}",
  confirm: {
    title: "Smazat {{name}} natrvalo?",
    bot: "Chaty, paměť, dovednosti, nastavení a zápisky ze schůzek se smažou teď a všem. Nic je nevrátí.",
    topic:
      "Zprávy se smažou teď a všem, kdo téma čtou. Nic je nevrátí. Co se z něj Bot naučil, zůstane v jeho paměti.",
    cancel: "Ponechat",
    confirm: "Smazat natrvalo",
  },
  purged: "{{name}}: smazáno natrvalo.",
  purgeLater: "{{name}}: zatím se nepodařilo smazat natrvalo. Server to zkusí znovu.",
  purgeFailed: "{{name}}: natrvalo se smazat nepodařilo. Zkuste to znovu.",
};
