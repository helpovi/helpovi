import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "Postavke",
  loadError: "Poslužitelj trenutačno nije dostupan. Provjerite radi li pa pokušajte ponovno.",
  hermesOffline: "Hermes trenutačno nije dostupan. Provjerite radi li pa pokušajte ponovno.",
  repair: {
    intro:
      "Popravak ponovno pronalazi Hermes, ažurira njegov gateway i provjerava vezu. Podaci radnog prostora ostaju kakvi jesu.",
    start: "Popravi vezu",
    running: "Popravljanje…",
    reason: "Hermes kaže",
    done: "Popravljeno. Helpovi je ponovno povezan s Hermesom.",
    restarting: "Popravljeno. Helpovi se ponovno pokreće…",
    notDone:
      "Helpovi se i dalje ne može povezati s Hermesom. Razlog je u posljednjim koracima iznad.",
    failed: "Popravak se prekinuo prije kraja. Pokušajte ponovno.",
    notInstalled: "Ovaj poslužitelj ne radi iz instalacije koju Helpovi može popraviti.",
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
    notifications: "Obavijesti",
    security: "Sigurnost",
    assistants: "AI asistenti",
    remoteAccess: "Udaljeni pristup",
    backups: "Sigurnosne kopije",
    memory: "Memorija",
    server: "Poslužitelj",
    changes: "Povijest promjena",
    deleted: "Izbrisano",
    about: "O aplikaciji",
  },
  groups: {
    you: "Vi",
    workspace: "Radni prostor i Botovi",
    server: "Poslužitelj i pristup",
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
    quiet: "Tiho {{start}}–{{end}}",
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
    nameHint: "Prikazuje se uz ikonu radnog prostora, u izbornicima i na stranici „Radni prostor”.",
    nameFailed: "Naziv nije spremljen. Pokušajte ponovno.",
    saveName: "Spremi naziv",
    timeZone: "Vremenska zona",
    timeZoneNote:
      "Po njoj rade nove rutine i tjedna izvješća. Postojeće rutine zadržavaju svoju zonu.",
    timeZoneFailed: "Vremenska zona nije spremljena. Pokušajte ponovno.",
    contents: "U ovom radnom prostoru",
    teams: "Timovi",
    budget: "Proračun",
    monthlyLimit: "Mjesečni limit",
    noLimit: "Nema",
    spent: "Potrošeno ovaj mjesec",
    spentShare: "{{spent}} · {{share}} %",
  },
  rows: {
    models: "Modeli",
    modelsNone: "Još ih nema",
    bots: "Botovi",
    people: "Ljudi",
    transfer: "Premještanje i predaja",
    backupsOn: "Uključene",
    backupsOff: "Isključene",
  },
  chat: {
    title: "Razgovor",
    steps: "Prikazuj korake dok Bot radi",
    stepsNote: "Kad je isključeno, vidi se samo posljednji korak. Dodirnite ga za prikaz svih.",
    lookout: "Usputne napomene dok Bot radi",
    lookoutNote:
      "Kad Bot za vas obavi dulji posao, kratka provjera razgovora može vas upozoriti na nešto što ne biste htjeli propustiti. Za nju se koristi model tog Bota.",
    suggest: "Predloži moju sljedeću poruku",
    suggestNote:
      "Nakon odgovora prazno polje za poruku pokazuje što biste mogli sljedeće pitati. Šalje se tek kad vi pošaljete. Svaki je prijedlog još jedan kratak zahtjev Botovu modelu i malo stoji.",
  },
  appearance: {
    title: "Izgled",
    theme: "Tema",
    system: "Sustav",
    light: "Svijetla",
    dark: "Tamna",
    sample: "A",
    textSize: "Veličina teksta",
    small: "Manji tekst",
    default: "Zadana veličina teksta",
    large: "Veći tekst",
    larger: "Još veći tekst",
    largest: "Najveći tekst",
    note: "Sprema se uz vaš račun pa je izgled isti na svakom uređaju na kojem se prijavite.",
    columnsNote: "Na zaslonu ostaje samo stranica. Vratite ih tipkama {{keys}}",
    companyColour: "Boja radnog prostora",
    companyColourNote:
      "Ikona na vrhu izbornika svima je u ovoj boji. Odaberite boju po kojoj ćete lako razlikovati svoje radne prostore.",
    companyColourFailed: "Boja nije promijenjena. Pokušajte ponovno.",
    companyLogo: "Logotip radnog prostora",
    companyLogoNote:
      "Svi ga vide na lijevoj strani širokog zaslona, na kartici preglednika i na popisu radnih prostora u aplikaciji za računalo.",
    companyLogoFailed: "Logotip nije promijenjen. Pokušajte ponovno.",
  },
  picture: {
    choose: "Odaberi sliku",
    change: "Promijeni",
    remove: "Ukloni",
    unreadable:
      "Helpovi ne može otvoriti tu datoteku kao sliku. Odaberite PNG, JPEG, WebP ili SVG.",
  },
  profile: {
    title: "Profil",
    picture: "Vaša slika",
    pictureNote: "Svi u ovom radnom prostoru vide je uz vaše ime.",
    pictureFailed: "Slika nije promijenjena. Pokušajte ponovno.",
    name: "Ime",
    nameHint: "Ime koje ljudi vide u ovom radnom prostoru.",
    nameEmpty: "Upišite ime.",
    nameFailed: "Ime nije promijenjeno. Pokušajte ponovno.",
    save: "Spremi",
    email: "E-pošta",
  },
  language: {
    title: "Jezik",
    beta: "{{name}} (beta)",
  },
  timeZone: {
    title: "Vremenska zona",
    note: "Sva se vremena prikazuju i postavljaju u ovoj zoni.",
    device: "Automatski ({{zone}})",
    server: "Vrijeme na poslužitelju",
    company: "Vrijeme radnog prostora",
  },
  signOut: "Odjavi se",
  signingOut: "Odjava…",
  signOutFailed: "Odjava nije uspjela. Provjerite vezu pa pokušajte ponovno.",
  backups: {
    title: "Sigurnosne kopije",
    intro:
      "Helpovi prema vašem rasporedu izrađuje sigurnosnu kopiju zapisa, računa, radne mape i memorije radnog prostora. U kopiju ulaze i Botovi, razgovori i rutine sa svakog povezanog računala.",
    unavailable:
      "Ovaj poslužitelj radi bez instalacijske mape pa ne izrađuje sigurnosne kopije. Zaustavite Helpovi i sami kopirajte njegovu mapu s podacima.",
    unavailableRestore:
      "Za povratak na ranije stanje zaustavite Helpovi, vratite mapu s podacima iz vlastite kopije i ponovno ga pokrenite.",
    off: {
      title: "Redovito izrađujte sigurnosne kopije radnog prostora",
      body: "Svaka je kopija šifrirana ključem za oporavak koji čuvate samo vi. Bez njega kopiju ne može otvoriti nitko, pa ni Helpovi.",
      start: "Uključi sigurnosne kopije",
      bodyKept:
        "Sigurnosne kopije i dalje koriste ključ za oporavak koji ste već spremili. Ako ga više nemate, izradite novi.",
      resume: "Uključi sa spremljenim ključem",
    },
    key: {
      title: "Vaš ključ za oporavak",
      body: "Spremite ga u upravitelj lozinki ili ga ispišite i čuvajte na sigurnom. Otvara svaku kopiju izrađenu od sada. Helpovi ga ne čuva i ne može ga ponovno prikazati.",
      replacing: "Ranije kopije i dalje otvara samo stari ključ. Čuvajte ga dok te kopije postoje.",
      copy: "Kopiraj",
      copied: "Kopirano",
      save: "Spremi kao datoteku",
      fileName: "helpovi-kljuc-za-oporavak.txt",
      fileText:
        "# Helpovi: ključ za oporavak\n# Otvara sigurnosne kopije izrađene ovim ključem: helpovi restore --key-file <ova datoteka> ili age -d -i <ova datoteka>.\n{{key}}\n",
      saved: "Ključ za oporavak je spremljen",
      turnOn: "Uključi sigurnosne kopije",
      useNew: "Koristi novi ključ",
      cancel: "Odustani",
      failed: "Ključ nije izrađen. Pokušajte ponovno.",
      gone: "Nakon ovog ključa za oporavak izrađen je drugi pa sigurnosne kopije ne koriste ovaj. Izradite novi ključ i spremite ga.",
    },
    status: {
      title: "Stanje",
      last: "Posljednja kopija",
      never: "Još je nema",
      next: "Sljedeća kopija",
      soon: "Za nekoliko minuta",
      running: "Izrada kopije",
      now: "Izradi kopiju sada",
      failed: "Posljednja kopija nije uspjela",
    },
    steps: {
      hermes: "Kopiranje Botova",
      database: "Kopiranje zapisa Helpovija",
      memory: "Kopiranje memorije",
      archive: "Šifriranje kopije",
      folder: "Kopiranje u mapu",
      s3: "Prijenos u pohranu",
    },
    problems: {
      off: "Sigurnosne kopije još nemaju ključ za oporavak.",
      notInstalled: "Ovaj poslužitelj ne izrađuje sigurnosne kopije.",
      busy: "U tijeku je druga izrada kopije ili vraćanje. Pokušajte ponovno kad završi.",
      changed:
        "Botovi su radili dok se izrađivala sigurnosna kopija, pa kopija nije zadržana. Pokušajte ponovno kad završe.",
      hermes: "Hermes nije uspio izraditi svoju kopiju. Provjerite radi li pa pokušajte ponovno.",
      database: "Zapisi Helpovija nisu se mogli pročitati.",
      archive:
        "Kopija se nije mogla zapisati. Provjerite koliko je slobodnog prostora na disku poslužitelja.",
    },
    missingMachines:
      "U posljednjoj kopiji nedostaju podaci s barem jednog uparenog računala. Prije vraćanja radnog prostora ponovno povežite računala i izradite novu kopiju.",
    missingMemory:
      "Baza podataka memorije nije u posljednjoj kopiji jer usluga memorije nije radila. Više piše na stranici Postavke > Memorija.",
    missingHermesFiles:
      "Hermes je iz posljednje kopije izostavio nekoliko datoteka. Sve ostalo je u njoj.",
    missingMemoryElsewhere:
      "Memorija radi kao zasebna usluga koju Helpovi odavde ne može kopirati, pa njezina baza podataka nije u kopiji. Izradite njezinu kopiju ondje gdje radi. Vraćanje je ne dira.",
    sameVolume:
      "Helpovi radi u spremniku, a ove su kopije u istom volumenu kao radni prostor. Ako se taj volumen izgubi, gube se i one. Niže postavite kopiranje u S3 pohranu ili preuzmite kopiju i čuvajte je drugdje.",
    leftOut: {
      title: "Nije u sigurnosnoj kopiji",
      signIns:
        "Stranice na koje su Botovi prijavljeni u svom pregledniku. Nakon vraćanja ponovno ih prijavite.",
      downloads:
        "Ono što alati Botova mogu ponovno preuzeti, na primjer lokalni modeli, programi i predmemorije. Prvo korištenje nakon vraćanja traje dulje.",
      memory: "Baza podataka usluge memorije koju Helpovi sam ne pokreće.",
    },
    folderFailed: "Posljednja kopija nije kopirana u mapu.",
    s3Failed: "Posljednja kopija nije prenesena u pohranu.",
    kept: {
      title: "Na poslužitelju",
      footer_one:
        "Mapa na poslužitelju: {{location}}. Na svakom se mjestu čuva {{count}} najnovija kopija.",
      footer_few:
        "Mapa na poslužitelju: {{location}}. Na svakom se mjestu čuvaju {{count}} najnovije kopije.",
      footer_other:
        "Mapa na poslužitelju: {{location}}. Na svakom se mjestu čuva {{count}} najnovijih kopija.",
      incomplete: "Nepotpuna kopija",
      memory: "s memorijom",
      beforeRestore: "izrađena prije vraćanja",
      download: "Preuzmi kopiju: {{date}}",
      none: "Prva će se kopija pojaviti ovdje kad bude gotova.",
    },
    schedule: {
      title: "Kada",
      shortcuts: "Prečaci",
      nightly: "Svake noći u 04:00",
      sixHours: "Svakih 6 sati",
      hourly: "Svaki sat",
      weekly: "Nedjeljom u 04:00",
      custom: "Prilagođeno",
      clock: "Po vremenu na poslužitelju ({{zone}}).",
      label: "Cron izraz",
      hint: "Minuta, sat, dan u mjesecu, mjesec i dan u tjednu, po vremenu na poslužitelju ({{zone}}).",
      next: "Sljedeće: {{runs}}.",
      invalid:
        "Po tom se rasporedu ništa ne bi pokrenulo. Upišite pet polja, npr. 0 4 * * * za svaku noć u 04:00.",
      save: "Spremi",
      footer:
        "Ako je poslužitelj bio isključen, propuštena se kopija izrađuje čim se ponovno uključi. Kopiju možete izraditi i kad god želite, gumbom „Izradi kopiju sada”.",
    },
    keep: {
      title: "Čuvanje",
      label: "Broj kopija na svakom mjestu",
      roomLabel: "Najviše prostora na svakom mjestu, u GB",
      roomHint:
        "Ostavite prazno ako ne želite ograničenje. Prvo se brišu najstarije, a najnovija ostaje i kad je veća.",
      roomInvalid: "Upišite cijeli broj gigabajta ili ostavite prazno.",
      hint: "Kad se izradi nova, najstarija se briše.",
      invalid: "Upišite cijeli broj od 1 do {{max}}.",
      save: "Spremi",
    },
    folder: {
      title: "Kopiranje u mapu",
      footer:
        "Mapa na računalu na kojem radi poslužitelj, npr. mapa na drugom disku ili ona koju prenosi aplikacija za sinkronizaciju. Svaka se kopija sprema i u nju.",
      label: "Mapa",
      hint: "Puna putanja postojeće mape, npr. /mnt/backup/helpovi",
      none: "Nema",
      save: "Spremi",
      remove: "Prestani kopirati",
      unwritable:
        "Helpovi ne može pisati u ovu mapu. Provjerite postoji li i smije li poslužitelj pisati u nju.",
    },
    s3: {
      title: "Kopiranje u S3 pohranu",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2 ili bilo koja pohrana sa S3 API-jem. Svaka se kopija šifrirana prenosi i onamo.",
      endpoint: "Adresa usluge",
      endpointHint:
        "Npr. https://<account>.r2.cloudflarestorage.com ili https://s3.eu-central-1.amazonaws.com",
      region: "Regija",
      regionHint: "auto za Cloudflare R2",
      bucket: "Bucket",
      prefix: "Mapa u bucketu",
      prefixHint: "Nije obvezno, završava znakom /, npr. helpovi/",
      accessKeyId: "Access key ID",
      secretAccessKey: "Secret access key",
      secretKept: "Ostavite prazno ako želite zadržati spremljeni",
      save: "Provjeri i spremi",
      remove: "Prestani prenositi",
      refused: "Pohrana je odbila ključeve ({{code}}). Provjerite bucket i prava ključa.",
      unreachable: "Pohrana nije dostupna. Provjerite adresu usluge.",
      needsSecret: "Upišite Secret access key.",
    },
    recovery: {
      title: "Ključ za oporavak",
      newKey: "Izradi novi ključ za oporavak",
      newKeyHint: "Ako je stari možda vidio netko drugi",
    },
    turnOff: "Isključi sigurnosne kopije",
    turnedOff: "Sigurnosne kopije su isključene",
    undo: "Poništi",
    saved: "Postavke sigurnosnih kopija su spremljene",
    row: {
      failed: "Posljednja kopija nije uspjela",
      copyFailed: "Posljednje kopiranje nije uspjelo",
    },
    tell: {
      title: "Sigurnosne kopije se ne izrađuju",
      copyTitle: "Sigurnosne kopije se ne kopiraju",
      body: "{{why}} Helpovi će pokušati ponovno u sljedeće zakazano vrijeme. Što je potrebno, piše na stranici [Postavke > Sigurnosne kopije](/settings/backups).",
    },
    restore: {
      title: "Vraćanje",
      footer:
        "Helpovi prije vraćanja izrađuje kopiju ovog poslužitelja pa sve možete poništiti. Vraćanje zamjenjuje podatke radnog prostora i odjavljuje sve ljude. Ako je nekome nakon te kopije oduzet Bot, neće ga dobiti natrag. Na novom računalu isprva samo vlasnici zadržavaju svoje Botove. Svima ih možete vratiti odjednom na stranici „Struktura tima”, poništavanjem pod „Nedavne promjene strukture”.",
      pairing:
        "Na svakom uparenom računalu otvorite aplikaciju Helpovi za računalo. Upotrijebite arhivu tog računala iz vraćene kopije i novi kod za uparivanje iz radnog prostora.",
      start: "Vrati sigurnosnu kopiju",
      startHint: "S poslužitelja, iz mape, iz pohrane ili iz datoteke na ovom uređaju",
      container:
        "Helpovi ovdje radi u spremniku. Vraćanje zaustavlja spremnik i postavlja kopiju kad se ponovno pokrene. Docker i Coolify pokreću ga sami, osim ako je pravilo ponovnog pokretanja isključeno. Tada ga pokrenite sami.",
      noService: {
        title: "Ovaj se poslužitelj ne može sam ponovno pokrenuti",
        body: "Helpovi se zaustavlja dok vraća kopiju, a ovdje ga nijedna usluga ne pokreće ponovno. Na računalu na kojem radi poslužitelj pokrenite helpovi restore s datotekom kopije.",
      },
      last: "Posljednje vraćanje",
      stages: {
        fetching: "Preuzimanje kopije iz pohrane",
        opening: "Otvaranje kopije",
        undoPoint: "Kopiranje sadašnjeg stanja, da se vraćanje može poništiti",
        stopping: "Zaustavljanje Helpovija i Botova",
        hermes: "Vraćanje Botova",
        database: "Vraćanje zapisa Helpovija",
        workspace: "Vraćanje radne mape",
        memory: "Vraćanje memorije",
        starting: "Ponovno pokretanje Helpovija",
      },
      restarting:
        "Helpovi je zaustavljen dok se kopija vraća. Kad se ponovno pokrene, ova će se stranica sama osvježiti.",
      done: "Poslužitelj je vraćen iz sigurnosne kopije ({{date}}).",
      undo: "Za poništavanje vratite kopiju izrađenu prije toga ({{backup}}) istim ključem za oporavak.",
      changedUndo:
        "Kopija je vraćena samo djelomično. Za povratak na prijašnje stanje vratite kopiju izrađenu prije toga ({{backup}}) istim ključem za oporavak.",
      hermesNote: "Hermes je izostavio neke datoteke.",
      hermesSays: "Hermes kaže",
      workspaceAside: "Dosadašnja radna mapa sada je na poslužitelju ovdje: {{folder}}.",
      memoryFailed: "Memorija nije vraćena. Što joj treba, piše na stranici Postavke > Memorija.",
      signIn:
        "Helpovi ponovno radi, s računima iz kopije. Prijavite se jednim od njih, s tadašnjom lozinkom, i pogledajte kako je vraćanje završilo.",
      signInAction: "Prijavi se",
      notBack:
        "Helpovi se još nije vratio. Ponovno učitajte ovu stranicu za nekoliko minuta. Ako ga i dalje nema, pokrenite Helpovi ili spremnik u kojem radi na računalu poslužitelja.",
      problems: {
        notInstalled: "Na ovom poslužitelju nema instalacije u koju bi se kopija vratila.",
        noService:
          "Nijedna usluga ne pokreće ovaj poslužitelj nakon vraćanja. Pokrenite helpovi restore na računalu na kojem radi poslužitelj.",
        busy: "U tijeku je izrada kopije ili drugo vraćanje. Pokušajte ponovno kad završi.",
        updating: "Hermes se ažurira. Vratite kopiju kad ažuriranje završi.",
        noFile: "Kopija više nije na istom mjestu. Odaberite je ponovno.",
        fetch:
          "Kopija nije preuzeta iz pohrane. Provjerite postavke pod „Kopiranje u S3 pohranu” pa pokušajte ponovno.",
        wrongKey: "Ovaj ključ za oporavak ne otvara tu kopiju.",
        notABackup: "Helpovi nije uspio provjeriti ovu kopiju. Odaberite drugu potpunu kopiju.",
        otherVersion:
          "Ovu je kopiju izradila novija verzija Helpovija ili Hermesa, pa ništa nije promijenjeno. Prvo ovdje ažurirajte Helpovi, a zatim vratite kopiju.",
        otherAccess:
          "Računi ili prava ovdje promijenili su se od ove kopije ili je ona iz drugog radnog prostora, pa ništa nije promijenjeno. Vratite je u novi, prazan Helpovi prije nego što itko ondje izradi račun.",
        undoPoint: "Kopija sadašnjeg stanja nije izrađena pa ništa nije vraćeno.",
        hermesRefused: "Hermes je odbio kopiju i ništa nije vratio. Ovaj Helpovi ostao je isti.",
        failed: "Vraćanje se prekinulo prije kraja.",
        lost: "Vraćanje je završilo, ali ne zna se kako.",
      },
      sheet: {
        title: "Vraćanje sigurnosne kopije",
        description:
          "Kopija koju odaberete zamijenit će podatke radnog prostora na ovom poslužitelju.",
        backup: "Kopija",
        choose: "Odaberite kopiju",
        loadFailed: "Popis kopija trenutačno se ne može učitati.",
        none: "Ovdje još nema sigurnosnih kopija. Prenesite jednu s ovog uređaja.",
        incomplete:
          "Za vraćanje radnog prostora treba potpuna kopija. Odaberite drugu ili prenesite datoteku.",
        unverified: "Neprovjerena",
        checkOnOpen:
          "Ova datoteka još nije provjerena. Helpovi će je provjeriti vašim ključem za oporavak prije nego što zamijeni ikakve podatke.",
        places: {
          here: "Na poslužitelju",
          folder: "U mapi",
          s3: "U pohrani",
        },
        unread: {
          folder:
            "Mapa u koju se kopije spremaju nije se mogla pročitati pa njezine kopije nisu na popisu.",
          s3: "Pohrana nije dostupna pa njezine kopije nisu na popisu.",
        },
        upload: "Prenesi datoteku kopije",
        uploading: "Prijenos: {{name}}, {{percent}}",
        uploaded: "S ovog uređaja: {{name}}",
        uploadFailed: "Prijenos je prekinut. Pokušajte ponovno.",
        uploadNoRoom:
          "Na disku poslužitelja nema mjesta za ovu kopiju. Oslobodite prostor pa pokušajte ponovno.",
        cancelUpload: "Otkaži prijenos",
        key: "Ključ za oporavak",
        keyHint:
          "Ključ koji ste spremili pri uključivanju sigurnosnih kopija. Počinje s AGE-SECRET-KEY-PQ-1.",
        warning:
          "Helpovi će izraditi kopiju sadašnjih podataka, zamijeniti ih i odjaviti sve ljude. Nakon ponovnog pokretanja prijavite se računom iz kopije.",
        run: "Vrati",
      },
    },
    moving: {
      title: "Selidba na drugo računalo",
      steps:
        "Izradite potpunu kopiju i isključite stari poslužitelj, da Botovi rade samo na jednom mjestu. Na novo računalo instalirajte istu verziju Helpovija. Prije nego što itko ondje izradi račun, pokrenite helpovi restore s datotekom kopije i svojim ključem za oporavak.",
    },
  },
  remoteAccess: {
    title: "Udaljeni pristup",
    intro:
      "Kako mobiteli i druga računala dolaze do ovog Helpovija, kod kuće, u uredu ili bilo gdje.",
    now: "Sada",
    alsoAt: "Otvara se i na: {{addresses}}.",
    reach: {
      checking: "Provjera otvara li se",
      open: "Otvara se",
      silent: "Ne otvara se",
      silentWith: {
        cloudflare:
          "Helpovi je pokušao ponovno pokrenuti tunel. Provjerite internetsku vezu ovog računala i domenu na svojem računu Cloudflare.",
        cloudflareToken:
          "Na nadzornoj ploči Cloudflarea provjerite je li tunel povezan i vodi li njegov javni naziv hosta na ovo računalo.",
        tailscale: "Provjerite je li Tailscale povezan na ovom računalu.",
        proxy: "Provjerite radi li proxy i prosljeđuje li ovu adresu Helpoviju.",
        local: "Otvara se samo na ovom računalu.",
        lan: "Otvara se samo na uređajima u istoj mreži.",
      },
      again: "Provjeri ponovno",
    },
    choose: "Promijenite način pristupa",
    kinds: {
      local: "Samo ovo računalo",
      lan: "Lokalna mreža",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel s tokenom",
      tailscale: "Tailscale",
      proxy: "Vlastita domena i reverse proxy",
    },
    hints: {
      local: "Otvara se samo na ovom računalu, na adresi {{address}}.",
      lan: "Uređaji na istoj mreži otvaraju {{address}}. Pristupni ključevi i obavijesti traže HTTPS pa se ondje prijavite lozinkom.",
      lanNone: "Ovo računalo nema adresu na lokalnoj mreži.",
      cloudflare:
        "Preporučeno za pristup s bilo kojeg mjesta: stalna https adresa na vašoj domeni, bez otvorenih portova. Treba vam Cloudflare račun na kojem je domena.",
      cloudflareToken:
        "Za tunel koji sami izradite na nadzornoj ploči Cloudflarea: ovdje zalijepite njegov token.",
      tailscaleReady:
        "Dok je Tailscale uključen, vaši uređaji u tailnetu otvaraju https://{{name}}.",
      tailscaleStopped: "Tailscale je instaliran na ovom računalu, ali nije povezan.",
      tailscaleMissing: "Tailscale nije instaliran na ovom računalu.",
      proxy: "Caddy, nginx ili drugi reverse proxy koji imate ispred ovog računala.",
    },
    hostname: "Adresa na vašoj domeni",
    hostnameHint:
      "Npr. helpovi.example.com, bez https://. Domena mora biti na vašem Cloudflare računu.",
    signedIn: "Ovo je računalo prijavljeno na Cloudflare.",
    signInFirst:
      "Cloudflare će prvo zatražiti prijavu: ovdje će se pojaviti poveznica, a vi odaberite domenu i potvrdite.",
    tokenSteps:
      "Na nadzornoj ploči Cloudflarea otvorite Zero Trust, Networks, Tunnels i izradite tunel (Cloudflared). Dodajte public hostname kojem je service http://127.0.0.1:{{port}}, a zatim kopirajte token iz naredbe za instalaciju koja se ondje prikaže: to je dugi tekst iza --token.",
    tokenStepsSocket:
      "Na nadzornoj ploči Cloudflarea otvorite Zero Trust, Networks, Tunnels i izradite tunel (Cloudflared). Dodajte public hostname kojem je service unix:{{socket}}, a zatim kopirajte token iz naredbe za instalaciju koja se ondje prikaže: to je dugi tekst iza --token.",
    token: "Token tunela",
    tokenHint: "Ostaje na ovom računalu i može ga čitati samo Helpovi.",
    proxyUrl: "Adresa koju ljudi otvaraju",
    proxyUrlHint: "Npr. https://helpovi.example.com.",
    remoteProxy: "Proxy radi na drugom računalu",
    remoteProxyHint: "Helpovi tada prima veze s mreže, a ne samo s ovog računala.",
    proxyAddress: "IP adresa računala s proxyjem",
    proxyAddressHint:
      "Npr. 192.168.1.10. Helpovi ograničava broj pokušaja prijave po posjetitelju, a podatak o tome tko dolazi prihvaća samo s ove adrese.",
    onlyThere:
      "Ovo se može promijeniti samo na računalu na kojem radi Helpovi jer bi promjena mogla prekinuti vezu ovog uređaja.",
    onlyThereHow:
      "Na tom računalu otvorite {{address}}. Na poslužitelju bez zaslona pokrenite helpovi connect.",
    leaving:
      "Mobiteli i druga računala nakon promjene neće moći otvoriti {{address}}. Umjesto toga otvarat će {{next}}.",
    leavingAll:
      "Mobiteli i druga računala nakon promjene neće moći otvoriti {{address}}. Helpovi će se tada otvarati samo na ovom računalu.",
    passkeys:
      "Pristupni ključ radi samo na adresi na kojoj je izrađen. Na novoj se adresi jednom prijavite lozinkom i ondje dodajte pristupni ključ.",
    apply: "Primijeni",
    applying: "Primjena…",
    stop: "Zaustavi",
    stopped: "Zaustavljeno. Ništa nije promijenjeno.",
    steps: {
      download: "Preuzimanje programa cloudflared",
      signIn: "Čeka se prijava na Cloudflare",
      tunnel: "Postavljanje tunela",
      route: "Usmjeravanje adrese na tunel",
      serve: "Uključivanje adrese u tailnetu",
    },
    starting: "Pokretanje",
    signInTitle: "Prijavite se na Cloudflare",
    signInBody:
      "Otvorite prijavu, odaberite domenu i potvrdite. Kad potvrdite, ovdje ćete automatski nastaviti dalje. Poveznica radi na bilo kojem uređaju.",
    signInOpen: "Otvori prijavu na Cloudflare",
    restarting: "Spremljeno. Helpovi se ponovno pokreće s novom adresom…",
    back: "Udaljeni pristup je promijenjen. Helpovi je sada na adresi {{address}}.",
    later: "Spremljeno. Vrijedit će kad se Helpovi sljedeći put pokrene.",
    timeout:
      "Helpovi se još nije ponovno pokrenuo. Pričekajte malo pa ponovno učitajte ovu stranicu.",
    proxySettings: "Unesite ove postavke u svoj proxy. Spremljene su i u mapu {{folder}}.",
    done: "Gotovo",
    tryAgain: "Pokušaj ponovno",
    replaceRecord: "Usmjeri ovamo",
    notInstalled:
      "Ovaj Helpovi radi bez instalacijskog programa, na primjer u spremniku, pa se njegova adresa postavlja ondje gdje je pokrenut.",
    answersAt: "Otvara se na: {{addresses}}.",
    problems: {
      busy: "Druga je promjena u tijeku. Pokušajte ponovno kad završi.",
      notInstalled:
        "Ovaj Helpovi radi bez instalacijskog programa pa se njegova adresa postavlja ondje gdje je pokrenut.",
      hostname: "Upišite adresu kao što je helpovi.example.com, bez https://.",
      token: "To ne izgleda kao token tunela.",
      proxyUrl: "Upišite punu adresu, npr. https://helpovi.example.com.",
      proxyAddress: "Upišite IP adresu, npr. 192.168.1.10.",
      noLanAddress: "Ovo računalo nema adresu na lokalnoj mreži.",
      download:
        "Program cloudflared nije preuzet. Provjerite internetsku vezu ovog računala pa pokušajte ponovno.",
      signIn:
        "Prijava na Cloudflare nije dovršena. Pokušajte ponovno i potvrdite na stranici koja se otvori.",
      tunnel: "Cloudflare nije postavio tunel. Pokušajte ponovno za koji trenutak.",
      recordExists: "{{host}} već vodi drugamo. Usmjeriti tu adresu na ovaj tunel?",
      route:
        "Cloudflare nije izradio adresu. Provjerite je li domena na Cloudflare računu kojim ste se prijavili.",
      tailscaleMissing:
        "Tailscale nije instaliran na ovom računalu. Instalirajte ga s adrese tailscale.com i povežite pa pokušajte ponovno.",
      tailscaleStopped:
        "Tailscale je instaliran, ali nije povezan. Povežite ga pa pokušajte ponovno.",
      addressUsed: "Tu adresu već koristi drugi radni prostor. Odaberite drugu.",
      tailscaleServe:
        "Tailscale nije otvorio adresu. Možda za tailnet treba uključiti HTTPS u administratorskoj konzoli Tailscalea.",
      failed: "Udaljeni pristup nije promijenjen. Pokušajte ponovno.",
    },
  },
  keepAwake: {
    title: "Sprječavanje mirovanja",
    off: "Isključeno",
    offHint: "Računalo prelazi u mirovanje po svojim postavkama, čak i dok Botovi rade.",
    working: "Dok Botovi rade",
    workingHint: "Računalo ne prelazi u mirovanje dok bilo koji Bot na njemu radi.",
    always: "Uvijek",
    alwaysHint: "Računalo ne prelazi u mirovanje dok god Helpovi radi.",
    holding: "Mirovanje je sada spriječeno.",
    resting: "Mirovanje sada nije spriječeno.",
    lid: "Prijenosno računalo ipak prelazi u mirovanje kad mu zatvorite poklopac.",
    notHere:
      "Helpovi ovdje radi u spremniku pa ne može spriječiti mirovanje računala. Mirovanje namjestite na računalu na kojem spremnik radi.",
    failed: "Promjena nije spremljena. Pokušajte ponovno.",
  },
  health: {
    title: "Stanje sustava",
    logs: "Zapisnici",
    logsLine: "Što su Hermes i ovaj poslužitelj zabilježili tijekom rada",
    hermesLogs: "Što je Hermes zabilježio na ovom računalu",
    issues: "Problemi u postavkama",
    issuesNone: "Hermes na ovom računalu ne nalazi ništa sporno u postavkama Botova.",
    issuesCount_one: "{{count}} problem",
    issuesCount_few: "{{count}} problema",
    issuesCount_other: "{{count}} problema",
    issuesFailed: "Problemi u postavkama nisu se mogli pročitati.",
    codex:
      "Na modelima OpenAI umjesto Hermesa za ovog Bota odgovara Codex. Helpovi to ne podržava: Bot ondje ne može koristiti svoju memoriju ni alate Helpovija.",
    codexLeave: "Koristi Hermes",
    codexLeaveFor: "Koristi Hermes za Bota {{name}}",
    codexLeft: "Od sljedećeg odgovora {{name}} radi preko Hermesa",
    codexFailed: "Promjena nije spremljena. Pokušajte ponovno.",
    error: "Pogreška",
    warning: "Upozorenje",
    audit: "Sigurnosna provjera",
    auditRun: "Provjeri sada",
    auditRunning: "Provjera paketa koje Hermes koristi…",
    auditNever: "Još nije provjereno",
    auditClean_one: "Nema poznatih ranjivosti u {{count}} paketu",
    auditClean_few: "Nema poznatih ranjivosti u {{count}} paketa",
    auditClean_other: "Nema poznatih ranjivosti u {{count}} paketa",
    auditFound_one: "{{count}} poznata ranjivost, provjereno paketa: {{components}}",
    auditFound_few: "{{count}} poznate ranjivosti, provjereno paketa: {{components}}",
    auditFound_other: "{{count}} poznatih ranjivosti, provjereno paketa: {{components}}",
    auditAt: "Provjereno: {{day}}, {{time}}",
    auditFailed: "Provjera nije dovršena. Hermes kaže:",
    auditStartFailed: "Provjera nije pokrenuta. Pokušajte ponovno.",
    auditPrivacy:
      "Hermes na ovom računalu provjerava svoje pakete te pakete koje koriste njegovi dodaci i integracije zadanog Bota. U OSV.dev, javnu bazu ranjivosti, šalje samo nazive i verzije paketa.",
    fixedIn: "Ispravljeno u verziji {{versions}}",
    noFix: "Još nema ispravljene verzije",
    severity: {
      critical: "Kritična",
      high: "Visoka",
      moderate: "Umjerena",
      low: "Niska",
      unknown: "Neocijenjena",
    },
  },
  problems: {
    what: {
      value: "Postavka „{{setting}}” ima vrijednost koju Hermes ne može koristiti: {{now}}.",
      hidden: "Postavka „{{setting}}” ima vrijednost koju Hermes ne može koristiti.",
      timezone:
        "Vremenska zona ovog Bota, „{{now}}”, ne postoji, pa njegov sat i rutine koriste vrijeme poslužitelja.",
      list: "Postavka „{{setting}}” sadržava popis kao običan tekst, pa ga Hermes zanemaruje: {{now}}",
      misplaced: "Postavka „{{setting}}” nalazi se ondje gdje je Hermes ne čita.",
      twice: "Postavka „{{setting}}” upisana je dvaput, a Hermes čita samo jednu.",
      differs:
        "Postavka „{{setting}}” ima dvije različite vrijednosti: {{next}}, koju koristi model ovog Bota, i {{now}}, koju Hermes ne čita.",
      servers: "U popisu poslužitelja modela koje ovaj Bot može koristiti postoji pogreška.",
      backup:
        "Pričuvni model ovog Bota nije dobro postavljen, pa možda neće uskočiti kad glavni model zakaže.",
      unreadable: "Postavke ovog Bota ne mogu se pročitati, pa možda neće odgovarati.",
      other: "Nešto u postavkama ovog Bota nije u redu.",
    },
    repair: {
      usual: "„Popravi” vraća Hermesovu vrijednost: {{next}}.",
      cleared: "„Popravi” uklanja ovu vrijednost, a Hermes nastavlja bez nje.",
      timezone: "„Popravi” je uklanja, a Bot zadržava vremensku zonu poslužitelja.",
      list: "„Popravi” pretvara tekst u popis koji sadržava i otada vrijedi: {{next}}",
      twice: "„Popravi” uklanja onu koju Hermes ne čita. Ništa se drugo ne mijenja.",
    },
    fix: "Popravi",
    fixFor: "Popravi ovu postavku Bota {{name}}",
    fixed: "Postavka je popravljena: {{name}}",
    stays: "Hermes i dalje nalazi ovaj problem u postavkama Bota {{name}}",
    fixFailed: "Nije popravljeno. Pokušajte ponovno.",
    undoFailed: "Stara vrijednost nije vraćena. Pokušajte ponovno.",
    ask: "Neka to Bot popravi",
    askFor: "Neka Bot popravi ovu postavku Bota {{name}}",
    mainOut:
      "Vašeg glavnog Bota {{bot}} trenutačno nije moguće pitati. Popravite vezu poslužitelja s Hermesom pa pokušajte ponovno.",
    details: "Pojedinosti",
    message:
      "Hermes nalazi problem u postavkama Bota {{name}}. Popravi ga: najprije pogledaj postavku, promijeni je radnjom za postavke kako bih to mogao poništiti, a zatim provjeri da problema više nema. Ako je ne smiješ mijenjati ili se dvije vrijednosti razlikuju i ne možeš reći koja je prava, ništa ne mijenjaj i jednostavnim riječima mi reci što da napravim. Hermes kaže ovo:",
  },
  logs: {
    title: "Zapisnici",
    intro:
      "Posljednji redci zapisnika, najnoviji na kraju. Mogu sadržavati ono što je Bot čitao ili pisao pa ih vidite samo vi.",
    source: "Zapisnik",
    bot: "Bot",
    level: "Razina",
    search: "Pretraži",
    searchHint: "Prikazuje samo retke koji sadrže te riječi.",
    refresh: "Osvježi",
    sources: {
      errors: "Pogreške",
      agent: "Rad Botova",
      gateway: "Gateway",
      mcp: "Integracije",
      update: "Ažuriranja Hermesa",
      server: "Poslužitelj Helpovija",
    },
    levels: {
      all: "Sve",
      info: "Informacije",
      warning: "Upozorenja",
      error: "Pogreške",
    },
    lines: "Redci zapisnika",
    empty: "Nijedan redak ne odgovara.",
    noServerLog:
      "Poslužitelj ovdje nije instaliran kao usluga pa je njegov zapisnik ondje gdje je Helpovi pokrenut.",
    failed: "Zapisnik se nije mogao pročitati.",
  },
  server: {
    title: "Poslužitelj",
    intro: "Kako Hermes radi na ovom računalu.",
    status: "Stanje",
    healthy: "Radi ispravno",
    degraded: "Treba provjeriti",
    hermes: "Hermes",
    plugin: "Dodatak Helpovi",
    pluginOff: "Nije uključen",
    pluginStopped:
      "Mogućnosti radnog prostora skrivene su dok se dodatak ne uključi. U razgovoru zatražite da {{name}} u Hermesu uključi dodatak helpovi.",
    background: "Aplikacije za poruke i rutine",
    running: "Radi",
    stopped: "Zaustavljeno",
    backgroundStopped:
      "Rutine i aplikacije za poruke čekaju dok ovo ponovno ne proradi. U razgovoru zatražite da {{name}} to pokrene.",
    storage: "Pohrana",
    storageOk: "Ispravna",
    storageDegraded: "Treba provjeriti",
    unknown: "Nepoznato",
    apps: "Aplikacije za poruke",
    appsCount: "Povezano: {{connected}} od {{configured}}",
    memory: "Radna memorija",
    disk: "Disk",
    free: "Slobodno {{free}} od {{total}}",
    memoryElevated: "Ponestaje radne memorije. Botovi bi mogli raditi sporije.",
    memoryCritical: "Radna memorija je gotovo puna. Hermes bi mogao stati dok se dio ne oslobodi.",
    diskElevated: "Ponestaje prostora na disku.",
    diskCritical: "Disk je gotovo pun. Novi se rad možda neće spremati dok ne oslobodite prostor.",
    data: "Gdje Hermes sprema podatke",
    dataLine: "Hermes ovdje čuva razgovore, memoriju, rutine i ploču sa zadacima ovog računala.",
    update: "Ažuriranja Hermesa",
    checking: "Provjera…",
    upToDate: "Ažurno",
    updateAvailable: "Dostupan je noviji Hermes",
    behind_one: "Zaostaje za {{count}} promjenu",
    behind_few: "Zaostaje za {{count}} promjene",
    behind_other: "Zaostaje za {{count}} promjena",
    updateUnknown: "Ažuriranja se trenutačno ne mogu provjeriti.",
  },
  workspaces: {
    title: "Drugi radni prostori na ovom poslužitelju",
    refresh: "Osvježi radne prostore",
    loadFailed: "Popis radnih prostora nije učitan. Pokušajte ga osvježiti.",
    empty: "Ovo je jedini radni prostor na ovom poslužitelju.",
    name: "Naziv novog radnog prostora",
    hint: "Svaki radni prostor ima svoje račune, Botove i datoteke.",
    invalid: "Upišite naziv od 1 do 80 znakova.",
    create: "Izradi radni prostor",
    making:
      "Ovo može potrajati oko minutu, a zatim se otvara sam. Ako napustiš ovu stranicu, priprema se nastavlja, a radni prostor možeš otvoriti iz Postavki.",
    steps: {
      hermes: "Vlastito mjesto u Hermesu",
      plugin: "Veza između Hermesa i Helpovija",
      start: "Baza podataka i prvo pokretanje",
    },
    createFailed:
      "Nije potvrđeno da je novi radni prostor izrađen. Provjerite popis prije nego što pokušate ponovno.",
    open: "Otvori",
    openNamed: "Otvori {{name}}",
    openFailed: "Radni prostor nije otvoren. Pokušajte ponovno.",
    unavailable: "Nije dostupan. Osvježite popis za novu provjeru.",
  },
  machines: {
    title: "Računala s Hermesom",
    primary: "Ovaj poslužitelj",
    unnamed: "Računalo {{id}}",
    add: "Upari drugo računalo",
    empty: "Još nema uparenih računala.",
    refresh: "Osvježi računala",
    loadFailed: "Računala povezana s ovim radnim prostorom nisu učitana.",
    state: {
      online: "Na mreži",
      pending: "Čeka provjere",
      offline: "Izvan mreže",
      paused: "Pauzirano",
      unpaired: "Treba upariti",
    },
    pending:
      "Rad čeka dok Helpovi ne provjeri pravila radnog prostora, proračune, dodatke i pristup datotekama.",
    paused: "Ponovno povežite računalo ako želite da opet ima pristup radnom prostoru.",
    unpaired: "Izradite novi kod za uparivanje i ponovno povežite ovo računalo.",
    address: "Adresa računala",
    version: "Verzija Hermesa",
    identity: "ID instalacije Hermesa",
    seen: "Posljednja veza",
    never: "Nikad",
    capabilities: "Prijavljene mogućnosti",
    pluginFailed: "Dodatak Helpovi nije se mogao provjeriti.",
    noModules: "Nema modula",
    roster: "Popis Botova",
    busyInput: "Poruke dok Bot radi",
    none: "Nijedna nije prijavljena",
    name: "Naziv računala",
    invalid:
      "Upišite od 1 do 64 znaka. Smijete koristiti slova, brojeve, razmake, točke, podvlake, crtice i zagrade.",
    create: "Dohvati kod za uparivanje",
    pairHelp:
      "Na drugom računalu otvorite instalacijski program prateće aplikacije. Upišite HTTPS adresu radnog prostora i ovaj jednokratni kod.",
    expires: "Kod vrijedi do {{time}} i nestaje kad zatvorite ovaj prozor.",
    expired: "Kod je istekao. Zatvorite ovaj prozor i zatražite novi.",
    pairFailed: "Kod nije dohvaćen. Provjerite popis računala prije nego što pokušate ponovno.",
    rename: "Preimenuj",
    save: "Spremi naziv",
    test: "Provjeri vezu",
    testing: "Provjera veze…",
    testOk: "Računalo je odgovorilo.",
    testFailed: "Nema odgovora. Provjerite radi li prateća aplikacija pa pokušajte ponovno.",
    disconnect: "Pauziraj vezu",
    reconnect: "Ponovno poveži",
    rotate: "Zamijeni ključ za uparivanje",
    recoveryId: "ID računala za oporavak iz sigurnosne kopije",
    rotateWarning:
      "Čim izradite kod, sadašnji ključ prestaje vrijediti. Računalo treba ponovno upariti prije nego što se opet poveže.",
    revoke: "Povuci pristup",
    revokeWarning:
      "Ovo računalo trajno gubi pristup radnom prostoru. To se ne može poništiti. Podaci na njemu ostaju ondje.",
    saving: "Spremanje promjena…",
    failed: "Promjena nije potvrđena. Osvježite popis računala prije nego što pokušate ponovno.",
  },
  maintenanceRisk:
    "Održavanje može prekinuti i rad na ovim računalima: {{names}}. Ponovno povežite ona koja su izvan mreže i uskladite ažuriranje ili popravak na računalima koja dijele Hermes.",
  unknownMachine: "nepoznato računalo",
  updates: {
    title: "Ažuriranja Helpovija",
    notSetUp:
      "Automatska ažuriranja nisu postavljena u ovoj verziji. Helpovi sam ne traži nove verzije.",
    neverChecked: "Još nije provjereno",
    checked: "Ažurno. Posljednja provjera: {{time}}.",
    checkedWaiting: "Posljednja provjera: {{time}}",
    check: "Provjeri sada",
    checking: "Provjera ažuriranja…",
    checkFailed: "Provjera nije uspjela. Pokušajte ponovno.",
    loadFailed: "Ažuriranja Helpovija nisu učitana.",
    problem: {
      unreachable:
        "Na posljednju provjeru nije stigao odgovor. Helpovi će pokušati ponovno u sljedećih sat vremena.",
      refused:
        "Posljednja provjera pronašla je nešto što nisu potpisali autori Helpovija. To nije upotrijebljeno, a ova verzija radi i dalje.",
      tooNew:
        "Izašla je nova verzija koju ova ne može pročitati. Na poslužitelju pokrenite helpovi update ili instalirajte najnoviju aplikaciju za računalo.",
      older:
        "Posljednja provjera pronašla je verziju stariju od one koja je već pronađena. Nije upotrijebljena.",
    },
    quiet: {
      unreached:
        "Helpovi već dva tjedna ne može doći do svoje adrese za ažuriranja pa mu možda nedostaju sigurnosna ažuriranja. Provjerite internetsku vezu poslužitelja.",
      old: "Helpovi mjesecima nije pronašao ništa novo. Ako znate da postoji novija verzija, ovaj poslužitelj možda ne može do nje.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Hitno sigurnosno ažuriranje",
      security: "Sigurnosno ažuriranje",
      ordinary: "Nova verzija",
    },
    when: "Instalirat će se automatski kad Botovi završe ono što rade. Najranije: {{from}}. Najkasnije: {{latest}}.",
    whenQuiet:
      "Instalirat će se automatski kad nitko ne koristi Helpovi i kad Botovi završe ono što rade. Najranije: {{from}}. Najkasnije: {{latest}}.",
    postponed:
      "Odgođeno do: {{from}}. Nakon toga instalirat će se automatski. Najkasnije: {{latest}}.",
    hold: {
      hermes:
        "Potreban je Hermes {{hermes}} ili noviji. Prvo ažurirajte Hermes, niže na ovoj stranici. Ažuriranje Hermesa ne može se poništiti pa ga Helpovi ne pokreće sam.",
      shared:
        "Drugi Helpovi na ovom računalu koristi isti Hermes pa se ova verzija ne instalira automatski. Odaberite pogodno vrijeme i instalirajte je ovdje.",
      off: "Automatska instalacija je isključena pa ova verzija čeka vas.",
      takenBack: "Netko je vratio prethodnu verziju pa se ova ne instalira automatski.",
      failed: "Instalacija nekoliko puta nije uspjela pa se više ne pokreće automatski.",
    },
    way: {
      container:
        "Ovaj Helpovi radi iz Docker slike. Prije ažuriranja izradite sigurnosnu kopiju pa je preuzmite ili kopirajte u S3 pohranu. Zatim ažurirajte sliku ondje gdje je hostate.",
      noService:
        "Ovaj poslužitelj nema pozadinski servis pa se ne može sam ponovno pokrenuti. Za nove verzije na poslužitelju pokrenite helpovi update.",
      development: "Ovo je razvojni primjerak. Nove verzije dobiva zajedno sa svojim kodom.",
      workspace:
        "O ažuriranjima za sve radne prostore na ovom poslužitelju brine se prvi od njih. Vidjet ćete ih u njegovim postavkama.",
    },
    backUpFirst: "Idi na Sigurnosne kopije",
    notes: "Što se mijenja",
    install: "Instaliraj sada",
    postpone: "Odgodi za jedan dan",
    installHint: "Tijekom instalacije Helpovi minutu ili dvije nije dostupan. Botovi rade i dalje.",
    failedAction: "To nije uspjelo. Stranica sada prikazuje trenutačno stanje.",
    running: {
      starting: "Instalira se Helpovi {{version}}. Priprema…",
      downloading: "Instalira se Helpovi {{version}}. Preuzimanje…",
      checking: "Instalira se Helpovi {{version}}. Provjera preuzete datoteke…",
      installing: "Instalira se Helpovi {{version}}. Neće biti dostupan minutu ili dvije…",
    },
    lastDone: "Posljednja instalacija: Helpovi {{version}}, {{time}}.",
    lastFailed: "Neuspjela instalacija: Helpovi {{version}}, {{time}}. {{why}}",
    why: {
      busy: "U tijeku je bila izrada sigurnosne kopije ili neka druga promjena. Helpovi će pokušati ponovno.",
      download: "Preuzimanje nije dovršeno.",
      refused: "Preuzeta datoteka nije bila potpisana verzija pa nije upotrijebljena.",
      hermes: "Potreban je noviji Hermes.",
      update: "Prethodna verzija radi i dalje.",
      interrupted: "Instalacija je prekinuta, a prethodna verzija radi i dalje.",
    },
    automatic: "Automatski instaliraj ažuriranja",
    automaticHint:
      "Helpovi priprema nove verzije u pozadini i prelazi na njih kad ga nitko ne koristi. Prije i poslije sigurnosnog ažuriranja dobit ćete poruku.",
    automaticFailed: "Promjena nije spremljena. Pokušajte ponovno.",
    tell: {
      willTitle: "Helpovi {{version}} rješava sigurnosni problem",
      willBody:
        "Instalirat će se automatski kad Botovi završe ono što rade. Najranije: {{from}}. Najkasnije: {{latest}}. Instalaciju možete odgoditi na stranici Postavke > Poslužitelj.\n\n{{notes}}",
      newTitle: "Izašao je Helpovi {{version}}",
      newBody: "Instalirajte ga kad vam odgovara, na stranici Postavke > Poslužitelj.\n\n{{notes}}",
      needsTitle: "Helpovi {{version}} rješava sigurnosni problem i čeka vas",
      needs: {
        hermes:
          "Potreban je Hermes {{hermes}} ili noviji. Ažuriranje Hermesa ne može se poništiti. Na stranici Postavke > Poslužitelj prvo ažurirajte Hermes, a zatim instalirajte Helpovi.",
        shared:
          "Drugi Helpovi na ovom računalu koristi isti Hermes pa se ova verzija ne instalira automatski. Odaberite pogodno vrijeme i instalirajte je na stranici Postavke > Poslužitelj.",
        off: "Automatska instalacija je isključena. Instalirajte novu verziju na stranici Postavke > Poslužitelj.",
        container:
          "Ovaj Helpovi radi iz Docker slike. Najprije u Postavke > Sigurnosne kopije izradite kopiju i preuzmite je. Zatim ažurirajte sliku ondje gdje je hostate.",
        noService: "Za instalaciju na poslužitelju pokrenite helpovi update.",
      },
      doneTitle: "Helpovi {{version}} je instaliran",
      doneBody: "Zamijenio je verziju {{from}}. Sve opet radi.",
      failedTitle: "Helpovi {{version}} nije instaliran",
      failedBody:
        "Verzija {{from}} radi i dalje, a Helpovi neće sam pokušati ponovno. Što se dogodilo, piše na stranici Postavke > Poslužitelj.",
      failedAgain:
        "Verzija {{from}} radi i dalje. Helpovi će sam pokušati ponovno. Što se dogodilo, piše na stranici Postavke > Poslužitelj.",
      quietTitle: "Helpoviju možda nedostaju ažuriranja",
      quietBody:
        "Ovaj poslužitelj već dugo nije dobio novu obavijest o ažuriranjima. Razlog piše na stranici Postavke > Poslužitelj.",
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
    messageSaid: "Što Hermes kaže za poruku: {{reason}}",
    routineSaid: "Što Hermes kaže za rutinu: {{reason}}",
    next: "Posao koji to zaustavlja čeka. Na stranici „Za vas” možete ponovno provjeriti.",
    cost: "Nakon svakog ažuriranja Hermesa vaš glavni Bot dobije jednu kratku poruku i pokrene jednu rutinu koja ništa ne šalje. Svako od toga košta jedan mali krug rada.",
  },
  hermesUpdate: {
    start: "Ažuriraj",
    startUntested: "Ipak ažuriraj",
    untested: "Izašao je Hermes {{version}}, još neispitan s ovim Helpovijem",
    untestedAny: "Izašao je noviji Hermes, još neispitan s ovim Helpovijem",
    untestedHint:
      "Ispitana verzija stići će s ažuriranjem Helpovija. Ako Hermes ažurirate sada, neki dijelovi Helpovija mogli bi prestati raditi, a Helpovi ne može vratiti stariji Hermes.",
    ahead: "Hermes {{version}} noviji je od onoga s kojim je ovaj Helpovi ispitan",
    aheadFine:
      "Sve što Helpovi poziva i dalje postoji. Ako se Hermes u nečemu drukčije ponaša, to se ovdje ne bi vidjelo.",
    aheadUnknown: "Helpovi nije uspio provjeriti postoji li i dalje sve što poziva.",
    aheadAffected:
      "Ovi dijelovi možda neće raditi dok ne ažurirate Helpovi: {{parts}}. Hermes više ne nudi nešto što im treba.",
    part: {
      connection: "veza s Hermesom",
      plugin: "dodatak Helpovi u Hermesu",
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
      files: "datoteke",
      messaging: "aplikacije za poruke",
      computer: "računalo Botova",
      voice: "glas",
      apps: "aplikacije",
      settings: "postavke poslužitelja",
    },
    starting: "Pokretanje ažuriranja…",
    waiting: "Čeka se da završe posao: {{names}}. Hermes do tada ništa ne mijenja.",
    waitingAnyone: "Čeka se da završi posao koji je u tijeku. Hermes do tada ništa ne mijenja.",
    waitLeft_one:
      "Ako posao potraje dulje od {{count}} minute, ažuriranje se prekida i ništa se ne mijenja.",
    waitLeft_few:
      "Ako posao potraje dulje od {{count}} minute, ažuriranje se prekida i ništa se ne mijenja.",
    waitLeft_other:
      "Ako posao potraje dulje od {{count}} minuta, ažuriranje se prekida i ništa se ne mijenja.",
    stopWork: "Zaustavi posao i ažuriraj sada",
    cancel: "Otkaži ažuriranje",
    cancelling: "Otkazivanje ažuriranja…",
    updating: "Ažuriranje Hermesa…",
    fitting: "Hermes je ažuriran. Helpovi mu se prilagođava…",
    steps: "Koraci Hermesa",
    passed: "Ta mogućnost više nije dostupna.",
    restarting: "Novi Hermes je instaliran. Helpovi se ponovno pokreće…",
    restartingVersion: "Hermes {{version}} je instaliran. Helpovi se ponovno pokreće…",
    done: "Novi Hermes je spreman, a vaši su Botovi ponovno dostupni.",
    doneVersion: "Hermes {{version}} je spreman, a vaši su Botovi ponovno dostupni.",
    note: "Hermes vam je ostavio još jednu stvar:",
    notReached:
      "Hermes je ažuriran, ali se Helpovi još ne može povezati s njim. Popravite vezu i proradit će.",
    failed: "Ažuriranje nije dovršeno. Ako neki Bot ne odgovara, popravite vezu.",
    refused: "Hermes nije pokrenuo ažuriranje.",
    lost: "Helpovi više ne može pratiti ažuriranje. Provjerite ponovno za koji trenutak, a ako neki Bot ne odgovara, popravite vezu.",
    cancelled: "Ažuriranje je otkazano. Ništa nije promijenjeno.",
    notInstalled:
      "Ovaj poslužitelj ne radi iz instalacije koju Helpovi može ažurirati pa se Hermes ažurira ondje gdje je instaliran.",
    elsewhere:
      "Ovaj se Hermes ne ažurira odavde, nego zajedno s onim na čemu radi, npr. sa slikom spremnika.",
    hermesSays: "Hermes kaže",
  },
  whatsNew: {
    title: "Što je novo",
    heading: "Novo u Helpoviju {{version}}",
    intro: "Helpovi je ažuriran. Evo što donosi.",
    row: "Što je novo",
    rowHint: "Što donosi ova verzija Helpovija",
    done: "Razumijem",
    open: "Otvori",
    notes: {
      restingFaces: {
        title: "Manje posla za vaš mobitel",
        body: "Lice Bota sada miruje kad se ništa ne događa, pa aplikacija na mobitelu manje radi dok je razgovor otvoren.",
      },
      appLockTime: {
        title: "Odaberite kada se aplikacija na mobitelu zaključava",
        body: "Kad je zaključavanje aplikacije uključeno, kratak pogled na drugu aplikaciju više ne traži potvrdu tko ste. Vi birate koliko dugo možete biti odsutni.",
      },
      accessAtHome: {
        title: "Udaljeni pristup sigurnije je mijenjati",
        body: "Sada se mijenja samo na računalu na kojem radi Helpovi, pa nitko pogreškom ne prekida vezu vlastitog mobitela.",
      },
      quietUpdates: {
        title: "Ažuriranja se instaliraju sama",
        body: "Nove se verzije sada instaliraju kad nitko ne koristi Helpovi i nijedan Bot ne radi. Ne morate ništa poduzimati. Vlasnik to može isključiti.",
      },
      worksLocally: {
        title: "Bez prekida na računalu na kojem radi Helpovi",
        body: "Aplikaciji na tom računalu više ne treba vanjska veza. U pregledniku ondje istu stranicu otvarate bez nje, jednim klikom.",
      },
      everyDevice: {
        title: "Obavijesti stižu na sve vaše uređaje",
        body: "Mobitel, preglednici i aplikacija za računalo sada istodobno dobivaju iste vijesti. Ako obavijest ne stigne, Helpovi je šalje ponovno.",
      },
      findSettings: {
        title: "Pronađite svaku postavku",
        body: "Postavke su u tri skupine, a pretraživanje iznad njih otvara baš onu koju tražite, točno na njezinu mjestu.",
      },
      keptForms: {
        title: "Započeti tekst ostaje",
        body: "Zatvorite novi zadatak, rutinu ili komentar na pola i dočekat će vas kad se vratite, sve dok je aplikacija otvorena.",
      },
      openSource: {
        title: "Helpovi je otvorenog koda",
        body: "Helpovi sada ima licencu Apache 2.0 pa ga možete koristiti, mijenjati i dijeliti, i u svojoj tvrtki.",
      },
      remoteBack: {
        title: "Udaljeni pristup sam se vraća",
        body: "Ako veza preko koje se Helpovi otvara s drugih mjesta stane, sama se ponovno pokreće. Vraća je i popravak.",
      },
      assistantsDoAll: {
        title: "Vaš AI asistent može sve što i vi",
        body: "ChatGPT, Claude i drugi asistenti koje povežete sada znaju kako se ovdje radi i mogu sve što i vi, uključujući datoteke i postavke.",
      },
      loginsFile: {
        title: "Dodajte više prijava odjednom",
        body: "Izvezite lozinke iz preglednika i odaberite datoteku na Botovoj stranici „Lozinke”. Vi birate koje će podatke za prijavu Bot dobiti.",
      },
      fasterChat: {
        title: "Brže u razgovoru",
        body: "Odgovorite na Botovo pitanje brojem odabranog odgovora, vratite ranije poruke strelicom gore i napišite „stani” da prekinete odgovor.",
      },
      lastDay: {
        title: "Rutine mogu same završiti",
        body: "Zadajte rutini posljednji dan i nakon njega se više neće pokretati.",
      },
      safeReturn: {
        title: "Starije kopije rade, a povratak je sigurniji",
        body: "Helpovi sada vraća i sigurnosne kopije iz ranijih verzija, a povratak na prethodnu verziju može vratiti i vaše spremljene podatke.",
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
        body: "Zbog tog bi propusta netko s interneta mogao zaustaviti Helpovi. Ova ga verzija uklanja, a vi ne morate ništa učiniti.",
      },
      oneYes: {
        title: "Jedno odobrenje za sav posao",
        body: "Uz puni pristup za radni prostor Botovi šalju poruke, mijenjaju zapise i kupuju unutar vašeg limita bez ponovnog pitanja. Dajete ga jednom na stranici Ovlasti Botova.",
      },
      findsAndSettles: {
        title: "Glavni Bot pobrine se za ono što nađe",
        body: "Uz puni pristup triput dnevno pregleda vaše povezane račune, riješi što treba i javi vam u razgovoru.",
      },
      untilDone: {
        title: "Botovi rade dok posao nije gotov",
        body: "U poslu s više koraka Bot sam nastavlja dok sve nije gotovo. Više ne morate pisati „nastavi”.",
      },
      wholeLists: {
        title: "Dugi popisi odjednom",
        body: "Bot može za svaki redak dugog popisa odgovoriti, nešto promijeniti ili napisati, i nijedan redak ne radi dvaput.",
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
        title: "Botovi rade samo na računalima radnog prostora",
        body: "Računala na kojima radi Helpovi koriste u potpunosti, a na vašem mobitelu ili računalu nikad ne rade. S njih pišete i gledate rezultate.",
      },
      mainBotEquips: {
        title: "Glavni Bot oprema ostale Botove",
        body: "Alate i prava koja im trebaju za rad daje bez pitanja, a zatim vas obavijesti. Ako želite sami odlučivati, na stranici glavnog Bota smanjite koliko daleko odlučuje sam.",
      },
      botPlugins: {
        title: "Pronađite dodatke za Botove",
        body: "Pregledajte nove alate na jednoj stranici i dajte ih svim Botovima ili samo odabranima.",
      },
      routineSkill: {
        title: "Rutine slijede zapisane korake",
        body: "Bot može zapisati kako se ponavljajući posao radi i provjerava. Svako pokretanje to slijedi, a rezultat se prema tome provjerava.",
      },
      workAsApp: {
        title: "Aplikacija za posao koji traje",
        body: "Za narudžbe, proizvode ili kupce koje prati tjednima, Bot može izraditi aplikaciju s poviješću. U početku je vidite samo vi.",
      },
      betterWay: {
        title: "Botovi primjećuju kad se vrte u krug",
        body: "U dugom poslu Bot zastane i upita se postoji li bolji način.",
      },
      shorterRules: {
        title: "Pravila ostaju kratka",
        body: "Kad je memorija uključena, Bot za memoriju noću skraćuje zajednička pravila. Povijest promjena čuva svaki raniji tekst.",
      },
      newName: {
        title: "Novogent se sada zove Helpovi",
        body: "Promijenio se samo naziv. Vaši Botovi, razgovori, datoteke i postavke isti su. Na mobitel instalirajte aplikaciju Helpovi i prijavite se ponovno.",
      },
      botsAfterRestart: {
        title: "Botovi se vraćaju nakon ponovnog pokretanja",
        body: "Ponovno pokretanje ili ažuriranje sustava na računalu moglo je ostaviti sve Botove nedostupnima. Sada vaši Botovi ostaju povezani.",
      },
      nextStep: {
        title: "Cilj koji zaostaje dobiva sljedeći korak",
        body: "Bot odgovoran za cilj traži posao koji ga pomiče naprijed ili pita vas. Cilj možete preuzeti u bilo kojem trenutku.",
      },
      secondLook: {
        title: "Važan posao gleda se dvaput",
        body: "Drugi Bot provjerava brojke po kojima ljudi odlučuju i e-poštu koja izlazi iz tvrtke prije nego što zadatak bude dovršen. Provjeru možete maknuti sa zadatka.",
      },
      leftToBot: {
        title: "Prestanite odgovarati na isto pitanje",
        body: "Nakon pet jednostavnih „da” na istu vrstu pitanja, stranica „Za vas” nudi da to 90 dana prepustite Botu.",
      },
      undoInChat: {
        title: "Poništite promjenu datoteke u razgovoru",
        body: "Gumb „Poništi” sada je uz odgovor koji je promijenio datoteku ili stranicu.",
      },
      asksLess: {
        title: "Pogledajte pitaju li vas Botovi manje",
        body: "Iz tjedna u tjedan pratite koliko je pitanja Bot postavio i koliko mu je posla vraćeno.",
      },
      phoneCatchesUp: {
        title: "Aplikacija na mobitelu može više",
        body: "S mobitela planirajte kartice, pokrećite rutine na događaje, upravljajte ljudima, poštom i memorijom te komentirajte datoteke.",
      },
      ownersRead: {
        title: "Vlasnici mogu čitati svaki razgovor",
        body: "Vlasnik može otvoriti ono što ljudi pišu Botovima i u grupama, ali samo čitati. Članovi i dalje vide samo vlastite razgovore i one podijeljene s njima.",
      },
      quietTopics: {
        title: "Tihe teme sklanjaju se same",
        body: "Tema u kojoj 30 dana nitko nije pisao seli se u arhivu. Prikvačene teme i one s otvorenim poslom ostaju. Napišite nešto u arhiviranu i vratit će se.",
      },
      botMail: {
        title: "Proslijedite poštu Botu",
        body: "Vlasnik na stranici Bota poveže sandučić s Botom. Zatim mu proslijedite ono na čemu treba raditi. Jednom potvrdite adrese s kojih pišete.",
      },
      meetingNotes: {
        title: "Neka Bot vodi bilješke na pozivu",
        body: "Pošaljite Bota na Google Meet poziv s njegove stranice. Poslije pročitate sažetak i odluke, a zadatke stavite na ploču.",
      },
      fileVersions: {
        title: "Vratite se na raniju datoteku",
        body: "Kad Bot ponovno preda datoteku, ranije verzije ostaju. Otvorite datoteku da ih usporedite ili vratite neku.",
      },
      mailStyle: {
        title: "Botovi mogu pisati poštu kao vi",
        body: "Odaberite poruke koje ste poslali i vaši će Botovi naučiti kako pozdravljate, odgovarate i završavate. Vi odlučujete što od toga zadržavaju.",
      },
      nameThings: {
        title: "Uputite na temu, zadatak ili datoteku znakom @",
        body: "Upišite @ u razgovoru s Botom i odaberite ono na što mislite. Bot tada čita upravo to.",
      },
      decideAlone: {
        title: "Odaberite koliko daleko Botovi odlučuju sami",
        body: "Za cijelu tvrtku, tim ili jednog Bota postavite „Uz savjetovanje”, „Standardno” ili „Samostalno”. Poruke Bota uz savjetovanje ljudima izvan tvrtke čekaju vas kao skice.",
      },
      sendsOutside: {
        title: "Botovi sada šalju ljudima izvana",
        body: "Kad iza posla stoji netko iz tvrtke, Botova poruka odlazi i bilježi se na stranici „Odluke”. Posao koji je pokrenula poruka izvana i dalje čeka kao skica. Vlasnik na stranici „Ovlasti Botova” može zadržati svaku poruku.",
      },
      peopleRights: {
        title: "Dajte ljudima točno ono što im treba",
        body: "Vlasnici dolaze do svakog Bota. Članu se može posebno dopustiti izrada Botova, korištenje radne mape, postavljanje proračuna ili pozivanje ljudi.",
      },
      freshData: {
        title: "Zastarjeli podaci više ne prolaze nezapaženo",
        body: "Navedite podatke na koje se vaša tvrtka oslanja, Bota koji ih održava i koliko smiju zastarjeti. Kad previše zastare, tom se Botu daje zadatak da ih osvježi.",
      },
      routineChecked: {
        title: "Bot može provjeravati rezultate rutine",
        body: "Odaberite Bota koji čita svaki rezultat rutine i traži ispravke. Nakon dvije ispravke odlučuje osoba. Rutina koja ne uspije ide Botu iznad.",
      },
      signInCode: {
        title: "Kod nakon lozinke",
        body: "Pod „Sigurnost i prijava” dodajte aplikaciju za autentifikaciju. Prijava lozinkom tada traži i njezin kod.",
      },
      ownLayout: {
        title: "Uredite razgovor po svome",
        body: "Sakrijte obje bočne trake, prikvačite razgovore na vrh popisa i odaberite širinu poruka. Vaši ostali uređaji to prate.",
      },
      menuBarPanel: {
        title: "Vaši Botovi u traci izbornika na Macu",
        body: "Ikona aplikacije za računalo u traci izbornika otvara ploču s vašim radnim prostorima, njihovim Botovima i brzim razgovorom.",
      },
      makingBot: {
        title: "Pratite kako se novi Bot priprema",
        body: "Dok Hermes postavlja novog Bota, na njegovoj se stranici vidi svaki dovršeni korak. Možete i otići, Bot će se svejedno izraditi.",
      },
      languageLook: {
        title: "Vaš jezik i izgled od početka",
        body: "Nova osoba prvo bira jezik i izgled na svom uređaju. Ponuđen je jezik uređaja, a ako njega nema, engleski.",
      },
      securityUpdates: {
        title: "Sigurnosna ažuriranja instaliraju se automatski",
        body: "Helpovi sada sam instalira svoja sigurnosna ažuriranja i o tome obavještava vlasnika. Ondje gdje to ne može, na primjer u Dockeru, vlasniku se prikazuje obavijest s uputama. Automatsku instalaciju vlasnik može isključiti na stranici Postavke > Poslužitelj.",
      },
      botsCall: {
        title: "Botovi vas mogu nazvati",
        body: "Bot vas može nazvati u Helpoviju kad to zatražite ili kad se dogodi nešto važno. Vi odlučujete koji Botovi smiju zvati i kada.",
      },
      setupInChat: {
        title: "Postavljanje kroz razgovor s Botom",
        body: "Glavni Bot u razgovoru vodi vlasnika kroz postavljanje, a kad vlasnik pristane, većinu toga napravi sam.",
      },
      designedCards: {
        title: "Ljepše kartice vaših Botova",
        body: "Ono što Bot nacrta u odgovoru sada stoji na kartici s razmakom uz rubove, s vlastitim fontovima i ikonama. Botovi kreću od petnaest gotovih dizajna i doznaju kad je tekst bio teško čitljiv ili nije stao na karticu.",
      },
      cardsEverywhere: {
        title: "Nacrtane kartice ne čekaju ništa izvana",
        body: "Kartica koju Bot nacrta više ne čeka fontove ni stilove s drugih stranica, a vidi se i kad Helpovi otvorite na adresi bez https.",
      },
      repliesStay: {
        title: "Odgovori ostaju na mjestu",
        body: "Odgovor, ili stranica koju ste iz njega otvorili preko cijelog zaslona, više se ne zatvara i ne nestaje nakratko kad odmah nakon njega počne sljedeći odgovor Bota.",
      },
      onAMac: {
        title: "Isprobano na Macu",
        body: "Helpovi je sada isproban i na Macu s Apple čipom: aplikacija za računalo, poslužitelj u pozadini, ažuriranja i Cloudflare Tunnel.",
      },
      pullToRefresh: {
        title: "Povucite za osvježavanje na mobitelu",
        body: "U aplikaciji dodanoj na početni zaslon mobitela povucite stranicu od vrha prema dolje i ponovno će se učitati u najnovijoj verziji.",
      },
      pagesAfterUpdate: {
        title: "Stranice se otvaraju i nakon ažuriranja",
        body: "Stranica koja je ostala otvorena od prije ažuriranja sama učitava novu verziju umjesto da stane na pogrešci.",
      },
      memoryCap: {
        title: "Memorija radi s više modela",
        body: "Memorija sada od svakog modela traži odgovor onako kako taj model očekuje, pa i modeli poput DeepSeeka mogu izdvojiti ono što se nauči iz razgovora.",
      },
      notePlaces: {
        title: "Obavijesti vode na pravo mjesto",
        body: "Obavijest o odgovoru Bota otvara razgovor baš na tom odgovoru, i u aplikaciji dodanoj na početni zaslon mobitela, a zahtjev da preuzmete upravljanje računalom otvara taj zahtjev.",
      },
      memoryFormat: {
        title: "Memorija uči s više modela",
        body: "Model koji ne prihvaća oblik odgovora koji memorija traži sada odgovara bez njega pa memorija čuva ono što nauči iz razgovora.",
      },
      liveChat: {
        title: "Odgovori koje možete pratiti",
        body: "Odgovor se vidi dok ga Bot piše, i na mobitelu. Uređena poruka prikazuje se odmah, a tekst iz koraka Bota može se kopirati.",
      },
      pauseAll: {
        title: "Pauziranje svih Botova",
        body: "Jednim prekidačem pauzirate sve Botove: rutine i novi odgovori čekaju dok netko ne nastavi rad, a započeti se posao dovršava.",
      },
      forYou: {
        title: "„Za vas” kao popis",
        body: "Sve što vas čeka na jednom je popisu, najnovije na vrhu. Svaka se stavka otvara pokraj njega, ondje na nju odgovarate, a odgovor možete i poništiti.",
      },
      views: {
        title: "Prikazi za podatke Botova",
        body: "Botovi u odgovorima mogu ponovno koristiti spremljeni prikaz za svoje rezultate. Prikaze svog radnog prostora vidite i uklanjate na stranici „Prikazi”.",
      },
      calls: {
        title: "Bot vas u pozivu sluša uživo",
        body: "Bot vas u pozivu čuje dok govorite, odgovara na vašem jeziku i počinje govoriti dok se zvuk još priprema.",
      },
      planBudget: {
        title: "Koliko je ostalo od pretplate",
        body: "Za Bota koji koristi pretplatu stranica „Proračun” pokazuje koliko je od nje ostalo.",
      },
      restoreBackup: {
        title: "Vratite sigurnosnu kopiju u aplikaciji",
        body: "Na stranici „Sigurnosne kopije” vi ili Bot možete vratiti radni prostor iz kopije.",
      },
      usageHistory: {
        title: "Povijest korištenja",
        body: "Koliko Botovi koštaju i koliko su tokena potrošili, po usluzi, modelu i Botu, za 7, 30 ili 90 dana.",
      },
      pageLinks: {
        title: "Poveznice na pravu stranicu",
        body: "Kad vas Bot uputi na neku postavku, njegova poveznica otvara tu stranicu u aplikaciji. Kad stoji sama, prikazuje se kao kartica.",
      },
      reviews: {
        title: "Ocijenite prijedloge Bota jedan po jedan",
        body: "Svaki prijedlog koji vam Bot da na ocjenu odobrite, promijenite uz napomenu ili preskočite, a zatim sve pošaljite zajedno.",
      },
      tasksLine: {
        title: "Otvoreni zadaci Bota iznad razgovora",
        body: "Redak iznad polja za poruku pokazuje što Bot još treba napraviti, a svaki se zadatak odande i otvara.",
      },
      learning: {
        title: "Odaberite kako Bot uči",
        body: "Na stranici s memorijom Bota uključite ili isključite samostalno učenje ili neka vas Bot pita prije nego što nešto zapamti.",
      },
      filePanel: {
        title: "Datoteke se otvaraju uz razgovor",
        body: "Datoteka koju vam Bot preda otvara se u bočnoj traci pa je čitate bez izlaska iz razgovora.",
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
    chats: "Gdje su vaši razgovori",
    chatsLine: "U Hermesu na ovom poslužitelju.",
    license: "Licenca",
    licenseLine: "Apache License 2.0. Helpovi je besplatan i otvorenog koda, i za tvrtke.",
    diagnostics: "Preuzmi dijagnostičku datoteku",
    diagnosticsPreparing: "Priprema…",
    diagnosticsFooter:
      "Verzije i postavke za podršku. Za ključeve piše samo jesu li postavljeni, a poruka, memorije i datoteka nema. Ništa se nikamo ne šalje.",
    diagnosticsFailed: "Dijagnostička datoteka nije pripremljena. Pokušajte ponovno.",
  },
};
