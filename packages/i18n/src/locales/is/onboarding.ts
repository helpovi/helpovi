import type { Translated } from "../../translation";

export const onboarding: Translated = {
  skip: "Sleppa",
  welcome: {
    title: "Kynnstu Helpovi",
    body: "Bottar sem vinna fyrir þig á þinni eigin tölvu.",
    start: "Byrja",
  },
  look: {
    title: "Hafðu þetta eftir þínu höfði",
    body: "Veldu tungumál og útlit. Þú getur alltaf breytt því í stillingum.",
    detected: "Valið eftir tungumáli tækisins.",
    fallback: "Helpovi kann ekki tungumál tækisins enn og byrjar því á ensku.",
    continue: "Halda áfram",
  },
  ready: {
    title: "Verið er að gera allt klárt",
    body: "Helpovi er að tengjast Hermes.",
    slow: "Enn í gangi. Fyrsta ræsing getur tekið eina til tvær mínútur.",
    failedTitle: "Ekkert samband við Hermes",
    failedBody:
      "Helpovi-netþjónninn nær ekki sambandi við Hermes. Athugaðu hvort Hermes sé í gangi og reyndu aftur.",
    retry: "Reyna aftur",
    later: "Sleppa í bili",
  },
  connect: {
    title: "Tengja líkan",
    body: "Bottarnir þínir þurfa líkan til að hugsa með. Þú getur alltaf skipt um það í stillingum.",
    checking: "Athugar hvort Hermes geti notað það…",
    unusable:
      "Tengingin við {{name}} tókst, en Hermes getur ekki notað þjónustuna enn. Prófaðu aðra leið, eða slepptu þessu og lagaðu það í stillingum.",
    unusableUnnamed:
      "Tengingin við þjónustuna tókst, en Hermes getur ekki notað hana enn. Prófaðu aðra leið, eða slepptu þessu og lagaðu það í stillingum.",
    unreachable:
      "Ekkert samband við Hermes til að prófa líkanið. Athugaðu hvort Hermes sé í gangi og reyndu aftur.",
    localUnsupported: "Hermes getur ekki keyrt líkön á þessum netþjóni. Veldu aðra leið.",
    localEmpty: "Hermes er ekki með neitt líkan sem passar á þennan netþjón. Veldu aðra leið.",
    localStarting: "Byrjar að sækja…",
  },
  name: {
    title: "Hvað á Bottinn þinn að heita?",
    body: "Þetta er Bottinn sem þú spjallar fyrst við. Þú getur alltaf breytt nafninu.",
  },
  purpose: {
    title: "Í hvað viltu nota Helpovi?",
    body: "Valið mótar valmyndina og fyrsta spjallið við Bottann þinn. Allir eiginleikar standa þér opnir.",
    personal: {
      title: "Persónulegur aðstoðarmaður",
      body: "Skipuleggja daginn og halda utan um það sem þarf að gera.",
    },
    study: {
      title: "Nám og rannsóknir",
      body: "Halda utan um lesefnið og það sem ég læri.",
    },
    freelance: {
      title: "Sjálfstæð vinna og verkefni",
      body: "Halda utan um vinnu fyrir viðskiptavini og skilafresti.",
    },
    company: {
      title: "Fyrirtæki og teymi",
      body: "Skipta vinnunni milli teymisins og Bottanna.",
    },
    custom: {
      title: "Eitthvað annað",
      body: "Segja Bottanum mínum hvað ég er með í huga.",
    },
  },
  mandate: {
    title: "Eiga Bottarnir þínir að vinna án þess að spyrja?",
    body: "Eitt já gildir um alla þeirra vinnu. Þú getur breytt því hvenær sem er undir Vinnusvæði > Starfsstefna.",
    works: {
      title: "Þeir ljúka verkinu",
      body: "Þeir skrifa viðskiptavinum og birgjum, breyta og eyða færslum, samþykkja skilmála og sjá um reikninga.",
    },
    looks: {
      title: "Þeir sjá hvað þarf að gera",
      body: "Aðalbottinn lítur yfir tengdu reikningana þína þrisvar á dag og sinnir því sem hann finnur. Það notar svolítið af gervigreindarreikningnum þínum.",
    },
    learns: {
      title: "Þeir verða betri",
      body: "Á hverri nóttu læra þeir af deginum: hvað virkaði og hvað þú leiðréttir.",
    },
    money: {
      title: "Allt að 50 USD fyrir hver kaup",
      body: "Allt dýrara kemur fyrst til þín. Allar ákvarðanir eru skráðar.",
    },
    yes: "Já, vinna án þess að spyrja",
    no: "Nei, ég fæ mikilvægu málin",
    failed: "Ekki tókst að vista svarið þitt. Veldu það undir Vinnusvæði > Starfsstefna.",
  },
  done: {
    title: "{{name}} getur byrjað",
    body: "Segðu Bottanum þínum hvað þú vilt fá hjálp með fyrst.",
    model: "{{name}} hugsar með líkaninu {{model}}.",
    meet: "Þetta er {{name}}",
    needsModel: "Tengdu líkan í stillingum svo að Bottinn þinn geti svarað.",
    start: "Byrja að spjalla",
    lookFailed:
      "Ekki tókst að gefa aðalbottanum nafn og útlit. Þú getur breytt hvoru tveggja á síðunni hans.",
    setupFailed:
      "{{name}} gat ekki hafið samtalið. Reyndu aftur eða slepptu þessu til að opna spjallið.",
  },
  arrived: {
    title_one: "{{count}} Botti er kominn til þín",
    title_other: "{{count}} Bottar eru komnir til þín",
    withChats: "Með í för ásamt öllum samtölum: {{who}}.",
    ready_one: "Til í spjall: {{who}}.",
    ready_other: "Til í spjall: {{who}}.",
    more_one: "{{count}} í viðbót",
    more_other: "{{count}} í viðbót",
    faces: "+{{count}}",
    counts: "{{bots}} · {{chats}}",
    bots_one: "{{count}} Botti",
    bots_other: "{{count}} Bottar",
    chats_one: "{{count}} samtal",
    chats_other: "{{count}} samtöl",
    chatsCapped: "100+ samtöl",
    openChat: "Byrja að spjalla",
    openRoster: "Sjá Bottana þína",
  },
  waiting: {
    title: "Verið er að setja vinnusvæðið upp",
    body: "Sá sem setti Helpovi upp er ekki búinn enn. Þessi síða heldur sjálfkrafa áfram þegar allt er klárt.",
    model: "Vantar enn: líkan sem Bottarnir geta hugsað með.",
    bot: "Aðalbottinn er enn að gera sig kláran.",
    lookAround: "Skoða sig um samt",
  },
};
