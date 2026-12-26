import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Mutane",
  intro: "Masu asusu, Bots da kowane mutum ke amfani da su da abin da yake iya yi bayan haka.",
  introInviter: "Links na gayyata da kuka ƙirƙira. Kowanne na barin mutum ɗaya ya ƙirƙiri asusu.",
  forbidden:
    "Mai mallaka, ko wanda mai mallaka ya bari ya gayyaci mutane, ne kaɗai zai iya buɗe wannan.",
  loadError: "An kasa loda mutanen.",
  list: "Asusai",
  closed: "Rufaffun asusai",
  closedSince: "An rufe ran {{date}}",
  you: "{{name}} (ku)",
  everything: "Mai mallaka · kowane Bot da kowane izini",
  role: {
    label: "Matsayi",
    owner: "Mai mallaka",
    member: "Mamba",
    ownerHint:
      "Yana yin komai a wurin aiki kuma yana aiki da kowane Bot. Hirarrakin sirri na sauran mutane na rufe gare shi.",
    memberHint: "Yana amfani da Bots da kuka ba shi, yana yin abin da kuka kunna a ƙasa.",
    last: "Wurin aiki na buƙatar mai mallaka ɗaya, don haka ku fara mayar da wani mai mallaka.",
    made: "{{name}} na matsayin mai mallaka yanzu.",
    removed: "{{name}} na matsayin mamba yanzu.",
    failed: "An kasa canza wannan. Ku sake gwadawa.",
  },
  permissions: {
    title: "A wurin aiki",
    makeBots: "Ƙirƙirar Bots",
    files: "Foldar aiki",
    budget: "Kasafin kuɗi",
    invite: "Gayyatar mutane",
  },
  hints: {
    makeBots:
      "Bots nasu na gudanar da umarnai a container, amma matakai a burauza na gudana a kan server kansa. Ku kunna wannan ga mutanen da kuka amince wa da server kawai.",
    files: "Buɗe, canza da goge kowane fayil da Bots ke aiki da shi.",
    budget:
      "Ganin kuɗin da ake kashewa, da canza kasafin kuɗin wurin aiki da na Bots da suke amfani da su.",
    invite: "Ba sabon mutum abin da bai wuce nasu ba.",
  },
  switch: {
    makeBots: "{{name}} na iya ƙirƙirar Bots",
    files: "{{name}} na iya amfani da foldar aiki",
    budget: "{{name}} na iya canza kasafin kuɗi",
    invite: "{{name}} na iya gayyatar mutane",
  },
  changedMeanwhile: "Wani ya canza wannan a tsakanin nan. Ku sake duba shi, sannan ku canza.",
  saveFailed: "An kasa ajiye wannan. Ku sake gwadawa.",
  close: {
    title: "Rufe asusun",
    hint: "Za a fitar da su daga ko’ina kuma ba za su iya shiga ba. Hirarrakinsu da Bots nasu za su jira har sai kun sake buɗe shi.",
    own: "Ba za ku iya rufe asusunku ba. Wani mai mallaka zai iya.",
    reopen: "Sake buɗe asusun",
    reopenHint: "Za su shiga kamar da, su sami Bots da hirarrakinsu.",
    done: "An rufe asusun {{name}}.",
    undo: "Warware",
    reopened: "An sake buɗe asusun {{name}}.",
    failed: "An kasa canza asusun. Ku sake gwadawa.",
  },
};
