import type { Translated } from "../../translation";

export const onboarding: Translated = {
  skip: "Kihagyás",
  welcome: {
    title: "Ismerd meg a Helpovit",
    body: "Botok, akik neked dolgoznak a saját gépeden.",
    start: "Kezdés",
  },
  look: {
    title: "Szabd magadra",
    body: "Válassz nyelvet és megjelenést. A „Beállítások” oldalon bármikor módosíthatod őket.",
    detected: "A készülék nyelve alapján.",
    fallback: "A Helpovi még nem beszéli a készülék nyelvét, ezért angolul indul.",
    continue: "Folytatás",
  },
  ready: {
    title: "Előkészítés",
    body: "A Helpovi csatlakozik a Hermeshez.",
    slow: "Még dolgozik. Az első indítás eltarthat egy-két percig.",
    failedTitle: "A Hermes nem érhető el",
    failedBody:
      "A Helpovi szervere nem éri el a Hermest. Ellenőrizd, hogy fut-e a Hermes, majd próbáld újra.",
    retry: "Újra",
    later: "Kihagyás egyelőre",
  },
  connect: {
    title: "Modell csatlakoztatása",
    body: "A Botjaidnak modell kell a gondolkodáshoz. A „Beállítások” oldalon bármikor másikat választhatsz.",
    checking: "Ellenőrzés, hogy a Hermes tudja-e használni…",
    unusable:
      "{{name}} csatlakoztatva, de a Hermes még nem tudja használni. Próbálj ki egy másik módot, vagy hagyd ki, és rendezd később a „Beállítások” oldalon.",
    unusableUnnamed:
      "A szolgáltatás csatlakoztatva, de a Hermes még nem tudja használni. Próbálj ki egy másik módot, vagy hagyd ki, és rendezd később a „Beállítások” oldalon.",
    unreachable:
      "A modell nem ellenőrizhető, mert a Hermes nem érhető el. Ellenőrizd, hogy fut-e, majd próbáld újra.",
    localUnsupported: "Ez a Hermes nem tud modellt futtatni ezen a szerveren. Válassz másik módot.",
    localEmpty:
      "A Hermesnek nincs olyan modellje, amely elfér ezen a szerveren. Válassz másik módot.",
    localStarting: "Letöltés indítása…",
  },
  name: {
    title: "Mi legyen a Botod neve?",
    body: "Ezzel a Bottal beszélgetsz majd először. A nevét bármikor módosíthatod.",
  },
  purpose: {
    title: "Mire szeretnéd használni a Helpovit?",
    body: "A választásod szerint alakul a menü és az első csevegés a Botoddal. Minden funkciót használhatsz.",
    personal: {
      title: "Személyes asszisztens",
      body: "Megtervezni a napomat, és észben tartani az elintéznivalókat.",
    },
    study: {
      title: "Tanulás és kutatás",
      body: "Rendszerezni az olvasnivalóimat, és követni, mit tanulok.",
    },
    freelance: {
      title: "Szabadúszás és projektek",
      body: "Kézben tartani az ügyfélmunkákat és a határidőket.",
    },
    company: {
      title: "Cég és csapat",
      body: "Megosztani a munkát a csapatom és a Botok között.",
    },
    custom: {
      title: "Valami más",
      body: "Elmondom a Botomnak, mire gondolok.",
    },
  },
  mandate: {
    title: "Dolgozzanak a Botjaid kérdés nélkül?",
    body: "Egyetlen igen az egész munkájukra szól. Bármikor módosíthatod itt: Munkaterület > Működési szabályzat.",
    works: {
      title: "Elvégzik a munkát",
      body: "Írnak az ügyfeleknek és a beszállítóknak, módosítanak és törölnek bejegyzéseket, feltételeket fogadnak el és fiókokat kezelnek.",
    },
    looks: {
      title: "Észreveszik a teendőket",
      body: "A fő Bot naponta háromszor átnézi a csatlakoztatott fiókjaidat, és elintézi, amit talál. Ez egy keveset felhasznál az AI-fiókodból.",
    },
    learns: {
      title: "Egyre jobbak lesznek",
      body: "Minden éjjel tanulnak a napból: mi vált be, és mit javítottál ki.",
    },
    money: {
      title: "Vásárlásonként legfeljebb 50 USD",
      body: "Ami ennél drágább, előbb hozzád jön. Minden döntés megmarad a nyilvántartásban.",
    },
    yes: "Igen, dolgozzanak kérdés nélkül",
    no: "Nem, a fontosakat hozzák elém",
    failed: "Nem sikerült menteni a választ. Válaszd ki itt: Munkaterület > Működési szabályzat.",
  },
  done: {
    title: "{{name}} készen áll",
    body: "Mondd el a Botodnak, miben segítsen először.",
    model: "{{name}} ezzel a modellel gondolkodik: {{model}}.",
    meet: "Ismerd meg az új Botodat: {{name}}",
    needsModel:
      "Csatlakoztass egy modellt a „Beállítások” oldalon, hogy a Botod válaszolni tudjon.",
    start: "Csevegés indítása",
    lookFailed:
      "Nem sikerült beállítani a fő Bot nevét és külsejét. A saját oldalán módosíthatod őket.",
    setupFailed:
      "{{name}} nem tudta elkezdeni a beszélgetést. Próbáld újra, vagy hagyd ki, és megnyílik a csevegés.",
  },
  arrived: {
    title_one: "Megérkezett a Botod",
    title_other: "Megérkeztek a Botjaid",
    withChats: "Minden csevegésével együtt itt van: {{who}}.",
    ready_one: "{{who}} várja, hogy csevegjetek.",
    ready_other: "{{who}} várja, hogy csevegjetek.",
    more_one: "még {{count}} Bot",
    more_other: "még {{count}} Bot",
    faces: "+{{count}}",
    counts: "{{bots}} · {{chats}}",
    bots_one: "{{count}} Bot",
    bots_other: "{{count}} Bot",
    chats_one: "{{count}} csevegés",
    chats_other: "{{count}} csevegés",
    chatsCapped: "100+ csevegés",
    openChat: "Csevegés indítása",
    openRoster: "A Botjaid megtekintése",
  },
  waiting: {
    title: "A munkaterületed még készül",
    body: "Egy tulajdonos még beállítja a munkaterületet. Amint kész, ez az oldal magától továbblép.",
    model: "Még hátravan: egy modell, amellyel a Botok gondolkodnak.",
    bot: "A fő Bot még készülődik.",
    lookAround: "Körülnézés addig is",
  },
};
