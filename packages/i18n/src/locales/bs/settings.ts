import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "Postavke",
  loadError: "Server trenutno nije dostupan. Provjerite radi li pa pokušajte ponovo.",
  hermesOffline: "Hermes trenutno nije dostupan. Provjerite radi li pa pokušajte ponovo.",
  repair: {
    intro:
      "Popravka ponovo pronalazi Hermes, ažurira njegovu gateway uslugu i provjerava vezu. Podaci radnog prostora ostaju kakvi jesu.",
    start: "Popravi vezu",
    running: "Popravljanje…",
    reason: "Šta kaže Hermes",
    done: "Veza je popravljena. Hermes je ponovo dostupan.",
    restarting: "Veza je popravljena. Helpovi se ponovo pokreće da je počne koristiti…",
    notDone: "Hermes još nije dostupan. Razlog je u posljednjim koracima iznad.",
    failed: "Popravka je prekinuta prije kraja. Pokušajte ponovo.",
    notInstalled: "Ovaj server ne radi iz instalacije koju Helpovi može popraviti.",
  },
  readOnly: "Ovo može promijeniti samo vlasnik.",
  mainBot: {
    fallback: "Vaš glavni Bot",
  },
  sections: {
    label: "Odjeljci postavki",
    setup: "Postavljanje",
    account: "Račun",
    company: "Radni prostor",
    models: "Modeli",
    notifications: "Obavještenja",
    security: "Sigurnost",
    assistants: "AI asistenti",
    remoteAccess: "Daljinski pristup",
    backups: "Sigurnosne kopije",
    memory: "Memorija",
    server: "Server",
    changes: "Historija promjena",
    deleted: "Izbrisano",
    about: "O aplikaciji",
  },
  groups: {
    you: "Vi",
    workspace: "Radni prostor i Botovi",
    server: "Server i pristup",
  },
  search: {
    label: "Pretraži postavke",
    results: "Pronađene postavke",
    found_one: "Pronađena je {{count}} postavka",
    found_few: "Pronađene su {{count}} postavke",
    found_other: "Pronađeno je {{count}} postavki",
    none: "Nijedna postavka ne odgovara. Pokušajte s drugom riječi.",
    everywhere: "Pretraži cijeli Helpovi",
  },
  frame: {
    person: "{{name}}, {{title}}",
    line: "{{company}} · {{person}}",
  },
  index: {
    titleEmail: "{{title}} · {{email}}",
    services_one: "{{count}} usluga",
    services_few: "{{count}} usluge",
    services_other: "{{count}} usluga",
    quiet: "Tihi sati: {{start}}–{{end}}",
    devices_one: "{{count}} uređaj",
    devices_few: "{{count}} uređaja",
    devices_other: "{{count}} uređaja",
    version: "Verzija {{version}}",
    serverHealthy: "Radi ispravno",
    serverDegraded: "Treba provjeriti",
    serverUnreachable: "Hermes nije dostupan",
  },
  account: {
    title: "Račun",
    intro: "Ljudi u ovom radnom prostoru vide vaše ime i sliku.",
  },
  company: {
    title: "Radni prostor",
    intro: "Svi u ovom radnom prostoru vide isti naziv, boju i logotip.",
    name: "Naziv",
    nameHint: "Vidi se pored ikone radnog prostora, u menijima i na stranici „Radni prostor”.",
    nameFailed: "Naziv nije sačuvan. Pokušajte ponovo.",
    saveName: "Sačuvaj naziv",
    timeZone: "Vremenska zona",
    timeZoneNote:
      "Po ovoj zoni rade nove rutine i sedmični izvještaji. Postojeće rutine zadržavaju svoju.",
    timeZoneFailed: "Vremenska zona nije sačuvana. Pokušajte ponovo.",
    contents: "U ovom radnom prostoru",
    teams: "Timovi",
    budget: "Budžet",
    monthlyLimit: "Mjesečni limit",
    noLimit: "Nema",
    spent: "Potrošeno ovog mjeseca",
    spentShare: "{{spent}} · {{share}}%",
  },
  rows: {
    models: "Modeli",
    modelsNone: "Još nema",
    bots: "Botovi",
    people: "Ljudi",
    transfer: "Premještanje i predaja",
    backupsOn: "Uključeno",
    backupsOff: "Isključeno",
  },
  chat: {
    title: "Razgovor",
    steps: "Prikazuj korake dok Bot radi",
    stepsNote: "Kad je isključeno, vidi se samo posljednji korak. Dodirnite ga da vidite sve.",
    lookout: "Usputne napomene dok Bot radi",
    lookoutNote:
      "Kad Bot završi duži posao za vas, kratka provjera razgovora može izdvojiti jednu stvar koju ne biste htjeli propustiti. Koristi model tog Bota.",
    suggest: "Predloži moju sljedeću poruku",
    suggestNote:
      "Poslije odgovora prazno polje za poruku pokazuje šta biste mogli pitati sljedeće. Šalje se tek kad vi pošaljete. Svaki prijedlog je još jedan kratak zahtjev vlastitom modelu Bota i košta malo.",
  },
  appearance: {
    title: "Izgled",
    theme: "Tema",
    system: "Sistemska",
    light: "Svijetla",
    dark: "Tamna",
    sample: "A",
    textSize: "Veličina teksta",
    small: "Mali tekst",
    default: "Zadana veličina teksta",
    large: "Veliki tekst",
    larger: "Veći tekst",
    largest: "Najveći tekst",
    note: "Čuva se uz vaš račun, pa Helpovi izgleda isto na svakom uređaju na kojem se prijavite.",
    columnsNote: "Na ekranu ostaje samo stranica. Vraćate ih pomoću {{keys}}",
    companyColour: "Boja radnog prostora",
    companyColourNote:
      "Ikona na vrhu menija svima je u ovoj boji. Odaberite boju po kojoj ćete razlikovati svoje radne prostore.",
    companyColourFailed: "Boja nije promijenjena. Pokušajte ponovo.",
    companyLogo: "Logotip radnog prostora",
    companyLogoNote:
      "Svi vide ovaj logotip lijevo na širokom ekranu, na kartici preglednika i na listi radnih prostora u aplikaciji za računar.",
    companyLogoFailed: "Logotip nije promijenjen. Pokušajte ponovo.",
  },
  picture: {
    choose: "Odaberi sliku",
    change: "Promijeni",
    remove: "Ukloni",
    unreadable: "Helpovi ne može otvoriti taj fajl kao sliku. Odaberite PNG, JPEG, WebP ili SVG.",
  },
  profile: {
    title: "Profil",
    picture: "Vaša slika",
    pictureNote: "Svi u ovom radnom prostoru vide je pored vašeg imena.",
    pictureFailed: "Slika nije promijenjena. Pokušajte ponovo.",
    name: "Ime",
    nameHint: "Ime koje ljudi vide u ovom radnom prostoru.",
    nameEmpty: "Upišite ime.",
    nameFailed: "Ime nije promijenjeno. Pokušajte ponovo.",
    save: "Sačuvaj",
    email: "E-mail adresa",
  },
  language: {
    title: "Jezik",
    beta: "{{name}} (beta)",
  },
  timeZone: {
    title: "Vremenska zona",
    note: "Sva vremena se prikazuju i unose u ovoj zoni.",
    device: "Automatski ({{zone}})",
    server: "Vrijeme servera",
    company: "Vrijeme radnog prostora",
  },
  signOut: "Odjavi se",
  signingOut: "Odjavljivanje…",
  signOutFailed: "Odjava nije uspjela. Provjerite vezu pa pokušajte ponovo.",
  backups: {
    title: "Sigurnosne kopije",
    intro:
      "Helpovi po vašem rasporedu pravi sigurnosnu kopiju zapisa, računa, radnog foldera i memorije radnog prostora. Kopira i Botove, razgovore i rutine sa svakog povezanog računara.",
    unavailable:
      "Ovaj server radi bez instalacijskog foldera, pa ne pravi sigurnosne kopije. Zaustavite Helpovi i sami kopirajte njegov folder s podacima.",
    unavailableRestore:
      "Da se vratite na ranije stanje, zaustavite Helpovi, vratite folder s podacima iz svoje kopije i ponovo ga pokrenite.",
    off: {
      title: "Redovne sigurnosne kopije radnog prostora",
      body: "Svaka kopija je šifrirana ključem za oporavak koji imate samo vi. Bez tog ključa kopiju ne može otvoriti niko, pa ni Helpovi.",
      start: "Uključi sigurnosne kopije",
      bodyKept:
        "Sigurnosne kopije i dalje koriste ključ za oporavak koji ste već sačuvali. Ako ga više nemate, napravite novi.",
      resume: "Uključi sa sačuvanim ključem",
    },
    key: {
      title: "Vaš ključ za oporavak",
      body: "Čuvajte ga u upravitelju lozinki ili ga odštampajte i držite na sigurnom mjestu. Otvara svaku kopiju napravljenu od sada. Helpovi ga ne čuva i ne može ga ponovo prikazati.",
      replacing:
        "Ranije kopije i dalje se otvaraju samo starim ključem. Čuvajte ga dok te kopije postoje.",
      copy: "Kopiraj",
      copied: "Kopirano",
      save: "Sačuvaj kao fajl",
      fileName: "helpovi-kljuc-za-oporavak.txt",
      fileText:
        "# Ključ za oporavak Helpovija\n# Otvara kopije napravljene ovim ključem: helpovi restore --key-file <ovaj fajl> ili age -d -i <ovaj fajl>.\n{{key}}\n",
      saved: "Ključ za oporavak je sačuvan",
      turnOn: "Uključi sigurnosne kopije",
      useNew: "Koristi novi ključ",
      cancel: "Otkaži",
      failed: "Ključ nije napravljen. Pokušajte ponovo.",
      gone: "Nakon ovog ključa za oporavak napravljen je drugi, pa sigurnosne kopije ne koriste ovaj. Napravite novi ključ i sačuvajte ga.",
    },
    status: {
      title: "Stanje",
      last: "Posljednja kopija",
      never: "Još nema",
      next: "Sljedeća kopija",
      soon: "Za nekoliko minuta",
      running: "Pravi se kopija",
      now: "Napravi kopiju sada",
      failed: "Posljednja kopija nije uspjela",
    },
    steps: {
      hermes: "Kopiraju se Botovi",
      database: "Kopiraju se zapisi Helpovija",
      memory: "Kopira se memorija",
      archive: "Kopija se šifrira",
      folder: "Kopija se prenosi u folder",
      s3: "Kopija se otprema u pohranu",
    },
    problems: {
      off: "Sigurnosne kopije još nemaju ključ za oporavak.",
      notInstalled: "Ovaj server ne pravi sigurnosne kopije.",
      busy: "Već je u toku pravljenje ili vraćanje kopije. Pokušajte ponovo kad završi.",
      changed:
        "Botovi su radili dok se pravila sigurnosna kopija, pa nijedna nije sačuvana. Pokušajte ponovo kad završe.",
      hermes: "Hermes nije uspio napraviti svoju kopiju. Provjerite radi li pa pokušajte ponovo.",
      database: "Zapisi Helpovija ne mogu se pročitati.",
      archive:
        "Kopija se ne može zapisati. Provjerite ima li na serveru slobodnog prostora na disku.",
    },
    missingMachines:
      "U posljednjoj kopiji nedostaju podaci s jednog ili više uparenih računara. Ponovo ih povežite i napravite novu kopiju prije vraćanja radnog prostora.",
    missingMemory:
      "Baza podataka memorije nije u posljednjoj kopiji jer usluga memorije nije radila. Otvorite Postavke > Memorija da vidite njeno stanje.",
    missingHermesFiles:
      "Hermes je iz posljednje kopije izostavio nekoliko fajlova. Sve ostalo je u njoj.",
    missingMemoryElsewhere:
      "Memorija radi kao zasebna usluga koju Helpovi ne može odavde kopirati, pa njena baza nije u sigurnosnoj kopiji. Napravite njenu kopiju tamo gdje radi. Vraćanje je ne dira.",
    sameVolume:
      "Helpovi radi u kontejneru, a ove sigurnosne kopije su u istom volumenu kao radni prostor. Ako se taj volumen izgubi, gube se i one. Ispod postavite „Kopiraj u S3 pohranu” ili preuzmite kopiju i čuvajte je drugdje.",
    leftOut: {
      title: "Nije u sigurnosnoj kopiji",
      signIns:
        "Stranice na koje su Botovi prijavljeni u svom pregledniku. Poslije vraćanja ponovo ih prijavite.",
      downloads:
        "Ono što alati Botova mogu ponovo preuzeti, npr. lokalni modeli, programi i predmemorije. Prvo korištenje poslije vraćanja traje duže.",
      memory: "Baza usluge memorije koju Helpovi ne pokreće sam.",
    },
    folderFailed: "Posljednja kopija nije prenesena u folder.",
    s3Failed: "Posljednja kopija nije otpremljena u pohranu.",
    kept: {
      title: "Na serveru",
      footer_one:
        "Na serveru, u folderu {{location}}. Na svakom mjestu ostaje {{count}} najnovija kopija.",
      footer_few:
        "Na serveru, u folderu {{location}}. Na svakom mjestu ostaju {{count}} najnovije kopije.",
      footer_other:
        "Na serveru, u folderu {{location}}. Na svakom mjestu ostaje {{count}} najnovijih kopija.",
      incomplete: "Nepotpuna kopija",
      memory: "s memorijom",
      beforeRestore: "napravljena prije vraćanja",
      download: "Preuzmi kopiju: {{date}}",
      none: "Prva kopija pojavit će se ovdje kad bude gotova.",
    },
    schedule: {
      title: "Raspored",
      shortcuts: "Prečice",
      nightly: "Svake noći u 04:00",
      sixHours: "Svakih 6 sati",
      hourly: "Svaki sat",
      weekly: "Nedjeljom u 04:00",
      custom: "Prilagođeno",
      clock: "Po vremenu servera ({{zone}}).",
      label: "Cron izraz",
      hint: "Minuta, sat, dan u mjesecu, mjesec i dan u sedmici, po vremenu servera ({{zone}}).",
      next: "Sljedeće: {{runs}}.",
      invalid:
        "Po tom rasporedu se ništa ne bi pokrenulo. Upišite pet polja, npr. 0 4 * * * za svaku noć u 04:00.",
      save: "Sačuvaj",
      footer:
        "Ako je server bio isključen u vrijeme kopije, napravit će je čim se ponovo pokrene. Kopiju možete napraviti i kad god želite: „Napravi kopiju sada”.",
    },
    keep: {
      title: "Čuvanje",
      label: "Broj kopija na svakom mjestu",
      roomLabel: "Najviše prostora na svakom mjestu, u GB",
      roomHint:
        "Ostavite prazno ako ne želite limit. Prvo se brišu najstarije, a najnovija ostaje i kad je veća od limita.",
      roomInvalid: "Upišite cijeli broj u GB ili ostavite prazno.",
      hint: "Kad se napravi nova kopija, najstarija se briše.",
      invalid: "Upišite cijeli broj od 1 do {{max}}.",
      save: "Sačuvaj",
    },
    folder: {
      title: "Kopiranje u folder",
      footer:
        "Folder na računaru na kojem radi server, npr. na drugom disku ili onaj koji aplikacija za sinhronizaciju otprema dalje. Svaka kopija ide i tamo.",
      label: "Folder",
      hint: "Puna putanja postojećeg foldera, npr. /mnt/backup/helpovi",
      none: "Nema",
      save: "Sačuvaj",
      remove: "Prestani kopirati",
      unwritable:
        "Helpovi ne može pisati u ovaj folder. Provjerite postoji li i ima li server dozvolu za pisanje.",
    },
    s3: {
      title: "Kopiranje u S3 pohranu",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2 ili bilo koja pohrana sa S3 API-jem. Svaka kopija otprema se i tamo, šifrirana.",
      endpoint: "Endpoint",
      endpointHint:
        "Npr. https://<account>.r2.cloudflarestorage.com ili https://s3.eu-central-1.amazonaws.com",
      region: "Regija",
      regionHint: "auto za Cloudflare R2",
      bucket: "Bucket",
      prefix: "Folder u bucketu",
      prefixHint: "Nije obavezno. Završava znakom /, npr. helpovi/",
      accessKeyId: "ID pristupnog ključa (Access key ID)",
      secretAccessKey: "Tajni ključ (Secret access key)",
      secretKept: "Ostavite prazno da zadržite sačuvani",
      save: "Provjeri i sačuvaj",
      remove: "Prestani otpremati",
      refused: "Pohrana je odbila ključeve ({{code}}). Provjerite bucket i dozvole ključa.",
      unreachable: "Pohrana nije dostupna. Provjerite endpoint.",
      needsSecret: "Upišite tajni ključ (Secret access key).",
    },
    recovery: {
      title: "Ključ za oporavak",
      newKey: "Napravi novi ključ za oporavak",
      newKeyHint: "Ako je postojeći ključ možda vidio neko drugi",
    },
    turnOff: "Isključi sigurnosne kopije",
    turnedOff: "Sigurnosne kopije su isključene",
    undo: "Opozovi",
    saved: "Postavke sigurnosnih kopija su sačuvane",
    row: {
      failed: "Posljednja kopija nije uspjela",
      copyFailed: "Posljednje kopiranje nije uspjelo",
    },
    tell: {
      title: "Sigurnosne kopije se ne prave",
      copyTitle: "Sigurnosne kopije se ne kopiraju",
      body: "{{why}} Helpovi će pokušati ponovo u sljedeće zakazano vrijeme. Šta je potrebno, piše na stranici [Postavke > Sigurnosne kopije](/settings/backups).",
    },
    restore: {
      title: "Vraćanje",
      footer:
        "Helpovi prvo pravi kopiju ovog servera, da vraćanje možete opozvati. Vraćanje zamjenjuje podatke radnog prostora i odjavljuje sve. Ako je nekome oduzet Bot otkad je napravljena kopija koju vraćate, taj Bot mu se ne vraća. Na novom računaru u početku samo vlasnici zadržavaju svoje Botove. Ostalima ih možete vratiti odjednom: na stranici „Struktura tima”, u odjeljku „Nedavne promjene strukture”, odaberite „Opozovi”.",
      pairing:
        "Na svakom uparenom računaru otvorite Helpovi aplikaciju za računar. Koristite arhivu tog računara iz vraćene kopije i novi kod za uparivanje iz radnog prostora.",
      start: "Vrati sigurnosnu kopiju",
      startHint: "Sa servera, iz foldera, iz pohrane ili iz fajla na ovom uređaju",
      container:
        "Helpovi ovdje radi u kontejneru. Vraćanje zaustavlja kontejner i postavlja sigurnosnu kopiju na mjesto kad se ponovo pokrene. Docker i Coolify pokreću ga sami, osim ako mu je pravilo ponovnog pokretanja isključeno. Tada ga pokrenite sami.",
      noService: {
        title: "Ovaj server se ne može sam ponovo pokrenuti",
        body: "Helpovi se zaustavlja da bi vratio kopiju, a ovdje ga nijedna usluga ne pokreće ponovo. Na računaru na kojem radi server izvršite komandu helpovi restore s fajlom kopije.",
      },
      last: "Posljednje vraćanje",
      stages: {
        fetching: "Kopija se preuzima iz pohrane",
        opening: "Kopija se otvara",
        undoPoint: "Pravi se kopija trenutnog stanja, da se vraćanje može opozvati",
        stopping: "Zaustavljaju se Helpovi i njegovi Botovi",
        hermes: "Vraćaju se Botovi",
        database: "Vraćaju se zapisi Helpovija",
        workspace: "Vraća se radni folder",
        memory: "Vraća se memorija",
        starting: "Helpovi se ponovo pokreće",
      },
      restarting:
        "Helpovi je zaustavljen dok se kopija vraća. Ova stranica će sama nastaviti kad ponovo proradi.",
      done: "Server je vraćen iz sigurnosne kopije: {{date}}.",
      undo: "Da ovo opozovete, istim ključem za oporavak vratite kopiju napravljenu prije vraćanja ({{backup}}).",
      changedUndo:
        "Dio kopije je već vraćen. Za prethodno stanje istim ključem za oporavak vratite kopiju napravljenu prije vraćanja ({{backup}}).",
      hermesNote: "Hermes je izostavio neke fajlove.",
      hermesSays: "Šta kaže Hermes",
      workspaceAside: "Dosadašnji radni folder sada je na serveru pod nazivom {{folder}}.",
      memoryFailed: "Memorija nije vraćena. Otvorite Postavke > Memorija da vidite šta joj treba.",
      signIn:
        "Helpovi ponovo radi, s računima iz kopije. Prijavite se jednim od njih, s podacima koji su tada važili, da vidite kako je vraćanje završilo.",
      signInAction: "Prijavi se",
      notBack:
        "Helpovi se još nije vratio. Ponovo učitajte ovu stranicu za nekoliko minuta. Ako ga i dalje nema, pokrenite Helpovi ili kontejner u kojem radi na računaru servera.",
      problems: {
        notInstalled: "Na ovom serveru nema instalacije koja bi se mogla vratiti.",
        noService:
          "Nijedna usluga ne pokreće ovaj server ponovo nakon vraćanja. Izvršite komandu helpovi restore na računaru na kojem je server.",
        busy: "Već je u toku pravljenje ili vraćanje kopije. Pokušajte ponovo kad završi.",
        updating: "Hermes se ažurira. Vratite kopiju kad ažuriranje završi.",
        noFile: "Kopija više nije tamo gdje je bila. Odaberite je ponovo.",
        fetch:
          "Kopija nije preuzeta iz pohrane. Provjerite odjeljak „Kopiranje u S3 pohranu” pa pokušajte ponovo.",
        wrongKey: "Ovaj ključ za oporavak ne otvara kopiju.",
        notABackup: "Helpovi nije mogao provjeriti ovu kopiju. Odaberite drugu, potpunu.",
        otherVersion:
          "Ovu sigurnosnu kopiju napravila je novija verzija Helpovija ili Hermesa, pa ništa nije promijenjeno. Prvo ovdje ažurirajte Helpovi, a zatim vratite kopiju.",
        otherAccess:
          "Računi ili dozvole ovdje promijenili su se od ove kopije, ili je iz drugog radnog prostora, pa ništa nije promijenjeno. Vratite je u nov, prazan Helpovi prije nego što iko tamo napravi račun.",
        undoPoint: "Ništa nije vraćeno jer se prvo nije mogla napraviti kopija trenutnog stanja.",
        hermesRefused: "Hermes je odbio kopiju i ništa nije vratio. Ovaj Helpovi je ostao isti.",
        failed: "Vraćanje je prekinuto prije kraja.",
        lost: "Vraćanje je završilo, ali ishod nije poznat.",
      },
      sheet: {
        title: "Vraćanje sigurnosne kopije",
        description: "Kopija koju odaberete zamjenjuje podatke radnog prostora na ovom serveru.",
        backup: "Sigurnosna kopija",
        choose: "Odaberite kopiju",
        loadFailed: "Sigurnosne kopije se trenutno ne mogu prikazati.",
        none: "Ovdje još nema kopija. Otpremite jednu s ovog uređaja.",
        incomplete:
          "Za vraćanje radnog prostora treba potpuna kopija. Odaberite drugu ili otpremite fajl.",
        unverified: "Neprovjerena",
        checkOnOpen:
          "Ovaj fajl još nije provjeren. Helpovi ga provjerava vašim ključem za oporavak prije nego što zamijeni ijedan podatak.",
        places: {
          here: "Na serveru",
          folder: "U folderu",
          s3: "U pohrani",
        },
        unread: {
          folder:
            "Folder u koji se prenose kopije ne može se pročitati, pa kopije iz njega nisu na listi.",
          s3: "Pohrana nije dostupna, pa kopije iz nje nisu na listi.",
        },
        upload: "Otpremi fajl kopije",
        uploading: "Otpremanje fajla {{name}}: {{percent}}",
        uploaded: "S ovog uređaja: {{name}}",
        uploadFailed: "Otpremanje je prekinuto. Pokušajte ponovo.",
        uploadNoRoom:
          "Na disku servera nema mjesta za ovu kopiju. Oslobodite prostor pa pokušajte ponovo.",
        cancelUpload: "Otkaži otpremanje",
        key: "Ključ za oporavak",
        keyHint:
          "Ključ koji ste sačuvali kad ste uključili sigurnosne kopije. Počinje sa AGE-SECRET-KEY-PQ-1.",
        warning:
          "Helpovi pravi kopiju trenutnih podataka, zamjenjuje ih i odjavljuje sve. Kad se ponovo pokrene, prijavite se računom iz kopije.",
        run: "Vrati",
      },
    },
    moving: {
      title: "Prelazak na drugi računar",
      steps:
        "Napravite potpunu sigurnosnu kopiju i isključite stari server, da Botovi rade samo na jednom mjestu. Instalirajte istu verziju Helpovija na novi računar. Prije nego što iko tamo napravi račun, pokrenite helpovi restore s fajlom kopije i svojim ključem za oporavak.",
    },
  },
  remoteAccess: {
    title: "Daljinski pristup",
    intro:
      "Kako telefoni i drugi računari dolaze do ovog Helpovija, kod kuće, u uredu ili bilo gdje.",
    now: "Trenutno",
    alsoAt: "Otvara se i na: {{addresses}}.",
    reach: {
      checking: "Provjera otvara li se",
      open: "Otvara se",
      silent: "Ne otvara se",
      silentWith: {
        cloudflare:
          "Helpovi je pokušao ponovo pokrenuti tunel. Provjerite internetsku vezu ovog računara i domenu na svom računu Cloudflare.",
        cloudflareToken:
          "Na kontrolnoj tabli Cloudflarea provjerite je li tunel povezan i vodi li njegov javni naziv hosta na ovaj računar.",
        tailscale: "Provjerite je li Tailscale povezan na ovom računaru.",
        proxy: "Provjerite radi li proxy i prosljeđuje li ovu adresu Helpoviju.",
        local: "Otvara se samo na ovom računaru.",
        lan: "Otvara se samo na uređajima u istoj mreži.",
      },
      again: "Provjeri ponovo",
    },
    choose: "Novi način pristupa",
    kinds: {
      local: "Samo ovaj računar",
      lan: "Lokalna mreža",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel s tokenom",
      tailscale: "Tailscale",
      proxy: "Vlastita domena i reverse proxy",
    },
    hints: {
      local: "Otvara se samo na ovom računaru, na adresi {{address}}.",
      lan: "Uređaji na istoj mreži otvaraju {{address}}. Pristupni ključevi i obavještenja traže HTTPS, pa se tamo prijavite lozinkom.",
      lanNone: "Ovaj računar nema adresu na lokalnoj mreži.",
      cloudflare:
        "Preporučeno za pristup s bilo kojeg mjesta: stalna https adresa na vašoj domeni, bez otvorenih portova. Treba vam Cloudflare račun na kojem je ta domena.",
      cloudflareToken:
        "Za tunel koji sami napravite na kontrolnoj tabli Cloudflarea: ovdje zalijepite njegov token.",
      tailscaleReady:
        "Vaši uređaji na tailnetu otvaraju https://{{name}} dok je Tailscale uključen.",
      tailscaleStopped: "Tailscale je instaliran na ovom računaru, ali nije povezan.",
      tailscaleMissing: "Tailscale nije instaliran na ovom računaru.",
      proxy: "Caddy, nginx ili drugi reverse proxy koji radi ispred ovog računara.",
    },
    hostname: "Adresa na vašoj domeni",
    hostnameHint:
      "Npr. helpovi.example.com, bez https://. Domena mora biti na vašem Cloudflare računu.",
    signedIn: "Ovaj računar je prijavljen na Cloudflare.",
    signInFirst:
      "Cloudflare prvo traži prijavu: ovdje će se pojaviti link, a vi odaberite domenu i odobrite.",
    tokenSteps:
      "Na kontrolnoj tabli Cloudflarea otvorite Zero Trust, Networks, Tunnels i napravite tunel (Cloudflared). Dodajte public hostname čiji je service http://127.0.0.1:{{port}}. Zatim kopirajte token iz instalacijske komande koja se tamo prikaže: to je dugi tekst iza --token.",
    tokenStepsSocket:
      "Na kontrolnoj tabli Cloudflarea otvorite Zero Trust, Networks, Tunnels i napravite tunel (Cloudflared). Dodajte public hostname čiji je service unix:{{socket}}. Zatim kopirajte token iz instalacijske komande koja se tamo prikaže: to je dugi tekst iza --token.",
    token: "Token tunela",
    tokenHint: "Ostaje na ovom računaru i može ga čitati samo Helpovi.",
    proxyUrl: "Adresa koju ljudi otvaraju",
    proxyUrlHint: "Npr. https://helpovi.example.com.",
    remoteProxy: "Proxy radi na drugom računaru",
    remoteProxyHint: "Tada je Helpovi dostupan na mreži, a ne samo na ovom računaru.",
    proxyAddress: "IP adresa računara s proxyjem",
    proxyAddressHint:
      "Npr. 192.168.1.10. Helpovi ograničava broj pokušaja prijave po posjetiocu, a ko dolazi, saznaje samo s ove adrese.",
    onlyThere:
      "Ovo možete promijeniti samo na računaru na kojem radi Helpovi, jer bi promjena mogla prekinuti vezu ovog uređaja.",
    onlyThereHow:
      "Na tom računaru otvorite {{address}}. Na serveru bez ekrana pokrenite helpovi connect.",
    leaving:
      "Telefoni i drugi računari nakon promjene neće moći otvoriti {{address}}. Umjesto toga otvarat će {{next}}.",
    leavingAll:
      "Telefoni i drugi računari nakon promjene neće moći otvoriti {{address}}. Helpovi će se tada otvarati samo na ovom računaru.",
    passkeys:
      "Pristupni ključ radi samo na adresi na kojoj je napravljen. Na novoj adresi se jednom prijavite lozinkom i tamo dodajte pristupni ključ.",
    apply: "Primijeni",
    applying: "Primjenjivanje…",
    stop: "Zaustavi",
    stopped: "Zaustavljeno. Ništa nije promijenjeno.",
    steps: {
      download: "Preuzima se cloudflared",
      signIn: "Čeka se prijava na Cloudflare",
      tunnel: "Postavlja se tunel",
      route: "Adresa se usmjerava na tunel",
      serve: "Uključuje se adresa na tailnetu",
    },
    starting: "Pokretanje",
    signInTitle: "Prijavite se na Cloudflare",
    signInBody:
      "Otvorite prijavu, odaberite domenu i odobrite. Ova stranica zatim sama nastavlja. Link radi na svakom uređaju.",
    signInOpen: "Otvori prijavu na Cloudflare",
    restarting: "Sačuvano. Helpovi se ponovo pokreće s novom adresom…",
    back: "Daljinski pristup je promijenjen. Helpovi se otvara na adresi {{address}}.",
    later: "Sačuvano. Primijenit će se kad se Helpovi sljedeći put pokrene.",
    timeout: "Helpovi se još nije pokrenuo. Sačekajte malo pa ponovo učitajte ovu stranicu.",
    proxySettings: "Unesite ove postavke u svoj proxy. Sačuvane su i u folderu {{folder}}.",
    done: "Gotovo",
    tryAgain: "Pokušaj ponovo",
    replaceRecord: "Usmjeri ovamo",
    notInstalled:
      "Ovaj Helpovi nije instaliran instalacijskim programom, nego radi npr. u kontejneru, pa se njegova adresa postavlja tamo gdje radi.",
    answersAt: "Otvara se na: {{addresses}}.",
    problems: {
      busy: "Druga promjena je još u toku. Pokušajte ponovo kad završi.",
      notInstalled:
        "Ovaj Helpovi nije instaliran instalacijskim programom, pa se njegova adresa postavlja tamo gdje radi.",
      hostname: "Upišite adresu kao što je helpovi.example.com, bez https://.",
      token: "Ovo ne izgleda kao token tunela.",
      proxyUrl: "Upišite punu adresu, npr. https://helpovi.example.com.",
      proxyAddress: "Upišite IP adresu, npr. 192.168.1.10.",
      noLanAddress: "Ovaj računar nema adresu na lokalnoj mreži.",
      download:
        "cloudflared nije preuzet. Provjerite internetsku vezu ovog računara pa pokušajte ponovo.",
      signIn:
        "Prijava na Cloudflare nije završena. Pokušajte ponovo i odobrite je na stranici koja se otvori.",
      tunnel: "Cloudflare nije postavio tunel. Pokušajte ponovo malo kasnije.",
      recordExists:
        "Adresa {{host}} već vodi negdje drugdje. Želite li je usmjeriti na ovaj tunel?",
      route:
        "Cloudflare nije napravio adresu. Provjerite je li domena na Cloudflare računu kojim ste se prijavili.",
      tailscaleMissing:
        "Tailscale nije instaliran na ovom računaru. Instalirajte ga sa tailscale.com i povežite pa pokušajte ponovo.",
      tailscaleStopped:
        "Tailscale je instaliran, ali nije povezan. Povežite ga pa pokušajte ponovo.",
      addressUsed: "Ovu adresu koristi drugi radni prostor. Odaberite drugačiju.",
      tailscaleServe:
        "Tailscale nije otvorio adresu. Možda za tailnet treba uključiti HTTPS u administratorskoj konzoli Tailscalea.",
      failed: "Daljinski pristup nije promijenjen. Pokušajte ponovo.",
    },
  },
  keepAwake: {
    title: "Sprečavanje stanja mirovanja",
    off: "Isključeno",
    offHint: "Računar prelazi u stanje mirovanja po svojim postavkama, čak i dok Botovi rade.",
    working: "Dok Botovi rade",
    workingHint: "Računar ne prelazi u stanje mirovanja dok na njemu radi bilo koji Bot.",
    always: "Uvijek",
    alwaysHint: "Računar ne prelazi u stanje mirovanja dok god Helpovi radi.",
    holding: "Računar sada ne prelazi u stanje mirovanja.",
    resting: "Računar sada može preći u stanje mirovanja.",
    lid: "Laptop i dalje prelazi u stanje mirovanja kad mu zatvorite poklopac.",
    notHere:
      "Helpovi ovdje radi u kontejneru, pa ne može spriječiti stanje mirovanja. To postavite na računaru na kojem radi kontejner.",
    failed: "Promjena nije sačuvana. Pokušajte ponovo.",
  },
  health: {
    title: "Stanje sistema",
    logs: "Zapisnici",
    logsLine: "Šta su Hermes i ovaj server bilježili tokom rada",
    hermesLogs: "Šta je Hermes zabilježio na ovom računaru",
    issues: "Problemi s postavkama",
    issuesNone: "Na ovom računaru Hermes ne nalazi probleme u postavkama nijednog Bota.",
    issuesCount_one: "{{count}} problem",
    issuesCount_few: "{{count}} problema",
    issuesCount_other: "{{count}} problema",
    issuesFailed: "Problemi s postavkama ne mogu se učitati.",
    codex:
      "Na OpenAI modelima za ovog Bota odgovara Codex umjesto Hermesa. Helpovi to ne podržava: Bot tamo ne može koristiti svoju memoriju ni alate Helpovija.",
    codexLeave: "Koristi Hermes",
    codexLeaveFor: "Koristi Hermes za Bota {{name}}",
    codexLeft: "Od sljedećeg odgovora {{name}} koristi Hermes",
    codexFailed: "Promjena nije sačuvana. Pokušajte ponovo.",
    error: "Greška",
    warning: "Upozorenje",
    audit: "Sigurnosna provjera",
    auditRun: "Provjeri sada",
    auditRunning: "Provjera paketa koje koristi Hermes…",
    auditNever: "Još nije provjereno",
    auditClean_one: "Nema poznatih ranjivosti u {{count}} paketu",
    auditClean_few: "Nema poznatih ranjivosti u {{count}} paketa",
    auditClean_other: "Nema poznatih ranjivosti u {{count}} paketa",
    auditFound_one: "{{count}} poznata ranjivost, provjereno paketa: {{components}}",
    auditFound_few: "{{count}} poznate ranjivosti, provjereno paketa: {{components}}",
    auditFound_other: "{{count}} poznatih ranjivosti, provjereno paketa: {{components}}",
    auditAt: "Provjereno: {{day}}, {{time}}",
    auditFailed: "Provjera nije završena. Hermes kaže:",
    auditStartFailed: "Provjera nije pokrenuta. Pokušajte ponovo.",
    auditPrivacy:
      "Hermes provjerava pakete koje na ovom računaru koriste on, njegovi dodaci i integracije zadanog Bota. Javnoj bazi ranjivosti OSV.dev šalje samo nazive i verzije paketa.",
    fixedIn: "Ispravljeno u verziji: {{versions}}",
    noFix: "Još nema ispravljene verzije",
    severity: {
      critical: "Kritična",
      high: "Visoka",
      moderate: "Umjerena",
      low: "Niska",
      unknown: "Bez ocjene",
    },
  },
  problems: {
    what: {
      value: "Postavka „{{setting}}” ima vrijednost koju Hermes ne može koristiti: {{now}}.",
      hidden: "Postavka „{{setting}}” ima vrijednost koju Hermes ne može koristiti.",
      timezone:
        "Vremenska zona ovog Bota, „{{now}}”, ne postoji, pa njegov sat i rutine koriste vrijeme servera.",
      list: "Postavka „{{setting}}” drži listu kao običan tekst, pa je Hermes zanemaruje: {{now}}",
      misplaced: "Postavka „{{setting}}” stoji tamo gdje je Hermes ne čita.",
      twice: "Postavka „{{setting}}” upisana je dvaput, a Hermes čita samo jednu.",
      differs:
        "Postavka „{{setting}}” ima dvije različite vrijednosti: {{next}}, koju koristi model ovog Bota, i {{now}}, koju Hermes ne čita.",
      servers: "Lista servera modela koje ovaj Bot može koristiti ima grešku.",
      backup:
        "Rezervni model ovog Bota nije dobro postavljen, pa možda neće uskočiti kad glavni model zakaže.",
      unreadable: "Postavke ovog Bota ne mogu se pročitati, pa možda neće odgovarati.",
      other: "Nešto u postavkama ovog Bota nije u redu.",
    },
    repair: {
      usual: "„Popravi” vraća Hermesovu vrijednost: {{next}}.",
      cleared: "„Popravi” uklanja ovu vrijednost i Hermes nastavlja bez nje.",
      timezone: "„Popravi” je uklanja i Bot zadržava vremensku zonu servera.",
      list: "„Popravi” pretvara tekst u listu koju sadrži i ona od tada važi: {{next}}",
      twice: "„Popravi” uklanja onu koju Hermes ne čita. Ništa drugo se ne mijenja.",
    },
    fix: "Popravi",
    fixFor: "Popravi ovu postavku Bota {{name}}",
    fixed: "Postavka Bota {{name}} je popravljena",
    stays: "Hermes i dalje nalazi ovaj problem u postavkama Bota {{name}}",
    fixFailed: "Popravak nije uspio. Pokušajte ponovo.",
    undoFailed: "Stara vrijednost nije vraćena. Pokušajte ponovo.",
    ask: "Neka Bot popravi",
    askFor: "Neka Bot popravi ovu postavku Bota {{name}}",
    mainOut:
      "Vaš glavni Bot {{bot}} trenutno se ne može pitati. Popravite vezu servera s Hermesom, pa pokušajte ponovo.",
    details: "Detalji",
    message:
      "Hermes nalazi problem u postavkama Bota {{name}}. Molim te, popravi ga: prvo pogledaj postavku, promijeni je radnjom za postavke da je mogu opozvati, pa provjeri da problema više nema. Ako je ne smiješ promijeniti ili se dvije vrijednosti razlikuju, a ne možeš utvrditi koja je ispravna, ne mijenjaj ništa i reci mi jednostavnim riječima šta da uradim. Ovo kaže Hermes:",
  },
  logs: {
    title: "Zapisnici",
    intro:
      "Posljednji redovi zapisnika, a najnoviji je na kraju. U njima može biti ono što je Bot čitao ili pisao, pa ih vidite samo vi.",
    source: "Zapisnik",
    bot: "Bot",
    level: "Nivo",
    search: "Pretraži",
    searchHint: "Prikazuje samo redove u kojima su ove riječi.",
    refresh: "Osvježi",
    sources: {
      errors: "Greške",
      agent: "Rad Botova",
      gateway: "Gateway",
      mcp: "Integracije",
      update: "Ažuriranja Hermesa",
      server: "Helpovi server",
    },
    levels: {
      all: "Sve",
      info: "Informacije",
      warning: "Upozorenja",
      error: "Greške",
    },
    lines: "Redovi zapisnika",
    empty: "Nema takvih redova.",
    noServerLog:
      "Ovaj server nije instaliran kao usluga, pa je njegov zapisnik tamo gdje je Helpovi pokrenut.",
    failed: "Zapisnik se ne može učitati.",
  },
  server: {
    title: "Server",
    intro: "Kako Hermes radi na ovom računaru.",
    status: "Stanje",
    healthy: "Radi ispravno",
    degraded: "Treba provjeriti",
    hermes: "Hermes",
    plugin: "Helpovi dodatak",
    pluginOff: "Nije uključen",
    pluginStopped:
      "Funkcije radnog prostora ostaju skrivene dok se dodatak ne uključi. U razgovoru zatražite od Bota {{name}} da uključi dodatak helpovi u Hermesu.",
    background: "Aplikacije za poruke i rutine",
    running: "Radi",
    stopped: "Zaustavljeno",
    backgroundStopped:
      "Rutine i aplikacije za poruke čekaju da ovo ponovo proradi. U razgovoru recite Botu {{name}} da ga pokrene.",
    storage: "Pohrana",
    storageOk: "Ispravna",
    storageDegraded: "Treba provjeriti",
    unknown: "Nepoznato",
    apps: "Aplikacije za poruke",
    appsCount: "Povezano: {{connected}} od {{configured}}",
    memory: "Radna memorija",
    disk: "Disk",
    free: "Slobodno: {{free}} od {{total}}",
    memoryElevated: "Ponestaje radne memorije. Botovi bi mogli raditi sporije.",
    memoryCritical: "Radna memorija je skoro puna. Hermes bi mogao stati dok se dio ne oslobodi.",
    diskElevated: "Ponestaje prostora na disku.",
    diskCritical: "Disk je skoro pun. Novi rad se možda neće sačuvati dok se ne oslobodi prostor.",
    data: "Gdje Hermes čuva podatke",
    dataLine: "Ovdje Hermes čuva razgovore, memoriju, rutine i ploču zadataka s ovog računara.",
    update: "Ažuriranja Hermesa",
    checking: "Provjera…",
    upToDate: "Ažurno",
    updateAvailable: "Dostupan je noviji Hermes",
    behind_one: "Kasni za {{count}} promjenu",
    behind_few: "Kasni za {{count}} promjene",
    behind_other: "Kasni za {{count}} promjena",
    updateUnknown: "Ažuriranja se trenutno ne mogu provjeriti.",
  },
  workspaces: {
    title: "Ostali radni prostori na ovom serveru",
    refresh: "Osvježi radne prostore",
    loadFailed: "Lista radnih prostora nije učitana. Pokušajte je osvježiti.",
    empty: "Ovo je jedini radni prostor na ovom serveru.",
    name: "Naziv novog radnog prostora",
    hint: "Svaki radni prostor ima svoje račune, Botove i fajlove.",
    invalid: "Upišite naziv od 1 do 80 znakova.",
    create: "Napravi radni prostor",
    making:
      "Ovo može potrajati oko minutu, a zatim se otvara sam. Ako napustiš ovu stranicu, priprema se nastavlja, a radni prostor možeš otvoriti iz Postavki.",
    steps: {
      hermes: "Vlastito mjesto u Hermesu",
      plugin: "Veza između Hermesa i Helpovija",
      start: "Baza podataka i prvo pokretanje",
    },
    createFailed:
      "Nije potvrđeno je li novi radni prostor napravljen. Provjerite listu prije nego što pokušate ponovo.",
    open: "Otvori",
    openNamed: "Otvori radni prostor {{name}}",
    openFailed: "Radni prostor se ne može otvoriti. Pokušajte ponovo.",
    unavailable: "Nije dostupan. Osvježite listu da provjerite ponovo.",
  },
  machines: {
    title: "Računari s Hermesom",
    primary: "Ovaj server",
    unnamed: "Računar {{id}}",
    add: "Upari drugi računar",
    empty: "Još nema uparenih računara.",
    refresh: "Osvježi računare",
    loadFailed: "Računari povezani s ovim radnim prostorom nisu učitani.",
    state: {
      online: "Na mreži",
      pending: "Čeka provjeru",
      offline: "Van mreže",
      paused: "Pauziran",
      unpaired: "Treba ga upariti",
    },
    pending:
      "Rad je na čekanju dok Helpovi ne provjeri pravila radnog prostora, budžete, dodatke i pristup fajlovima.",
    paused: "Ponovo povežite ovaj računar da opet ima pristup radnom prostoru.",
    unpaired: "Napravite novi kod za uparivanje da ponovo povežete ovaj računar.",
    address: "Adresa računara",
    version: "Verzija Hermesa",
    identity: "ID instalacije Hermesa",
    seen: "Posljednja veza",
    never: "Nikad",
    capabilities: "Prijavljene funkcije",
    pluginFailed: "Helpovi dodatak se ne može provjeriti.",
    noModules: "Nema modula",
    roster: "Lista Botova",
    busyInput: "Poruke dok Bot radi",
    none: "Nijedna nije prijavljena",
    name: "Naziv računara",
    invalid:
      "Upišite od 1 do 64 znaka. Dozvoljena su slova, brojevi, razmaci, tačke, donje crte, crtice i zagrade.",
    create: "Zatraži kod za uparivanje",
    pairHelp:
      "Na drugom računaru otvorite instalaciju prateće aplikacije. Upišite HTTPS adresu radnog prostora i ovaj jednokratni kod.",
    expires: "Kod vrijedi do {{time}} i nestaje kad zatvorite ovaj prozor.",
    expired: "Kod je istekao. Zatvorite ovaj prozor i zatražite novi.",
    pairFailed: "Kod nije stigao. Provjerite listu računara prije nego što pokušate ponovo.",
    rename: "Preimenuj",
    save: "Sačuvaj naziv",
    test: "Provjeri vezu",
    testing: "Provjera veze…",
    testOk: "Računar je odgovorio.",
    testFailed: "Nema odgovora. Provjerite radi li prateća aplikacija pa pokušajte ponovo.",
    disconnect: "Pauziraj vezu",
    reconnect: "Ponovo poveži",
    rotate: "Zamijeni ključ za uparivanje",
    recoveryId: "ID računara za oporavak iz sigurnosne kopije",
    rotateWarning:
      "Čim napravite kod, trenutni ključ prestaje važiti. Računar se mora ponovo upariti da bi se povezao.",
    revoke: "Ukini pristup",
    revokeWarning:
      "Računar trajno gubi pristup ovom radnom prostoru. To se ne može opozvati. Podaci na tom računaru ostaju na njemu.",
    saving: "Čuvanje promjena…",
    failed:
      "Nije potvrđeno je li promjena sačuvana. Osvježite listu računara prije nego što pokušate ponovo.",
  },
  maintenanceRisk:
    "Održavanje može prekinuti i rad na računarima: {{names}}. Ponovo povežite računare koji su van mreže i uskladite ažuriranje ili popravku na onima koji dijele Hermes.",
  unknownMachine: "nepoznat računar",
  updates: {
    title: "Ažuriranja Helpovija",
    notSetUp:
      "U ovoj verziji automatska ažuriranja nisu postavljena. Helpovi ne provjerava sam ima li novih verzija.",
    neverChecked: "Još nije provjereno",
    checked: "Ažurno. Posljednja provjera: {{time}}.",
    checkedWaiting: "Posljednja provjera: {{time}}",
    check: "Provjeri sada",
    checking: "Provjera…",
    checkFailed: "Provjera nije uspjela. Pokušajte ponovo.",
    loadFailed: "Ažuriranja Helpovija nisu učitana.",
    problem: {
      unreachable:
        "Pri posljednjoj provjeri nije bilo odgovora. Helpovi će pokušati ponovo u narednih sat vremena.",
      refused:
        "Pri posljednjoj provjeri pronađeno je nešto što autori Helpovija nisu potpisali. To nije iskorišteno i ova verzija radi dalje.",
      tooNew:
        "Postoji nova verzija koju ova ne može pročitati. Na serveru izvršite komandu helpovi update ili instalirajte najnoviju aplikaciju za računar.",
      older:
        "Pri posljednjoj provjeri pronađena je verzija starija od one koja je već viđena. Nije iskorištena.",
    },
    quiet: {
      unreached:
        "Helpovi već dvije sedmice ne može doći do adrese za ažuriranja, pa mu možda nedostaju sigurnosna ažuriranja. Provjerite internetsku vezu servera.",
      old: "Helpovi mjesecima nije pronašao ništa novo. Ako znate da postoji novija verzija, ovaj server možda ne može doći do nje.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Hitno sigurnosno ažuriranje",
      security: "Sigurnosno ažuriranje",
      ordinary: "Nova verzija",
    },
    when: "Instalira se automatski kad Botovi završe ono što rade. Najranije: {{from}}. Najkasnije: {{latest}}.",
    whenQuiet:
      "Instalira se automatski kad niko ne koristi Helpovi i kad Botovi završe ono što rade. Najranije: {{from}}. Najkasnije: {{latest}}.",
    postponed: "Odgođeno do: {{from}}. Nakon toga se instalira automatski. Najkasnije: {{latest}}.",
    hold: {
      hermes:
        "Potreban je Hermes {{hermes}} ili noviji. Prvo ažurirajte Hermes ispod. Ažuriranje Hermesa se ne može opozvati, pa ga Helpovi ne pokreće sam.",
      shared:
        "Isti Hermes koristi još jedan Helpovi na ovom računaru, pa se ova verzija ne instalira automatski. Instalirajte je ovdje kad vam odgovara.",
      off: "Automatsko instaliranje je isključeno, pa ova verzija čeka vas.",
      takenBack: "Neko je vratio prethodnu verziju, pa se ova ne instalira automatski.",
      failed: "Instaliranje nije uspjelo nekoliko puta, pa Helpovi više ne pokušava sam.",
    },
    way: {
      container:
        "Ovaj Helpovi radi iz Docker slike. Prije ažuriranja napravite sigurnosnu kopiju i preuzmite je ili kopirajte u S3 pohranu. Zatim ažurirajte sliku tamo gdje je hostate.",
      noService:
        "Ovaj server nema pozadinsku uslugu, pa se ne može sam ponovo pokrenuti. Za nove verzije izvršite na serveru komandu helpovi update.",
      development: "Ovo je razvojna kopija. Nove verzije stižu zajedno s kodom.",
      workspace:
        "Prvi radni prostor na ovom serveru brine se o ažuriranjima za sve ostale. Otvorite njegove postavke da ih vidite.",
    },
    backUpFirst: "Idi na sigurnosne kopije",
    notes: "Šta se mijenja",
    install: "Instaliraj sada",
    postpone: "Odgodi za jedan dan",
    installHint:
      "Helpovi nije dostupan minutu ili dvije dok se instalira. Botovi nastavljaju raditi.",
    failedAction: "To nije uspjelo. Stranica sada prikazuje trenutno stanje.",
    running: {
      starting: "Helpovi {{version}} se instalira. Priprema…",
      downloading: "Helpovi {{version}} se instalira. Preuzimanje…",
      checking: "Helpovi {{version}} se instalira. Provjera preuzetog fajla…",
      installing: "Helpovi {{version}} se instalira. Neće biti dostupan minutu ili dvije…",
    },
    lastDone: "Helpovi {{version}} je instaliran: {{time}}.",
    lastFailed: "Helpovi {{version}} nije instaliran ({{time}}). {{why}}",
    why: {
      busy: "Upravo se pravila sigurnosna kopija ili je u toku bila neka druga promjena. Helpovi će pokušati ponovo.",
      download: "Preuzimanje nije završeno.",
      refused: "Preuzeti fajl nije bio potpisana verzija, pa nije iskorišten.",
      hermes: "Hermes je stariji nego što je potrebno.",
      update: "Prethodna verzija i dalje radi.",
      interrupted: "Instaliranje je prekinuto, a prethodna verzija i dalje radi.",
    },
    automatic: "Automatski instaliraj ažuriranja",
    automaticHint:
      "Helpovi priprema nove verzije u pozadini i prelazi na njih kad ga niko ne koristi. Prije i poslije sigurnosnog ažuriranja dobijate poruku.",
    automaticFailed: "Promjena nije sačuvana. Pokušajte ponovo.",
    tell: {
      willTitle: "Helpovi {{version}} otklanja sigurnosni propust",
      willBody:
        "Instalira se automatski kad Botovi završe ono što rade. Najranije: {{from}}. Najkasnije: {{latest}}. Možete ga odgoditi na stranici Postavke > Server.\n\n{{notes}}",
      newTitle: "Dostupan je Helpovi {{version}}",
      newBody: "Instalirajte ga kad vam odgovara, na stranici Postavke > Server.\n\n{{notes}}",
      needsTitle: "Helpovi {{version}} otklanja sigurnosni propust i čeka vas",
      needs: {
        hermes:
          "Potreban je Hermes {{hermes}} ili noviji. Ažuriranje Hermesa se ne može opozvati, pa na stranici Postavke > Server prvo ažurirajte Hermes, a zatim tamo instalirajte Helpovi.",
        shared:
          "Isti Hermes koristi još jedan Helpovi na ovom računaru, pa se ova verzija ne instalira automatski. Instalirajte je kad vam odgovara, na stranici Postavke > Server.",
        off: "Automatsko instaliranje je isključeno. Instalirajte ga na stranici Postavke > Server.",
        container:
          "Ovaj Helpovi radi iz Docker slike. Prvo u „Postavke”, „Sigurnosne kopije” napravite kopiju i preuzmite je. Zatim ažurirajte sliku tamo gdje je hostate.",
        noService: "Da ga instalirate, izvršite na serveru komandu helpovi update.",
      },
      doneTitle: "Helpovi {{version}} je instaliran",
      doneBody: "Zamijenio je verziju {{from}}. Sve opet radi.",
      failedTitle: "Helpovi {{version}} nije instaliran",
      failedBody:
        "I dalje radi verzija {{from}}, a Helpovi neće sam pokušati ponovo. Na stranici Postavke > Server piše šta se dogodilo.",
      failedAgain:
        "I dalje radi verzija {{from}}. Helpovi će sam pokušati ponovo. Na stranici Postavke > Server piše šta se dogodilo.",
      quietTitle: "Helpovi možda propušta ažuriranja",
      quietBody:
        "Ovaj server već dugo nije primio novo obavještenje o ažuriranjima. Razlog piše na stranici Postavke > Server.",
    },
  },
  hermesCheck: {
    works: "Provjereno: poruka i rutina rade",
    chats: "Provjereno: rutina radi, poruka ne",
    routines: "Provjereno: poruka radi, rutina ne",
    chatsAndRoutines: "Provjereno: ni poruka ni rutina ne rade",
    waiting: "Uskoro će se isprobati poruka i rutina",
    running: "Isprobavaju se poruka i rutina…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}, provjereno: {{when}}",
    messageSaid: "Šta Hermes kaže za poruku: {{reason}}",
    routineSaid: "Šta Hermes kaže za rutinu: {{reason}}",
    next: "Posao koji ovo zaustavlja čeka. Na stranici „Za vas” možete ponovo provjeriti.",
    cost: "Nakon svakog ažuriranja Hermesa vaš glavni Bot dobije jednu kratku poruku i pokrene jednu rutinu koja ništa ne šalje. Svako od toga košta jedan mali krug rada.",
  },
  hermesUpdate: {
    start: "Ažuriraj",
    startUntested: "Ipak ažuriraj",
    untested: "Izašao je Hermes {{version}}, ali još nije isproban s ovim Helpovijem",
    untestedAny: "Izašao je noviji Hermes, ali još nije isproban s ovim Helpovijem",
    untestedHint:
      "Isprobana verzija stiže s ažuriranjem Helpovija. Ako Hermes ažurirate sada, dijelovi Helpovija mogu prestati raditi, a Helpovi ne može vratiti stari Hermes.",
    ahead: "Hermes {{version}} je noviji od onih s kojima je ovaj Helpovi isproban",
    aheadFine:
      "Sve što Helpovi poziva i dalje je tu. Promjena u ponašanju Hermesa ovdje se ne bi vidjela.",
    aheadUnknown: "Helpovi nije mogao provjeriti je li sve što poziva i dalje tu.",
    aheadAffected:
      "Ovi dijelovi možda neće raditi dok se Helpovi ne ažurira: {{parts}}. Hermes više ne nudi nešto što oni koriste.",
    part: {
      connection: "veza s Hermesom",
      plugin: "Helpovi dodatak u Hermesu",
      chat: "razgovor",
      bots: "Botovi",
      groups: "grupe",
      models: "modeli i računi",
      connections: "integracije",
      passwords: "lozinke i ključevi",
      abilities: "mogućnosti",
      tasks: "zadaci",
      routines: "rutine",
      memory: "memorija",
      files: "fajlovi",
      messaging: "aplikacije za poruke",
      computer: "računar Botova",
      voice: "glas",
      apps: "aplikacije",
      settings: "postavke servera",
    },
    starting: "Pokretanje ažuriranja…",
    waiting: "Još rade: {{names}}. Dok ne završe, Hermes ništa ne mijenja.",
    waitingAnyone: "Čeka se da se završi posao koji je u toku. Do tada Hermes ništa ne mijenja.",
    waitLeft_one:
      "Ako posao potraje duže od {{count}} minute, ažuriranje će stati i ništa neće promijeniti.",
    waitLeft_few:
      "Ako posao potraje duže od {{count}} minute, ažuriranje će stati i ništa neće promijeniti.",
    waitLeft_other:
      "Ako posao potraje duže od {{count}} minuta, ažuriranje će stati i ništa neće promijeniti.",
    stopWork: "Prekini posao i ažuriraj sada",
    cancel: "Otkaži ažuriranje",
    cancelling: "Otkazivanje ažuriranja…",
    updating: "Ažuriranje Hermesa…",
    fitting: "Hermes je ažuriran. Helpovi se priprema za novu verziju…",
    steps: "Koraci Hermesa",
    passed: "Taj izbor više nije dostupan.",
    restarting: "Novi Hermes je instaliran. Helpovi se ponovo pokreće da ga počne koristiti…",
    restartingVersion:
      "Hermes {{version}} je instaliran. Helpovi se ponovo pokreće da ga počne koristiti…",
    done: "Novi Hermes je spreman i Botovi su ponovo dostupni.",
    doneVersion: "Hermes {{version}} je spreman i Botovi su ponovo dostupni.",
    note: "Hermes traži da uradite još jednu stvar:",
    notReached:
      "Hermes je ažuriran, ali Helpovi još ne može doći do njega. Popravite vezu da ponovo bude dostupan.",
    failed: "Ažuriranje nije završeno. Ako neki Bot ne odgovara, popravite vezu.",
    refused: "Hermes nije pokrenuo ažuriranje.",
    lost: "Helpovi više ne može pratiti ažuriranje. Provjerite ponovo za koji trenutak, a ako neki Bot ne odgovara, popravite vezu.",
    cancelled: "Ažuriranje je otkazano. Ništa nije promijenjeno.",
    notInstalled:
      "Ovaj server ne radi iz instalacije koju Helpovi može ažurirati, pa se Hermes ažurira tamo gdje je instaliran.",
    elsewhere:
      "Ovaj Hermes se ne ažurira odavde, nego zajedno s onim u čemu radi, npr. sa slikom kontejnera.",
    hermesSays: "Šta kaže Hermes",
  },
  whatsNew: {
    title: "Šta je novo",
    heading: "Novo u Helpoviju {{version}}",
    intro: "Helpovi je ažuriran. Evo šta je novo.",
    row: "Šta je novo",
    rowHint: "Šta donosi ova verzija Helpovija",
    done: "Razumijem",
    open: "Otvori",
    notes: {
      restingFaces: {
        title: "Manje posla za vaš telefon",
        body: "Lice Bota sada miruje kada se ništa ne događa, pa aplikacija na telefonu manje radi dok je razgovor otvoren.",
      },
      appLockTime: {
        title: "Odaberite kada se aplikacija na telefonu zaključava",
        body: "Kada je zaključavanje aplikacije uključeno, kratak pogled na drugu aplikaciju više ne traži potvrdu ko ste. Vi birate koliko dugo možete biti odsutni.",
      },
      accessAtHome: {
        title: "Daljinski pristup je sigurnije mijenjati",
        body: "Sada se mijenja samo na računaru na kojem radi Helpovi, pa niko greškom ne prekida vezu vlastitog telefona.",
      },
      quietUpdates: {
        title: "Ažuriranja se instaliraju sama",
        body: "Nove verzije se sada instaliraju kad niko ne koristi Helpovi i nijedan Bot ne radi. Ne morate ništa uraditi. Vlasnik to može isključiti.",
      },
      worksLocally: {
        title: "Bez prekida na računaru na kojem radi Helpovi",
        body: "Aplikaciji na tom računaru više ne treba vanjska veza. U pregledniku tamo istu stranicu otvarate bez nje, jednim klikom.",
      },
      everyDevice: {
        title: "Obavještenja stižu na sve vaše uređaje",
        body: "Telefon, preglednici i aplikacija za računar sada istovremeno dobijaju iste vijesti. Ako obavještenje ne stigne, Helpovi ga šalje ponovo.",
      },
      findSettings: {
        title: "Pronađite svaku postavku",
        body: "Postavke su u tri grupe, a pretraživanje iznad njih otvara baš onu koju tražite, tačno na njenom mjestu.",
      },
      keptForms: {
        title: "Započeti tekst ostaje",
        body: "Zatvorite novi zadatak, rutinu ili komentar na pola i dočekat će vas kad se vratite, sve dok je aplikacija otvorena.",
      },
      openSource: {
        title: "Helpovi je otvorenog koda",
        body: "Helpovi sada ima licencu Apache 2.0, pa ga možete koristiti, mijenjati i dijeliti, i u svojoj firmi.",
      },
      remoteBack: {
        title: "Daljinski pristup se sam vraća",
        body: "Ako veza preko koje se Helpovi otvara s drugih mjesta stane, sama se ponovo pokreće. Vraća je i popravka.",
      },
      assistantsDoAll: {
        title: "Vaš AI asistent može sve što i vi",
        body: "ChatGPT, Claude i drugi asistenti koje povežete sada znaju kako se ovdje radi i mogu sve što i vi, uključujući fajlove i postavke.",
      },
      loginsFile: {
        title: "Dodajte više prijava odjednom",
        body: "Izvezite lozinke iz preglednika i odaberite fajl na Botovoj stranici „Lozinke”. Vi birate koje će podatke za prijavu Bot dobiti.",
      },
      fasterChat: {
        title: "Brže u razgovoru",
        body: "Odgovorite na Botovo pitanje brojem odabranog odgovora, vratite ranije poruke strelicom gore i napišite „stani” da prekinete odgovor.",
      },
      lastDay: {
        title: "Rutine mogu same završiti",
        body: "Zadajte rutini posljednji dan i poslije njega se više neće pokretati.",
      },
      safeReturn: {
        title: "Starije kopije rade, a povratak je sigurniji",
        body: "Helpovi sada vraća i sigurnosne kopije iz ranijih verzija, a povratak na prethodnu verziju može vratiti i vaše sačuvane podatke.",
      },
      updateReady: {
        title: "Ažuriranja se pripremaju u pozadini",
        body: "Od sljedećeg ažuriranja Helpovi preuzima i provjerava novu verziju prije nego što je instalirate, pa ćete kraće čekati.",
      },
      ownModel: {
        title: "Glavni Bot zadržava svoj model",
        body: "Kad glavnom Botu odaberete model, ostaje na njemu čak i ako promijenite zadani model ostalih Botova.",
      },
      saferConnections: {
        title: "Sigurnosni propust je uklonjen",
        body: "Zbog tog propusta bi neko s interneta mogao zaustaviti Helpovi. Ova verzija ga uklanja, a vi ne morate ništa uraditi.",
      },
      oneYes: {
        title: "Jedno odobrenje za sav posao",
        body: "Uz puni pristup za radni prostor Botovi šalju poruke, mijenjaju zapise i kupuju unutar vašeg limita bez ponovnog pitanja. Dajete ga jednom na stranici Ovlaštenja Botova.",
      },
      findsAndSettles: {
        title: "Glavni Bot pobrine se za ono što nađe",
        body: "Uz puni pristup tri puta dnevno pregleda vaše povezane račune, riješi šta treba i javi vam u razgovoru.",
      },
      untilDone: {
        title: "Botovi rade dok posao nije gotov",
        body: "U poslu s više koraka Bot sam nastavlja dok sve nije gotovo. Više ne morate pisati „nastavi”.",
      },
      wholeLists: {
        title: "Duge liste odjednom",
        body: "Bot može za svaki red duge liste odgovoriti, nešto promijeniti ili napisati, i nijedan red ne radi dvaput.",
      },
      outsideAssistants: {
        title: "Helpovi iz ChatGPT-ja ili Claudea",
        body: "Povežite AI asistenta kojeg već koristite. Ovdje radi s vašim pravima, a vezu možete prekinuti kad god želite.",
      },
      freshChat: {
        title: "Razgovor ispočetka",
        body: "Napišite /new i ostavite ranije poruke iza sebe. I dalje ih možete čitati, a Bot zadržava memoriju, pravila i vještine.",
      },
      workspaceComputers: {
        title: "Botovi rade samo na računarima radnog prostora",
        body: "Računare na kojima radi Helpovi koriste u potpunosti, a na vašem telefonu ili računaru nikad ne rade. S njih pišete i gledate rezultate.",
      },
      mainBotEquips: {
        title: "Glavni Bot oprema ostale Botove",
        body: "Alate i prava koja im trebaju za rad daje bez pitanja, a zatim vas obavijesti. Ako želite sami odlučivati, na stranici glavnog Bota smanjite koliko odlučuje sam.",
      },
      botPlugins: {
        title: "Pronađite dodatke za Botove",
        body: "Pregledajte nove alate na jednoj stranici i dajte ih svim Botovima ili samo odabranim.",
      },
      routineSkill: {
        title: "Rutine slijede zapisane korake",
        body: "Bot može zapisati kako se ponavljajući posao radi i provjerava. Svako pokretanje to slijedi, a rezultat se prema tome provjerava.",
      },
      workAsApp: {
        title: "Aplikacija za posao koji traje",
        body: "Za narudžbe, proizvode ili kupce koje prati sedmicama, Bot može napraviti aplikaciju s historijom. U početku je vidite samo vi.",
      },
      betterWay: {
        title: "Botovi primjećuju kad se vrte u krug",
        body: "U dugom poslu Bot zastane i upita se postoji li bolji način.",
      },
      shorterRules: {
        title: "Pravila ostaju kratka",
        body: "Kad je memorija uključena, Bot za memoriju noću skraćuje zajednička pravila. Historija promjena čuva svaki raniji tekst.",
      },
      newName: {
        title: "Novogent se sada zove Helpovi",
        body: "Promijenio se samo naziv. Vaši Botovi, razgovori, fajlovi i postavke isti su. Na telefon instalirajte aplikaciju Helpovi i prijavite se ponovo.",
      },
      botsAfterRestart: {
        title: "Botovi se vraćaju nakon ponovnog pokretanja",
        body: "Ponovno pokretanje ili ažuriranje sistema na računaru moglo je ostaviti sve Botove nedostupnim. Sada vaši Botovi ostaju povezani.",
      },
      nextStep: {
        title: "Cilj koji zaostaje dobija sljedeći korak",
        body: "Bot odgovoran za cilj traži posao koji ga pomjera naprijed ili pita vas. Cilj možete preuzeti u bilo kojem trenutku.",
      },
      secondLook: {
        title: "Važan posao gleda se dvaput",
        body: "Drugi Bot provjerava brojke po kojima ljudi odlučuju i e-mailove koji izlaze iz firme prije nego što zadatak bude završen. Provjeru možete ukloniti sa zadatka.",
      },
      leftToBot: {
        title: "Prestanite odgovarati na isto pitanje",
        body: "Nakon pet jednostavnih „da” na istu vrstu pitanja, stranica „Za vas” nudi da to 90 dana prepustite Botu.",
      },
      undoInChat: {
        title: "Opozovite promjenu fajla u razgovoru",
        body: "Dugme „Opozovi” sada je uz odgovor koji je promijenio fajl ili stranicu.",
      },
      asksLess: {
        title: "Pogledajte pitaju li vas Botovi manje",
        body: "Iz sedmice u sedmicu pratite koliko je pitanja Bot postavio i koliko mu je posla vraćeno.",
      },
      phoneCatchesUp: {
        title: "Aplikacija na telefonu može više",
        body: "S telefona planirajte kartice, pokrećite rutine na događaje, upravljajte ljudima, e-mailom i memorijom te komentirajte fajlove.",
      },
      ownersRead: {
        title: "Vlasnici mogu čitati svaki razgovor",
        body: "Vlasnik može otvoriti ono što ljudi pišu Botovima i u grupama, ali samo čitati. Članovi i dalje vide samo svoje razgovore i one podijeljene s njima.",
      },
      quietTopics: {
        title: "Tihe teme same se sklanjaju",
        body: "Tema u kojoj niko nije pisao 30 dana prelazi u arhivu. Zakačene i one s otvorenim poslom ostaju. Pišite u arhiviranoj i vraća se.",
      },
      botMail: {
        title: "Proslijedite e-mail Botu",
        body: "Vlasnik povezuje poštansko sanduče s Botom na njegovoj stranici. Zatim mu proslijedite ono na čemu treba raditi. Adrese s kojih pišete potvrdite jednom.",
      },
      meetingNotes: {
        title: "Neka Bot vodi bilješke u pozivu",
        body: "Pošaljite Bota u Google Meet poziv s njegove stranice. Poslije čitate sažetak i odluke i stavljate zadatke na ploču.",
      },
      fileVersions: {
        title: "Vratite se na raniji fajl",
        body: "Kad Bot ponovo preda fajl, ranije verzije ostaju. Otvorite fajl da ih uporedite ili vratite neku.",
      },
      mailStyle: {
        title: "Botovi mogu pisati e-mailove kao vi",
        body: "Odaberite e-mailove koje ste poslali i vaši Botovi uče kako pozdravljate, odgovarate i završavate. Vi odlučujete šta od toga zadržavaju.",
      },
      nameThings: {
        title: "Pokažite na temu, zadatak ili fajl s @",
        body: "Upišite @ u razgovoru s Botom i odaberite na šta mislite. Bot tada čita baš to.",
      },
      decideAlone: {
        title: "Odaberite koliko Botovi odlučuju sami",
        body: "Postavite „Uz savjetovanje”, „Standardno” ili „Samostalno” za cijelu firmu, tim ili jednog Bota. Poruke Bota uz savjetovanje ljudima izvan radnog prostora čekaju vas kao nacrti.",
      },
      sendsOutside: {
        title: "Botovi sada šalju ljudima izvana",
        body: "Kad iza posla stoji neko iz firme, poruka Bota se šalje i bilježi na stranici „Odluke”. Posao koji je pokrenula poruka izvana i dalje čeka kao nacrt. Vlasnik može sve poruke zadržati u ovlaštenjima Botova.",
      },
      peopleRights: {
        title: "Dajte ljudima tačno ono što im treba",
        body: "Vlasnici dolaze do svakog Bota. Članu se može posebno dozvoliti da pravi Botove, koristi radni folder, određuje budžete ili poziva ljude.",
      },
      freshData: {
        title: "Zastarjeli podaci više ne prolaze neprimijećeno",
        body: "Navedite podatke na koje se vaša firma oslanja, Bota koji ih vodi i koliko smiju zastarjeti. Kad previše zastare, taj Bot dobija zadatak da ih osvježi.",
      },
      routineChecked: {
        title: "Bot može provjeravati rezultate rutine",
        body: "Odaberite Bota koji čita svaki rezultat rutine i traži ispravke. Poslije dvije ispravke odlučuje čovjek. Rutina koja ne uspije daje se Botu iznad.",
      },
      signInCode: {
        title: "Kod poslije lozinke",
        body: "Dodajte aplikaciju za autentifikaciju u „Prijava i sigurnost”. Prijava lozinkom tada traži i njen kod.",
      },
      ownLayout: {
        title: "Uredite razgovor po svom",
        body: "Sakrijte obje bočne trake, zakačite razgovore na vrh liste i odaberite koliko su široke poruke. Vaši drugi uređaji to prate.",
      },
      menuBarPanel: {
        title: "Vaši Botovi u traci menija na Macu",
        body: "Ikona desktop aplikacije u traci menija otvara panel s vašim radnim prostorima, njihovim Botovima i brzim razgovorom.",
      },
      makingBot: {
        title: "Pratite kako se priprema novi Bot",
        body: "Dok Hermes postavlja novog Bota, na njegovoj stranici vidite svaki korak čim se završi. Možete je i zatvoriti, a Bot će svejedno biti napravljen.",
      },
      languageLook: {
        title: "Vaš jezik i izgled od samog početka",
        body: "Nova osoba prvo bira jezik i izgled na svom uređaju. Na početku je odabran jezik uređaja, a ako njega nema, engleski.",
      },
      securityUpdates: {
        title: "Sigurnosna ažuriranja se instaliraju sama",
        body: "Helpovi sada sam instalira svoja sigurnosna ažuriranja i to javlja vlasniku. Gdje to ne može, npr. u Dockeru, vlasnik dobija obavještenje o tome šta treba uraditi. Vlasnik ovo može isključiti na stranici Postavke > Server.",
      },
      botsCall: {
        title: "Botovi vas mogu zvati",
        body: "Bot vas može nazvati u Helpoviju kad to zatražite ili kad je nešto važno. Vi birate koji Botovi mogu zvati i kada.",
      },
      setupInChat: {
        title: "Postavljanje kroz razgovor s Botom",
        body: "Glavni Bot u razgovoru vodi vlasnika kroz postavljanje i, kad dobije pristanak, većinu posla obavi sam.",
      },
      designedCards: {
        title: "Ljepše kartice vaših Botova",
        body: "Ono što Bot nacrta u odgovoru sada stoji na kartici s praznim prostorom uz rubove, s vlastitim fontovima i ikonama. Botovi polaze od petnaest gotovih dizajna i saznaju kad je tekst bio teško čitljiv ili je izašao van kartice.",
      },
      cardsEverywhere: {
        title: "Nacrtane kartice ne zavise od drugih stranica",
        body: "Kartica koju Bot nacrta više ne čeka fontove ni stilove s drugih stranica. Vidi se i kad Helpovi otvorite na adresi bez https.",
      },
      repliesStay: {
        title: "Odgovori ostaju na mjestu",
        body: "Odgovor ili stranica koju ste iz njega otvorili preko cijelog ekrana više se ne zatvara i ne nestaje na trenutak kad odmah zatim počne sljedeći odgovor Bota.",
      },
      onAMac: {
        title: "Isprobano na Macu",
        body: "Helpovi je sada isproban na Macu s Apple čipom: aplikacija za računar, server u pozadini, njegova ažuriranja i Cloudflare Tunnel.",
      },
      pullToRefresh: {
        title: "Povucite za osvježavanje na telefonu",
        body: "U aplikaciji dodanoj na početni ekran telefona povucite stranicu odozgo prema dolje da se ponovo učita u najnovijoj verziji.",
      },
      pagesAfterUpdate: {
        title: "Stranice se otvaraju i nakon ažuriranja",
        body: "Stranica koja je ostala otvorena od prije ažuriranja sama učitava novu verziju umjesto da prikaže grešku.",
      },
      memoryCap: {
        title: "Memorija radi s više modela",
        body: "Memorija sada od svakog modela traži odgovor onako kako taj model očekuje, pa i modeli poput DeepSeeka mogu izdvojiti ono što se iz razgovora može naučiti.",
      },
      notePlaces: {
        title: "Obavještenja otvaraju pravo mjesto",
        body: "Obavještenje o odgovoru Bota otvara razgovor baš na tom odgovoru, i u aplikaciji dodanoj na početni ekran telefona. Zahtjev da preuzmete upravljanje računarom otvara taj zahtjev.",
      },
      memoryFormat: {
        title: "Memorija uči s više modela",
        body: "Model za memoriju koji odbija traženi oblik odgovora sada odgovara bez njega, pa memorija čuva ono što nauči iz razgovora.",
      },
      liveChat: {
        title: "Odgovori koje možete pratiti",
        body: "Odgovor vidite dok ga Bot piše, i na telefonu. Uređena poruka se prikazuje odmah, a tekst iz koraka Bota može se kopirati.",
      },
      pauseAll: {
        title: "Pauziraj sve",
        body: "Jedan prekidač zaustavlja sve Botove: rutine i novi poslovi čekaju dok neko ne nastavi rad, a ono što je već u toku se završava.",
      },
      forYou: {
        title: "„Za vas” kao lista",
        body: "Sve što vas čeka je na jednoj listi, najnovije na vrhu. Svaka stavka otvara se pored liste, tu na nju odgovarate, a odgovor možete i opozvati.",
      },
      views: {
        title: "Prikazi za podatke Bota",
        body: "Botovi u odgovorima mogu ponovo koristiti sačuvani prikaz za svoje rezultate. Prikaze u radnom prostoru možete pregledati i ukloniti na stranici „Prikazi”.",
      },
      calls: {
        title: "Pozivi koji vas slušaju uživo",
        body: "Bot u pozivu sluša dok govorite, odgovara na vašem jeziku i počinje govoriti dok se zvuk još priprema.",
      },
      planBudget: {
        title: "Koliko je ostalo od pretplate",
        body: "Za Bota koji radi na pretplati, na stranici „Budžet” vidi se koliko je od nje ostalo.",
      },
      restoreBackup: {
        title: "Vratite sigurnosnu kopiju iz aplikacije",
        body: "Vi ili Bot možete vratiti radni prostor iz kopije na stranici „Sigurnosne kopije”.",
      },
      usageHistory: {
        title: "Historija korištenja",
        body: "Koliko su Botovi koštali i koliko su tokena potrošili, po usluzi, modelu i Botu, za 7, 30 ili 90 dana.",
      },
      pageLinks: {
        title: "Linkovi na pravu stranicu",
        body: "Kad vas Bot uputi na neku postavku, link otvara tu stranicu u aplikaciji. Kad stoji sam, prikazuje se kao kartica.",
      },
      reviews: {
        title: "Ocijenite prijedloge Bota jedan po jedan",
        body: "Svaku opciju koju vam Bot da na ocjenu odobrite, izmijenite uz napomenu ili preskočite pa sve pošaljite zajedno.",
      },
      tasksLine: {
        title: "Otvoreni zadaci Bota iznad razgovora",
        body: "Red iznad polja za poruku pokazuje šta Bot još treba uraditi, a svaki zadatak možete otvoriti odatle.",
      },
      learning: {
        title: "Odaberite kako Bot uči",
        body: "Na stranici memorije Bota uključite ili isključite samostalno učenje, ili tražite da vas Bot pita prije nego što nešto zapamti.",
      },
      filePanel: {
        title: "Fajlovi se otvaraju pored razgovora",
        body: "Fajl koji vam Bot preda otvara se na bočnom panelu, pa ga čitate bez izlaska iz razgovora.",
      },
    },
  },
  about: {
    title: "O aplikaciji",
    versionRow: "Verzija",
    hermes: "Hermes",
    connection: "Veza",
    connected: "Povezano",
    notConnected: "Nije povezano",
    chats: "Gdje se čuvaju razgovori",
    chatsLine: "U Hermesu na ovom serveru.",
    license: "Licenca",
    licenseLine: "Apache License 2.0. Helpovi je besplatan i otvorenog koda, i za firme.",
    diagnostics: "Preuzmi dijagnostički fajl",
    diagnosticsPreparing: "Priprema…",
    diagnosticsFooter:
      "Verzije i postavke za podršku. Za ključeve piše samo jesu li postavljeni. Poruka, memorije i fajlova u njemu nema. Ništa se nikome ne šalje.",
    diagnosticsFailed: "Dijagnostički fajl nije pripremljen. Pokušajte ponovo.",
  },
};
