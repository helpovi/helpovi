import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Bejelentkezve: {{name}}",
    workspaces: "A munkaterületeid",
    remove: "Eltávolítás erről a telefonról",
    connected: "Novogent itt: {{host}}.",
    offline:
      "{{host}} nem válaszolt. Ellenőrizd a kapcsolatodat, és hogy a szerver be van-e kapcsolva.",
    serverTooOld: {
      title: "Ezt a munkaterületet frissíteni kell",
      body: "{{host}} régebbi Novogentet futtat, mint amivel ez az alkalmazás működik. A tulajdonosa a weben, a Beállítások, Szerver oldalon frissítheti.",
    },
    appTooOld: {
      title: "Ezt az alkalmazást frissíteni kell",
      reopen:
        "{{host}} újabb Novogentet futtat, és a frissítés már megvan. Zárd be az alkalmazást, majd nyisd meg újra.",
      install:
        "{{host}} újabb Novogentet futtat, mint amivel ez az alkalmazás működik. Telepítsd a legújabb alkalmazást, majd nyisd meg újra.",
    },
  },
  signIn: {
    title: "Bejelentkezés ide: {{host}}",
    waiting: "Jelentkezz be ott, és hagyd jóvá ezt a kódot. Az alkalmazás magától bejelentkezik.",
    wrongPassword: "Hibás az e-mail vagy a jelszó.",
    tooMany: "Túl sok a próbálkozás. Várj egy percet, majd próbáld újra.",
    denied: "A bejelentkezést a böngészőben elutasították.",
    expired: "A kód lejárt, mielőtt jóváhagyták. Próbáld újra.",
    failed: "A bejelentkezés nem sikerült. Ellenőrizd a kapcsolatot, majd próbáld újra.",
  },
  pair: {
    scan: "Kód beolvasása",
    where:
      "Egy számítógépen, ahol be vagy jelentkezve, nyisd meg a Beállítások, Bejelentkezés és biztonság oldalt, és jeleníts meg egy kódot.",
    body: "Csak akkor folytasd, ha az imént a saját Novogentedről olvastál be kódot.",
    noCamera:
      "Az alkalmazás nem használhatja a kamerát. Engedélyezd a telefon beállításaiban, vagy írd be a címet.",
    unreachable: "{{host}} nem válaszolt. Ellenőrizd, hogy a telefonod online van-e, és eléri-e.",
    used: "Ez a kód lejárt, vagy már felhasználták. Jeleníts meg újat, és olvasd be.",
    other:
      "Ez a kód egy másik fiókhoz való itt: {{host}}. Ha fiókot akarsz váltani ezen a telefonon, előbb ott jelentkezz ki.",
    failed: "A bejelentkezés nem sikerült. Próbáld újra.",
  },
  lock: {
    title: "Alkalmazászár",
    body: "Amikor visszatérsz az alkalmazáshoz, arcot, ujjlenyomatot vagy jelkódot kér, az alkalmazásváltóban pedig elrejti a tartalmát.",
    bodyAndroid:
      "Amikor visszatérsz az alkalmazáshoz, arcot, ujjlenyomatot vagy képernyőzárat kér. Az alkalmazásváltóban elrejti a tartalmát, és az alkalmazásról nem készíthető képernyőkép.",
    noPasscode: "Előbb állíts be képernyőzárat a telefon beállításaiban.",
    locked: "A Novogent zárolva van",
    unlock: "Feloldás",
    ask: "A Novogent feloldása",
  },
  files: {
    from: "Honnan?",
    library: "Fotók és videók",
    camera: "Fotó készítése",
    documents: "Fájlok",
    paste: "Kép beillesztése",
    noPicture: "Nincs kép a vágólapon.",
    noCamera: "Az alkalmazás nem használhatja a kamerát. Engedélyezd a telefon beállításaiban.",
    notRead: "Ez a fájl nem olvasható. Próbáld újra.",
    sending: "{{percent}}%",
    share: "Mentés vagy megosztás",
    shareNamed: "{{name}}: mentés vagy megosztás",
    openElsewhere: "Megnyitás más alkalmazásban",
    noApp: "Ezen a telefonon egy alkalmazás sem tudja megnyitni: {{name}}.",
    refused: "Ezt a fájlt nem nyithatod meg.",
    options: "Szűrés és rendezés",
    seek: "Pozíció itt: {{name}}",
    zoom: "Nagyításhoz húzd szét két ujjad, vagy koppints duplán.",
  },
  push: {
    blocked:
      "A telefonod letiltja a Novogent értesítéseit. Engedélyezd őket a telefon beállításaiban, majd kapcsold be itt.",
    noPush:
      "Ez a telefon nem tudott feliratkozni az értesítésekre a Google Play-nél. Próbáld újra később.",
    general: "Újdonságod van. Nyisd meg a Novogentet, hogy lásd.",
    sending: "A válaszod küldése",
    failed: "A válaszodat nem fogadták el. A válaszhoz nyisd meg a Novogentet.",
    gone: "Amiről az értesítés szólt, már nincs itt.",
    channel: {
      requests: "Kérések és döntések",
      messages: "Üzenetek",
      calls: "Nem fogadott hívások",
      routines: "Rutinok",
      company: "Munka és költségkeret",
    },
  },
  progress: {
    channel: "Dolgozó Botok",
    stopping: "Leállítás",
    failed: "Nem sikerült leállítani. Nyisd meg a Novogentet",
  },
  board: {
    choose: "Választás",
  },
  chat: {
    select: "Szöveg kijelölése",
    selectHint: "Tarts lenyomva egy szót, és húzd az utolsó kívánt szóig.",
    emojiHint: "Írj be a billentyűzetedről bármilyen emojit.",
  },
  groups: {
    link: {
      title: "Ez a telefon nem ismeri azt a munkaterületet",
      body: "A link ehhez tartozik: {{host}}. Add hozzá azt a munkaterületet, jelentkezz be, majd nyisd meg újra a linket.",
    },
  },
  cards: {
    frameAsks: "Folytathatja az oldal?",
    frameOpens: "Megnyissuk ezt a címet?",
    frameSends: "Elküldjük ezt a Botnak?",
    frameYes: "Folytatás",
  },
  company: {
    moveUnder: "Áthelyezés más alá",
    moved: "{{name}} mostantól ide tartozik: {{to}}.",
    movedToTop: "{{name}} mostantól senkihez sem tartozik.",
  },
  abilities: {
    toApp: "Visszatérés az alkalmazásba, hogy befejezd a bejelentkezést ide: {{service}}.",
    openApp: "Alkalmazás megnyitása",
    shareCode: "Kód mentése vagy megosztása",
    codeName: "kód",
    shareFailed: "A kódot nem sikerült megosztani. Próbáld újra.",
  },
  settings: {
    textSize: "A telefon beállításaiban megadott betűméretet követi.",
    otherPerson: "Ott valaki más jelentkezett be. Jelentkezz be a saját fiókoddal.",
    passkeyInBrowser: "Megnyitja ezt a munkaterületet a telefonod böngészőjében.",
    pairAnother: "Jelentkeztess be egy másik telefont cím és jelszó beírása nélkül.",
    sendLink: "Link küldése",
    openPhoneSettings: "Telefon beállításainak megnyitása",
    notifyAlways:
      "A Novogent értesít, amikor egy Bot végez, szüksége van rád, vagy egy rutinból újdonság érkezik, akkor is, ha be van zárva.",
    notifyWhileOpen:
      "A Novogent értesít, amikor egy Bot végez, szüksége van rád, vagy egy rutinból újdonság érkezik, amíg az alkalmazás nyitva van. Bezárás után ide semmi sem érkezik.",
    notifyUnsupported:
      "Ezen a telefonon nincs Google Play-szolgáltatás, amely az értesítéseket hozná, ezért ide nem érkeznek.",
    menuHint:
      "Egy oldalt vagy csoportot a lehetőségek gombjával helyezhetsz át. A rejtett oldalak a „Továbbiak” között maradnak.",
    menuEmpty: "Még nincs oldal. A lehetőségek gombjával helyezz ide egyet.",
    menuAllShown: "Minden oldal a menüben van.",
    moveTo: "Áthelyezés ide: {{name}}",
    colour: {
      title: "Válassz színt",
      use: "E szín használata",
      hue: "Árnyalat",
      saturation: "Telítettség",
      brightness: "Fényerő",
    },
  },
  voice: {
    micDenied:
      "Az alkalmazás nem használhatja a mikrofont. Engedélyezd a telefon beállításaiban. Gépelni továbbra is tudsz.",
    paused: "A telefonodon valami más vette át a hangot. A hívás tartásban van.",
    resume: "Hívás folytatása",
    speed: "Lejátszási sebesség: {{speed}}",
    tooLong: "Ez a felvétel túl hosszú ahhoz, hogy itt lejátsszuk. Nyisd meg a „Fájlok” közül.",
    gestures:
      "Kattintáshoz koppints, jobb kattintáshoz tartsd lenyomva, kijelöléshez húzd. Két ujjal görgethetsz, csippentéssel nagyíthatsz.",
    whole: "A teljes képernyő megjelenítése",
  },
  apps: {
    saves: "Elmented ezt a fájlt?",
    noMicrophone:
      "Az alkalmazás nem használhatja a mikrofont. Engedélyezd a telefon beállításaiban, majd próbáld újra.",
  },
  server: {
    workspaceThere:
      "Ez a munkaterület csak a szerver saját számítógépén nyílik meg. Ahhoz, hogy itt is megnyíljon, ott a beállításokban állíts be távoli elérést.",
    copyCode: "Kód másolása",
    codeCopied: "Másolva",
    sendThere: "Küldés másik készülékre",
    leavingPhone:
      "Ez a telefon elveszíti a munkaterületet ezen a címen: {{address}}. Utána itt ezen a címen nyisd meg: {{next}}.",
    leavingPhoneThere:
      "Ez a telefon elveszíti a munkaterületet. Utána csak a szerver saját számítógépén nyílik meg, a http://localhost:{{port}} címen.",
    elsewhere: "A Novogent új címre költözik. Kicsit később ott nyisd meg.",
    onlyThere:
      "A Novogent mostantól csak a szerver saját számítógépén nyílik meg. Ott ezt a címet használd.",
    notThereYet: "Erről a telefonról az új cím még nem válaszol. Próbáld újra kicsit később.",
  },
  notFound: {
    title: "Ez az oldal nem létezik",
    home: "Vissza az elejére",
  },
};
