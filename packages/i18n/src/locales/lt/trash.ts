import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Ištrinta",
  intro: "Botai ir temos čia lieka 30 dienų. Po to jie ištrinami visam laikui.",
  restoreNote:
    "Botas grįžta su pokalbiais, atmintimi, įgūdžiais ir žmonėmis, kurie galėjo juo naudotis. Jo rutinos grįžta pristabdytos. Darbas, kurį perėmė kitas Botas, lieka ten.",
  empty: "Per paskutines 30 dienų nieko neištrinta.",
  loadError: "Nepavyko perskaityti, kas ištrinta.",
  bots: "Botai",
  topics: "Temos",
  untitled: "Tema be pavadinimo",
  deletedOn: "Ištrinta {{date}}",
  deletedBy: "Ištrynė {{name}}, {{date}}",
  goesOn: "Visam laikui dings {{date}}",
  with: "Botas: {{name}}",
  botFirst: "Pirma atkurkite {{name}}. Tada čia galėsite atkurti temą.",
  botFirstUnnamed: "Pirma atkurkite jos Botą. Tada čia galėsite atkurti temą.",
  notYours: "Šią temą gali atkurti tas, kas ją pradėjo.",
  failed: {
    unreachable:
      "Nepavyko ištrinti visam laikui: jos kompiuteris neatsakė. Serveris bandys dar kartą.",
    busy: "Nepavyko ištrinti visam laikui: joje dirba Botas. Serveris bandys dar kartą.",
    refused: "Nepavyko ištrinti visam laikui. Serveris bandys dar kartą.",
  },
  restore: "Atkurti",
  restoreNamed: "Atkurti: {{name}}",
  undo: "Anuliuoti",
  botRestored: "{{name}} grįžo. Jo rutinos pristabdytos.",
  topicRestored: "{{name}} vėl čia.",
  restoreFailed: "Nepavyko atkurti: {{name}}. Vis dar yra skiltyje Nustatymai, Ištrinta.",
  purge: "Ištrinti dabar",
  options: "Parinktys: {{name}}",
  confirm: {
    title: "Ištrinti {{name}} visam laikui?",
    bot: "Jo pokalbiai, atmintis, įgūdžiai, nustatymai ir susitikimų užrašai ištrinami dabar, visiems. Niekas jų nesugrąžins.",
    topic:
      "Žinutės ištrinamos dabar, visiems, kas ją skaito. Niekas jų nesugrąžins. Tai, ką Botas iš jos išmoko, lieka jo atmintyje.",
    cancel: "Palikti",
    confirm: "Ištrinti visam laikui",
  },
  purged: "{{name}} ištrinta visam laikui.",
  purgeLater: "Kol kas nepavyko visam laikui ištrinti: {{name}}. Serveris bandys dar kartą.",
  purgeFailed: "Nepavyko visam laikui ištrinti: {{name}}. Bandykite dar kartą.",
};
