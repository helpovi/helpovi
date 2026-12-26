import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Vilivyofutwa",
  intro: "Bot na mada hubaki hapa kwa siku 30. Baada ya hapo hufutwa kabisa.",
  restoreNote:
    "Bot hurudi na magumzo, kumbukumbu na ujuzi wake pamoja na watu waliokuwa wakimtumia. Taratibu zake hurudi zikiwa zimesitishwa. Kazi zilizochukuliwa na Bot mwingine hubaki kwake.",
  empty: "Hakuna kilichofutwa katika siku 30 zilizopita.",
  loadError: "Imeshindwa kusoma vilivyofutwa.",
  bots: "Bot",
  topics: "Mada",
  untitled: "Mada isiyo na jina",
  deletedOn: "Tarehe ya kufutwa: {{date}}",
  deletedBy: "Tarehe ya kufutwa: {{date}}, na {{name}}",
  goesOn: "Itafutwa kabisa tarehe {{date}}",
  with: "Na {{name}}",
  botFirst: "Mrejeshe {{name}} kwanza. Kisha mada inaweza kurejeshwa hapa.",
  botFirstUnnamed: "Mrejeshe Bot wake kwanza. Kisha mada inaweza kurejeshwa hapa.",
  notYours: "Aliyeanzisha mada hii anaweza kuirejesha.",
  failed: {
    unreachable: "Imeshindwa kufuta kabisa: kompyuta yake haikujibu. Seva itajaribu tena.",
    busy: "Imeshindwa kufuta kabisa: Bot anafanya kazi humo. Seva itajaribu tena.",
    refused: "Imeshindwa kufuta kabisa. Seva itajaribu tena.",
  },
  restore: "Rejesha",
  restoreNamed: "Rejesha {{name}}",
  undo: "Tendua",
  botRestored: "{{name}} amerudi. Taratibu zake zimesitishwa.",
  topicRestored: "{{name}} imerudi.",
  restoreFailed: "Imeshindwa kurejesha {{name}}. Bado iko kwenye Mipangilio > Vilivyofutwa.",
  purge: "Futa sasa",
  options: "Machaguo ya {{name}}",
  confirm: {
    title: "Ungependa kufuta {{name}} kabisa?",
    bot: "Magumzo, kumbukumbu, ujuzi, mipangilio na madokezo yake ya mikutano vitafutwa sasa, kwa kila mtu. Hakuna kinachoweza kuvirudisha.",
    topic:
      "Jumbe zake zitafutwa sasa, kwa kila anayeisoma. Hakuna kinachoweza kuzirudisha. Alichojifunza Bot humo kinabaki kwenye kumbukumbu zake.",
    cancel: "Usifute",
    confirm: "Futa kabisa",
  },
  purged: "Imefutwa kabisa: {{name}}.",
  purgeLater: "Bado imeshindwa kufuta {{name}} kabisa. Seva itajaribu tena.",
  purgeFailed: "Imeshindwa kufuta {{name}} kabisa. Jaribu tena.",
};
