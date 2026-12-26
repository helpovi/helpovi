import type { Translated } from "../../translation";

export const transfer: Translated = {
  title: "Pārcelt darbvietu",
  intro: "Pārnesiet iestatījumus un Botus uz citu Novogent vai atnesiet tos no tāda.",
  settings: {
    title: "Darbvietas iestatījumi",
    explain:
      "Vienā failā: darbības politika, mērķi un projekti, Botu pakļautība, tas, ko katrs Bots pārzina, un budžeti. Citā Novogent tie tiek importēti kā īpašnieka izmaiņas, un katru var atsaukt izmaiņu vēsturē. Cilvēki, amati un vēsture paliek šeit.",
    export: "Eksportēt iestatījumus",
    exporting: "Eksportē…",
    exportFailed: "Neizdevās eksportēt iestatījumus. Mēģiniet vēlreiz.",
    import: "Importēt iestatījumus",
    importing: "Importē…",
    ownerOnly: "Tikai īpašnieks var iznest iestatījumus un Botus no šīs darbvietas vai tos ienest.",
    notSettings: "Tas nav Novogent iestatījumu fails.",
    tooLong: "Darbības politika šajā failā ir pārāk gara, lai to iekļautu Botu norādījumos.",
    unreachable:
      "Pašlaik nevar nolasīt Botu datus, tāpēc nekas nav importēts. Pēc brīža mēģiniet vēlreiz.",
    importFailed: "Neizdevās importēt iestatījumus. Mēģiniet vēlreiz.",
    done: "Iestatījumi importēti.",
    broughtIn: "Importēts: {{list}}.",
    nothing: "Šai darbvietai jau ir šādi iestatījumi.",
    match:
      "Pagaidām nekas nav mainīts. Katram Botam no faila izvēlieties citu šejienes Botu. Boti, kuru ID sakrīt, saņem iestatījumus no faila.",
    choose: "Izvēlieties Botu",
    notEnough:
      "Nepietiek pieejamu Botu. Savienojiet to datorus vai importējiet trūkstošos Botu failus un tad vēlreiz izvēlieties iestatījumu failu.",
    cycle: "Šāda pakļautība veidotu apli. Pārbaudiet izvēlētos Botus un komandas struktūru.",
    summary: {
      policy: "darbības politika",
      goals_zero: "{{count}} mērķu",
      goals_one: "{{count}} mērķis",
      goals_other: "{{count}} mērķi",
      projects_zero: "{{count}} projektu",
      projects_one: "{{count}} projekts",
      projects_other: "{{count}} projekti",
      bots_zero: "{{count}} Botu pakļautība un pārziņa",
      bots_one: "{{count}} Bota pakļautība un pārziņa",
      bots_other: "{{count}} Botu pakļautība un pārziņa",
      budgets_zero: "{{count}} budžetu",
      budgets_one: "{{count}} budžets",
      budgets_other: "{{count}} budžeti",
    },
  },
  bots: {
    title: "Boti",
    explain:
      "Katrs Bots pārceļas savā failā ar norādījumiem, atmiņu, prasmēm un rutīnām. Atslēgas un pierakstīšanās dati paliek šeit.",
    export: "Eksportēt",
    exportFailed: "Neizdevās eksportēt Botu {{name}}. Mēģiniet vēlreiz.",
    import: "Importēt Bota failu",
  },
  webhooks: {
    title: "Atjaunojamie webhook",
    explain:
      "Kāds, kurš vairs nav īpašnieks, zina šo webhook slepenās atslēgas un joprojām var palaist rutīnas. Atveriet katru webhook, izveidojiet jaunu slepeno atslēgu un ielīmējiet to pakalpojumā, kas to izsauc.",
    unknown: "Pašlaik nevar pārbaudīt, kuriem webhook vajadzīga jauna slepenā atslēga.",
  },
};
