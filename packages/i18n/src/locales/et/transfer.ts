import type { Translated } from "../../translation";

export const transfer: Translated = {
  title: "Tööruumi kolimine",
  intro: "Vii seaded ja Botid teise Novogenti või too need sealt siia.",
  settings: {
    title: "Tööruumi seaded",
    explain:
      "Ühes failis on tegevuspõhimõtted, eesmärgid ja projektid, iga Boti juht ja vastutusala ning eelarved. Teises Novogentis lisanduvad need omaniku muudatustena: igaüks on muudatuste logis ja seda saab tagasi võtta. Inimesed, ametinimetused ja ajalugu jäävad siia.",
    export: "Ekspordi seaded",
    exporting: "Eksportimine…",
    exportFailed: "Seadeid ei õnnestunud eksportida. Proovi uuesti.",
    import: "Impordi seaded",
    importing: "Importimine…",
    ownerOnly: "Ainult omanik viib seaded ja Botid sellest tööruumist välja või toob need sisse.",
    notSettings: "See pole Novogenti seadete fail.",
    tooLong: "Selle faili tegevuspõhimõtted on Bottide juhiste jaoks liiga pikad.",
    unreachable:
      "Botte ei saa praegu lugeda, nii et midagi ei imporditud. Proovi hetke pärast uuesti.",
    importFailed: "Seadeid ei õnnestunud importida. Proovi uuesti.",
    done: "Seaded imporditud.",
    broughtIn: "Imporditud: {{list}}.",
    nothing: "Need seaded on selles tööruumis juba olemas.",
    match:
      "Midagi pole veel muutunud. Vali igale failis olevale Botile siit eraldi Bot. Kui ID on sama, saab Bot oma seaded failist.",
    choose: "Vali Bot",
    notEnough:
      "Saadaolevaid Botte on liiga vähe. Ühenda nende arvutid või impordi puuduvad Bottide failid ja vali siis seadete fail uuesti.",
    cycle: "Nii tekiks juhtide ahelas ring. Kontrolli valitud Botte ja tiimi struktuuri.",
    summary: {
      policy: "tegevuspõhimõtted",
      goals_one: "{{count}} eesmärk",
      goals_other: "{{count}} eesmärki",
      projects_one: "{{count}} projekt",
      projects_other: "{{count}} projekti",
      bots_one: "{{count}} Boti juht ja vastutusala",
      bots_other: "{{count}} Boti juhid ja vastutusalad",
      budgets_one: "{{count}} eelarve",
      budgets_other: "{{count}} eelarvet",
    },
  },
  bots: {
    title: "Botid",
    explain:
      "Iga Bot kolib omaette failina koos oma juhiste, mälu, oskuste ja rutiinidega. Võtmed ja sisselogimised jäävad siia.",
    export: "Ekspordi",
    exportFailed: "Botti {{name}} ei õnnestunud eksportida. Proovi uuesti.",
    import: "Impordi Boti fail",
  },
  webhooks: {
    title: "Uuendamist vajavad webhookid",
    explain:
      "Keegi, kes pole enam omanik, teab nende webhookide salavõtmeid ja saab rutiine endiselt käivitada. Ava igaüks neist, loo uus salavõti ja kleebi see teenusesse, mis webhooki kasutab.",
    unknown: "Praegu ei saa kontrollida, millised webhookid vajavad uut salavõtit.",
  },
};
