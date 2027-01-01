import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "Beállítások",
  loadError: "A szerver most nem érhető el. Ellenőrizd, hogy fut-e, majd próbáld újra.",
  hermesOffline: "A Hermes most nem érhető el. Ellenőrizd, hogy fut-e, majd próbáld újra.",
  repair: {
    intro:
      "A javítás újra megkeresi a Hermest, frissíti az átjárószolgáltatását, és ellenőrzi a kapcsolatot. A munkaterület adatai változatlanok maradnak.",
    start: "Kapcsolat javítása",
    running: "Javítás…",
    reason: "A Hermes válasza",
    done: "Kész a javítás. A Helpovi újra eléri a Hermest.",
    restarting: "Kész a javítás. A Helpovi most újraindul…",
    notDone: "A Helpovi még mindig nem éri el a Hermest. A fenti utolsó lépésekből kiderül, miért.",
    failed: "A javítás félbeszakadt. Próbáld újra.",
    notInstalled: "Ez a szerver nem olyan telepítésből fut, amelyet a Helpovi meg tud javítani.",
  },
  readOnly: "Ezt csak tulajdonos módosíthatja.",
  mainBot: {
    fallback: "A fő Botod",
  },
  sections: {
    label: "A beállítások részei",
    setup: "Beállítás",
    account: "Fiók",
    company: "Munkaterület",
    models: "Modellek",
    notifications: "Értesítések",
    security: "Biztonság",
    assistants: "AI-asszisztensek",
    remoteAccess: "Távoli elérés",
    backups: "Biztonsági mentések",
    memory: "Memória",
    server: "Szerver",
    changes: "Változásnapló",
    deleted: "Töröltek",
    about: "Névjegy",
  },
  groups: {
    you: "Te",
    workspace: "Munkaterület és Botok",
    server: "Szerver és hozzáférés",
  },
  search: {
    label: "Keresés a beállítások között",
    results: "Talált beállítások",
    found_one: "{{count}} beállítás található",
    found_other: "{{count}} beállítás található",
    none: "Nincs ilyen beállítás. Próbálj másik szót.",
    everywhere: "Keresés az egész Helpoviban",
  },
  frame: {
    person: "{{name}}, {{title}}",
    line: "{{company}} · {{person}}",
  },
  index: {
    titleEmail: "{{title}} · {{email}}",
    services_one: "{{count}} szolgáltatás",
    services_other: "{{count}} szolgáltatás",
    quiet: "Csendes: {{start}}–{{end}}",
    devices_one: "{{count}} készülék",
    devices_other: "{{count}} készülék",
    version: "Verzió: {{version}}",
    serverHealthy: "Rendben működik",
    serverDegraded: "Figyelmet igényel",
    serverUnreachable: "A Hermes nem érhető el",
  },
  account: {
    title: "Fiók",
    intro: "A munkaterület tagjai ezen a néven és ezzel a képpel látnak.",
  },
  company: {
    title: "Munkaterület",
    intro: "A munkaterületen mindenki ugyanazt a nevet, színt és logót látja.",
    name: "Név",
    nameHint: "A munkaterület ikonja mellett, a menükben és a „Munkaterület” oldalon jelenik meg.",
    nameFailed: "A nevet nem sikerült menteni. Próbáld újra.",
    saveName: "Név mentése",
    timeZone: "Időzóna",
    timeZoneNote:
      "Az új rutinok és a heti jelentések ehhez igazodnak. A meglévő rutinok megtartják a sajátjukat.",
    timeZoneFailed: "Az időzónát nem sikerült menteni. Próbáld újra.",
    contents: "Ezen a munkaterületen",
    teams: "Csapatok",
    budget: "Költségkeret",
    monthlyLimit: "Havi limit",
    noLimit: "Nincs",
    spent: "Havi költés",
    spentShare: "{{spent}} · {{share}}%",
  },
  rows: {
    models: "Modellek",
    modelsNone: "Még nincs",
    bots: "Botok",
    people: "Emberek",
    transfer: "Költöztetés és átadás",
    backupsOn: "Bekapcsolva",
    backupsOff: "Kikapcsolva",
  },
  chat: {
    title: "Csevegés",
    steps: "Lépések megjelenítése munka közben",
    stepsNote:
      "Kikapcsolva csak a legutóbbi lépés látszik. Koppints rá, ha mindet látni szeretnéd.",
    lookout: "Széljegyzetek munka közben",
    lookoutNote:
      "Amikor egy Bot hosszabb munkát fejez be neked, egy gyors ellenőrzés átnézi a csevegést, és szól, ha van valami, amiről kár lenne lemaradnod. Ez is a Bot saját modelljével fut.",
    suggest: "Javasolja a következő üzenetemet",
    suggestNote:
      "Egy válasz után az üres üzenetmezőben látszik, mit kérhetnél legközelebb. Csak akkor megy el, ha te küldöd el. Minden javaslat egy újabb rövid kérés a Bot saját modelljéhez, ami egy kicsit kerül.",
  },
  appearance: {
    title: "Megjelenés",
    theme: "Színmód",
    system: "Rendszer",
    light: "Világos",
    dark: "Sötét",
    sample: "A",
    textSize: "Betűméret",
    small: "Kis betűk",
    default: "Alapértelmezett betűméret",
    large: "Nagy betűk",
    larger: "Nagyobb betűk",
    largest: "Legnagyobb betűk",
    note: "A fiókodhoz tartozik, így minden készüléken ugyanazt látod, ahol bejelentkezel.",
    columnsNote: "Csak az oldal marad a képernyőn. Visszahozás: {{keys}}",
    companyColour: "A munkaterület színe",
    companyColourNote:
      "A menü tetején lévő ikon mindenkinél ilyen színű. Olyat válassz, amelyről könnyen megismered ezt a munkaterületet.",
    companyColourFailed: "A színt nem sikerült módosítani. Próbáld újra.",
    companyLogo: "A munkaterület logója",
    companyLogoNote:
      "Mindenki ezt a logót látja széles képernyőn a bal oldalon, a böngészőlapon és az asztali alkalmazás munkaterületei között.",
    companyLogoFailed: "A logót nem sikerült módosítani. Próbáld újra.",
  },
  picture: {
    choose: "Kép kiválasztása",
    change: "Módosítás",
    remove: "Eltávolítás",
    unreadable:
      "A Helpovi nem tudja képként megnyitni ezt a fájlt. Válassz PNG-, JPEG-, WebP- vagy SVG-fájlt.",
  },
  profile: {
    title: "Profil",
    picture: "Profilkép",
    pictureNote: "A munkaterületen mindenki a neved mellett látja.",
    pictureFailed: "A képet nem sikerült módosítani. Próbáld újra.",
    name: "Név",
    nameHint: "Ezen a néven látnak a munkaterületen.",
    nameEmpty: "Írj be egy nevet.",
    nameFailed: "A nevet nem sikerült módosítani. Próbáld újra.",
    save: "Mentés",
    email: "E-mail-cím",
  },
  language: {
    title: "Nyelv",
    beta: "{{name}} (béta)",
  },
  timeZone: {
    title: "Időzóna",
    note: "Minden időpontot eszerint látsz és adsz meg.",
    device: "Automatikus ({{zone}})",
    server: "A szerver ideje",
    company: "A munkaterület ideje",
  },
  signOut: "Kijelentkezés",
  signingOut: "Kijelentkezés…",
  signOutFailed: "Nem sikerült kijelentkezni. Ellenőrizd a kapcsolatot, és próbáld újra.",
  backups: {
    title: "Biztonsági mentések",
    intro:
      "A Helpovi a megadott ütemezés szerint biztonsági mentést készít a munkaterület adatairól, fiókjairól, munkamappájáról és memóriájáról, valamint a csatlakoztatott számítógépek Botjairól, beszélgetéseiről és rutinjairól.",
    unavailable:
      "Ez a szerver telepítési mappa nélkül fut, ezért nem készít biztonsági mentést. Állítsd le a Helpovit, és másold le az adatmappáját magad.",
    unavailableRestore:
      "Ha egy korábbi állapothoz szeretnél visszatérni, állítsd le a Helpovit, tedd vissza az adatmappát a saját másolatodból, majd indítsd el újra.",
    off: {
      title: "Rendszeres mentés a munkaterületről",
      body: "Minden mentést egy helyreállítási kulcs titkosít, amely csak nálad van meg. Enélkül senki sem tudja megnyitni a mentést, a Helpovi sem.",
      start: "Biztonsági mentés bekapcsolása",
      bodyKept:
        "A biztonsági mentések a korábban elmentett helyreállítási kulccsal folytatódnak. Ha már nincs meg, hozz létre újat.",
      resume: "Bekapcsolás a mentett kulccsal",
    },
    key: {
      title: "A helyreállítási kulcsod",
      body: "Tartsd jelszókezelőben, vagy nyomtasd ki, és tedd biztonságos helyre. Mostantól minden mentést ez nyit. A Helpovi nem őrzi meg, és többé nem tudja megmutatni.",
      replacing:
        "A korábbi mentéseket továbbra is csak a régi kulcs nyitja. Őrizd meg, amíg azok a mentések megvannak.",
      copy: "Másolás",
      copied: "Másolva",
      save: "Mentés fájlba",
      fileName: "helpovi-helyreallitasi-kulcs.txt",
      fileText:
        "# Helpovi helyreállítási kulcs\n# Az ezzel készült mentéseket nyitja: helpovi restore --key-file <ez a fájl>, vagy age -d -i <ez a fájl>.\n{{key}}\n",
      saved: "Elmentettem a helyreállítási kulcsot",
      turnOn: "Biztonsági mentés bekapcsolása",
      useNew: "Új kulcs használata",
      cancel: "Mégse",
      failed: "Nem sikerült kulcsot létrehozni. Próbáld újra.",
      gone: "Azóta újabb helyreállítási kulcs készült, ezért a biztonsági mentések nem ezt használják. Hozz létre új kulcsot, és mentsd el.",
    },
    status: {
      title: "Állapot",
      last: "Legutóbbi mentés",
      never: "Még nincs",
      next: "Következő mentés",
      soon: "Néhány percen belül",
      running: "Biztonsági mentés folyamatban",
      now: "Biztonsági mentés most",
      failed: "A legutóbbi mentés nem sikerült",
    },
    steps: {
      hermes: "Botok mentése",
      database: "A Helpovi adatainak mentése",
      memory: "Memória mentése",
      archive: "A mentés titkosítása",
      folder: "Másolás a mappába",
      s3: "Feltöltés a tárhelyre",
    },
    problems: {
      off: "A biztonsági mentésekhez még nincs helyreállítási kulcs.",
      notInstalled: "Ez a szerver nem készít biztonsági mentést.",
      busy: "Már folyamatban van egy mentés vagy visszaállítás. Próbáld újra, ha befejeződött.",
      changed:
        "A mentés készítése közben Botok dolgoztak, ezért nem maradt meg mentés. Próbáld újra, ha végeztek.",
      hermes:
        "A Hermes nem tudott mentést készíteni magáról. Ellenőrizd, hogy fut-e, majd próbáld újra.",
      database: "A Helpovi adatait nem sikerült beolvasni.",
      archive:
        "A mentést nem sikerült kiírni. Ellenőrizd, van-e elég szabad hely a szerver lemezén.",
    },
    missingMachines:
      "A legutóbbi mentésből hiányoznak egy vagy több párosított számítógép adatai. Csatlakoztasd őket újra, és készíts új mentést, mielőtt visszaállítod a munkaterületet.",
    missingMemory:
      "A memória adatbázisa nincs benne a legutóbbi mentésben, mert a memória szolgáltatása nem futott. Az állapotát itt látod: Beállítások > Memória.",
    missingHermesFiles:
      "A Hermes néhány fájlt kihagyott a legutóbbi mentésből, minden más benne van.",
    missingMemoryElsewhere:
      "A memória saját szolgáltatásként fut, amelyet a Helpovi innen nem tud menteni, ezért az adatbázisa nincs benne a mentésben. Mentsd ott, ahol fut. A visszaállítás nem nyúl hozzá.",
    sameVolume:
      "A Helpovi konténerben fut, és ezek a mentések ugyanazon a köteten vannak, mint a munkaterület. Ha a kötet elvész, ezek is elvesznek. Állítsd be lent a „Másolás S3-tárhelyre” részt, vagy tölts le egy mentést, és tartsd máshol.",
    leftOut: {
      title: "Ami nincs a mentésben",
      signIns:
        "Azok az oldalak, ahová a Botok a böngészőjükben bejelentkeztek. Visszaállítás után jelentkeztesd be őket újra.",
      downloads:
        "Amit a Botok eszközei újra le tudnak tölteni, például helyi modellek, programok és gyorsítótárak. A visszaállítás utáni első használat tovább tart.",
      memory: "Egy olyan memóriaszolgáltatás adatbázisa, amelyet nem maga a Helpovi futtat.",
    },
    folderFailed: "A legutóbbi mentést nem sikerült a mappába másolni.",
    s3Failed: "A legutóbbi mentést nem sikerült feltölteni a tárhelyre.",
    kept: {
      title: "A szerveren",
      footer: "Helye a szerveren: {{location}}. Mindenhol a legújabb {{count}} mentés marad meg.",
      incomplete: "Hiányos mentés",
      memory: "memóriával együtt",
      beforeRestore: "visszaállítás előtt készült",
      download: "Mentés letöltése: {{date}}",
      none: "Az első mentés itt jelenik meg, amint elkészült.",
    },
    schedule: {
      title: "Mikor",
      shortcuts: "Gyakori ütemezések",
      nightly: "Minden éjjel 04:00-kor",
      sixHours: "6 óránként",
      hourly: "Óránként",
      weekly: "Vasárnaponként 04:00-kor",
      custom: "Egyéni",
      clock: "A szerver ideje szerint ({{zone}}).",
      label: "Cron-kifejezés",
      hint: "Perc, óra, a hónap napja, hónap és a hét napja, a szerver ideje szerint ({{zone}}).",
      next: "Következő: {{runs}}.",
      invalid:
        "Ez az ütemezés soha nem futna le. Öt mezőt írj be. Ha például minden éjjel 04:00-kor szeretnél mentést, ezt: 0 4 * * *.",
      save: "Mentés",
      footer:
        "Ha a szerver ki volt kapcsolva, a kimaradt mentés elkészül, amint újra fut. A „Biztonsági mentés most” gombbal bármikor készíthetsz egyet.",
    },
    keep: {
      title: "Megőrzés",
      label: "Megőrzött mentések száma helyenként",
      roomLabel: "A mentések legnagyobb összmérete helyenként, GB-ban",
      roomHint:
        "Ha nem kell limit, hagyd üresen. Először a legrégebbiek törlődnek, a legújabb pedig akkor is megmarad, ha ennél nagyobb.",
      roomInvalid: "Egész számot adj meg GB-ban, vagy hagyd üresen.",
      hint: "Amikor új mentés készül, a legrégebbi törlődik.",
      invalid: "Egész számot adj meg 1 és {{max}} között.",
      save: "Mentés",
    },
    folder: {
      title: "Másolás mappába",
      footer:
        "Egy mappa a szerver számítógépén, például egy másik lemezen, vagy olyan, amelyet egy szinkronizáló alkalmazás feltölt. Minden mentés oda is átkerül.",
      label: "Mappa",
      hint: "Egy létező mappa teljes elérési útja, például /mnt/backup/helpovi",
      none: "Nincs",
      save: "Mentés",
      remove: "Másolás leállítása",
      unwritable:
        "A Helpovi nem tud írni ebbe a mappába. Ellenőrizd, hogy létezik-e, és hogy a szerver írhat-e bele.",
    },
    s3: {
      title: "Másolás S3-tárhelyre",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2 vagy bármilyen tárhely, amely ismeri az S3 API-t. Minden mentés oda is felkerül, titkosítva.",
      endpoint: "Végpont",
      endpointHint:
        "Például https://<account>.r2.cloudflarestorage.com vagy https://s3.eu-central-1.amazonaws.com",
      region: "Régió",
      regionHint: "Cloudflare R2 esetén auto",
      bucket: "Tároló",
      prefix: "Mappa a tárolóban",
      prefixHint: "Nem kötelező, / jelre végződik, például helpovi/",
      accessKeyId: "Hozzáférési kulcs azonosítója",
      secretAccessKey: "Titkos hozzáférési kulcs",
      secretKept: "Hagyd üresen, ha a mentett kulcs maradjon",
      save: "Ellenőrzés és mentés",
      remove: "Feltöltés leállítása",
      refused:
        "A tárhely elutasította a kulcsokat ({{code}}). Ellenőrizd a tárolót és a kulcs engedélyeit.",
      unreachable: "A tárhely nem érhető el. Ellenőrizd a végpontot.",
      needsSecret: "Add meg a titkos hozzáférési kulcsot.",
    },
    recovery: {
      title: "Helyreállítási kulcs",
      newKey: "Új helyreállítási kulcs létrehozása",
      newKeyHint: "Ha a mostanit más is láthatta",
    },
    turnOff: "Biztonsági mentés kikapcsolása",
    turnedOff: "Biztonsági mentés kikapcsolva",
    undo: "Visszavonás",
    saved: "Mentési beállítások elmentve",
    row: {
      failed: "A legutóbbi mentés nem sikerült",
      copyFailed: "A legutóbbi másolás nem sikerült",
    },
    tell: {
      title: "Nem készülnek biztonsági mentések",
      copyTitle: "A biztonsági mentésekről nem készül másolat",
      body: "{{why}} A Helpovi a következő ütemezett időpontban újra megpróbálja. Hogy mi kell hozzá, itt látod: [Beállítások > Biztonsági mentések](/settings/backups).",
    },
    restore: {
      title: "Visszaállítás",
      footer:
        "A Helpovi előbb erről a szerverről is mentést készít, így a visszaállítás visszavonható. A visszaállítás lecseréli a munkaterület adatait, és mindenkit kijelentkeztet. Akitől a mentés óta elvettek egy Botot, az nem kapja vissza. Új számítógépen eleinte csak a tulajdonosok tartják meg a Botjaikat. Ha a „Csapatfelépítés” oldalon, a „Legutóbbi módosítások a csapatfelépítésben” részben visszavonod ezt, mindenki egyszerre visszakapja a sajátjait.",
      pairing:
        "Minden párosított számítógépen nyisd meg a Helpovi asztali alkalmazást. Használd a visszaállított mentésből az adott számítógép saját archívumát és egy új párosítási kódot a munkaterületről.",
      start: "Visszaállítás mentésből",
      startHint: "A szerverről, a mappából, a tárhelyről vagy egy fájlból ezen a készüléken",
      container:
        "A Helpovi itt konténerben fut. A visszaállítás leállítja a konténert, és az újraindulásakor teszi helyére a mentést. A Docker és a Coolify magától elindítja, hacsak nincs kikapcsolva az újraindítási szabálya. Akkor indítsd el magad.",
      noService: {
        title: "Ez a szerver nem tudja újraindítani magát",
        body: "A visszaállításhoz a Helpovi leáll, és itt nincs szolgáltatás, amely újra elindítaná. Futtasd a helpovi restore parancsot a mentés fájljával a szerver számítógépén.",
      },
      last: "Legutóbbi visszaállítás",
      stages: {
        fetching: "A mentés letöltése a tárhelyről",
        opening: "A mentés megnyitása",
        undoPoint: "Mentés a jelenlegi állapotról, hogy a visszaállítás visszavonható legyen",
        stopping: "A Helpovi és a Botok leállítása",
        hermes: "Botok visszaállítása",
        database: "A Helpovi adatainak visszaállítása",
        workspace: "Munkamappa visszaállítása",
        memory: "Memória visszaállítása",
        starting: "A Helpovi újraindítása",
      },
      restarting:
        "A visszaállítás idejére a Helpovi leállt. Amint újra fut, ez az oldal magától folytatódik.",
      done: "A szerver visszaállítva ebből a mentésből: {{date}}.",
      undo: "Ha visszavonnád, állítsd vissza az előtte készült mentést ({{backup}}) ugyanazzal a helyreállítási kulccsal.",
      changedUndo:
        "A mentésnek csak egy része állt vissza. Ha az előző állapotot szeretnéd, állítsd vissza az előtte készült mentést ({{backup}}) ugyanazzal a helyreállítási kulccsal.",
      hermesNote: "A Hermes néhány fájlt kihagyott.",
      hermesSays: "A Hermes válasza",
      workspaceAside: "Az itteni korábbi munkamappa új helye a szerveren: {{folder}}.",
      memoryFailed:
        "A memóriát nem sikerült visszaállítani. Itt látod, mire van szüksége: Beállítások > Memória.",
      signIn:
        "A Helpovi újra fut, a mentésben lévő fiókokkal. Jelentkezz be az egyikkel, az akkori adataival, és megtudod, hogyan zárult a visszaállítás.",
      signInAction: "Bejelentkezés",
      notBack:
        "A Helpovi még nem indult újra. Töltsd újra ezt az oldalt néhány perc múlva. Ha akkor sem elérhető, indítsd el a szerver számítógépén a Helpovit vagy a konténert, amelyben fut.",
      problems: {
        notInstalled: "Ezen a szerveren nincs visszaállítható telepítés.",
        noService:
          "Visszaállítás után semmi sem indítja újra ezt a szervert. Futtasd a helpovi restore parancsot a szerver számítógépén.",
        busy: "Már folyamatban van egy mentés vagy egy másik visszaállítás. Próbáld újra, ha befejeződött.",
        updating: "A Hermes éppen frissül. Várd meg a frissítés végét a visszaállítással.",
        noFile: "A mentés már nincs ott, ahol volt. Válaszd ki újra.",
        fetch:
          "A mentést nem sikerült letölteni a tárhelyről. Ellenőrizd a „Másolás S3-tárhelyre” részt, majd próbáld újra.",
        wrongKey: "Ez a helyreállítási kulcs nem nyitja a mentést.",
        notABackup:
          "A Helpovi nem tudta ellenőrizni ezt a mentést. Válassz egy másik, teljes mentést.",
        otherVersion:
          "Ezt a mentést a Helpovi vagy a Hermes újabb verziója készítette, ezért semmi sem változott. Előbb frissítsd itt a Helpovit, majd állítsd vissza a mentést.",
        otherAccess:
          "Az itteni fiókok vagy jogosultságok megváltoztak a mentés óta, vagy a mentés egy másik munkaterületről való, ezért semmi sem változott. Állítsd vissza egy új, üres Helpoviba, mielőtt ott bárki fiókot hozna létre.",
        undoPoint:
          "A jelenlegi állapotról nem sikerült mentést készíteni, ezért semmi sem állt vissza.",
        hermesRefused:
          "A Hermes elutasította a mentést, és semmit sem állított vissza. Ez a Helpovi változatlan.",
        failed: "A visszaállítás félbeszakadt.",
        lost: "A visszaállítás véget ért, de az eredménye nem ismert.",
      },
      sheet: {
        title: "Visszaállítás mentésből",
        description: "A kiválasztott mentés lecseréli a munkaterület adatait ezen a szerveren.",
        backup: "Biztonsági mentés",
        choose: "Válassz egy mentést",
        loadFailed: "A biztonsági mentések most nem tölthetők be.",
        none: "Itt még nincs mentés. Tölts fel egyet erről a készülékről.",
        incomplete:
          "A munkaterület visszaállításához teljes mentés kell. Válassz egy másikat, vagy tölts fel egy fájlt.",
        unverified: "Nincs ellenőrizve",
        checkOnOpen:
          "Ez a fájl még nincs ellenőrizve. A Helpovi a helyreállítási kulcsoddal ellenőrzi, mielőtt bármilyen adatot lecserélne.",
        places: {
          here: "A szerveren",
          folder: "A mappában",
          s3: "A tárhelyen",
        },
        unread: {
          folder:
            "Azt a mappát, ahová a mentések másolata kerül, nem sikerült beolvasni, ezért az ottani mentések nem látszanak.",
          s3: "A tárhely nem érhető el, ezért az ottani mentések nem látszanak.",
        },
        upload: "Mentésfájl feltöltése",
        uploading: "Feltöltés: {{name}}, {{percent}}",
        uploaded: "Erről a készülékről: {{name}}",
        uploadFailed: "A feltöltés félbeszakadt. Próbáld újra.",
        uploadNoRoom:
          "A szerver lemezén nincs elég hely ehhez a mentéshez. Szabadíts fel helyet, és próbáld újra.",
        cancelUpload: "Feltöltés megszakítása",
        key: "Helyreállítási kulcs",
        keyHint:
          "Az a kulcs, amelyet a biztonsági mentés bekapcsolásakor mentettél el. Így kezdődik: AGE-SECRET-KEY-PQ-1.",
        warning:
          "A Helpovi mentést készít a jelenlegi adatokról, lecseréli őket, és mindenkit kijelentkeztet. Az újraindulás után egy olyan fiókkal jelentkezz be, amely a mentésben szerepel.",
        run: "Visszaállítás",
      },
    },
    moving: {
      title: "Átköltözés másik számítógépre",
      steps:
        "Készíts teljes biztonsági mentést, és kapcsold ki a régi szervert, hogy a Botok csak egy helyen fussanak. Telepítsd a Helpovi ugyanazon verzióját az új számítógépre. Mielőtt ott bárki fiókot hozna létre, futtasd a helpovi restore parancsot a mentés fájljával és a helyreállítási kulcsoddal.",
    },
  },
  remoteAccess: {
    title: "Távoli elérés",
    intro:
      "Így éri el ezt a Helpovit a telefonod és a többi számítógép, otthonról, az irodából vagy bárhonnan.",
    now: "Jelenleg",
    alsoAt: "Itt is elérhető: {{addresses}}.",
    reach: {
      checking: "Ellenőrzés, hogy megnyílik-e",
      open: "Megnyílik",
      silent: "Nem nyílik meg",
      silentWith: {
        cloudflare:
          "A Helpovi megpróbálta újraindítani az alagutat. Ellenőrizd a számítógép internetkapcsolatát és a domaint a Cloudflare-fiókodban.",
        cloudflareToken:
          "Ellenőrizd a Cloudflare irányítópultján, hogy az alagút csatlakozik-e, és hogy a public hostname erre a számítógépre mutat-e.",
        tailscale: "Ellenőrizd, hogy a Tailscale csatlakozik-e ezen a számítógépen.",
        proxy: "Ellenőrizd, hogy a proxy fut-e, és továbbítja-e ezt a címet a Helpovinak.",
        local: "Csak ezen a számítógépen nyílik meg.",
        lan: "Csak az ugyanezen a hálózaton lévő készülékeken nyílik meg.",
      },
      again: "Ellenőrzés újra",
    },
    choose: "Váltás erre",
    kinds: {
      local: "Csak ez a számítógép",
      lan: "Helyi hálózat",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel tokennel",
      tailscale: "Tailscale",
      proxy: "Saját domain és reverse proxy",
    },
    hints: {
      local: "Csak ezen a számítógépen nyílik meg, itt: {{address}}.",
      lan: "Az azonos hálózaton lévő készülékek itt nyitják meg: {{address}}. Az azonosítókulcshoz és az értesítésekhez HTTPS kell, ezért ott a jelszavaddal jelentkezz be.",
      lanNone: "Ennek a számítógépnek nincs helyi hálózati címe.",
      cloudflare:
        "Ajánlott, ha bárhonnan el szeretnéd érni: állandó https-cím a saját domaineden, nyitott port nélkül. Olyan Cloudflare-fiók kell hozzá, amelyben a domain is benne van.",
      cloudflareToken:
        "Ha a Cloudflare irányítópultján hoztál létre alagutat, ide illeszd be a tokenjét.",
      tailscaleReady:
        "A tailneten lévő készülékeid itt nyitják meg, amíg a Tailscale be van kapcsolva: https://{{name}}.",
      tailscaleStopped: "A Tailscale telepítve van ezen a számítógépen, de nem csatlakozik.",
      tailscaleMissing: "A Tailscale nincs telepítve ezen a számítógépen.",
      proxy: "Caddy, nginx vagy más reverse proxy, amelyet ez előtt a számítógép előtt futtatsz.",
    },
    hostname: "Cím a domaineden",
    hostnameHint:
      "Például helpovi.example.com, https:// nélkül. A domainnek a Cloudflare-fiókodban kell lennie.",
    signedIn: "Ez a számítógép be van jelentkezve a Cloudflare-be.",
    signInFirst:
      "A Cloudflare előbb bejelentkezést kér: itt megjelenik egy link, te pedig kiválasztod a domaint, és jóváhagyod.",
    tokenSteps:
      "A Cloudflare irányítópultján nyisd meg a Zero Trust, Networks, Tunnels részt, és hozz létre egy alagutat (Cloudflared). Adj hozzá egy public hostname-et, amelynek a szolgáltatása http://127.0.0.1:{{port}}, majd másold ki a tokent az ott látható telepítési parancsból: ez a --token utáni hosszú szöveg.",
    tokenStepsSocket:
      "A Cloudflare irányítópultján nyisd meg a Zero Trust, Networks, Tunnels részt, és hozz létre egy alagutat (Cloudflared). Adj hozzá egy public hostname-et, amelynek a szolgáltatása unix:{{socket}}, majd másold ki a tokent az ott látható telepítési parancsból: ez a --token utáni hosszú szöveg.",
    token: "Az alagút tokenje",
    tokenHint: "Ezen a számítógépen marad, és csak a Helpovi tudja elolvasni.",
    proxyUrl: "A cím, amelyet az emberek megnyitnak",
    proxyUrlHint: "Például https://helpovi.example.com.",
    remoteProxy: "A proxy egy másik számítógépen fut",
    remoteProxyHint:
      "Ilyenkor a Helpovi a hálózatról is fogad kapcsolatokat, nem csak erről a számítógépről.",
    proxyAddress: "A proxy számítógépének IP-címe",
    proxyAddressHint:
      "Például 192.168.1.10. A Helpovi látogatónként korlátozza a bejelentkezési kísérleteket, és csak erről a címről tudja meg, ki a látogató.",
    onlyThere:
      "Ezt csak azon a számítógépen lehet módosítani, amelyen a Helpovi fut, mert a módosítás megszakíthatja ennek az eszköznek a kapcsolatát.",
    onlyThereHow:
      "Azon a számítógépen nyisd meg ezt: {{address}}. Képernyő nélküli szerveren futtasd a helpovi connect parancsot.",
    leaving:
      "A módosítás után a telefonok és a többi számítógép nem tudja megnyitni ezt: {{address}}. Helyette ezt nyitják meg: {{next}}.",
    leavingAll:
      "A módosítás után a telefonok és a többi számítógép nem tudja megnyitni ezt: {{address}}. A Helpovi ekkor csak ezen a számítógépen nyílik meg.",
    passkeys:
      "Az azonosítókulcs csak azon a címen működik, ahol létrehoztad. Az új címen jelentkezz be egyszer a jelszavaddal, és ott is adj hozzá egyet.",
    apply: "Alkalmazás",
    applying: "Alkalmazás…",
    stop: "Leállítás",
    stopped: "Leállítva. Semmi sem változott.",
    steps: {
      download: "A cloudflared letöltése",
      signIn: "Várakozás a Cloudflare-bejelentkezésre",
      tunnel: "Az alagút beállítása",
      route: "A cím átirányítása az alagútra",
      serve: "A tailnet-cím bekapcsolása",
    },
    starting: "Indítás",
    signInTitle: "Bejelentkezés a Cloudflare-be",
    signInBody:
      "Nyisd meg a bejelentkezést, válaszd ki a domaint, és hagyd jóvá. Utána ez az oldal magától továbblép. A link bármelyik készüléken működik.",
    signInOpen: "Cloudflare-bejelentkezés megnyitása",
    restarting: "Mentve. A Helpovi újraindul az új címmel…",
    back: "A távoli elérés módosult. A Helpovi itt érhető el: {{address}}.",
    later: "Mentve. A Helpovi következő indításakor lép életbe.",
    timeout: "A Helpovi még nem indult újra. Várj egy kicsit, majd töltsd újra ezt az oldalt.",
    proxySettings:
      "Add meg ezeket a beállításokat a proxydban. Itt is megtalálod őket: {{folder}}.",
    done: "Kész",
    tryAgain: "Újra",
    replaceRecord: "Átirányítás ide",
    notInstalled:
      "Ez a Helpovi a telepítő nélkül fut, például konténerben, ezért a címét ott kell beállítani, ahol fut.",
    answersAt: "Itt érhető el: {{addresses}}.",
    problems: {
      busy: "Már folyamatban van egy másik módosítás. Próbáld újra, ha befejeződött.",
      notInstalled:
        "Ez a Helpovi a telepítő nélkül fut, ezért a címét ott kell beállítani, ahol fut.",
      hostname: "Ilyen címet adj meg: helpovi.example.com, https:// nélkül.",
      token: "Ez nem tűnik egy alagút tokenjének.",
      proxyUrl: "Teljes címet adj meg, például https://helpovi.example.com.",
      proxyAddress: "IP-címet adj meg, például 192.168.1.10.",
      noLanAddress: "Ennek a számítógépnek nincs helyi hálózati címe.",
      download:
        "Nem sikerült letölteni a cloudflared programot. Ellenőrizd a számítógép internetkapcsolatát, és próbáld újra.",
      signIn:
        "A Cloudflare-bejelentkezés nem fejeződött be. Próbáld újra, és hagyd jóvá a megnyíló oldalon.",
      tunnel: "A Cloudflare nem állította be az alagutat. Próbáld újra egy kicsit később.",
      recordExists: "Ez a cím már máshová mutat: {{host}}. Átirányítod erre az alagútra?",
      route:
        "A Cloudflare nem hozta létre a címet. Ellenőrizd, hogy a domain abban a Cloudflare-fiókban van-e, amellyel bejelentkeztél.",
      tailscaleMissing:
        "A Tailscale nincs telepítve ezen a számítógépen. Telepítsd a tailscale.com oldalról, csatlakoztasd, majd próbáld újra.",
      tailscaleStopped:
        "A Tailscale telepítve van, de nem csatlakozik. Csatlakoztasd, majd próbáld újra.",
      addressUsed: "Ezt a címet egy másik munkaterület használja. Válassz másikat.",
      tailscaleServe:
        "A Tailscale nem nyitotta meg a címet. Lehet, hogy a tailneten be kell kapcsolni a HTTPS-t a Tailscale adminisztrációs felületén.",
      failed: "A távoli elérést nem sikerült módosítani. Próbáld újra.",
    },
  },
  keepAwake: {
    title: "A számítógép ébren tartása",
    off: "Kikapcsolva",
    offHint: "A számítógép a saját beállításai szerint alszik el, akkor is, ha dolgoznak a Botok.",
    working: "Amíg a Botok dolgoznak",
    workingHint: "A számítógép ébren marad, amíg bármelyik Bot dolgozik rajta.",
    always: "Mindig",
    alwaysHint: "A számítógép ébren marad, amíg a Helpovi fut.",
    holding: "Most ébren marad.",
    resting: "Most elalhat.",
    lid: "Ha lehajtod a laptop fedelét, akkor is elalszik.",
    notHere:
      "A Helpovi itt konténerben fut, ezért nem tudja ébren tartani a számítógépet. Az alvó állapotot azon a számítógépen állítsd be, amelyik a konténert futtatja.",
    failed: "Nem sikerült módosítani. Próbáld újra.",
  },
  health: {
    title: "Rendszerállapot",
    logs: "Naplók",
    logsLine: "Amit a Hermes és ez a szerver működés közben feljegyzett",
    hermesLogs: "Amit a Hermes ezen a számítógépen naplózott",
    issues: "Beállítási hibák",
    issuesNone: "A Hermes ezen a számítógépen egyik Bot beállításaiban sem talált hibát.",
    issuesCount_one: "{{count}} hiba",
    issuesCount_other: "{{count}} hiba",
    issuesFailed: "Nem sikerült beolvasni a beállítási hibákat.",
    codex:
      "OpenAI-modelleknél a Hermes helyett a Codex válaszol ennek a Botnak a nevében. A Helpovi ezt nem támogatja: a Bot így nem használhatja a memóriáját és a Helpovi eszközeit.",
    codexLeave: "A Hermes használata",
    codexLeaveFor: "{{name}}: a Hermes használata",
    codexLeft: "{{name}} a következő válaszától a Hermest használja",
    codexFailed: "Nem sikerült módosítani. Próbáld újra.",
    error: "Hiba",
    warning: "Figyelmeztetés",
    audit: "Biztonsági ellenőrzés",
    auditRun: "Ellenőrzés most",
    auditRunning: "A Hermes csomagjainak ellenőrzése…",
    auditNever: "Még nem volt ellenőrzés",
    auditClean_one: "{{count}} csomagban nincs ismert sebezhetőség",
    auditClean_other: "{{count}} csomagban nincs ismert sebezhetőség",
    auditFound_one: "{{count}} ismert sebezhetőség, {{components}} csomag ellenőrizve",
    auditFound_other: "{{count}} ismert sebezhetőség, {{components}} csomag ellenőrizve",
    auditAt: "Ellenőrizve: {{day}}, {{time}}",
    auditFailed: "Az ellenőrzés nem fejeződött be. A Hermes válasza:",
    auditStartFailed: "Nem sikerült elindítani az ellenőrzést. Próbáld újra.",
    auditPrivacy:
      "A Hermes a saját csomagjait ellenőrzi ezen a számítógépen, valamint azokat, amelyeket a bővítményei és az alapértelmezett Bot kapcsolatai használnak. Csak a csomagok nevét és verzióját küldi el az OSV.dev nyilvános sebezhetőségi adatbázisnak.",
    fixedIn: "Javítva ebben a verzióban: {{versions}}",
    noFix: "Még nincs javított verzió",
    severity: {
      critical: "Kritikus",
      high: "Súlyos",
      moderate: "Közepes",
      low: "Enyhe",
      unknown: "Nincs besorolva",
    },
  },
  problems: {
    what: {
      value:
        "A Hermes nem tudja használni ennek a beállításnak az értékét: „{{setting}}”, értéke: {{now}}.",
      hidden: "Ennek a beállításnak az értékét a Hermes nem tudja használni: „{{setting}}”.",
      timezone:
        "Ennek a Botnak az időzónája, „{{now}}”, nem létezik, ezért az órája és a rutinjai a szerver idejét használják.",
      list: "Ez a beállítás listát tartalmaz sima szövegként, ezért a Hermes figyelmen kívül hagyja: „{{setting}}”, értéke: {{now}}",
      misplaced: "Ez a beállítás olyan helyen áll, ahol a Hermes nem olvassa: „{{setting}}”.",
      twice: "Ez a beállítás kétszer szerepel, és a Hermes csak az egyiket olvassa: „{{setting}}”.",
      differs:
        "Ennek a beállításnak két eltérő értéke van: „{{setting}}”. A Bot modellje ezt használja: {{next}}. A Hermes ezt nem olvassa: {{now}}.",
      servers: "Hiba van azon modellszerverek listájában, amelyeket ez a Bot használhat.",
      backup:
        "Ennek a Botnak a tartalék modellje nincs jól beállítva, ezért lehet, hogy nem lép be, ha a fő modell nem működik.",
      unreadable:
        "Ennek a Botnak a beállításait nem lehet olvasni, ezért lehet, hogy nem válaszol.",
      other: "Valami nincs rendben ennek a Botnak a beállításaiban.",
    },
    repair: {
      usual: "A javítás visszaállítja a Hermes saját értékét: {{next}}.",
      cleared: "A javítás eltávolítja ezt az értéket, és a Hermes érték nélkül folytatja.",
      timezone: "A javítás eltávolítja, és a Bot a szerver időzónáját tartja.",
      list: "A javítás a szöveget a benne lévő listává alakítja, és onnantól ez számít: {{next}}",
      twice: "A javítás azt törli, amelyiket a Hermes nem olvassa. Más nem változik.",
    },
    fix: "Javítás",
    fixFor: "{{name}} e beállításának javítása",
    fixed: "Beállítás megjavítva: {{name}}",
    stays: "A Hermes még mindig talál ilyen hibát a beállításokban: {{name}}",
    fixFailed: "Nem sikerült megjavítani. Próbáld újra.",
    undoFailed: "Nem sikerült visszahozni a régi értéket. Próbáld újra.",
    ask: "Javítsa egy Bot",
    askFor: "Javítsa egy Bot {{name}} e beállítását",
    mainOut:
      "A fő Botod, {{bot}}, most nem kérhető meg. Javítsd meg a szerver kapcsolatát a Hermesszel, aztán próbáld újra.",
    details: "Részletek",
    message:
      "A Hermes hibát talált {{name}} beállításaiban. Kérlek, javítsd meg: először nézd meg a beállítást, módosítsd a beállítási művelettel, hogy visszavonhassam, aztán ellenőrizd, hogy a hiba megszűnt. Ha nem módosíthatod, vagy két érték eltér, és nem tudod eldönteni, melyik a helyes, ne változtass semmit, hanem mondd el egyszerűen, mit kell tennem. Ezt mondja a Hermes:",
  },
  logs: {
    title: "Naplók",
    intro:
      "A legfrissebb sorok, a legújabb a végén. Az is benne lehet, amit egy Bot olvasott vagy írt, ezért csak te látod őket.",
    source: "Napló",
    bot: "Bot",
    level: "Szint",
    search: "Keresés",
    searchHint: "Csak azok a sorok látszanak, amelyekben ezek a szavak szerepelnek.",
    refresh: "Újratöltés",
    sources: {
      errors: "Hibák",
      agent: "A Botok munkája",
      gateway: "Átjáró",
      mcp: "Kapcsolatok",
      update: "Hermes-frissítések",
      server: "Helpovi-szerver",
    },
    levels: {
      all: "Mind",
      info: "Információ",
      warning: "Figyelmeztetések",
      error: "Hibák",
    },
    lines: "Naplósorok",
    empty: "Nincs ilyen sor.",
    noServerLog:
      "Ez a szerver itt nem szolgáltatásként van telepítve, ezért a naplója ott van, ahol a Helpovit elindították.",
    failed: "Nem sikerült beolvasni a naplót.",
  },
  server: {
    title: "Szerver",
    intro: "Így működik a Hermes ezen a számítógépen.",
    status: "Állapot",
    healthy: "Rendben működik",
    degraded: "Figyelmet igényel",
    hermes: "Hermes",
    plugin: "Helpovi-bővítmény",
    pluginOff: "Nincs bekapcsolva",
    pluginStopped:
      "A munkaterület funkciói rejtve maradnak, amíg a bővítmény nincs bekapcsolva. Kérd meg {{name}} Botot a csevegésben, hogy kapcsolja be a helpovi bővítményt a Hermesben.",
    background: "Üzenetküldők és rutinok",
    running: "Fut",
    stopped: "Leállítva",
    backgroundStopped:
      "A rutinok és az üzenetküldők várnak, amíg újra nem fut. Kérd meg {{name}} Botot a csevegésben, hogy indítsa el.",
    storage: "Tárolás",
    storageOk: "Rendben",
    storageDegraded: "Figyelmet igényel",
    unknown: "Ismeretlen",
    apps: "Üzenetküldők",
    appsCount: "{{connected}} / {{configured}} csatlakoztatva",
    memory: "RAM",
    disk: "Lemez",
    free: "{{free}} szabad, összesen {{total}}",
    memoryElevated: "Kevés a szabad RAM. A Botok lelassulhatnak.",
    memoryCritical: "A RAM majdnem betelt. A Hermes leállhat, amíg fel nem szabadul valamennyi.",
    diskElevated: "Kevés a szabad hely a lemezen.",
    diskCritical:
      "A lemez majdnem betelt. Lehet, hogy az új munka nem menthető, amíg nem szabadítasz fel helyet.",
    data: "Hol tárolja a Hermes az adatokat",
    dataLine:
      "A Hermes itt tartja a számítógép csevegéseit, memóriáját, rutinjait és feladattábláját.",
    update: "Hermes-frissítések",
    checking: "Ellenőrzés…",
    upToDate: "Naprakész",
    updateAvailable: "Elérhető egy újabb Hermes",
    behind_one: "{{count}} módosítással lemaradva",
    behind_other: "{{count}} módosítással lemaradva",
    updateUnknown: "Most nem sikerült frissítést keresni.",
  },
  workspaces: {
    title: "A szerver többi munkaterülete",
    refresh: "Munkaterületek újratöltése",
    loadFailed: "A munkaterületek listája nem tölthető be. Próbáld újratölteni.",
    empty: "Ez az egyetlen munkaterület ezen a szerveren.",
    name: "Az új munkaterület neve",
    hint: "Minden munkaterületnek saját fiókjai, Botjai és fájljai vannak.",
    invalid: "1 és 80 karakter közötti nevet adj meg.",
    create: "Munkaterület létrehozása",
    making:
      "Ez körülbelül egy percig tarthat, utána magától megnyílik. Ha elhagyod ezt az oldalt, az előkészítés folytatódik, és a munkaterületet a Beállításokból nyithatod meg.",
    steps: {
      hermes: "Saját helye a Hermesben",
      plugin: "A Hermes és a Helpovi közötti kapcsolat",
      start: "Az adatbázisa és az első indítás",
    },
    createFailed:
      "Nem tudni biztosan, hogy létrejött-e az új munkaterület. Nézd meg a listát, mielőtt újra próbálod.",
    open: "Megnyitás",
    openNamed: "Megnyitás: {{name}}",
    openFailed: "Nem sikerült megnyitni ezt a munkaterületet. Próbáld újra.",
    unavailable: "Nem érhető el. Töltsd újra a listát az ismételt ellenőrzéshez.",
  },
  machines: {
    title: "Hermes-számítógépek",
    primary: "Ez a szerver",
    unnamed: "Számítógép: {{id}}",
    add: "Másik számítógép párosítása",
    empty: "Még nincs párosított számítógép.",
    refresh: "Számítógépek újratöltése",
    loadFailed: "A munkaterülethez kapcsolt számítógépek nem tölthetők be.",
    state: {
      online: "Online",
      pending: "Ellenőrzésre vár",
      offline: "Offline",
      paused: "Szünetel",
      unpaired: "Párosítani kell",
    },
    pending:
      "A munka szünetel, amíg a Helpovi ellenőrzi a munkaterület szabályait, a költségkereteket, a bővítményeket és a fájlhozzáférést.",
    paused: "Csatlakoztasd újra, hogy ez a számítógép ismét elérje a munkaterületet.",
    unpaired: "Hozz létre új párosítási kódot, hogy újra csatlakoztathasd ezt a számítógépet.",
    address: "A számítógép címe",
    version: "Hermes-verzió",
    identity: "A Hermes-telepítés azonosítója",
    seen: "Utolsó kapcsolat",
    never: "Még soha",
    capabilities: "Jelentett funkciók",
    pluginFailed: "Nem sikerült ellenőrizni a Helpovi-bővítményt.",
    noModules: "Nincs modul",
    roster: "Botok listája",
    busyInput: "Üzenetek, amíg egy Bot dolgozik",
    none: "Nem jelentett funkciót",
    name: "A számítógép neve",
    invalid:
      "1–64 karaktert írj be. Betű, szám, szóköz, pont, aláhúzás, kötőjel és zárójel lehet benne.",
    create: "Párosítási kód kérése",
    pairHelp:
      "Nyisd meg a társalkalmazás telepítőjét a másik számítógépen. Add meg a munkaterület HTTPS-címét és ezt az egyszer használható kódot.",
    expires: "A kód eddig érvényes: {{time}}. Ha bezárod ezt az ablakot, eltűnik.",
    expired: "A kód lejárt. Zárd be ezt az ablakot, és kérj újat.",
    pairFailed:
      "Nem sikerült kódot kérni. Nézd meg a számítógépek listáját, mielőtt újra próbálod.",
    rename: "Átnevezés",
    save: "Név mentése",
    test: "Kapcsolat ellenőrzése",
    testing: "Kapcsolat ellenőrzése…",
    testOk: "A számítógép válaszolt.",
    testFailed: "Nem érkezett válasz. Ellenőrizd, hogy fut-e a társalkalmazás, és próbáld újra.",
    disconnect: "Kapcsolat szüneteltetése",
    reconnect: "Újracsatlakoztatás",
    rotate: "Párosítási kulcs cseréje",
    recoveryId: "Számítógép-azonosító a mentésből való visszaállításhoz",
    rotateWarning:
      "Az új kód létrehozásakor a mostani kulcs azonnal érvényét veszti. A számítógép csak új párosítás után csatlakozhat újra.",
    revoke: "Hozzáférés megvonása",
    revokeWarning:
      "Ezzel a számítógép végleg elveszíti a hozzáférését ehhez a munkaterülethez. Ez nem vonható vissza. A másik számítógépen lévő adatok ott maradnak.",
    saving: "Módosítások mentése…",
    failed:
      "Nem tudni biztosan, hogy a módosítás megtörtént-e. Töltsd újra a számítógépek listáját, mielőtt újra próbálod.",
  },
  maintenanceRisk:
    "A karbantartás ezeken a gépeken is megszakíthatja a munkát: {{names}}. Csatlakoztasd újra az offline gépeket, és hangold össze a frissítést vagy a javítást azokon, amelyek közös Hermest használnak.",
  unknownMachine: "ismeretlen gép",
  updates: {
    title: "Helpovi-frissítések",
    notSetUp:
      "Ebben a verzióban nincsenek beállítva az automatikus frissítések. Magától nem keres új verziót.",
    neverChecked: "Még nem volt ellenőrzés",
    checked: "Naprakész. Utolsó ellenőrzés: {{time}}.",
    checkedWaiting: "Utolsó ellenőrzés: {{time}}",
    check: "Ellenőrzés most",
    checking: "Ellenőrzés…",
    checkFailed: "Nem sikerült frissítést keresni. Próbáld újra.",
    loadFailed: "Nem sikerült betölteni a Helpovi frissítéseit.",
    problem: {
      unreachable:
        "Az utolsó ellenőrzéskor nem érkezett válasz. A Helpovi nagyjából egy órán belül újra próbálja.",
      refused:
        "Az utolsó ellenőrzés olyasmit talált, amit nem a Helpovi készítői írtak alá. A Helpovi nem használta fel, és továbbra is ez a verzió fut.",
      tooNew:
        "Megjelent egy új verzió, amelyet ez a mostani nem tud beolvasni. Futtasd a szerveren a helpovi update parancsot, vagy telepítsd a legújabb asztali alkalmazást.",
      older:
        "Az utolsó ellenőrzés régebbi verziót talált, mint amilyet a Helpovi már látott, ezért nem használta fel.",
    },
    quiet: {
      unreached:
        "A Helpovi két hete nem éri el a frissítési címét, ezért biztonsági frissítésekről maradhat le. Ellenőrizd a szerver internetkapcsolatát.",
      old: "A Helpovi hónapok óta nem talált semmi újat. Ha tudsz újabb verzióról, ez a szerver talán nem éri el.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Sürgős biztonsági frissítés",
      security: "Biztonsági frissítés",
      ordinary: "Új verzió",
    },
    when: "Magától települ, amint a Botjaid befejezték, amin dolgoznak. Legkorábban: {{from}}. Legkésőbb: {{latest}}.",
    whenQuiet:
      "Magától települ, amikor senki sem használja a Helpovit, és a Botjaid befejezték, amin dolgoznak (legkorábban: {{from}}, legkésőbb: {{latest}}).",
    postponed: "Elhalasztva eddig: {{from}}. Utána magától települ, legkésőbb: {{latest}}.",
    hold: {
      hermes:
        "Hermes {{hermes}} vagy újabb kell hozzá. Előbb frissítsd lent a Hermest. A Hermes frissítése nem vonható vissza, ezért a Helpovi nem végzi el magától.",
      shared:
        "Ugyanezt a Hermest egy másik Helpovi is használja ezen a számítógépen, ezért ez a verzió nem települ magától. Válassz egy alkalmas időpontot, és telepítsd itt.",
      off: "Az automatikus telepítés ki van kapcsolva, ezért rád vár.",
      takenBack: "Valaki visszatért az ezt megelőző verzióra, ezért nem települ magától.",
      failed: "Többször sem sikerült telepíteni, ezért a Helpovi magától nem próbálja újra.",
    },
    way: {
      container:
        "Ez a Helpovi Docker-lemezképből fut. Frissítés előtt készíts biztonsági mentést, és töltsd le vagy másold S3-tárhelyre. Ezután frissítsd a lemezképet ott, ahol futtatod.",
      noService:
        "Ennek a szervernek nincs háttérszolgáltatása, ezért nem tudja újraindítani magát. Az új verziókhoz futtasd a szerveren a helpovi update parancsot.",
      development: "Ez egy fejlesztői példány. Az új verziókat a kódjával együtt kapja meg.",
      workspace:
        "Ezen a szerveren az első munkaterület intézi a frissítéseket az összes többi helyett is. Ha látni szeretnéd őket, nyisd meg annak a munkaterületnek a beállításait.",
    },
    backUpFirst: "Ugrás a mentésekhez",
    notes: "Mi változik",
    install: "Telepítés most",
    postpone: "Halasztás egy nappal",
    installHint:
      "Telepítés közben a Helpovi egy-két percig nem érhető el. A Botjaid közben tovább dolgoznak.",
    failedAction: "Ez nem sikerült. Az oldalon most a tényleges állapotot látod.",
    running: {
      starting: "Helpovi {{version}} telepítése. Előkészítés…",
      downloading: "Helpovi {{version}} telepítése. Letöltés…",
      checking: "Helpovi {{version}} telepítése. A letöltött fájl ellenőrzése…",
      installing: "Helpovi {{version}} telepítése. A Helpovi egy-két percig nem lesz elérhető…",
    },
    lastDone: "A Helpovi {{version}} telepítve: {{time}}.",
    lastFailed: "A Helpovi {{version}} telepítése nem sikerült: {{time}}. {{why}}",
    why: {
      busy: "Éppen biztonsági mentés vagy más módosítás futott. A Helpovi újra próbálja.",
      download: "A letöltés nem fejeződött be.",
      refused: "A letöltött fájl nem az aláírt verzió volt, ezért a Helpovi nem használta fel.",
      hermes: "A Hermes régebbi, mint ami kell hozzá.",
      update: "Továbbra is a korábbi verzió fut.",
      interrupted: "Félbeszakadt, továbbra is a korábbi verzió fut.",
    },
    automatic: "Frissítések automatikus telepítése",
    automaticHint:
      "A Helpovi a háttérben készíti elő az új verziókat, és akkor vált, amikor senki sem használja. A biztonsági frissítések előtt és után üzenetet kapsz.",
    automaticFailed: "Nem sikerült módosítani. Próbáld újra.",
    tell: {
      willTitle: "A Helpovi {{version}} biztonsági hibát javít",
      willBody:
        "Magától települ, amint a Botjaid befejezték, amin dolgoznak. Legkorábban: {{from}}. Legkésőbb: {{latest}}. Itt halaszthatod el: Beállítások > Szerver.\n\n{{notes}}",
      newTitle: "Megjelent a Helpovi {{version}}",
      newBody: "Telepítsd, amikor neked megfelel, itt: Beállítások > Szerver.\n\n{{notes}}",
      needsTitle: "A Helpovi {{version}} biztonsági hibát javít, és rád vár",
      needs: {
        hermes:
          "Hermes {{hermes}} vagy újabb kell hozzá. A Hermes frissítése nem vonható vissza, ezért előbb te frissítsd a Hermest, majd telepítsd a Helpovit itt: Beállítások > Szerver.",
        shared:
          "Ugyanezt a Hermest egy másik Helpovi is használja ezen a számítógépen, ezért ez a verzió nem települ magától. Válassz egy alkalmas időpontot, és telepítsd itt: Beállítások > Szerver.",
        off: "Az automatikus telepítés ki van kapcsolva. Itt telepítheted: Beállítások > Szerver.",
        container:
          "Ez a Helpovi Docker-lemezképből fut. Előbb készíts biztonsági mentést a Beállítások „Biztonsági mentések” oldalán, és töltsd le. Ezután frissítsd a lemezképet ott, ahol futtatod.",
        noService: "A telepítéshez futtasd a szerveren a helpovi update parancsot.",
      },
      doneTitle: "A Helpovi {{version}} telepítve",
      doneBody: "A korábbi verzió {{from}} volt. Minden újra fut.",
      failedTitle: "A Helpovi {{version}} telepítése nem sikerült",
      failedBody:
        "Továbbra is a korábbi verzió fut ({{from}}), és a Helpovi magától nem próbálja újra. Itt látod, mi történt: Beállítások > Szerver.",
      failedAgain:
        "Továbbra is a korábbi verzió fut ({{from}}). A Helpovi magától újra próbálja. Itt látod, mi történt: Beállítások > Szerver.",
      quietTitle: "A Helpovi frissítésekről maradhat le",
      quietBody:
        "Ez a szerver régóta nem kapott friss értesítést a frissítésekről. Itt látod, miért: Beállítások > Szerver.",
    },
  },
  hermesCheck: {
    works: "Ellenőrizve: az üzenet és a rutin működik",
    chats: "Ellenőrizve: a rutin működik, az üzenet nem",
    routines: "Ellenőrizve: az üzenet működik, a rutin nem",
    chatsAndRoutines: "Ellenőrizve: sem az üzenet, sem a rutin nem működik",
    waiting: "Hamarosan kipróbálunk egy üzenetet és egy rutint",
    running: "Egy üzenet és egy rutin kipróbálása…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}, ellenőrizve: {{when}}",
    messageSaid: "A Hermes válasza az üzenetre: {{reason}}",
    routineSaid: "A Hermes válasza a rutinra: {{reason}}",
    next: "Az emiatt leállt munkák várnak. A „Neked” oldalon újra ellenőrizheted.",
    cost: "A Hermes minden frissítése után a fő Botod kap egy rövid üzenetet, és lefuttat egy rutint, amely semmit nem küld. Mindkettő egy kis körbe kerül.",
  },
  hermesUpdate: {
    start: "Frissítés",
    startUntested: "Frissítés mindenképp",
    untested: "Megjelent a Hermes {{version}}, de ezzel a Helpovival még nincs tesztelve",
    untestedAny: "Megjelent egy újabb Hermes, de ezzel a Helpovival még nincs tesztelve",
    untestedHint:
      "A tesztelt verziót egy Helpovi-frissítés hozza majd el. Ha most frissíted a Hermest, a Helpovi egyes részei leállhatnak, és a Helpovi nem tudja visszaállítani a régi Hermest.",
    ahead: "A Hermes {{version}} újabb, mint amivel ezt a Helpovit tesztelték",
    aheadFine:
      "Minden megvan, amit a Helpovi hív. Az itt nem látszik, ha a Hermes működése változott.",
    aheadUnknown: "A Helpovi nem tudta ellenőrizni, hogy megvan-e még minden, amit hív.",
    aheadAffected:
      "Ezek a részek talán nem működnek, amíg nem frissíted a Helpovit: {{parts}}. A Hermes már nem kínál valamit, amit hívnak.",
    part: {
      connection: "Hermes-kapcsolat",
      plugin: "a Helpovi bővítménye a Hermesben",
      chat: "csevegés",
      bots: "Botok",
      groups: "csoportok",
      models: "modellek és fiókok",
      connections: "kapcsolatok",
      passwords: "jelszavak és kulcsok",
      abilities: "készségek",
      tasks: "feladatok",
      routines: "rutinok",
      memory: "memória",
      files: "fájlok",
      messaging: "üzenetküldők",
      computer: "a Botok számítógépe",
      voice: "hang",
      apps: "alkalmazások",
      settings: "szerverbeállítások",
    },
    starting: "Frissítés indítása…",
    waiting:
      "Várakozás, amíg befejezik a munkájukat: {{names}}. A Hermes addig semmin sem változtat.",
    waitingAnyone:
      "Várakozás a folyamatban lévő munka végére. A Hermes addig semmin sem változtat.",
    waitLeft_one:
      "Ha a munka {{count}} percnél tovább tart, a frissítés leáll, és semmi sem változik.",
    waitLeft_other:
      "Ha a munka {{count}} percnél tovább tart, a frissítés leáll, és semmi sem változik.",
    stopWork: "Munka leállítása és frissítés most",
    cancel: "Frissítés megszakítása",
    cancelling: "Frissítés megszakítása…",
    updating: "A Hermes frissítése…",
    fitting: "A Hermes frissült. A Helpovi felkészül a használatára…",
    steps: "A Hermes lépései",
    passed: "Ez a lehetőség már nem érhető el.",
    restarting: "Az új Hermes telepítve. A Helpovi most újraindul…",
    restartingVersion: "A Hermes {{version}} telepítve. A Helpovi most újraindul…",
    done: "Az új Hermes használatra kész, és a Botjaid újra elérhetők.",
    doneVersion: "A Hermes {{version}} használatra kész, és a Botjaid újra elérhetők.",
    note: "A Hermes egy teendőt hagyott neked:",
    notReached: "A Hermes frissült, de a Helpovi még nem éri el. A kapcsolat javítása segít.",
    failed: "A frissítés nem fejeződött be. Ha egy Bot nem válaszol, javítsd meg a kapcsolatot.",
    refused: "A Hermes nem indította el a frissítést.",
    lost: "A Helpovi szem elől tévesztette a frissítést. Nézz vissza kicsit később, és ha egy Bot nem válaszol, javítsd meg a kapcsolatot.",
    cancelled: "A frissítés megszakítva. Semmi sem változott.",
    notInstalled:
      "Ez a szerver nem olyan telepítésből fut, amelyet a Helpovi frissíteni tud, ezért a Hermest ott kell frissíteni, ahol telepítették.",
    elsewhere:
      "Ez a Hermes nem innen frissül, hanem azzal együtt, ami futtatja, például a konténer lemezképével.",
    hermesSays: "A Hermes válasza",
  },
  whatsNew: {
    title: "Újdonságok",
    heading: "A Helpovi {{version}} újdonságai",
    intro: "A Helpovi frissült. Ezeket hozta magával.",
    row: "Újdonságok",
    rowHint: "Mit hozott a Helpovi mostani verziója",
    done: "Értem",
    open: "Megnyitás",
    notes: {
      restingFaces: {
        title: "Kevesebb munka a telefonodnak",
        body: "A Botok arca mostantól pihen, amikor nem történik semmi, így a telefonos alkalmazás kevesebbet dolgozik, amíg egy csevegés nyitva van.",
      },
      appLockTime: {
        title: "Válaszd ki, mikor záródjon a telefonos alkalmazás",
        body: "Ha az alkalmazászár be van kapcsolva, egy másik alkalmazásra vetett rövid pillantás után már nem kell igazolnod, ki vagy. Te választod ki, meddig lehetsz távol.",
      },
      accessAtHome: {
        title: "Biztonságosabb a távoli elérés módosítása",
        body: "Mostantól csak azon a számítógépen módosítható, amelyen a Helpovi fut, így senki sem szakítja meg véletlenül a saját telefonja kapcsolatát.",
      },
      quietUpdates: {
        title: "A frissítések maguktól települnek",
        body: "Az új verziók mostantól akkor települnek, amikor senki sem használja a Helpovit, és egy Bot sem dolgozik. Neked nincs vele teendőd. Egy tulajdonos ezt kikapcsolhatja.",
      },
      worksLocally: {
        title: "Nincs fennakadás a Helpovi saját számítógépén",
        body: "Az asztali alkalmazásnak ott már nem kell a külső kapcsolat. A böngésző pedig felajánlja, hogy egyetlen gombnyomással enélkül nyisd meg ugyanazt az oldalt.",
      },
      everyDevice: {
        title: "Az értesítések minden készülékedre megérkeznek",
        body: "A telefonod, a böngészőid és az asztali alkalmazás mostantól egyszerre kapja meg a híreket. Ha egy értesítést nem sikerült kézbesíteni, a Helpovi újra megpróbálja.",
      },
      findSettings: {
        title: "Bármelyik beállítást megtalálod",
        body: "A beállítások három csoportban vannak, a fölöttük lévő kereső pedig pontosan a helyén nyitja meg, amelyiket keresed.",
      },
      keptForms: {
        title: "Megmarad, amit elkezdtél írni",
        body: "Ha félbehagysz egy új feladatot, rutint vagy megjegyzést, ott lesz, amikor visszatérsz, ha az alkalmazás közben nyitva marad.",
      },
      openSource: {
        title: "A Helpovi nyílt forráskódú lett",
        body: "A licence mostantól Apache 2.0, így szabadon használhatod, módosíthatod és megoszthatod, a cégedben is.",
      },
      remoteBack: {
        title: "A távoli elérés magától helyreáll",
        body: "Ha leáll a kapcsolat, amelyen át a Helpovi máshonnan megnyílik, magától újraindul. A javítás is helyreállítja.",
      },
      assistantsDoAll: {
        title: "A saját AI-asszisztensed mindent megtehet, amit te",
        body: "A ChatGPT, a Claude és a többi csatlakoztatott asszisztens most már tudja, hogyan folyik itt a munka, és megteheti, amit te, a fájlokkal és a beállításokkal is.",
      },
      loginsFile: {
        title: "Adj hozzá sok bejelentkezést egyszerre",
        body: "Exportáld a jelszavaidat a böngésződből, és válaszd ki a fájlt egy Bot „Jelszavak” oldalán. Te döntöd el, mely bejelentkezéseket kapja meg a Bot.",
      },
      fasterChat: {
        title: "Gyorsabb csevegés",
        body: "Válaszolj a Bot kérdésére a számával, hozd vissza a korábbi üzeneteidet a felfelé nyíllal, és írd be, hogy „állj”, ha le akarod állítani a választ.",
      },
      lastDay: {
        title: "A rutinok maguktól is véget érhetnek",
        body: "Adj meg egy utolsó napot a rutinnak, és utána nem fut le többé.",
      },
      safeReturn: {
        title: "Működnek a régebbi mentések, és biztonságosabb a visszatérés",
        body: "A Helpovi már a korábbi verziókkal készült biztonsági mentéseket is visszaállítja, és ha visszatérsz az előző verzióra, a mentett adataidat is visszahozhatod.",
      },
      updateReady: {
        title: "A frissítések a háttérben készülnek elő",
        body: "A következő frissítéstől kezdve a Helpovi már a telepítés előtt letölti és ellenőrzi az új verziót, így kevesebbet kell várnod.",
      },
      ownModel: {
        title: "A fő Bot megtartja a saját modelljét",
        body: "Ha modellt választasz a fő Botnak, akkor is annál marad, ha a többi Bot alapértelmezett modelljét módosítod.",
      },
      saferConnections: {
        title: "Megszűnt egy biztonsági rés",
        body: "Valaki az internetről leállíthatta volna a Helpovit. Ez a verzió bezárja a rést, neked nincs teendőd.",
      },
      oneYes: {
        title: "Egyetlen igen minden munkára",
        body: "Ha a munkaterület teljes hozzáférést kap, a Botok újabb kérdés nélkül küldenek üzeneteket, módosítanak bejegyzéseket és vásárolnak a limiten belül. Egyszer adod meg, a Működési szabályzat alatt.",
      },
      findsAndSettles: {
        title: "A fő Bot elintézi, amit talál",
        body: "Teljes hozzáféréssel naponta háromszor átnézi a csatlakoztatott fiókjaidat, elintézi a teendőket, és a csevegésben szól róluk.",
      },
      untilDone: {
        title: "A Botok addig dolgoznak, amíg kész nem lesz",
        body: "Több lépésből álló munkánál a Bot magától folytatja, amíg minden el nem készül. Már nem kell beírnod, hogy „folytasd”.",
      },
      wholeLists: {
        title: "Hosszú listák egy menetben",
        body: "A Bot egy hosszú lista minden sorára válaszolhat, módosíthat vagy írhat valamit, és egyetlen sort sem csinál meg kétszer.",
      },
      outsideAssistants: {
        title: "Helpovi a ChatGPT-ből vagy a Claude-ból",
        body: "Csatlakoztass egy már használt AI-asszisztenst. Itt a te jogosultságaiddal dolgozik, és bármikor leválaszthatod.",
      },
      freshChat: {
        title: "Csevegés újrakezdése",
        body: "Írd be a /new parancsot, hogy hátrahagyd a korábbi üzeneteket. Továbbra is elolvashatod őket, és a Bot megtartja a memóriáját, a szabályait és a készségeit.",
      },
      workspaceComputers: {
        title: "A Botok csak a munkaterület gépein dolgoznak",
        body: "Teljesen használhatják azokat a számítógépeket, amelyeken a Helpovi fut, a saját telefonodon vagy számítógépeden pedig soha nem dolgoznak. Ezekről írsz, és ezeken látod az eredményt.",
      },
      mainBotEquips: {
        title: "A fő Bot felszereli a többi Botot",
        body: "Kérdés nélkül megadja nekik a munkájukhoz szükséges eszközöket és engedélyeket, és utólag szól róla. Ha magad akarsz dönteni, az oldalán vedd lejjebb a fő Bot szintjét.",
      },
      botPlugins: {
        title: "Keress bővítményeket a Botjaidnak",
        body: "Böngészd az új eszközöket egy oldalon, és add oda minden Botnak vagy csak a kiválasztottaknak.",
      },
      routineSkill: {
        title: "A rutinok leírt lépéseket követnek",
        body: "Egy Bot leírhatja, hogyan kell elvégezni és ellenőrizni egy ismétlődő munkát. Minden futás ezt követi, és az eredményt is ez alapján ellenőrzi.",
      },
      workAsApp: {
        title: "Alkalmazás a folyamatos munkához",
        body: "A hetekig követett rendelésekhez, termékekhez vagy ügyfelekhez egy Bot olyan alkalmazást készíthet, amely megőrzi az előzményeket. Eleinte csak te látod.",
      },
      betterWay: {
        title: "A Botok észreveszik, ha körbe-körbe járnak",
        body: "Hosszú munka közben a Bot megáll, és megkérdezi magától, nincs-e jobb megoldás.",
      },
      shorterRules: {
        title: "A szabályok rövidek maradnak",
        body: "Ha a memória be van kapcsolva, a memória Bot éjszaka tömörebben fogalmazza meg a közös szabályokat. A változásnapló minden korábbi szöveget megőriz.",
      },
      newName: {
        title: "A Novogent új neve Helpovi",
        body: "Csak a név változott. A Botjaid, a csevegések, a fájlok és a beállítások ugyanazok. A telefonon telepítsd a Helpovi alkalmazást, és jelentkezz be újra.",
      },
      botsAfterRestart: {
        title: "A Botok visszatérnek újraindítás után",
        body: "A számítógép újraindítása vagy rendszerfrissítése után előfordulhatott, hogy egyik Bot sem volt elérhető. Mostantól a Botjaid kapcsolatban maradnak.",
      },
      nextStep: {
        title: "A lemaradó cél megkapja a következő lépését",
        body: "A célért felelős Bot olyan munkát keres, amely előreviszi, vagy megkérdez téged. A célt bármikor átveheted.",
      },
      secondLook: {
        title: "A fontos munkát még egyszer átnézik",
        body: "Mielőtt egy feladat elkészül, egy másik Bot ellenőrzi a számokat, amelyek alapján emberek cselekszenek, és a céget elhagyó leveleket. Az ellenőrzést leveheted a feladatról.",
      },
      leftToBot: {
        title: "Ne válaszolj többé ugyanarra a kérdésre",
        body: "Öt egyszerű igen után ugyanarra a kérdésfajtára a „Neked” oldal felajánlja, hogy 90 napra a Botra bízod.",
      },
      undoInChat: {
        title: "Fájlmódosítás visszavonása a csevegésben",
        body: "A Visszavonás gomb mostantól annál a válasznál van, amely a fájlt vagy az oldalt módosította.",
      },
      asksLess: {
        title: "Nézd meg, kérdeznek-e tőled kevesebbet a Botok",
        body: "Hétről hétre látod, hány kérdést tett fel egy Bot, és mennyi munkáját küldték vissza.",
      },
      phoneCatchesUp: {
        title: "A telefonos alkalmazás többet tud",
        body: "A telefonodról tervezhetsz kártyákat, indíthatsz rutinokat eseményekre, kezelheted az embereket, a leveleket és a memóriát, és megjegyzést fűzhetsz fájlokhoz.",
      },
      ownersRead: {
        title: "A tulajdonosok minden csevegést olvashatnak",
        body: "A tulajdonos megnyithatja, amit az emberek a Botoknak és a csoportokban írnak, de csak olvashatja. A tagok továbbra is csak a saját és a velük megosztott csevegéseket látják.",
      },
      quietTopics: {
        title: "A csendes témák maguktól archiválódnak",
        body: "Az a téma, amelybe 30 napja senki sem írt, az archívumba kerül. A kitűzött és a nyitott munkát tartalmazó témák maradnak. Ha egy archiváltba írsz, visszakerül.",
      },
      botMail: {
        title: "Továbbíts e-mailt egy Botnak",
        body: "Egy tulajdonos postafiókot csatlakoztat a Bot oldalán. Utána oda továbbítsd, amin dolgoznia kell. Egyszer erősítsd meg azokat a címeket, amelyekről írsz.",
      },
      meetingNotes: {
        title: "Jegyzeteljen egy Bot a hívásban",
        body: "Küldj egy Botot a saját oldaláról egy Google Meet-hívásra. Utána elolvashatod az összefoglalót és a döntéseket, és feladatokat tehetsz a táblára.",
      },
      fileVersions: {
        title: "Térj vissza egy korábbi fájlhoz",
        body: "Ha egy Bot újra átad egy fájlt, a korábbi verziók megmaradnak. Nyisd meg a fájlt, hogy összehasonlítsd őket, vagy visszaállíts egyet.",
      },
      mailStyle: {
        title: "A Botok úgy írhatnak e-mailt, ahogy te",
        body: "Válassz az elküldött leveleid közül, és a Botjaid megtanulják, hogyan köszönsz, válaszolsz és zársz. Te döntöd el, mit tartanak meg belőle.",
      },
      nameThings: {
        title: "Mutass témára, feladatra vagy fájlra @ jellel",
        body: "Írj @ jelet egy Bot csevegésében, és válaszd ki, mire gondolsz. A Bot pontosan azt olvassa el.",
      },
      decideAlone: {
        title: "Válaszd meg, mennyit döntsenek egyedül a Botok",
        body: "Állíts be Vezetett, Normál vagy Önálló szintet az egész cégre, egy csapatra vagy egy Botra. Egy Vezetett Bot külsősöknek szánt üzenetei piszkozatként rád várnak.",
      },
      sendsOutside: {
        title: "A Botok mostantól küldenek külsősöknek",
        body: "Ha a cégből valaki a munka mögött áll, a Bot üzenete elmegy, és bekerül a Döntések közé. A kívülről jött üzenet által indított munka továbbra is piszkozatként vár. Egy tulajdonos a Működési szabályzatban minden üzenetet visszatarthat.",
      },
      peopleRights: {
        title: "Adj az embereknek pontosan annyit, amennyi kell",
        body: "A tulajdonosok minden Botot elérnek. Egy tagnak külön-külön engedheted meg, hogy Botot hozzon létre, használja a munkamappát, költségkeretet állítson be vagy embereket hívjon meg.",
      },
      freshData: {
        title: "Az elavult adat nem marad észrevétlen",
        body: "Sorold fel azokat az adatokat, amelyekre a cég támaszkodik, a Botot, amelyik karbantartja őket, és hogy mennyire lehetnek régiek. Ha egy adat túl régi lesz, az a Bot feladatot kap a frissítésére.",
      },
      routineChecked: {
        title: "Egy Bot ellenőrizheti egy rutin eredményeit",
        body: "Válassz egy Botot, amely a rutin minden eredményét elolvassa, és javítást kér. Két javítás után egy ember dönt. A sikertelen rutin a fölötte lévő Bothoz kerül.",
      },
      signInCode: {
        title: "Kód a jelszavad után",
        body: "Adj hozzá hitelesítő alkalmazást a Bejelentkezés és biztonság oldalon. A jelszavas bejelentkezés ezután a kódját is kéri.",
      },
      ownLayout: {
        title: "Rendezd el a csevegést a magad módján",
        body: "Rejtsd el mindkét oldalsávot, tűzd a csevegéseket a lista tetejére, és válaszd meg, milyen szélesek legyenek az üzenetek. A többi eszközöd követi.",
      },
      menuBarPanel: {
        title: "Botjaid a Mac menüsorában",
        body: "Az asztali alkalmazás menüsorikonja egy panelt nyit meg a munkaterületeiddel, azok Botjaival és egy gyors csevegéssel.",
      },
      makingBot: {
        title: "Kövesd, ahogy elkészül az új Bot",
        body: "Amíg a Hermes beállítja az új Botot, az oldalán minden lépés megjelenik, amint kész van. Nyugodtan továbbmehetsz, a Bot akkor is elkészül.",
      },
      languageLook: {
        title: "A saját nyelved és megjelenésed már az elejétől",
        body: "Az új emberek először a készülékük nyelvét és megjelenését választják ki. A nyelv alapból a készüléké, vagy ha az nem elérhető, az angol.",
      },
      securityUpdates: {
        title: "A biztonsági frissítések maguktól települnek",
        body: "A Helpovi mostantól maga telepíti a saját biztonsági frissítéseit, és szól róluk a tulajdonosnak. Ahol erre nincs mód, például a Dockerben, a tulajdonos értesítést kap arról, mi a teendő. Az automatikus telepítést a tulajdonos itt kapcsolhatja ki: Beállítások > Szerver.",
      },
      botsCall: {
        title: "A Botok fel is hívhatnak",
        body: "Egy Bot felhívhat a Helpoviban, ha te kérted, vagy ha valami fontos történt. Te döntöd el, melyik Bot hívhat, és mikor.",
      },
      setupInChat: {
        title: "Beállítás egy Bottal beszélgetve",
        body: "A fő Bot a csevegésben végigvezeti a tulajdonost a beállításon, és ha igent kap, a nagy részét maga végzi el.",
      },
      designedCards: {
        title: "Szebb kártyák a Botjaidtól",
        body: "Amit egy Bot a válaszába rajzol, mostantól szellős margójú kártyán jelenik meg, saját betűtípusokkal és ikonokkal. A Botok tizenöt előre elkészített tervből indulnak ki, és megtudják, ha a szöveg nehezen olvasható volt, vagy kilógott a kártyáról.",
      },
      cardsEverywhere: {
        title: "A rajzolt kártyák nem várnak külső oldalakra",
        body: "A Botok rajzolta kártyák már nem várnak más oldalról érkező betűtípusokra vagy stílusokra, és akkor is megjelennek, ha https nélküli címen nyitod meg a Helpovit.",
      },
      repliesStay: {
        title: "A válaszok a helyükön maradnak",
        body: "Egy válasz vagy egy belőle teljes képernyőn megnyitott oldal már nem záródik be és nem tűnik el egy pillanatra, ha a Bot következő válasza rögtön utána elkezdődik.",
      },
      onAMac: {
        title: "Macen is kipróbálva",
        body: "A Helpovi már Apple chipes Macen is futott: az asztali alkalmazás, a háttérben futó szerver, a frissítései és a Cloudflare Tunnel is.",
      },
      pullToRefresh: {
        title: "Telefonon lehúzással is újratölthetsz",
        body: "A telefon főképernyőjéhez adott alkalmazásban húzd le az oldalt a tetejétől, és újratöltődik a legújabb verzióval.",
      },
      pagesAfterUpdate: {
        title: "Az oldalak frissítés után is megnyílnak",
        body: "Ha egy oldal frissítés előttről maradt nyitva, magától betölti az új verziót, és nem akad el egy hibánál.",
      },
      memoryCap: {
        title: "A memória több modellel működik",
        body: "A memória most minden modelltől úgy kér választ, ahogy az adott modell várja, így például a DeepSeek is ki tudja szűrni a beszélgetések tanulságait.",
      },
      notePlaces: {
        title: "Az értesítések a saját helyükre visznek",
        body: "Egy Bot válaszáról szóló értesítés pont annál a válasznál nyitja meg a csevegést, a telefon főképernyőjéhez adott alkalmazásban is. Ha egy Bot azt kéri, hogy vedd át a számítógép irányítását, az a kérés nyílik meg.",
      },
      memoryFormat: {
        title: "A memória több modellel tanul",
        body: "Ha egy memóriamodell nem fogadja el a kért válaszformátumot, most anélkül válaszol, így a memória megőrzi a beszélgetések tanulságait.",
      },
      liveChat: {
        title: "Válaszok, amelyeket követni tudsz",
        body: "A válasz úgy jelenik meg, ahogy a Bot írja, telefonon is. A szerkesztett üzenet azonnal látszik, és a Bot lépéseinek szövege kimásolható.",
      },
      pauseAll: {
        title: "Minden Bot szüneteltetése",
        body: "Egyetlen kapcsoló megállít minden Botot: a rutinok és az új munkák várnak, amíg valaki újra el nem indítja őket, ami pedig már fut, befejeződik.",
      },
      forYou: {
        title: "A „Neked” oldal listában",
        body: "Ami rád vár, egyetlen listában van, a legújabb elöl. Minden elem a lista mellett nyílik meg, ott válaszolhatsz rá, és vissza is vonhatod.",
      },
      views: {
        title: "Nézetek a Botok adataihoz",
        body: "A Botok egy mentett nézetet újra felhasználva mutathatják meg az eredményeket a válaszaikban. A munkaterület nézeteit a „Nézetek” oldalon láthatod és távolíthatod el.",
      },
      calls: {
        title: "Hívás közben élőben hallanak a Botok",
        body: "A Bot már beszéd közben hallja, amit mondasz, a te nyelveden válaszol, és nem várja meg a teljes hangot: beszélni kezd, amint az eleje elkészült.",
      },
      planBudget: {
        title: "Mennyi maradt a csomagból",
        body: "Ha egy Bot egy előfizetés csomagját használja, a „Költségkeret” oldalon látod, mennyi maradt a csomagból.",
      },
      restoreBackup: {
        title: "Visszaállítás mentésből az alkalmazásban",
        body: "A munkaterület a „Biztonsági mentések” oldalon visszaállítható egy mentésből, akár te csinálod, akár egy Bot.",
      },
      usageHistory: {
        title: "Használati előzmények",
        body: "Mennyibe kerültek a Botok, és mennyi tokent használtak szolgáltatásonként, modellenként és Botonként, 7, 30 vagy 90 nap alatt.",
      },
      pageLinks: {
        title: "Linkek a megfelelő oldalra",
        body: "Ha egy Bot egy beállításhoz irányít, a linkje az alkalmazásban nyitja meg az oldalt. Ha a link magában áll, kártyaként látszik.",
      },
      reviews: {
        title: "Nézd át egyenként egy Bot javaslatait",
        body: "Hagyd jóvá, módosítsd egy megjegyzéssel vagy hagyd ki a lehetőségeket, amelyeket egy Bot átnézésre küld, majd küldd el mindet egyszerre.",
      },
      tasksLine: {
        title: "Egy Bot nyitott feladatai a csevegése felett",
        body: "Az üzenetmező feletti sor mutatja, mi van még hátra a Botnak, és minden feladat onnan megnyitható.",
      },
      learning: {
        title: "Válaszd ki, hogyan tanuljon egy Bot",
        body: "Egy Bot memóriaoldalán be- vagy kikapcsolhatod az önálló tanulást, vagy kérheted, hogy előbb kérdezzen meg, mielőtt megjegyez valamit.",
      },
      filePanel: {
        title: "A fájlok a csevegés mellett nyílnak meg",
        body: "Amikor egy Bot átad egy fájlt, az az oldalsó panelen nyílik meg, így olvasás közben sem hagyod el a beszélgetést.",
      },
    },
  },
  about: {
    title: "Névjegy",
    versionRow: "Verzió",
    hermes: "Hermes",
    connection: "Kapcsolat",
    connected: "Csatlakoztatva",
    notConnected: "Nincs csatlakoztatva",
    chats: "Hol vannak a csevegéseid",
    chatsLine: "Ennek a szervernek a Hermesében.",
    license: "Licenc",
    licenseLine: "Apache License 2.0. A Helpovi ingyenes és nyílt forráskódú, cégeknek is.",
    diagnostics: "Diagnosztikai fájl letöltése",
    diagnosticsPreparing: "Előkészítés…",
    diagnosticsFooter:
      "Verziók és beállítások a támogatáshoz. A kulcsoknál csak az látszik, hogy meg vannak-e adva, üzenet, memória vagy fájl pedig nincs benne. A fájl nem megy el sehova.",
    diagnosticsFailed: "Nem sikerült előkészíteni a diagnosztikai fájlt. Próbáld újra.",
  },
};
