import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "Podešavanja",
  loadError: "Server trenutno nije dostupan. Proverite da li radi i pokušajte ponovo.",
  hermesOffline: "Hermes trenutno nije dostupan. Proverite da li radi i pokušajte ponovo.",
  repair: {
    intro:
      "Popravka ponovo pronalazi Hermes, ažurira njegov gateway i proverava vezu. Podaci radnog prostora ostaju kakvi jesu.",
    start: "Popravi vezu",
    running: "Popravlja se…",
    reason: "Šta kaže Hermes",
    done: "Popravljeno. Hermes je ponovo dostupan.",
    restarting: "Popravljeno. Helpovi se restartuje da bi promena počela da važi…",
    notDone: "Hermes i dalje nije dostupan. Razlog piše u poslednjim koracima iznad.",
    failed: "Popravka je stala pre kraja. Pokušajte ponovo.",
    notInstalled: "Ovaj server ne radi iz instalacije koju Helpovi može da popravi.",
  },
  readOnly: "Ovo može da promeni samo vlasnik.",
  mainBot: {
    fallback: "Vaš glavni Bot",
  },
  sections: {
    label: "Odeljci podešavanja",
    setup: "Podešavanje",
    account: "Nalog",
    company: "Radni prostor",
    models: "Modeli",
    notifications: "Obaveštenja",
    security: "Bezbednost",
    assistants: "AI asistenti",
    remoteAccess: "Daljinski pristup",
    backups: "Rezervne kopije",
    memory: "Memorija",
    server: "Server",
    changes: "Istorija promena",
    deleted: "Izbrisano",
    about: "O aplikaciji",
  },
  groups: {
    you: "Vi",
    workspace: "Radni prostor i Botovi",
    server: "Server i pristup",
  },
  search: {
    label: "Pretraži podešavanja",
    results: "Pronađena podešavanja",
    found_one: "Pronađeno je {{count}} podešavanje",
    found_few: "Pronađena su {{count}} podešavanja",
    found_other: "Pronađeno je {{count}} podešavanja",
    none: "Nijedno podešavanje ne odgovara. Pokušajte sa drugom rečju.",
    everywhere: "Pretraži ceo Helpovi",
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
    quiet: "Tiho {{start}}–{{end}}",
    devices_one: "{{count}} uređaj",
    devices_few: "{{count}} uređaja",
    devices_other: "{{count}} uređaja",
    version: "Verzija {{version}}",
    serverHealthy: "Radi kako treba",
    serverDegraded: "Treba proveriti",
    serverUnreachable: "Hermes nije dostupan",
  },
  account: {
    title: "Nalog",
    intro: "Vaše ime i sliku vide ljudi u ovom radnom prostoru.",
  },
  company: {
    title: "Radni prostor",
    intro: "Svi u ovom radnom prostoru vide isti naziv, boju i logotip.",
    name: "Naziv",
    nameHint: "Vidi se pored ikone radnog prostora, u menijima i na stranici „Radni prostor“.",
    nameFailed: "Naziv nije sačuvan. Pokušajte ponovo.",
    saveName: "Sačuvaj naziv",
    timeZone: "Vremenska zona",
    timeZoneNote:
      "Nove rutine i nedeljni izveštaji prate ovo vreme. Postojeće rutine zadržavaju svoje.",
    timeZoneFailed: "Vremenska zona nije sačuvana. Pokušajte ponovo.",
    contents: "U ovom radnom prostoru",
    teams: "Timovi",
    budget: "Budžet",
    monthlyLimit: "Mesečni limit",
    noLimit: "Nema",
    spent: "Potrošeno ovog meseca",
    spentShare: "{{spent}} · {{share}}%",
  },
  rows: {
    models: "Modeli",
    modelsNone: "Još nema",
    bots: "Botovi",
    people: "Ljudi",
    transfer: "Premeštanje i predaja",
    backupsOn: "Uključene",
    backupsOff: "Isključene",
  },
  chat: {
    title: "Ćaskanje",
    steps: "Prikazuj korake dok Bot radi",
    stepsNote: "Kad je isključeno, vidi se samo poslednji korak. Dodirnite ga da vidite sve.",
    lookout: "Usputne napomene dok Bot radi",
    lookoutNote:
      "Kad Bot završi duži posao za vas, ćaskanje se nakratko pregleda i napomena može da vam ukaže na jednu stvar koju ne bi trebalo da propustite. Za to se koristi model tog Bota.",
    suggest: "Predloži moju sledeću poruku",
    suggestNote:
      "Posle odgovora prazno polje za poruku pokazuje šta biste mogli da pitate dalje. Šalje se samo kad vi pošaljete. Svaki predlog je još jedan kratak zahtev sopstvenom modelu Bota, što malo košta.",
  },
  appearance: {
    title: "Izgled",
    theme: "Tema",
    system: "Sistemska",
    light: "Svetla",
    dark: "Tamna",
    sample: "A",
    textSize: "Veličina teksta",
    small: "Mali tekst",
    default: "Podrazumevana veličina teksta",
    large: "Veliki tekst",
    larger: "Veći tekst",
    largest: "Najveći tekst",
    note: "Čuva se uz vaš nalog, pa sve izgleda isto na svakom uređaju na kom se prijavite.",
    columnsNote: "Na ekranu ostaje samo stranica. Vratite ih sa {{keys}}",
    companyColour: "Boja radnog prostora",
    companyColourNote:
      "Ikona na vrhu menija je svima u ovoj boji. Izaberite boju po kojoj ćete lako razlikovati svoje radne prostore.",
    companyColourFailed: "Boja nije promenjena. Pokušajte ponovo.",
    companyLogo: "Logotip radnog prostora",
    companyLogoNote:
      "Svi ga vide na levoj strani širokog ekrana, na tabu pregledača i na listi radnih prostora u aplikaciji za računar.",
    companyLogoFailed: "Logotip nije promenjen. Pokušajte ponovo.",
  },
  picture: {
    choose: "Izaberi sliku",
    change: "Promeni",
    remove: "Ukloni",
    unreadable: "Helpovi ne može da pročita taj fajl kao sliku. Izaberite PNG, JPEG, WebP ili SVG.",
  },
  profile: {
    title: "Profil",
    picture: "Vaša slika",
    pictureNote: "Svi u ovom radnom prostoru je vide pored vašeg imena.",
    pictureFailed: "Slika nije promenjena. Pokušajte ponovo.",
    name: "Ime",
    nameHint: "Ime koje drugi vide u ovom radnom prostoru.",
    nameEmpty: "Unesite ime.",
    nameFailed: "Ime nije promenjeno. Pokušajte ponovo.",
    save: "Sačuvaj",
    email: "Imejl",
  },
  language: {
    title: "Jezik",
    beta: "{{name}} (beta)",
  },
  timeZone: {
    title: "Vremenska zona",
    note: "Sva vremena se prikazuju i podešavaju u ovoj zoni.",
    device: "Automatski ({{zone}})",
    server: "Vreme servera",
    company: "Vreme radnog prostora",
  },
  signOut: "Odjavi se",
  signingOut: "Odjavljuje se…",
  signOutFailed: "Odjava nije uspela. Proverite vezu i pokušajte ponovo.",
  backups: {
    title: "Rezervne kopije",
    intro:
      "Po vašem rasporedu Helpovi pravi rezervnu kopiju zapisa, naloga, radnog foldera i memorije ovog radnog prostora. Kopija obuhvata i Botove, ćaskanja i rutine sa svakog povezanog računara.",
    unavailable:
      "Ovaj server radi bez instalacionog foldera, pa ne pravi rezervne kopije. Zaustavite Helpovi i sami kopirajte njegov folder sa podacima.",
    unavailableRestore:
      "Da biste se vratili na ranije stanje, zaustavite Helpovi, vratite folder sa podacima iz svoje kopije i ponovo ga pokrenite.",
    off: {
      title: "Redovne rezervne kopije radnog prostora",
      body: "Svaka kopija je šifrovana ključem za oporavak koji imate samo vi. Bez tog ključa niko ne može da je otvori, pa ni Helpovi.",
      start: "Uključi rezervne kopije",
      bodyKept:
        "Rezervne kopije i dalje koriste ključ za oporavak koji ste već sačuvali. Ako ga više nemate, napravite novi.",
      resume: "Uključi sa sačuvanim ključem",
    },
    key: {
      title: "Vaš ključ za oporavak",
      body: "Sačuvajte ga u menadžeru lozinki ili ga odštampajte i držite na sigurnom. Otvara svaku kopiju napravljenu od sada. Helpovi ga ne čuva i ne može ponovo da ga prikaže.",
      replacing:
        "Ranije kopije i dalje se otvaraju samo starim ključem. Sačuvajte ga dok te kopije postoje.",
      copy: "Kopiraj",
      copied: "Kopirano",
      save: "Sačuvaj kao fajl",
      fileName: "helpovi-kljuc-za-oporavak.txt",
      fileText:
        "# Helpovi ključ za oporavak\n# Otvara rezervne kopije napravljene pomoću njega: helpovi restore --key-file <ovaj fajl> ili age -d -i <ovaj fajl>.\n{{key}}\n",
      saved: "Ključ za oporavak je sačuvan",
      turnOn: "Uključi rezervne kopije",
      useNew: "Koristi novi ključ",
      cancel: "Otkaži",
      failed: "Ključ nije napravljen. Pokušajte ponovo.",
      gone: "Posle ovog ključa za oporavak napravljen je drugi, pa rezervne kopije ne koriste ovaj. Napravite novi ključ i sačuvajte ga.",
    },
    status: {
      title: "Stanje",
      last: "Poslednja kopija",
      never: "Još nema",
      next: "Sledeća kopija",
      soon: "Za nekoliko minuta",
      running: "Pravi se kopija",
      now: "Napravi kopiju odmah",
      failed: "Poslednja kopija nije uspela",
    },
    steps: {
      hermes: "Pravi se kopija Botova",
      database: "Pravi se kopija Helpovijevih zapisa",
      memory: "Pravi se kopija memorije",
      archive: "Kopija se šifruje",
      folder: "Kopira se u folder",
      s3: "Otprema se u skladište",
    },
    problems: {
      off: "Rezervne kopije još nemaju ključ za oporavak.",
      notInstalled: "Ovaj server ne pravi rezervne kopije.",
      busy: "Već je u toku pravljenje kopije ili vraćanje. Pokušajte ponovo kad se završi.",
      changed:
        "Botovi su radili dok se pravila rezervna kopija, pa nijedna nije sačuvana. Pokušajte ponovo kad završe.",
      hermes: "Hermes nije uspeo da napravi svoju kopiju. Proverite da li radi i pokušajte ponovo.",
      database: "Helpovijevi zapisi ne mogu da se pročitaju.",
      archive: "Kopija nije sačuvana. Proverite koliko na disku servera ima slobodnog prostora.",
    },
    missingMachines:
      "U poslednjoj kopiji nedostaju podaci sa bar jednog uparenog računara. Pre vraćanja radnog prostora ponovo povežite te računare i napravite novu kopiju.",
    missingMemory:
      "Baza memorije nije u poslednjoj kopiji jer usluga za memoriju nije radila. Pogledajte Podešavanja > Memorija.",
    missingHermesFiles:
      "Hermes je izostavio nekoliko fajlova iz poslednje kopije. Sve ostalo je u njoj.",
    missingMemoryElsewhere:
      "Memorija radi kao posebna usluga koju Helpovi ne može odavde da kopira, pa njena baza nije u rezervnoj kopiji. Napravite joj kopiju tamo gde radi. Vraćanje je ne dira.",
    sameVolume:
      "Helpovi radi u kontejneru, a ove kopije su u istom volumenu kao radni prostor. Ako se taj volumen izgubi, gube se i one. Ispod podesite kopiranje u S3 skladište ili preuzmite kopiju i čuvajte je negde drugde.",
    leftOut: {
      title: "Šta nije u rezervnoj kopiji",
      signIns:
        "Sajtovi na koje su Botovi prijavljeni u svom pregledaču. Posle vraćanja prijavite ih ponovo.",
      downloads:
        "Ono što alatke Botova mogu ponovo da preuzmu, na primer lokalni modeli, programi i keš. Prva upotreba posle vraćanja traje duže.",
      memory: "Baza usluge memorije koju Helpovi ne pokreće sam.",
    },
    folderFailed: "Poslednja kopija nije kopirana u folder.",
    s3Failed: "Poslednja kopija nije otpremljena u skladište.",
    kept: {
      title: "Na serveru",
      footer_one:
        "Na serveru, u folderu {{location}}. Na svakom mestu čuva se {{count}} najnovija kopija.",
      footer_few:
        "Na serveru, u folderu {{location}}. Na svakom mestu čuvaju se {{count}} najnovije kopije.",
      footer_other:
        "Na serveru, u folderu {{location}}. Na svakom mestu čuva se {{count}} najnovijih kopija.",
      incomplete: "Nepotpuna kopija",
      memory: "sa memorijom",
      beforeRestore: "pre vraćanja",
      download: "Preuzmi kopiju: {{date}}",
      none: "Prva kopija će se pojaviti ovde kad bude gotova.",
    },
    schedule: {
      title: "Kada",
      shortcuts: "Prečice",
      nightly: "Svake noći u 04:00",
      sixHours: "Na svakih 6 sati",
      hourly: "Svakog sata",
      weekly: "Nedeljom u 04:00",
      custom: "Prilagođeno",
      clock: "Po vremenu servera ({{zone}}).",
      label: "Cron izraz",
      hint: "Minut, sat, dan u mesecu, mesec i dan u nedelji, po vremenu servera ({{zone}}).",
      next: "Sledeće: {{runs}}.",
      invalid:
        "Taj raspored ne može da se pokrene. Unesite pet polja, npr. 0 4 * * * za svaku noć u 04:00.",
      save: "Sačuvaj",
      footer:
        "Kopija propuštena dok je server bio isključen pravi se čim on ponovo proradi. Dugmetom „Napravi kopiju odmah“ možete da je napravite kad god želite.",
    },
    keep: {
      title: "Čuvanje",
      label: "Broj kopija na svakom mestu",
      roomLabel: "Najviše prostora na svakom mestu, u GB",
      roomHint:
        "Ostavite prazno ako ne želite limit. Prvo se brišu najstarije kopije, a najnovija ostaje i kad je veća od limita.",
      roomInvalid: "Unesite ceo broj gigabajta ili ostavite prazno.",
      hint: "Kad se napravi nova kopija, najstarija se briše.",
      invalid: "Unesite ceo broj od 1 do {{max}}.",
      save: "Sačuvaj",
    },
    folder: {
      title: "Kopiranje u folder",
      footer:
        "Folder na računaru na kom je server, na primer na drugom disku ili u aplikaciji za sinhronizaciju. Svaka rezervna kopija ide i tamo.",
      label: "Folder",
      hint: "Puna putanja postojećeg foldera, npr. /mnt/backup/helpovi",
      none: "Nema",
      save: "Sačuvaj",
      remove: "Prekini kopiranje",
      unwritable:
        "Helpovi ne može da upisuje u ovaj folder. Proverite da li folder postoji i da li server sme da upisuje u njega.",
    },
    s3: {
      title: "Kopiranje u S3 skladište",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2 ili bilo koje skladište sa S3 API-jem. Svaka rezervna kopija se otprema i tamo, šifrovana.",
      endpoint: "Adresa usluge",
      endpointHint:
        "Npr. https://<account>.r2.cloudflarestorage.com ili https://s3.eu-central-1.amazonaws.com",
      region: "Region",
      regionHint: "auto za Cloudflare R2",
      bucket: "Bucket",
      prefix: "Folder u bucketu",
      prefixHint: "Nije obavezno. Završava se znakom /, npr. helpovi/",
      accessKeyId: "ID ključa za pristup",
      secretAccessKey: "Tajni ključ za pristup",
      secretKept: "Ostavite prazno da zadržite sačuvani",
      save: "Proveri i sačuvaj",
      remove: "Prekini otpremanje",
      refused: "Skladište je odbilo ključeve ({{code}}). Proverite bucket i dozvole ključa.",
      unreachable: "Skladište nije dostupno. Proverite adresu usluge.",
      needsSecret: "Unesite tajni ključ za pristup.",
    },
    recovery: {
      title: "Ključ za oporavak",
      newKey: "Napravi novi ključ za oporavak",
      newKeyHint: "Ako je neko drugi možda video postojeći ključ",
    },
    turnOff: "Isključi rezervne kopije",
    turnedOff: "Rezervne kopije su isključene",
    undo: "Opozovi",
    saved: "Podešavanja rezervnih kopija su sačuvana",
    row: {
      failed: "Poslednja kopija nije uspela",
      copyFailed: "Poslednje kopiranje nije uspelo",
    },
    tell: {
      title: "Rezervne kopije se ne prave",
      copyTitle: "Rezervne kopije se ne kopiraju",
      body: "{{why}} Helpovi će pokušati ponovo u sledeće zakazano vreme. Šta je potrebno, piše na stranici [Podešavanja > Rezervne kopije](/settings/backups).",
    },
    restore: {
      title: "Vraćanje",
      footer:
        "Helpovi prvo pravi kopiju ovog servera, da biste vraćanje mogli da opozovete. Vraćanje zamenjuje podatke radnog prostora i odjavljuje sve. Bot koji je nekome oduzet posle te kopije ostaje oduzet. Na novom računaru u početku samo vlasnici zadržavaju svoje Botove. Ako na stranici „Struktura tima“, u delu „Nedavne promene strukture“, izaberete „Opozovi“, svima se odjednom vraćaju njihovi Botovi.",
      pairing:
        "Na svakom uparenom računaru otvorite aplikaciju Helpovi za računar. Upotrebite arhivu tog računara iz vraćene kopije i novi kôd za uparivanje iz radnog prostora.",
      start: "Vrati iz rezervne kopije",
      startHint: "Sa servera, iz foldera, iz skladišta ili iz fajla na ovom uređaju",
      container:
        "Ovde Helpovi radi u kontejneru. Vraćanje zaustavlja kontejner i vraća kopiju na mesto kad se on ponovo pokrene. Docker i Coolify ga sami pokreću, osim ako je pravilo ponovnog pokretanja isključeno. Tada ga pokrenite sami.",
      noService: {
        title: "Ovaj server ne može sam da se restartuje",
        body: "Helpovi se zaustavlja da bi vratio kopiju, a ovde nema usluge koja bi ga ponovo pokrenula. Na računaru na kom je server pokrenite helpovi restore sa fajlom rezervne kopije.",
      },
      last: "Poslednje vraćanje",
      stages: {
        fetching: "Kopija se preuzima iz skladišta",
        opening: "Kopija se otvara",
        undoPoint: "Pravi se kopija sadašnjeg stanja, da bi vraćanje moglo da se opozove",
        stopping: "Zaustavljaju se Helpovi i njegovi Botovi",
        hermes: "Vraćaju se Botovi",
        database: "Vraćaju se Helpovijevi zapisi",
        workspace: "Vraća se radni folder",
        memory: "Vraća se memorija",
        starting: "Helpovi se ponovo pokreće",
      },
      restarting:
        "Helpovi je zaustavljen dok se podaci vraćaju. Ova stranica će sama nastaviti kad ponovo proradi.",
      done: "Server je vraćen iz rezervne kopije ({{date}}).",
      undo: "Da biste ovo opozvali, istim ključem za oporavak vratite kopiju napravljenu pre toga ({{backup}}).",
      changedUndo:
        "Deo kopije je već vraćen. Za povratak na prethodno stanje istim ključem za oporavak vratite kopiju napravljenu pre toga ({{backup}}).",
      hermesNote: "Hermes je izostavio neke fajlove.",
      hermesSays: "Šta kaže Hermes",
      workspaceAside: "Radni folder koji je bio ovde sada je na serveru kao {{folder}}.",
      memoryFailed: "Memorija nije vraćena. Šta joj treba piše u Podešavanja > Memorija.",
      signIn:
        "Helpovi ponovo radi, sa nalozima iz rezervne kopije. Prijavite se jednim od njih, sa tadašnjim podacima, da vidite kako se vraćanje završilo.",
      signInAction: "Prijavi se",
      notBack:
        "Helpovi se još nije vratio. Ponovo učitajte ovu stranicu za nekoliko minuta. Ako se ne vrati, na računaru servera pokrenite Helpovi ili kontejner u kom radi.",
      problems: {
        notInstalled: "Na ovom serveru nema instalacije u koju bi kopija mogla da se vrati.",
        noService:
          "Nema usluge koja bi posle vraćanja ponovo pokrenula ovaj server. Pokrenite helpovi restore na računaru na kom je server.",
        busy: "Već je u toku pravljenje kopije ili drugo vraćanje. Pokušajte ponovo kad se završi.",
        updating: "Hermes se ažurira. Vratite podatke kad se ažuriranje završi.",
        noFile: "Kopija više nije na svom mestu. Izaberite je ponovo.",
        fetch:
          "Kopija nije preuzeta iz skladišta. Proverite „Kopiranje u S3 skladište“ i pokušajte ponovo.",
        wrongKey: "Ovaj ključ za oporavak ne otvara tu kopiju.",
        notABackup:
          "Helpovi nije uspeo da potvrdi da je ova kopija ispravna. Izaberite drugu, potpunu kopiju.",
        otherVersion:
          "Ovu rezervnu kopiju napravila je novija verzija Helpovija ili Hermesa, pa ništa nije promenjeno. Prvo ovde ažurirajte Helpovi, a zatim vratite kopiju.",
        otherAccess:
          "Nalozi ili dozvole ovde su se promenili posle ove kopije, ili je iz drugog radnog prostora, pa ništa nije promenjeno. Vratite je u nov, prazan Helpovi pre nego što iko tamo napravi nalog.",
        undoPoint: "Kopija sadašnjeg stanja nije napravljena, pa ništa nije vraćeno.",
        hermesRefused:
          "Hermes je odbio kopiju i ništa nije vratio. Ovaj Helpovi je ostao nepromenjen.",
        failed: "Vraćanje je prekinuto pre kraja.",
        lost: "Vraćanje se završilo, ali se ne zna kako.",
      },
      sheet: {
        title: "Vraćanje iz rezervne kopije",
        description: "Kopija koju izaberete zamenjuje podatke radnog prostora na ovom serveru.",
        backup: "Rezervna kopija",
        choose: "Izaberite kopiju",
        loadFailed: "Lista kopija trenutno ne može da se učita.",
        none: "Ovde još nema rezervnih kopija. Otpremite neku sa ovog uređaja.",
        incomplete:
          "Za vraćanje radnog prostora potrebna je potpuna kopija. Izaberite drugu ili otpremite fajl.",
        unverified: "Neprovereno",
        checkOnOpen:
          "Ovaj fajl još nije proveren. Helpovi će ga proveriti vašim ključem za oporavak pre nego što zameni bilo koji podatak.",
        places: {
          here: "Na serveru",
          folder: "U folderu",
          s3: "U skladištu",
        },
        unread: {
          folder:
            "Folder u koji se kopira ne može da se pročita, pa kopije iz njega nisu na listi.",
          s3: "Skladište nije dostupno, pa kopije iz njega nisu na listi.",
        },
        upload: "Otpremi fajl rezervne kopije",
        uploading: "Otprema se {{name}}: {{percent}}",
        uploaded: "Sa ovog uređaja: {{name}}",
        uploadFailed: "Otpremanje je prekinuto. Pokušajte ponovo.",
        uploadNoRoom:
          "Na disku servera nema mesta za ovu kopiju. Oslobodite prostor i pokušajte ponovo.",
        cancelUpload: "Otkaži otpremanje",
        key: "Ključ za oporavak",
        keyHint:
          "Ključ koji ste sačuvali kad su rezervne kopije uključene. Počinje sa AGE-SECRET-KEY-PQ-1.",
        warning:
          "Helpovi pravi kopiju trenutnih podataka, zamenjuje ih i odjavljuje sve. Posle restartovanja prijavite se nalogom iz rezervne kopije.",
        run: "Vrati",
      },
    },
    moving: {
      title: "Prelazak na drugi računar",
      steps:
        "Napravite potpunu rezervnu kopiju i isključite stari server, da Botovi rade samo na jednom mestu. Instalirajte istu verziju Helpovija na novom računaru. Pre nego što iko tamo napravi nalog, pokrenite helpovi restore sa fajlom kopije i svojim ključem za oporavak.",
    },
  },
  remoteAccess: {
    title: "Daljinski pristup",
    intro:
      "Kako telefoni i drugi računari dolaze do ovog Helpovija, kod kuće, na poslu ili bilo gde.",
    now: "Sada",
    alsoAt: "Otvara se i na: {{addresses}}.",
    reach: {
      checking: "Proverava se da li se otvara",
      open: "Otvara se",
      silent: "Ne otvara se",
      silentWith: {
        cloudflare:
          "Helpovi je pokušao ponovo da pokrene tunel. Proverite vezu ovog računara sa internetom i domen na svom Cloudflare nalogu.",
        cloudflareToken:
          "Na Cloudflare kontrolnoj tabli proverite da li je tunel povezan i da li njegovo javno ime hosta vodi na ovaj računar.",
        tailscale: "Proverite da li je Tailscale povezan na ovom računaru.",
        proxy: "Proverite da li proxy radi i prosleđuje ovu adresu Helpoviju.",
        local: "Otvara se samo na ovom računaru.",
        lan: "Otvara se samo na uređajima u istoj mreži.",
      },
      again: "Proveri ponovo",
    },
    choose: "Promeni na",
    kinds: {
      local: "Samo ovaj računar",
      lan: "Lokalna mreža",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel sa tokenom",
      tailscale: "Tailscale",
      proxy: "Sopstveni domen i reverse proxy",
    },
    hints: {
      local: "Otvara se samo na ovom računaru, na adresi {{address}}.",
      lan: "Uređaji na istoj mreži otvaraju {{address}}. Za pristupne ključeve i obaveštenja potreban je HTTPS, pa se tamo prijavljujte lozinkom.",
      lanNone: "Ovaj računar nema adresu na lokalnoj mreži.",
      cloudflare:
        "Preporučeno za pristup sa bilo kog mesta: stalna https adresa na vašem domenu, bez otvorenih portova. Potreban je Cloudflare nalog na kom je taj domen.",
      cloudflareToken:
        "Za tunel koji sami napravite na Cloudflare kontrolnoj tabli: nalepite njegov token ovde.",
      tailscaleReady:
        "Vaši uređaji na tailnet mreži otvaraju https://{{name}} dok je Tailscale uključen.",
      tailscaleStopped: "Tailscale je instaliran na ovom računaru, ali nije povezan.",
      tailscaleMissing: "Tailscale nije instaliran na ovom računaru.",
      proxy: "Caddy, nginx ili drugi reverse proxy koji radi ispred ovog računara.",
    },
    hostname: "Adresa na vašem domenu",
    hostnameHint:
      "Npr. helpovi.example.com, bez https://. Domen mora da bude na vašem Cloudflare nalogu.",
    signedIn: "Ovaj računar je prijavljen na Cloudflare.",
    signInFirst:
      "Cloudflare prvo traži da se prijavite: ovde će se pojaviti link, a vi izaberite domen i odobrite pristup.",
    tokenSteps:
      "Na Cloudflare kontrolnoj tabli otvorite Zero Trust, Networks, Tunnels i napravite tunel (Cloudflared). Dodajte public hostname čija je usluga http://127.0.0.1:{{port}}, pa iz prikazane komande za instalaciju kopirajte token: dugačak tekst posle --token.",
    tokenStepsSocket:
      "Na Cloudflare kontrolnoj tabli otvorite Zero Trust, Networks, Tunnels i napravite tunel (Cloudflared). Dodajte public hostname čija je usluga unix:{{socket}}, pa iz prikazane komande za instalaciju kopirajte token: dugačak tekst posle --token.",
    token: "Token tunela",
    tokenHint: "Ostaje na ovom računaru i samo Helpovi može da ga pročita.",
    proxyUrl: "Adresa koju ljudi otvaraju",
    proxyUrlHint: "Npr. https://helpovi.example.com.",
    remoteProxy: "Proxy radi na drugom računaru",
    remoteProxyHint: "Tada je Helpovi dostupan na celoj mreži, a ne samo na ovom računaru.",
    proxyAddress: "IP adresa računara na kom je proxy",
    proxyAddressHint:
      "Npr. 192.168.1.10. Helpovi ograničava broj pokušaja prijave po posetiocu, a podatak o tome ko je posetilac prihvata samo sa ove adrese.",
    onlyThere:
      "Ovo može da se promeni samo na računaru na kom radi Helpovi, jer bi promena mogla da prekine vezu ovog uređaja.",
    onlyThereHow:
      "Na tom računaru otvorite {{address}}. Na serveru bez ekrana pokrenite helpovi connect.",
    leaving:
      "Telefoni i drugi računari posle promene neće moći da otvore {{address}}. Umesto toga otvaraće {{next}}.",
    leavingAll:
      "Telefoni i drugi računari posle promene neće moći da otvore {{address}}. Helpovi će se tada otvarati samo na ovom računaru.",
    passkeys:
      "Pristupni ključ radi samo na adresi na kojoj je napravljen. Na novoj adresi se jednom prijavite lozinkom i tamo dodajte novi pristupni ključ.",
    apply: "Primeni",
    applying: "Primenjuje se…",
    stop: "Zaustavi",
    stopped: "Zaustavljeno. Ništa nije promenjeno.",
    steps: {
      download: "Preuzima se cloudflared",
      signIn: "Čeka se prijava na Cloudflare",
      tunnel: "Podešava se tunel",
      route: "Adresa se usmerava na tunel",
      serve: "Uključuje se adresa na tailnet mreži",
    },
    starting: "Pokreće se",
    signInTitle: "Prijavite se na Cloudflare",
    signInBody:
      "Otvorite prijavu, izaberite domen i odobrite pristup. Ova stranica zatim sama nastavlja. Link radi na svakom uređaju.",
    signInOpen: "Otvori prijavu na Cloudflare",
    restarting: "Sačuvano. Helpovi se restartuje sa novom adresom…",
    back: "Daljinski pristup je promenjen. Helpovi je sada na adresi {{address}}.",
    later: "Sačuvano. Počinje da važi kad se Helpovi sledeći put pokrene.",
    timeout: "Helpovi još nije proradio. Sačekajte malo, pa ponovo učitajte ovu stranicu.",
    proxySettings: "Unesite ova podešavanja u svoj proxy. Sačuvana su i u folderu {{folder}}.",
    done: "Gotovo",
    tryAgain: "Pokušaj ponovo",
    replaceRecord: "Usmeri ovamo",
    notInstalled:
      "Ovaj Helpovi radi bez instalacionog programa, na primer u kontejneru, pa se adresa podešava tamo gde radi.",
    answersAt: "Otvara se na: {{addresses}}.",
    problems: {
      busy: "Druga promena je u toku. Pokušajte ponovo kad se završi.",
      notInstalled:
        "Ovaj Helpovi radi bez instalacionog programa, pa se adresa podešava tamo gde radi.",
      hostname: "Unesite adresu kao što je helpovi.example.com, bez https://.",
      token: "Ovo ne liči na token tunela.",
      proxyUrl: "Unesite celu adresu, npr. https://helpovi.example.com.",
      proxyAddress: "Unesite IP adresu, npr. 192.168.1.10.",
      noLanAddress: "Ovaj računar nema adresu na lokalnoj mreži.",
      download:
        "cloudflared nije preuzet. Proverite da li ovaj računar ima vezu sa internetom i pokušajte ponovo.",
      signIn:
        "Prijava na Cloudflare nije završena. Pokušajte ponovo i odobrite pristup na stranici koja se otvori.",
      tunnel: "Cloudflare nije podesio tunel. Pokušajte ponovo za koji trenutak.",
      recordExists: "{{host}} već vodi na drugo mesto. Usmeriti tu adresu na ovaj tunel?",
      route:
        "Cloudflare nije napravio adresu. Proverite da li je domen na Cloudflare nalogu kojim ste se prijavili.",
      tailscaleMissing:
        "Tailscale nije instaliran na ovom računaru. Instalirajte ga sa sajta tailscale.com, povežite ga i pokušajte ponovo.",
      tailscaleStopped:
        "Tailscale je instaliran, ali nije povezan. Povežite ga i pokušajte ponovo.",
      addressUsed: "Ovu adresu koristi drugi radni prostor. Izaberite drugu.",
      tailscaleServe:
        "Tailscale nije otvorio adresu. Možda za tailnet mrežu treba uključiti HTTPS u Tailscale administraciji.",
      failed: "Daljinski pristup nije promenjen. Pokušajte ponovo.",
    },
  },
  keepAwake: {
    title: "Računar ne prelazi u stanje spavanja",
    off: "Isključeno",
    offHint: "Računar prelazi u stanje spavanja po svojim podešavanjima, čak i dok Botovi rade.",
    working: "Dok Botovi rade",
    workingHint: "Računar ostaje budan dok na njemu radi bar jedan Bot.",
    always: "Uvek",
    alwaysHint: "Računar ostaje budan sve dok Helpovi radi.",
    holding: "Helpovi sada drži računar budnim.",
    resting: "Računar sada može da pređe u stanje spavanja.",
    lid: "Laptop ipak prelazi u stanje spavanja kad zatvorite poklopac.",
    notHere:
      "Helpovi ovde radi u kontejneru, pa ne može da drži računar budnim. Podesite spavanje na računaru na kom radi kontejner.",
    failed: "Promena nije sačuvana. Pokušajte ponovo.",
  },
  health: {
    title: "Stanje sistema",
    logs: "Evidencija",
    logsLine: "Šta su Hermes i ovaj server beležili tokom rada",
    hermesLogs: "Šta je Hermes zabeležio na ovom računaru",
    issues: "Problemi u podešavanjima",
    issuesNone: "Hermes na ovom računaru ne nalazi problem u podešavanjima nijednog Bota.",
    issuesCount_one: "{{count}} problem",
    issuesCount_few: "{{count}} problema",
    issuesCount_other: "{{count}} problema",
    issuesFailed: "Problemi u podešavanjima ne mogu da se učitaju.",
    codex:
      "Kad ovaj Bot koristi OpenAI modele, umesto Hermesa odgovara Codex. Helpovi to ne podržava: Bot tada ne može da koristi svoju memoriju ni Helpovijeve alatke.",
    codexLeave: "Koristi Hermes",
    codexLeaveFor: "Koristi Hermes za Bota {{name}}",
    codexLeft: "{{name}} od sledećeg odgovora koristi Hermes",
    codexFailed: "Promena nije sačuvana. Pokušajte ponovo.",
    error: "Greška",
    warning: "Upozorenje",
    audit: "Bezbednosna provera",
    auditRun: "Proveri odmah",
    auditRunning: "Proveravaju se paketi koje Hermes koristi…",
    auditNever: "Još nije provereno",
    auditClean_one: "Nema poznatih ranjivosti u {{count}} paketu",
    auditClean_few: "Nema poznatih ranjivosti u {{count}} paketa",
    auditClean_other: "Nema poznatih ranjivosti u {{count}} paketa",
    auditFound_one: "{{count}} poznata ranjivost, provereno paketa: {{components}}",
    auditFound_few: "{{count}} poznate ranjivosti, provereno paketa: {{components}}",
    auditFound_other: "{{count}} poznatih ranjivosti, provereno paketa: {{components}}",
    auditAt: "Provereno: {{day}}, {{time}}",
    auditFailed: "Provera nije završena. Hermes kaže:",
    auditStartFailed: "Provera nije pokrenuta. Pokušajte ponovo.",
    auditPrivacy:
      "Hermes proverava pakete koje na ovom računaru koriste on, njegovi dodaci i integracije podrazumevanog Bota. Samo nazive i verzije paketa šalje na OSV.dev, javnu bazu ranjivosti.",
    fixedIn: "Ispravljeno u: {{versions}}",
    noFix: "Još nema ispravljene verzije",
    severity: {
      critical: "Kritična",
      high: "Visoka",
      moderate: "Srednja",
      low: "Niska",
      unknown: "Bez ocene",
    },
  },
  problems: {
    what: {
      value: "Podešavanje „{{setting}}“ ima vrednost koju Hermes ne može da koristi: {{now}}.",
      hidden: "Podešavanje „{{setting}}“ ima vrednost koju Hermes ne može da koristi.",
      timezone:
        "Vremenska zona ovog Bota, „{{now}}“, ne postoji, pa njegov sat i rutine koriste vreme servera.",
      list: "Podešavanje „{{setting}}“ drži listu kao običan tekst, pa ga Hermes zanemaruje: {{now}}",
      misplaced: "Podešavanje „{{setting}}“ stoji tamo gde ga Hermes ne čita.",
      twice: "Podešavanje „{{setting}}“ postoji dvaput, a Hermes čita samo jedno.",
      differs:
        "Podešavanje „{{setting}}“ ima dve različite vrednosti: {{next}}, koju koristi model ovog Bota, i {{now}}, koju Hermes ne čita.",
      servers: "Lista servera sa modelima koje ovaj Bot može da koristi ima grešku.",
      backup:
        "Rezervni model ovog Bota nije dobro podešen, pa možda neće uskočiti kad glavni model ne radi.",
      unreadable: "Podešavanja ovog Bota ne mogu da se pročitaju, pa možda neće odgovarati.",
      other: "Nešto u podešavanjima ovog Bota nije u redu.",
    },
    repair: {
      usual: "„Popravi“ vraća Hermesovu vrednost: {{next}}.",
      cleared: "„Popravi“ uklanja ovu vrednost, a Hermes nastavlja bez nje.",
      timezone: "„Popravi“ je uklanja, a Bot zadržava vremensku zonu servera.",
      list: "„Popravi“ pretvara tekst u listu koju sadrži i od tada ona važi: {{next}}",
      twice: "„Popravi“ briše onu koju Hermes ne čita. Ništa drugo se ne menja.",
    },
    fix: "Popravi",
    fixFor: "Popravi ovo podešavanje Bota {{name}}",
    fixed: "Popravljeno podešavanje Bota {{name}}",
    stays: "Hermes i dalje nalazi ovaj problem u podešavanjima Bota {{name}}",
    fixFailed: "Popravka nije uspela. Pokušajte ponovo.",
    undoFailed: "Stara vrednost nije vraćena. Pokušajte ponovo.",
    ask: "Neka Bot ovo popravi",
    askFor: "Neka Bot popravi ovo podešavanje Bota {{name}}",
    mainOut:
      "Vaš glavni Bot {{bot}} trenutno ne može da odgovori. Popravite vezu servera sa Hermesom, pa pokušajte ponovo.",
    details: "Detalji",
    message:
      "Hermes nalazi problem u podešavanjima Bota {{name}}. Popravi ga: prvo pogledaj podešavanje, promeni ga radnjom za podešavanja da bih mogao da je opozovem, pa proveri da li je problem nestao. Ako ne smeš da ga menjaš ili se dve vrednosti razlikuju i ne možeš da utvrdiš koja je tačna, ne menjaj ništa i reci mi jednostavnim rečima šta da uradim. Ovo kaže Hermes:",
  },
  logs: {
    title: "Evidencija",
    intro:
      "Najnoviji redovi, poslednji je na kraju. U njima može da bude ono što je Bot čitao ili pisao, pa ih vidite samo vi.",
    source: "Evidencija",
    bot: "Bot",
    level: "Nivo",
    search: "Pretraži",
    searchHint: "Prikazuje samo redove koji sadrže ove reči.",
    refresh: "Osveži",
    sources: {
      errors: "Greške",
      agent: "Rad Botova",
      gateway: "Gateway",
      mcp: "Integracije",
      update: "Ažuriranja za Hermes",
      server: "Helpovi server",
    },
    levels: {
      all: "Sve",
      info: "Informacije",
      warning: "Upozorenja",
      error: "Greške",
    },
    lines: "Redovi evidencije",
    empty: "Nijedan red ne odgovara pretrazi.",
    noServerLog:
      "Ovaj server ovde nije instaliran kao usluga, pa je njegova evidencija tamo gde je Helpovi pokrenut.",
    failed: "Evidencija ne može da se učita.",
  },
  server: {
    title: "Server",
    intro: "Kako Hermes radi na ovom računaru.",
    status: "Stanje",
    healthy: "Radi kako treba",
    degraded: "Treba proveriti",
    hermes: "Hermes",
    plugin: "Helpovijev dodatak",
    pluginOff: "Nije uključen",
    pluginStopped:
      "Funkcije radnog prostora su skrivene dok se dodatak ne uključi. Zatražite u ćaskanju da {{name}} uključi dodatak helpovi u Hermesu.",
    background: "Poruke i rutine",
    running: "Radi",
    stopped: "Zaustavljeno",
    backgroundStopped:
      "Rutine i aplikacije za poruke čekaju da se ovo ponovo pokrene. Zatražite u ćaskanju da to uradi {{name}}.",
    storage: "Skladište",
    storageOk: "Ispravno",
    storageDegraded: "Treba proveriti",
    unknown: "Nepoznato",
    apps: "Aplikacije za poruke",
    appsCount: "Povezano {{connected}} od {{configured}}",
    memory: "Radna memorija",
    disk: "Disk",
    free: "Slobodno {{free}} od {{total}}",
    memoryElevated: "Radne memorije je sve manje. Botovi mogu da rade sporije.",
    memoryCritical: "Radna memorija je skoro puna. Hermes može da stane dok se nešto ne oslobodi.",
    diskElevated: "Na disku je sve manje prostora.",
    diskCritical: "Disk je skoro pun. Novi rad možda neće biti sačuvan dok ne oslobodite prostor.",
    data: "Gde Hermes čuva podatke",
    dataLine: "Hermes ovde čuva ćaskanja, memoriju, rutine i tablu sa zadacima sa ovog računara.",
    update: "Ažuriranja za Hermes",
    checking: "Proverava se…",
    upToDate: "Ažurno",
    updateAvailable: "Dostupan je noviji Hermes",
    behind_one: "Nedostaje {{count}} promena",
    behind_few: "Nedostaju {{count}} promene",
    behind_other: "Nedostaje {{count}} promena",
    updateUnknown: "Trenutno ne može da se proveri da li ima ažuriranja.",
  },
  workspaces: {
    title: "Drugi radni prostori na ovom serveru",
    refresh: "Osveži radne prostore",
    loadFailed: "Lista radnih prostora nije učitana. Pokušajte da je osvežite.",
    empty: "Ovo je jedini radni prostor na ovom serveru.",
    name: "Naziv novog radnog prostora",
    hint: "Svaki radni prostor ima svoje naloge, Botove i fajlove.",
    invalid: "Unesite naziv od 1 do 80 znakova.",
    create: "Napravi radni prostor",
    making:
      "Ovo može da potraje oko minut, a zatim se otvara sam. Ako napustiš ovu stranicu, priprema se nastavlja, a radni prostor možeš da otvoriš iz Podešavanja.",
    steps: {
      hermes: "Sopstveno mesto u Hermesu",
      plugin: "Veza između Hermesa i Helpovija",
      start: "Baza podataka i prvo pokretanje",
    },
    createFailed:
      "Nije potvrđeno da je radni prostor napravljen. Pogledajte listu pre nego što pokušate ponovo.",
    open: "Otvori",
    openNamed: "Otvori {{name}}",
    openFailed: "Radni prostor nije otvoren. Pokušajte ponovo.",
    unavailable: "Nije dostupan. Osvežite listu da proverite ponovo.",
  },
  machines: {
    title: "Računari sa Hermesom",
    primary: "Ovaj server",
    unnamed: "Računar {{id}}",
    add: "Upari još jedan računar",
    empty: "Još nema uparenih računara.",
    refresh: "Osveži računare",
    loadFailed: "Računari povezani sa ovim radnim prostorom ne mogu da se učitaju.",
    state: {
      online: "Onlajn",
      pending: "Čeka proveru",
      offline: "Oflajn",
      paused: "Pauziran",
      unpaired: "Treba ga upariti",
    },
    pending:
      "Rad ne počinje dok Helpovi ne proveri pravila, budžete, dodatke i pristup fajlovima radnog prostora.",
    paused: "Povežite ga ponovo da bi imao pristup radnom prostoru.",
    unpaired: "Napravite novi kôd za uparivanje da biste ponovo povezali ovaj računar.",
    address: "Adresa računara",
    version: "Verzija Hermesa",
    identity: "ID instalacije Hermesa",
    seen: "Poslednja veza",
    never: "Nikad",
    capabilities: "Prijavljene funkcije",
    pluginFailed: "Helpovijev dodatak ne može da se proveri.",
    noModules: "Nema modula",
    roster: "Lista Botova",
    busyInput: "Poruke dok Bot radi",
    none: "Nema prijavljenih",
    name: "Naziv računara",
    invalid:
      "Unesite od 1 do 64 znaka. Dozvoljeni su slova, brojevi, razmaci, tačke, donje crte, crtice i zagrade.",
    create: "Uzmi kôd za uparivanje",
    pairHelp:
      "Na drugom računaru otvorite instalaciju prateće aplikacije. Unesite HTTPS adresu svog radnog prostora i ovaj jednokratni kôd.",
    expires: "Kôd ističe u {{time}} i nestaje kad zatvorite ovaj prozor.",
    expired: "Kôd je istekao. Zatvorite ovaj prozor i zatražite novi.",
    pairFailed: "Kôd nije dobijen. Pogledajte listu računara pre nego što pokušate ponovo.",
    rename: "Preimenuj",
    save: "Sačuvaj naziv",
    test: "Proveri vezu",
    testing: "Proverava se veza…",
    testOk: "Računar se odazvao.",
    testFailed: "Nema odgovora. Proverite da li prateća aplikacija radi i pokušajte ponovo.",
    disconnect: "Pauziraj vezu",
    reconnect: "Poveži ponovo",
    rotate: "Zameni ključ za uparivanje",
    recoveryId: "ID računara za oporavak iz rezervne kopije",
    rotateWarning:
      "Čim napravite kôd, postojeći ključ prestaje da važi. Ovaj računar mora ponovo da se upari da bi mogao da se poveže.",
    revoke: "Ukini pristup",
    revokeWarning:
      "Računar trajno gubi pristup ovom radnom prostoru. Ovo ne može da se opozove. Podaci na drugom računaru ostaju tamo.",
    saving: "Čuvaju se promene…",
    failed:
      "Nije potvrđeno da je promena sačuvana. Osvežite listu računara pre nego što pokušate ponovo.",
  },
  maintenanceRisk:
    "Održavanje može da prekine rad i na drugim računarima: {{names}}. Ponovo povežite one koji su oflajn i uskladite ažuriranje ili popravku na računarima koji dele Hermes.",
  unknownMachine: "nepoznat računar",
  updates: {
    title: "Ažuriranja za Helpovi",
    notSetUp:
      "U ovoj verziji automatska ažuriranja nisu podešena. Helpovi ne proverava sam da li ima novih verzija.",
    neverChecked: "Još nije provereno",
    checked: "Ažurno. Poslednja provera: {{time}}.",
    checkedWaiting: "Poslednja provera: {{time}}",
    check: "Proveri odmah",
    checking: "Proverava se…",
    checkFailed: "Provera nije uspela. Pokušajte ponovo.",
    loadFailed: "Ažuriranja za Helpovi nisu učitana.",
    problem: {
      unreachable:
        "Na poslednju proveru nije stigao odgovor. Helpovi će pokušati ponovo u narednih sat vremena.",
      refused:
        "Poslednja provera je pronašla nešto što autori Helpovija nisu potpisali. To nije upotrebljeno, a ova verzija i dalje radi.",
      tooNew:
        "Postoji nova verzija koju ova ne može da pročita. Pokrenite helpovi update na serveru ili instalirajte najnoviju aplikaciju za računar.",
      older:
        "Poslednja provera je pronašla verziju stariju od one koju je Helpovi već video. Nije upotrebljena.",
    },
    quiet: {
      unreached:
        "Helpovi već dve nedelje ne može da pristupi adresi za ažuriranja, pa mu možda nedostaju bezbednosna ažuriranja. Proverite internet vezu servera.",
      old: "Helpovi mesecima nije pronašao ništa novo. Ako znate da postoji novija verzija, ovaj server možda ne može da dođe do nje.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Hitno bezbednosno ažuriranje",
      security: "Bezbednosno ažuriranje",
      ordinary: "Nova verzija",
    },
    when: "Instaliraće se automatski kad Botovi završe ono što rade. Najranije: {{from}}. Najkasnije: {{latest}}.",
    whenQuiet:
      "Instaliraće se automatski kad niko ne koristi Helpovi i kad Botovi završe ono što rade. Najranije: {{from}}. Najkasnije: {{latest}}.",
    postponed: "Odloženo. Instaliraće se automatski. Najranije: {{from}}. Najkasnije: {{latest}}.",
    hold: {
      hermes:
        "Potreban je Hermes {{hermes}} ili noviji. Prvo ažurirajte Hermes u delu ispod. Ažuriranje Hermesa ne može da se opozove, pa ga Helpovi ne pokreće sam.",
      shared:
        "Još jedan Helpovi na ovom računaru koristi isti Hermes, pa se ova verzija ne instalira automatski. Izaberite zgodno vreme i instalirajte je ovde.",
      off: "Automatska instalacija je isključena, pa ova verzija čeka vas.",
      takenBack: "Neko je vratio prethodnu verziju, pa se ova ne instalira automatski.",
      failed: "Instalacija nije uspela više puta, pa Helpovi neće sam ponovo pokušavati.",
    },
    way: {
      container:
        "Ovaj Helpovi radi iz Docker slike. Pre nego što ga ažurirate, napravite rezervnu kopiju i preuzmite je ili kopirajte u S3 skladište. Zatim ažurirajte sliku tamo gde je pokrećete.",
      noService:
        "Ovaj server nema pozadinsku uslugu, pa ne može sam da se restartuje. Da biste dobili nove verzije, pokrenite helpovi update na serveru.",
      development: "Ovo je razvojna kopija. Nove verzije stižu zajedno sa kodom.",
      workspace:
        "O ažuriranjima za sve radne prostore na ovom serveru brine prvi radni prostor. Otvorite njegova podešavanja da biste ih videli.",
    },
    backUpFirst: "Idi na rezervne kopije",
    notes: "Šta se menja",
    install: "Instaliraj odmah",
    postpone: "Odloži za jedan dan",
    installHint: "Tokom instalacije Helpovi nije dostupan minut-dva. Botovi nastavljaju da rade.",
    failedAction: "To nije uspelo. Stranica sada prikazuje trenutno stanje.",
    running: {
      starting: "Instalira se Helpovi {{version}}. Priprema je u toku…",
      downloading: "Instalira se Helpovi {{version}}. Preuzimanje je u toku…",
      checking: "Instalira se Helpovi {{version}}. Proverava se preuzeti fajl…",
      installing: "Instalira se Helpovi {{version}}. Helpovi neće biti dostupan minut-dva…",
    },
    lastDone: "Poslednja instalacija: Helpovi {{version}}, {{time}}.",
    lastFailed: "Instalacija nije uspela: Helpovi {{version}}, {{time}}. {{why}}",
    why: {
      busy: "U toku je bilo pravljenje rezervne kopije ili neka druga promena. Helpovi će pokušati ponovo.",
      download: "Preuzimanje nije završeno.",
      refused: "Preuzeti fajl nije bio potpisana verzija, pa nije upotrebljen.",
      hermes: "Hermes je stariji nego što je potrebno.",
      update: "Prethodna verzija i dalje radi.",
      interrupted: "Instalacija je prekinuta, a prethodna verzija i dalje radi.",
    },
    automatic: "Automatski instaliraj ažuriranja",
    automaticHint:
      "Helpovi priprema nove verzije u pozadini i prelazi na njih kad ga niko ne koristi. Pre i posle bezbednosnog ažuriranja dobijate poruku.",
    automaticFailed: "Promena nije sačuvana. Pokušajte ponovo.",
    tell: {
      willTitle: "Helpovi {{version}} rešava bezbednosni problem",
      willBody:
        "Instaliraće se automatski kad Botovi završe ono što rade. Najranije: {{from}}. Najkasnije: {{latest}}. Možete da ga odložite u Podešavanja > Server.\n\n{{notes}}",
      newTitle: "Stigao je Helpovi {{version}}",
      newBody: "Instalirajte ga kad vam odgovara u Podešavanja > Server.\n\n{{notes}}",
      needsTitle: "Helpovi {{version}} rešava bezbednosni problem i čeka vas",
      needs: {
        hermes:
          "Potreban je Hermes {{hermes}} ili noviji. Ažuriranje Hermesa ne može da se opozove, zato u Podešavanja > Server prvo ažurirajte Hermes, a zatim tamo instalirajte Helpovi.",
        shared:
          "Još jedan Helpovi na ovom računaru koristi isti Hermes, pa se ova verzija ne instalira automatski. Izaberite zgodno vreme i instalirajte je u Podešavanja > Server.",
        off: "Automatska instalacija je isključena. Instalirajte ga u Podešavanja > Server.",
        container:
          "Ovaj Helpovi radi iz Docker slike. Prvo napravite rezervnu kopiju u „Podešavanja“, „Rezervne kopije“ i preuzmite je. Zatim ažurirajte sliku tamo gde je pokrećete.",
        noService: "Da biste ga instalirali, pokrenite helpovi update na serveru.",
      },
      doneTitle: "Helpovi {{version}} je instaliran",
      doneBody: "Zamenio je verziju {{from}}. Sve ponovo radi.",
      failedTitle: "Helpovi {{version}} nije instaliran",
      failedBody:
        "Verzija {{from}} i dalje radi, a Helpovi neće sam ponovo pokušati. Šta se dogodilo piše u Podešavanja > Server.",
      failedAgain:
        "Verzija {{from}} i dalje radi. Helpovi će sam ponovo pokušati. Šta se dogodilo piše u Podešavanja > Server.",
      quietTitle: "Helpoviju možda nedostaju ažuriranja",
      quietBody:
        "Ovaj server već dugo nije dobio novo obaveštenje o ažuriranjima. Razlog piše u Podešavanja > Server.",
    },
  },
  hermesCheck: {
    works: "Provereno: poruka i rutina rade",
    chats: "Provereno: rutina radi, poruka ne",
    routines: "Provereno: poruka radi, rutina ne",
    chatsAndRoutines: "Provereno: ni poruka ni rutina ne rade",
    waiting: "Uskoro će se isprobati poruka i rutina",
    running: "Isprobavaju se poruka i rutina…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}, provereno: {{when}}",
    messageSaid: "Šta Hermes kaže za poruku: {{reason}}",
    routineSaid: "Šta Hermes kaže za rutinu: {{reason}}",
    next: "Posao koji ovo zaustavlja čeka. Na stranici „Za vas“ možete ponovo da proverite.",
    cost: "Posle svakog ažuriranja Hermesa vaš glavni Bot dobije jednu kratku poruku i pokrene jednu rutinu koja ništa ne šalje. Svako od toga košta jedan mali krug rada.",
  },
  hermesUpdate: {
    start: "Ažuriraj",
    startUntested: "Ipak ažuriraj",
    untested: "Izašao je Hermes {{version}}, ali još nije isproban sa ovim Helpovijem",
    untestedAny: "Izašao je noviji Hermes, ali još nije isproban sa ovim Helpovijem",
    untestedHint:
      "Isprobana verzija stiže uz ažuriranje za Helpovi. Ako Hermes ažurirate sada, neki delovi Helpovija mogu da prestanu da rade, a Helpovi ne može da vrati stariji Hermes.",
    ahead: "Hermes {{version}} je noviji od verzija sa kojima je ovaj Helpovi isproban",
    aheadFine:
      "Sve što Helpovi koristi i dalje postoji. Ako se Hermes ponaša drugačije nego pre, to se ovde ne vidi.",
    aheadUnknown: "Helpovi nije uspeo da proveri da li sve što koristi i dalje postoji.",
    aheadAffected:
      "Dok ne ažurirate Helpovi, ovo možda neće raditi: {{parts}}. Hermes više ne nudi nešto što ti delovi koriste.",
    part: {
      connection: "veza sa Hermesom",
      plugin: "Helpovijev dodatak u Hermesu",
      chat: "ćaskanje",
      bots: "Botovi",
      groups: "grupe",
      models: "modeli i nalozi",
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
      settings: "podešavanja servera",
    },
    starting: "Pokreće se ažuriranje…",
    waiting: "Čeka se da završe posao: {{names}}. Hermes do tada ništa ne menja.",
    waitingAnyone: "Čeka se da se završi posao koji je u toku. Hermes do tada ništa ne menja.",
    waitLeft_one:
      "Ako posao potraje duže od {{count}} minuta, ažuriranje se zaustavlja i ništa se ne menja.",
    waitLeft_few:
      "Ako posao potraje duže od {{count}} minuta, ažuriranje se zaustavlja i ništa se ne menja.",
    waitLeft_other:
      "Ako posao potraje duže od {{count}} minuta, ažuriranje se zaustavlja i ništa se ne menja.",
    stopWork: "Prekini posao i ažuriraj odmah",
    cancel: "Otkaži ažuriranje",
    cancelling: "Otkazuje se ažuriranje…",
    updating: "Hermes se ažurira…",
    fitting: "Hermes je ažuriran. Helpovi se priprema da ga koristi…",
    steps: "Šta Hermes radi",
    passed: "To više nije moguće.",
    restarting: "Novi Hermes je instaliran. Helpovi se restartuje da bi počeo da ga koristi…",
    restartingVersion:
      "Hermes {{version}} je instaliran. Helpovi se restartuje da bi počeo da ga koristi…",
    done: "Novi Hermes je spreman, a vaši Botovi su ponovo dostupni.",
    doneVersion: "Hermes {{version}} je spreman, a vaši Botovi su ponovo dostupni.",
    note: "Hermes vam je ostavio još jednu stvar da uradite:",
    notReached:
      "Hermes je ažuriran, ali Helpovi još nema vezu sa njim. Popravite vezu da bi ponovo radio.",
    failed: "Ažuriranje nije završeno. Ako neki Bot ne odgovara, popravite vezu.",
    refused: "Hermes nije pokrenuo ažuriranje.",
    lost: "Helpovi više ne vidi kako ažuriranje teče. Proverite ponovo za koji trenutak, a ako neki Bot ne odgovara, popravite vezu.",
    cancelled: "Ažuriranje je otkazano. Ništa nije promenjeno.",
    notInstalled:
      "Ovaj server ne radi iz instalacije koju Helpovi može da ažurira, pa se Hermes ažurira tamo gde je instaliran.",
    elsewhere:
      "Ovaj Hermes se ne ažurira odavde, nego zajedno sa onim što ga pokreće, na primer sa slikom kontejnera.",
    hermesSays: "Šta kaže Hermes",
  },
  whatsNew: {
    title: "Šta je novo",
    heading: "Šta donosi Helpovi {{version}}",
    intro: "Helpovi je ažuriran. Evo šta donosi.",
    row: "Šta je novo",
    rowHint: "Šta donosi ova verzija Helpovija",
    done: "Važi",
    open: "Otvori",
    notes: {
      restingFaces: {
        title: "Manje posla za vaš telefon",
        body: "Lice Bota sada miruje kad se ništa ne dešava, pa aplikacija na telefonu manje radi dok je razgovor otvoren.",
      },
      appLockTime: {
        title: "Izaberite kada se aplikacija na telefonu zaključava",
        body: "Kad je zaključavanje aplikacije uključeno, kratak pogled na drugu aplikaciju više ne traži potvrdu ko ste. Vi birate koliko dugo možete biti odsutni.",
      },
      accessAtHome: {
        title: "Daljinski pristup je bezbednije menjati",
        body: "Sada se menja samo na računaru na kom radi Helpovi, pa niko greškom ne prekida vezu sopstvenog telefona.",
      },
      quietUpdates: {
        title: "Ažuriranja se instaliraju sama",
        body: "Nove verzije se sada instaliraju kad niko ne koristi Helpovi i nijedan Bot ne radi. Ne morate ništa da radite. Vlasnik može to da isključi.",
      },
      worksLocally: {
        title: "Bez prekida na računaru na kom radi Helpovi",
        body: "Aplikaciji na tom računaru više nije potrebna spoljna veza. U pregledaču tamo istu stranicu otvarate bez nje, jednim klikom.",
      },
      everyDevice: {
        title: "Obaveštenja stižu na sve vaše uređaje",
        body: "Telefon, pregledači i aplikacija za računar sada istovremeno dobijaju iste vesti. Ako obaveštenje ne stigne, Helpovi ga šalje ponovo.",
      },
      findSettings: {
        title: "Pronađite svako podešavanje",
        body: "Podešavanja su u tri grupe, a pretraga iznad njih otvara baš ono koje tražite, tačno na njegovom mestu.",
      },
      keptForms: {
        title: "Započeti tekst ostaje",
        body: "Zatvorite novi zadatak, rutinu ili komentar na pola i dočekaće vas kad se vratite, sve dok je aplikacija otvorena.",
      },
      openSource: {
        title: "Helpovi je otvorenog koda",
        body: "Helpovi sada ima licencu Apache 2.0, pa možete da ga koristite, menjate i delite, i u svojoj firmi.",
      },
      remoteBack: {
        title: "Daljinski pristup se sam vraća",
        body: "Ako veza preko koje se Helpovi otvara sa drugih mesta stane, sama se ponovo pokreće. Vraća je i popravka.",
      },
      assistantsDoAll: {
        title: "Vaš AI asistent može sve što i vi",
        body: "ChatGPT, Claude i drugi asistenti koje povežete sada znaju kako se ovde radi i mogu sve što i vi, uključujući fajlove i podešavanja.",
      },
      loginsFile: {
        title: "Dodajte više prijava odjednom",
        body: "Izvezite lozinke iz pregledača i izaberite fajl na stranici „Lozinke“ tog Bota. Vi birate koje će podatke za prijavu Bot dobiti.",
      },
      fasterChat: {
        title: "Brže u ćaskanju",
        body: "Odgovorite na pitanje Bota brojem izabranog odgovora, vratite ranije poruke strelicom nagore i napišite „stani“ da prekinete odgovor.",
      },
      lastDay: {
        title: "Rutine mogu same da se završe",
        body: "Zadajte rutini poslednji dan i posle njega se više neće pokretati.",
      },
      safeReturn: {
        title: "Starije kopije rade, a povratak je bezbedniji",
        body: "Helpovi sada vraća i rezervne kopije iz ranijih verzija, a povratak na prethodnu verziju može da vrati i vaše sačuvane podatke.",
      },
      updateReady: {
        title: "Ažuriranja se pripremaju u pozadini",
        body: "Od sledećeg ažuriranja Helpovi preuzima i proverava novu verziju pre nego što je instalirate, pa ćete kraće čekati.",
      },
      ownModel: {
        title: "Glavni Bot zadržava svoj model",
        body: "Kad glavnom Botu izaberete model, ostaje na njemu čak i ako promenite podrazumevani model ostalih Botova.",
      },
      saferConnections: {
        title: "Bezbednosni propust je uklonjen",
        body: "Zbog tog propusta bi neko sa interneta mogao da zaustavi Helpovi. Ova verzija ga uklanja, a vi ne morate ništa da uradite.",
      },
      oneYes: {
        title: "Jedno „da“ za sav posao",
        body: "Uz potpun pristup za radni prostor, Botovi šalju poruke, menjaju zapise i kupuju u okviru vašeg limita, bez novog pitanja. Dajete ga jednom u ovlašćenjima Botova.",
      },
      findsAndSettles: {
        title: "Glavni Bot preuzima ono što nađe",
        body: "Uz potpun pristup tri puta dnevno pregleda vaše povezane naloge, rešava ono što treba i javlja vam u ćaskanju.",
      },
      untilDone: {
        title: "Botovi nastavljaju dok ne završe",
        body: "U poslu sa više koraka Bot sam nastavlja dok sve ne bude gotovo. Više ne morate da pišete „nastavi“.",
      },
      wholeLists: {
        title: "Duge liste odjednom",
        body: "Bot može da odgovori, izmeni ili napiše nešto za svaki red duge liste i nijedan red ne radi dvaput.",
      },
      outsideAssistants: {
        title: "Helpovi iz ChatGPT-a ili Claude-a",
        body: "Povežite AI asistenta koji već koristite. Radi ovde sa vašim pravima, a vezu možete da prekinete bilo kada.",
      },
      freshChat: {
        title: "Počnite ćaskanje ispočetka",
        body: "Napišite /new da ostavite ranije poruke iza sebe. I dalje možete da ih čitate, a Bot zadržava memoriju, pravila i veštine.",
      },
      workspaceComputers: {
        title: "Botovi rade samo na računarima radnog prostora",
        body: "Potpuno koriste računare na kojima radi Helpovi i nikada ne rade na vašem telefonu ili računaru. Sa njih pišete i vidite rezultate.",
      },
      mainBotEquips: {
        title: "Glavni Bot oprema ostale Botove",
        body: "Daje im alatke i dozvole koje im trebaju za rad a da vas ne pita, a posle vam javi. Ako želite sami da odlučujete, snizite nivo glavnog Bota na njegovoj stranici.",
      },
      botPlugins: {
        title: "Pronađite dodatke za svoje Botove",
        body: "Razgledajte nove alatke na jednoj stranici i dajte ih svim Botovima ili samo izabranima.",
      },
      routineSkill: {
        title: "Rutine prate zapisane korake",
        body: "Bot može da zapiše kako se radi i proverava posao koji se ponavlja. Svako pokretanje ga prati, a rezultat se po njemu proverava.",
      },
      workAsApp: {
        title: "Aplikacija za posao koji traje",
        body: "Za porudžbine, proizvode ili klijente koje prati nedeljama, Bot može da napravi aplikaciju koja čuva istoriju. U početku je vidite samo vi.",
      },
      betterWay: {
        title: "Botovi primećuju kada se vrte u krug",
        body: "Usred dugog posla Bot zastane i zapita se da li postoji bolji način.",
      },
      shorterRules: {
        title: "Pravila ostaju kratka",
        body: "Kada je memorija uključena, Bot za memoriju noću zajednička pravila zapisuje sa manje reči. Istorija promena čuva sve ranije tekstove.",
      },
      newName: {
        title: "Novogent se sada zove Helpovi",
        body: "Promenio se samo naziv. Vaši Botovi, ćaskanja, fajlovi i podešavanja su isti. Na telefon instalirajte aplikaciju Helpovi i prijavite se ponovo.",
      },
      botsAfterRestart: {
        title: "Botovi se vraćaju posle restartovanja",
        body: "Restartovanje ili ažuriranje sistema na računaru moglo je da ostavi sve Botove nedostupnim. Sada vaši Botovi ostaju povezani.",
      },
      nextStep: {
        title: "Cilj koji zaostaje dobija sledeći korak",
        body: "Bot odgovoran za cilj traži posao koji ga pomera napred ili pita vas. Cilj možete da preuzmete u bilo kom trenutku.",
      },
      secondLook: {
        title: "Važan posao se gleda dvaput",
        body: "Drugi Bot proverava brojke po kojima ljudi odlučuju i imejlove koji izlaze iz firme pre nego što zadatak bude završen. Proveru možete da uklonite sa zadatka.",
      },
      leftToBot: {
        title: "Prestanite da odgovarate na isto pitanje",
        body: "Posle pet običnih „da“ na istu vrstu pitanja, stranica „Za vas“ nudi da to 90 dana prepustite Botu.",
      },
      undoInChat: {
        title: "Opozovite izmenu fajla u ćaskanju",
        body: "Dugme „Opozovi“ je sada uz odgovor koji je promenio fajl ili stranicu.",
      },
      asksLess: {
        title: "Pogledajte da li vas Botovi manje pitaju",
        body: "Iz nedelje u nedelju pratite koliko je pitanja Bot postavio i koliko mu je posla vraćeno.",
      },
      phoneCatchesUp: {
        title: "Aplikacija na telefonu može više",
        body: "Sa telefona planirajte kartice, pokrećite rutine na događaje, upravljajte ljudima, imejlom i memorijom i komentarišite fajlove.",
      },
      ownersRead: {
        title: "Vlasnici mogu da čitaju svako ćaskanje",
        body: "Vlasnik može da otvori ono što ljudi pišu sa Botovima i u grupama i samo da čita. Članovi i dalje vide samo svoja ćaskanja i ona podeljena sa njima.",
      },
      quietTopics: {
        title: "Tihe teme se same sklanjaju",
        body: "Tema u koju niko nije pisao 30 dana prelazi u arhivu. Zakačene teme i one sa otvorenim poslom ostaju. Pišite u arhiviranoj i vraća se.",
      },
      botMail: {
        title: "Prosledite poštu Botu",
        body: "Vlasnik na stranici Bota poveže poštansko sanduče sa njim. Zatim mu prosledite ono na čemu treba da radi. Jednom potvrdite adrese sa kojih pišete.",
      },
      meetingNotes: {
        title: "Neka Bot vodi beleške u pozivu",
        body: "Pošaljite Bota na Google Meet poziv sa njegove stranice. Posle pročitajte sažetak i odluke i stavite zadatke na tablu.",
      },
      fileVersions: {
        title: "Vratite se na raniji fajl",
        body: "Kad Bot ponovo preda fajl, ranije verzije ostaju. Otvorite fajl da ih uporedite ili vratite neku.",
      },
      mailStyle: {
        title: "Botovi mogu da pišu poštu kao vi",
        body: "Izaberite imejlove koje ste poslali i vaši Botovi uče kako pozdravljate, odgovarate i završavate. Vi odlučujete šta od toga zadržavaju.",
      },
      nameThings: {
        title: "Pokažite na temu, zadatak ili fajl sa @",
        body: "Unesite @ u ćaskanju sa Botom i izaberite ono na šta mislite. Bot tada čita baš to.",
      },
      decideAlone: {
        title: "Izaberite koliko Botovi odlučuju sami",
        body: "Postavite „Uz savetovanje“, „Standardno“ ili „Samostalno“ za celu firmu, tim ili jednog Bota. Poruke ljudima van radnog prostora od Bota uz savetovanje čekaju vas kao nacrti.",
      },
      sendsOutside: {
        title: "Botovi sada pišu ljudima van radnog prostora",
        body: "Kad neko iz firme stoji iza posla, poruka Bota se šalje i beleži na stranici „Odluke“. Posao koji je pokrenula poruka spolja i dalje čeka kao nacrt. Vlasnik može sve poruke da zadrži pod „Ovlašćenja Botova“.",
      },
      peopleRights: {
        title: "Dajte ljudima tačno ono što im treba",
        body: "Vlasnici dopiru do svakog Bota. Članu se može dozvoliti da pravi Botove, koristi radni folder, postavlja budžete ili poziva ljude, svako posebno.",
      },
      freshData: {
        title: "Zastareli podaci više ne prolaze neprimećeno",
        body: "Navedite podatke na koje se firma oslanja, Bota koji ih održava i koliko smeju da zastare. Kad zastare, taj Bot dobija zadatak da ih osveži.",
      },
      routineChecked: {
        title: "Bot može da proverava rezultate rutine",
        body: "Izaberite Bota koji čita svaki rezultat rutine i traži ispravke. Posle dve ispravke odlučuje čovek. Rutina koja ne uspe ide Botu iznad.",
      },
      signInCode: {
        title: "Kôd posle lozinke",
        body: "Dodajte aplikaciju za potvrdu identiteta pod „Prijava i bezbednost“. Prijava lozinkom tada traži i njen kôd.",
      },
      ownLayout: {
        title: "Uredite ćaskanje po svom",
        body: "Sakrijte obe bočne trake, zakačite ćaskanja na vrh liste i izaberite koliko široko idu poruke. Ostali uređaji vas prate.",
      },
      menuBarPanel: {
        title: "Vaši Botovi u traci menija na Mac-u",
        body: "Ikona aplikacije za računar u traci menija otvara panel sa vašim radnim prostorima, njihovim Botovima i brzim ćaskanjem.",
      },
      makingBot: {
        title: "Pratite kako se novi Bot priprema",
        body: "Dok Hermes podešava novog Bota, na njegovoj stranici se vidi svaki završen korak. Možete i da odete, Bot će svejedno biti napravljen.",
      },
      languageLook: {
        title: "Vaš jezik i izgled od samog početka",
        body: "Ko prvi put otvori Helpovi, najpre bira jezik i izgled za svoj uređaj. Ponuđen je jezik uređaja, a ako ga nema, engleski.",
      },
      securityUpdates: {
        title: "Bezbednosna ažuriranja se instaliraju sama",
        body: "Helpovi sada sam instalira svoja bezbednosna ažuriranja i to javlja vlasniku. Kad to nije moguće, na primer u Docker-u, vlasnik dobija obaveštenje sa uputstvom šta da uradi. Automatsku instalaciju vlasnik može da isključi u Podešavanja > Server.",
      },
      botsCall: {
        title: "Botovi mogu da vas pozovu",
        body: "Bot može da vas pozove u Helpoviju kad to zatražite ili kad je nešto važno. Vi birate koji Botovi mogu da zovu i kada.",
      },
      setupInChat: {
        title: "Podešavanje u ćaskanju sa Botom",
        body: "Glavni Bot u ćaskanju vodi vlasnika kroz podešavanje i, kad dobije odobrenje, većinu posla uradi sam.",
      },
      designedCards: {
        title: "Lepše kartice od vaših Botova",
        body: "Ono što Bot nacrta u odgovoru sada stoji na kartici sa marginama, sopstvenim fontovima i ikonama. Botovi polaze od petnaest gotovih dizajna i saznaju kad je tekst bio nečitak ili je izašao van kartice.",
      },
      cardsEverywhere: {
        title: "Nacrtane kartice ne čekaju druge sajtove",
        body: "Kartica koju Bot nacrta više ne čeka fontove ni stilove sa drugog sajta, a vidi se i kad Helpovi otvorite na adresi bez https.",
      },
      repliesStay: {
        title: "Odgovori ostaju na svom mestu",
        body: "Odgovor, ili stranica koju ste iz njega otvorili preko celog ekrana, više se ne zatvara i ne nestaje na trenutak kad odmah zatim počne sledeći odgovor Bota.",
      },
      onAMac: {
        title: "Isprobano na Mac-u",
        body: "Helpovi je sada isproban i na Mac-u sa Apple čipom: aplikacija za računar, server u pozadini, ažuriranja i Cloudflare Tunnel.",
      },
      pullToRefresh: {
        title: "Povucite da osvežite na telefonu",
        body: "U aplikaciji dodatoj na početni ekran telefona povucite stranicu nadole sa samog vrha i ponovo će se učitati u najnovijoj verziji.",
      },
      pagesAfterUpdate: {
        title: "Stranice rade i posle ažuriranja",
        body: "Stranica koja je ostala otvorena od pre ažuriranja sama učitava novu verziju, umesto da stane na grešci.",
      },
      memoryCap: {
        title: "Memorija radi sa više modela",
        body: "Memorija sada od svakog modela traži odgovor onako kako taj model očekuje, pa i modeli kao što je DeepSeek mogu da izdvoje ono što vredi zapamtiti iz ćaskanja.",
      },
      notePlaces: {
        title: "Obaveštenja vode na pravo mesto",
        body: "Obaveštenje o odgovoru Bota otvara ćaskanje baš na tom odgovoru, i u aplikaciji dodatoj na početni ekran telefona. Zahtev da preuzmete kontrolu nad računarom otvara taj zahtev.",
      },
      memoryFormat: {
        title: "Memorija uči sa više modela",
        body: "Model za memoriju koji ne prihvata traženi oblik odgovora sada odgovara bez njega, pa memorija čuva ono što sazna iz ćaskanja.",
      },
      liveChat: {
        title: "Odgovori koje pratite uživo",
        body: "Odgovor vidite dok ga Bot piše, i na telefonu. Izmenjena poruka se vidi odmah, a tekst iz koraka Bota može da se kopira.",
      },
      pauseAll: {
        title: "Pauziraj sve",
        body: "Jedan prekidač zadržava sve Botove: rutine i novi poslovi čekaju dok neko ne nastavi, a ono što je već u toku se završava.",
      },
      forYou: {
        title: "„Za vas“ kao lista",
        body: "Sve što vas čeka je na jednoj listi, najnovije prvo. Svaka stavka se otvara pored liste, tu odgovarate i tu možete da opozovete odgovor.",
      },
      views: {
        title: "Prikazi za podatke Bota",
        body: "Botovi u odgovorima mogu ponovo da koriste sačuvan prikaz za rezultate. Na stranici „Prikazi“ možete da vidite ili uklonite prikaze iz svog radnog prostora.",
      },
      calls: {
        title: "Bot vas u pozivu sluša uživo",
        body: "Bot vas u pozivu čuje dok govorite, odgovara na vašem jeziku i počinje da govori dok se ostatak zvuka još priprema.",
      },
      planBudget: {
        title: "Koliko je ostalo od pretplate",
        body: "Za Bota koji troši iz pretplate na stranici „Budžet“ piše koliko je od nje ostalo.",
      },
      restoreBackup: {
        title: "Vraćanje iz kopije u aplikaciji",
        body: "Vi ili Bot možete da vratite radni prostor na stranici „Rezervne kopije“.",
      },
      usageHistory: {
        title: "Istorija korišćenja",
        body: "Koliko su Botovi koštali i koliko su tokena potrošili, po usluzi, modelu i Botu, za 7, 30 ili 90 dana.",
      },
      pageLinks: {
        title: "Linkovi ka pravoj stranici",
        body: "Kad vas Bot uputi na neko podešavanje, link otvara tu stranicu u aplikaciji, a kad stoji sam, vidi se kao kartica.",
      },
      reviews: {
        title: "Pregledajte predloge Bota jedan po jedan",
        body: "Svaki predlog možete da odobrite, izmenite uz napomenu ili preskočite, a zatim ih sve pošaljete zajedno.",
      },
      tasksLine: {
        title: "Otvoreni zadaci Bota iznad ćaskanja",
        body: "Red iznad polja za poruku pokazuje šta Bot još treba da uradi, a svaki zadatak se odatle otvara.",
      },
      learning: {
        title: "Izaberite kako Bot uči",
        body: "Na stranici memorije svakog Bota uključite ili isključite samostalno učenje, ili tražite da pita pre nego što nešto zapamti.",
      },
      filePanel: {
        title: "Fajlovi se otvaraju pored ćaskanja",
        body: "Fajl koji vam Bot preda otvara se na bočnom panelu, pa ga čitate bez napuštanja ćaskanja.",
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
    chats: "Gde su vaša ćaskanja",
    chatsLine: "U Hermesu na ovom serveru.",
    license: "Licenca",
    licenseLine: "Apache License 2.0. Helpovi je besplatan i otvorenog koda, i za firme.",
    diagnostics: "Preuzmi dijagnostički fajl",
    diagnosticsPreparing: "Priprema se…",
    diagnosticsFooter:
      "Verzije i podešavanja za podršku. Za ključeve piše samo da li su podešeni, a poruka, memorije i fajlova nema. Ništa se nikuda ne šalje.",
    diagnosticsFailed: "Dijagnostički fajl nije pripremljen. Pokušajte ponovo.",
  },
};
