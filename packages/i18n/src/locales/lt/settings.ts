import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "Nustatymai",
  loadError:
    "Šiuo metu nepavyksta pasiekti serverio. Patikrinkite, ar jis veikia, ir bandykite dar kartą.",
  hermesOffline:
    "Šiuo metu nepavyksta pasiekti „Hermes“. Patikrinkite, ar jis veikia, ir bandykite dar kartą.",
  repair: {
    intro:
      "Taisant „Hermes“ surandamas iš naujo, atnaujinama jo šliuzo paslauga ir patikrinamas ryšys. Darbo erdvės duomenys nesikeičia.",
    start: "Sutaisyti ryšį",
    running: "Taisoma…",
    reason: "Ką praneša „Hermes“",
    done: "Sutaisyta. „Helpovi“ vėl pasiekia „Hermes“.",
    restarting: "Sutaisyta. „Helpovi“ paleidžiamas iš naujo, kad pakeitimai įsigaliotų…",
    notDone: "„Helpovi“ vis dar nepasiekia „Hermes“. Priežastį rodo paskutiniai žingsniai viršuje.",
    failed: "Taisymas nutrūko nebaigtas. Bandykite dar kartą.",
    notInstalled: "Šis serveris veikia ne iš tokio diegimo, kurį „Helpovi“ galėtų sutaisyti.",
  },
  readOnly: "Tai pakeisti gali tik savininkas.",
  mainBot: {
    fallback: "Pagrindinis Botas",
  },
  sections: {
    label: "Nustatymų skiltys",
    setup: "Sąranka",
    account: "Paskyra",
    company: "Darbo erdvė",
    models: "Modeliai",
    notifications: "Pranešimai",
    security: "Sauga",
    assistants: "Dirbtinio intelekto asistentai",
    remoteAccess: "Nuotolinė prieiga",
    backups: "Atsarginės kopijos",
    memory: "Atmintis",
    server: "Serveris",
    changes: "Pakeitimų istorija",
    deleted: "Ištrinta",
    about: "Apie",
  },
  groups: {
    you: "Jūs",
    workspace: "Darbo erdvė ir Botai",
    server: "Serveris ir prieiga",
  },
  search: {
    label: "Ieškoti nustatymų",
    results: "Rasti nustatymai",
    found_one: "Rastas {{count}} nustatymas",
    found_few: "Rasti {{count}} nustatymai",
    found_many: "Rasta {{count}} nustatymo",
    found_other: "Rasta {{count}} nustatymų",
    none: "Tokio nustatymo nėra. Pabandykite kitą žodį.",
    everywhere: "Ieškoti visame „Helpovi“",
  },
  frame: {
    person: "{{name}}, {{title}}",
    line: "{{company}} · {{person}}",
  },
  index: {
    titleEmail: "{{title}} · {{email}}",
    services_one: "{{count}} paslauga",
    services_few: "{{count}} paslaugos",
    services_many: "{{count}} paslaugos",
    services_other: "{{count}} paslaugų",
    quiet: "Tyla {{start}}–{{end}}",
    devices_one: "{{count}} įrenginys",
    devices_few: "{{count}} įrenginiai",
    devices_many: "{{count}} įrenginio",
    devices_other: "{{count}} įrenginių",
    version: "Versija {{version}}",
    serverHealthy: "Veikia gerai",
    serverDegraded: "Reikia dėmesio",
    serverUnreachable: "„Hermes“ nepasiekiamas",
  },
  account: {
    title: "Paskyra",
    intro: "Jūsų vardą ir nuotrauką mato šios darbo erdvės žmonės.",
  },
  company: {
    title: "Darbo erdvė",
    intro: "Visi šios darbo erdvės žmonės mato tą patį pavadinimą, spalvą ir logotipą.",
    name: "Pavadinimas",
    nameHint: "Rodomas šalia darbo erdvės piktogramos, meniu ir puslapyje „Darbo erdvė“.",
    nameFailed: "Nepavyko išsaugoti pavadinimo. Bandykite dar kartą.",
    saveName: "Išsaugoti pavadinimą",
    timeZone: "Laiko juosta",
    timeZoneNote:
      "Pagal šį laiką vykdomos naujos rutinos ir rengiamos savaitės ataskaitos. Esamų rutinų laikas nesikeičia.",
    timeZoneFailed: "Nepavyko išsaugoti laiko juostos. Bandykite dar kartą.",
    contents: "Šioje darbo erdvėje",
    teams: "Komandos",
    budget: "Biudžetas",
    monthlyLimit: "Mėnesio limitas",
    noLimit: "Nėra",
    spent: "Išleista šį mėnesį",
    spentShare: "{{spent}} · {{share}} %",
  },
  rows: {
    models: "Modeliai",
    modelsNone: "Dar nėra",
    bots: "Botai",
    people: "Žmonės",
    transfer: "Perkėlimas ir perdavimas",
    backupsOn: "Įjungta",
    backupsOff: "Išjungta",
  },
  chat: {
    title: "Pokalbis",
    steps: "Rodyti žingsnius, kol Botas dirba",
    stepsNote: "Išjungus matyti tik naujausias žingsnis. Palietus jį, parodomi visi.",
    lookout: "Rodyti pastabas paraštėje, kol Botas dirba",
    lookoutNote:
      "Kai Botas jums baigia ilgesnį darbą, pokalbis trumpai peržvelgiamas ir gali būti parodytas vienas dalykas, kurį būtų gaila praleisti. Tam naudojamas paties Boto modelis.",
    suggest: "Siūlyti kitą mano žinutę",
    suggestNote:
      "Po atsakymo tuščiame žinutės laukelyje matyti, ko galėtumėte paprašyti toliau. Siunčiama tik tada, kai išsiunčiate. Kiekvienas pasiūlymas yra dar viena trumpa užklausa paties Boto modeliui, ir ji šiek tiek kainuoja.",
  },
  appearance: {
    title: "Išvaizda",
    theme: "Spalvų tema",
    system: "Sistemos",
    light: "Šviesi",
    dark: "Tamsi",
    sample: "A",
    textSize: "Teksto dydis",
    small: "Mažas tekstas",
    default: "Numatytasis teksto dydis",
    large: "Didelis tekstas",
    larger: "Didesnis tekstas",
    largest: "Didžiausias tekstas",
    note: "Saugoma paskyroje, todėl visuose jūsų įrenginiuose atrodo vienodai.",
    columnsNote: "Ekrane lieka tik puslapis. Grąžinti: {{keys}}",
    companyColour: "Darbo erdvės spalva",
    companyColourNote:
      "Šia spalva visiems rodoma piktograma meniu viršuje. Pasirinkite tokią, kad lengvai atskirtumėte savo darbo erdves.",
    companyColourFailed: "Nepavyko pakeisti spalvos. Bandykite dar kartą.",
    companyLogo: "Darbo erdvės logotipas",
    companyLogoNote:
      "Šį logotipą visi mato plataus ekrano kairėje, naršyklės skirtuke ir darbalaukio programos darbo erdvių sąraše.",
    companyLogoFailed: "Nepavyko pakeisti logotipo. Bandykite dar kartą.",
  },
  picture: {
    choose: "Pasirinkti paveikslėlį",
    change: "Keisti",
    remove: "Pašalinti",
    unreadable:
      "„Helpovi“ nepavyksta šio failo atidaryti kaip paveikslėlio. Pasirinkite PNG, JPEG, WebP arba SVG failą.",
  },
  profile: {
    title: "Profilis",
    picture: "Jūsų nuotrauka",
    pictureNote: "Visi šios darbo erdvės žmonės mato ją šalia jūsų vardo.",
    pictureFailed: "Nepavyko pakeisti nuotraukos. Bandykite dar kartą.",
    name: "Vardas",
    nameHint: "Taip jus mato šios darbo erdvės žmonės.",
    nameEmpty: "Įveskite vardą.",
    nameFailed: "Nepavyko pakeisti vardo. Bandykite dar kartą.",
    save: "Išsaugoti",
    email: "El. paštas",
  },
  language: {
    title: "Kalba",
    beta: "{{name}} (beta)",
  },
  timeZone: {
    title: "Laiko juosta",
    note: "Pagal ją rodomas ir nustatomas laikas.",
    device: "Automatinė ({{zone}})",
    server: "Serverio laikas",
    company: "Darbo erdvės laikas",
  },
  signOut: "Atsijungti",
  signingOut: "Atsijungiama…",
  signOutFailed: "Nepavyko atsijungti. Patikrinkite ryšį ir bandykite dar kartą.",
  backups: {
    title: "Atsarginės kopijos",
    intro:
      "Pagal jūsų tvarkaraštį „Helpovi“ kopijuoja darbo erdvės įrašus, paskyras, darbo aplanką ir atmintį. Taip pat į kopiją įtraukiami visų prijungtų kompiuterių Botai, pokalbiai ir rutinos.",
    unavailable:
      "Šis serveris veikia be diegimo aplanko, todėl atsarginių kopijų nekuria. Sustabdykite „Helpovi“ ir patys nukopijuokite jo duomenų aplanką.",
    unavailableRestore:
      "Jei reikia grįžti į ankstesnę būseną, sustabdykite „Helpovi“, atkurkite duomenų aplanką iš savo kopijos ir vėl jį paleiskite.",
    off: {
      title: "Kopijuokite darbo erdvę pagal tvarkaraštį",
      body: "Kiekviena kopija užšifruojama atkūrimo raktu, kurį turite tik jūs. Be rakto kopijos neatvers niekas, net „Helpovi“.",
      start: "Įjungti atsargines kopijas",
      bodyKept:
        "Atsarginės kopijos toliau bus kuriamos su anksčiau išsaugotu atkūrimo raktu. Jei jo nebeturite, sukurkite naują.",
      resume: "Įjungti su išsaugotu raktu",
    },
    key: {
      title: "Jūsų atkūrimo raktas",
      body: "Laikykite jį slaptažodžių tvarkyklėje arba išspausdinkite ir padėkite saugioje vietoje. Jis atveria visas nuo šiol sukurtas kopijas. „Helpovi“ jo nesaugo ir daugiau neparodys.",
      replacing:
        "Ankstesnes kopijas ir toliau atveria tik senasis raktas. Laikykite jį, kol tų kopijų nebeliks.",
      copy: "Kopijuoti",
      copied: "Nukopijuota",
      save: "Išsaugoti kaip failą",
      fileName: "helpovi-atkurimo-raktas.txt",
      fileText:
        "# „Helpovi“ atkūrimo raktas\n# Atveria juo užšifruotas atsargines kopijas: helpovi restore --key-file <šis failas> arba age -d -i <šis failas>.\n{{key}}\n",
      saved: "Atkūrimo raktą išsaugojau",
      turnOn: "Įjungti atsargines kopijas",
      useNew: "Naudoti naują raktą",
      cancel: "Atšaukti",
      failed: "Nepavyko sukurti rakto. Bandykite dar kartą.",
      gone: "Po šio atkūrimo rakto buvo sukurtas kitas, todėl atsarginėms kopijoms šis nenaudojamas. Sukurkite naują raktą ir jį išsaugokite.",
    },
    status: {
      title: "Būsena",
      last: "Paskutinė kopija",
      never: "Dar nėra",
      next: "Kita kopija",
      soon: "Po kelių minučių",
      running: "Kuriama atsarginė kopija",
      now: "Sukurti kopiją dabar",
      failed: "Paskutinės kopijos sukurti nepavyko",
    },
    steps: {
      hermes: "Kopijuojami Botai",
      database: "Kopijuojami „Helpovi“ įrašai",
      memory: "Kopijuojama atmintis",
      archive: "Kopija šifruojama",
      folder: "Kopija įrašoma į aplanką",
      s3: "Kopija įkeliama į saugyklą",
    },
    problems: {
      off: "Atsarginės kopijos dar neturi atkūrimo rakto.",
      notInstalled: "Šis serveris atsarginių kopijų nekuria.",
      busy: "Šiuo metu kuriama kita kopija arba vyksta atkūrimas. Bandykite, kai baigsis.",
      changed:
        "Kol buvo kuriama atsarginė kopija, Botai dirbo, todėl kopija neišsaugota. Bandykite dar kartą, kai jie baigs.",
      hermes:
        "„Hermes“ nepavyko sukurti savo kopijos. Patikrinkite, ar jis veikia, ir bandykite dar kartą.",
      database: "Nepavyko nuskaityti „Helpovi“ įrašų.",
      archive: "Nepavyko įrašyti kopijos. Patikrinkite, ar serverio diske yra laisvos vietos.",
    },
    missingMachines:
      "Paskutinėje kopijoje trūksta bent vieno susieto kompiuterio duomenų. Prieš atkurdami darbo erdvę, vėl prijunkite kompiuterius ir sukurkite naują kopiją.",
    missingMemory:
      "Paskutinėje kopijoje nėra atminties duomenų bazės, nes neveikė atminties paslauga. Jos būseną rasite puslapyje Nustatymai > Atmintis.",
    missingHermesFiles: "Kelių failų „Hermes“ į paskutinę kopiją neįtraukė, visa kita joje yra.",
    missingMemoryElsewhere:
      "Atmintis veikia kaip atskira paslauga, kurios „Helpovi“ iš čia nukopijuoti negali, todėl jos duomenų bazės kopijoje nėra. Sukurkite jos atsarginę kopiją ten, kur ji veikia. Atkūrimas jos nepaliečia.",
    sameVolume:
      "„Helpovi“ veikia konteineryje, ir šios kopijos yra tame pačiame tome kaip darbo erdvė. Jei tas tomas dings, dings ir jos. Žemiau nustatykite kopijavimą į S3 saugyklą arba atsisiųskite kopiją ir laikykite ją kitur.",
    leftOut: {
      title: "Ko nėra atsarginėje kopijoje",
      signIns:
        "Svetainės, prie kurių Botai prisijungę savo naršyklėje. Po atkūrimo prisijunkite iš naujo.",
      downloads:
        "Tai, ką Botų įrankiai gali atsisiųsti iš naujo, pvz., vietiniai modeliai, programos ir podėliai. Pirmą kartą po atkūrimo tai trunka ilgiau.",
      memory: "Atminties paslaugos, kurios „Helpovi“ pats nepaleidžia, duomenų bazė.",
    },
    folderFailed: "Nepavyko įrašyti paskutinės kopijos į aplanką.",
    s3Failed: "Nepavyko įkelti paskutinės kopijos į saugyklą.",
    kept: {
      title: "Serveryje",
      footer_one:
        "Serverio aplanke {{location}}. Kiekvienoje vietoje laikoma {{count}} naujausia kopija.",
      footer_few:
        "Serverio aplanke {{location}}. Kiekvienoje vietoje laikomos {{count}} naujausios kopijos.",
      footer_many:
        "Serverio aplanke {{location}}. Kiekvienoje vietoje laikoma {{count}} naujausios kopijos.",
      footer_other:
        "Serverio aplanke {{location}}. Kiekvienoje vietoje laikoma {{count}} naujausių kopijų.",
      incomplete: "Nepilna kopija",
      memory: "su atmintimi",
      beforeRestore: "sukurta prieš atkuriant",
      download: "Atsisiųsti kopiją: {{date}}",
      none: "Pirmoji kopija atsiras čia, kai bus baigta.",
    },
    schedule: {
      title: "Kada",
      shortcuts: "Greiti pasirinkimai",
      nightly: "Kas naktį 04:00",
      sixHours: "Kas 6 val.",
      hourly: "Kas valandą",
      weekly: "Sekmadieniais 04:00",
      custom: "Savas tvarkaraštis",
      clock: "Serverio laiku ({{zone}}).",
      label: "Cron išraiška",
      hint: "Minutė, valanda, mėnesio diena, mėnuo ir savaitės diena serverio laiku ({{zone}}).",
      next: "Toliau: {{runs}}.",
      invalid:
        "Pagal tokį tvarkaraštį kopijos nebūtų kuriamos. Įveskite penkis laukus, pvz., 0 4 * * * reiškia kas naktį 04:00.",
      save: "Išsaugoti",
      footer:
        "Jei serveris buvo išjungtas ir kopijos nesukūrė, ji bus sukurta vos jam įsijungus. Paspaudę „Sukurti kopiją dabar“, kopiją gausite bet kada.",
    },
    keep: {
      title: "Kiek laikyti",
      label: "Kopijų skaičius kiekvienoje vietoje",
      roomLabel: "Didžiausias bendras kopijų dydis kiekvienoje vietoje (GB)",
      roomHint:
        "Jei limito nereikia, palikite tuščią. Pirma trinamos seniausios, o naujausia lieka, net jei yra didesnė.",
      roomInvalid: "Įveskite sveikąjį GB skaičių arba palikite tuščią.",
      hint: "Sukūrus naują kopiją, seniausia ištrinama.",
      invalid: "Įveskite sveikąjį skaičių nuo 1 iki {{max}}.",
      save: "Išsaugoti",
    },
    folder: {
      title: "Kopijuoti į aplanką",
      footer:
        "Aplankas serverio kompiuteryje, pavyzdžiui, kitame diske arba toks, kurį įkelia sinchronizavimo programa. Kiekviena kopija įrašoma ir ten.",
      label: "Aplankas",
      hint: "Visas esamo aplanko kelias, pvz., /mnt/backup/helpovi",
      none: "Nėra",
      save: "Išsaugoti",
      remove: "Nebekopijuoti",
      unwritable:
        "„Helpovi“ negali rašyti į šį aplanką. Patikrinkite, ar aplankas yra ir ar serveriui leidžiama į jį rašyti.",
    },
    s3: {
      title: "Kopijuoti į S3 saugyklą",
      footer:
        "„Amazon S3“, „Cloudflare R2“, „Backblaze B2“ ar bet kuri kita saugykla su S3 API. Kiekviena kopija užšifruota įkeliama ir ten.",
      endpoint: "Paslaugos adresas",
      endpointHint:
        "Pvz., https://<account>.r2.cloudflarestorage.com arba https://s3.eu-central-1.amazonaws.com",
      region: "Regionas",
      regionHint: "„Cloudflare R2“ tinka auto",
      bucket: "Bucket",
      prefix: "Aplankas (bucket viduje)",
      prefixHint: "Neprivaloma. Pabaigoje rašomas /, pvz., helpovi/",
      accessKeyId: "Prieigos rakto ID",
      secretAccessKey: "Slaptasis prieigos raktas",
      secretKept: "Palikite tuščią, jei išsaugotas raktas tinka",
      save: "Patikrinti ir išsaugoti",
      remove: "Nebeįkelti",
      refused:
        "Saugykla nepriėmė raktų ({{code}}). Patikrinkite bucket pavadinimą ir rakto leidimus.",
      unreachable: "Nepavyko pasiekti saugyklos. Patikrinkite paslaugos adresą.",
      needsSecret: "Įveskite slaptąjį prieigos raktą.",
    },
    recovery: {
      title: "Atkūrimo raktas",
      newKey: "Sukurti naują atkūrimo raktą",
      newKeyHint: "Jei senąjį raktą galėjo pamatyti kas nors kitas",
    },
    turnOff: "Išjungti atsargines kopijas",
    turnedOff: "Atsarginės kopijos išjungtos",
    undo: "Anuliuoti",
    saved: "Atsarginių kopijų nustatymai išsaugoti",
    row: {
      failed: "Nepavyko sukurti paskutinės kopijos",
      copyFailed: "Paskutinis kopijavimas nepavyko",
    },
    tell: {
      title: "Atsarginės kopijos nekuriamos",
      copyTitle: "Nepavyksta nukopijuoti atsarginių kopijų",
      body: "{{why}} „Helpovi“ bandys dar kartą kitu tvarkaraštyje numatytu laiku. Ko tam reikia, žiūrėkite puslapyje [Nustatymai > Atsarginės kopijos](/settings/backups).",
    },
    restore: {
      title: "Atkūrimas",
      footer:
        "Pirmiausia „Helpovi“ sukuria šio serverio kopiją, kad atkūrimą galėtumėte anuliuoti. Atkuriant pakeičiami darbo erdvės duomenys ir visi atjungiami. Jei po kopijos sukūrimo iš žmogaus buvo paimtas Botas, jis žmogui negrįš. Naujame kompiuteryje savo Botus iš pradžių turi tik savininkai. Visiems iš karto juos grąžinsite puslapyje „Komandos struktūra“, anuliavę pakeitimą dalyje „Naujausi struktūros pakeitimai“.",
      pairing:
        "Kiekviename susietame kompiuteryje atidarykite „Helpovi“ darbalaukio programą. Naudokite to kompiuterio archyvą iš atkurtos kopijos ir naują susiejimo kodą iš darbo erdvės.",
      start: "Atkurti iš kopijos",
      startHint: "Iš serverio, aplanko, saugyklos arba failo šiame įrenginyje",
      container:
        "„Helpovi“ čia veikia konteineryje. Atkūrimas sustabdo konteinerį ir įdiegia kopiją, kai jis vėl pasileidžia. „Docker“ ir „Coolify“ jį paleidžia patys, nebent paleidimo iš naujo taisyklė išjungta. Tada paleiskite patys.",
      noService: {
        title: "Šis serveris negali pats pasileisti iš naujo",
        body: "Atkurdamas kopiją „Helpovi“ sustoja, o čia nėra paslaugos, kuri jį vėl paleistų. Serverio kompiuteryje įvykdykite helpovi restore su kopijos failu.",
      },
      last: "Paskutinis atkūrimas",
      stages: {
        fetching: "Kopija atsisiunčiama iš saugyklos",
        opening: "Atveriama kopija",
        undoPoint: "Kopijuojami dabartiniai duomenys, kad atkūrimą būtų galima anuliuoti",
        stopping: "Stabdomas „Helpovi“ ir jo Botai",
        hermes: "Atkuriami Botai",
        database: "Atkuriami „Helpovi“ įrašai",
        workspace: "Atkuriamas darbo aplankas",
        memory: "Atkuriama atmintis",
        starting: "„Helpovi“ vėl paleidžiamas",
      },
      restarting:
        "Kol duomenys atkuriami, „Helpovi“ sustabdytas. Kai jis vėl veiks, šis puslapis atsinaujins savaime.",
      done: "Šis serveris atkurtas iš kopijos: {{date}}.",
      undo: "Jei norite tai anuliuoti, tuo pačiu atkūrimo raktu atkurkite prieš tai sukurtą kopiją ({{backup}}).",
      changedUndo:
        "Atkurta tik dalis kopijos. Jei norite grįžti atgal, tuo pačiu atkūrimo raktu atkurkite prieš tai sukurtą kopiją ({{backup}}).",
      hermesNote: "Kai kurių failų „Hermes“ neatkūrė.",
      hermesSays: "Ką pranešė „Hermes“",
      workspaceAside: "Ankstesnis darbo aplankas dabar serveryje yra čia: {{folder}}.",
      memoryFailed:
        "Nepavyko atkurti atminties. Ko jai reikia, rasite puslapyje Nustatymai > Atmintis.",
      signIn:
        "„Helpovi“ vėl veikia su paskyromis iš kopijos. Prisijunkite prie bet kurios iš jų su tuometiniais duomenimis ir pamatysite, kaip baigėsi atkūrimas.",
      signInAction: "Prisijungti",
      notBack:
        "„Helpovi“ dar neveikia. Po kelių minučių įkelkite šį puslapį iš naujo. Jei nepasirodys, serverio kompiuteryje paleiskite „Helpovi“ arba konteinerį, kuriame jis veikia.",
      problems: {
        notInstalled: "Šiame serveryje nėra diegimo, kurį būtų galima atkurti.",
        noService:
          "Po atkūrimo nėra paslaugos, kuri šį serverį vėl paleistų. Serverio kompiuteryje įvykdykite helpovi restore.",
        busy: "Šiuo metu kuriama kopija arba vyksta kitas atkūrimas. Bandykite, kai baigsis.",
        updating: "Atnaujinamas „Hermes“. Atkurkite, kai atnaujinimas baigsis.",
        noFile: "Kopijos ankstesnėje vietoje nebėra. Pasirinkite iš naujo.",
        fetch:
          "Nepavyko atsisiųsti kopijos iš saugyklos. Patikrinkite nustatymus dalyje „Kopijuoti į S3 saugyklą“ ir bandykite dar kartą.",
        wrongKey: "Šis atkūrimo raktas kopijos neatveria.",
        notABackup: "„Helpovi“ nepavyko patikrinti šios kopijos. Pasirinkite kitą pilną kopiją.",
        otherVersion:
          "Šią kopiją sukūrė naujesnė „Helpovi“ ar „Hermes“ versija, todėl niekas nepakeista. Pirma čia atnaujinkite „Helpovi“, tada atkurkite kopiją.",
        otherAccess:
          "Po šios kopijos sukūrimo čia pasikeitė paskyros ar leidimai arba kopija yra iš kitos darbo erdvės, todėl niekas nepakeista. Atkurkite ją į naują, tuščią „Helpovi“, kol ten niekas nesusikūrė paskyros.",
        undoPoint:
          "Nepavyko pirmiausia nukopijuoti dabartinių duomenų, todėl niekas nebuvo atkurta.",
        hermesRefused: "„Hermes“ kopijos nepriėmė ir nieko neatkūrė. „Helpovi“ liko toks pat.",
        failed: "Atkūrimas nutrūko nebaigtas.",
        lost: "Atkūrimas baigėsi, bet neaišku kaip.",
      },
      sheet: {
        title: "Atkurti iš kopijos",
        description: "Pasirinkta kopija pakeis šio serverio darbo erdvės duomenis.",
        backup: "Atsarginė kopija",
        choose: "Pasirinkti kopiją",
        loadFailed: "Šiuo metu nepavyksta parodyti kopijų.",
        none: "Kopijų čia dar nėra. Įkelkite iš šio įrenginio.",
        incomplete:
          "Darbo erdvei atkurti reikia pilnos kopijos. Pasirinkite kitą arba įkelkite failą.",
        unverified: "Nepatikrinta",
        checkOnOpen:
          "Šis failas dar nepatikrintas. Prieš keisdamas duomenis, „Helpovi“ jį patikrins jūsų atkūrimo raktu.",
        places: {
          here: "Serveryje",
          folder: "Aplanke",
          s3: "Saugykloje",
        },
        unread: {
          folder: "Nepavyko nuskaityti kopijų aplanko, todėl jame esančios kopijos nerodomos.",
          s3: "Nepavyko pasiekti saugyklos, todėl joje esančios kopijos nerodomos.",
        },
        upload: "Įkelti kopijos failą",
        uploading: "Įkeliama {{name}}: {{percent}}",
        uploaded: "Iš šio įrenginio: {{name}}",
        uploadFailed: "Įkėlimas nutrūko. Bandykite dar kartą.",
        uploadNoRoom:
          "Serverio diske šiai kopijai nėra vietos. Atlaisvinkite vietos ir bandykite dar kartą.",
        cancelUpload: "Atšaukti įkėlimą",
        key: "Atkūrimo raktas",
        keyHint:
          "Raktas, kurį išsaugojote įjungdami atsargines kopijas. Prasideda AGE-SECRET-KEY-PQ-1.",
        warning:
          "„Helpovi“ sukurs dabartinių duomenų kopiją, juos pakeis ir visus atjungs. Kai vėl pasileis, prisijunkite su paskyra iš kopijos.",
        run: "Atkurti",
      },
    },
    moving: {
      title: "Perkėlimas į kitą kompiuterį",
      steps:
        "Sukurkite pilną kopiją ir išjunkite senąjį serverį, kad Botai veiktų tik vienoje vietoje. Naujame kompiuteryje įdiekite tą pačią „Helpovi“ versiją. Kol ten niekas nesusikūrė paskyros, paleiskite helpovi restore su kopijos failu ir savo atkūrimo raktu.",
    },
  },
  remoteAccess: {
    title: "Nuotolinė prieiga",
    intro:
      "Kaip telefonai ir kiti kompiuteriai pasiekia šį „Helpovi“ namuose, biure ar bet kur kitur.",
    now: "Dabar",
    alsoAt: "Taip pat pasiekiamas adresu {{addresses}}.",
    reach: {
      checking: "Tikrinama, ar adresas atsidaro",
      open: "Adresas atsidaro",
      silent: "Adresas neatsidaro",
      silentWith: {
        cloudflare:
          "„Helpovi“ bandė iš naujo paleisti tunelį. Patikrinkite šio kompiuterio interneto ryšį ir domeną savo „Cloudflare“ paskyroje.",
        cloudflareToken:
          "„Cloudflare“ valdymo skydelyje patikrinkite, ar tunelis prijungtas ir ar jo public hostname nukreiptas į šį kompiuterį.",
        tailscale: "Patikrinkite, ar „Tailscale“ šiame kompiuteryje prijungtas.",
        proxy: "Patikrinkite, ar proxy serveris veikia ir ar perduoda šį adresą „Helpovi“.",
        local: "Atsidaro tik šiame kompiuteryje.",
        lan: "Atsidaro tik to paties tinklo įrenginiuose.",
      },
      again: "Patikrinti dar kartą",
    },
    choose: "Pakeisti į",
    kinds: {
      local: "Tik šis kompiuteris",
      lan: "Vietinis tinklas",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel su tokenu",
      tailscale: "Tailscale",
      proxy: "Savas domenas ir reverse proxy",
    },
    hints: {
      local: "Atidaromas tik šiame kompiuteryje adresu {{address}}.",
      lan: "To paties tinklo įrenginiai atidaro {{address}}. Prieigos raktams ir pranešimams reikia HTTPS, todėl ten prisijunkite su slaptažodžiu.",
      lanNone: "Šis kompiuteris neturi vietinio tinklo adreso.",
      cloudflare:
        "Geriausia, jei jungiatės iš bet kur: nuolatinis https adresas jūsų domene, be atvirų prievadų. Reikia „Cloudflare“ paskyros, kurioje yra domenas.",
      cloudflareToken:
        "Jei tunelį kuriate patys „Cloudflare“ valdymo skydelyje, įklijuokite jo tokeną čia.",
      tailscaleReady: "Jūsų tailnet įrenginiai atidaro https://{{name}}, kol įjungtas „Tailscale“.",
      tailscaleStopped: "„Tailscale“ šiame kompiuteryje įdiegtas, bet neprijungtas.",
      tailscaleMissing: "„Tailscale“ šiame kompiuteryje neįdiegtas.",
      proxy: "„Caddy“, „nginx“ ar kitas reverse proxy, veikiantis prieš šį kompiuterį.",
    },
    hostname: "Adresas jūsų domene",
    hostnameHint:
      "Pvz., helpovi.example.com, be https://. Domenas turi būti jūsų „Cloudflare“ paskyroje.",
    signedIn: "Šis kompiuteris prijungtas prie „Cloudflare“.",
    signInFirst:
      "Pirma „Cloudflare“ paprašys prisijungti: čia atsiras nuoroda, o jūs pasirinksite domeną ir patvirtinsite.",
    tokenSteps:
      "„Cloudflare“ valdymo skydelyje atidarykite Zero Trust, Networks, Tunnels ir sukurkite tunelį (Cloudflared). Pridėkite public hostname, kurio paslauga yra http://127.0.0.1:{{port}}, tada iš ten rodomos diegimo komandos nukopijuokite tokeną: ilgą tekstą po --token.",
    tokenStepsSocket:
      "„Cloudflare“ valdymo skydelyje atidarykite Zero Trust, Networks, Tunnels ir sukurkite tunelį (Cloudflared). Pridėkite public hostname, kurio paslauga yra unix:{{socket}}, tada iš ten rodomos diegimo komandos nukopijuokite tokeną: ilgą tekstą po --token.",
    token: "Tunelio tokenas",
    tokenHint: "Lieka šiame kompiuteryje, jį perskaityti gali tik „Helpovi“.",
    proxyUrl: "Adresas, kurį atidaro žmonės",
    proxyUrlHint: "Pvz., https://helpovi.example.com.",
    remoteProxy: "Proxy serveris veikia kitame kompiuteryje",
    remoteProxyHint: "Tada „Helpovi“ pasiekiamas visame tinkle, ne tik šiame kompiuteryje.",
    proxyAddress: "Proxy kompiuterio IP adresas",
    proxyAddressHint:
      "Pvz., 192.168.1.10. „Helpovi“ riboja kiekvieno lankytojo bandymus prisijungti, o kas lankosi, sužino tik iš šio adreso.",
    onlyThere:
      "Tai galima pakeisti tik kompiuteryje, kuriame veikia „Helpovi“, nes pakeitimas gali nutraukti šio įrenginio ryšį.",
    onlyThereHow:
      "Tame kompiuteryje atidarykite {{address}}. Serveryje be ekrano paleiskite helpovi connect.",
    leaving:
      "Po pakeitimo telefonai ir kiti kompiuteriai negalės atidaryti {{address}}. Vietoj jo jie atidarys {{next}}.",
    leavingAll:
      "Po pakeitimo telefonai ir kiti kompiuteriai negalės atidaryti {{address}}. Tada „Helpovi“ atsidarys tik šiame kompiuteryje.",
    passkeys:
      "Prieigos raktas veikia tik tuo adresu, kuriuo buvo sukurtas. Naujuoju adresu vieną kartą prisijunkite su slaptažodžiu ir pridėkite prieigos raktą ten.",
    apply: "Taikyti",
    applying: "Taikoma…",
    stop: "Sustabdyti",
    stopped: "Sustabdyta. Niekas nepasikeitė.",
    steps: {
      download: "Atsisiunčiama cloudflared",
      signIn: "Laukiama, kol prisijungsite prie „Cloudflare“",
      tunnel: "Kuriamas tunelis",
      route: "Adresas nukreipiamas į tunelį",
      serve: "Įjungiamas tailnet adresas",
    },
    starting: "Pradedama",
    signInTitle: "Prisijunkite prie „Cloudflare“",
    signInBody:
      "Atidarykite prisijungimo puslapį, pasirinkite domeną ir patvirtinkite. Tada šis puslapis atsinaujins savaime. Nuoroda veikia bet kuriame įrenginyje.",
    signInOpen: "Atidaryti „Cloudflare“ prisijungimą",
    restarting: "Išsaugota. „Helpovi“ paleidžiamas iš naujo nauju adresu…",
    back: "Nuotolinė prieiga pakeista. „Helpovi“ pasiekiamas adresu {{address}}.",
    later: "Išsaugota. Įsigalios kitą kartą paleidus „Helpovi“.",
    timeout: "„Helpovi“ dar neveikia. Šiek tiek palaukite ir įkelkite šį puslapį iš naujo.",
    proxySettings:
      "Įrašykite šiuos nustatymus savo proxy serveryje. Jie išsaugoti ir aplanke {{folder}}.",
    done: "Atlikta",
    tryAgain: "Bandyti dar kartą",
    replaceRecord: "Nukreipti čia",
    notInstalled:
      "Šis „Helpovi“ veikia be diegimo programos, pavyzdžiui, konteineryje, todėl jo adresas nustatomas ten, kur jis veikia.",
    answersAt: "Pasiekiamas adresu {{addresses}}.",
    problems: {
      busy: "Šiuo metu atliekamas kitas pakeitimas. Bandykite, kai baigsis.",
      notInstalled:
        "Šis „Helpovi“ veikia be diegimo programos, todėl jo adresas nustatomas ten, kur jis veikia.",
      hostname: "Įveskite adresą, pvz., helpovi.example.com, be https://.",
      token: "Tai nepanašu į tunelio tokeną.",
      proxyUrl: "Įveskite visą adresą, pvz., https://helpovi.example.com.",
      proxyAddress: "Įveskite IP adresą, pvz., 192.168.1.10.",
      noLanAddress: "Šis kompiuteris neturi vietinio tinklo adreso.",
      download:
        "Nepavyko atsisiųsti cloudflared. Patikrinkite šio kompiuterio interneto ryšį ir bandykite dar kartą.",
      signIn:
        "Prisijungimas prie „Cloudflare“ nebaigtas. Bandykite dar kartą ir patvirtinkite atsidariusiame puslapyje.",
      tunnel: "„Cloudflare“ nesukūrė tunelio. Šiek tiek palaukite ir bandykite dar kartą.",
      recordExists: "{{host}} jau nukreiptas kitur. Nukreipti į šį tunelį?",
      route:
        "„Cloudflare“ nesukūrė adreso. Patikrinkite, ar domenas yra „Cloudflare“ paskyroje, prie kurios prisijungėte.",
      tailscaleMissing:
        "„Tailscale“ šiame kompiuteryje neįdiegtas. Įdiekite jį iš tailscale.com, prijunkite ir bandykite dar kartą.",
      tailscaleStopped:
        "„Tailscale“ įdiegtas, bet neprijungtas. Prijunkite jį ir bandykite dar kartą.",
      addressUsed: "Šį adresą naudoja kita darbo erdvė. Pasirinkite kitą.",
      tailscaleServe:
        "„Tailscale“ adreso neįjungė. Gali būti, kad „Tailscale“ administravimo skydelyje jūsų tailnet dar reikia įjungti HTTPS.",
      failed: "Nepavyko pakeisti nuotolinės prieigos. Bandykite dar kartą.",
    },
  },
  keepAwake: {
    title: "Neleisti šiam kompiuteriui užmigti",
    off: "Išjungta",
    offHint: "Kompiuteris užmiega pagal savo nustatymus, net kai Botai dirba.",
    working: "Kol Botai dirba",
    workingHint: "Kompiuteris neužmiega, kol jame dirba bent vienas Botas.",
    always: "Visada",
    alwaysHint: "Kompiuteris neužmiega, kol veikia „Helpovi“.",
    holding: "Dabar užmigti neleidžiama.",
    resting: "Dabar kompiuteris gali užmigti.",
    lid: "Uždarius nešiojamojo kompiuterio dangtį, jis vis tiek užmigs.",
    notHere:
      "Čia „Helpovi“ veikia konteineryje, todėl negali neleisti kompiuteriui užmigti. Miego nustatymus keiskite kompiuteryje, kuriame veikia konteineris.",
    failed: "Nepavyko pakeisti. Bandykite dar kartą.",
  },
  health: {
    title: "Būklė",
    logs: "Žurnalai",
    logsLine: "Ką dirbdami užrašė „Hermes“ ir šis serveris",
    hermesLogs: "Ką „Hermes“ užrašė šiame kompiuteryje",
    issues: "Nustatymų problemos",
    issuesNone: "Šiame kompiuteryje „Hermes“ neranda problemų nė vieno Boto nustatymuose.",
    issuesCount_one: "{{count}} problema",
    issuesCount_few: "{{count}} problemos",
    issuesCount_many: "{{count}} problemos",
    issuesCount_other: "{{count}} problemų",
    issuesFailed: "Nepavyko nuskaityti nustatymų problemų.",
    codex:
      "Kai naudojami „OpenAI“ modeliai, šio Boto atsakymus kuria „Codex“, o ne „Hermes“. „Helpovi“ to nepalaiko: tada Botas negali naudotis savo atmintimi ir „Helpovi“ įrankiais.",
    codexLeave: "Naudoti „Hermes“",
    codexLeaveFor: "Naudoti „Hermes“ Botui {{name}}",
    codexLeft: "Nuo kito atsakymo {{name}} dirbs su „Hermes“",
    codexFailed: "Nepavyko pakeisti. Bandykite dar kartą.",
    error: "Klaida",
    warning: "Įspėjimas",
    audit: "Saugos patikra",
    auditRun: "Tikrinti dabar",
    auditRunning: "Tikrinami „Hermes“ naudojami paketai…",
    auditNever: "Dar netikrinta",
    auditClean_one: "Patikrintas {{count}} paketas, žinomų pažeidžiamumų nėra",
    auditClean_few: "Patikrinti {{count}} paketai, žinomų pažeidžiamumų nėra",
    auditClean_many: "Patikrinta {{count}} paketo, žinomų pažeidžiamumų nėra",
    auditClean_other: "Patikrinta {{count}} paketų, žinomų pažeidžiamumų nėra",
    auditFound_one: "{{count}} žinomas pažeidžiamumas, patikrinta paketų: {{components}}",
    auditFound_few: "{{count}} žinomi pažeidžiamumai, patikrinta paketų: {{components}}",
    auditFound_many: "{{count}} žinomo pažeidžiamumo, patikrinta paketų: {{components}}",
    auditFound_other: "{{count}} žinomų pažeidžiamumų, patikrinta paketų: {{components}}",
    auditAt: "Patikrinta: {{day}}, {{time}}",
    auditFailed: "Patikra nebaigta. „Hermes“ pranešė:",
    auditStartFailed: "Nepavyko pradėti patikros. Bandykite dar kartą.",
    auditPrivacy:
      "„Hermes“ tikrina paketus, kuriuos šiame kompiuteryje naudoja jis pats, jo papildiniai ir numatytojo Boto jungtys. Viešai pažeidžiamumų duomenų bazei OSV.dev siunčiami tik paketų pavadinimai ir versijos.",
    fixedIn: "Ištaisyta versijoje {{versions}}",
    noFix: "Pataisytos versijos dar nėra",
    severity: {
      critical: "Kritinis",
      high: "Didelis",
      moderate: "Vidutinis",
      low: "Mažas",
      unknown: "Neįvertintas",
    },
  },
  problems: {
    what: {
      value: "Nustatymas „{{setting}}“ turi reikšmę, kurios „Hermes“ negali naudoti: {{now}}.",
      hidden: "Nustatymas „{{setting}}“ turi reikšmę, kurios „Hermes“ negali naudoti.",
      timezone:
        "Šio Boto laiko juostos „{{now}}“ nėra, todėl jo laikrodis ir rutinos naudoja serverio laiką.",
      list: "Nustatyme „{{setting}}“ sąrašas įrašytas kaip paprastas tekstas, todėl „Hermes“ jo nepaiso: {{now}}",
      misplaced: "Nustatymas „{{setting}}“ yra ten, kur „Hermes“ jo neskaito.",
      twice: "Nustatymas „{{setting}}“ įrašytas du kartus, o „Hermes“ skaito tik vieną.",
      differs:
        "Nustatymas „{{setting}}“ turi dvi skirtingas reikšmes: {{next}}, kurią naudoja šio Boto modelis, ir {{now}}, kurios „Hermes“ neskaito.",
      servers: "Modelių serverių, kuriuos šis Botas gali naudoti, sąraše yra klaida.",
      backup:
        "Šio Boto atsarginis modelis nustatytas neteisingai, todėl jis gali neįsijungti, kai pagrindinis modelis neveikia.",
      unreadable: "Šio Boto nustatymų perskaityti nepavyksta, todėl jis gali neatsakyti.",
      other: "Kažkas šio Boto nustatymuose netvarkoje.",
    },
    repair: {
      usual: "„Taisyti“ grąžina pačią „Hermes“ reikšmę: {{next}}.",
      cleared: "„Taisyti“ pašalina šią reikšmę, ir „Hermes“ toliau veikia be jos.",
      timezone: "„Taisyti“ ją pašalina, ir Botas lieka serverio laiko juostoje.",
      list: "„Taisyti“ tekstą paverčia jame esančiu sąrašu, ir nuo tada jis galioja: {{next}}",
      twice: "„Taisyti“ pašalina tą, kurios „Hermes“ neskaito. Niekas kita nesikeičia.",
    },
    fix: "Taisyti",
    fixFor: "Taisyti šį Boto {{name}} nustatymą",
    fixed: "Boto {{name}} nustatymas pataisytas",
    stays: "„Hermes“ vis dar randa šią bėdą Boto {{name}} nustatymuose",
    fixFailed: "Pataisyti nepavyko. Bandykite dar kartą.",
    undoFailed: "Senos reikšmės grąžinti nepavyko. Bandykite dar kartą.",
    ask: "Tegul pataiso Botas",
    askFor: "Tegul šį Boto {{name}} nustatymą pataiso Botas",
    mainOut:
      "Jūsų pagrindinio Boto {{bot}} dabar paklausti negalima. Pataisykite serverio ryšį su „Hermes“ ir bandykite dar kartą.",
    details: "Išsamiau",
    message:
      "„Hermes“ randa bėdą Boto {{name}} nustatymuose. Pataisyk ją: pirma peržiūrėk nustatymą, pakeisk jį nustatymų veiksmu, kad galėčiau anuliuoti, tada patikrink, ar bėdos nebėra. Jei keisti negali arba dvi reikšmės skiriasi ir negali pasakyti, kuri teisinga, nieko nekeisk ir paprastais žodžiais pasakyk, ką man daryti. Štai ką sako „Hermes“:",
  },
  logs: {
    title: "Žurnalai",
    intro:
      "Naujausios eilutės, pati naujausia gale. Jose gali būti to, ką Botas skaitė ar rašė, todėl jas matote tik jūs.",
    source: "Žurnalas",
    bot: "Botas",
    level: "Lygis",
    search: "Ieškoti",
    searchHint: "Rodomos tik eilutės, kuriose yra šie žodžiai.",
    refresh: "Įkelti iš naujo",
    sources: {
      errors: "Klaidos",
      agent: "Botų darbas",
      gateway: "Šliuzas",
      mcp: "Jungtys",
      update: "„Hermes“ naujiniai",
      server: "„Helpovi“ serveris",
    },
    levels: {
      all: "Visi",
      info: "Informacija",
      warning: "Įspėjimai",
      error: "Klaidos",
    },
    lines: "Žurnalo eilutės",
    empty: "Tokių eilučių nėra.",
    noServerLog:
      "Šis serveris čia neįdiegtas kaip paslauga, todėl jo žurnalas yra ten, kur buvo paleistas „Helpovi“.",
    failed: "Nepavyko nuskaityti žurnalo.",
  },
  server: {
    title: "Serveris",
    intro: "Kaip šiame kompiuteryje veikia „Hermes“.",
    status: "Būsena",
    healthy: "Veikia gerai",
    degraded: "Reikia dėmesio",
    hermes: "Hermes",
    plugin: "„Helpovi“ papildinys",
    pluginOff: "Neįjungtas",
    pluginStopped:
      "Kol papildinys neįjungtas, darbo erdvės funkcijos paslėptos. Pokalbyje paprašykite Boto ({{name}}) „Hermes“ programoje įjungti papildinį helpovi.",
    background: "Žinučių programėlės ir rutinos",
    running: "Veikia",
    stopped: "Sustabdyta",
    backgroundStopped:
      "Rutinos ir žinučių programėlės laukia, kol tai vėl veiks. Pokalbyje paprašykite Boto ({{name}}) paleisti.",
    storage: "Duomenų saugykla",
    storageOk: "Veikia gerai",
    storageDegraded: "Reikia dėmesio",
    unknown: "Nežinoma",
    apps: "Žinučių programėlės",
    appsCount: "Prijungta {{connected}} iš {{configured}}",
    memory: "Operatyvioji atmintis",
    disk: "Diskas",
    free: "Laisva {{free}} iš {{total}}",
    memoryElevated: "Operatyviosios atminties lieka mažai. Botai gali dirbti lėčiau.",
    memoryCritical:
      "Operatyvioji atmintis beveik pilna. „Hermes“ gali sustoti, kol jos atsilaisvins.",
    diskElevated: "Diske lieka mažai vietos.",
    diskCritical:
      "Diskas beveik pilnas. Kol neatlaisvinsite vietos, nauji darbai gali būti neišsaugoti.",
    data: "Kur „Hermes“ laiko duomenis",
    dataLine: "Čia „Hermes“ laiko šio kompiuterio pokalbius, atmintį, rutinas ir užduočių lentą.",
    update: "„Hermes“ naujiniai",
    checking: "Tikrinama…",
    upToDate: "Naujausia versija",
    updateAvailable: "Yra naujesnis „Hermes“",
    behind_one: "Atsilieka {{count}} pakeitimu",
    behind_few: "Atsilieka {{count}} pakeitimais",
    behind_many: "Atsilieka {{count}} pakeitimo",
    behind_other: "Atsilieka {{count}} pakeitimų",
    updateUnknown: "Šiuo metu nepavyksta patikrinti, ar yra naujinių.",
  },
  workspaces: {
    title: "Kitos šio serverio darbo erdvės",
    refresh: "Įkelti darbo erdves iš naujo",
    loadFailed: "Nepavyko įkelti darbo erdvių sąrašo. Įkelkite jį iš naujo.",
    empty: "Kitų darbo erdvių šiame serveryje nėra.",
    name: "Naujos darbo erdvės pavadinimas",
    hint: "Kiekviena darbo erdvė turi savo paskyras, Botus ir failus.",
    invalid: "Įveskite pavadinimą nuo 1 iki 80 simbolių.",
    create: "Sukurti darbo erdvę",
    making:
      "Tai gali užtrukti apie minutę, paskui erdvė atsidarys pati. Jei išeisi iš šio puslapio, ruošimas tęsis, o darbo erdvę galėsi atidaryti iš Nustatymų.",
    steps: {
      hermes: "Sava vieta „Hermes“",
      plugin: "Ryšys tarp „Hermes“ ir „Helpovi“",
      start: "Duomenų bazė ir pirmasis paleidimas",
    },
    createFailed:
      "Nepavyko įsitikinti, ar darbo erdvė sukurta. Prieš bandydami dar kartą, patikrinkite sąrašą.",
    open: "Atidaryti",
    openNamed: "Atidaryti „{{name}}“",
    openFailed: "Nepavyko atidaryti darbo erdvės. Bandykite dar kartą.",
    unavailable: "Nepasiekiama. Įkelkite sąrašą iš naujo ir patikrinkite.",
  },
  machines: {
    title: "„Hermes“ kompiuteriai",
    primary: "Šis serveris",
    unnamed: "Kompiuteris {{id}}",
    add: "Susieti kitą kompiuterį",
    empty: "Susietų kompiuterių dar nėra.",
    refresh: "Įkelti kompiuterius iš naujo",
    loadFailed: "Nepavyko įkelti su šia darbo erdve susietų kompiuterių.",
    state: {
      online: "Prisijungus",
      pending: "Laukia patikros",
      offline: "Neprisijungus",
      paused: "Pristabdyta",
      unpaired: "Reikia susieti",
    },
    pending:
      "Darbai prasidės, kai „Helpovi“ patikrins darbo erdvės taisykles, biudžetus, papildinius ir prieigą prie failų.",
    paused: "Prijunkite iš naujo, kad šis kompiuteris vėl pasiektų darbo erdvę.",
    unpaired: "Sukurkite naują susiejimo kodą ir vėl prijunkite šį kompiuterį.",
    address: "Kompiuterio adresas",
    version: "„Hermes“ versija",
    identity: "„Hermes“ diegimo ID",
    seen: "Paskutinį kartą prisijungta",
    never: "Niekada",
    capabilities: "Nurodytos funkcijos",
    pluginFailed: "Nepavyko patikrinti „Helpovi“ papildinio.",
    noModules: "Modulių nėra",
    roster: "Botų sąrašas",
    busyInput: "Žinutės, kol Botas dirba",
    none: "Nenurodyta",
    name: "Kompiuterio pavadinimas",
    invalid:
      "Įveskite nuo 1 iki 64 simbolių. Tinka raidės, skaičiai, tarpai, taškai, pabraukimo brūkšniai, brūkšneliai ir skliaustai.",
    create: "Gauti susiejimo kodą",
    pairHelp:
      "Kitame kompiuteryje paleiskite susiejimo programos diegimą. Įveskite savo darbo erdvės HTTPS adresą ir šį vienkartinį kodą.",
    expires: "Kodas galioja iki {{time}} ir dings, kai uždarysite šį langą.",
    expired: "Kodas nebegalioja. Uždarykite šį langą ir gaukite naują.",
    pairFailed: "Nepavyko gauti kodo. Prieš bandydami dar kartą, patikrinkite kompiuterių sąrašą.",
    rename: "Pervardyti",
    save: "Išsaugoti pavadinimą",
    test: "Tikrinti ryšį",
    testing: "Tikrinamas ryšys…",
    testOk: "Kompiuteris atsakė.",
    testFailed:
      "Kompiuteris neatsako. Patikrinkite, ar veikia susiejimo programa, ir bandykite dar kartą.",
    disconnect: "Pristabdyti ryšį",
    reconnect: "Prijungti iš naujo",
    rotate: "Pakeisti susiejimo raktą",
    recoveryId: "Kompiuterio ID atkurti iš kopijos",
    rotateWarning:
      "Sukūrus kodą, dabartinis raktas iškart nustoja veikti. Kad šis kompiuteris vėl prisijungtų, jį reikės susieti iš naujo.",
    revoke: "Panaikinti prieigą",
    revokeWarning:
      "Šis kompiuteris visam laikui neteks prieigos prie darbo erdvės. Šio veiksmo nebus galima anuliuoti. Kito kompiuterio duomenys lieka jame.",
    saving: "Išsaugomi pakeitimai…",
    failed:
      "Nepavyko įsitikinti, ar pakeitimas atliktas. Prieš bandydami dar kartą, įkelkite kompiuterių sąrašą iš naujo.",
  },
  maintenanceRisk:
    "Darbai gali nutrūkti ir čia: {{names}}. Prijunkite neprisijungusius kompiuterius ir suderinkite atnaujinimą ar taisymą tuose, kurie naudoja tą patį „Hermes“.",
  unknownMachine: "neatpažintas kompiuteris",
  updates: {
    title: "„Helpovi“ naujiniai",
    notSetUp:
      "Šioje versijoje automatinis atnaujinimas nenustatytas. Naujų versijų „Helpovi“ pats neieško.",
    neverChecked: "Dar netikrinta",
    checked: "Versija naujausia. Paskutinį kartą tikrinta: {{time}}.",
    checkedWaiting: "Paskutinį kartą tikrinta: {{time}}",
    check: "Tikrinti dabar",
    checking: "Tikrinama…",
    checkFailed: "Nepavyko patikrinti. Bandykite dar kartą.",
    loadFailed: "Nepavyko įkelti „Helpovi“ naujinių.",
    problem: {
      unreachable:
        "Paskutinį kartą tikrinant atsakymo negauta. „Helpovi“ bandys dar kartą maždaug per valandą.",
      refused:
        "Paskutinį kartą tikrinant rasta tai, ko „Helpovi“ kūrėjai nepasirašė. Tai nepanaudota, toliau veikia ši versija.",
      tooNew:
        "Yra nauja versija, kurios ši nemoka perskaityti. Serveryje įvykdykite helpovi update arba įdiekite naujausią darbalaukio programą.",
      older: "Paskutinį kartą tikrinant rasta versija, senesnė už jau matytą. Ji nepanaudota.",
    },
    quiet: {
      unreached:
        "„Helpovi“ jau dvi savaites nepasiekia naujinių adreso, todėl galbūt praleidžia saugos naujinius. Patikrinkite serverio interneto ryšį.",
      old: "„Helpovi“ jau kelis mėnesius nerado nieko naujo. Jei žinote, kad yra naujesnė versija, gali būti, kad šis serveris jos nepasiekia.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Skubus saugos naujinys",
      security: "Saugos naujinys",
      ordinary: "Nauja versija",
    },
    when: "Naujinys bus įdiegtas automatiškai, kai Botai baigs pradėtus darbus. Anksčiausiai: {{from}}. Vėliausiai: {{latest}}.",
    whenQuiet:
      "Bus įdiegta savaime, kai niekas nesinaudos „Helpovi“ ir jūsų Botai baigs pradėtus darbus (anksčiausiai: {{from}}, vėliausiai: {{latest}}).",
    postponed:
      "Atidėta iki: {{from}}. Tada naujinys bus įdiegtas automatiškai. Vėliausiai: {{latest}}.",
    hold: {
      hermes:
        "Reikia „Hermes“ {{hermes}} arba naujesnio. Pirmiausia žemiau atnaujinkite „Hermes“. Jo atnaujinimo anuliuoti negalima, todėl „Helpovi“ pats to nedaro.",
      shared:
        "Tą patį „Hermes“ naudoja ir kitas šio kompiuterio „Helpovi“, todėl automatiškai nediegiama. Pasirinkite tinkamą laiką ir įdiekite čia.",
      off: "Automatinis diegimas išjungtas, todėl naujinys laukia jūsų.",
      takenBack: "Kažkas grįžo prie ankstesnės versijos, todėl ši automatiškai nediegiama.",
      failed: "Kelis kartus įdiegti nepavyko, todėl automatiškai daugiau nebandoma.",
    },
    way: {
      container:
        "Šis „Helpovi“ veikia iš „Docker“ atvaizdo. Prieš atnaujindami sukurkite atsarginę kopiją ir atsisiųskite ją arba nukopijuokite į S3 saugyklą. Tada atnaujinkite atvaizdą ten, kur jį laikote.",
      noService:
        "Šis serveris neveikia kaip foninė paslauga, todėl pats iš naujo pasileisti negali. Kad gautumėte naujas versijas, serveryje įvykdykite helpovi update.",
      development: "Tai kūrimo kopija. Naujas versijas ji gauna kartu su kodu.",
      workspace:
        "Visų šio serverio darbo erdvių naujiniais rūpinasi pirmoji. Juos rasite jos nustatymuose.",
    },
    backUpFirst: "Eiti į atsargines kopijas",
    notes: "Kas keičiasi",
    install: "Įdiegti dabar",
    postpone: "Atidėti dienai",
    installHint: "Diegiant „Helpovi“ minutę ar dvi neveiks. Botai dirbs toliau.",
    failedAction: "Nepavyko. Puslapis dabar rodo tikrąją būseną.",
    running: {
      starting: "Diegiamas „Helpovi {{version}}“. Ruošiamasi…",
      downloading: "Diegiamas „Helpovi {{version}}“. Atsisiunčiama…",
      checking: "Diegiamas „Helpovi {{version}}“. Tikrinamas atsisiųstas failas…",
      installing: "Diegiamas „Helpovi {{version}}“. Minutę ar dvi „Helpovi“ neveiks…",
    },
    lastDone: "„Helpovi {{version}}“ įdiegtas: {{time}}.",
    lastFailed: "Nepavyko įdiegti „Helpovi {{version}}“ ({{time}}). {{why}}",
    why: {
      busy: "Tuo metu buvo kuriama atsarginė kopija arba vyko kitas pakeitimas. „Helpovi“ bandys dar kartą.",
      download: "Nepavyko visko atsisiųsti.",
      refused: "Atsisiųstas failas nebuvo pasirašyta versija, todėl nepanaudotas.",
      hermes: "„Hermes“ senesnis, nei reikia.",
      update: "Toliau veikia ankstesnė versija.",
      interrupted: "Diegimas nutrūko, toliau veikia ankstesnė versija.",
    },
    automatic: "Automatiškai diegti naujinius",
    automaticHint:
      "„Helpovi“ paruošia naujas versijas fone ir persijungia, kai niekas juo nesinaudoja. Prieš saugos naujinį ir po jo gausite žinutę.",
    automaticFailed: "Nepavyko pakeisti. Bandykite dar kartą.",
    tell: {
      willTitle: "„Helpovi {{version}}“ ištaiso saugos problemą",
      willBody:
        "Naujinys bus įdiegtas automatiškai, kai Botai baigs pradėtus darbus. Anksčiausiai: {{from}}. Vėliausiai: {{latest}}. Atidėti galite puslapyje Nustatymai > Serveris.\n\n{{notes}}",
      newTitle: "Išleistas „Helpovi {{version}}“",
      newBody: "Kai bus patogu, įdiekite puslapyje Nustatymai > Serveris.\n\n{{notes}}",
      needsTitle: "„Helpovi {{version}}“ ištaiso saugos problemą ir laukia jūsų",
      needs: {
        hermes:
          "Reikia „Hermes“ {{hermes}} arba naujesnio. Jo atnaujinimo anuliuoti negalima, todėl puslapyje Nustatymai > Serveris pirmiausia atnaujinkite „Hermes“, o tada įdiekite „Helpovi“.",
        shared:
          "Tą patį „Hermes“ naudoja ir kitas šio kompiuterio „Helpovi“, todėl automatiškai nediegiama. Pasirinkite tinkamą laiką ir įdiekite puslapyje Nustatymai > Serveris.",
        off: "Automatinis diegimas išjungtas. Įdiekite puslapyje Nustatymai > Serveris.",
        container:
          "Šis „Helpovi“ veikia iš „Docker“ atvaizdo. Pirma sukurkite atsarginę kopiją (Nustatymai, Atsarginės kopijos) ir ją atsisiųskite. Tada atnaujinkite atvaizdą ten, kur jį laikote.",
        noService: "Kad įdiegtumėte, serveryje įvykdykite helpovi update.",
      },
      doneTitle: "„Helpovi {{version}}“ įdiegtas",
      doneBody: "Iki tol veikė {{from}} versija. Viskas vėl veikia.",
      failedTitle: "Nepavyko įdiegti „Helpovi {{version}}“",
      failedBody:
        "Toliau veikia {{from}} versija, automatiškai „Helpovi“ daugiau nebandys. Kas nutiko, matysite puslapyje Nustatymai > Serveris.",
      failedAgain:
        "Toliau veikia {{from}} versija. „Helpovi“ pats bandys dar kartą. Kas nutiko, matysite puslapyje Nustatymai > Serveris.",
      quietTitle: "„Helpovi“ galbūt negauna naujinių",
      quietBody:
        "Šis serveris jau seniai negavo naujų žinių apie naujinius. Priežastį rasite puslapyje Nustatymai > Serveris.",
    },
  },
  hermesCheck: {
    works: "Patikrinta: žinutė ir rutina veikia",
    chats: "Patikrinta: rutina veikia, žinutė ne",
    routines: "Patikrinta: žinutė veikia, rutina ne",
    chatsAndRoutines: "Patikrinta: neveikia nei žinutė, nei rutina",
    waiting: "Netrukus bus išbandytos žinutė ir rutina",
    running: "Išbandomos žinutė ir rutina…",
    version: "„Hermes“ {{version}}",
    checked: "„Hermes“ {{version}}, patikrinta: {{when}}",
    messageSaid: "Ką „Hermes“ pranešė apie žinutę: {{reason}}",
    routineSaid: "Ką „Hermes“ pranešė apie rutiną: {{reason}}",
    next: "Darbai, kuriuos tai sustabdo, laukia. Puslapyje „Jums“ galite patikrinti dar kartą.",
    cost: "Po kiekvieno „Hermes“ atnaujinimo jūsų pagrindinis Botas gauna vieną trumpą žinutę ir įvykdo vieną rutiną, kuri nieko nesiunčia. Kiekvienas dalykas kainuoja vieną nedidelį darbo ratą.",
  },
  hermesUpdate: {
    start: "Atnaujinti",
    startUntested: "Vis tiek atnaujinti",
    untested: "Išleistas „Hermes“ {{version}}, su šiuo „Helpovi“ dar neišbandytas",
    untestedAny: "Išleistas naujesnis „Hermes“, su šiuo „Helpovi“ dar neišbandytas",
    untestedHint:
      "Išbandytą versiją gausite su „Helpovi“ naujiniu. Jei „Hermes“ atnaujinsite dabar, kai kurios „Helpovi“ dalys gali nebeveikti, o senosios „Hermes“ versijos „Helpovi“ grąžinti negali.",
    ahead: "„Hermes“ {{version}} yra naujesnis už tą, su kuriuo išbandytas šis „Helpovi“",
    aheadFine:
      "Viskas, ką „Helpovi“ naudoja, tebėra. Jei „Hermes“ ką nors daro kitaip, čia to nesimatys.",
    aheadUnknown: "„Helpovi“ nepavyko patikrinti, ar tebėra viskas, ką jis naudoja.",
    aheadAffected:
      "Kol neatnaujinsite „Helpovi“, šios dalys gali neveikti: {{parts}}. „Hermes“ nebeturi to, ką jos naudoja.",
    part: {
      connection: "ryšys su „Hermes“",
      plugin: "„Helpovi“ papildinys",
      chat: "pokalbiai",
      bots: "Botai",
      groups: "grupės",
      models: "modeliai ir paskyros",
      connections: "jungtys",
      passwords: "slaptažodžiai ir raktai",
      abilities: "gebėjimai",
      tasks: "užduotys",
      routines: "rutinos",
      memory: "atmintis",
      files: "failai",
      messaging: "žinučių programėlės",
      computer: "Botų kompiuteris",
      voice: "balsas",
      apps: "programėlės",
      settings: "serverio nustatymai",
    },
    starting: "Pradedama atnaujinti…",
    waiting: "Laukiama, kol darbą baigs {{names}}. Iki tol „Hermes“ nieko nekeičia.",
    waitingAnyone: "Laukiama, kol bus baigti vykdomi darbai. Iki tol „Hermes“ nieko nekeičia.",
    waitLeft_one:
      "Jei darbas truks ilgiau kaip {{count}} minutę, atnaujinimas sustos nieko nepakeitęs.",
    waitLeft_few:
      "Jei darbas truks ilgiau kaip {{count}} minutes, atnaujinimas sustos nieko nepakeitęs.",
    waitLeft_many:
      "Jei darbas truks ilgiau kaip {{count}} minutės, atnaujinimas sustos nieko nepakeitęs.",
    waitLeft_other:
      "Jei darbas truks ilgiau kaip {{count}} minučių, atnaujinimas sustos nieko nepakeitęs.",
    stopWork: "Sustabdyti darbus ir atnaujinti dabar",
    cancel: "Atšaukti atnaujinimą",
    cancelling: "Atnaujinimas atšaukiamas…",
    updating: "Atnaujinamas „Hermes“…",
    fitting: "„Hermes“ atnaujintas. „Helpovi“ ruošiasi jį naudoti…",
    steps: "„Hermes“ žingsniai",
    passed: "Šio pasirinkimo nebėra.",
    restarting:
      "Naujas „Hermes“ įdiegtas. „Helpovi“ paleidžiamas iš naujo, kad pradėtų jį naudoti…",
    restartingVersion:
      "„Hermes“ {{version}} įdiegtas. „Helpovi“ paleidžiamas iš naujo, kad pradėtų jį naudoti…",
    done: "Naujas „Hermes“ paruoštas, Botai vėl pasiekiami.",
    doneVersion: "„Hermes“ {{version}} paruoštas, Botai vėl pasiekiami.",
    note: "Vieną dalyką „Hermes“ paliko jums:",
    notReached:
      "„Hermes“ atnaujintas, bet „Helpovi“ jo dar nepasiekia. Sutaisykite ryšį, ir jis vėl veiks.",
    failed: "Atnaujinimas nebaigtas. Jei Botas neatsako, sutaisykite ryšį.",
    refused: "„Hermes“ nepradėjo atnaujinimo.",
    lost: "„Helpovi“ nebemato, kaip vyksta atnaujinimas. Šiek tiek palaukite ir patikrinkite dar kartą, o jei Botas neatsako, sutaisykite ryšį.",
    cancelled: "Atnaujinimas atšauktas. Niekas nepasikeitė.",
    notInstalled:
      "Šis serveris veikia ne iš tokio diegimo, kurį „Helpovi“ galėtų atnaujinti, todėl „Hermes“ atnaujinamas ten, kur buvo įdiegtas.",
    elsewhere:
      "Šis „Hermes“ atnaujinamas ne iš čia, o kartu su tuo, kas jį vykdo, pavyzdžiui, su konteinerio atvaizdu.",
    hermesSays: "Ką praneša „Hermes“",
  },
  whatsNew: {
    title: "Kas naujo",
    heading: "Kas naujo „Helpovi“ {{version}} versijoje",
    intro: "„Helpovi“ atnaujintas. Štai kas pasikeitė.",
    row: "Kas naujo",
    rowHint: "Kas atsirado šioje „Helpovi“ versijoje",
    done: "Supratau",
    open: "Atidaryti",
    notes: {
      restingFaces: {
        title: "Mažiau darbo jūsų telefonui",
        body: "Kai nieko nevyksta, Boto veidas dabar ilsisi, todėl telefono programėlė mažiau dirba, kol pokalbis atidarytas.",
      },
      appLockTime: {
        title: "Pasirinkite, kada užsirakina telefono programėlė",
        body: "Kai programėlės užraktas įjungtas, trumpai žvilgtelėjus į kitą programėlę nebereikia patvirtinti, kas esate. Jūs pasirenkate, po kiek laiko ji užsirakina.",
      },
      accessAtHome: {
        title: "Nuotolinę prieigą keisti saugiau",
        body: "Dabar ji keičiama tik kompiuteryje, kuriame veikia „Helpovi“, todėl niekas per klaidą neatjungs savo telefono.",
      },
      quietUpdates: {
        title: "Naujiniai įdiegiami savaime",
        body: "Naujos versijos dabar įdiegiamos, kai niekas nesinaudoja „Helpovi“ ir nedirba nė vienas Botas. Jums nieko daryti nereikia. Savininkas gali tai išjungti.",
      },
      worksLocally: {
        title: "Jokių trikdžių „Helpovi“ kompiuteryje",
        body: "Ten darbalaukio programai nebereikia išorinio ryšio. O naršyklė pasiūlys vienu paspaudimu atidaryti tą patį puslapį be jo.",
      },
      everyDevice: {
        title: "Pranešimai pasiekia visus jūsų įrenginius",
        body: "Telefonas, naršyklės ir darbalaukio programa dabar gauna naujienas vienu metu. Jei pranešimo pristatyti nepavyksta, bandoma dar kartą.",
      },
      findSettings: {
        title: "Raskite bet kurį nustatymą",
        body: "Nustatymai suskirstyti į tris grupes, o paieška virš jų atidaro ieškomą nustatymą tiesiai jo vietoje.",
      },
      keptForms: {
        title: "Pradėtas tekstas nedingsta",
        body: "Uždarykite pusiau parašytą užduotį, rutiną ar pastabą, ir grįžę viską rasite vietoje, kol programėlė atidaryta.",
      },
      openSource: {
        title: "„Helpovi“ dabar yra atvirojo kodo",
        body: "Dabar jo licencija yra „Apache 2.0“, todėl galite jį naudoti, keisti ir bendrinti, taip pat ir savo verslui.",
      },
      remoteBack: {
        title: "Nuotolinė prieiga atsistato pati",
        body: "Jei ryšys, per kurį „Helpovi“ atsidaro iš kitur, sustoja, jis pats pasileidžia iš naujo. Jį atkuria ir taisymas.",
      },
      assistantsDoAll: {
        title: "Jūsų dirbtinio intelekto asistentas gali viską, ką galite jūs",
        body: "„ChatGPT“, „Claude“ ir kiti prijungti asistentai dabar žino, kaip čia dirbama, ir gali daryti viską, ką galite jūs, taip pat tvarkyti failus ir nustatymus.",
      },
      loginsFile: {
        title: "Daug prisijungimo duomenų vienu kartu",
        body: "Eksportuokite slaptažodžius iš naršyklės ir pasirinkite failą Boto puslapyje „Slaptažodžiai“. Jūs sprendžiate, kuriuos prisijungimo duomenis gaus Botas.",
      },
      fasterChat: {
        title: "Pokalbyje viskas greičiau",
        body: "Atsakykite į Boto klausimą numeriu, susigrąžinkite ankstesnes žinutes rodykle aukštyn ir parašykite „sustok“, kai norite sustabdyti atsakymą.",
      },
      lastDay: {
        title: "Rutinos gali baigtis pačios",
        body: "Nustatykite paskutinę rutinos dieną, ir po jos rutina nebebus vykdoma.",
      },
      safeReturn: {
        title: "Senos kopijos veikia, o grįžti saugiau",
        body: "„Helpovi“ dabar atkuria ir ankstesnių versijų sukurtas atsargines kopijas, o grįžtant prie ankstesnės versijos gali grąžinti ir išsaugotus duomenis.",
      },
      updateReady: {
        title: "Naujiniai paruošiami fone",
        body: "Nuo kito naujinio „Helpovi“ atsisiųs ir patikrins naują versiją dar prieš jums ją įdiegiant, todėl laukti reikės trumpiau.",
      },
      ownModel: {
        title: "Pagrindinis Botas išlaiko savo modelį",
        body: "Kai pagrindiniam Botui pasirenkate modelį, jis lieka prie jo, net jei pakeičiate kitų Botų numatytąjį modelį.",
      },
      saferConnections: {
        title: "Pašalinta saugos spraga",
        body: "Kas nors iš interneto būtų galėjęs sustabdyti „Helpovi“ darbą. Ši versija tą spragą pašalina, jums nieko daryti nereikia.",
      },
      oneYes: {
        title: "Vienas „taip“ visiems darbams",
        body: "Kai darbo erdvei suteikta visa prieiga, Botai siunčia žinutes, keičia įrašus ir perka neviršydami jūsų limito, daugiau neklausdami. Ją suteikiate vieną kartą skiltyje Veiklos politika.",
      },
      findsAndSettles: {
        title: "Pagrindinis Botas sutvarko, ką randa",
        body: "Turėdamas visą prieigą jis tris kartus per dieną peržiūri jūsų prijungtas paskyras, sutvarko, ką reikia, ir praneša jums pokalbyje.",
      },
      untilDone: {
        title: "Botai tęsia, kol darbas baigtas",
        body: "Atlikdamas kelių žingsnių darbą Botas tęsia savarankiškai, kol viskas baigta. Nebereikia rašyti „tęsk“.",
      },
      wholeLists: {
        title: "Ilgi sąrašai vienu ypu",
        body: "Botas gali atsakyti, ką nors pakeisti ar parašyti kiekvienai ilgo sąrašo eilutei ir nė vienos neapdoroja dukart.",
      },
      outsideAssistants: {
        title: "Naudokite „Helpovi“ iš „ChatGPT“ ar „Claude“",
        body: "Prijunkite jau naudojamą dirbtinio intelekto asistentą. Jis čia dirba su jūsų teisėmis, ir jį galite bet kada atjungti.",
      },
      freshChat: {
        title: "Pradėkite pokalbį iš naujo",
        body: "Parašykite /new, kad paliktumėte ankstesnes žinutes. Jas vis dar galite skaityti, o Botas išsaugo savo atmintį, taisykles ir įgūdžius.",
      },
      workspaceComputers: {
        title: "Botai dirba tik darbo erdvės kompiuteriuose",
        body: "Jie visiškai naudojasi kompiuteriais, kuriuose veikia „Helpovi“, ir niekada nedirba jūsų telefone ar kompiuteryje. Juose rašote ir matote rezultatus.",
      },
      mainBotEquips: {
        title: "Pagrindinis Botas aprūpina kitus Botus",
        body: "Jis neklausdamas suteikia jiems darbui reikalingus įrankius ir leidimus, o paskui jums pasako. Jei norite spręsti patys, pagrindinio Boto puslapyje sumažinkite jo lygį.",
      },
      botPlugins: {
        title: "Raskite papildinių savo Botams",
        body: "Naršykite naujus įrankius viename puslapyje ir suteikite juos visiems Botams arba tik pasirinktiems.",
      },
      routineSkill: {
        title: "Rutinos eina užrašytais žingsniais",
        body: "Botas gali užsirašyti, kaip atliekamas ir tikrinamas pasikartojantis darbas. Kiekvienas paleidimas tuo remiasi, ir pagal tai tikrinamas rezultatas.",
      },
      workAsApp: {
        title: "Programėlė tęstiniam darbui",
        body: "Užsakymams, produktams ar klientams, kuriuos seka savaites, Botas gali sukurti programėlę, kuri saugo istoriją. Iš pradžių ją matote tik jūs.",
      },
      betterWay: {
        title: "Botai pastebi, kai sukasi ratu",
        body: "Ilgo darbo metu Botas stabteli ir paklausia savęs, ar nėra geresnio būdo.",
      },
      shorterRules: {
        title: "Taisyklės lieka trumpos",
        body: "Kai atmintis įjungta, atminties Botas naktį sutrumpina bendras taisykles. Pakeitimų istorija išsaugo kiekvieną ankstesnį tekstą.",
      },
      newName: {
        title: "„Novogent“ dabar vadinasi „Helpovi“",
        body: "Pasikeitė tik pavadinimas. Jūsų Botai, pokalbiai, failai ir nustatymai tie patys. Telefone įdiekite „Helpovi“ programėlę ir prisijunkite iš naujo.",
      },
      botsAfterRestart: {
        title: "Botai grįžta po paleidimo iš naujo",
        body: "Paleidus kompiuterį iš naujo ar atnaujinus jo sistemą, visi Botai galėjo tapti nepasiekiami. Dabar jūsų Botai lieka prisijungę.",
      },
      nextStep: {
        title: "Atsiliekantis tikslas gauna kitą žingsnį",
        body: "Už tikslą atsakingas Botas ieško darbo, kuris jį pastūmėtų, arba klausia jūsų. Tikslą galite bet kada perimti.",
      },
      secondLook: {
        title: "Svarbus darbas patikrinamas antrą kartą",
        body: "Prieš užbaigiant užduotį kitas Botas patikrina skaičius, pagal kuriuos žmonės veikia, ir iš įmonės išeinančius laiškus. Šį patikrinimą nuo užduoties galite nuimti.",
      },
      leftToBot: {
        title: "Nebeatsakinėkite į tą patį klausimą",
        body: "Po penkių paprastų „taip“ tos pačios rūšies klausimams puslapyje „Jums“ pasiūloma tai 90 dienų palikti Botui.",
      },
      undoInChat: {
        title: "Anuliuokite failo pakeitimą pokalbyje",
        body: "Mygtukas „Anuliuoti“ dabar yra prie atsakymo, kuris pakeitė failą ar puslapį.",
      },
      asksLess: {
        title: "Pažiūrėkite, ar Botai jūsų klausia rečiau",
        body: "Savaitė po savaitės matykite, kiek klausimų Botas uždavė ir kiek jo darbo buvo grąžinta.",
      },
      phoneCatchesUp: {
        title: "Telefono programėlė gali daugiau",
        body: "Telefonu planuokite korteles, paleiskite rutinas pagal įvykius, tvarkykite žmones, paštą ir atmintį, komentuokite failus.",
      },
      ownersRead: {
        title: "Savininkai gali skaityti visus pokalbius",
        body: "Savininkas gali atidaryti, ką žmonės rašo su Botais ir grupėse, ir tik skaityti. Nariai, kaip ir anksčiau, mato tik savo ir su jais bendrinamus pokalbius.",
      },
      quietTopics: {
        title: "Tylios temos pačios pasitraukia",
        body: "Tema, kurioje 30 dienų niekas nerašė, keliauja į archyvą. Prisegtos ir turinčios atvirų darbų lieka. Parašykite archyvuotoje, ir ji grįš.",
      },
      botMail: {
        title: "Persiųskite laiškus Botui",
        body: "Savininkas Boto puslapyje prijungia prie jo pašto dėžutę. Tada persiųskite jam tai, su kuo jis turi dirbti. Kartą patvirtinkite adresus, iš kurių rašote.",
      },
      meetingNotes: {
        title: "Tegul Botas užsirašinėja skambutyje",
        body: "Iš Boto puslapio nusiųskite jį į „Google Meet“ skambutį. Po to skaitykite santrauką bei sprendimus ir įtraukite užduotis į lentą.",
      },
      fileVersions: {
        title: "Grįžkite prie ankstesnio failo",
        body: "Kai Botas perduoda failą iš naujo, ankstesnės versijos lieka. Atidarykite failą, kad jas palygintumėte ar kurią grąžintumėte.",
      },
      mailStyle: {
        title: "Botai gali rašyti laiškus kaip jūs",
        body: "Pasirinkite savo išsiųstus laiškus, ir jūsų Botai išmoks, kaip sveikinatės, atsakote ir baigiate. Ką iš to pasilikti, sprendžiate jūs.",
      },
      nameThings: {
        title: "Nurodykite temą, užduotį ar failą su @",
        body: "Boto pokalbyje įveskite @ ir pasirinkite, ką turite omenyje. Tada Botas perskaito būtent tai.",
      },
      decideAlone: {
        title: "Pasirinkite, kiek Botai sprendžia patys",
        body: "Visai įmonei, komandai ar vienam Botui nustatykite lygį „Tariantis“, „Įprastas“ arba „Savarankiškas“. Tariančio Boto žinutės išorės žmonėms laukia jūsų kaip juodraščiai.",
      },
      sendsOutside: {
        title: "Botai dabar siunčia išorės žmonėms",
        body: "Kai už darbo stovi kas nors iš įmonės, Boto žinutė išsiunčiama ir įrašoma skiltyje „Sprendimai“. Darbas, kurį pradėjo žinutė iš išorės, vis tiek laukia kaip juodraštis. Savininkas skiltyje „Veiklos politika“ gali sulaikyti visas žinutes.",
      },
      peopleRights: {
        title: "Duokite žmonėms būtent tai, ko reikia",
        body: "Savininkai pasiekia kiekvieną Botą. Nariui atskirai galima leisti kurti Botus, naudotis darbo aplanku, nustatyti biudžetus ar kviesti žmones.",
      },
      freshData: {
        title: "Pasenę duomenys nebelieka nepastebėti",
        body: "Surašykite duomenis, kuriais remiasi jūsų įmonė, juos tvarkantį Botą ir kiek jie gali pasenti. Kai jie per daug pasensta, tam Botui skiriama užduotis juos atnaujinti.",
      },
      routineChecked: {
        title: "Botas gali tikrinti rutinos rezultatus",
        body: "Pasirinkite Botą, kuris skaito kiekvieną rutinos rezultatą ir prašo pataisyti. Po dviejų pataisymų sprendžia žmogus. Nepavykusi rutina perduodama aukštesniam Botui.",
      },
      signInCode: {
        title: "Kodas po slaptažodžio",
        body: "Skiltyje „Prisijungimas ir saugumas“ pridėkite autentifikavimo programėlę. Jungiantis slaptažodžiu bus paprašyta ir jos kodo.",
      },
      ownLayout: {
        title: "Susitvarkykite pokalbį savaip",
        body: "Paslėpkite abi šonines juostas, prisekite pokalbius sąrašo viršuje ir pasirinkite, kokio pločio bus žinutės. Kiti jūsų įrenginiai tai perima.",
      },
      menuBarPanel: {
        title: "Jūsų Botai „Mac“ meniu juostoje",
        body: "Darbalaukio programos piktograma meniu juostoje atveria skydelį su jūsų darbo erdvėmis, jų Botais ir greituoju pokalbiu.",
      },
      makingBot: {
        title: "Stebėkite, kaip ruošiamas naujas Botas",
        body: "Kol „Hermes“ nustato naują Botą, jo puslapyje matyti kiekvienas baigtas žingsnis. Puslapį galite palikti, Botas vis tiek bus sukurtas.",
      },
      languageLook: {
        title: "Jūsų kalba ir išvaizda nuo pat pradžių",
        body: "Naujas žmogus pirmiausia pasirenka savo įrenginio kalbą ir išvaizdą. Iš pradžių siūloma įrenginio kalba, o jei jos nėra, anglų.",
      },
      securityUpdates: {
        title: "Saugos naujiniai įdiegiami automatiškai",
        body: "„Helpovi“ dabar pats įdiegia savo saugos naujinius ir apie tai praneša savininkui. Kur pats to padaryti negali, pavyzdžiui, veikdamas per „Docker“, savininkui parodo, ką daryti. Automatinį diegimą savininkas gali išjungti puslapyje Nustatymai > Serveris.",
      },
      botsCall: {
        title: "Botai gali jums paskambinti",
        body: "Botas gali paskambinti jums per „Helpovi“, kai to paprašote arba kai yra kas nors svarbaus. Kurie Botai ir kada gali skambinti, pasirenkate jūs.",
      },
      setupInChat: {
        title: "Sąranka kalbantis su Botu",
        body: "Pagrindinis Botas pokalbyje padeda savininkui žingsnis po žingsnio užbaigti sąranką, o gavęs sutikimą didžiąją dalį nustato pats.",
      },
      designedCards: {
        title: "Gražesnės Botų kortelės",
        body: "Tai, ką Botas nupiešia atsakyme, dabar rodoma kortelėje su paraštėmis, savais šriftais ir piktogramomis. Botai pradeda nuo penkiolikos paruoštų dizainų ir sužino, jei tekstas buvo sunkiai įskaitomas ar netilpo į kortelę.",
      },
      cardsEverywhere: {
        title: "Nupieštoms kortelėms nieko nereikia iš išorės",
        body: "Boto nupiešta kortelė nebelaukia šriftų ar stilių iš kitos svetainės ir matoma net tada, kai „Helpovi“ atidarote adresu be https.",
      },
      repliesStay: {
        title: "Atsakymai lieka vietoje",
        body: "Atsakymas ar per visą ekraną iš jo atidarytas puslapis nebeužsidaro ir akimirkai nebedingsta, kai iškart prasideda kitas Boto atsakymas.",
      },
      onAMac: {
        title: "Išbandyta „Mac“ kompiuteryje",
        body: "„Helpovi“ jau išbandytas „Mac“ kompiuteryje su „Apple“ lustu: darbalaukio programa, fone veikiantis serveris, jo naujiniai ir „Cloudflare Tunnel“.",
      },
      pullToRefresh: {
        title: "Telefone patraukite žemyn, ir puslapis įsikels iš naujo",
        body: "Į telefono pradžios ekraną įtrauktoje programėlėje patraukite puslapį iš viršaus žemyn, ir jis įsikels iš naujo su naujausia versija.",
      },
      pagesAfterUpdate: {
        title: "Po atnaujinimo puslapiai atsidaro",
        body: "Prieš atnaujinimą atidarytas puslapis pats įkelia naują versiją, o ne sustoja ties klaida.",
      },
      memoryCap: {
        title: "Atmintis veikia su daugiau modelių",
        body: "Dabar atmintis kiekvieną modelį klausia taip, kaip jam įprasta, todėl ir tokie modeliai kaip „DeepSeek“ gali iš pokalbių atrinkti, ką verta įsiminti.",
      },
      notePlaces: {
        title: "Pranešimai atidaro tinkamą vietą",
        body: "Pranešimas apie Boto atsakymą atidaro pokalbį ties tuo atsakymu, taip pat ir į telefono pradžios ekraną įtrauktoje programėlėje. Prašymas perimti kompiuterio valdymą atidaro tą prašymą.",
      },
      memoryFormat: {
        title: "Atmintis mokosi su daugiau modelių",
        body: "Jei modelis nepriima atsakymo formato, kurio prašo atmintis, jis dabar atsako be jo, ir atmintis išsaugo, ką sužinojo iš pokalbių.",
      },
      liveChat: {
        title: "Matote, kaip rašomas atsakymas",
        body: "Atsakymas rodomas, kol Botas jį rašo, taip pat ir telefone. Pataisyta žinutė matoma iškart, o Boto žingsnių tekstą galima kopijuoti.",
      },
      pauseAll: {
        title: "Pristabdyti visus",
        body: "Vienas jungiklis pristabdo visus Botus: rutinos ir nauji atsakymai laukia, kol kas nors vėl leis tęsti, o jau pradėti darbai baigiami.",
      },
      forYou: {
        title: "Puslapis „Jums“ dabar yra sąrašas",
        body: "Viskas, kas laukia jūsų, yra viename sąraše, naujausia viršuje. Kiekvienas įrašas atsidaro šalia, ten pat į jį atsakote, o atsakymą galite atsiimti.",
      },
      views: {
        title: "Rodiniai Botų duomenims",
        body: "Rezultatams atsakymuose rodyti Botai gali naudoti išsaugotą rodinį. Darbo erdvės rodinius peržiūrėsite ir pašalinsite puslapyje „Rodiniai“.",
      },
      calls: {
        title: "Per skambutį Botas girdi jus iškart",
        body: "Botas klausosi, kol kalbate, atsako jūsų kalba ir pradeda kalbėti dar nebaigus kurti garso.",
      },
      planBudget: {
        title: "Kiek liko plano",
        body: "Jei Botas naudoja planą, puslapyje „Biudžetas“ matyti, kiek to plano liko.",
      },
      restoreBackup: {
        title: "Atkūrimas iš kopijos programėlėje",
        body: "Puslapyje „Atsarginės kopijos“ darbo erdvę iš kopijos galite atkurti jūs arba Botas.",
      },
      usageHistory: {
        title: "Naudojimo istorija",
        body: "Kiek Botai kainavo ir kiek tokenų sunaudojo pagal paslaugą, modelį ir Botą per 7, 30 ar 90 dienų.",
      },
      pageLinks: {
        title: "Nuorodos į reikiamą puslapį",
        body: "Kai Botas nurodo nustatymą, nuoroda atidaro tą puslapį programėlėje. Atskirai parašyta nuoroda rodoma kaip kortelė.",
      },
      reviews: {
        title: "Peržiūrėkite Boto variantus po vieną",
        body: "Kiekvienam variantui, kurį Botas prašo peržiūrėti, pritarkite, pakeiskite jį su pastaba arba praleiskite, o tada išsiųskite visus kartu.",
      },
      tasksLine: {
        title: "Neatliktos Boto užduotys virš pokalbio",
        body: "Eilutė virš žinutės laukelio rodo, ką Botui dar reikia atlikti, o kiekvieną užduotį galima iš jos atidaryti.",
      },
      learning: {
        title: "Pasirinkite, kaip Botas mokosi",
        body: "Boto atminties puslapyje įjunkite arba išjunkite savarankišką mokymąsi arba nurodykite, kad prieš ką nors įsimindamas Botas paklaustų.",
      },
      filePanel: {
        title: "Failai atsidaro šalia pokalbio",
        body: "Boto perduotas failas atsidaro šoniniame skydelyje, todėl jį perskaitote neišeidami iš pokalbio.",
      },
    },
  },
  about: {
    title: "Apie",
    versionRow: "Versija",
    hermes: "Hermes",
    connection: "Ryšys",
    connected: "Prisijungta",
    notConnected: "Neprisijungta",
    chats: "Kur laikomi jūsų pokalbiai",
    chatsLine: "„Hermes“ šiame serveryje.",
    license: "Licencija",
    licenseLine:
      "Apache License 2.0. „Helpovi“ yra nemokama ir atvirojo kodo, taip pat ir įmonėms.",
    diagnostics: "Atsisiųsti diagnostikos failą",
    diagnosticsPreparing: "Ruošiama…",
    diagnosticsFooter:
      "Versijos ir nustatymai, reikalingi pagalbai. Apie raktus nurodoma tik tai, ar jie yra, o žinučių, atminties ir failų čia nėra. Niekas niekur nesiunčiama.",
    diagnosticsFailed: "Nepavyko paruošti diagnostikos failo. Bandykite dar kartą.",
  },
};
