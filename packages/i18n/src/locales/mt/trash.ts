import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Imħassra",
  intro: "Il-Bots u s-suġġetti jibqgħu hawn għal 30 ġurnata. Wara jitħassru għal dejjem.",
  restoreNote:
    "Bot jerġa’ lura biċ-chats, il-memorja u l-ħiliet tiegħu, u man-nies li setgħu jużawh. Ir-rutini tiegħu jerġgħu lura ppawżati. Xogħol li ħa f’idejh Bot ieħor jibqa’ hemm.",
  empty: "Ma tħassar xejn fl-aħħar 30 ġurnata.",
  loadError: "Dak li tħassar ma nqarax.",
  bots: "Bots",
  topics: "Suġġetti",
  untitled: "Suġġett bla isem",
  deletedOn: "Imħassar: {{date}}",
  deletedBy: "Imħassar minn {{name}}, {{date}}",
  goesOn: "Jitħassar għal dejjem: {{date}}",
  with: "Ma’ {{name}}",
  botFirst: "L-ewwel irkupra lil {{name}}. Imbagħad is-suġġett ikun jista’ jiġi rkuprat hawn.",
  botFirstUnnamed:
    "L-ewwel irkupra l-Bot tiegħu. Imbagħad is-suġġett ikun jista’ jiġi rkuprat hawn.",
  notYours: "Jista’ jirkuprah min beda dan is-suġġett.",
  failed: {
    unreachable:
      "Ma tħassarx għal dejjem: il-kompjuter tiegħu ma rrispondiex. Is-server jerġa’ jipprova.",
    busy: "Ma tħassarx għal dejjem: hemm Bot qed jaħdem fih. Is-server jerġa’ jipprova.",
    refused: "Ma tħassarx għal dejjem. Is-server jerġa’ jipprova.",
  },
  restore: "Irkupra",
  restoreNamed: "Irkupra {{name}}",
  undo: "Reġġa’ lura",
  botRestored: "Il-Bot {{name}} reġa’ lura. Ir-rutini tiegħu ppawżati.",
  topicRestored: "{{name}} reġa’ lura.",
  restoreFailed: "{{name}} ma ġiex irkuprat. Għadu f’Settings > Imħassra.",
  purge: "Ħassar issa",
  options: "Għażliet għal {{name}}",
  confirm: {
    title: "Trid tħassar {{name}} għal dejjem?",
    bot: "Iċ-chats, il-memorja, il-ħiliet, is-settings u n-noti tal-laqgħat tiegħu jitħassru issa, għal kulħadd. Xejn ma jġibhom lura.",
    topic:
      "Il-messaġġi tiegħu jitħassru issa, għal kull min jaqrah. Xejn ma jġibhom lura. Dak li l-Bot tgħallem minn hawn jibqa’ fil-memorja tiegħu.",
    cancel: "Żommu",
    confirm: "Ħassar għal dejjem",
  },
  purged: "{{name}} tħassar għal dejjem.",
  purgeLater: "{{name}} għadu ma setax jitħassar għal dejjem. Is-server jerġa’ jipprova.",
  purgeFailed: "{{name}} ma tħassarx għal dejjem. Erġa’ pprova.",
};
