import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "Nastavitve",
  loadError: "Strežnik trenutno ni dosegljiv. Preverite, ali deluje, in poskusite znova.",
  hermesOffline: "Hermes trenutno ni dosegljiv. Preverite, ali deluje, in poskusite znova.",
  repair: {
    intro:
      "Popravilo znova poišče Hermes, posodobi njegovo storitev prehoda in preveri povezavo. Podatki delovnega prostora ostanejo nespremenjeni.",
    start: "Popravi povezavo",
    running: "Popravljanje…",
    reason: "Kaj sporoča Hermes",
    done: "Popravljeno. Helpovi je spet povezan s Hermesom.",
    restarting: "Popravljeno. Helpovi se znova zaganja, da začne uporabljati povezavo…",
    notDone: "Hermes še vedno ni dosegljiv. Razlog je v zadnjih korakih zgoraj.",
    failed: "Popravilo se je ustavilo pred koncem. Poskusite znova.",
    notInstalled: "Ta strežnik ne deluje iz namestitve, ki bi jo Helpovi lahko popravil.",
  },
  readOnly: "To lahko spremeni samo lastnik.",
  mainBot: {
    fallback: "Vaš glavni Bot",
  },
  sections: {
    label: "Razdelki nastavitev",
    setup: "Začetna nastavitev",
    account: "Račun",
    company: "Delovni prostor",
    models: "Modeli",
    notifications: "Obvestila",
    security: "Varnost",
    assistants: "Asistenti UI",
    remoteAccess: "Oddaljeni dostop",
    backups: "Varnostne kopije",
    memory: "Spomin",
    server: "Strežnik",
    changes: "Zgodovina sprememb",
    deleted: "Izbrisano",
    about: "O aplikaciji",
  },
  groups: {
    you: "Vi",
    workspace: "Delovni prostor in Boti",
    server: "Strežnik in dostop",
  },
  search: {
    label: "Iskanje po nastavitvah",
    results: "Najdene nastavitve",
    found_one: "Najdena je {{count}} nastavitev",
    found_two: "Najdeni sta {{count}} nastavitvi",
    found_few: "Najdene so {{count}} nastavitve",
    found_other: "Najdenih je {{count}} nastavitev",
    none: "Ni zadetkov med nastavitvami. Poskusite z drugo besedo.",
    everywhere: "Išči po vsem Helpoviju",
  },
  frame: {
    person: "{{name}}, {{title}}",
    line: "{{company}} · {{person}}",
  },
  index: {
    titleEmail: "{{title}} · {{email}}",
    services_one: "{{count}} storitev",
    services_two: "{{count}} storitvi",
    services_few: "{{count}} storitve",
    services_other: "{{count}} storitev",
    quiet: "Tihe ure {{start}}–{{end}}",
    devices_one: "{{count}} naprava",
    devices_two: "{{count}} napravi",
    devices_few: "{{count}} naprave",
    devices_other: "{{count}} naprav",
    version: "Različica {{version}}",
    serverHealthy: "Deluje brezhibno",
    serverDegraded: "Zahteva pozornost",
    serverUnreachable: "Hermes ni dosegljiv",
  },
  account: {
    title: "Račun",
    intro: "Ljudje v tem delovnem prostoru vidijo vaše ime in sliko.",
  },
  company: {
    title: "Delovni prostor",
    intro: "Vsi v tem delovnem prostoru vidijo isto ime, barvo in logotip.",
    name: "Ime",
    nameHint: "Prikazano je ob ikoni delovnega prostora, v menijih in na strani »Delovni prostor«.",
    nameFailed: "Imena ni bilo mogoče shraniti. Poskusite znova.",
    saveName: "Shrani ime",
    timeZone: "Časovni pas",
    timeZoneNote:
      "Po tej uri se ravnajo nove rutine in tedenska poročila. Obstoječe rutine ohranijo svoj časovni pas.",
    timeZoneFailed: "Časovnega pasu ni bilo mogoče shraniti. Poskusite znova.",
    contents: "V tem delovnem prostoru",
    teams: "Ekipe",
    budget: "Proračun",
    monthlyLimit: "Mesečna omejitev",
    noLimit: "Brez",
    spent: "Porabljeno ta mesec",
    spentShare: "{{spent}} · {{share}} %",
  },
  rows: {
    models: "Modeli",
    modelsNone: "Ni še modelov",
    bots: "Boti",
    people: "Ljudje",
    transfer: "Selitev in predaja",
    backupsOn: "Vklopljene",
    backupsOff: "Izklopljene",
  },
  chat: {
    title: "Klepet",
    steps: "Prikaz korakov, ko Bot dela",
    stepsNote: "Ko je izklopljeno, je viden samo zadnji korak. Tapnite ga, če želite videti vse.",
    lookout: "Opombe ob robu, ko Bot dela",
    lookoutNote:
      "Ko Bot za vas konča daljše delo, lahko kratek pregled klepeta opozori na eno stvar, ki je ne bi želeli spregledati. Pregled uporablja model tega Bota.",
    suggest: "Predlagaj moje naslednje sporočilo",
    suggestNote:
      "Po odgovoru prazno polje za sporočilo pokaže, kaj bi lahko vprašali naprej. Pošlje se šele, ko ga pošljete. Vsak predlog je še ena kratka zahteva lastnemu modelu Bota, ki nekaj stane.",
  },
  appearance: {
    title: "Videz",
    theme: "Način prikaza",
    system: "Sistemsko",
    light: "Svetlo",
    dark: "Temno",
    sample: "A",
    textSize: "Velikost besedila",
    small: "Majhno besedilo",
    default: "Privzeta velikost besedila",
    large: "Veliko besedilo",
    larger: "Večje besedilo",
    largest: "Največje besedilo",
    note: "Shranjeno je v vašem računu, zato je videz enak v vseh napravah, v katerih se prijavite.",
    columnsNote: "Na zaslonu ostane samo stran. Vrnete jih s tipkami {{keys}}",
    companyColour: "Barva delovnega prostora",
    companyColourNote:
      "Ikona na vrhu menija je za vse v tej barvi. Izberite barvo, po kateri boste zlahka ločili svoje delovne prostore.",
    companyColourFailed: "Barve ni bilo mogoče spremeniti. Poskusite znova.",
    companyLogo: "Logotip delovnega prostora",
    companyLogoNote:
      "Vsi vidijo ta logotip na levi strani širokega zaslona, v zavihku brskalnika in na seznamu delovnih prostorov v namizni aplikaciji.",
    companyLogoFailed: "Logotipa ni bilo mogoče spremeniti. Poskusite znova.",
  },
  picture: {
    choose: "Izberi sliko",
    change: "Spremeni",
    remove: "Odstrani",
    unreadable: "Te datoteke ni mogoče prebrati kot slike. Izberite PNG, JPEG, WebP ali SVG.",
  },
  profile: {
    title: "Profil",
    picture: "Vaša slika",
    pictureNote: "Vsi v tem delovnem prostoru jo vidijo ob vašem imenu.",
    pictureFailed: "Slike ni bilo mogoče spremeniti. Poskusite znova.",
    name: "Ime",
    nameHint: "Ime, ki ga vidijo ljudje v tem delovnem prostoru.",
    nameEmpty: "Vnesite ime.",
    nameFailed: "Imena ni bilo mogoče spremeniti. Poskusite znova.",
    save: "Shrani",
    email: "E-poštni naslov",
  },
  language: {
    title: "Jezik",
    beta: "{{name}} (beta)",
  },
  timeZone: {
    title: "Časovni pas",
    note: "Po tej uri se prikazujejo in nastavljajo vsi časi.",
    device: "Samodejno ({{zone}})",
    server: "Ura strežnika",
    company: "Ura delovnega prostora",
  },
  signOut: "Odjava",
  signingOut: "Odjavljanje…",
  signOutFailed: "Odjava ni uspela. Preverite povezavo in poskusite znova.",
  backups: {
    title: "Varnostne kopije",
    intro:
      "Helpovi po vašem urniku ustvarja varnostne kopije zapisov, računov, delovne mape in spomina delovnega prostora. V kopiji so tudi Boti, pogovori in rutine z vseh povezanih računalnikov.",
    unavailable:
      "Ta strežnik deluje brez namestitvene mape, zato ne ustvarja varnostnih kopij. Ustavite Helpovi in sami kopirajte njegovo podatkovno mapo.",
    unavailableRestore:
      "Če se želite vrniti v prejšnje stanje, ustavite Helpovi, vrnite podatkovno mapo iz svoje kopije in ga znova zaženite.",
    off: {
      title: "Redne varnostne kopije delovnega prostora",
      body: "Vsaka kopija je šifrirana z obnovitvenim ključem, ki ga imate samo vi. Brez ključa je ne more odpreti nihče, niti Helpovi.",
      start: "Vklopi varnostne kopije",
      bodyKept:
        "Varnostne kopije še naprej uporabljajo obnovitveni ključ, ki ste ga že shranili. Če ga nimate več, ustvarite novega.",
      resume: "Vklopi s shranjenim ključem",
    },
    key: {
      title: "Vaš obnovitveni ključ",
      body: "Shranite ga v upravitelja gesel ali ga natisnite in spravite na varno. Odpre vse kopije, ustvarjene od zdaj naprej. Helpovi ga ne hrani in ga ne more več prikazati.",
      replacing:
        "Starejše kopije še naprej odpre samo stari ključ. Hranite ga, dokler te kopije obstajajo.",
      copy: "Kopiraj",
      copied: "Kopirano",
      save: "Shrani kot datoteko",
      fileName: "helpovi-obnovitveni-kljuc.txt",
      fileText:
        "# Obnovitveni ključ za Helpovi\n# Odpre varnostne kopije, ustvarjene z njim: helpovi restore --key-file <ta datoteka> ali age -d -i <ta datoteka>.\n{{key}}\n",
      saved: "Obnovitveni ključ je shranjen",
      turnOn: "Vklopi varnostne kopije",
      useNew: "Uporabi novi ključ",
      cancel: "Prekliči",
      failed: "Ključa ni bilo mogoče ustvariti. Poskusite znova.",
      gone: "Za tem obnovitvenim ključem je bil ustvarjen nov, zato varnostne kopije tega ne uporabljajo. Ustvarite nov ključ in ga shranite.",
    },
    status: {
      title: "Stanje",
      last: "Zadnja kopija",
      never: "Ni je še",
      next: "Naslednja kopija",
      soon: "Čez nekaj minut",
      running: "Kopija nastaja",
      now: "Ustvari kopijo zdaj",
      failed: "Zadnja varnostna kopija ni uspela",
    },
    steps: {
      hermes: "Kopiranje Botov",
      database: "Kopiranje Helpovijevih zapisov",
      memory: "Kopiranje spomina",
      archive: "Šifriranje varnostne kopije",
      folder: "Kopiranje v mapo",
      s3: "Nalaganje v shrambo",
    },
    problems: {
      off: "Varnostne kopije še nimajo obnovitvenega ključa.",
      notInstalled: "Ta strežnik ne ustvarja varnostnih kopij.",
      busy: "Drugo varnostno kopiranje ali obnovitev še poteka. Ko se konča, poskusite znova.",
      changed:
        "Med ustvarjanjem varnostne kopije so Boti delali, zato ni bila shranjena nobena kopija. Poskusite znova, ko končajo.",
      hermes:
        "Hermes ni mogel ustvariti svoje varnostne kopije. Preverite, ali deluje, in poskusite znova.",
      database: "Helpovijevih zapisov ni bilo mogoče prebrati.",
      archive:
        "Varnostne kopije ni bilo mogoče zapisati. Preverite, koliko prostora je na disku strežnika.",
    },
    missingMachines:
      "V zadnji kopiji manjkajo podatki z enega ali več seznanjenih računalnikov. Preden obnovite delovni prostor, računalnike znova povežite in ustvarite novo kopijo.",
    missingMemory:
      "Podatkovne zbirke spomina ni v zadnji kopiji, ker storitev spomina ni delovala. Stanje si oglejte pod Nastavitve > Spomin.",
    missingHermesFiles: "Hermes je v zadnji kopiji izpustil nekaj datotek. Vse drugo je v njej.",
    missingMemoryElsewhere:
      "Spomin teče kot lastna storitev, za katero Helpovi od tukaj ne more ustvariti kopije, zato njegove zbirke ni v varnostni kopiji. Kopijo zanjo ustvarite tam, kjer teče. Obnovitev jo pusti, kot je.",
    sameVolume:
      "Helpovi teče v vsebniku, te varnostne kopije pa so v istem nosilcu kot delovni prostor. Če se ta nosilec izgubi, se izgubijo tudi one. Spodaj nastavite kopiranje v shrambo S3 ali pa kopijo prenesite in jo hranite drugje.",
    leftOut: {
      title: "Česa ni v varnostni kopiji",
      signIns:
        "Strani, v katere so Boti prijavljeni v brskalniku. Po obnovitvi jih prijavite znova.",
      downloads:
        "Kar orodja Botov lahko prenesejo znova, na primer lokalni modeli, programi in predpomnilniki. Prva uporaba po obnovitvi traja dlje.",
      memory: "Zbirka storitve spomina, ki je Helpovi ne poganja sam.",
    },
    folderFailed: "Zadnje kopije ni bilo mogoče prenesti v mapo.",
    s3Failed: "Zadnje kopije ni bilo mogoče naložiti v shrambo.",
    kept: {
      title: "Na strežniku",
      footer_one:
        "V mapi {{location}} na strežniku. Na vsakem mestu ostane {{count}} najnovejša kopija.",
      footer_two:
        "V mapi {{location}} na strežniku. Na vsakem mestu ostaneta {{count}} najnovejši kopiji.",
      footer_few:
        "V mapi {{location}} na strežniku. Na vsakem mestu ostanejo {{count}} najnovejše kopije.",
      footer_other:
        "V mapi {{location}} na strežniku. Na vsakem mestu ostane {{count}} najnovejših kopij.",
      incomplete: "Nepopolna kopija",
      memory: "s spominom",
      beforeRestore: "ustvarjena pred obnovitvijo",
      download: "Prenesi varnostno kopijo: {{date}}",
      none: "Prva kopija se prikaže tukaj, ko je končana.",
    },
    schedule: {
      title: "Kdaj",
      shortcuts: "Bližnjice",
      nightly: "Vsako noč ob 04:00",
      sixHours: "Vsakih 6 ur",
      hourly: "Vsako uro",
      weekly: "Ob nedeljah ob 04:00",
      custom: "Po meri",
      clock: "Po uri strežnika ({{zone}}).",
      label: "Izraz cron",
      hint: "Minuta, ura, dan v mesecu, mesec in dan v tednu, po uri strežnika ({{zone}}).",
      next: "Naslednje: {{runs}}.",
      invalid:
        "Po tem urniku se ne zažene nič. Vnesite pet polj, na primer 0 4 * * * za vsako noč ob 04:00.",
      save: "Shrani",
      footer:
        "Če je bil strežnik ob uri kopije izklopljen, jo ustvari takoj, ko spet deluje. Z gumbom »Ustvari kopijo zdaj« jo lahko dobite kadar koli.",
    },
    keep: {
      title: "Hramba",
      label: "Število kopij na vsakem mestu",
      roomLabel: "Največ prostora na vsakem mestu, v GB",
      roomHint:
        "Pustite prazno, če omejitve ne želite. Najprej se izbrišejo najstarejše kopije, najnovejša pa ostane, tudi če je večja.",
      roomInvalid: "Vnesite celo število GB ali pustite prazno.",
      hint: "Ko nastane nova kopija, se najstarejša izbriše.",
      invalid: "Vnesite celo število od 1 do {{max}}.",
      save: "Shrani",
    },
    folder: {
      title: "Kopija v mapi",
      footer:
        "Mapa na računalniku, kjer deluje strežnik, na primer na drugem disku, ali mapa, ki jo sinhronizira katera od aplikacij. Vsaka varnostna kopija se shrani tudi tja.",
      label: "Mapa",
      hint: "Celotna pot do obstoječe mape, na primer /mnt/backup/helpovi",
      none: "Brez",
      save: "Shrani",
      remove: "Ne kopiraj več",
      unwritable:
        "Helpovi ne more pisati v to mapo. Preverite, ali obstaja in ali ima strežnik dovoljenje za pisanje vanjo.",
    },
    s3: {
      title: "Kopija v shrambi S3",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2 ali katera koli shramba z API-jem S3. Vsaka varnostna kopija se šifrirana naloži tudi tja.",
      endpoint: "Končna točka",
      endpointHint:
        "Na primer https://<account>.r2.cloudflarestorage.com ali https://s3.eu-central-1.amazonaws.com",
      region: "Regija",
      regionHint: "auto za Cloudflare R2",
      bucket: "Bucket",
      prefix: "Mapa v bucketu",
      prefixHint: "Neobvezno, na koncu je /, na primer helpovi/",
      accessKeyId: "Access key ID",
      secretAccessKey: "Secret access key",
      secretKept: "Pustite prazno, če želite obdržati shranjenega",
      save: "Preveri in shrani",
      remove: "Ne nalagaj več",
      refused: "Shramba je zavrnila ključa ({{code}}). Preverite bucket in dovoljenja ključa.",
      unreachable: "Shramba ni dosegljiva. Preverite končno točko.",
      needsSecret: "Vnesite Secret access key.",
    },
    recovery: {
      title: "Obnovitveni ključ",
      newKey: "Ustvari nov obnovitveni ključ",
      newKeyHint: "Če je sedanjega morda videl kdo drug",
    },
    turnOff: "Izklopi varnostne kopije",
    turnedOff: "Varnostne kopije so izklopljene",
    undo: "Razveljavi",
    saved: "Nastavitve varnostnih kopij so shranjene",
    row: {
      failed: "Zadnja varnostna kopija ni uspela",
      copyFailed: "Zadnje kopiranje ni uspelo",
    },
    tell: {
      title: "Varnostno kopiranje ne deluje",
      copyTitle: "Varnostne kopije se ne kopirajo",
      body: "{{why}} Helpovi poskusi znova ob naslednjem načrtovanem času. Kaj je treba urediti, piše tukaj: [Nastavitve > Varnostne kopije](/settings/backups).",
    },
    restore: {
      title: "Obnovitev",
      footer:
        "Helpovi najprej ustvari varnostno kopijo tega strežnika, da lahko obnovitev razveljavite. Obnovitev zamenja podatke delovnega prostora in vse odjavi. Kdor je po nastanku kopije ostal brez Bota, ga z obnovitvijo ne dobi nazaj. Na novem računalniku svoje Bote sprva obdržijo samo lastniki. Če v organigramu pod »Zadnje spremembe organigrama« izberete »Razveljavi«, dobijo svoje Bote nazaj vsi hkrati.",
      pairing:
        "Na vsakem seznanjenem računalniku odprite namizno aplikacijo Helpovi. Uporabite arhiv tega računalnika iz obnovljene kopije in novo kodo za seznanitev iz delovnega prostora.",
      start: "Obnovi iz varnostne kopije",
      startHint: "S strežnika, iz mape, shrambe ali datoteke v tej napravi",
      container:
        "Tukaj Helpovi teče v vsebniku. Obnovitev vsebnik ustavi in kopijo postavi na mesto, ko se znova zažene. Docker in Coolify ga zaženeta sama, razen če je pravilnik o vnovičnem zagonu izklopljen. Takrat ga zaženite sami.",
      noService: {
        title: "Ta strežnik se ne more sam znova zagnati",
        body: "Med obnovitvijo se Helpovi ustavi, tukaj pa ni storitve, ki bi ga znova zagnala. Na računalniku, kjer deluje strežnik, zaženite helpovi restore z datoteko varnostne kopije.",
      },
      last: "Zadnja obnovitev",
      stages: {
        fetching: "Prenašanje kopije iz shrambe",
        opening: "Odpiranje varnostne kopije",
        undoPoint: "Shranjevanje sedanjega stanja, da bo obnovitev mogoče razveljaviti",
        stopping: "Ustavljanje Helpovija in njegovih Botov",
        hermes: "Obnavljanje Botov",
        database: "Obnavljanje Helpovijevih zapisov",
        workspace: "Obnavljanje delovne mape",
        memory: "Obnavljanje spomina",
        starting: "Vnovični zagon Helpovija",
      },
      restarting:
        "Med obnovitvijo je Helpovi ustavljen. Ko spet deluje, se ta stran nadaljuje sama.",
      done: "Ta strežnik je obnovljen iz varnostne kopije: {{date}}.",
      undo: "Če želite obnovitev razveljaviti, z istim obnovitvenim ključem obnovite kopijo, ki je nastala pred njo ({{backup}}).",
      changedUndo:
        "Del varnostne kopije je že obnovljen. Če se želite vrniti v prejšnje stanje, z istim obnovitvenim ključem obnovite kopijo, ki je nastala pred tem ({{backup}}).",
      hermesNote: "Hermes je izpustil nekaj datotek.",
      hermesSays: "Kaj sporoča Hermes",
      workspaceAside: "Prejšnja delovna mapa je zdaj na strežniku tukaj: {{folder}}.",
      memoryFailed: "Spomina ni bilo mogoče obnoviti. Kaj potrebuje, piše pod Nastavitve > Spomin.",
      signIn:
        "Helpovi spet deluje, z računi iz varnostne kopije. Če želite videti, kako se je obnovitev končala, se prijavite z enim od njih in s takratnim geslom.",
      signInAction: "Prijava",
      notBack:
        "Helpovi se še ni vrnil. Čez nekaj minut znova naložite to stran. Če se ne vrne, na računalniku strežnika zaženite Helpovi ali vsebnik, v katerem teče.",
      problems: {
        notInstalled: "Na tem strežniku ni namestitve, ki bi jo bilo mogoče obnoviti.",
        noService:
          "Po obnovitvi nobena storitev ne bi znova zagnala tega strežnika. Na računalniku, kjer deluje strežnik, zaženite helpovi restore.",
        busy: "Varnostno kopiranje ali druga obnovitev še poteka. Ko se konča, poskusite znova.",
        updating: "Hermes se posodablja. Obnovitev začnite, ko se posodobitev konča.",
        noFile: "Varnostne kopije ni več tam, kjer je bila. Izberite jo znova.",
        fetch:
          "Varnostne kopije ni bilo mogoče prenesti iz shrambe. Preverite razdelek »Kopija v shrambi S3« in poskusite znova.",
        wrongKey: "Ta obnovitveni ključ ne odpre te varnostne kopije.",
        notABackup: "Te varnostne kopije ni bilo mogoče preveriti. Izberite drugo popolno kopijo.",
        otherVersion:
          "To varnostno kopijo je ustvarila novejša različica Helpovija ali Hermesa, zato ni bilo nič spremenjeno. Najprej tukaj posodobite Helpovi, nato obnovite kopijo.",
        otherAccess:
          "Računi ali dovoljenja so se po tej varnostni kopiji spremenili ali pa je iz drugega delovnega prostora, zato ni bilo nič spremenjeno. Obnovite jo v nov, prazen Helpovi, preden tam kdo ustvari račun.",
        undoPoint: "Sedanjega stanja ni bilo mogoče najprej shraniti, zato ni bilo nič obnovljeno.",
        hermesRefused:
          "Hermes je zavrnil varnostno kopijo in ni obnovil ničesar. Ta Helpovi je nespremenjen.",
        failed: "Obnovitev se je ustavila pred koncem.",
        lost: "Obnovitev se je končala, izid pa ni znan.",
      },
      sheet: {
        title: "Obnovitev iz varnostne kopije",
        description: "Izbrana kopija zamenja podatke delovnega prostora na tem strežniku.",
        backup: "Varnostna kopija",
        choose: "Izberite varnostno kopijo",
        loadFailed: "Varnostnih kopij trenutno ni mogoče prikazati.",
        none: "Tukaj še ni nobene varnostne kopije. Naložite jo iz te naprave.",
        incomplete:
          "Za obnovitev delovnega prostora potrebujete popolno kopijo. Izberite drugo ali naložite datoteko.",
        unverified: "Nepreverjena",
        checkOnOpen:
          "Ta datoteka še ni preverjena. Helpovi jo preveri z vašim obnovitvenim ključem, preden zamenja podatke.",
        places: {
          here: "Na strežniku",
          folder: "V mapi",
          s3: "V shrambi",
        },
        unread: {
          folder:
            "Mape z varnostnimi kopijami ni bilo mogoče prebrati, zato teh kopij ni na seznamu.",
          s3: "Shramba ni dosegljiva, zato njenih kopij ni na seznamu.",
        },
        upload: "Naloži datoteko varnostne kopije",
        uploading: "Nalaganje datoteke {{name}}: {{percent}}",
        uploaded: "Iz te naprave: {{name}}",
        uploadFailed: "Nalaganje se je ustavilo. Poskusite znova.",
        uploadNoRoom:
          "Na disku strežnika ni dovolj prostora za to kopijo. Sprostite nekaj prostora in poskusite znova.",
        cancelUpload: "Prekliči nalaganje",
        key: "Obnovitveni ključ",
        keyHint:
          "Ključ, ki ste ga shranili ob vklopu varnostnih kopij. Začne se z AGE-SECRET-KEY-PQ-1.",
        warning:
          "Helpovi najprej shrani kopijo sedanjih podatkov, nato jih zamenja in vse odjavi. Po vnovičnem zagonu se prijavite z računom iz varnostne kopije.",
        run: "Obnovi",
      },
    },
    moving: {
      title: "Selitev na drug računalnik",
      steps:
        "Ustvarite popolno varnostno kopijo in izklopite stari strežnik, da Boti delajo samo na enem mestu. Na novem računalniku namestite isto različico Helpovija. Preden tam kdo ustvari račun, zaženite helpovi restore z datoteko kopije in svojim obnovitvenim ključem.",
    },
  },
  remoteAccess: {
    title: "Oddaljeni dostop",
    intro:
      "Kako se telefoni in drugi računalniki povežejo s tem Helpovijem, doma, v pisarni ali od koder koli.",
    now: "Zdaj",
    alsoAt: "Odpre se tudi na: {{addresses}}.",
    reach: {
      checking: "Preverjanje, ali se odpre",
      open: "Odpre se",
      silent: "Ne odpre se",
      silentWith: {
        cloudflare:
          "Helpovi je poskusil znova zagnati tunel. Preverite internetno povezavo tega računalnika in domeno v svojem računu Cloudflare.",
        cloudflareToken:
          "Na nadzorni plošči Cloudflare preverite, ali je tunel povezan in ali njegovo javno ime gostitelja kaže na ta računalnik.",
        tailscale: "Preverite, ali je Tailscale na tem računalniku povezan.",
        proxy: "Preverite, ali proxy deluje in ta naslov posreduje Helpoviju.",
        local: "Odpre se samo na tem računalniku.",
        lan: "Odpre se samo v napravah v istem omrežju.",
      },
      again: "Preveri znova",
    },
    choose: "Izberite drug način",
    kinds: {
      local: "Samo ta računalnik",
      lan: "Lokalno omrežje",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel z žetonom",
      tailscale: "Tailscale",
      proxy: "Lastna domena in reverse proxy",
    },
    hints: {
      local: "Odpre se samo na tem računalniku, na naslovu {{address}}.",
      lan: "Naprave v istem omrežju odprejo {{address}}. Ključi za dostop in obvestila potrebujejo HTTPS, zato se tam prijavite z geslom.",
      lanNone: "Ta računalnik nima naslova v lokalnem omrežju.",
      cloudflare:
        "Priporočeno za dostop od koder koli: stalen naslov https na vaši domeni, brez odpiranja omrežnih vrat. Potrebujete račun Cloudflare, v katerem je domena.",
      cloudflareToken:
        "Za tunel, ki ga ustvarite na nadzorni plošči Cloudflare: žeton prilepite sem.",
      tailscaleReady:
        "Dokler je Tailscale vklopljen, vaše naprave v omrežju tailnet odprejo https://{{name}}.",
      tailscaleStopped: "Tailscale je na tem računalniku nameščen, vendar ni povezan.",
      tailscaleMissing: "Tailscale na tem računalniku ni nameščen.",
      proxy: "Caddy, nginx ali drug reverse proxy, ki ga imate pred tem računalnikom.",
    },
    hostname: "Naslov na vaši domeni",
    hostnameHint:
      "Na primer helpovi.example.com, brez https://. Domena mora biti v vašem računu Cloudflare.",
    signedIn: "Ta računalnik je prijavljen v Cloudflare.",
    signInFirst:
      "Cloudflare najprej zahteva prijavo: tukaj se prikaže povezava, vi pa izberete domeno in potrdite.",
    tokenSteps:
      "Na nadzorni plošči Cloudflare odprite Zero Trust, Networks, Tunnels in ustvarite tunel (Cloudflared). Dodajte public hostname s storitvijo http://127.0.0.1:{{port}}, nato iz prikazanega ukaza za namestitev kopirajte žeton: dolgo besedilo za --token.",
    tokenStepsSocket:
      "Na nadzorni plošči Cloudflare odprite Zero Trust, Networks, Tunnels in ustvarite tunel (Cloudflared). Dodajte public hostname s storitvijo unix:{{socket}}, nato iz prikazanega ukaza za namestitev kopirajte žeton: dolgo besedilo za --token.",
    token: "Žeton tunela",
    tokenHint: "Ostane na tem računalniku, prebere ga lahko samo Helpovi.",
    proxyUrl: "Naslov, ki ga odprejo ljudje",
    proxyUrlHint: "Na primer https://helpovi.example.com.",
    remoteProxy: "Proxy deluje na drugem računalniku",
    remoteProxyHint: "Helpovi je potem dosegljiv v omrežju, ne le na tem računalniku.",
    proxyAddress: "Naslov IP računalnika s proxyjem",
    proxyAddressHint:
      "Na primer 192.168.1.10. Helpovi omejuje poskuse prijave za vsakega obiskovalca posebej, kdo je obiskovalec, pa izve samo s tega naslova.",
    onlyThere:
      "To lahko spremenite samo na računalniku, na katerem deluje Helpovi, ker bi sprememba lahko prekinila povezavo te naprave.",
    onlyThereHow:
      "Na tistem računalniku odprite {{address}}. Na strežniku brez zaslona zaženite helpovi connect.",
    leaving:
      "Telefoni in drugi računalniki po spremembi ne bodo mogli odpreti {{address}}. Namesto tega bodo odpirali {{next}}.",
    leavingAll:
      "Telefoni in drugi računalniki po spremembi ne bodo mogli odpreti {{address}}. Helpovi se bo potem odpiral samo na tem računalniku.",
    passkeys:
      "Ključ za dostop deluje samo na naslovu, na katerem je bil ustvarjen. Na novem naslovu se enkrat prijavite z geslom in tam dodajte nov ključ.",
    apply: "Uveljavi",
    applying: "Uveljavljanje…",
    stop: "Ustavi",
    stopped: "Ustavljeno. Nič se ni spremenilo.",
    steps: {
      download: "Prenašanje programa cloudflared",
      signIn: "Čakanje na prijavo v Cloudflare",
      tunnel: "Nastavljanje tunela",
      route: "Usmerjanje naslova na tunel",
      serve: "Vklapljanje naslova v omrežju tailnet",
    },
    starting: "Začenjanje",
    signInTitle: "Prijava v Cloudflare",
    signInBody:
      "Odprite prijavo, izberite domeno in potrdite. Ko potrdite, se ta stran nadaljuje sama. Povezava deluje v vsaki napravi.",
    signInOpen: "Odpri prijavo v Cloudflare",
    restarting: "Shranjeno. Helpovi se znova zaganja z novim naslovom…",
    back: "Oddaljeni dostop je spremenjen. Helpovi se odpre na naslovu {{address}}.",
    later: "Shranjeno. Začne veljati ob naslednjem zagonu Helpovija.",
    timeout: "Helpovi še ne deluje. Počakajte trenutek in znova naložite to stran.",
    proxySettings: "Te nastavitve dodajte v svoj proxy. Shranjene so tudi v mapi {{folder}}.",
    done: "Končano",
    tryAgain: "Poskusi znova",
    replaceRecord: "Usmeri sem",
    notInstalled:
      "Ta Helpovi deluje brez namestitvenega programa, na primer v vsebniku, zato se njegov naslov nastavi tam, kjer deluje.",
    answersAt: "Odpre se na: {{addresses}}.",
    problems: {
      busy: "Poteka druga sprememba. Ko se konča, poskusite znova.",
      notInstalled:
        "Ta Helpovi deluje brez namestitvenega programa, zato se njegov naslov nastavi tam, kjer deluje.",
      hostname: "Vnesite naslov, na primer helpovi.example.com, brez https://.",
      token: "To ni videti kot žeton tunela.",
      proxyUrl: "Vnesite celoten naslov, na primer https://helpovi.example.com.",
      proxyAddress: "Vnesite naslov IP, na primer 192.168.1.10.",
      noLanAddress: "Ta računalnik nima naslova v lokalnem omrežju.",
      download:
        "Programa cloudflared ni bilo mogoče prenesti. Preverite internetno povezavo tega računalnika in poskusite znova.",
      signIn:
        "Prijava v Cloudflare ni bila dokončana. Poskusite znova in potrdite na strani, ki se odpre.",
      tunnel: "Cloudflare ni nastavil tunela. Poskusite znova čez trenutek.",
      recordExists: "{{host}} že kaže drugam. Naj namesto tega kaže na ta tunel?",
      route:
        "Cloudflare ni ustvaril naslova. Preverite, ali je domena v računu Cloudflare, s katerim ste se prijavili.",
      tailscaleMissing:
        "Tailscale na tem računalniku ni nameščen. Namestite ga s strani tailscale.com, povežite ga in poskusite znova.",
      tailscaleStopped: "Tailscale je nameščen, vendar ni povezan. Povežite ga in poskusite znova.",
      addressUsed: "Ta naslov uporablja drug delovni prostor. Izberite drugo ime gostitelja.",
      tailscaleServe:
        "Tailscale ni odprl naslova. V njegovi skrbniški konzoli morate za tailnet morda vklopiti HTTPS.",
      failed: "Oddaljenega dostopa ni bilo mogoče spremeniti. Poskusite znova.",
    },
  },
  keepAwake: {
    title: "Preprečevanje spanja računalnika",
    off: "Izklopljeno",
    offHint: "Računalnik gre v spanje po svojih nastavitvah, tudi ko Boti delajo.",
    working: "Ko Boti delajo",
    workingHint: "Računalnik ne gre v spanje, dokler na njem dela vsaj en Bot.",
    always: "Vedno",
    alwaysHint: "Računalnik ne gre v spanje, dokler deluje Helpovi.",
    holding: "Spanje je zdaj preprečeno.",
    resting: "Spanje zdaj ni preprečeno.",
    lid: "Če zaprete pokrov prenosnika, gre ta vseeno v spanje.",
    notHere:
      "Helpovi tukaj deluje v vsebniku, zato ne more preprečiti spanja. Nastavite ga na računalniku, na katerem deluje vsebnik.",
    failed: "Tega ni bilo mogoče spremeniti. Poskusite znova.",
  },
  health: {
    title: "Stanje",
    logs: "Dnevniki",
    logsLine: "Kaj sta Hermes in ta strežnik zapisala med delovanjem",
    hermesLogs: "Kaj je Hermes zapisal na tem računalniku",
    issues: "Težave v nastavitvah",
    issuesNone: "Hermes na tem računalniku v nastavitvah Botov ne najde težav.",
    issuesCount_one: "{{count}} težava",
    issuesCount_two: "{{count}} težavi",
    issuesCount_few: "{{count}} težave",
    issuesCount_other: "{{count}} težav",
    issuesFailed: "Težav v nastavitvah ni bilo mogoče prebrati.",
    codex:
      "Pri modelih OpenAI za tega Bota namesto Hermesa odgovarja Codex. Helpovi tega ne podpira: Bot tam ne more uporabljati spomina in Helpovijevih orodij.",
    codexLeave: "Uporabi Hermes",
    codexLeaveFor: "Uporabi Hermes za Bota {{name}}",
    codexLeft: "{{name}} od naslednjega odgovora naprej uporablja Hermes",
    codexFailed: "Tega ni bilo mogoče spremeniti. Poskusite znova.",
    error: "Napaka",
    warning: "Opozorilo",
    audit: "Varnostni pregled",
    auditRun: "Preveri zdaj",
    auditRunning: "Preverjanje paketov, ki jih uporablja Hermes…",
    auditNever: "Še ni preverjeno",
    auditClean_one: "V {{count}} paketu ni znanih ranljivosti",
    auditClean_two: "V {{count}} paketih ni znanih ranljivosti",
    auditClean_few: "V {{count}} paketih ni znanih ranljivosti",
    auditClean_other: "V {{count}} paketih ni znanih ranljivosti",
    auditFound_one: "{{count}} znana ranljivost, preverjeni paketi: {{components}}",
    auditFound_two: "{{count}} znani ranljivosti, preverjeni paketi: {{components}}",
    auditFound_few: "{{count}} znane ranljivosti, preverjeni paketi: {{components}}",
    auditFound_other: "{{count}} znanih ranljivosti, preverjeni paketi: {{components}}",
    auditAt: "Preverjeno: {{day}}, {{time}}",
    auditFailed: "Pregled se ni končal. Hermes sporoča:",
    auditStartFailed: "Pregleda ni bilo mogoče začeti. Poskusite znova.",
    auditPrivacy:
      "Hermes na tem računalniku preveri pakete, ki jih uporabljajo on sam, njegovi vtičniki in povezave privzetega Bota. V OSV.dev, javno zbirko ranljivosti, pošlje samo imena in različice paketov.",
    fixedIn: "Popravljeno v različici: {{versions}}",
    noFix: "Popravljene različice še ni",
    severity: {
      critical: "Kritična",
      high: "Visoka",
      moderate: "Srednja",
      low: "Nizka",
      unknown: "Neocenjena",
    },
  },
  problems: {
    what: {
      value: "Nastavitev »{{setting}}« ima vrednost, ki je Hermes ne more uporabiti: {{now}}.",
      hidden: "Nastavitev »{{setting}}« ima vrednost, ki je Hermes ne more uporabiti.",
      timezone:
        "Časovni pas tega Bota, »{{now}}«, ne obstaja, zato njegova ura in rutine uporabljajo čas strežnika.",
      list: "Nastavitev »{{setting}}« ima seznam kot navadno besedilo, zato jo Hermes prezre: {{now}}",
      misplaced: "Nastavitev »{{setting}}« je tam, kjer je Hermes ne bere.",
      twice: "Nastavitev »{{setting}}« je tam dvakrat in Hermes prebere samo eno.",
      differs:
        "Nastavitev »{{setting}}« ima dve različni vrednosti: {{next}}, ki jo uporablja model tega Bota, in {{now}}, ki je Hermes ne bere.",
      servers: "Seznam strežnikov modelov, ki jih lahko uporablja ta Bot, ima napako.",
      backup:
        "Rezervni model tega Bota ni pravilno nastavljen, zato morda ne bo vskočil, ko glavni odpove.",
      unreadable: "Nastavitev tega Bota ni mogoče prebrati, zato morda ne bo odgovarjal.",
      other: "V nastavitvah tega Bota nekaj ni v redu.",
    },
    repair: {
      usual: "»Popravi« vrne Hermesovo vrednost: {{next}}.",
      cleared: "»Popravi« to vrednost odstrani in Hermes nadaljuje brez nje.",
      timezone: "»Popravi« ga odstrani in Bot obdrži časovni pas strežnika.",
      list: "»Popravi« besedilo spremeni v seznam, ki ga vsebuje, in od takrat velja: {{next}}",
      twice: "»Popravi« odstrani tistega, ki ga Hermes ne bere. Drugo se ne spremeni.",
    },
    fix: "Popravi",
    fixFor: "Popravi to nastavitev Bota {{name}}",
    fixed: "Nastavitev Bota {{name}} je popravljena",
    stays: "Hermes še vedno najde to težavo v nastavitvah Bota {{name}}",
    fixFailed: "Tega ni bilo mogoče popraviti. Poskusite znova.",
    undoFailed: "Stare vrednosti ni bilo mogoče vrniti. Poskusite znova.",
    ask: "Naj to popravi Bot",
    askFor: "Naj Bot popravi to nastavitev Bota {{name}}",
    mainOut:
      "Vašega glavnega Bota {{bot}} trenutno ni mogoče vprašati. Popravite povezavo strežnika s Hermesom in poskusite znova.",
    details: "Podrobnosti",
    message:
      "Hermes je v nastavitvah Bota {{name}} našel težavo. Popravi jo: najprej poglej nastavitev, spremeni jo z dejanjem za nastavitve, da jo lahko razveljavim, nato preveri, da težave ni več. Če je ne smeš spremeniti ali se vrednosti razlikujeta in ne moreš ugotoviti, katera je prava, ne spremeni ničesar in mi s preprostimi besedami povej, kaj storiti. Hermes pravi tole:",
  },
  logs: {
    title: "Dnevniki",
    intro:
      "Zadnje vrstice, najnovejša je na koncu. V njih je lahko tudi to, kar je Bot prebral ali napisal, zato jih vidite samo vi.",
    source: "Dnevnik",
    bot: "Bot",
    level: "Raven",
    search: "Iskanje",
    searchHint: "Prikaže samo vrstice s temi besedami.",
    refresh: "Osveži",
    sources: {
      errors: "Napake",
      agent: "Delo Botov",
      gateway: "Prehod",
      mcp: "Povezave",
      update: "Posodobitve Hermesa",
      server: "Strežnik Helpovi",
    },
    levels: {
      all: "Vse",
      info: "Informacije",
      warning: "Opozorila",
      error: "Napake",
    },
    lines: "Vrstice dnevnika",
    empty: "Ni ustreznih vrstic.",
    noServerLog:
      "Ta strežnik tukaj ni nameščen kot storitev, zato je njegov dnevnik tam, kjer je bil Helpovi zagnan.",
    failed: "Dnevnika ni bilo mogoče prebrati.",
  },
  server: {
    title: "Strežnik",
    intro: "Kako Hermes deluje na tem računalniku.",
    status: "Stanje",
    healthy: "Deluje brezhibno",
    degraded: "Zahteva pozornost",
    hermes: "Hermes",
    plugin: "Vtičnik Helpovi",
    pluginOff: "Ni vklopljen",
    pluginStopped:
      "Dokler vtičnik ni vklopljen, so funkcije delovnega prostora skrite. {{name}} ga lahko vklopi: v klepetu napišite, naj v Hermesu vklopi vtičnik helpovi.",
    background: "Sporočanje in rutine",
    running: "Deluje",
    stopped: "Ustavljeno",
    backgroundStopped:
      "Rutine in aplikacije za sporočanje čakajo, da bo to spet delovalo. {{name}} lahko to zažene, če tako napišete v klepetu.",
    storage: "Shramba",
    storageOk: "V redu",
    storageDegraded: "Zahteva pozornost",
    unknown: "Neznano",
    apps: "Aplikacije za sporočanje",
    appsCount: "Povezane: {{connected}} od {{configured}}",
    memory: "Pomnilnik",
    disk: "Disk",
    free: "Prosto: {{free}} od {{total}}",
    memoryElevated: "Pomnilnika zmanjkuje. Boti lahko delajo počasneje.",
    memoryCritical:
      "Pomnilnik je skoraj poln. Hermes se lahko ustavi, dokler se ga nekaj ne sprosti.",
    diskElevated: "Prostora na disku zmanjkuje.",
    diskCritical:
      "Disk je skoraj poln. Dokler ne sprostite prostora, se novo delo morda ne bo shranilo.",
    data: "Kje Hermes hrani podatke",
    dataLine: "Tukaj Hermes hrani klepete, spomin, rutine in tablo z nalogami s tega računalnika.",
    update: "Posodobitve Hermesa",
    checking: "Preverjanje…",
    upToDate: "Posodobljeno",
    updateAvailable: "Na voljo je novejši Hermes",
    behind_one: "Zaostaja za {{count}} spremembo",
    behind_two: "Zaostaja za {{count}} spremembi",
    behind_few: "Zaostaja za {{count}} spremembe",
    behind_other: "Zaostaja za {{count}} sprememb",
    updateUnknown: "Posodobitev trenutno ni mogoče preveriti.",
  },
  workspaces: {
    title: "Drugi delovni prostori na tem strežniku",
    refresh: "Osveži delovne prostore",
    loadFailed: "Seznama delovnih prostorov ni bilo mogoče naložiti. Osvežite ga.",
    empty: "To je edini delovni prostor na tem strežniku.",
    name: "Ime novega delovnega prostora",
    hint: "Vsak delovni prostor ima svoje račune, Bote in datoteke.",
    invalid: "Vnesite ime, dolgo od 1 do 80 znakov.",
    create: "Ustvari delovni prostor",
    making:
      "To lahko traja približno minuto, nato se odpre sam. Če zapustiš to stran, se priprava nadaljuje, delovni prostor pa lahko odpreš v Nastavitvah.",
    steps: {
      hermes: "Svoje mesto v Hermesu",
      plugin: "Povezava med Hermesom in Helpovijem",
      start: "Zbirka podatkov in prvi zagon",
    },
    createFailed:
      "Ni znano, ali je novi delovni prostor nastal. Preden poskusite znova, preverite seznam.",
    open: "Odpri",
    openNamed: "Odpri delovni prostor {{name}}",
    openFailed: "Tega delovnega prostora ni bilo mogoče odpreti. Poskusite znova.",
    unavailable: "Ni na voljo. Osvežite seznam in preverite znova.",
  },
  machines: {
    title: "Računalniki s Hermesom",
    primary: "Ta strežnik",
    unnamed: "Računalnik {{id}}",
    add: "Seznani drug računalnik",
    empty: "Ni še seznanjenih računalnikov.",
    refresh: "Osveži računalnike",
    loadFailed: "Računalnikov, povezanih s tem delovnim prostorom, ni bilo mogoče naložiti.",
    state: {
      online: "Povezan",
      pending: "Čaka na preverjanje",
      offline: "Brez povezave",
      paused: "Začasno ustavljen",
      unpaired: "Potrebna je seznanitev",
    },
    pending:
      "Delo čaka, dokler Helpovi ne preveri pravil delovnega prostora, proračunov, vtičnikov in dostopa do datotek.",
    paused: "Znova ga povežite, da bo spet imel dostop do delovnega prostora.",
    unpaired: "Če želite računalnik znova povezati, ustvarite novo kodo za seznanitev.",
    address: "Naslov računalnika",
    version: "Različica Hermesa",
    identity: "ID namestitve Hermesa",
    seen: "Zadnja povezava",
    never: "Nikoli",
    capabilities: "Sporočene funkcije",
    pluginFailed: "Vtičnika Helpovi ni bilo mogoče preveriti.",
    noModules: "Ni modulov",
    roster: "Seznam Botov",
    busyInput: "Sporočila, ko Bot dela",
    none: "Ni sporočenih funkcij",
    name: "Ime računalnika",
    invalid:
      "Vnesite od 1 do 64 znakov. Dovoljene so črke, številke, presledki, pike, podčrtaji, vezaji in oklepaji.",
    create: "Pridobi kodo za seznanitev",
    pairHelp:
      "Na drugem računalniku odprite namestitveni program spremljevalne aplikacije. Vnesite naslov HTTPS svojega delovnega prostora in to enkratno kodo.",
    expires: "Koda poteče ob {{time}} in izgine, ko zaprete to okno.",
    expired: "Koda je potekla. Zaprite to okno in zahtevajte novo.",
    pairFailed:
      "Kode ni bilo mogoče pridobiti. Preden poskusite znova, preverite seznam računalnikov.",
    rename: "Preimenuj",
    save: "Shrani ime",
    test: "Preizkusi povezavo",
    testing: "Preizkušanje povezave…",
    testOk: "Računalnik se je odzval.",
    testFailed: "Ni odziva. Preverite, ali spremljevalna aplikacija deluje, in poskusite znova.",
    disconnect: "Začasno ustavi povezavo",
    reconnect: "Znova poveži",
    rotate: "Zamenjaj ključ za seznanitev",
    recoveryId: "ID računalnika za obnovitev iz varnostne kopije",
    rotateWarning:
      "Ko ustvarite kodo, sedanji ključ takoj preneha veljati. Računalnik se lahko znova poveže šele po novi seznanitvi.",
    revoke: "Odvzemi dostop",
    revokeWarning:
      "Računalnik trajno izgubi dostop do tega delovnega prostora. Tega ni mogoče razveljaviti. Podatki na drugem računalniku ostanejo tam.",
    saving: "Shranjevanje sprememb…",
    failed:
      "Ni znano, ali je sprememba uspela. Preden poskusite znova, osvežite seznam računalnikov.",
  },
  maintenanceRisk:
    "Vzdrževanje lahko prekine tudi delo teh računalnikov: {{names}}. Znova povežite tiste brez povezave in uskladite posodobitev ali popravilo z računalniki, ki uporabljajo isti Hermes.",
  unknownMachine: "neznan računalnik",
  updates: {
    title: "Posodobitve Helpovija",
    notSetUp:
      "Samodejne posodobitve v tej različici niso nastavljene. Helpovi novih različic ne išče sam.",
    neverChecked: "Še ni preverjeno",
    checked: "Posodobljeno. Zadnje preverjanje: {{time}}.",
    checkedWaiting: "Zadnje preverjanje: {{time}}",
    check: "Preveri zdaj",
    checking: "Preverjanje…",
    checkFailed: "Preverjanje ni uspelo. Poskusite znova.",
    loadFailed: "Posodobitev Helpovija ni bilo mogoče naložiti.",
    problem: {
      unreachable:
        "Ob zadnjem preverjanju ni bilo odgovora. Helpovi poskusi znova v približno eni uri.",
      refused:
        "Zadnje preverjanje je našlo nekaj, česar ustvarjalci Helpovija niso podpisali. Helpovi tega ni uporabil in ta različica deluje naprej.",
      tooNew:
        "Izšla je nova različica, ki je ta ne zna prebrati. Na strežniku zaženite helpovi update ali namestite najnovejšo namizno aplikacijo.",
      older:
        "Zadnje preverjanje je našlo različico, ki je starejša od že znane. Helpovi je ni uporabil.",
    },
    quiet: {
      unreached:
        "Helpovi se že dva tedna ne more povezati z naslovom za posodobitve, zato mu morda manjkajo varnostne posodobitve. Preverite internetno povezavo strežnika.",
      old: "Helpovi že več mesecev ni našel ničesar novega. Če veste za novejšo različico, ta morda ne pride do tega strežnika.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Nujna varnostna posodobitev",
      security: "Varnostna posodobitev",
      ordinary: "Nova različica",
    },
    when: "Namesti se sama, ko vaši Boti končajo začeto delo. Najhitreje: {{from}}. Najpozneje: {{latest}}.",
    whenQuiet:
      "Namesti se sama, ko Helpovija nihče ne uporablja in vaši Boti končajo začeto delo. Najhitreje: {{from}}. Najpozneje: {{latest}}.",
    postponed: "Preloženo do: {{from}}. Nato se namesti sama. Najpozneje: {{latest}}.",
    hold: {
      hermes:
        "Potreben je Hermes {{hermes}} ali novejši. Najprej spodaj posodobite Hermes. Posodobitve Hermesa ni mogoče razveljaviti, zato je Helpovi ne začne sam.",
      shared:
        "Isti Hermes uporablja še en Helpovi na tem računalniku, zato se posodobitev ne namesti sama. Izberite primeren čas in jo namestite tukaj.",
      off: "Samodejna namestitev je izklopljena, zato posodobitev čaka na vas.",
      takenBack: "Nekdo je vrnil prejšnjo različico, zato se ta ne namesti sama.",
      failed: "Namestitev večkrat ni uspela, zato je Helpovi sam ne poskuša več.",
    },
    way: {
      container:
        "Ta Helpovi teče iz slike Docker. Preden ga posodobite, ustvarite varnostno kopijo in jo prenesite ali kopirajte v shrambo S3. Nato posodobite sliko tam, kjer jo gostite.",
      noService:
        "Ta strežnik nima storitve v ozadju, zato se ne more sam znova zagnati. Za nove različice na strežniku zaženite helpovi update.",
      development: "To je razvojni izvod. Nove različice dobi skupaj s svojo kodo.",
      workspace:
        "Za posodobitve vseh delovnih prostorov na tem strežniku skrbi prvi med njimi. Najdete jih v njegovih nastavitvah.",
    },
    backUpFirst: "Pojdi na varnostne kopije",
    notes: "Kaj se spremeni",
    install: "Namesti zdaj",
    postpone: "Preloži za en dan",
    installHint: "Med namestitvijo Helpovi minuto ali dve ni dosegljiv. Vaši Boti delajo naprej.",
    failedAction: "To ni uspelo. Stran zdaj kaže trenutno stanje.",
    running: {
      starting: "Nameščanje Helpovija {{version}}. Priprava…",
      downloading: "Nameščanje Helpovija {{version}}. Prenašanje…",
      checking: "Nameščanje Helpovija {{version}}. Preverjanje prenesene datoteke…",
      installing: "Nameščanje Helpovija {{version}}. Helpovi minuto ali dve ne bo dosegljiv…",
    },
    lastDone: "Helpovi {{version}} je bil nameščen: {{time}}.",
    lastFailed: "Namestitev Helpovija {{version}} ni uspela: {{time}}. {{why}}",
    why: {
      busy: "Potekalo je varnostno kopiranje ali druga sprememba. Helpovi bo poskusil znova.",
      download: "Prenos se ni dokončal.",
      refused: "Prenesena datoteka ni bila podpisana različica, zato je Helpovi ni uporabil.",
      hermes: "Hermes je prestar za to različico.",
      update: "Prejšnja različica deluje naprej.",
      interrupted: "Namestitev se je prekinila, prejšnja različica deluje naprej.",
    },
    automatic: "Samodejna namestitev posodobitev",
    automaticHint:
      "Helpovi nove različice pripravi v ozadju in preklopi nanje, ko ga nihče ne uporablja. Pred varnostno posodobitvijo in po njej dobite sporočilo.",
    automaticFailed: "Tega ni bilo mogoče spremeniti. Poskusite znova.",
    tell: {
      willTitle: "Helpovi {{version}} odpravlja varnostno težavo",
      willBody:
        "Posodobitev se namesti sama, ko vaši Boti končajo začeto delo. Najhitreje: {{from}}. Najpozneje: {{latest}}. Preložite jo lahko pod Nastavitve > Strežnik.\n\n{{notes}}",
      newTitle: "Izšel je Helpovi {{version}}",
      newBody: "Namestite ga, ko vam ustreza, pod Nastavitve > Strežnik.\n\n{{notes}}",
      needsTitle: "Helpovi {{version}} odpravlja varnostno težavo in čaka na vas",
      needs: {
        hermes:
          "Potreben je Hermes {{hermes}} ali novejši. Posodobitve Hermesa ni mogoče razveljaviti. Pod Nastavitve > Strežnik najprej posodobite Hermes, nato tam namestite Helpovi.",
        shared:
          "Isti Hermes uporablja še en Helpovi na tem računalniku, zato se posodobitev ne namesti sama. Izberite primeren čas in jo namestite pod Nastavitve > Strežnik.",
        off: "Samodejna namestitev je izklopljena. Posodobitev namestite pod Nastavitve > Strežnik.",
        container:
          "Ta Helpovi teče iz slike Docker. Najprej v Nastavitve > Varnostne kopije ustvarite kopijo in jo prenesite. Nato posodobite sliko tam, kjer jo gostite.",
        noService: "Za namestitev na strežniku zaženite helpovi update.",
      },
      doneTitle: "Helpovi {{version}} je nameščen",
      doneBody: "Zamenjal je različico {{from}}. Vse spet deluje.",
      failedTitle: "Helpovija {{version}} ni bilo mogoče namestiti",
      failedBody:
        "Različica {{from}} deluje naprej, Helpovi pa namestitve ne bo več poskusil sam. Kaj se je zgodilo, piše pod Nastavitve > Strežnik.",
      failedAgain:
        "Različica {{from}} deluje naprej. Helpovi bo sam poskusil znova. Kaj se je zgodilo, piše pod Nastavitve > Strežnik.",
      quietTitle: "Helpovi morda ne dobiva posodobitev",
      quietBody:
        "Ta strežnik že dolgo ni prejel svežega obvestila o posodobitvah. Razlog je naveden pod Nastavitve > Strežnik.",
    },
  },
  hermesCheck: {
    works: "Preverjeno: sporočilo in rutina delujeta",
    chats: "Preverjeno: rutina deluje, sporočilo ne",
    routines: "Preverjeno: sporočilo deluje, rutina ne",
    chatsAndRoutines: "Preverjeno: sporočilo in rutina ne delujeta",
    waiting: "Kmalu bosta preizkušena sporočilo in rutina",
    running: "Preizkušanje sporočila in rutine…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}, preverjeno: {{when}}",
    messageSaid: "Hermes o sporočilu sporoča: {{reason}}",
    routineSaid: "Hermes o rutini sporoča: {{reason}}",
    next: "Delo, ki ga to ustavi, čaka. Na strani »Za vas« lahko preverite znova.",
    cost: "Po vsaki posodobitvi Hermesa vaš glavni Bot dobi eno kratko sporočilo in zažene eno rutino, ki ničesar ne pošlje. Vsako od tega stane en majhen krog dela.",
  },
  hermesUpdate: {
    start: "Posodobi",
    startUntested: "Vseeno posodobi",
    untested: "Izšel je Hermes {{version}}, ki s tem Helpovijem še ni preizkušen",
    untestedAny: "Izšel je novejši Hermes, ki s tem Helpovijem še ni preizkušen",
    untestedHint:
      "Preizkušeno različico bo prinesla posodobitev Helpovija. Če Hermes posodobite zdaj, lahko deli Helpovija nehajo delovati, prejšnje različice Hermesa pa Helpovi ne more vrniti.",
    ahead: "Hermes {{version}} je novejši od različic, s katerimi je bil ta Helpovi preizkušen",
    aheadFine:
      "Vse, kar Helpovi uporablja, je še na voljo. Če se Hermes po novem drugače obnaša, se to tukaj ne vidi.",
    aheadUnknown: "Ni bilo mogoče preveriti, ali je vse, kar Helpovi uporablja, še na voljo.",
    aheadAffected:
      "Dokler ne posodobite Helpovija, ti deli morda ne bodo delovali: {{parts}}. Hermes ne ponuja več nečesa, kar potrebujejo.",
    part: {
      connection: "povezava s Hermesom",
      plugin: "Helpovijev vtičnik v Hermesu",
      chat: "klepet",
      bots: "Boti",
      groups: "skupine",
      models: "modeli in računi",
      connections: "povezave",
      passwords: "gesla in ključi",
      abilities: "zmožnosti",
      tasks: "naloge",
      routines: "rutine",
      memory: "spomin",
      files: "datoteke",
      messaging: "aplikacije za sporočanje",
      computer: "računalnik Botov",
      voice: "glas",
      apps: "aplikacije",
      settings: "nastavitve strežnika",
    },
    starting: "Začenjanje posodobitve…",
    waiting: "Posodobitev čaka na konec dela: {{names}}. Do takrat Hermes ne spremeni ničesar.",
    waitingAnyone:
      "Posodobitev čaka, da se konča delo v teku. Do takrat Hermes ne spremeni ničesar.",
    waitLeft_one:
      "Če delo traja več kot {{count}} minuto, se posodobitev ustavi in ne spremeni ničesar.",
    waitLeft_two:
      "Če delo traja več kot {{count}} minuti, se posodobitev ustavi in ne spremeni ničesar.",
    waitLeft_few:
      "Če delo traja več kot {{count}} minute, se posodobitev ustavi in ne spremeni ničesar.",
    waitLeft_other:
      "Če delo traja več kot {{count}} minut, se posodobitev ustavi in ne spremeni ničesar.",
    stopWork: "Ustavi delo in posodobi zdaj",
    cancel: "Prekliči posodobitev",
    cancelling: "Preklicovanje posodobitve…",
    updating: "Posodabljanje Hermesa…",
    fitting: "Hermes je posodobljen. Helpovi se pripravlja na novo različico…",
    steps: "Hermesovi koraki",
    passed: "Ta možnost ni več na voljo.",
    restarting: "Novi Hermes je nameščen. Helpovi se znova zaganja, da ga začne uporabljati…",
    restartingVersion:
      "Hermes {{version}} je nameščen. Helpovi se znova zaganja, da ga začne uporabljati…",
    done: "Novi Hermes je pripravljen in vaši Boti so spet dosegljivi.",
    doneVersion: "Hermes {{version}} je pripravljen in vaši Boti so spet dosegljivi.",
    note: "Nekaj morate po navodilih Hermesa narediti še sami:",
    notReached:
      "Hermes je posodobljen, vendar za Helpovi še ni dosegljiv. Ko popravite povezavo, bo spet na voljo.",
    failed: "Posodobitev se ni dokončala. Če kateri od Botov ne odgovarja, popravite povezavo.",
    refused: "Hermes ni začel posodobitve.",
    lost: "Helpovi posodobitvi ne more več slediti. Čez trenutek preverite znova. Če kateri od Botov ne odgovarja, popravite povezavo.",
    cancelled: "Posodobitev je preklicana. Nič se ni spremenilo.",
    notInstalled:
      "Ta strežnik ne deluje iz namestitve, ki bi jo Helpovi lahko posodobil, zato Hermes posodobite tam, kjer je bil nameščen.",
    elsewhere:
      "Tega Hermesa ne posodobite tukaj, ampak skupaj s tem, v čemer deluje, na primer s sliko vsebnika.",
    hermesSays: "Kaj sporoča Hermes",
  },
  whatsNew: {
    title: "Novosti",
    heading: "Novo v Helpoviju {{version}}",
    intro: "Helpovi je posodobljen. To so novosti.",
    row: "Novosti",
    rowHint: "Kaj prinaša ta različica Helpovija",
    done: "Razumem",
    open: "Odpri",
    notes: {
      restingFaces: {
        title: "Manj dela za vaš telefon",
        body: "Obraz Bota zdaj počiva, ko se nič ne dogaja, zato aplikacija na telefonu dela manj, ko je klepet odprt.",
      },
      appLockTime: {
        title: "Izberite, kdaj se aplikacija na telefonu zaklene",
        body: "Ko je zaklep aplikacije vklopljen, vam po kratkem pogledu v drugo aplikacijo ni več treba potrditi, kdo ste. Sami izberete, kako dolgo ste lahko odsotni.",
      },
      accessAtHome: {
        title: "Oddaljeni dostop je varneje spreminjati",
        body: "Zdaj se spreminja samo na računalniku, na katerem deluje Helpovi, zato nihče pomotoma ne prekine povezave svojega telefona.",
      },
      quietUpdates: {
        title: "Posodobitve se namestijo same",
        body: "Nove različice se zdaj namestijo, ko Helpovija nihče ne uporablja in noben Bot ne dela. Vam ni treba storiti ničesar. Lastnik lahko to izklopi.",
      },
      worksLocally: {
        title: "Brez prekinitev na računalniku, na katerem deluje Helpovi",
        body: "Namizna aplikacija na tem računalniku ne potrebuje več zunanje povezave. V brskalniku tam isto stran odprete brez nje, z enim klikom.",
      },
      everyDevice: {
        title: "Obvestila v vseh vaših napravah",
        body: "Telefon, brskalniki in namizna aplikacija zdaj hkrati dobijo iste novice. Če obvestila ni mogoče dostaviti, Helpovi poskusi znova.",
      },
      findSettings: {
        title: "Poiščite katero koli nastavitev",
        body: "Nastavitve so v treh skupinah, iskanje nad njimi pa odpre tisto, ki jo želite, točno na njenem mestu.",
      },
      keptForms: {
        title: "Začeto besedilo ostane",
        body: "Zaprite novo nalogo, rutino ali komentar na polovici in ob vrnitvi vas čaka, dokler je aplikacija odprta.",
      },
      openSource: {
        title: "Helpovi je odprtokoden",
        body: "Helpovi ima zdaj licenco Apache 2.0, zato ga lahko uporabljate, spreminjate in delite, tudi v svojem podjetju.",
      },
      remoteBack: {
        title: "Oddaljeni dostop se vrne sam",
        body: "Če se povezava, prek katere se Helpovi odpira od drugod, ustavi, se sama znova zažene. Vrne jo tudi popravilo.",
      },
      assistantsDoAll: {
        title: "Vaš asistent UI zmore vse, kar zmorete vi",
        body: "ChatGPT, Claude in drugi asistenti, ki jih povežete, zdaj vedo, kako se tukaj dela, in lahko naredijo vse, kar lahko vi, tudi z datotekami in nastavitvami.",
      },
      loginsFile: {
        title: "Dodajte več prijav hkrati",
        body: "Gesla izvozite iz brskalnika in datoteko izberite na strani »Gesla« pri Botu. Katere podatke za prijavo dobi Bot, izberete vi.",
      },
      fasterChat: {
        title: "Hitreje v klepetu",
        body: "Na vprašanje Bota odgovorite s številko izbranega odgovora, prejšnja sporočila prikličite s puščico navzgor, odgovor pa končajte tako, da napišete »ustavi«.",
      },
      lastDay: {
        title: "Rutine se lahko končajo same",
        body: "Rutini določite zadnji dan in po njem se ne zažene več.",
      },
      safeReturn: {
        title: "Starejše kopije delujejo, vrnitev je varnejša",
        body: "Helpovi zdaj obnovi tudi varnostne kopije iz prejšnjih različic, vrnitev na prejšnjo različico pa lahko povrne tudi vaše shranjene podatke.",
      },
      updateReady: {
        title: "Posodobitve se pripravijo v ozadju",
        body: "Od naslednje posodobitve naprej Helpovi novo različico prenese in preveri, preden jo namestite, zato boste čakali manj.",
      },
      ownModel: {
        title: "Glavni Bot obdrži svoj model",
        body: "Ko glavnemu Botu izberete model, ostane pri njem, tudi če spremenite privzeti model drugih Botov.",
      },
      saferConnections: {
        title: "Varnostna ranljivost je odpravljena",
        body: "Zaradi te ranljivosti bi lahko nekdo z interneta zaustavil Helpovi. Ta različica jo odpravi, vam pa ni treba storiti ničesar.",
      },
      oneYes: {
        title: "Ena odobritev za vse delo",
        body: "S polnim dostopom za delovni prostor Boti pošiljajo sporočila, spreminjajo zapise in kupujejo znotraj vaše omejitve, ne da bi znova vprašali. Daste ga enkrat v pravilniku delovanja.",
      },
      findsAndSettles: {
        title: "Glavni Bot poskrbi za to, kar najde",
        body: "S polnim dostopom trikrat na dan pregleda vaše povezane račune, uredi, kar je treba, in vam to pove v klepetu.",
      },
      untilDone: {
        title: "Boti nadaljujejo, dokler delo ni končano",
        body: "Pri delu z več koraki Bot sam nadaljuje, dokler ni vse končano. Ni vam več treba pisati »nadaljuj«.",
      },
      wholeLists: {
        title: "Dolgi seznami naenkrat",
        body: "Bot lahko za vsako vrstico dolgega seznama odgovori, kaj spremeni ali napiše in nobene vrstice ne dela dvakrat.",
      },
      outsideAssistants: {
        title: "Helpovi iz ChatGPT ali Claude",
        body: "Povežite asistenta UI, ki ga že uporabljate. Tukaj dela z vašimi pravicami, povezavo pa lahko kadar koli prekinete.",
      },
      freshChat: {
        title: "Klepet na čisto",
        body: "Napišite /new in prejšnja sporočila pustite za sabo. Še vedno jih lahko berete, Bot pa ohrani spomin, pravila in veščine.",
      },
      workspaceComputers: {
        title: "Boti delajo samo na računalnikih delovnega prostora",
        body: "Računalnike, na katerih teče Helpovi, uporabljajo v celoti, na vašem telefonu ali računalniku pa nikoli ne delajo. Z njiju pišete in gledate rezultate.",
      },
      mainBotEquips: {
        title: "Glavni Bot opremi druge Bote",
        body: "Orodja in dovoljenja, ki jih potrebujejo za delo, jim da brez spraševanja in vam to nato sporoči. Če želite odločati sami, na strani glavnega Bota znižajte, koliko odloča sam.",
      },
      botPlugins: {
        title: "Poiščite vtičnike za Bote",
        body: "Brskajte po novih orodjih na eni strani in jih dajte vsem Botom ali samo izbranim.",
      },
      routineSkill: {
        title: "Rutine sledijo zapisanim korakom",
        body: "Bot lahko zapiše, kako se ponavljajoče delo opravi in preveri. Vsak zagon temu sledi in po tem se preveri rezultat.",
      },
      workAsApp: {
        title: "Aplikacija za delo, ki traja",
        body: "Za naročila, izdelke ali stranke, ki jih spremlja več tednov, lahko Bot sestavi aplikacijo z zgodovino. Na začetku jo vidite samo vi.",
      },
      betterWay: {
        title: "Boti opazijo, da se vrtijo v krogu",
        body: "Pri dolgem delu se Bot ustavi in se vpraša, ali obstaja boljša pot.",
      },
      shorterRules: {
        title: "Pravila ostajajo kratka",
        body: "Ko je spomin vklopljen, Bot za spomin ponoči skrajša skupna pravila. Zgodovina sprememb ohrani vsa prejšnja besedila.",
      },
      newName: {
        title: "Novogent se zdaj imenuje Helpovi",
        body: "Spremenilo se je samo ime. Vaši Boti, klepeti, datoteke in nastavitve so enaki. Na telefon namestite aplikacijo Helpovi in se znova prijavite.",
      },
      botsAfterRestart: {
        title: "Boti se po vnovičnem zagonu vrnejo",
        body: "Po vnovičnem zagonu ali sistemski posodobitvi računalnika so bili lahko vsi Boti nedosegljivi. Zdaj vaši Boti ostanejo povezani.",
      },
      nextStep: {
        title: "Cilj, ki zaostaja, dobi naslednji korak",
        body: "Bot, ki je odgovoren za cilj, poišče delo, ki ga premakne naprej, ali vpraša vas. Cilj lahko kadar koli prevzamete.",
      },
      secondLook: {
        title: "Pomembno delo dobi drugi pregled",
        body: "Drugi Bot preveri številke, po katerih ljudje ukrepajo, in pošto, ki gre iz podjetja, preden je naloga končana. Preverjanje lahko z naloge odstranite.",
      },
      leftToBot: {
        title: "Nehajte odgovarjati na isto vprašanje",
        body: "Po petih preprostih odgovorih »da« na isto vrsto vprašanja vam stran »Za vas« ponudi, da to za 90 dni prepustite Botu.",
      },
      undoInChat: {
        title: "Razveljavite spremembo datoteke v klepetu",
        body: "Gumb »Razveljavi« je zdaj ob odgovoru, ki je spremenil datoteko ali stran.",
      },
      asksLess: {
        title: "Preverite, ali vas Boti sprašujejo manj",
        body: "Teden za tednom spremljajte, koliko vprašanj je zastavil Bot in koliko njegovega dela je bilo vrnjenega.",
      },
      phoneCatchesUp: {
        title: "Telefonska aplikacija zmore več",
        body: "S telefona načrtujte kartice, zaganjajte rutine ob dogodkih, upravljajte ljudi, pošto in spomin ter komentirajte datoteke.",
      },
      ownersRead: {
        title: "Lastniki lahko berejo vsak klepet",
        body: "Lastnik lahko odpre, kar ljudje pišejo Botom in v skupinah, a samo bere. Člani še naprej vidijo le svoje klepete in tiste, ki so deljeni z njimi.",
      },
      quietTopics: {
        title: "Mirne teme se pospravijo same",
        body: "Tema, v katero 30 dni nihče ni pisal, gre v arhiv. Pripete in tiste z odprtim delom ostanejo. Pišite v arhivirano in spet je tu.",
      },
      botMail: {
        title: "Posredujte pošto Botu",
        body: "Lastnik na strani Bota poveže nabiralnik z njim. Nato mu posredujte, na čem naj dela. Naslove, s katerih pišete, enkrat potrdite.",
      },
      meetingNotes: {
        title: "Naj Bot dela zapiske v klicu",
        body: "Z Botove strani ga pošljite v klic Google Meet. Potem preberete povzetek in odločitve ter naloge postavite na tablo.",
      },
      fileVersions: {
        title: "Vrnite se k prejšnji datoteki",
        body: "Ko Bot znova preda datoteko, prejšnje različice ostanejo. Odprite datoteko, da jih primerjate ali katero vrnete.",
      },
      mailStyle: {
        title: "Boti lahko pišejo pošto kot vi",
        body: "Izberite sporočila, ki ste jih poslali, in Boti se naučijo, kako pozdravite, odgovorite in zaključite. Sami določite, kaj od tega obdržijo.",
      },
      nameThings: {
        title: "Z @ pokažite na temo, nalogo ali datoteko",
        body: "V klepetu z Botom vtipkajte @ in izberite, kaj mislite. Bot potem prebere natanko to.",
      },
      decideAlone: {
        title: "Izberite, koliko Boti odločajo sami",
        body: "Za celo podjetje, ekipo ali posameznega Bota izberite »Vodeno«, »Običajno« ali »Samostojno«. Sporočila vodenega Bota zunanjim osebam počakajo na vas kot osnutki.",
      },
      sendsOutside: {
        title: "Boti zdaj pošiljajo zunanjim osebam",
        body: "Ko za delom stoji kdo v podjetju, gre Botovo sporočilo ven in se zabeleži v »Odločitve«. Delo, ki ga je začelo sporočilo od zunaj, še vedno počaka kot osnutek. Lastnik lahko v pravilniku delovanja zadrži vsako sporočilo.",
      },
      peopleRights: {
        title: "Dajte ljudem natanko to, kar potrebujejo",
        body: "Lastniki dosežejo vsakega Bota. Članu lahko posebej dovolite ustvarjati Bote, uporabljati delovno mapo, določati proračune ali vabiti ljudi.",
      },
      freshData: {
        title: "Stari podatki ne ostanejo več neopaženi",
        body: "Naštejte podatke, na katere se opira vaše podjetje, Bota, ki skrbi zanje, in kako stari smejo biti. Ko se preveč postarajo, ta Bot dobi nalogo, da jih osveži.",
      },
      routineChecked: {
        title: "Bot lahko preverja rezultate rutine",
        body: "Izberite Bota, ki prebere vsak rezultat rutine in zahteva popravke. Po dveh popravkih odloči oseba. Rutina, ki ne uspe, gre k Botu nad njim.",
      },
      signInCode: {
        title: "Koda po geslu",
        body: "Pod »Prijava in varnost« dodajte aplikacijo za preverjanje pristnosti. Prijava z geslom potem zahteva tudi njeno kodo.",
      },
      ownLayout: {
        title: "Uredite klepet po svoje",
        body: "Skrijte obe stranski vrstici, pripnite klepete na vrh seznama in izberite širino sporočil. Druge vaše naprave sledijo.",
      },
      menuBarPanel: {
        title: "Vaši Boti v menijski vrstici Maca",
        body: "Ikona namizne aplikacije v menijski vrstici odpre ploščo z vašimi delovnimi prostori, njihovimi Boti in hitrim klepetom.",
      },
      makingBot: {
        title: "Spremljajte, kako nastaja nov Bot",
        body: "Ko Hermes pripravlja novega Bota, njegova stran sproti pokaže vsak končani korak. Stran lahko zapustite, Bot bo vseeno nastal.",
      },
      languageLook: {
        title: "Vaš jezik in videz že od začetka",
        body: "Kdor pride na novo, najprej izbere jezik in videz za svojo napravo. Na začetku je izbran jezik naprave, če ni na voljo, pa angleščina.",
      },
      securityUpdates: {
        title: "Varnostne posodobitve se namestijo same",
        body: "Helpovi zdaj sam namesti svoje varnostne posodobitve in o tem obvesti lastnika. Kjer to ni mogoče, na primer v Dockerju, lastnik vidi obvestilo, ki pove, kaj je treba narediti. Samodejno namestitev lahko lastnik izklopi pod Nastavitve > Strežnik.",
      },
      botsCall: {
        title: "Boti vas lahko pokličejo",
        body: "Bot vas lahko pokliče v Helpoviju, kadar ste ga za to prosili ali kadar gre za kaj pomembnega. Sami izberete, kateri Boti vas lahko kličejo in kdaj.",
      },
      setupInChat: {
        title: "Začetna nastavitev v pogovoru z Botom",
        body: "Glavni Bot v klepetu vodi lastnika skozi začetno nastavitev in po njegovi potrditvi večino uredi sam.",
      },
      designedCards: {
        title: "Lepše kartice vaših Botov",
        body: "Kar Bot nariše v odgovoru, je zdaj na kartici s prostorom ob robovih ter s svojimi pisavami in ikonami. Boti začnejo s petnajstimi dodelanimi predlogami in izvedo, če je bilo besedilo težko berljivo ali je segalo čez rob kartice.",
      },
      cardsEverywhere: {
        title: "Narisane kartice brez čakanja na splet",
        body: "Kartica, ki jo nariše Bot, ne čaka več na pisave ali sloge z drugega spletnega mesta. Prikaže se tudi, ko Helpovi odprete na naslovu brez https.",
      },
      repliesStay: {
        title: "Odgovori ostanejo na mestu",
        body: "Odgovor ali stran, ki ste jo iz njega odprli čez cel zaslon, se ne zapre več in ne izgine za trenutek, ko Bot takoj zatem začne naslednji odgovor.",
      },
      onAMac: {
        title: "Preizkušeno na Macu",
        body: "Helpovi je zdaj preizkušen na Macu s čipom Apple: namizna aplikacija, strežnik v ozadju, posodobitve in Cloudflare Tunnel.",
      },
      pullToRefresh: {
        title: "Na telefonu povlecite za osvežitev",
        body: "V aplikaciji, dodani na začetni zaslon telefona, povlecite navzdol z vrha strani in znova se bo naložila v najnovejši različici.",
      },
      pagesAfterUpdate: {
        title: "Strani se po posodobitvi odprejo",
        body: "Stran, ki je ostala odprta še od pred posodobitve, sama naloži novo različico in se ne ustavi več z napako.",
      },
      memoryCap: {
        title: "Spomin deluje z več modeli",
        body: "Spomin zdaj vsak model vpraša na način, ki ga ta pričakuje, zato se lahko iz pogovorov učijo tudi modeli, kot je DeepSeek.",
      },
      notePlaces: {
        title: "Obvestila odprejo pravo mesto",
        body: "Obvestilo o odgovoru odpre klepet prav pri tem odgovoru, tudi v aplikaciji, dodani na začetni zaslon telefona. Prošnja za prevzem nadzora nad računalnikom odpre to prošnjo.",
      },
      memoryFormat: {
        title: "Spomin se uči z več modeli",
        body: "Model za spomin, ki zavrne zahtevano obliko odgovora, zdaj odgovori brez nje, zato spomin ohrani, kar izve iz pogovorov.",
      },
      liveChat: {
        title: "Odgovori, ki jim lahko sledite",
        body: "Odgovor se prikazuje sproti, ko ga Bot piše, tudi na telefonu. Urejeno sporočilo je vidno takoj, besedilo v korakih Bota pa lahko kopirate.",
      },
      pauseAll: {
        title: "Začasna ustavitev vseh",
        body: "Eno stikalo ustavi vse Bote: rutine in novi odgovori počakajo, dokler nekdo ne nadaljuje, delo v teku pa se dokonča.",
      },
      forYou: {
        title: "»Za vas« kot seznam",
        body: "Vse, kar čaka na vas, je na enem seznamu, najnovejše na vrhu. Vsaka zadeva se odpre ob njem, tam odgovorite in odgovor lahko tudi razveljavite.",
      },
      views: {
        title: "Pogledi za podatke Botov",
        body: "Boti lahko rezultate v odgovorih prikažejo s shranjenim pogledom. Na strani »Pogledi« si oglejte ali odstranite poglede svojega delovnega prostora.",
      },
      calls: {
        title: "Bot vas med klicem sliši sproti",
        body: "Posluša vas, že ko govorite, odgovori v vašem jeziku in začne govoriti, še preden je ves zvok pripravljen.",
      },
      planBudget: {
        title: "Koliko paketa je še ostalo",
        body: "Pri Botu, ki dela v okviru naročniškega paketa, stran »Proračun« pokaže, koliko paketa je še na voljo.",
      },
      restoreBackup: {
        title: "Obnovitev kopije v aplikaciji",
        body: "Vi ali Bot lahko na strani »Varnostne kopije« obnovite delovni prostor iz varnostne kopije.",
      },
      usageHistory: {
        title: "Zgodovina uporabe",
        body: "Koliko so stali Boti in koliko žetonov so uporabili, po storitvah, modelih in Botih, za 7, 30 ali 90 dni.",
      },
      pageLinks: {
        title: "Povezave do prave strani",
        body: "Ko vas Bot usmeri na nastavitev, povezava odpre to stran v aplikaciji. Kadar stoji sama, je prikazana kot kartica.",
      },
      reviews: {
        title: "Preglejte predloge Bota enega za drugim",
        body: "Vsako možnost, ki vam jo Bot da v pregled, odobrite, spremenite z opombo ali preskočite, nato pošljite vse skupaj.",
      },
      tasksLine: {
        title: "Odprte naloge Bota nad klepetom",
        body: "Vrstica nad poljem za sporočilo našteje, kaj Bota še čaka, vsako nalogo pa lahko odprete kar tam.",
      },
      learning: {
        title: "Izberite, kako se Bot uči",
        body: "Na strani s spominom Bota vklopite ali izklopite samostojno učenje ali pa določite, naj vpraša, preden si kaj zapomni.",
      },
      filePanel: {
        title: "Datoteke se odprejo ob klepetu",
        body: "Datoteka, ki vam jo Bot preda, se odpre v stranski plošči, zato jo preberete, ne da bi zapustili pogovor.",
      },
    },
  },
  about: {
    title: "O aplikaciji",
    versionRow: "Različica",
    hermes: "Hermes",
    connection: "Povezava",
    connected: "Povezano",
    notConnected: "Ni povezano",
    chats: "Kje so vaši klepeti",
    chatsLine: "V Hermesu na tem strežniku.",
    license: "Licenca",
    licenseLine: "Apache License 2.0. Helpovi je brezplačen in odprtokoden, tudi za podjetja.",
    diagnostics: "Prenesi diagnostično datoteko",
    diagnosticsPreparing: "Pripravljanje…",
    diagnosticsFooter:
      "Različice in nastavitve za podporo. Pri ključih je navedeno samo, ali so nastavljeni, sporočil, spomina in datotek pa v njej ni. Nič se nikamor ne pošlje.",
    diagnosticsFailed: "Diagnostične datoteke ni bilo mogoče pripraviti. Poskusite znova.",
  },
};
