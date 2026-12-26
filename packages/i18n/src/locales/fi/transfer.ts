import type { Translated } from "../../translation";

export const transfer: Translated = {
  title: "Siirrä työtila",
  intro: "Vie asetukset ja Botit toiseen Novogentiin tai tuo ne sellaisesta.",
  settings: {
    title: "Työtilan asetukset",
    explain:
      "Toimintaperiaatteet, tavoitteet ja projektit, kunkin Botin raportointisuhde ja vastuualueet sekä budjetit yhdessä tiedostossa. Toisessa Novogentissa ne tulevat voimaan omistajan muutoksina, ja jokaisen voi kumota muutoshistoriassa. Ihmiset, tittelit ja historia jäävät tänne.",
    export: "Vie asetukset",
    exporting: "Viedään…",
    exportFailed: "Asetuksia ei voitu viedä. Yritä uudelleen.",
    import: "Tuo asetukset",
    importing: "Tuodaan…",
    ownerOnly: "Vain omistaja voi viedä asetukset ja Botit tästä työtilasta tai tuoda ne.",
    notSettings: "Tämä ei ole Novogentin asetustiedosto.",
    tooLong: "Tiedoston toimintaperiaatteet ovat liian pitkät Bottien ohjeisiin.",
    unreachable:
      "Botteja ei voi lukea juuri nyt, joten mitään ei tuotu. Yritä hetken päästä uudelleen.",
    importFailed: "Asetuksia ei voitu tuoda. Yritä uudelleen.",
    done: "Asetukset tuotu.",
    broughtIn: "Tuotiin: {{list}}.",
    nothing: "Työtilassa on jo nämä asetukset.",
    match:
      "Mikään ei ole vielä muuttunut. Valitse kullekin tiedoston Botille eri Botti täältä. Botit, joiden tunniste täsmää, saavat asetuksensa tiedostosta.",
    choose: "Valitse Botti",
    notEnough:
      "Vapaita Botteja ei ole tarpeeksi. Yhdistä niiden tietokoneet tai tuo puuttuvat Botti-tiedostot ja valitse sitten asetustiedosto uudelleen.",
    cycle: "Näistä raportointisuhteista syntyisi kehä. Tarkista valitsemasi Botit ja tiimikaavio.",
    summary: {
      policy: "toimintaperiaatteet",
      goals_one: "{{count}} tavoite",
      goals_other: "{{count}} tavoitetta",
      projects_one: "{{count}} projekti",
      projects_other: "{{count}} projektia",
      bots_one: "{{count}} Botin raportointisuhde ja vastuualueet",
      bots_other: "{{count}} Botin raportointisuhteet ja vastuualueet",
      budgets_one: "{{count}} budjetti",
      budgets_other: "{{count}} budjettia",
    },
  },
  bots: {
    title: "Botit",
    explain:
      "Jokainen Botti siirtyy omana tiedostonaan, mukanaan ohjeet, muisti, taidot ja rutiinit. Avaimet ja kirjautumiset jäävät tänne.",
    export: "Vie",
    exportFailed: "{{name}} jäi viemättä. Yritä uudelleen.",
    import: "Tuo Botti-tiedosto",
  },
  webhooks: {
    title: "Uusittavat webhookit",
    explain:
      "Joku, joka ei ole enää omistaja, tietää näiden webhookien salaiset avaimet ja voi yhä käynnistää rutiinit. Avaa jokainen, luo uusi salainen avain ja liitä se palveluun, joka kutsuu webhookia.",
    unknown: "Juuri nyt ei voi tarkistaa, mitkä webhookit tarvitsevat uuden salaisen avaimen.",
  },
};
