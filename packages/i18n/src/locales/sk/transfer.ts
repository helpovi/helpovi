import type { Translated } from "../../translation";

export const transfer: Translated = {
  title: "Presunúť pracovný priestor",
  intro: "Preneste nastavenia a Boty do iného Novogentu alebo ich z neho načítajte.",
  settings: {
    title: "Nastavenia pracovného priestoru",
    explain:
      "Zásady fungovania, ciele a projekty, zaradenie každého Bota a čo má na starosti, aj rozpočty, všetko v jednom súbore. Iný Novogent ich prevezme ako zmeny svojho vlastníka: každá bude v histórii zmien a dá sa vrátiť späť. Ľudia, pozície a história ostávajú tu.",
    export: "Exportovať nastavenia",
    exporting: "Exportuje sa…",
    exportFailed: "Nepodarilo sa exportovať nastavenia. Skúste to znova.",
    import: "Importovať nastavenia",
    importing: "Importuje sa…",
    ownerOnly:
      "Nastavenia a Boty z tohto pracovného priestoru vynáša alebo do neho načítava len vlastník.",
    notSettings: "Toto nie je súbor s nastaveniami Novogentu.",
    tooLong: "Zásady fungovania v tomto súbore sú na pokyny pre Boty príliš dlhé.",
    unreachable:
      "Boty sa teraz nedajú načítať, preto sa nič neimportovalo. Skúste to o chvíľu znova.",
    importFailed: "Nepodarilo sa importovať nastavenia. Skúste to znova.",
    done: "Nastavenia importované.",
    broughtIn: "Prevzaté: {{list}}.",
    nothing: "Tento pracovný priestor už tieto nastavenia má.",
    match:
      "Zatiaľ sa nič nezmenilo. Ku každému Botovi zo súboru tu vyberte iného Bota. Boty so zhodným ID dostanú svoje nastavenia zo súboru.",
    choose: "Vyberte Bota",
    notEnough:
      "K dispozícii nie je dosť Botov. Pripojte ich počítače alebo importujte chýbajúce súbory Botov a potom znova vyberte súbor s nastaveniami.",
    cycle:
      "Pri takomto zaradení by Boty spadali pod seba dookola. Skontrolujte výber Botov a štruktúru tímu.",
    summary: {
      policy: "zásady fungovania",
      goals_one: "{{count}} cieľ",
      goals_few: "{{count}} ciele",
      goals_many: "{{count}} cieľa",
      goals_other: "{{count}} cieľov",
      projects_one: "{{count}} projekt",
      projects_few: "{{count}} projekty",
      projects_many: "{{count}} projektu",
      projects_other: "{{count}} projektov",
      bots_one: "{{count}} Bot (zaradenie a čo má na starosti)",
      bots_few: "{{count}} Boty (zaradenie a čo majú na starosti)",
      bots_many: "{{count}} Bota (zaradenie a čo má na starosti)",
      bots_other: "{{count}} Botov (zaradenie a čo majú na starosti)",
      budgets_one: "{{count}} rozpočet",
      budgets_few: "{{count}} rozpočty",
      budgets_many: "{{count}} rozpočtu",
      budgets_other: "{{count}} rozpočtov",
    },
  },
  bots: {
    title: "Boty",
    explain:
      "Každý Bot sa presúva ako samostatný súbor s pokynmi, pamäťou, zručnosťami a rutinami. Kľúče a prihlásenia ostávajú tu.",
    export: "Exportovať",
    exportFailed: "Nepodarilo sa exportovať Bota {{name}}. Skúste to znova.",
    import: "Importovať súbor Bota",
  },
  webhooks: {
    title: "Webhooky, ktoré potrebujú nový kľúč",
    explain:
      "Niekto, kto už nie je vlastníkom, pozná tajné kľúče týchto webhookov a stále môže spúšťať ich rutiny. Každý otvorte, vytvorte nový tajný kľúč a vložte ho do služby, ktorá webhook volá.",
    unknown: "Teraz sa nedá zistiť, ktoré webhooky potrebujú nový tajný kľúč.",
  },
};
