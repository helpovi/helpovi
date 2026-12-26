import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Innskráning: {{name}}",
    workspaces: "Vinnusvæðin þín",
    remove: "Fjarlægja af þessum síma",
    connected: "Novogent er á {{host}}.",
    offline: "{{host}} svaraði ekki. Athugaðu nettenginguna eða hvort kveikt sé á netþjóninum.",
    serverTooOld: {
      title: "Uppfæra þarf þetta vinnusvæði",
      body: "{{host}} keyrir eldri útgáfu af Novogent en þetta forrit virkar með. Eigandinn getur uppfært hana á vefnum, undir Stillingar > Netþjónn.",
    },
    appTooOld: {
      title: "Uppfæra þarf forritið",
      reopen:
        "{{host}} keyrir nýrri útgáfu af Novogent og er með uppfærsluna. Lokaðu forritinu og opnaðu það aftur.",
      install:
        "{{host}} keyrir nýrri útgáfu af Novogent en þetta forrit virkar með. Settu upp nýjasta forritið og opnaðu það svo aftur.",
    },
  },
  signIn: {
    title: "Skrá inn á {{host}}",
    waiting: "Skráðu þig inn þar og samþykktu þennan kóða. Forritið skráir sig inn af sjálfu sér.",
    wrongPassword: "Netfangið eða lykilorðið er rangt.",
    tooMany: "Of margar tilraunir. Bíddu í mínútu og reyndu aftur.",
    denied: "Innskráningunni var hafnað í vafranum.",
    expired: "Kóðinn rann út áður en hann var samþykktur. Reyndu aftur.",
    failed: "Innskráningin tókst ekki. Athugaðu tenginguna og reyndu aftur.",
  },
  pair: {
    scan: "Skanna kóða",
    where:
      "Opnaðu Stillingar > Innskráning og öryggi á tölvu þar sem þú ert með innskráningu og sýndu kóða.",
    body: "Haltu aðeins áfram ef þú varst að skanna kóða úr þínu eigin Novogent.",
    noCamera:
      "Forritið má ekki nota myndavélina. Leyfðu það í stillingum símans eða sláðu inn veffangið.",
    unreachable: "{{host}} svaraði ekki. Athugaðu að síminn sé á netinu og nái sambandi þangað.",
    used: "Þessi kóði er útrunninn eða hefur þegar verið notaður. Sýndu nýjan og skannaðu hann.",
    other:
      "Þessi kóði er fyrir annan reikning á {{host}}. Til að skipta um reikning í þessum síma þarftu fyrst að skrá þig út þar.",
    failed: "Innskráningin tókst ekki. Reyndu aftur.",
  },
  lock: {
    title: "Forritslás",
    body: "Forritið biður um andlit, fingrafar eða aðgangskóða þegar þú kemur aftur í það og forritaskiptirinn felur efnið.",
    bodyAndroid:
      "Forritið biður um andlit, fingrafar eða skjálás þegar þú kemur aftur í það. Forritaskiptirinn felur efnið og ekki er hægt að taka skjámyndir af forritinu.",
    noPasscode: "Settu fyrst upp skjálás í stillingum símans.",
    locked: "Novogent er læst",
    unlock: "Aflæsa",
    ask: "Aflæsa Novogent",
  },
  files: {
    from: "Hvaðan?",
    library: "Myndir og myndbönd",
    camera: "Taka mynd",
    documents: "Skrár",
    paste: "Líma mynd",
    noPicture: "Engin mynd er á klippiborðinu.",
    noCamera: "Forritið má ekki nota myndavélina. Leyfðu það í stillingum símans.",
    notRead: "Ekki tókst að lesa þessa skrá. Reyndu aftur.",
    sending: "{{percent}}%",
    share: "Vista eða deila",
    shareNamed: "Vista eða deila: {{name}}",
    openElsewhere: "Opna í öðru forriti",
    noApp: "Ekkert forrit í þessum síma opnar {{name}}.",
    refused: "Þú mátt ekki opna þessa skrá.",
    options: "Sía og raða",
    seek: "Staða í {{name}}",
    zoom: "Glenntu tvo fingur eða bankaðu tvisvar til að skoða nánar.",
  },
  push: {
    blocked:
      "Síminn lokar á tilkynningar frá Novogent. Leyfðu þær í stillingum símans og kveiktu svo á þessu.",
    noPush:
      "Ekki tókst að skrá þennan síma fyrir tilkynningum hjá Google Play. Reyndu aftur síðar.",
    general: "Það eru fréttir fyrir þig. Opnaðu Novogent til að sjá þær.",
    sending: "Sendir svarið þitt",
    failed: "Ekki var tekið við svarinu. Opnaðu Novogent til að svara.",
    gone: "Það sem þessi tilkynning snerist um er ekki lengur hér.",
    channel: {
      requests: "Beiðnir og ákvarðanir",
      messages: "Skilaboð",
      calls: "Ósvöruð símtöl",
      routines: "Rútínur",
      company: "Vinna og fjárheimild",
    },
  },
  progress: {
    channel: "Bottar að vinna",
    stopping: "Stöðvar",
    failed: "Ekki tókst að stöðva. Opnaðu Novogent",
  },
  board: {
    choose: "Velja",
  },
  chat: {
    select: "Velja texta",
    selectHint: "Haltu inni á orði og dragðu að síðasta orðinu sem þú vilt.",
    emojiHint: "Sláðu inn hvaða emoji sem er af lyklaborðinu.",
  },
  groups: {
    link: {
      title: "Þessi sími þekkir ekki það vinnusvæði",
      body: "Tengillinn tilheyrir {{host}}. Bættu fyrst við því vinnusvæði, skráðu þig inn og opnaðu svo tengilinn aftur.",
    },
  },
  cards: {
    frameAsks: "Leyfa þessari síðu að halda áfram?",
    frameOpens: "Opna þetta veffang?",
    frameSends: "Senda Bottanum þetta?",
    frameYes: "Halda áfram",
  },
  company: {
    moveUnder: "Færa undir einhvern annan",
    moved: "Næsti yfirmaður Bottans {{name}} er nú {{to}}.",
    movedToTop: "{{name}} hefur nú engan næsta yfirmann.",
  },
  abilities: {
    toApp: "Fer aftur í forritið til að ljúka innskráningu á {{service}}.",
    openApp: "Opna forritið",
    shareCode: "Vista eða deila kóðanum",
    codeName: "kodi",
    shareFailed: "Ekki tókst að deila kóðanum. Reyndu aftur.",
  },
  settings: {
    textSize: "Fylgir textastærðinni í stillingum símans.",
    otherPerson: "Einhver annar skráði sig inn þar. Skráðu þig inn undir eigin nafni.",
    passkeyInBrowser: "Opnar þetta vinnusvæði í vafra símans.",
    pairAnother: "Skrá inn annan síma án þess að slá inn veffang eða lykilorð.",
    sendLink: "Senda tengilinn",
    openPhoneSettings: "Opna stillingar símans",
    notifyAlways:
      "Novogent lætur þig vita þegar Botti lýkur verki, þarf þig eða hefur fréttir úr rútínu, líka þegar forritið er lokað.",
    notifyWhileOpen:
      "Novogent lætur þig vita þegar Botti lýkur verki, þarf þig eða hefur fréttir úr rútínu, á meðan forritið er opið. Þegar því er lokað berst ekkert hingað.",
    notifyUnsupported:
      "Þessi sími hefur ekki Google Play þjónustur sem flytja tilkynningar, svo engar berast hingað.",
    menuHint: "Færðu síðu eða hóp með valkostahnappinum. Faldar síður eru áfram undir „Meira“.",
    menuEmpty: "Engar síður enn. Færðu síðu hingað með valkostahnappinum.",
    menuAllShown: "Allar síður eru í valmyndinni.",
    moveTo: "Færa í {{name}}",
    colour: {
      title: "Veldu lit",
      use: "Nota þennan lit",
      hue: "Litblær",
      saturation: "Mettun",
      brightness: "Birtustig",
    },
  },
  voice: {
    micDenied:
      "Forritið má ekki nota hljóðnemann. Leyfðu það í stillingum símans. Þú getur enn skrifað.",
    paused: "Eitthvað annað í símanum tók hljóðið. Símtalið er í bið.",
    resume: "Halda símtalinu áfram",
    speed: "Spilunarhraði {{speed}}",
    tooLong: "Þessi upptaka er of löng til að spila hér. Opnaðu hana í „Skrár“.",
    gestures:
      "Bankaðu til að smella, haltu inni til að hægrismella og dragðu til að velja. Tveir fingur skruna og klípa breytir aðdrætti.",
    whole: "Sýna allan skjáinn",
  },
  apps: {
    saves: "Vista þessa skrá?",
    noMicrophone:
      "Forritið má ekki nota hljóðnemann. Leyfðu það í stillingum símans og reyndu aftur.",
  },
  server: {
    workspaceThere:
      "Þetta vinnusvæði opnast aðeins á tölvu netþjónsins sjálfs. Settu upp fjaraðgang í stillingunum þar til að opna það hér.",
    copyCode: "Afrita kóðann",
    codeCopied: "Afritað",
    sendThere: "Senda í annað tæki",
    leavingPhone:
      "Þessi sími missir samband við vinnusvæðið á {{address}}. Opnaðu það eftir það hér á {{next}}.",
    leavingPhoneThere:
      "Þessi sími missir samband við vinnusvæðið. Eftir það opnast það aðeins á tölvu netþjónsins sjálfs, á http://localhost:{{port}}.",
    elsewhere: "Novogent er að flytja á nýtt veffang. Opnaðu það þar eftir augnablik.",
    onlyThere: "Novogent opnast nú aðeins á tölvu netþjónsins sjálfs. Notaðu þetta veffang þar.",
    notThereYet:
      "Ekkert svarar enn á nýja veffanginu úr þessum síma. Reyndu aftur eftir augnablik.",
  },
  notFound: {
    title: "Þessi síða er ekki til",
    home: "Fara á byrjunina",
  },
};
