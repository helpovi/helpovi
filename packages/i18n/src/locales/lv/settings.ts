import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "Iestatījumi",
  loadError: "Serveris pašlaik neatbild. Pārbaudiet, vai tas darbojas, un mēģiniet vēlreiz.",
  hermesOffline: "Hermes pašlaik neatbild. Pārbaudiet, vai tas darbojas, un mēģiniet vēlreiz.",
  repair: {
    intro:
      "Labošanas laikā Helpovi no jauna atrod Hermes, atjaunina tā vārtejas pakalpojumu un pārbauda savienojumu. Darbvietas dati nemainās.",
    start: "Labot savienojumu",
    running: "Labo…",
    reason: "Ko ziņo Hermes",
    done: "Salabots. Helpovi atkal sasniedz Hermes.",
    restarting: "Salabots. Helpovi restartējas, lai to izmantotu…",
    notDone: "Helpovi joprojām nesasniedz Hermes. Iemesls redzams pēdējos soļos augstāk.",
    failed: "Labošana apstājās pusceļā. Mēģiniet vēlreiz.",
    notInstalled: "Šis serveris nav instalēts tā, lai Helpovi varētu to salabot.",
  },
  readOnly: "To var mainīt tikai īpašnieks.",
  mainBot: {
    fallback: "Galvenais Bots",
  },
  sections: {
    label: "Iestatījumu sadaļas",
    setup: "Iestatīšana",
    account: "Konts",
    company: "Darbvieta",
    models: "Modeļi",
    notifications: "Paziņojumi",
    security: "Drošība",
    assistants: "MI asistenti",
    remoteAccess: "Attālā piekļuve",
    backups: "Rezerves kopijas",
    memory: "Atmiņa",
    server: "Serveris",
    changes: "Izmaiņu vēsture",
    deleted: "Dzēstie",
    about: "Par Helpovi",
  },
  groups: {
    you: "Jūs",
    workspace: "Darbvieta un Boti",
    server: "Serveris un piekļuve",
  },
  search: {
    label: "Meklēt iestatījumos",
    results: "Atrastie iestatījumi",
    found_zero: "Atrasti {{count}} iestatījumi",
    found_one: "Atrasts {{count}} iestatījums",
    found_other: "Atrasti {{count}} iestatījumi",
    none: "Šāda iestatījuma nav. Pamēģiniet citu vārdu.",
    everywhere: "Meklēt visā Helpovi",
  },
  frame: {
    person: "{{name}}, {{title}}",
    line: "{{company}} · {{person}}",
  },
  index: {
    titleEmail: "{{title}} · {{email}}",
    services_zero: "{{count}} pakalpojumu",
    services_one: "{{count}} pakalpojums",
    services_other: "{{count}} pakalpojumi",
    quiet: "Klusums {{start}}–{{end}}",
    devices_zero: "{{count}} ierīču",
    devices_one: "{{count}} ierīce",
    devices_other: "{{count}} ierīces",
    version: "Versija {{version}}",
    serverHealthy: "Darbojas labi",
    serverDegraded: "Vajadzīga uzmanība",
    serverUnreachable: "Hermes neatbild",
  },
  account: {
    title: "Konts",
    intro: "Jūsu vārdu un attēlu redz visi šajā darbvietā.",
  },
  company: {
    title: "Darbvieta",
    intro: "Nosaukums, krāsa un logotips visiem šajā darbvietā ir vienādi.",
    name: "Nosaukums",
    nameHint: "Redzams pie darbvietas ikonas, izvēlnēs un lapā „Darbvieta”.",
    nameFailed: "Neizdevās saglabāt nosaukumu. Mēģiniet vēlreiz.",
    saveName: "Saglabāt nosaukumu",
    timeZone: "Laika josla",
    timeZoneNote:
      "Pēc šī laika darbojas jaunas rutīnas un nedēļas pārskati. Esošajām rutīnām laika josla nemainās.",
    timeZoneFailed: "Neizdevās saglabāt laika joslu. Mēģiniet vēlreiz.",
    contents: "Šajā darbvietā",
    teams: "Komandas",
    budget: "Budžets",
    monthlyLimit: "Mēneša limits",
    noLimit: "Nav",
    spent: "Šomēnes iztērēts",
    spentShare: "{{spent}} · {{share}}%",
  },
  rows: {
    models: "Modeļi",
    modelsNone: "Vēl nav",
    bots: "Boti",
    people: "Cilvēki",
    transfer: "Pārcelšana un nodošana",
    backupsOn: "Ieslēgtas",
    backupsOff: "Izslēgtas",
  },
  chat: {
    title: "Čats",
    steps: "Rādīt soļus, kamēr Bots strādā",
    stepsNote: "Kad izslēgts, redzams tikai pēdējais solis. Pieskarieties tam, lai redzētu visus.",
    lookout: "Rādīt piebildes, kamēr Bots strādā",
    lookoutNote:
      "Kad Bots pabeidz ilgāku darbu, čatu īsi pārbauda. Piebilde var norādīt uz vienu lietu, ko būtu žēl palaist garām. Pārbaudei izmanto paša Bota modeli.",
    suggest: "Ieteikt nākamo ziņu",
    suggestNote:
      "Pēc atbildes tukšais ziņas lauks rāda, ko varētu jautāt tālāk. Tas tiek nosūtīts tikai tad, kad nosūtāt. Katrs ieteikums ir vēl viens īss pieprasījums Bota modelim, kas mazliet maksā.",
  },
  appearance: {
    title: "Izskats",
    theme: "Motīvs",
    system: "Sistēmas",
    light: "Gaišs",
    dark: "Tumšs",
    sample: "A",
    textSize: "Teksta lielums",
    small: "Mazs teksts",
    default: "Noklusējuma lielums",
    large: "Liels teksts",
    larger: "Lielāks teksts",
    largest: "Vislielākais teksts",
    note: "Glabājas kontā, tāpēc izskats ir vienāds visās ierīcēs, kurās pierakstāties.",
    columnsNote: "Ekrānā paliek tikai lapa. Atgrieziet tās ar {{keys}}",
    companyColour: "Darbvietas krāsa",
    companyColourNote:
      "Šādā krāsā visi redz ikonu izvēlnes augšā. Izvēlieties krāsu, pēc kuras atšķirt savas darbvietas.",
    companyColourFailed: "Neizdevās mainīt krāsu. Mēģiniet vēlreiz.",
    companyLogo: "Darbvietas logotips",
    companyLogoNote:
      "Šo logotipu visi redz platā ekrānā pa kreisi, pārlūka cilnē un datora lietotnes darbvietu sarakstā.",
    companyLogoFailed: "Neizdevās mainīt logotipu. Mēģiniet vēlreiz.",
  },
  picture: {
    choose: "Izvēlēties attēlu",
    change: "Mainīt",
    remove: "Noņemt",
    unreadable: "Šo failu Helpovi nevar nolasīt kā attēlu. Izvēlieties PNG, JPEG, WebP vai SVG.",
  },
  profile: {
    title: "Profils",
    picture: "Jūsu attēls",
    pictureNote: "To pie jūsu vārda redz visi šajā darbvietā.",
    pictureFailed: "Neizdevās mainīt attēlu. Mēģiniet vēlreiz.",
    name: "Vārds",
    nameHint: "Vārds, ko redz citi šajā darbvietā.",
    nameEmpty: "Ierakstiet vārdu.",
    nameFailed: "Neizdevās mainīt vārdu. Mēģiniet vēlreiz.",
    save: "Saglabāt",
    email: "E-pasts",
  },
  language: {
    title: "Valoda",
    beta: "{{name}} (beta)",
  },
  timeZone: {
    title: "Laika josla",
    note: "Visus laikus rāda un iestata pēc šīs laika joslas.",
    device: "Automātiski ({{zone}})",
    server: "Servera laiks",
    company: "Darbvietas laiks",
  },
  signOut: "Izrakstīties",
  signingOut: "Izraksta…",
  signOutFailed: "Neizdevās izrakstīties. Pārbaudiet savienojumu un mēģiniet vēlreiz.",
  backups: {
    title: "Rezerves kopijas",
    intro:
      "Pēc jūsu grafika Helpovi veido rezerves kopijas darbvietas ierakstiem, kontiem, darba mapei un atmiņai, kā arī katra savienotā datora Botiem, sarunām un rutīnām.",
    unavailable:
      "Šis serveris darbojas bez instalācijas mapes, tāpēc rezerves kopijas neveido. Apturiet Helpovi un pats nokopējiet tā datu mapi.",
    unavailableRestore:
      "Lai atgrieztos pie agrāka stāvokļa, apturiet Helpovi, atlieciet datu mapi no savas kopijas un palaidiet to vēlreiz.",
    off: {
      title: "Veidojiet darbvietas rezerves kopijas pēc grafika",
      body: "Katra rezerves kopija ir šifrēta ar atkopšanas atslēgu, kas ir tikai jums. Bez tās kopiju nevar atvērt neviens, arī Helpovi ne.",
      start: "Ieslēgt rezerves kopijas",
      bodyKept:
        "Rezerves kopijas turpinās ar atkopšanas atslēgu, ko saglabājāt iepriekš. Ja tās jums vairs nav, izveidojiet jaunu.",
      resume: "Ieslēgt ar saglabāto atslēgu",
    },
    key: {
      title: "Jūsu atkopšanas atslēga",
      body: "Glabājiet to paroļu pārvaldniekā vai izdrukājiet un nolieciet drošā vietā. Ar to var atvērt visas turpmākās rezerves kopijas. Helpovi atslēgu neglabā un vēlreiz parādīt nevarēs.",
      replacing:
        "Līdzšinējās rezerves kopijas joprojām var atvērt tikai ar veco atslēgu. Paturiet to, kamēr šīs kopijas pastāv.",
      copy: "Kopēt",
      copied: "Nokopēta",
      save: "Saglabāt kā failu",
      fileName: "helpovi-atkopsanas-atslega.txt",
      fileText:
        "# Helpovi atkopšanas atslēga\n# Ar to var atvērt rezerves kopijas, kas izveidotas ar šo atslēgu: helpovi restore --key-file <šis fails> vai age -d -i <šis fails>.\n{{key}}\n",
      saved: "Atkopšanas atslēgu saglabāju",
      turnOn: "Ieslēgt rezerves kopijas",
      useNew: "Izmantot jauno atslēgu",
      cancel: "Atcelt",
      failed: "Neizdevās izveidot atslēgu. Mēģiniet vēlreiz.",
      gone: "Pēc šīs atkopšanas atslēgas tika izveidota cita, tāpēc rezerves kopijas šo neizmanto. Izveidojiet jaunu atslēgu un saglabājiet to.",
    },
    status: {
      title: "Statuss",
      last: "Pēdējā rezerves kopija",
      never: "Vēl nav",
      next: "Nākamā rezerves kopija",
      soon: "Pēc dažām minūtēm",
      running: "Veido rezerves kopiju",
      now: "Izveidot tagad",
      failed: "Pēdējo rezerves kopiju neizdevās izveidot",
    },
    steps: {
      hermes: "Kopē Botus",
      database: "Kopē Helpovi ierakstus",
      memory: "Kopē atmiņu",
      archive: "Šifrē rezerves kopiju",
      folder: "Kopē uz mapi",
      s3: "Augšupielādē krātuvē",
    },
    problems: {
      off: "Rezerves kopijām vēl nav atkopšanas atslēgas.",
      notInstalled: "Šis serveris rezerves kopijas neveido.",
      busy: "Jau notiek cita kopēšana vai atjaunošana. Mēģiniet vēlreiz, kad tā beigsies.",
      changed:
        "Rezerves kopijas veidošanas laikā Boti strādāja, tāpēc kopija netika paturēta. Mēģiniet vēlreiz, kad tie beigs.",
      hermes:
        "Hermes neizdevās izveidot savu rezerves kopiju. Pārbaudiet, vai tas darbojas, un mēģiniet vēlreiz.",
      database: "Neizdevās nolasīt Helpovi ierakstus.",
      archive: "Neizdevās ierakstīt rezerves kopiju. Pārbaudiet, vai servera diskā ir brīva vieta.",
    },
    missingMachines:
      "Pēdējā rezerves kopijā trūkst datu no viena vai vairākiem pārī savienotiem datoriem. Pirms atjaunojat darbvietu, savienojiet tos vēlreiz un izveidojiet jaunu kopiju.",
    missingMemory:
      "Pēdējā rezerves kopijā nav atmiņas datubāzes, jo atmiņas pakalpojums nedarbojās. Tā stāvoklis redzams sadaļā Iestatījumi > Atmiņa.",
    missingHermesFiles:
      "Pēdējā rezerves kopijā Hermes neiekļāva dažus failus. Viss pārējais tajā ir.",
    missingMemoryElsewhere:
      "Atmiņa darbojas kā atsevišķs pakalpojums, kura kopiju Helpovi no šejienes nevar izveidot, tāpēc tās datubāze kopijā nav. Izveidojiet tās rezerves kopiju tur, kur tā darbojas. Atjaunošana to atstāj, kā ir.",
    sameVolume:
      "Helpovi darbojas konteinerā, un šīs rezerves kopijas ir tajā pašā sējumā, kur darbvieta. Ja sējums pazudīs, pazudīs arī tās. Iestatiet zemāk kopēšanu uz S3 krātuvi vai lejupielādējiet kopiju un glabājiet to citur.",
    leftOut: {
      title: "Kā rezerves kopijā nav",
      signIns:
        "Vietnes, kurās Boti ir pierakstījušies pārlūkā. Pēc atjaunošanas pierakstiet tos vēlreiz.",
      downloads:
        "Kas Botu rīkiem lejupielādējams vēlreiz, piemēram, lokālie modeļi, programmas un kešatmiņas. Pirmā lietošana pēc atjaunošanas prasa ilgāku laiku.",
      memory: "Datubāze atmiņas pakalpojumam, ko Helpovi pats nedarbina.",
    },
    folderFailed: "Pēdējo rezerves kopiju neizdevās pārkopēt uz mapi.",
    s3Failed: "Pēdējo rezerves kopiju neizdevās augšupielādēt krātuvē.",
    kept: {
      title: "Serverī",
      footer_zero: "Servera mapē {{location}}. Katrā vietā glabājas {{count}} jaunākās kopijas.",
      footer_one: "Servera mapē {{location}}. Katrā vietā glabājas {{count}} jaunākā kopija.",
      footer_other: "Servera mapē {{location}}. Katrā vietā glabājas {{count}} jaunākās kopijas.",
      incomplete: "Nepilnīga rezerves kopija",
      memory: "ar atmiņu",
      beforeRestore: "izveidota pirms atjaunošanas",
      download: "Lejupielādēt rezerves kopiju: {{date}}",
      none: "Pirmā rezerves kopija parādīsies šeit, kad būs gatava.",
    },
    schedule: {
      title: "Kad",
      shortcuts: "Ātrā izvēle",
      nightly: "Katru nakti plkst. 04:00",
      sixHours: "Ik pēc 6 stundām",
      hourly: "Katru stundu",
      weekly: "Svētdienās plkst. 04:00",
      custom: "Savs grafiks",
      clock: "Pēc servera laika ({{zone}}).",
      label: "Cron izteiksme",
      hint: "Minūte, stunda, mēneša diena, mēnesis un nedēļas diena pēc servera laika ({{zone}}).",
      next: "Nākamās reizes: {{runs}}.",
      invalid:
        "Tāds grafiks nedarbosies. Ierakstiet piecus laukus, piemēram, 0 4 * * * katrai naktij plkst. 04:00.",
      save: "Saglabāt",
      footer:
        "Ja serveris bija izslēgts un kopiju nokavēja, to izveidos, tiklīdz serveris atkal darbosies. Ar „Izveidot tagad” kopiju var izveidot jebkurā brīdī.",
    },
    keep: {
      title: "Glabāšana",
      label: "Rezerves kopiju skaits katrā vietā",
      roomLabel: "Lielākais apjoms katrā vietā, GB",
      roomHint:
        "Ja limita nav, atstājiet tukšu. Vispirms dzēš vecākās kopijas, bet jaunākā paliek arī tad, ja ir lielāka.",
      roomInvalid: "Ievadiet veselu GB skaitu vai atstājiet tukšu.",
      hint: "Kad izveido jaunu kopiju, vecāko izdzēš.",
      invalid: "Ievadiet veselu skaitli no 1 līdz {{max}}.",
      save: "Saglabāt",
    },
    folder: {
      title: "Kopēt uz mapi",
      footer:
        "Mape servera datorā, piemēram, citā diskā vai tāda, ko augšupielādē sinhronizācijas lietotne. Katru rezerves kopiju pārkopē arī uz turieni.",
      label: "Mape",
      hint: "Esošas mapes pilns ceļš, piemēram, /mnt/backup/helpovi",
      none: "Nav",
      save: "Saglabāt",
      remove: "Pārtraukt kopēšanu",
      unwritable:
        "Helpovi nevar rakstīt šajā mapē. Pārbaudiet, vai tā pastāv un vai serveris drīkst tajā rakstīt.",
    },
    s3: {
      title: "Kopēt uz S3 krātuvi",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2 vai jebkura krātuve ar S3 API. Katru rezerves kopiju šifrētu augšupielādē arī tur.",
      endpoint: "Galapunkts",
      endpointHint:
        "Piemēram, https://<account>.r2.cloudflarestorage.com vai https://s3.eu-central-1.amazonaws.com",
      region: "Reģions",
      regionHint: "Pakalpojumam Cloudflare R2: auto",
      bucket: "Bucket nosaukums",
      prefix: "Mape šajā bucket",
      prefixHint: "Neobligāti, beigās /, piemēram, helpovi/",
      accessKeyId: "Piekļuves atslēgas ID",
      secretAccessKey: "Slepenā piekļuves atslēga",
      secretKept: "Lai paturētu saglabāto, atstājiet tukšu",
      save: "Pārbaudīt un saglabāt",
      remove: "Pārtraukt augšupielādi",
      refused:
        "Krātuve atslēgas noraidīja ({{code}}). Pārbaudiet bucket nosaukumu un atslēgas tiesības.",
      unreachable: "Krātuve neatbild. Pārbaudiet galapunktu.",
      needsSecret: "Ievadiet slepeno piekļuves atslēgu.",
    },
    recovery: {
      title: "Atkopšanas atslēga",
      newKey: "Izveidot jaunu atkopšanas atslēgu",
      newKeyHint: "Ja atslēgu, iespējams, ir redzējis kāds cits",
    },
    turnOff: "Izslēgt rezerves kopijas",
    turnedOff: "Rezerves kopijas izslēgtas",
    undo: "Atsaukt",
    saved: "Rezerves kopiju iestatījumi saglabāti",
    row: {
      failed: "Neizdevās izveidot pēdējo kopiju",
      copyFailed: "Pēdējā kopēšana neizdevās",
    },
    tell: {
      title: "Rezerves kopijas netiek veidotas",
      copyTitle: "Rezerves kopijas netiek kopētas",
      body: "{{why}} Helpovi mēģinās vēlreiz nākamajā grafika laikā. Kas tam vajadzīgs, skatiet lapā [Iestatījumi > Rezerves kopijas](/settings/backups).",
    },
    restore: {
      title: "Atjaunošana",
      footer:
        "Lai atjaunošanu varētu atsaukt, Helpovi vispirms izveido šī servera rezerves kopiju. Atjaunojot tiek aizstāti darbvietas dati un visi tiek izrakstīti. Ja kādam pēc kopijas izveides Bots ir atņemts, tas netiek atdots. Jaunā datorā sākumā savus Botus patur tikai īpašnieki. Lai visi vienā reizē atgūtu savus Botus, lapas „Komandas struktūra” sadaļā „Pēdējās izmaiņas struktūrā” izvēlieties „Atsaukt”.",
      pairing:
        "Katrā pārī savienotajā datorā atveriet Helpovi datora lietotni. Izmantojiet šī datora arhīvu no atjaunotās rezerves kopijas un jaunu savienošanas kodu no darbvietas.",
      start: "Atjaunot no rezerves kopijas",
      startHint: "No servera, mapes, krātuves vai faila šajā ierīcē",
      container:
        "Šeit Helpovi darbojas konteinerā. Atjaunošana aptur konteineru un ieliek kopiju vietā, kad tas atkal startē. Docker un Coolify startē to paši, ja vien restartēšanas politika nav izslēgta. Tad startējiet to paši.",
      noService: {
        title: "Šis serveris nevar pats restartēties",
        body: "Lai atjaunotu datus no rezerves kopijas, Helpovi apstājas, bet šeit nav pakalpojuma, kas to palaistu vēlreiz. Servera datorā palaidiet helpovi restore un norādiet rezerves kopijas failu.",
      },
      last: "Pēdējā atjaunošana",
      stages: {
        fetching: "Lejupielādē rezerves kopiju no krātuves",
        opening: "Atver rezerves kopiju",
        undoPoint: "Kopē pašreizējos datus, lai atjaunošanu varētu atsaukt",
        stopping: "Aptur Helpovi un tā Botus",
        hermes: "Atjauno Botus",
        database: "Atjauno Helpovi ierakstus",
        workspace: "Atjauno darba mapi",
        memory: "Atjauno atmiņu",
        starting: "Palaiž Helpovi",
      },
      restarting:
        "Kamēr atjauno datus, Helpovi ir apturēts. Kad tas atkal darbosies, šī lapa turpinās pati.",
      done: "Šis serveris ir atjaunots no rezerves kopijas ({{date}}).",
      undo: "Lai to atsauktu, ar to pašu atkopšanas atslēgu atjaunojiet kopiju, kas izveidota pirms tam ({{backup}}).",
      changedUndo:
        "Daļa rezerves kopijas jau ir atjaunota. Lai atgrieztos pie iepriekšējā stāvokļa, ar to pašu atkopšanas atslēgu atjaunojiet kopiju, kas izveidota pirms tam ({{backup}}).",
      hermesNote: "Hermes dažus failus neiekļāva.",
      hermesSays: "Ko ziņoja Hermes",
      workspaceAside: "Iepriekšējā darba mape tagad serverī atrodas šeit: {{folder}}",
      memoryFailed:
        "Atmiņu neizdevās atjaunot. Kas tai vajadzīgs, redzams sadaļā Iestatījumi > Atmiņa.",
      signIn:
        "Helpovi atkal darbojas ar rezerves kopijas kontiem. Lai redzētu, kā atjaunošana beidzās, pierakstieties ar kādu no tiem un tā laika paroli.",
      signInAction: "Pierakstīties",
      notBack:
        "Helpovi vēl nav atgriezies. Pēc dažām minūtēm ielādējiet šo lapu vēlreiz. Ja tas neatgriežas, palaidiet Helpovi vai konteineru, kurā tas darbojas, servera datorā.",
      problems: {
        notInstalled: "Šim serverim nav instalācijas, ko atjaunot.",
        noService:
          "Šeit nav pakalpojuma, kas pēc atjaunošanas palaistu šo serveri vēlreiz. Servera datorā palaidiet helpovi restore.",
        busy: "Jau notiek kopēšana vai cita atjaunošana. Mēģiniet vēlreiz, kad tā beigsies.",
        updating: "Pašlaik atjaunina Hermes. Sāciet atjaunošanu, kad tas būs pabeigts.",
        noFile: "Rezerves kopijas vairs nav iepriekšējā vietā. Izvēlieties to vēlreiz.",
        fetch:
          "Neizdevās lejupielādēt rezerves kopiju no krātuves. Pārbaudiet sadaļu „Kopēt uz S3 krātuvi” un mēģiniet vēlreiz.",
        wrongKey: "Ar šo atkopšanas atslēgu kopiju atvērt nevar.",
        notABackup:
          "Helpovi nevarēja pārbaudīt šo rezerves kopiju. Izvēlieties citu, pilnīgu kopiju.",
        otherVersion:
          "Šo rezerves kopiju izveidoja jaunāka Helpovi vai Hermes versija, tāpēc nekas netika mainīts. Vispirms atjauniniet Helpovi šeit un pēc tam atjaunojiet no kopijas.",
        otherAccess:
          "Konti vai atļaujas šeit ir mainījušās kopš šīs rezerves kopijas, vai arī tā ir no citas darbvietas, tāpēc nekas netika mainīts. Atjaunojiet to jaunā, tukšā Helpovi, pirms tur kāds izveido kontu.",
        undoPoint: "Neizdevās vispirms nokopēt pašreizējos datus, tāpēc nekas nav atjaunots.",
        hermesRefused:
          "Hermes rezerves kopiju noraidīja un neko neatjaunoja. Šis Helpovi nav mainījies.",
        failed: "Atjaunošana apstājās pusceļā.",
        lost: "Atjaunošana beidzās, bet rezultāts nav zināms.",
      },
      sheet: {
        title: "Atjaunot no rezerves kopijas",
        description: "Izvēlētā rezerves kopija aizstās šī servera darbvietas datus.",
        backup: "Rezerves kopija",
        choose: "Izvēlieties rezerves kopiju",
        loadFailed: "Pašlaik nevar ielādēt rezerves kopiju sarakstu.",
        none: "Rezerves kopiju šeit vēl nav. Augšupielādējiet kādu no šīs ierīces.",
        incomplete:
          "Lai atjaunotu darbvietu, vajadzīga pilnīga rezerves kopija. Izvēlieties citu vai augšupielādējiet failu.",
        unverified: "Nav pārbaudīta",
        checkOnOpen:
          "Šis fails nav pārbaudīts. Pirms aizstāj datus, Helpovi to pārbaudīs ar jūsu atkopšanas atslēgu.",
        places: {
          here: "Serverī",
          folder: "Mapē",
          s3: "Krātuvē",
        },
        unread: {
          folder:
            "Neizdevās nolasīt mapi, uz kuru kopē rezerves kopijas, tāpēc tās kopiju sarakstā nav.",
          s3: "Krātuve neatbild, tāpēc tās rezerves kopiju sarakstā nav.",
        },
        upload: "Augšupielādēt rezerves kopijas failu",
        uploading: "Augšupielādē {{name}}: {{percent}}",
        uploaded: "No šīs ierīces: {{name}}",
        uploadFailed: "Augšupielāde pārtrūka. Mēģiniet vēlreiz.",
        uploadNoRoom:
          "Servera diskā šai rezerves kopijai nepietiek vietas. Atbrīvojiet vietu un mēģiniet vēlreiz.",
        cancelUpload: "Atcelt augšupielādi",
        key: "Atkopšanas atslēga",
        keyHint:
          "Atslēga, ko saglabājāt, ieslēdzot rezerves kopijas. Tā sākas ar AGE-SECRET-KEY-PQ-1.",
        warning:
          "Helpovi nokopēs pašreizējos datus, aizstās tos un visus izrakstīs. Pēc restartēšanas pierakstieties ar kontu no rezerves kopijas.",
        run: "Atjaunot",
      },
    },
    moving: {
      title: "Pārcelšana uz citu datoru",
      steps:
        "Izveidojiet pilnīgu rezerves kopiju un izslēdziet veco serveri, lai Boti darbotos tikai vienā vietā. Instalējiet jaunajā datorā to pašu Helpovi versiju. Pirms tur kāds izveido kontu, palaidiet helpovi restore ar kopijas failu un savu atkopšanas atslēgu.",
    },
  },
  remoteAccess: {
    title: "Attālā piekļuve",
    intro: "Kā tālruņi un citi datori sasniedz šo Helpovi mājās, birojā vai jebkur citur.",
    now: "Pašlaik",
    alsoAt: "Pieejams arī šeit: {{addresses}}.",
    reach: {
      checking: "Pārbauda, vai adrese atveras",
      open: "Adrese atveras",
      silent: "Adrese neatveras",
      silentWith: {
        cloudflare:
          "Helpovi mēģināja vēlreiz palaist tuneli. Pārbaudiet šī datora interneta savienojumu un domēnu savā Cloudflare kontā.",
        cloudflareToken:
          "Cloudflare informācijas panelī pārbaudiet, vai tunelis ir savienots un tā public hostname ved uz šo datoru.",
        tailscale: "Pārbaudiet, vai Tailscale šajā datorā ir savienots.",
        proxy: "Pārbaudiet, vai starpniekserveris darbojas un nodod šo adresi Helpovi.",
        local: "Atveras tikai šajā datorā.",
        lan: "Atveras tikai ierīcēs tajā pašā tīklā.",
      },
      again: "Pārbaudīt vēlreiz",
    },
    choose: "Mainīt uz",
    kinds: {
      local: "Tikai šis dators",
      lan: "Lokālais tīkls",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel ar tokenu",
      tailscale: "Tailscale",
      proxy: "Savs domēns un reverse proxy",
    },
    hints: {
      local: "Atverams tikai šajā datorā: {{address}}.",
      lan: "Ierīces tajā pašā tīklā atver {{address}}. Piekļuves atslēgām un paziņojumiem vajadzīgs HTTPS, tāpēc tur pierakstieties ar paroli.",
      lanNone: "Šim datoram nav lokālā tīkla adreses.",
      cloudflare:
        "Ieteicams, lai piekļūtu no jebkurienes: pastāvīga https adrese jūsu domēnā bez atvērtiem portiem. Vajadzīgs Cloudflare konts, kurā ir šis domēns.",
      cloudflareToken:
        "Tunelim, ko izveidojat Cloudflare informācijas panelī. Ielīmējiet šeit tā tokenu.",
      tailscaleReady: "Kamēr Tailscale ir ieslēgts, jūsu tailnet ierīces atver https://{{name}}.",
      tailscaleStopped: "Tailscale šajā datorā ir instalēts, bet nav savienots.",
      tailscaleMissing: "Tailscale šajā datorā nav instalēts.",
      proxy: "Caddy, nginx vai cits reverse proxy, kas pieņem savienojumus šī datora vietā.",
    },
    hostname: "Adrese jūsu domēnā",
    hostnameHint:
      "Piemēram, helpovi.example.com, bez https://. Domēnam jābūt jūsu Cloudflare kontā.",
    signedIn: "Šis dators ir pierakstīts Cloudflare kontā.",
    signInFirst:
      "Vispirms jāpierakstās Cloudflare. Šeit parādīsies saite: atveriet to, izvēlieties domēnu un apstipriniet.",
    tokenSteps:
      "Cloudflare informācijas panelī atveriet Zero Trust, Networks, Tunnels un izveidojiet tuneli (Cloudflared). Pievienojiet public hostname, kura pakalpojums ir http://127.0.0.1:{{port}}, un no tur redzamās instalēšanas komandas nokopējiet tokenu: garo tekstu aiz --token.",
    tokenStepsSocket:
      "Cloudflare informācijas panelī atveriet Zero Trust, Networks, Tunnels un izveidojiet tuneli (Cloudflared). Pievienojiet public hostname, kura pakalpojums ir unix:{{socket}}, un no tur redzamās instalēšanas komandas nokopējiet tokenu: garo tekstu aiz --token.",
    token: "Tuneļa tokens",
    tokenHint: "Tas paliek šajā datorā, un nolasīt to var tikai Helpovi.",
    proxyUrl: "Adrese, ko cilvēki atver",
    proxyUrlHint: "Piemēram, https://helpovi.example.com.",
    remoteProxy: "Starpniekserveris darbojas citā datorā",
    remoteProxyHint: "Tad Helpovi ir sasniedzams arī tīklā, ne tikai šajā datorā.",
    proxyAddress: "Starpniekservera datora IP adrese",
    proxyAddressHint:
      "Piemēram, 192.168.1.10. Helpovi ierobežo pierakstīšanās mēģinājumus katram apmeklētājam un tikai no šīs adreses uzzina, kurš ir kurš.",
    onlyThere:
      "To var mainīt tikai datorā, kurā darbojas Helpovi, jo izmaiņas var pārtraukt šīs ierīces savienojumu.",
    onlyThereHow: "Tajā datorā atveriet {{address}}. Serverī bez ekrāna palaidiet helpovi connect.",
    leaving:
      "Pēc izmaiņām tālruņi un citi datori nevarēs atvērt {{address}}. Tā vietā tie atvērs {{next}}.",
    leavingAll:
      "Pēc izmaiņām tālruņi un citi datori nevarēs atvērt {{address}}. Helpovi tad atvērsies tikai šajā datorā.",
    passkeys:
      "Piekļuves atslēga darbojas tikai adresē, kurā tā izveidota. Jaunajā adresē vienreiz pierakstieties ar paroli un pievienojiet tur piekļuves atslēgu.",
    apply: "Lietot",
    applying: "Maina…",
    stop: "Apturēt",
    stopped: "Apturēts. Nekas nav mainīts.",
    steps: {
      download: "Lejupielādē cloudflared",
      signIn: "Gaida pierakstīšanos Cloudflare",
      tunnel: "Iestata tuneli",
      route: "Novirza adresi uz tuneli",
      serve: "Ieslēdz tailnet adresi",
    },
    starting: "Sāk",
    signInTitle: "Pierakstieties Cloudflare",
    signInBody:
      "Atveriet pierakstīšanos, izvēlieties domēnu un apstipriniet. Pēc tam šī lapa turpinās pati. Saite darbojas jebkurā ierīcē.",
    signInOpen: "Atvērt Cloudflare pierakstīšanos",
    restarting: "Saglabāts. Helpovi restartējas ar jauno adresi…",
    back: "Attālā piekļuve mainīta. Helpovi tagad ir pieejams šeit: {{address}}.",
    later: "Saglabāts. Stāsies spēkā, kad Helpovi nākamreiz tiks palaists.",
    timeout: "Helpovi vēl nedarbojas. Mirkli uzgaidiet un ielādējiet šo lapu vēlreiz.",
    proxySettings:
      "Ierakstiet šos iestatījumus savā starpniekserverī. Tie ir saglabāti arī mapē {{folder}}.",
    done: "Gatavs",
    tryAgain: "Mēģināt vēlreiz",
    replaceRecord: "Novirzīt šurp",
    notInstalled:
      "Šis Helpovi darbojas bez instalētāja, piemēram, konteinerā, tāpēc adresi iestata tur, kur tas darbojas.",
    answersAt: "Pieejams šeit: {{addresses}}.",
    problems: {
      busy: "Jau notiek citas izmaiņas. Mēģiniet vēlreiz, kad tās beigsies.",
      notInstalled:
        "Šis Helpovi darbojas bez instalētāja, tāpēc adresi iestata tur, kur tas darbojas.",
      hostname: "Ievadiet adresi, piemēram, helpovi.example.com, bez https://.",
      token: "Tas neizskatās pēc tuneļa tokena.",
      proxyUrl: "Ievadiet pilnu adresi, piemēram, https://helpovi.example.com.",
      proxyAddress: "Ievadiet IP adresi, piemēram, 192.168.1.10.",
      noLanAddress: "Šim datoram nav lokālā tīkla adreses.",
      download:
        "Neizdevās lejupielādēt cloudflared. Pārbaudiet šī datora interneta savienojumu un mēģiniet vēlreiz.",
      signIn:
        "Pierakstīšanās Cloudflare netika pabeigta. Mēģiniet vēlreiz un apstipriniet lapā, kas atveras.",
      tunnel: "Cloudflare neizdevās iestatīt tuneli. Pēc brīža mēģiniet vēlreiz.",
      recordExists: "{{host}} jau ved uz citu vietu. Vai novirzīt to uz šo tuneli?",
      route:
        "Cloudflare neizdevās izveidot adresi. Pārbaudiet, vai domēns ir Cloudflare kontā, ar kuru pierakstījāties.",
      tailscaleMissing:
        "Tailscale šajā datorā nav instalēts. Instalējiet to no tailscale.com, savienojiet un mēģiniet vēlreiz.",
      tailscaleStopped:
        "Tailscale ir instalēts, bet nav savienots. Savienojiet to un mēģiniet vēlreiz.",
      addressUsed: "Šo adresi izmanto cita darbvieta. Izvēlieties citu.",
      tailscaleServe:
        "Tailscale adresi neatvēra. Iespējams, Tailscale admin console šim tailnet jāieslēdz HTTPS.",
      failed: "Neizdevās mainīt attālo piekļuvi. Mēģiniet vēlreiz.",
    },
  },
  keepAwake: {
    title: "Neļaut šim datoram iemigt",
    off: "Izslēgts",
    offHint: "Dators iemieg pēc saviem iestatījumiem, arī tad, kad Boti strādā.",
    working: "Kamēr Boti strādā",
    workingHint: "Dators neiemieg, kamēr tajā strādā kaut viens Bots.",
    always: "Vienmēr",
    alwaysHint: "Dators neiemieg, kamēr darbojas Helpovi.",
    holding: "Pašlaik datoram neļauj iemigt.",
    resting: "Pašlaik dators drīkst iemigt.",
    lid: "Ja aizvērsiet klēpjdatora vāku, dators tomēr iemigs.",
    notHere:
      "Šeit Helpovi darbojas konteinerā, tāpēc nevar neļaut datoram iemigt. Iestatiet miega režīmu datorā, kurā darbojas konteiners.",
    failed: "Neizdevās to mainīt. Mēģiniet vēlreiz.",
  },
  health: {
    title: "Sistēmas stāvoklis",
    logs: "Žurnāls",
    logsLine: "Ko Hermes un šis serveris pierakstīja darba gaitā",
    hermesLogs: "Ko Hermes pierakstīja šajā datorā",
    issues: "Problēmas iestatījumos",
    issuesNone: "Šajā datorā Hermes neviena Bota iestatījumos problēmu neatrada.",
    issuesCount_zero: "{{count}} problēmu",
    issuesCount_one: "{{count}} problēma",
    issuesCount_other: "{{count}} problēmas",
    issuesFailed: "Neizdevās nolasīt problēmas iestatījumos.",
    codex:
      "Ar OpenAI modeļiem šī Bota vietā atbild Codex, nevis Hermes. Helpovi to neatbalsta: tur Bots nevar izmantot savu atmiņu un Helpovi rīkus.",
    codexLeave: "Izmantot Hermes",
    codexLeaveFor: "Izmantot Hermes Botam {{name}}",
    codexLeft: "Sākot ar nākamo atbildi, {{name}} izmantos Hermes",
    codexFailed: "Neizdevās to mainīt. Mēģiniet vēlreiz.",
    error: "Kļūda",
    warning: "Brīdinājums",
    audit: "Drošības pārbaude",
    auditRun: "Pārbaudīt tagad",
    auditRunning: "Pārbauda pakotnes, ko izmanto Hermes…",
    auditNever: "Vēl nav pārbaudīts",
    auditClean_zero: "{{count}} pakotnēs nav zināmu ievainojamību",
    auditClean_one: "{{count}} pakotnē nav zināmu ievainojamību",
    auditClean_other: "{{count}} pakotnēs nav zināmu ievainojamību",
    auditFound_zero: "{{count}} zināmu ievainojamību, pārbaudītas pakotnes: {{components}}",
    auditFound_one: "{{count}} zināma ievainojamība, pārbaudītas pakotnes: {{components}}",
    auditFound_other: "{{count}} zināmas ievainojamības, pārbaudītas pakotnes: {{components}}",
    auditAt: "Pārbaudīts: {{day}}, {{time}}",
    auditFailed: "Pārbaude netika pabeigta. Hermes ziņo:",
    auditStartFailed: "Neizdevās sākt pārbaudi. Mēģiniet vēlreiz.",
    auditPrivacy:
      "Hermes pārbauda pakotnes, ko šajā datorā izmanto Hermes, tā spraudņi un noklusējuma Bota savienojumi. Uz OSV.dev, publisku ievainojamību datubāzi, tas nosūta tikai pakotņu nosaukumus un versijas.",
    fixedIn: "Versija ar labojumu: {{versions}}",
    noFix: "Versijas ar labojumu vēl nav",
    severity: {
      critical: "Kritiska",
      high: "Augsta",
      moderate: "Vidēja",
      low: "Zema",
      unknown: "Nav novērtēta",
    },
  },
  problems: {
    what: {
      value: "Iestatījumam „{{setting}}” ir vērtība, ko Hermes nevar izmantot: {{now}}.",
      hidden: "Iestatījumam „{{setting}}” ir vērtība, ko Hermes nevar izmantot.",
      timezone:
        "Šī Bota laika josla „{{now}}” neeksistē, tāpēc tā pulkstenis un rutīnas izmanto servera laiku.",
      list: "Iestatījumā „{{setting}}” saraksts ir rakstīts kā parasts teksts, tāpēc Hermes to neņem vērā: {{now}}",
      misplaced: "Iestatījums „{{setting}}” atrodas vietā, kur Hermes to nelasa.",
      twice: "Iestatījums „{{setting}}” tur ir divreiz, un Hermes lasa tikai vienu.",
      differs:
        "Iestatījumam „{{setting}}” ir divas atšķirīgas vērtības: {{next}}, ko izmanto šī Bota modelis, un {{now}}, ko Hermes nelasa.",
      servers: "Šī Bota izmantojamo modeļu serveru sarakstā ir kļūda.",
      backup:
        "Šī Bota rezerves modelis nav pareizi iestatīts, tāpēc tas var neiesaistīties, kad galvenais modelis neatbild.",
      unreadable: "Šī Bota iestatījumus nevar nolasīt, tāpēc tas var neatbildēt.",
      other: "Šī Bota iestatījumos kaut kas nav kārtībā.",
    },
    repair: {
      usual: "„Labot” atjauno Hermes vērtību: {{next}}.",
      cleared: "„Labot” izņem šo vērtību, un Hermes turpina bez tās.",
      timezone: "„Labot” to izņem, un Bots patur servera laika joslu.",
      list: "„Labot” pārvērš tekstu sarakstā, kas tajā ir, un turpmāk tas ir spēkā: {{next}}",
      twice: "„Labot” noņem to, ko Hermes nelasa. Nekas cits nemainās.",
    },
    fix: "Labot",
    fixFor: "Labot šo Bota {{name}} iestatījumu",
    fixed: "Salabots Bota {{name}} iestatījums",
    stays: "Hermes joprojām atrod šo problēmu Bota {{name}} iestatījumos",
    fixFailed: "Neizdevās salabot. Mēģiniet vēlreiz.",
    undoFailed: "Neizdevās atjaunot veco vērtību. Mēģiniet vēlreiz.",
    ask: "Lai to salabo Bots",
    askFor: "Lai Bots salabo šo Bota {{name}} iestatījumu",
    mainOut:
      "Galvenajam Botam {{bot}} pašlaik nevar pajautāt. Salabojiet servera savienojumu ar Hermes un mēģiniet vēlreiz.",
    details: "Sīkāk",
    message:
      "Hermes atrod problēmu Bota {{name}} iestatījumos. Salabo to: vispirms apskati iestatījumu, maini to ar iestatījumu darbību, lai es varētu to atsaukt, tad pārbaudi, vai problēma ir pazudusi. Ja tu nedrīksti to mainīt vai divas vērtības atšķiras un nevari noteikt, kura ir pareizā, neko nemaini un vienkāršiem vārdiem pasaki, ko darīt. Lūk, ko saka Hermes:",
  },
  logs: {
    title: "Žurnāls",
    intro:
      "Jaunākās rindas, pati jaunākā ir beigās. Tajās var būt tas, ko Bots lasīja vai rakstīja, tāpēc tās redzat tikai jūs.",
    source: "Žurnāls",
    bot: "Bots",
    level: "Līmenis",
    search: "Meklēt",
    searchHint: "Rāda tikai rindas, kurās ir šie vārdi.",
    refresh: "Atsvaidzināt",
    sources: {
      errors: "Kļūdas",
      agent: "Botu darbs",
      gateway: "Vārteja",
      mcp: "Savienojumi",
      update: "Hermes atjauninājumi",
      server: "Helpovi serveris",
    },
    levels: {
      all: "Visi",
      info: "Informācija",
      warning: "Brīdinājumi",
      error: "Kļūdas",
    },
    lines: "Žurnāla rindas",
    empty: "Neviena rinda neatbilst.",
    noServerLog:
      "Šis serveris šeit nav instalēts kā pakalpojums, tāpēc tā žurnāls ir tur, kur Helpovi tika palaists.",
    failed: "Neizdevās nolasīt žurnālu.",
  },
  server: {
    title: "Serveris",
    intro: "Kā Hermes darbojas šajā datorā.",
    status: "Statuss",
    healthy: "Darbojas labi",
    degraded: "Vajadzīga uzmanība",
    hermes: "Hermes",
    plugin: "Helpovi spraudnis",
    pluginOff: "Nav ieslēgts",
    pluginStopped:
      "Darbvietas iespējas ir paslēptas, kamēr spraudnis nav ieslēgts. Palūdziet čatā, lai {{name}} ieslēdz Hermes spraudni helpovi.",
    background: "Saziņas lietotnes un rutīnas",
    running: "Darbojas",
    stopped: "Apturēts",
    backgroundStopped:
      "Rutīnas un saziņas lietotnes gaidīs, līdz tas atkal darbosies. Palūdziet čatā, lai {{name}} to palaiž.",
    storage: "Krātuve",
    storageOk: "Darbojas labi",
    storageDegraded: "Vajadzīga uzmanība",
    unknown: "Nav zināms",
    apps: "Saziņas lietotnes",
    appsCount: "Savienotas: {{connected}} no {{configured}}",
    memory: "Operatīvā atmiņa",
    disk: "Disks",
    free: "Brīvi {{free}} no {{total}}",
    memoryElevated: "Paliek maz operatīvās atmiņas. Boti var strādāt lēnāk.",
    memoryCritical:
      "Operatīvā atmiņa ir gandrīz pilna. Hermes var apstāties, līdz daļa atbrīvosies.",
    diskElevated: "Diskā paliek maz vietas.",
    diskCritical:
      "Disks ir gandrīz pilns. Kamēr neatbrīvosiet vietu, jauns darbs var nesaglabāties.",
    data: "Kur Hermes glabā datus",
    dataLine: "Šeit Hermes glabā šī datora čatus, atmiņu, rutīnas un uzdevumu dēli.",
    update: "Hermes atjauninājumi",
    checking: "Pārbauda…",
    upToDate: "Jaunākā versija",
    updateAvailable: "Pieejama jaunāka Hermes versija",
    behind_zero: "Atpaliek par {{count}} izmaiņām",
    behind_one: "Atpaliek par {{count}} izmaiņu",
    behind_other: "Atpaliek par {{count}} izmaiņām",
    updateUnknown: "Pašlaik nevar pārbaudīt atjauninājumus.",
  },
  workspaces: {
    title: "Citas darbvietas šajā serverī",
    refresh: "Atsvaidzināt darbvietas",
    loadFailed: "Neizdevās ielādēt darbvietu sarakstu. Mēģiniet to atsvaidzināt.",
    empty: "Šī ir vienīgā darbvieta šajā serverī.",
    name: "Jaunās darbvietas nosaukums",
    hint: "Katrai darbvietai ir savi konti, Boti un faili.",
    invalid: "Ievadiet nosaukumu ar 1 līdz 80 rakstzīmēm.",
    create: "Izveidot darbvietu",
    making:
      "Tas var ilgt aptuveni minūti, pēc tam darbvieta atvērsies pati. Ja aiziesi no šīs lapas, sagatavošana turpināsies un darbvietu varēsi atvērt Iestatījumos.",
    steps: {
      hermes: "Sava vieta Hermes sistēmā",
      plugin: "Savienojums starp Hermes un Helpovi",
      start: "Datubāze un pirmā palaišana",
    },
    createFailed:
      "Nav zināms, vai jaunā darbvieta ir izveidota. Pirms mēģināt vēlreiz, pārbaudiet sarakstu.",
    open: "Atvērt",
    openNamed: "Atvērt darbvietu {{name}}",
    openFailed: "Neizdevās atvērt šo darbvietu. Mēģiniet vēlreiz.",
    unavailable: "Nav pieejama. Lai pārbaudītu vēlreiz, atsvaidziniet sarakstu.",
  },
  machines: {
    title: "Hermes datori",
    primary: "Šis serveris",
    unnamed: "Dators {{id}}",
    add: "Savienot pārī citu datoru",
    empty: "Neviens dators vēl nav savienots pārī.",
    refresh: "Atsvaidzināt datorus",
    loadFailed: "Neizdevās ielādēt ar šo darbvietu savienotos datorus.",
    state: {
      online: "Tiešsaistē",
      pending: "Gaida pārbaudi",
      offline: "Bezsaistē",
      paused: "Pauzē",
      unpaired: "Jāsavieno pārī",
    },
    pending:
      "Darbs nesāksies, līdz Helpovi pārbaudīs darbvietas noteikumus, budžetus, spraudņus un piekļuvi failiem.",
    paused: "Lai šis dators atkal sasniegtu darbvietu, savienojiet to vēlreiz.",
    unpaired: "Lai šo datoru atkal savienotu, izveidojiet jaunu savienošanas kodu.",
    address: "Datora adrese",
    version: "Hermes versija",
    identity: "Hermes instalācijas ID",
    seen: "Pēdējais savienojums",
    never: "Nekad",
    capabilities: "Paziņotās iespējas",
    pluginFailed: "Neizdevās pārbaudīt Helpovi spraudni.",
    noModules: "Nav moduļu",
    roster: "Botu saraksts",
    busyInput: "Ziņas, kamēr Bots strādā",
    none: "Nav paziņotas",
    name: "Datora nosaukums",
    invalid:
      "Vajadzīgas 1 līdz 64 rakstzīmes. Drīkst izmantot burtus, ciparus, atstarpes, punktus, pasvītras, defises un iekavas.",
    create: "Saņemt savienošanas kodu",
    pairHelp:
      "Otrā datorā atveriet palīglietotnes instalētāju. Ievadiet darbvietas HTTPS adresi un šo vienreizējo kodu.",
    expires: "Kods derīgs līdz {{time}} un pazudīs, kad aizvērsiet šo logu.",
    expired: "Koda derīgums beidzies. Aizveriet šo logu un saņemiet jaunu kodu.",
    pairFailed: "Neizdevās saņemt kodu. Pirms mēģināt vēlreiz, pārbaudiet datoru sarakstu.",
    rename: "Pārdēvēt",
    save: "Saglabāt nosaukumu",
    test: "Pārbaudīt savienojumu",
    testing: "Pārbauda savienojumu…",
    testOk: "Dators atbildēja.",
    testFailed: "Dators neatbild. Pārbaudiet, vai palīglietotne darbojas, un mēģiniet vēlreiz.",
    disconnect: "Pauzēt savienojumu",
    reconnect: "Savienot vēlreiz",
    rotate: "Nomainīt savienošanas atslēgu",
    recoveryId: "Datora ID atjaunošanai no rezerves kopijas",
    rotateWarning:
      "Kad izveidosiet kodu, pašreizējā atslēga uzreiz pārstās darboties. Lai dators atkal savienotos, tas vēlreiz jāsavieno pārī.",
    revoke: "Atsaukt piekļuvi",
    revokeWarning:
      "Šis dators neatgriezeniski zaudēs piekļuvi darbvietai. Šo darbību nevar atsaukt. Dati otrā datorā paliks.",
    saving: "Saglabā izmaiņas…",
    failed:
      "Nav zināms, vai izmaiņas ir saglabātas. Pirms mēģināt vēlreiz, atsvaidziniet datoru sarakstu.",
  },
  maintenanceRisk:
    "Apkope var pārtraukt darbu arī šeit: {{names}}. Savienojiet datorus, kas ir bezsaistē, un saskaņojiet atjaunināšanu vai labošanu datoros, kuriem ir kopīgs Hermes.",
  unknownMachine: "neatpazīts dators",
  updates: {
    title: "Helpovi atjauninājumi",
    notSetUp:
      "Šajā versijā automātiskā atjaunināšana nav iestatīta. Jaunas versijas Helpovi pats nemeklē.",
    neverChecked: "Vēl nav pārbaudīts",
    checked: "Jaunākā versija. Pēdējā pārbaude: {{time}}",
    checkedWaiting: "Pēdējā pārbaude: {{time}}",
    check: "Pārbaudīt tagad",
    checking: "Pārbauda…",
    checkFailed: "Neizdevās pārbaudīt. Mēģiniet vēlreiz.",
    loadFailed: "Neizdevās ielādēt Helpovi atjauninājumus.",
    problem: {
      unreachable:
        "Pēdējā pārbaudē atbilde nepienāca. Helpovi mēģinās vēlreiz aptuveni stundas laikā.",
      refused:
        "Pēdējā pārbaudē atrasts kaut kas, ko Helpovi veidotāji nav parakstījuši. Tas netika izmantots, un šī versija turpina darboties.",
      tooNew:
        "Ir iznākusi jauna versija, ko šī nevar nolasīt. Serverī palaidiet komandu helpovi update vai instalējiet jaunāko datora lietotni.",
      older: "Pēdējā pārbaudē atrastā versija ir vecāka par kādu jau redzētu. Tā netika izmantota.",
    },
    quiet: {
      unreached:
        "Helpovi jau divas nedēļas nesasniedz savu atjauninājumu adresi, tāpēc, iespējams, nesaņem drošības atjauninājumus. Pārbaudiet servera interneta savienojumu.",
      old: "Helpovi jau vairākus mēnešus nav atradis neko jaunu. Ja zināt, ka ir jaunāka versija, šis serveris to, iespējams, nesasniedz.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Steidzams drošības atjauninājums",
      security: "Drošības atjauninājums",
      ordinary: "Jauna versija",
    },
    when: "Tiks instalēts automātiski, kad Boti pabeigs iesākto. Agrākais laiks: {{from}}. Vēlākais: {{latest}}.",
    whenQuiet:
      "Tiks instalēts automātiski, kad neviens nelietos Helpovi un jūsu Boti būs pabeiguši iesākto (ne agrāk: {{from}}, vēlākais: {{latest}}).",
    postponed:
      "Atlikts, pēc tam tiks instalēts automātiski. Agrākais laiks: {{from}}. Vēlākais: {{latest}}.",
    hold: {
      hermes:
        "Vajadzīgs Hermes {{hermes}} vai jaunāks. Vispirms atjauniniet Hermes tālāk šajā lapā. Hermes atjauninājumu nevar atsaukt, tāpēc Helpovi pats to neinstalē.",
      shared:
        "To pašu Hermes izmanto vēl viens Helpovi šajā datorā, tāpēc šī versija netiks instalēta automātiski. Izvēlieties piemērotu brīdi un instalējiet to šeit.",
      off: "Automātiskā instalēšana ir izslēgta, tāpēc atjauninājums gaida jūs.",
      takenBack: "Kāds atgriezās pie iepriekšējās versijas, tāpēc šī netiks instalēta automātiski.",
      failed: "Instalēt neizdevās vairākas reizes, tāpēc Helpovi pats vairs nemēģinās.",
    },
    way: {
      container:
        "Šis Helpovi darbojas no Docker attēla. Pirms atjaunināšanas izveidojiet rezerves kopiju un lejupielādējiet to vai nokopējiet uz S3 krātuvi. Tad atjauniniet attēlu tur, kur to mitināt.",
      noService:
        "Šim serverim nav fona pakalpojuma, tāpēc tas nevar pats restartēties. Lai saņemtu jaunas versijas, serverī palaidiet komandu helpovi update.",
      development: "Šī ir izstrādes kopija. Jaunas versijas tā saņem kopā ar kodu.",
      workspace:
        "Par visu šī servera darbvietu atjauninājumiem gādā pirmā darbvieta. Tie redzami tās iestatījumos.",
    },
    backUpFirst: "Pāriet uz rezerves kopijām",
    notes: "Kas mainās",
    install: "Instalēt tagad",
    postpone: "Atlikt par dienu",
    installHint:
      "Instalēšanas laikā Helpovi minūti vai divas nebūs pieejams. Boti turpinās strādāt.",
    failedAction: "Neizdevās. Lapā tagad redzams pašreizējais stāvoklis.",
    running: {
      starting: "Instalē Helpovi {{version}}. Gatavojas…",
      downloading: "Instalē Helpovi {{version}}. Lejupielādē…",
      checking: "Instalē Helpovi {{version}}. Pārbauda lejupielādēto…",
      installing: "Instalē Helpovi {{version}}. Helpovi minūti vai divas nebūs pieejams…",
    },
    lastDone: "Helpovi {{version}} instalēts: {{time}}",
    lastFailed: "Helpovi {{version}} neizdevās instalēt ({{time}}). {{why}}",
    why: {
      busy: "Tobrīd notika rezerves kopēšana vai citas izmaiņas. Helpovi mēģinās vēlreiz.",
      download: "Lejupielāde netika pabeigta.",
      refused: "Lejupielādētais fails nebija parakstītā versija, tāpēc netika izmantots.",
      hermes: "Hermes ir vecāks, nekā vajadzīgs.",
      update: "Joprojām darbojas iepriekšējā versija.",
      interrupted: "Instalēšana tika pārtraukta, un joprojām darbojas iepriekšējā versija.",
    },
    automatic: "Automātiski instalēt atjauninājumus",
    automaticHint:
      "Helpovi fonā sagatavo jaunās versijas un pāriet uz tām, kad neviens to nelieto. Pirms un pēc drošības atjauninājuma saņemsiet ziņu.",
    automaticFailed: "Neizdevās to mainīt. Mēģiniet vēlreiz.",
    tell: {
      willTitle: "Helpovi {{version}} novērš drošības problēmu",
      willBody:
        "Tiks instalēts automātiski, kad Boti pabeigs iesākto. Agrākais laiks: {{from}}. Vēlākais: {{latest}}. Atlikt to var sadaļā Iestatījumi > Serveris.\n\n{{notes}}",
      newTitle: "Iznācis Helpovi {{version}}",
      newBody: "Kad jums ērti, instalējiet to sadaļā Iestatījumi > Serveris.\n\n{{notes}}",
      needsTitle: "Helpovi {{version}} novērš drošības problēmu un gaida jūs",
      needs: {
        hermes:
          "Vajadzīgs Hermes {{hermes}} vai jaunāks. Hermes atjauninājumu nevar atsaukt. Sadaļā Iestatījumi > Serveris vispirms atjauniniet Hermes un tad instalējiet Helpovi.",
        shared:
          "To pašu Hermes izmanto vēl viens Helpovi šajā datorā, tāpēc šī versija netiks instalēta automātiski. Izvēlieties piemērotu brīdi un instalējiet to sadaļā Iestatījumi > Serveris.",
        off: "Automātiskā instalēšana ir izslēgta. Instalējiet to sadaļā Iestatījumi > Serveris.",
        container:
          "Šis Helpovi darbojas no Docker attēla. Vispirms sadaļā Iestatījumi > Rezerves kopijas izveidojiet kopiju un lejupielādējiet to. Tad atjauniniet attēlu tur, kur to mitināt.",
        noService: "Lai to instalētu, serverī palaidiet komandu helpovi update.",
      },
      doneTitle: "Helpovi {{version}} ir instalēts",
      doneBody: "Tas aizstāja versiju {{from}}. Viss atkal darbojas.",
      failedTitle: "Helpovi {{version}} neizdevās instalēt",
      failedBody:
        "Joprojām darbojas versija {{from}}, un Helpovi pats vairs nemēģinās. Kas notika, redzams sadaļā Iestatījumi > Serveris.",
      failedAgain:
        "Joprojām darbojas versija {{from}}. Helpovi pats mēģinās vēlreiz. Kas notika, redzams sadaļā Iestatījumi > Serveris.",
      quietTitle: "Iespējams, Helpovi nesaņem atjauninājumus",
      quietBody:
        "Šis serveris jau ilgi nav saņēmis jaunas ziņas par atjauninājumiem. Iemesls redzams sadaļā Iestatījumi > Serveris.",
    },
  },
  hermesCheck: {
    works: "Pārbaudīts: ziņa un rutīna darbojas",
    chats: "Pārbaudīts: rutīna darbojas, ziņa ne",
    routines: "Pārbaudīts: ziņa darbojas, rutīna ne",
    chatsAndRoutines: "Pārbaudīts: ne ziņa, ne rutīna nedarbojas",
    waiting: "Drīz izmēģinās ziņu un rutīnu",
    running: "Izmēģina ziņu un rutīnu…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}, pārbaudīts: {{when}}",
    messageSaid: "Ko Hermes ziņoja par ziņu: {{reason}}",
    routineSaid: "Ko Hermes ziņoja par rutīnu: {{reason}}",
    next: "Darbi, ko tas aptur, gaida. Lapā „Jums” varat pārbaudīt vēlreiz.",
    cost: "Pēc katras Hermes atjaunināšanas jūsu galvenais Bots saņem vienu īsu ziņu un izpilda vienu rutīnu, kas neko nesūta. Katrs no tiem maksā vienu nelielu darba kārtu.",
  },
  hermesUpdate: {
    start: "Atjaunināt",
    startUntested: "Tomēr atjaunināt",
    untested: "Iznācis Hermes {{version}}, bet ar šo Helpovi tas vēl nav pārbaudīts",
    untestedAny: "Iznācis jaunāks Hermes, bet ar šo Helpovi tas vēl nav pārbaudīts",
    untestedHint:
      "Pārbaudītā versija pienāks ar Helpovi atjauninājumu. Ja atjaunināsiet Hermes tagad, daļa Helpovi var pārstāt darboties, un Helpovi nevarēs atgriezt iepriekšējo Hermes versiju.",
    ahead: "Hermes {{version}} ir jaunāks par versijām, ar kurām šis Helpovi pārbaudīts",
    aheadFine:
      "Viss, ko Helpovi izmanto, joprojām ir pieejams. Ja būtu mainījusies Hermes uzvedība, šeit tas nebūtu redzams.",
    aheadUnknown: "Helpovi nevarēja pārbaudīt, vai viss, ko tas izmanto, joprojām ir pieejams.",
    aheadAffected:
      "Līdz Helpovi atjaunināšanai var nedarboties: {{parts}}. Hermes vairs nepiedāvā kaut ko, kas tam vajadzīgs.",
    part: {
      connection: "savienojums ar Hermes",
      plugin: "Helpovi spraudnis",
      chat: "čats",
      bots: "Boti",
      groups: "grupas",
      models: "modeļi un konti",
      connections: "savienojumi",
      passwords: "paroles un atslēgas",
      abilities: "spējas",
      tasks: "uzdevumi",
      routines: "rutīnas",
      memory: "atmiņa",
      files: "faili",
      messaging: "saziņas lietotnes",
      computer: "Botu dators",
      voice: "balss",
      apps: "lietotnes",
      settings: "servera iestatījumi",
    },
    starting: "Sāk atjaunināšanu…",
    waiting: "{{names}} vēl strādā. Hermes neko nemainīs, līdz darbs būs pabeigts.",
    waitingAnyone: "Vēl notiek darbs. Hermes neko nemainīs, līdz tas būs pabeigts.",
    waitLeft_zero:
      "Ja darbs turpināsies ilgāk par {{count}} minūtēm, atjaunināšana apstāsies, neko nemainot.",
    waitLeft_one:
      "Ja darbs turpināsies ilgāk par {{count}} minūti, atjaunināšana apstāsies, neko nemainot.",
    waitLeft_other:
      "Ja darbs turpināsies ilgāk par {{count}} minūtēm, atjaunināšana apstāsies, neko nemainot.",
    stopWork: "Apturēt darbu un atjaunināt tagad",
    cancel: "Atcelt atjaunināšanu",
    cancelling: "Atceļ atjaunināšanu…",
    updating: "Atjaunina Hermes…",
    fitting: "Hermes ir atjaunināts. Helpovi gatavojas to izmantot…",
    steps: "Hermes soļi",
    passed: "Šī izvēle vairs nav pieejama.",
    restarting: "Jaunais Hermes ir instalēts. Helpovi restartējas, lai to izmantotu…",
    restartingVersion: "Hermes {{version}} ir instalēts. Helpovi restartējas, lai to izmantotu…",
    done: "Jaunais Hermes ir gatavs, un Boti atkal ir sasniedzami.",
    doneVersion: "Hermes {{version}} ir gatavs, un Boti atkal ir sasniedzami.",
    note: "Vēl viena lieta, ko Hermes lūdz izdarīt jums:",
    notReached:
      "Hermes ir atjaunināts, bet Helpovi to vēl nesasniedz. Lai to novērstu, labojiet savienojumu.",
    failed: "Atjaunināšana netika pabeigta. Ja kāds Bots neatbild, labojiet savienojumu.",
    refused: "Hermes atjaunināšanu nesāka.",
    lost: "Helpovi vairs neredz, kā norit atjaunināšana. Pēc brīža pārbaudiet vēlreiz un, ja kāds Bots neatbild, labojiet savienojumu.",
    cancelled: "Atjaunināšana atcelta. Nekas nav mainīts.",
    notInstalled:
      "Šis serveris nav instalēts tā, lai Helpovi varētu to atjaunināt, tāpēc Hermes jāatjaunina tur, kur tas instalēts.",
    elsewhere:
      "Šo Hermes atjaunina kopā ar to, kas to darbina, piemēram, konteinera attēlu, nevis šeit.",
    hermesSays: "Ko ziņo Hermes",
  },
  whatsNew: {
    title: "Jaunumi",
    heading: "Helpovi {{version}} jaunumi",
    intro: "Helpovi ir atjaunināts. Lūk, kas jauns.",
    row: "Jaunumi",
    rowHint: "Kas jauns šajā Helpovi versijā",
    done: "Skaidrs",
    open: "Atvērt",
    notes: {
      restingFaces: {
        title: "Mazāk darba jūsu tālrunim",
        body: "Bota seja tagad atpūšas, kad nekas nenotiek, tāpēc tālruņa lietotne strādā mazāk, kamēr saruna ir atvērta.",
      },
      appLockTime: {
        title: "Izvēlieties, kad tālruņa lietotne tiek slēgta",
        body: "Kad lietotnes slēdzene ir ieslēgta, pēc īsa skatiena citā lietotnē vairs nav jāapliecina, kas esat. Jūs izvēlaties, cik ilgi varat būt prom.",
      },
      accessAtHome: {
        title: "Attālo piekļuvi mainīt ir drošāk",
        body: "Tagad to maina tikai datorā, kurā darbojas Helpovi, tāpēc neviens kļūdas dēļ neatvieno savu tālruni.",
      },
      quietUpdates: {
        title: "Atjauninājumi instalējas paši",
        body: "Jaunās versijas tagad tiek instalētas, kad neviens nelieto Helpovi un neviens Bots nestrādā. Jums nekas nav jādara. Īpašnieks to var izslēgt.",
      },
      worksLocally: {
        title: "Bez pārtraukumiem Helpovi datorā",
        body: "Datora lietotnei tur vairs nav vajadzīgs ārējais savienojums. Savukārt pārlūks piedāvās atvērt to pašu lapu bez tā ar vienu klikšķi.",
      },
      everyDevice: {
        title: "Paziņojumi nonāk visās jūsu ierīcēs",
        body: "Tālrunis, pārlūki un datora lietotne tagad uzzina jaunumus vienlaikus. Ja paziņojumu neizdodas piegādāt, Helpovi mēģina vēlreiz.",
      },
      findSettings: {
        title: "Atrodiet jebkuru iestatījumu",
        body: "Iestatījumi ir trīs grupās, un meklēšana virs tām atver vajadzīgo tieši tā vietā.",
      },
      keptForms: {
        title: "Iesāktais teksts nepazūd",
        body: "Aizveriet pusuzrakstītu uzdevumu, rutīnu vai komentāru, un, kad atgriezīsieties, viss būs savā vietā, kamēr lietotne ir atvērta.",
      },
      openSource: {
        title: "Helpovi tagad ir atvērtā koda",
        body: "Tā licence tagad ir Apache 2.0, tāpēc varat to lietot, mainīt un kopīgot, arī savam uzņēmumam.",
      },
      remoteBack: {
        title: "Attālā piekļuve atjaunojas pati",
        body: "Ja savienojums, ar kuru Helpovi atver no citurienes, apstājas, tas pats sākas no jauna. To atjauno arī labošana.",
      },
      assistantsDoAll: {
        title: "Jūsu MI asistents var visu, ko varat jūs",
        body: "ChatGPT, Claude un citi asistenti, ko savienojat, tagad zina, kā šeit notiek darbs, un var darīt visu, ko varat jūs, arī strādāt ar failiem un iestatījumiem.",
      },
      loginsFile: {
        title: "Daudz pierakstīšanās datu vienā reizē",
        body: "Eksportējiet paroles no pārlūka un izvēlieties failu Bota lapā „Paroles”. Jūs izlemjat, kurus pierakstīšanās datus Bots saņems.",
      },
      fasterChat: {
        title: "Čatā viss notiek ātrāk",
        body: "Atbildiet uz Bota jautājumu ar numuru, atgrieziet iepriekšējās ziņas ar augšupvērsto bultiņu un rakstiet „stop”, lai apturētu atbildi.",
      },
      lastDay: {
        title: "Rutīnas var beigties pašas",
        body: "Norādiet rutīnai pēdējo dienu, un pēc tās rutīna vairs netiks palaista.",
      },
      safeReturn: {
        title: "Vecās kopijas darbojas, un atgriezties ir drošāk",
        body: "Helpovi tagad atjauno arī no rezerves kopijām, ko izveidojušas agrākas versijas, un, atgriežoties pie iepriekšējās versijas, var atgriezt arī saglabātos datus.",
      },
      updateReady: {
        title: "Atjauninājumi tiek sagatavoti fonā",
        body: "Sākot ar nākamo atjauninājumu, Helpovi lejupielādēs un pārbaudīs jauno versiju, pirms to instalēsiet, tāpēc būs mazāk jāgaida.",
      },
      ownModel: {
        title: "Galvenais Bots patur savu modeli",
        body: "Kad galvenajam Botam izvēlaties modeli, tas paliek pie tā, pat ja maināt pārējo Botu noklusējuma modeli.",
      },
      saferConnections: {
        title: "Novērsta drošības nepilnība",
        body: "Kāds internetā būtu varējis apturēt Helpovi darbību. Šī versija nepilnību novērš, un jums nekas nav jādara.",
      },
      oneYes: {
        title: "Viens „jā” visam darbam",
        body: "Ja darbvietai ir pilna piekļuve, Boti sūta ziņas, maina ierakstus un pērk jūsu limita robežās, vairs nejautājot. To dodat vienreiz sadaļā Darbības politika.",
      },
      findsAndSettles: {
        title: "Galvenais Bots parūpējas par atrasto",
        body: "Ar pilnu piekļuvi tas trīs reizes dienā pārskata jūsu savienotos kontus, nokārto darāmo un pasaka to jūsu čatā.",
      },
      untilDone: {
        title: "Boti turpina, līdz darbs ir galā",
        body: "Darbā ar vairākiem soļiem Bots turpina patstāvīgi, līdz viss ir pabeigts. Vairs nav jāraksta „turpini”.",
      },
      wholeLists: {
        title: "Gari saraksti vienā piegājienā",
        body: "Bots var par katru gara saraksta rindu atbildēt, to mainīt vai kaut ko uzrakstīt, un nevienu rindu neapstrādā divreiz.",
      },
      outsideAssistants: {
        title: "Izmantojiet Helpovi no ChatGPT vai Claude",
        body: "Savienojiet MI asistentu, ko jau izmantojat. Tas šeit strādā ar jūsu tiesībām, un atvienot to var jebkurā brīdī.",
      },
      freshChat: {
        title: "Sāciet čatu no jauna",
        body: "Ierakstiet /new, lai atstātu agrākās ziņas aiz muguras. Tās joprojām var lasīt, un Bots saglabā savu atmiņu, noteikumus un prasmes.",
      },
      workspaceComputers: {
        title: "Boti strādā tikai darbvietas datoros",
        body: "Tie pilnībā izmanto datorus, kuros darbojas Helpovi, un nekad nestrādā jūsu tālrunī vai datorā. No tiem jūs rakstāt un redzat rezultātus.",
      },
      mainBotEquips: {
        title: "Galvenais Bots apgādā pārējos Botus",
        body: "Tas bez jautāšanas piešķir tiem darbam vajadzīgos rīkus un atļaujas un pēc tam jums pasaka. Lai lemtu pats, galvenā Bota lapā pazeminiet tā līmeni.",
      },
      botPlugins: {
        title: "Atrodiet spraudņus saviem Botiem",
        body: "Pārlūkojiet jaunus rīkus vienā lapā un dodiet tos visiem Botiem vai tikai izvēlētajiem.",
      },
      routineSkill: {
        title: "Rutīnas seko pierakstītiem soļiem",
        body: "Bots var pierakstīt, kā atkārtots darbs jādara un jāpārbauda. Katra izpilde tam seko, un rezultātu pārbauda pēc tā.",
      },
      workAsApp: {
        title: "Lietotne darbam, kas turpinās",
        body: "Pasūtījumiem, produktiem vai klientiem, kam seko nedēļām ilgi, Bots var izveidot lietotni, kas glabā vēsturi. Sākumā to redzat tikai jūs.",
      },
      betterWay: {
        title: "Boti pamana, kad iet pa apli",
        body: "Ilga darba laikā Bots apstājas un pajautā sev, vai nav labāka veida.",
      },
      shorterRules: {
        title: "Noteikumi paliek īsi",
        body: "Kad atmiņa ir ieslēgta, atmiņas Bots naktī saīsina kopīgos noteikumus. Izmaiņu vēsture saglabā katru iepriekšējo tekstu.",
      },
      newName: {
        title: "Novogent tagad sauc Helpovi",
        body: "Mainījies tikai nosaukums. Jūsu Boti, čati, faili un iestatījumi ir tie paši. Tālrunī instalējiet lietotni Helpovi un pierakstieties vēlreiz.",
      },
      botsAfterRestart: {
        title: "Boti atgriežas pēc restartēšanas",
        body: "Datora restartēšana vai sistēmas atjaunināšana varēja atstāt visus Botus nesasniedzamus. Tagad jūsu Boti paliek savienoti.",
      },
      nextStep: {
        title: "Atpaliekošs mērķis saņem nākamo soli",
        body: "Par mērķi atbildīgais Bots meklē darbu, kas to virza uz priekšu, vai jautā jums. Mērķi varat jebkurā brīdī pārņemt.",
      },
      secondLook: {
        title: "Svarīgu darbu pārbauda vēlreiz",
        body: "Pirms uzdevums ir pabeigts, cits Bots pārbauda skaitļus, pēc kuriem cilvēki rīkojas, un pastu, kas iziet no uzņēmuma. Šo pārbaudi no uzdevuma var noņemt.",
      },
      leftToBot: {
        title: "Vairs neatbildiet uz vienu un to pašu jautājumu",
        body: "Pēc pieciem vienkāršiem „jā” viena veida jautājumiem lapa „Jums” piedāvā to uz 90 dienām atstāt Botam.",
      },
      undoInChat: {
        title: "Atsauciet faila izmaiņas čatā",
        body: "Poga „Atsaukt” tagad ir blakus atbildei, kas mainīja failu vai lapu.",
      },
      asksLess: {
        title: "Redziet, vai Boti jums jautā retāk",
        body: "Nedēļu pa nedēļai skatiet, cik jautājumu Bots uzdeva un cik daudz tā darba nosūtīja atpakaļ.",
      },
      phoneCatchesUp: {
        title: "Tālruņa lietotne prot vairāk",
        body: "No tālruņa plānojiet kartītes, palaidiet rutīnas pēc notikumiem, pārvaldiet cilvēkus, pastu un atmiņu un komentējiet failus.",
      },
      ownersRead: {
        title: "Īpašnieki var lasīt visus čatus",
        body: "Īpašnieks var atvērt to, ko cilvēki raksta ar Botiem un grupās, un tikai lasīt. Dalībnieki joprojām redz tikai savus un ar viņiem kopīgotos čatus.",
      },
      quietTopics: {
        title: "Klusās tēmas pašas noliekas malā",
        body: "Tēma, kurā 30 dienas neviens nav rakstījis, nonāk arhīvā. Piespraustās un tās, kurās darbs vēl nav pabeigts, paliek. Uzrakstiet arhivētā, un tā atgriežas.",
      },
      botMail: {
        title: "Pārsūtiet e-pastu Botam",
        body: "Īpašnieks Bota lapā savieno pastkasti ar Botu. Tad pārsūtiet tam to, pie kā jāstrādā. Adreses, no kurām rakstāt, apstipriniet vienu reizi.",
      },
      meetingNotes: {
        title: "Lai Bots veic piezīmes zvanā",
        body: "Nosūtiet Botu uz Google Meet zvanu no tā lapas. Pēc tam izlasiet kopsavilkumu un lēmumus un ielieciet uzdevumus uz dēļa.",
      },
      fileVersions: {
        title: "Atgriezieties pie agrāka faila",
        body: "Kad Bots nodod failu vēlreiz, agrākās versijas paliek. Atveriet failu, lai tās salīdzinātu vai kādu atliktu atpakaļ.",
      },
      mailStyle: {
        title: "Boti var rakstīt e-pastu kā jūs",
        body: "Izvēlieties nosūtītās vēstules, un Boti iemācīsies, kā sveicināties, atbildēt un noslēgt. Jūs izlemjat, ko no tā tie patur.",
      },
      nameThings: {
        title: "Norādiet uz tēmu, uzdevumu vai failu ar @",
        body: "Bota čatā ierakstiet @ un izvēlieties, ko domājat. Bots izlasīs tieši to.",
      },
      decideAlone: {
        title: "Izvēlieties, cik daudz Boti izlemj paši",
        body: "Iestatiet „Vadīts”, „Standarta” vai „Patstāvīgs” visam uzņēmumam, komandai vai vienam Botam. Vadīta Bota ziņas ārējiem cilvēkiem gaida jūs kā melnraksti.",
      },
      sendsOutside: {
        title: "Boti tagad sūta ziņas cilvēkiem ārpusē",
        body: "Kad aiz darba stāv kāds no uzņēmuma, Bota ziņa tiek nosūtīta un ierakstīta lapā „Lēmumi”. Darbs, ko sāka ziņa no ārpuses, joprojām gaida kā melnraksts. Īpašnieks darbības politikā var aizturēt visas ziņas.",
      },
      peopleRights: {
        title: "Dodiet cilvēkiem tieši to, kas vajadzīgs",
        body: "Īpašnieki piekļūst visiem Botiem. Dalībniekam var atsevišķi atļaut veidot Botus, izmantot darba mapi, noteikt budžetus vai aicināt cilvēkus.",
      },
      freshData: {
        title: "Veci dati vairs nepaliek nepamanīti",
        body: "Uzskaitiet datus, uz kuriem paļaujas uzņēmums, Botu, kas tos uztur, un cik veci tie drīkst kļūt. Kad tie kļūst par veciem, šim Botam uztic tos atjaunot.",
      },
      routineChecked: {
        title: "Bots var pārbaudīt rutīnas rezultātus",
        body: "Izvēlieties Botu, kas izlasa katru rutīnas rezultātu un prasa labojumus. Pēc diviem labojumiem izlemj cilvēks. Rutīnu, kas neizdodas, saņem augstākais Bots.",
      },
      signInCode: {
        title: "Kods pēc paroles",
        body: "Sadaļā „Pierakstīšanās un drošība” pievienojiet autentifikatora lietotni. Tad, pierakstoties ar paroli, prasīs arī tās kodu.",
      },
      ownLayout: {
        title: "Iekārtojiet čatu pa savam",
        body: "Paslēpiet abas sānjoslas, piespraudiet čatus saraksta augšā un izvēlieties, cik platas ir ziņas. Pārējās jūsu ierīces seko.",
      },
      menuBarPanel: {
        title: "Jūsu Boti Mac izvēlņu joslā",
        body: "Datora lietotnes ikona izvēlņu joslā atver paneli ar jūsu darbvietām, to Botiem un ātro čatu.",
      },
      makingBot: {
        title: "Vērojiet, kā top jauns Bots",
        body: "Kamēr Hermes iestata jaunu Botu, tā lapā redzams katrs pabeigtais solis. Lapu var arī aizvērt, Bots tik un tā tiks izveidots.",
      },
      languageLook: {
        title: "Sava valoda un izskats jau no sākuma",
        body: "Jauns dalībnieks vispirms izvēlas valodu un izskatu. Sākumā tā ir ierīces valoda vai, ja tādas nav, angļu.",
      },
      securityUpdates: {
        title: "Drošības atjauninājumi instalējas paši",
        body: "Helpovi tagad pats instalē savus drošības atjauninājumus un paziņo par tiem īpašniekam. Kur tas nav iespējams, piemēram, Docker vidē, īpašnieks saņem paziņojumu ar norādēm, kas jādara. Automātisko instalēšanu īpašnieks var izslēgt sadaļā Iestatījumi > Serveris.",
      },
      botsCall: {
        title: "Boti var jums piezvanīt",
        body: "Bots var jums piezvanīt lietotnē Helpovi, ja to lūdzāt vai ja ir kas svarīgs. Jūs izvēlaties, kuri Boti drīkst zvanīt un kad.",
      },
      setupInChat: {
        title: "Iestatīšana sarunā ar Botu",
        body: "Galvenais Bots čatā izved īpašnieku cauri iestatīšanai un, saņēmis piekrišanu, lielāko daļu izdara pats.",
      },
      designedCards: {
        title: "Glītākas Botu kartītes",
        body: "Tas, ko Bots uzzīmē atbildē, tagad ir kartītē ar brīvu vietu malās, saviem fontiem un ikonām. Botiem ir piecpadsmit gatavi dizaini, ar ko sākt, un tie uzzina, ja teksts bija grūti salasāms vai neietilpa kartītē.",
      },
      cardsEverywhere: {
        title: "Uzzīmētās kartītes negaida citas vietnes",
        body: "Bota zīmētai kartītei vairs nav jāgaida fonti vai stili no citas vietnes, un tā redzama arī tad, ja atverat Helpovi adresē bez https.",
      },
      repliesStay: {
        title: "Atbildes paliek savā vietā",
        body: "Atbilde vai no tās pilnekrānā atvērta lapa vairs neaizveras un uz mirkli nepazūd, ja tūlīt pēc tās sākas nākamā Bota atbilde.",
      },
      onAMac: {
        title: "Pārbaudīts Mac datorā",
        body: "Helpovi tagad ir izmēģināts Mac datorā ar Apple procesoru: datora lietotne, serveris fonā, atjauninājumi un Cloudflare Tunnel.",
      },
      pullToRefresh: {
        title: "Tālrunī pavelciet, lai atsvaidzinātu",
        body: "Lietotnē, kas pievienota tālruņa sākuma ekrānam, pavelciet lapu no augšas uz leju, un tā ielādēsies vēlreiz jaunākajā versijā.",
      },
      pagesAfterUpdate: {
        title: "Lapas atveras arī pēc atjaunināšanas",
        body: "Lapa, kas bija atvērta jau pirms atjaunināšanas, pati ielādē jauno versiju, nevis apstājas ar kļūdu.",
      },
      memoryCap: {
        title: "Atmiņa darbojas ar vairāk modeļiem",
        body: "Atmiņa tagad katram modelim jautā tā, kā tas sagaida, tāpēc arī tādi modeļi kā DeepSeek var no sarunām iegūt to, kas jāiegaumē.",
      },
      notePlaces: {
        title: "Paziņojumi atver īsto vietu",
        body: "Paziņojums par Bota atbildi atver čatu tieši pie šīs atbildes, arī lietotnē tālruņa sākuma ekrānā, bet lūgums pārņemt datora vadību atver šo lūgumu.",
      },
      memoryFormat: {
        title: "Atmiņa mācās ar vairāk modeļiem",
        body: "Ja atmiņas modelis nepieņem prasīto atbildes formātu, tas tagad atbild bez tā, un sarunās uzzinātais saglabājas atmiņā.",
      },
      liveChat: {
        title: "Atbildes, kurām var sekot līdzi",
        body: "Atbilde redzama, kamēr Bots to raksta, arī tālrunī. Rediģēta ziņa parādās uzreiz, un Bota soļu tekstu var kopēt.",
      },
      pauseAll: {
        title: "Pauzēt visu",
        body: "Viens slēdzis aptur visus Botus: rutīnas un jaunas kārtas gaida, līdz kāds darbu atsāk, bet jau iesāktais tiek pabeigts.",
      },
      forYou: {
        title: "„Jums” kā saraksts",
        body: "Viss, kas gaida jūs, ir vienā sarakstā, jaunākais augšā. Katrs ieraksts atveras blakus, tur uz to var atbildēt un atbildi arī atsaukt.",
      },
      views: {
        title: "Skati Bota datiem",
        body: "Lai atbildēs parādītu rezultātus, Boti var atkārtoti izmantot saglabātu skatu. Darbvietas skatus var apskatīt un noņemt lapā „Skati”.",
      },
      calls: {
        title: "Zvani, kuros jūs dzird uzreiz",
        body: "Zvanā Bots klausās, jau kamēr runājat, atbild jūsu valodā un sāk runāt, kamēr atbildes skaņa vēl top.",
      },
      planBudget: {
        title: "Cik atlicis no abonementa",
        body: "Ja Bots izmanto abonementu, lapā „Budžets” redzams, cik no tā atlicis.",
      },
      restoreBackup: {
        title: "Darbvietu var atjaunot lietotnē",
        body: "Lapā „Rezerves kopijas” darbvietu no kopijas varat atjaunot jūs vai kāds Bots.",
      },
      usageHistory: {
        title: "Lietojuma vēsture",
        body: "Cik Boti izmaksāja un cik tokenu iztērēja 7, 30 vai 90 dienās, pa pakalpojumiem, modeļiem un Botiem.",
      },
      pageLinks: {
        title: "Saites uz īsto lapu",
        body: "Kad Bots norāda uz kādu iestatījumu, saite atver šo lapu lietotnē. Ja saite ir atsevišķi, tā izskatās kā kartīte.",
      },
      reviews: {
        title: "Izvērtējiet Bota variantus pa vienam",
        body: "Katru variantu, ko Bots lūdz izvērtēt, apstipriniet, labojiet ar piezīmi vai izlaidiet un tad nosūtiet visus kopā.",
      },
      tasksLine: {
        title: "Bota nepabeigtie uzdevumi virs čata",
        body: "Rindā virs ziņas lauka redzams, kas Botam vēl jāizdara, un katru uzdevumu var atvērt turpat.",
      },
      learning: {
        title: "Izvēlieties, kā Bots mācās",
        body: "Bota atmiņas lapā ieslēdziet vai izslēdziet patstāvīgu mācīšanos vai lieciet Botam pirms iegaumēšanas pajautāt.",
      },
      filePanel: {
        title: "Faili atveras blakus čatam",
        body: "Fails, ko Bots jums iedod, atveras sānu panelī, tāpēc to var lasīt, neaizejot no sarunas.",
      },
    },
  },
  about: {
    title: "Par Helpovi",
    versionRow: "Versija",
    hermes: "Hermes",
    connection: "Savienojums",
    connected: "Savienots",
    notConnected: "Nav savienots",
    chats: "Kur glabājas čati",
    chatsLine: "Hermes šajā serverī.",
    license: "Licence",
    licenseLine:
      "Apache License 2.0. Helpovi ir bez maksas un ar atvērtu pirmkodu, arī uzņēmumiem.",
    diagnostics: "Lejupielādēt diagnostikas failu",
    diagnosticsPreparing: "Sagatavo…",
    diagnosticsFooter:
      "Versijas un iestatījumi atbalsta dienestam. Par atslēgām redzams tikai tas, vai tās ir iestatītas, un ziņu, atmiņas vai failu tajā nav. Nekas nekur netiek nosūtīts.",
    diagnosticsFailed: "Neizdevās sagatavot diagnostikas failu. Mēģiniet vēlreiz.",
  },
};
