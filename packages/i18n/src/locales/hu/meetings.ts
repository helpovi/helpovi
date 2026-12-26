import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Jegyzetelő ({{company}})",
  notice:
    "Szia, AI-asszisztens vagyok ({{company}}), és ebben a hívásban jegyzetelek annak, aki megkért rá. A Google feliratait olvasom, hangot és képet nem rögzítek. Ha nem kérsz jegyzetet, távolíts el a hívásból.",
  title: "Értekezleti jegyzetek",
  untitled: "Google Meet-hívás",
  intro:
    "Küldd be {{name}} Botot egy Google Meet-hívásba, amelyet te indítasz, vagy amelyre meghívtak. Utána itt lesz az összefoglaló, a döntések és a feladatok.",
  loadError: "Az értekezleteidet nem sikerült betölteni.",
  setUp: {
    title: "{{name}} felkészítése a hívásokra",
    body: "{{name}} számára kell a Hermes Agent Google Meet-bővítménye és egy saját böngésző. A letöltés néhány percig tart, és ingyenes.",
    action: "Beállítás",
    working: "Felkészülés a hívásokra. Ez néhány percig tart, elhagyhatod ezt az oldalt.",
    failed:
      "A beállítás nem fejeződött be. Ellenőrizd, hogy a szerver kapcsolódik-e, és van-e szabad helye, majd próbáld újra.",
    failedStart: "A beállítást nem sikerült elindítani.",
    owner: "Ezt előbb egy tulajdonosnak kell beállítania. Ezen az oldalon egyetlen koppintás.",
  },
  unfit: {
    title: "{{name}} itt nem tud hívásokhoz csatlakozni",
    body: "A számítógépe vagy a rajta lévő Google Meet-bővítmény verziója nem megfelelő. Egy Novogent-frissítés visszahozhatja.",
  },
  away: "{{name}} számítógépe most nem válaszol, ezért nem tud hívásba lépni.",
  noRight:
    "A jegyzeteidet itt olvashatod. Ahhoz, hogy {{name}} Botot hívásba küldd, jogosultság kell ahhoz, hogy munkát adj neki.",
  start: {
    title: "Jegyzetelés egy hívásban",
    link: "Google Meet-link",
    linkHint: "Egyszerre egy hívás, például meet.google.com/abc-defg-hij",
    language: "A hívás nyelve",
    action: "Jegyzetelés",
    failed: "Nem sikerült {{name}} Botot a hívásba küldeni. Próbáld újra.",
    refused: {
      link: "Ez nem egy Google Meet-hívás linkje. Másold ki a meghívóból vagy magából a hívásból.",
      busy: "Egy Bot már valaki számára hívásban van. Egyszerre csak egy hívásban készül jegyzet.",
      held: "{{name}} szünetel, vagy elfogyott az e havi költségkerete.",
      notReady:
        "{{name}} még nem áll készen a hívásokra. Nézz vissza kicsit később erre az oldalra.",
    },
  },
  upcoming: {
    title: "A naptáradból",
    footer: "A következő 24 óra hívásai. Válassz egyet, majd nyomd meg a „Jegyzetelés” gombot.",
    none: "A következő 24 órában nincs Google Meet-hívás.",
    failed: "A naptáradat nem sikerült olvasni.",
    connect: "Csatlakoztasd a Google Naptárat",
    connectNote: "Utána itt választhatsz hívást, és nem kell beillesztened a linket.",
  },
  facts: {
    title: "Mielőtt elkezded",
    notice:
      "{{name}} előbb beírja a hívás csevegésébe, hogy jegyzetel. Ha nem tudja, kilép, és nem jegyzetel.",
    enters:
      "Olyan néven csatlakozik, amely jelzi, hogy jegyzetel, és a hívásban valakinek be kell engednie. {{minutes}} percnyi várakozás után kilép.",
    server:
      "A Google Meet elutasíthat egy adatközpontban lévő szervert. Ha ez megtörténik, itt látod.",
    source:
      "A jegyzetek a Google saját felirataiból készülnek, ezért egy név vagy szám lehet hibás. Hang és videó nem készül.",
    kept: "A hívás szövege {{days}} napig, csak neked marad meg, aztán törlődik. Egyszer elolvassa a {{name}} által használt AI-szolgáltatás, hogy megírja a jegyzeteket.",
  },
  list: {
    title: "A hívásaid",
    footer:
      "Csak te látod őket. A jegyzetek addig maradnak, amíg nem törlöd őket, vagy a Botot véglegesen nem törlik.",
    empty: "Még nincs hívás.",
  },
  stage: {
    starting: "Csatlakozás a híváshoz",
    waiting: "Vár a beengedésre",
    joined: "Szól a hívás résztvevőinek",
    noting: "Jegyzetel",
    notingFor_one: "{{count}} perce jegyzetel",
    notingFor_other: "{{count}} perce jegyzetel",
    writing: "A jegyzetek írása",
    done: "A jegyzetek készen vannak",
    failed: "A jegyzetek nem készültek el",
    empty: "Senki sem szólalt meg, ezért nincs jegyzet",
    ended: "Véget ért",
  },
  hint: {
    waiting: "Engedd be a hívásból. Az ott látható neve jelzi, hogy jegyzetel.",
    captions: "A Google feliratai nem kapcsoltak be, ezért még semmi sincs leírva.",
    language: "A Google feliratai más nyelven maradtak, mint amit választottál.",
  },
  reason: {
    nobody: "{{minutes}} perc alatt senki sem engedte be, ezért {{name}} kilépett.",
    refused:
      "A Google Meet vagy a házigazda elutasította {{name}} belépését. Ez előfordulhat, ha a számítógépe adatközpontban lévő szerver.",
    notice: "{{name}} nem tudott írni a hívás csevegésébe, ezért kilépett, és nem jegyzetelt.",
    over: "Mindenki elhagyta a hívást.",
    left: "{{name}} a hívás vége előtt kilépett.",
    removed: "Valaki eltávolította {{name}} Botot a hívásból.",
    long: "{{name}} {{hours}} óra után kilépett, ennyi ideig marad legfeljebb egy hívásban.",
    unfit:
      "A Google Meet-bővítmény megváltozott, ezért {{name}} már nem tudja bejelenteni magát. Nem csatlakozott.",
    failed: "A híváshoz a kapcsolat megszakadt.",
  },
  trouble: {
    held: "{{name}} szünetel, vagy elfogyott az e havi költségkerete. A szöveg megmaradt, ezért újrapróbálhatod.",
    signedOut:
      "{{name}} AI-szolgáltatásába nincs bejelentkezés ehhez. A szöveg megmaradt, ezért újrapróbálhatod.",
    model: "{{name}} AI-szolgáltatása nem adott használható választ. Próbáld újra.",
    interrupted: "{{name}} számítógépe nem válaszolt. Próbáld újra.",
  },
  leave: "Kilépés most",
  leaveFailed: "{{name}} nem kapta meg az üzenetet. Ha bent marad, távolítsd el magad a hívásból.",
  open: "Jegyzetek megnyitása",
  close: "Bezárás",
  again: "Jegyzetek megírása",
  againFailed: "Nem sikerült elkezdeni az írást. Próbáld újra.",
  loadOne: "Ezt a hívást nem sikerült betölteni.",
  gone: "Ez a hívás már nincs itt.",
  summary: "Összefoglaló",
  decisions: "Döntések",
  tasks: {
    title: "Feladatok",
    footer:
      "A táblán lévő kártyát mindenki látja, aki ott dolgozik. Rajta áll, ki vállalta a feladatot.",
    nobody: "Senkit sem neveztek meg",
    outside: "{{who}}, nem tagja a munkaterületnek",
    add: "Kártya hozzáadása",
    added: "A táblán",
    all_one: "{{count}} kártya hozzáadása",
    all_other: "{{count}} kártya hozzáadása",
    failed: "A kártyát nem sikerült hozzáadni. Próbáld újra.",
  },
  card: {
    who: "Vállalta: {{name}}",
    when: "Mikor: {{when}}",
    from: "Egy hívás jegyzeteiből: {{title}}",
  },
  words: {
    title: "Ami elhangzott",
    footer:
      "Csak neked marad meg eddig: {{date}}. A korábban készült biztonsági mentésekben még benne van.",
    forget: "Szöveg törlése",
    ask: "Törlöd az elhangzottakat?",
    body: "A jegyzetek megmaradnak. Ezután nem írhatók meg újra.",
    failed: "A szöveget nem sikerült törölni.",
  },
  delete: {
    action: "Hívás törlése",
    ask: "Törlöd ezt a hívást?",
    body: "A jegyzetei és a szövege végleg törlődnek. A hozzáadott kártyák megmaradnak.",
    failed: "A hívást nem sikerült törölni.",
    done: "Hívás törölve",
  },
};
