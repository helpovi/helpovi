import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Fólk",
  intro: "Hver er með reikning, hvaða Botta hver og einn notar og hvað fleira viðkomandi má.",
  introInviter:
    "Boðstenglarnir sem þú hefur búið til. Hver þeirra leyfir einni manneskju að stofna reikning.",
  forbidden: "Aðeins eigandi eða einhver sem eigandi leyfir að bjóða fólki getur opnað þetta.",
  loadError: "Ekki tókst að sækja fólkið.",
  list: "Reikningar",
  closed: "Lokaðir reikningar",
  closedSince: "Lokað {{date}}",
  you: "{{name}} (þú)",
  everything: "Eigandi · allir Bottar og allar heimildir",
  role: {
    label: "Hlutverk",
    owner: "Eigandi",
    member: "Meðlimur",
    ownerHint:
      "Gerir allt á vinnusvæðinu og vinnur með öllum Bottum. Getur líka lesið samtöl allra en ekki skrifað í þau.",
    memberHint:
      "Notar Bottana sem þú veitir aðgang að og gerir það sem þú kveikir á hér fyrir neðan.",
    last: "Vinnusvæðið þarf einn eiganda, svo gerðu fyrst einhvern annan að eiganda.",
    made: "{{name}} er nú eigandi.",
    removed: "{{name}} er nú meðlimur.",
    failed: "Ekki tókst að breyta þessu. Reyndu aftur.",
  },
  chats: {
    title: "Samtöl allra",
    hint: "Lesa það sem fólk skrifar með Bottunum og í hópum",
    botRow: "Samtöl við fólk",
    personRow: "Lesa samtöl viðkomandi",
    intro:
      "Það sem allir skrifa með Bottunum og í hópum. Eigandi getur lesið það hér en ekki skrifað.",
    search: "Leita eftir nafni eða titli",
    person: "Manneskja",
    everyone: "Allir",
    bot: "Botti",
    everyBot: "Allir Bottar",
    nobody: "Enginn skráður",
    kind: {
      main: "Aðalspjall",
      topic: "Þráður",
      shared: "Sameiginlegur þráður",
      group: "Hópur",
    },
    archived: "Í geymslu",
    empty: "Enginn hefur skrifað neitt enn.",
    noMatch: "Ekkert samtal passar. Prófaðu annað nafn eða veldu alla.",
    failed:
      "Ekki tókst að sækja öll samtöl. Vantar: {{names}}. Athugaðu tölvu Bottans og reyndu aftur.",
    groupsFailed: "Hópar",
    more: "Sýna meira",
    messages: "Skilaboð",
    readFailed:
      "Ekki tókst að sækja þetta samtal. Athugaðu hvort kveikt sé á tölvu Bottans og reyndu aftur.",
    gone: "Ekki lengur til staðar",
    goneBody: "Þessu samtali hefur verið eytt.",
    refused: "Aðeins eigandi les samtöl annarra.",
    with: "Skrifað af: {{names}}",
    withNobody: "Enginn er skráður við þetta samtal",
    onlyRead: "Hér er aðeins hægt að lesa.",
    routine: "Rútína",
  },
  permissions: {
    title: "Á vinnusvæðinu",
    makeBots: "Búa til Botta",
    files: "Vinnumappa",
    budget: "Fjárheimild",
    invite: "Bjóða fólki",
  },
  hints: {
    makeBots:
      "Bottar sem viðkomandi býr til keyra skipanir í gámi en skref í vafra keyra á netþjóninum sjálfum. Kveiktu aðeins á þessu fyrir fólk sem þú treystir fyrir netþjóninum.",
    files: "Opna, breyta og eyða öllum skrám sem Bottarnir vinna með.",
    budget:
      "Sjá kostnaðinn og breyta fjárheimildum vinnusvæðisins og þeirra Botta sem viðkomandi notar.",
    invite: "Nýrri manneskju er ekki hægt að veita meira en viðkomandi hefur.",
  },
  switch: {
    makeBots: "{{name}} má búa til Botta",
    files: "{{name}} má nota vinnumöppuna",
    budget: "{{name}} má breyta fjárheimildum",
    invite: "{{name}} má bjóða fólki",
  },
  changedMeanwhile: "Einhver breytti þessu í millitíðinni. Skoðaðu það aftur og breyttu því svo.",
  saveFailed: "Ekki tókst að vista þetta. Reyndu aftur.",
  close: {
    title: "Loka reikningnum",
    hint: "Viðkomandi missir innskráningu alls staðar og getur ekki skráð sig inn. Samtölin og Bottarnir eru geymd þar til þú opnar reikninginn aftur.",
    own: "Þú getur ekki lokað eigin reikningi. Annar eigandi getur það.",
    reopen: "Opna reikninginn aftur",
    reopenHint: "Viðkomandi skráir sig inn eins og áður og fær Bottana sína og samtölin aftur.",
    done: "Reikningnum var lokað: {{name}}.",
    undo: "Afturkalla",
    reopened: "Reikningurinn var opnaður aftur: {{name}}.",
    failed: "Ekki tókst að breyta reikningnum. Reyndu aftur.",
  },
};
