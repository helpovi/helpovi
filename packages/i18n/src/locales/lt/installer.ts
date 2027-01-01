import type { Translated } from "../../translation";

export const installer: Translated = {
  common: {
    yes: "taip",
    no: "ne",
    cancelled:
      "Sustabdyta. Atlikti veiksmai lieka galioti, o jei norite tęsti, paleiskite komandą dar kartą.",
    needsAnswer:
      "Nėra atsakymo į klausimą „{{question}}“. Paleiskite komandą terminale arba nurodykite atsakymą parinktimi (helpovi help).",
  },
  companion: {
    title: "Prijungti „Hermes“ prie esamos darbo erdvės",
    origin:
      "Įveskite darbo erdvės HTTPS adresą. Pačiame serveryje tinka ir http://127.0.0.1 su serverio prievadu.",
    name: "Pavadinkite šiame kompiuteryje įdiegtą „Hermes“. Kai jungsite jį iš naujo, nurodykite tą patį pavadinimą.",
    invalidName:
      "Įveskite nuo 1 iki 32 mažųjų raidžių (a–z), skaitmenų arba brūkšnelių. Pradėkite raide arba skaitmeniu.",
    invalidOrigin: "Įveskite tik darbo erdvės adresą. Jungiantis nuotoliu būtinas HTTPS.",
    secret: "Įveskite vienkartinį susiejimo kodą iš savo darbo erdvės: Nustatymai > Serveris.",
    code: "Įveskite visą susiejimo kodą.",
    restore: "Atkurti prarastą „Hermes“ šiame kompiuteryje iš darbo erdvės atsarginės kopijos?",
    renewCode:
      "Puslapyje Nustatymai > Serveris atnaujinkite prarasto „Hermes“ kodą ir įveskite jį čia. Pagal kodą atpažįstama darbo erdvė.",
    backupFile: "Įveskite visą kelią iki savininko .age atsarginės kopijos šiame kompiuteryje.",
    invalidFile: "Įveskite visą kelią iki esamo .age failo.",
    installation:
      "Puslapyje Nustatymai > Serveris nukopijuokite prarasto „Hermes“ ID ir įveskite jį čia.",
    invalidInstallation: "Įveskite visą ID su brūkšneliais.",
    restoring: "Atkuriamas pasirinktas „Hermes“",
    restoreFailed:
      "Nepavyko atkurti šio „Hermes“. Patikrinkite atsarginę kopiją, darbo erdvę ir ID. Jei norite atkurti kitą, nurodykite naują pavadinimą.",
    incomplete:
      "Šiame aplanke jau yra duomenų. Kad atkurtumėte kopiją, pradėkite iš naujo su dar nenaudotu pavadinimu.",
    retry:
      "Šis „Hermes“ dar nesusietas. Atidarykite diegimo programą, nurodykite tą patį pavadinimą bei darbo erdvės adresą ir atnaujinkite jo kodą puslapyje Nustatymai > Serveris.",
    foreign: "Šis pavadinimas priklauso kitai darbo erdvei. Pasirinkite naują.",
    busy: "Šis „Hermes“ jau siejamas arba tvarkomas. Palaukite, kol bus baigta.",
    protected:
      "Šiame aplanke yra atskirų „Hermes“ diegimų. Pašalinkite „Helpovi“ neištrindami jo duomenų.",
    options:
      "Šią jungtį galima tvarkyti neatnaujinant „Hermes“ ir neištrinant jo duomenų. Nenurodykite --hermes ir --purge.",
    missing:
      "Tokiu pavadinimu susieto „Hermes“ nerasta. Patikrinkite pavadinimą arba susiekite „Hermes“ iš naujo.",
    incompatible:
      "Reikia „Hermes“ {{min}} ar naujesnės versijos ir jos šliuzo kliento. Patikrinkite, kokia versija įdiegta šiame kompiuteryje.",
    working:
      "Nepavyko įsitikinti, kad Botai nieko nedirba. Patikrinkite „Hermes“ ir palaukite, kol baigsis pradėti darbai.",
    older: "Šis paketas senesnis už įdiegtą versiją. Naudokite rollback su tuo pačiu pavadinimu.",
    affected: "Pakeitimas palies šiuos Botus ({{name}}): {{bots}}.",
    maintained: "{{name}} vėl prisijungė prie darbo erdvės su „Helpovi {{version}}“.",
    removed:
      "Ryšio paslauga ir įdiegtos versijos pašalintos. „Hermes“ aplankas, susiejimas ir darbo erdvė liko nepakitę.",
    maintenanceFailed:
      "Nepavyko baigti tvarkymo. Prieš bandydami dar kartą, patikrinkite šio diegimo failus ir ryšį su darbo erdve.",
    recovered: "Ankstesnė versija atkurta. Jei norite pabandyti dar kartą, vėl paleiskite komandą.",
    recoveryFailed:
      "Nepavyko baigti atkūrimo. Patikrinkite „Hermes“ ir ryšį su darbo erdve, tada paleiskite repair su tuo pačiu pavadinimu.",
    unavailable: "Šiame kompiuteryje fono paslauga veikti negali.",
    pairing: "Tikrinama darbo erdvė ir „Hermes“",
    failed:
      "Nepavyko patikrinti ryšio. Patikrinkite adresą ir paprašykite darbo erdvės savininko naujo kodo.",
    done: "„Hermes“ susietas. Prieigos patikrų būseną rasite puslapyje Nustatymai > Serveris.",
  },
  help: {
    companion: "Prijungti atskirą „Hermes“ prie esamos darbo erdvės",
    usage: "Naudojimas: helpovi <command> [parinktys]",
    onboard: "Įdiegti „Helpovi“ šiame kompiuteryje arba paleisti diegimą iš naujo",
    doctor: "Patikrinti šį kompiuterį, jo „Hermes“ ir diegimą nieko nekeičiant",
    repair: "Iš naujo surasti „Hermes“ ir sutaisyti tai, kas trukdo „Helpovi“ jį pasiekti",
    status: "Parodyti, kas įdiegta ir ar tai atsako",
    control: "Paleisti, sustabdyti arba iš naujo paleisti serverį (ir jo tunelį)",
    logs: "Rodyti serverio išvestį; -f rodo ją toliau, --tunnel rodo tunelio išvestį",
    update:
      "Įdiegti šią versiją ir paleisti iš naujo; jei jai reikia arba nurodyta --hermes, pirma atnaujinamas „Hermes“",
    updateCheck:
      "Išbandyti naujinį su duomenų kopija ir pasakyti, ką jis pakeistų; veikianti versija lieka tokia, kokia yra",
    rollback:
      "Grįžti prie anksčiau įdiegtos versijos; su --data grąžinami ir prieš atnaujinimą išsaugoti duomenys",
    connect: "Pakeisti, kaip žmonės pasiekia „Helpovi“",
    quick: "Atidaryti laikiną viešą adresą be „Cloudflare“ paskyros, kol paspausite Ctrl+C",
    serve: "Paleisti serverį šiame terminale (tai daro fono paslauga)",
    uninstall: "Pašalinti paslaugas ir įdiegtas versijas; --purge ištrina ir duomenis",
    backup: "Dabar pat sukurti visos sistemos atsarginę kopiją, tokią pat kaip pagal tvarkaraštį",
    restore: "Pakeisti šio diegimo duomenis atsargine kopija; reikės jos atkūrimo rakto",
    options: "Parinktys:",
    home: "Diegimo aplankas (numatytasis ~/.helpovi)",
    lang: "Šių pranešimų kalba",
    yes: "Nieko neklausti ir visur rinktis numatytąjį atsakymą",
    access: "Kaip žmonės pasieks „Helpovi“, neklausiant",
    memory: "Paruošti atminties „Honcho“ per „Docker“ arba ne, neklausiant",
  },
  system: {
    title: "Šis kompiuteris",
    checking: "Tikrinamas kompiuteris",
    checked: "Kompiuteris patikrintas",
    lowMemory:
      "Šiame kompiuteryje mažiau kaip 2 GB operatyviosios atminties. Botai gali dirbti lėtai arba sustoti.",
    lowDisk: "Diske laisva mažiau kaip 5 GB.",
    inContainer:
      "Panašu, kad tai konteineris. Jame paprasčiau naudoti „Helpovi“ atvaizdą (deploy/docker).",
  },
  node: {
    looking: "Ieškoma „Node“, su kuriuo veiks „Helpovi“ serveris",
    hermes: "Node {{version}} iš „Hermes“",
    system: "Node {{version}} šiame kompiuteryje ({{path}})",
    installing: "„Hermes“ diegia savo „Node“",
    installFailed: "„Hermes“ nepavyko įdiegti savo „Node“ (klaidos kodas {{code}}).",
    missing:
      "Nei „Hermes“, nei šis kompiuteris neturi „Node“ {{min}} ar naujesnės versijos, o „Hermes“ jos įdiegti nepavyko.",
  },
  report: {
    os: "{{name}} ({{arch}})",
    memory: "Operatyvioji atmintis: laisva {{free}} GB iš {{total}} GB",
    disk: "Diskas: laisva {{free}} GB",
    service: "Fono paslaugos: {{manager}}",
    serviceNone:
      "Nėra fono paslaugų tvarkyklės; „Helpovi“ veiks tik tol, kol atidarytas terminalas",
    linger:
      "Naudotojo {{user}} paslaugos sustoja jam atsijungus. Kad „Helpovi“ veiktų toliau, vieną kartą paleiskite: sudo loginctl enable-linger {{user}}",
    container: "Veikia konteineryje",
    root: "Veikia root teisėmis. Botams saugesnė įprasta kompiuterio paskyra.",
    tools: "Rasta: {{tools}}",
    hermesNone: "Šiame kompiuteryje „Hermes“ nėra",
    hermesWsl:
      "Šiame kompiuteryje „Linux“ viduje (WSL) įdiegtas „Hermes“: {{path}}. „Helpovi“ reikia „Hermes“, įdiegto pačioje „Windows“. Norėdami perkelti agentus, „Linux“ paleiskite hermes backup, o įdiegę „Hermes“ sistemoje „Windows“, ten paleiskite hermes import su sukurtu failu.",
    hermesBroken: "neveikia: {{error}}",
    hermesMethod: "įdiegta naudojant {{method}}, aplankas {{dir}}",
    hermesOld: "senesnė už {{min}}, seniausią „Hermes“ versiją, su kuria veikia „Helpovi“",
    hermesNoClient: "šis „Hermes“ neturi šliuzo kliento, skirto „Node“; atnaujinkite jį",
    hermesDesktop: "Įdiegta „Hermes“ darbalaukio programa: {{path}}",
    hermesContainer: "Veikia „Hermes“ konteineris: {{name}}",
    homeMissing: "{{path}} dar nėra",
    home: "{{path}}",
    homeProfiles_one: "{{count}} agentas: {{names}}",
    homeProfiles_few: "{{count}} agentai: {{names}}",
    homeProfiles_many: "{{count}} agento: {{names}}",
    homeProfiles_other: "{{count}} agentų: {{names}}",
    homeModel: "Modelis: {{model}} ({{provider}})",
    homeNoModel: "Modelis dar nepasirinktas",
    homeGatewayUp: "Šliuzas veikia (v{{version}})",
    homeGatewayDown: "Šliuzas neveikia",
    homePluginOn: "„Helpovi“ papildinys įjungtas ({{target}})",
    homePluginOff: "„Helpovi“ papildinys susietas, bet išjungtas ({{target}})",
    homeBotMode: "Čia jau yra „Helpovi“ Botų",
  },
  hermes: {
    title: "Hermes",
    looking: "Ieškoma „Hermes“",
    shared:
      "Sustabdyta, nes pakeitus „Hermes“ galėtų nutrūkti kitų diegimų darbas: {{names}}. Prieš atnaujindami ar taisydami patikrinkite, kas naudoja tą patį „Hermes“.",
    unknown: "neatpažintas vietinis diegimas",
    found_one: "Rastas {{count}} „Hermes“ diegimas",
    found_few: "Rasti {{count}} „Hermes“ diegimai",
    found_many: "Rasta {{count}} „Hermes“ diegimo",
    found_other: "Rasta {{count}} „Hermes“ diegimų",
    oldQuestion: "„Hermes“ {{version}} senesnis už {{min}}. Ką daryti?",
    update: "Atnaujinti šį „Hermes“",
    install: "Įdiegti naują „Hermes“ oficialia jo diegimo programa",
    folder: "Jis kitame aplanke",
    folderQuestion: "Kuriame aplanke yra jūsų „Hermes“?",
    folderEmpty: "Šiame aplanke „Hermes“ nėra. Pasirinkite tą, kuriame yra „Hermes“ config.yaml.",
    folderTaken:
      "Šis aplankas priklauso šiame kompiuteryje įdiegtam „Helpovi“. Pasirinkite kitą aplanką.",
    folderNoProgram:
      "Šiame aplanke yra „Hermes“ agentai, bet nėra juos vykdančios programos. Pasirinkite kitą aplanką. Jei norite palikti šiuos agentus, atšaukite, pradėkite iš naujo, įdiekite naują „Hermes“ ir, kai paklaus, kur gyvena Botai, nurodykite šį aplanką.",
    stop: "Čia ir baigti",
    stopHint: "Įdiekite „Hermes“ patys ir paleiskite tai dar kartą",
    missingQuestion: "Šiame kompiuteryje nėra „Hermes“, su kuriuo veiktų „Helpovi“. Įdiegti dabar?",
    namedBroken:
      "Darbui su „Helpovi“ parinktas „Hermes“ neveikia ({{bin}}: {{problem}}). Niekas nepakeista. Sutaisykite jį arba pasirinkite kitą, tada paleiskite tai dar kartą.",
    namedNoClient:
      "Darbui su „Helpovi“ parinktas „Hermes“ ({{bin}}) neturi reikiamo šliuzo kliento. Niekas nepakeista. Atnaujinkite jį arba pasirinkite kitą, tada paleiskite tai dar kartą.",
    stopped: "Sustabdyta. Įdiekite „Hermes“ ({{url}}) ir dar kartą paleiskite helpovi onboard.",
    stopped_app:
      "Sustabdyta. Įdiekite „Hermes“ ({{url}}), tada iš naujo įdiekite „Helpovi“ šiame kompiuteryje.",
    updating: "„Hermes“ atnaujinamas jo paties priemonėmis",
    updateFailed: "„Hermes“ atnaujinimas baigėsi kodu {{code}}.",
    installing: "Paleista „Hermes“ diegimo programa ({{url}})",
    installFailed: "„Hermes“ diegimo programa baigė darbą kodu {{code}}.",
    installerChanged:
      "Atsisiųstas „Hermes“ diegiklis nėra toks, kokio „Helpovi“ tikisi ({{url}}). Niekas nebuvo paleista.",
    installerUnreachable:
      "Nepavyko atsisiųsti „Hermes“ diegiklio ({{url}}). Niekas nebuvo paleista. Patikrinkite šio kompiuterio interneto ryšį.",
    retry: "Bandyti dar kartą",
    installed: "„Hermes“ įdiegtas",
    notSettled:
      "Net įdiegus ir atnaujinus nėra „Hermes“, su kuriuo veiktų „Helpovi“. Paleiskite helpovi doctor.",
    notSettled_app:
      "Net įdiegus ir atnaujinus nėra „Hermes“, su kuriuo veiktų „Helpovi“. Meniu „Helpovi šiame kompiuteryje“ pasirinkite „Patikrinti šį kompiuterį“.",
    preparing: "Ruošiamas darbo erdvės „Hermes“",
    prepared: "„Hermes“ paruoštas",
  },
  home: {
    title: "„Hermes“ aplankai",
    question: "Kur gyvens darbo erdvės Botai?",
    separate: "Atskirame „Hermes“ aplanke (rekomenduojama)",
    separateHint: "{{path}}; jūsų „Hermes“ lieka toks, koks yra",
    existing: "Jūsų „Hermes“",
    existingHint_one: "{{path}}; jo {{count}} agentas taps Botu",
    existingHint_few: "{{path}}; jo {{count}} agentai taps Botais",
    existingHint_many: "{{path}}; jo {{count}} agento taps Botais",
    existingHint_other: "{{path}}; jo {{count}} agentų taps Botais",
    existingNew: "{{path}}, bus sukurtas dabar",
    folder: "Kitame aplanke esančiame „Hermes“",
    sharedGateway: "Jūsų „Hermes“ šliuzas veikia; juo naudosis ir „Helpovi“.",
  },
  workspace: {
    question: "Botų failų ir projektų aplankas",
    absolute: "Nurodykite visą kelią: jis prasideda / arba, sistemoje „Windows“, disko raide.",
    inRepository:
      "{{repository}} yra „git“ saugykla. Joje dirbantys Botai laikytų ją savo projektu.",
  },
  port: {
    invalid: "{{port}} nėra prievado numeris (nuo 1 iki 65535).",
    moved: "Prievadas {{from}} užimtas; „Helpovi“ naudos {{to}}.",
    busy: "Prievadą {{port}} naudoja kita programa.",
  },
  access: {
    question: "Kaip žmonės pasieks „Helpovi“?",
    addressUsed: "Šį adresą naudoja kita darbo erdvė. Pasirinkite kitą.",
    invalidHostname: "Įveskite domeno vardą, pvz., helpovi.example.com, be https://.",
    local: {
      label: "Tik šis kompiuteris",
      hint: "http://localhost; prieigą iš kitur bet kada pridėsite puslapyje Nustatymai > Nuotolinė prieiga arba komanda helpovi connect",
      hint_app:
        "http://localhost; prieigą iš kitur bet kada pridėsite meniu „Helpovi šiame kompiuteryje“",
    },
    lan: {
      label: "Vietinis tinklas",
      hint: "To paties tinklo telefonuose atidarykite {{address}}",
      none: "Šis kompiuteris neturi vietinio tinklo adreso.",
      passkeys:
        "Prieigos raktus ir pranešimus naršyklės leidžia tik per HTTPS arba localhost. Vietinio tinklo adresu prisijunkite su slaptažodžiu.",
    },
    cloudflare: {
      label: "Cloudflare Tunnel (rekomenduojama jungiantis iš kitur)",
      hint: "Pastovus https adresas jūsų domene be atvirų prievadų; reikia „Cloudflare“ paskyros su šiuo domenu",
      hostname: "Adresas jūsų domene",
      downloading: "Atsisiunčiama cloudflared",
      downloaded: "cloudflared atsisiųsta",
      needsLogin:
        "Prisijungti prie „Cloudflare“ reikia naršyklės. Paleiskite helpovi connect terminale arba rinkitės būdą su tokenu (cloudflare-token).",
      loginNote:
        "Naršyklėje atsidarys „Cloudflare“ puslapis: prisijunkite, pasirinkite domeną ir patvirtinkite. Jei naršyklė neatsidarys, atidarykite cloudflared parodytą nuorodą.",
      loginFailed: "Prisijungti prie „Cloudflare“ nepavyko.",
      downloadFailed: "Nepavyko atsisiųsti cloudflared.",
      creating: "Kuriamas tunelis",
      tunnelFailed: "Nepavyko sukurti tunelio.",
      routing: "Adresas nukreipiamas į tunelį",
      recordExists: "{{host}} jau kažkur nukreiptas. Nukreipti jį į šį tunelį?",
      routeFailed: "Nepavyko sukurti DNS įrašo.",
    },
    cloudflareToken: {
      label: "Cloudflare Tunnel su tokenu",
      hint: "Sukurkite tunelį „Cloudflare“ valdymo skydelyje ir įklijuokite jo tokeną; naršyklės čia nereikia",
      steps:
        "1. „Cloudflare“ valdymo skydelyje: Zero Trust > Networks > Tunnels > Create a tunnel (Cloudflared).\n2. Pridėkite public hostname ir kaip jo service nurodykite {{service}}\n3. Nukopijuokite tokeną iš ten rodomos diegimo komandos (ilgas tekstas po --token).",
      token: "Tunelio tokenas",
      invalid: "Tai nepanašu į tunelio tokeną.",
    },
    tailscale: {
      label: "Tailscale (privatus tinklas)",
      ready: "Jūsų tailnet įrenginiuose atidarykite https://{{name}}",
      stopped: "„Tailscale“ įdiegta, bet neprijungta. Pirma paleiskite tailscale up.",
      missing: "„Tailscale“ neįdiegta (tailscale.com/download).",
      serving: "Įjungiamas tailnet adresas",
      serveFailed:
        "Komanda tailscale serve nepavyko. Gali reikėti įjungti tailnet HTTPS „Tailscale“ administravimo puslapyje, o kad veiktų be sudo, vieną kartą paleiskite: sudo tailscale set --operator=$USER",
    },
    proxy: {
      address: "Proxy serverio IP adresas („Helpovi“ tik juo pasitiki, kai nustato, kas lankosi)",
      invalidAddress: "Įveskite IP adresą, pvz., 192.168.1.10.",
      label: "Savas domenas ir reverse proxy",
      hint: "Caddy, nginx, Traefik ar kitas proxy serveris prieš šį kompiuterį",
      url: "Adresas, kurį atidaro žmonės",
      invalid: "Įveskite visą adresą, pvz., https://helpovi.example.com.",
      remote:
        "Ar proxy serveris veikia kitame kompiuteryje? Tada „Helpovi“ bus pasiekiamas tinkle, ne tik šiame kompiuteryje.",
      snippet: "Proxy serverio nustatymai (išsaugoti ir aplanke {{folder}})",
    },
  },
  app: {
    installing: "Diegiamas „Helpovi“",
    installed: "„Helpovi {{folder}}“ įdiegtas",
  },
  plugin: {
    enabling: "Įjungiamas „Helpovi“ papildinys, skirtas „Hermes“",
    enabled: "Papildinys įjungtas",
    keptFolder: "Papildinio aplankas paliktas toks, koks buvo",
    keptFolderNote:
      "„Hermes“ jau turi savo aplanką plugins/helpovi, todėl jis nepaliestas. Kad veiktų šios versijos papildinys, pašalinkite tą aplanką ir paleiskite tai dar kartą.",
    reloading: "Naujas papildinys įkeliamas į „Hermes“",
    reloaded_one: "Naują papildinį jau naudoja {{count}} Botas",
    reloaded_few: "Naują papildinį jau naudoja {{count}} Botai",
    reloaded_many: "Naują papildinį jau naudoja {{count}} Boto",
    reloaded_other: "Naują papildinį jau naudoja {{count}} Botų",
    noGateway: "„Hermes“ šliuzas neveikia; naują papildinį jis įkels pasileidęs",
    notReloaded: "„Hermes“ tebenaudoja ankstesnį papildinį",
    reloadFailed:
      "Kol šliuzas nebus paleistas iš naujo (hermes gateway restart), ankstesnį papildinį naudos: {{bots}}.",
    reloadFailed_app:
      "Kol „Hermes“ šliuzas nebus paleistas iš naujo, pvz., kartu su kompiuteriu, ankstesnį papildinį naudos: {{bots}}.",
  },
  gateway: {
    installing: "„Hermes“ šliuzas nustatomas kaip paslauga",
    installed: "„Hermes“ šliuzo paslauga paruošta",
    failed:
      "Nepavyko nustatyti „Hermes“ šliuzo paslaugos; prireikus šliuzą paleis „Helpovi“ serveris",
    stopping: "Stabdomas „Helpovi“ Botų „Hermes“ šliuzas",
    stopped: "„Hermes“ šliuzas sustabdytas",
    notStopped: "„Hermes“ šliuzas nesustojo; jo Botai dirbs, kol jis baigs darbą",
    checking: "Tikrinama, ar „Helpovi“ pasiekia „Hermes“",
    reachable: "„Helpovi“ pasiekia „Hermes“",
    unreachable: "„Helpovi“ nepasiekia „Hermes“",
    reasonTitle: "Ką praneša „Hermes“",
    repairLater:
      "Botai negalės atsakyti, kol „Helpovi“ nepasieks „Hermes“. Pašalinę aukščiau nurodytą priežastį, paleiskite helpovi repair: ryšys bus patikrintas ir sutaisytas.",
    repairLater_app:
      "Botai negalės atsakyti, kol „Helpovi“ nepasieks „Hermes“. Pašalinę aukščiau nurodytą priežastį, meniu „Helpovi šiame kompiuteryje“ pasirinkite „Sutaisyti ryšį su Hermes“.",
  },
  service: {
    installing: "Nustatoma fono paslauga",
    installed: "Paslauga paruošta ({{manager}})",
    starting: "Paleidžiamas „Helpovi“",
    started: "„Helpovi“ paleistas",
    unavailable: "Šis kompiuteris neturi fono paslaugų tvarkyklės; paleiskite „Helpovi“ patys.",
    linger:
      "Naudotojo {{user}} paslaugos sustoja jam atsijungus. Kad „Helpovi“ veiktų toliau, vieną kartą paleiskite: sudo loginctl enable-linger {{user}}",
    lingerOn: "„Helpovi“ veiks ir jums atsijungus",
    runYourself: "„Helpovi“ paleisite komanda",
  },
  health: {
    waiting: "Laukiama, kol serveris atsakys",
    up: "Serveris atsako (v{{version}})",
    timeout: "Serveris neatsakė per 90 sekundžių",
    failed: "„Helpovi“ nepasileido.",
    logsTitle: "Priežastį parodys komanda",
  },
  done: {
    title: "„Helpovi“ paruoštas",
    open: "Atidarykite {{url}}",
    addresses: "Jis atsako ir šiais adresais:",
    ownerLink:
      "Per šią nuorodą susikurkite darbo erdvės savininko paskyrą; sąrankos kodas joje jau yra:",
    ownerCode: "Sąrankos kodas, jei adresą įvesite patys: {{code}}",
    model: "Tada programėlė paprašys modelio paskyros, o pirmasis Botas lauks savo pokalbyje.",
    connectLater: "Kad pasiektumėte iš telefono ar iš kitur: helpovi connect",
    outro: "Atlikta.",
  },
  onboard: {
    title: "Helpovi {{version}}",
    again:
      "„Helpovi {{version}}“ jau įdiegtas aplanke {{home}}. Darbo erdvės duomenys išliks, pasikeis tik tai, ką pasirinksite.",
    applying: "Diegiama",
    stopped: "Diegimas sustabdytas.",
  },
  doctor: {
    title: "„Helpovi“ patikra",
    noInstall: "Aplanke {{home}} „Helpovi“ dar neįdiegtas (helpovi onboard).",
    noInstall_app: "Aplanke {{home}} „Helpovi“ dar neįdiegtas.",
    done: "Patikra baigta; niekas nepakeista.",
  },
  status: {
    title: "Diegimas",
    version: "Versija {{version}} ({{root}})",
    address: "Adresas: {{url}}",
    access: "Prieiga: {{kind}}",
    workspace: "Darbo aplankas: {{path}}",
    hermes: "Hermes: {{bin}}, aplankas {{home}}",
    server: "Serverio paslauga: {{state}}",
    tunnel: "Tunelio paslauga: {{state}}",
    noService: "Fono paslaugos nėra; paleidžiama ranka",
    up: "Atsako (v{{version}})",
    down: "Neatsako",
    ownerLink: "Savininko registracija (kol nėra pirmos paskyros): {{link}}",
    memory: "Atmintis (Honcho): {{url}}, {{state}}",
    memoryUp: "veikia",
    memoryDown: "sustabdyta",
    memoryUnknown: "„Docker“ neatsako",
    kinds: {
      local: "tik šis kompiuteris",
      lan: "vietinis tinklas",
      cloudflare: "Cloudflare Tunnel",
      "cloudflare-token": "Cloudflare Tunnel su tokenu",
      tailscale: "Tailscale",
      proxy: "savas domenas ir reverse proxy",
    },
  },
  manage: {
    notInstalled: "Aplanke {{home}} „Helpovi“ neįdiegtas (helpovi onboard).",
    notInstalled_app: "Aplanke {{home}} „Helpovi“ neįdiegtas.",
    noService: "Šis diegimas neturi fono paslaugos; paleiskite jį komanda helpovi serve.",
    noService_app:
      "Šis diegimas veikia be fono paslaugos, todėl programa negali jo paleisti ar sustabdyti.",
    started: "Paleista",
    stopped: "Sustabdyta",
    restarted: "Paleista iš naujo",
    restartYourself:
      "Kad veiktų nauja versija, iš naujo paleiskite veikiančią komandą helpovi serve.",
    restartYourself_app:
      "Kad veiktų nauja versija, iš naujo paleiskite „Helpovi“ ten, kur jis veikia.",
  },
  memory: {
    ask: "Nustatyti atmintį šiame kompiuteryje? „Helpovi“ dabar per „Docker“ atsisiųs atminties paslaugą „Honcho“ ir paleis ją, kai programėlėje pasirinksite atminties modelius.",
    preparing: "Atsisiunčiama atminties paslauga „Honcho“ (pirmą kartą tai trunka kelias minutes)",
    prepared: "Atminties paslauga „Honcho“ atsisiųsta",
    turnOn:
      "Kad įjungtumėte atmintį, programėlės puslapyje Nustatymai > Atmintis pasirinkite atminties modelius, tada „Nustatyti atmintį“.",
    elsewhere:
      "Atmintis veikia su „Honcho“. Pats „Helpovi“ ją nustato sistemose „Linux“ ir „macOS“; čia prijunkite savo „Honcho“ programėlės puslapyje Nustatymai > Atmintis.",
    docker: {
      missing:
        "Atmintis veikia su „Honcho“ per „Docker“, o šiame kompiuteryje „Docker“ nėra. Įdiekite „Docker“ su „Compose“, tada nustatykite atmintį programėlės puslapyje Nustatymai > Atmintis.",
      stopped:
        "Atmintis veikia su „Honcho“ per „Docker“, o „Docker“ dabar neveikia. Paleiskite „Docker“, tada nustatykite atmintį programėlės puslapyje Nustatymai > Atmintis.",
      denied:
        "Atmintis veikia su „Honcho“ per „Docker“, o jis neįsileidžia šio naudotojo. Įtraukite naudotoją į grupę docker, tada nustatykite atmintį programėlės puslapyje Nustatymai > Atmintis.",
    },
    problems: {
      unsupported: "Pats „Helpovi“ atminties „Honcho“ nustato tik sistemose „Linux“ ir „macOS“.",
      noDocker: "Trūksta „Docker“ su „Compose“.",
      dockerStopped: "„Docker“ neveikia.",
      dockerDenied: "„Docker“ neįsileidžia šio naudotojo.",
      portsBusy: "Atminties „Honcho“ prievadus užėmė kita programa.",
      download:
        "Nepavyko atsisiųsti atminties „Honcho“; bandykite dar kartą programėlės puslapyje Nustatymai > Atmintis.",
      start: "Atminties „Honcho“ nepasileido.",
      timeout: "Atminties „Honcho“ laiku neatsakė.",
      database: "Nepavyko perskaityti atminties duomenų bazės arba į ją įrašyti.",
    },
    failed:
      "Nepavyko paruošti atminties „Honcho“; bandykite dar kartą programėlės puslapyje Nustatymai > Atmintis.",
    updating: "Atnaujinama atminties paslauga „Honcho“",
    updated: "Atminties „Honcho“ naujausia",
    updateFailed: "Atminties „Honcho“ neatnaujinta",
    updateFailedNote:
      "Toliau veikia ankstesnė atminties „Honcho“ versija. Patikrinkite, ar veikia „Docker“, ir atnaujinkite dar kartą.",
  },
  update: {
    title: "Atnaujinamas „Helpovi“",
    done: "Atnaujinta.",
    same: "Ši „Helpovi {{version}}“ laida jau veikia.",
    older:
      "Šiame pakete yra {{version}} versija, senesnė už įdiegtą {{installed}}. Prie ankstesnės versijos grįšite komanda helpovi rollback.",
    older_app:
      "Šioje programoje yra {{version}} versija, senesnė už įdiegtą {{installed}}. Prie ankstesnės versijos grįšite meniu „Helpovi šiame kompiuteryje“ pasirinkę „Grįžti prie ankstesnės versijos“.",
    busy: "Kuriama arba atkuriama atsarginė kopija. Atnaujinkite, kai bus baigta.",
    checkTitle: "Tikrinamas atnaujinimas iki „Helpovi {{version}}“",
    checkInstalled: "Naujos versijos paketai įdiegiami be klaidų",
    checkBefore: "Prieš atnaujindami",
    checkOneWay:
      "Šis naujinys suteikia Botams naujas tapatybes, todėl jam pavykus helpovi rollback jo nebeatšauks. Pirma pasidarykite šio kompiuterio disko kopiją.",
    checkHermes:
      "Kartu iki naujausios versijos atnaujinamas ir „Hermes“, o grąžinti ankstesnės jo versijos nebus galima.",
    checkUntried:
      "Patikra negali išbandyti, ar nauja versija pasileis. Jei nepasileis, bus grąžinta dabartinė.",
    checkDone:
      "Su jūsų duomenų kopija naujinys veikia. Niekas nepasikeitė: „Helpovi {{version}}“ veikė toliau. Įdiegsite jį komanda helpovi update.",
    checkFailed:
      "Čia atnaujinimas sustotų. Niekas nepasikeitė: „Helpovi {{version}}“ veikė toliau.",
    diskFilled:
      "Saugant atminties duomenų bazę baigėsi vieta diske. Atlaisvinkite vietos ir atnaujinkite dar kartą.",
    noRoom: "Atnaujinti reikia {{needed}} laisvos vietos šiame diske, o yra {{free}}.",
    hermesNeeded:
      "Šiai versijai reikia „Hermes“ {{min}} ar naujesnės, o įdiegta {{version}}. „Hermes“ bus atnaujintas, kai nauja versija bus išbandyta su jūsų duomenų kopija.",
    hermesOld:
      "„Hermes“ tebėra {{version}} versijos, o šiai „Helpovi“ versijai reikia {{min}} ar naujesnės. „Helpovi“ nepakeistas. Atnaujinkite „Hermes“, tada dar kartą „Helpovi“.",
    hermesUntested:
      "Ši „Helpovi“ versija su „Hermes“ {{version}} dar neišbandyta; naujausia išbandyta yra {{tested}}. Ar tai paveikė kurią nors „Helpovi“ dalį, matysite puslapyje Nustatymai > Serveris.",
    stopping: "Stabdomas serveris",
    stopped: "Serveris sustabdytas",
    saving: "Išsaugoma dabartinė duomenų bazė",
    saved: "Duomenų bazė išsaugota: {{file}}",
    savingMemory: "Išsaugoma atminties duomenų bazė",
    memorySaved: "Atminties duomenų bazė išsaugota: {{file}}",
    memoryNotSaved:
      "Nepavyko išsaugoti atminties duomenų bazės, todėl šįkart lieka dabartinė atminties versija.",
    memoryKept:
      "Lieka dabartinė atminties versija, nes nepavyko prieš tai išsaugoti jos duomenų bazės.",
    trying: "Naujos versijos duomenų bazės pakeitimai bandomi su kopija",
    tried_one: "{{count}} duomenų bazės pakeitimas pritaikomas be klaidų",
    tried_few: "{{count}} duomenų bazės pakeitimai pritaikomi be klaidų",
    tried_many: "{{count}} duomenų bazės pakeitimo pritaikoma be klaidų",
    tried_other: "{{count}} duomenų bazės pakeitimų pritaikoma be klaidų",
    noChanges: "Duomenų bazės ši versija nekeičia",
    transferring: "Tikrinamos Botų tapatybės ir darbo erdvės įrašai",
    transferred: "Darbo erdvės įrašai ir Botų sąsajos patikrinti",
    incompatible:
      "Ši laida negali atidaryti visų darbo erdvių. Pasirinkite laidą, kuri jas palaiko.",
    protected: "Čia yra ir kitų darbo erdvių. Pašalinkite programą neištrindami jų duomenų.",
    savedTransfer: "Ankstesnė šios laidos duomenų bazė jau yra. Jos atkūrimo failai palikti.",
    uncertain:
      "Kai kurių įrašų patikrinti nepavyko. Reikia pradinio „Hermes“, Botų istorijos ir darbo aplanko.",
    unverified: {
      home: "{{subject}} nesutampa su tuo, kas buvo nustatyta diegiant. Grąžinkite pradinį „Hermes“ aplanką, papildinio nuorodą ir darbo aplanką, tada atnaujinkite dar kartą.",
      renamed:
        "Botas {{subject}} anksčiau turėjo kitą vardą, todėl senesnių jo įrašų negalima atskirti nuo kito Boto.",
      older:
        "{{subject}} atsirado anksčiau už to vardo Botą, todėl gali priklausyti ankstesniam. Be to, nukopijuotas ar atkurtas „Hermes“ aplankas atrodo naujesnis už savo įrašus.",
      history:
        "Botui {{subject}} priskirti veiksmai yra kito Boto istorijoje, todėl gali priklausyti tam kitam.",
      folder:
        "{{subject}} yra nuoroda. Vietoj jos įkelkite patį aplanką ir atnaujinkite dar kartą.",
      database: "Šios duomenų bazės neįrašė nė viena išleista versija ({{subject}}).",
      record: "Nepavyko perskaityti šio įrašo: {{subject}}.",
      changed: "{{subject}} pasikeitė, kol buvo atnaujinama. Atnaujinkite dar kartą.",
    },
    deletedBots: "Ištrintų Botų įrašai ir failai palikti su jų pačių tapatybe: {{names}}.",
    severalPeople:
      "Dabar kiekvienas žmogus turi savo pokalbius. Ankstesni pokalbiai lieka pirmajam savininkui, o visos kitos paskyros gali kalbėtis su visais Botais ir skirti jiems užduotis. Tai pakeisite puslapyje Nustatymai > Žmonės.",
    unclaimed_one:
      "Neaišku, kas sukūrė {{count}} rutiną ar kortelę, todėl ji kol kas tik skaito. Atidarykite ją ir išsaugokite, kad veiktų jūsų vardu.",
    unclaimed_few:
      "Neaišku, kas sukūrė {{count}} rutinas ir korteles, todėl jos kol kas tik skaito. Atidarykite kiekvieną ir išsaugokite, kad veiktų jūsų vardu.",
    unclaimed_many:
      "Neaišku, kas sukūrė {{count}} rutinos ir kortelės, todėl jos kol kas tik skaito. Atidarykite kiekvieną ir išsaugokite, kad veiktų jūsų vardu.",
    unclaimed_other:
      "Neaišku, kas sukūrė {{count}} rutinų ir kortelių, todėl jos kol kas tik skaito. Atidarykite kiekvieną ir išsaugokite, kad veiktų jūsų vardu.",
    trialFailed: "Naujos versijos duomenų bazės pakeitimų pritaikyti kopijai nepavyko",
    stoppedBy: "Kas sustabdė atnaujinimą",
    unchanged: "Niekas nepasikeitė: „Helpovi {{version}}“ vėl veikia su tais pačiais duomenimis.",
    stillDown:
      "Niekas nepasikeitė, bet iš naujo paleistas „Helpovi {{version}}“ neatsakė. Priežastį parodys helpovi logs.",
    stillDown_app:
      "Niekas nepasikeitė, bet iš naujo paleistas „Helpovi {{version}}“ neatsakė. Priežasties ieškokite meniu „Helpovi šiame kompiuteryje“ pasirinkę „Serverio išvestis“.",
    waiting: "Laukiama, kol „Helpovi {{version}}“ atsakys",
    noAnswer: "„Helpovi {{version}}“ neatsakė",
    didNotStart: "„Helpovi {{version}}“ nepasileido.",
    serverOutput: "Paskutinė serverio išvestis:",
    reverting: "Grįžtama prie {{version}} su duomenų baze, kokia ji buvo prieš atnaujinant",
    reverted:
      "„Helpovi {{version}}“ vėl veikia su duomenimis, kokie jie buvo prieš atnaujinant. Naujinys nepritaikytas.",
    revertFailed:
      "„Helpovi {{version}}“ irgi nepasileido. Duomenų bazė, kokia ji buvo prieš atnaujinant, yra čia: {{file}}. Priežastį parodys helpovi logs.",
    revertFailed_app:
      "„Helpovi {{version}}“ irgi nepasileido. Duomenų bazė, kokia ji buvo prieš atnaujinant, yra čia: {{file}}. Priežasties ieškokite meniu „Helpovi šiame kompiuteryje“ pasirinkę „Serverio išvestis“.",
    cannotRevert:
      "Ankstesnės versijos, prie kurios būtų galima grįžti, nėra. Priežastį parodys helpovi logs.",
    cannotRevert_app:
      "Ankstesnės versijos, prie kurios būtų galima grįžti, nėra. Priežasties ieškokite meniu „Helpovi šiame kompiuteryje“ pasirinkę „Serverio išvestis“.",
  },
  connect: {
    title: "Kaip žmonės pasiekia „Helpovi“",
    address: "Naujas adresas",
    done: "„Helpovi“ pasiekiamas adresu {{url}}.",
  },
  quick: {
    starting: "Atidaromas laikinas adresas",
    ready: "Laikinas adresas (kol paspausite Ctrl+C)",
    temporary:
      "Prisijungimo puslapį pasieks kiekvienas, kas žino šį adresą. Jis kaskart kitas; pastovų gausite komanda helpovi connect.",
    closed: "Laikinas adresas uždarytas.",
  },
  backup: {
    title: "Kuriama „Helpovi“ atsarginė kopija",
    off: "Atsarginės kopijos dar neturi atkūrimo rakto. Įjunkite jas programėlės puslapyje Nustatymai > Atsarginės kopijos; raktas bus parodytas vieną kartą.",
    steps: {
      hermes:
        "Kopijuojamas „Hermes“: visi Botai, jų pokalbiai, atmintis, įgūdžiai, rutinos ir prisijungimai",
      database: "Kopijuojama „Helpovi“ duomenų bazė ir slapti duomenys",
      memory: "Kopijuojama atminties duomenų bazė",
      archive: "Kopija kartu su darbo aplanku šifruojama atkūrimo raktu",
      folder: "Kopijuojama į atsarginių kopijų aplanką",
      s3: "Įkeliama į saugyklą",
    },
    problems: {
      off: "Atsarginės kopijos dar neturi atkūrimo rakto.",
      notInstalled: "„Helpovi“ čia neįdiegtas.",
      busy: "Jau kuriama arba atkuriama kita atsarginė kopija.",
      changed:
        "Kol buvo kuriama atsarginė kopija, Botai dirbo. Bandykite dar kartą, kai jie baigs.",
      hermes: "„Hermes“ nepavyko sukurti savo atsarginės kopijos.",
      database: "Nepavyko perskaityti „Helpovi“ duomenų bazės.",
      archive: "Nepavyko įrašyti atsarginės kopijos failo. Patikrinkite, ar diske yra vietos.",
    },
    done: "Kopija sukurta: {{file}} ({{size}})",
    missingMachines:
      "Šioje kopijoje trūksta vieno ar kelių „Hermes“ duomenų. Patikrinkite jų ryšį puslapyje Nustatymai > Serveris ir sukurkite kopiją dar kartą.",
    missingMemory: "Atminties duomenų bazės šioje kopijoje nėra: „Honcho“ neveikė.",
    missingHermesFiles: "Kai kurių savo failų „Hermes“ neįtraukė; visa kita kopijoje yra.",
    missingMemoryElsewhere:
      "Atminties duomenų bazės šioje kopijoje nėra: jos paslauga veikia atskirai nuo „Helpovi“. Sukurkite jos atsarginę kopiją ten, kur ji veikia.",
    otherUser:
      "Šią komandą reikia paleisti ta pačia sistemos paskyra, kuria veikia „Helpovi“, kitaip liks failų, kurių „Helpovi“ negalės perskaityti. Konteineryje iškart po docker exec arba docker compose exec pridėkite --user hermes.",
    folderFailed: "Nepavyko nukopijuoti į atsarginių kopijų aplanką.",
    s3Failed: "Nepavyko įkelti į saugyklą.",
  },
  restore: {
    title: "Atkuriama atsarginė kopija",
    noFile: "Tokio failo nėra: {{file}}.",
    askKey: "Atsarginės kopijos atkūrimo raktas",
    notAKey: "Atkūrimo raktas prasideda AGE-SECRET-KEY-PQ-1.",
    fetching: "Kopija atsisiunčiama iš saugyklos",
    opening: "Atveriama atsarginė kopija",
    opened: "Atverta kopija, sukurta {{date}}",
    wrongKey: "Šis atkūrimo raktas kopijos neatveria.",
    notABackup: "Šis failas nėra „Helpovi“ atsarginė kopija arba yra sugadintas.",
    otherVersion:
      "Šią kopiją sukūrė naujesnė „Helpovi“ ar „Hermes“ versija, todėl niekas nepakeista. Pirma čia atnaujinkite „Helpovi“, tada atkurkite kopiją.",
    otherAccess:
      "Šiame „Helpovi“ jau yra paskyrų, ir jos skiriasi nuo esančių kopijoje, todėl niekas nepakeista. Atkurkite kopiją į naują, tuščią „Helpovi“, kol ten niekas nesusikūrė paskyros.",
    nextStart:
      "Kopija patikrinta ir paruošta. „Helpovi“ dabar sustoja ir įdiegs ją, kai jo konteineris vėl pasileis. Jei konteineris per minutę nepasileidžia pats, paleiskite jį. Jo žurnale parašyta, kada atkūrimas baigtas.",
    nextStartUndo: "Vėliau anuliuoti galite atkūrę {{file}} tuo pačiu atkūrimo raktu.",
    summaryTitle: "Kas yra kopijoje",
    summary: "Sukurta {{date}}, „Helpovi“ {{helpovi}}, „Hermes“ {{hermes}}.",
    summaryMemory: "Atminties duomenų bazė įtraukta.",
    summaryNoMemory: "Atminties duomenų bazės nėra.",
    undoPoint: "Pirma kuriama dabartinės būklės kopija, kad atkūrimą būtų galima anuliuoti",
    undoPointMade: "Dabartinės būklės kopija: {{file}}",
    stopping: "Stabdomas „Helpovi“ ir jo Botai",
    steps: {
      hermes: "Atkuriamas „Hermes“: visi Botai, jų pokalbiai, atmintis ir prisijungimai",
      database: "Atkuriama „Helpovi“ duomenų bazė ir slaptasis raktas",
      workspace: "Atkuriamas darbo aplankas",
      memory: "Atkuriama atminties duomenų bazė ir paleidžiama „Honcho“",
    },
    hermesNote: "„Hermes“ neįtraukė kai kurių failų:",
    hermesRefused: "„Hermes“ kopijos nepriėmė ir nieko neatkūrė. Šis diegimas nepakito.",
    unchanged: "„Helpovi“ vėl veikia kaip anksčiau.",
    startYourself:
      "Paleiskite „Helpovi“ iš naujo: šis diegimas neturi paslaugos, kuri tai padarytų.",
    workspaceAside: "Čia buvęs darbo aplankas dabar yra {{folder}}.",
    memoryFailed:
      "Nepavyko atkurti atminties „Honcho“: {{problem}} Kol ji vėl neveiks, Botai nepasieks atminties.",
    done: "Atkurta. Jei norite tai anuliuoti, atkurkite {{file}} tuo pačiu atkūrimo raktu.",
    failed: "Atkūrimas nutrūko nebaigtas",
    undo: "Dalis kopijos jau atkurta. Jei norite grįžti atgal, atkurkite {{file}} tuo pačiu atkūrimo raktu.",
  },
  rollback: {
    incompatible:
      "Ši versija negali perskaityti darbo erdvės Botų ID. Atkurkite ankstesnę versiją kartu su jos duomenų baze ir darbo aplankais.",
    newerData:
      "Niekas nepakeista. Dabar veikianti versija pakeitė duomenis, todėl ankstesnė versija tokių jų naudoti negali.",
    askData:
      "Ši versija pakeitė duomenis, todėl grįžus ir jie bus tokie, kokie buvo {{at}}. Trūks to, kas nuo tada įrašyta „Helpovi“. Šiandieninės duomenų bazės kopija bus išsaugota. Grįžti?",
    askMemory:
      "Ši versija pakeitė Botų atmintį, todėl grįžus ir atmintis bus tokia, kokia buvo {{at}}. Trūks to, ką Botai nuo tada sužinojo. Grįžti?",
    askBoth:
      "Ši versija pakeitė duomenis ir Botų atmintį, todėl grįžus ir jie bus tokie, kokie buvo {{at}}. Trūks to, kas nuo tada įrašyta „Helpovi“ ir ką sužinojo Botai. Šiandieninės duomenų bazės kopija bus išsaugota. Grįžti?",
    withData:
      "Jei vis tiek norite grįžti prie duomenų, kokie jie buvo {{at}}, paleiskite helpovi rollback --data. Tada trūks to, kas įrašyta vėliau, o šiandien naudojami duomenys bus išsaugoti atskirai.",
    stopFirst:
      "Niekas nepakeista. Pirma sustabdykite „Helpovi“, tada paleiskite komandą dar kartą.",
    dataBack:
      "Duomenys, kokie buvo prieš atnaujinimą, grąžinti. Iki šiol naudota duomenų bazė saugoma čia: {{kept}}",
    dataFailed: "Nepavyko grąžinti duomenų, kokie buvo prieš atnaujinimą, todėl lieka ši versija.",
    memory: "Grąžinama atmintis, kokia buvo prieš atnaujinimą",
    memoryBack: "Atmintis tokia, kokia buvo prieš atnaujinimą",
    memoryFailed:
      "Nepavyko grąžinti ankstesnės atminties versijos. Botai dirba ir be jos. Atminties duomenys, kokie buvo prieš atnaujinimą, yra čia: {{file}}",
    none: "Ankstesnės versijos, prie kurios būtų galima grįžti, nėra.",
    done: "Grįžta prie {{folder}}.",
  },
  repair: {
    title: "Taisomas „Helpovi“ ryšys su „Hermes“",
    noVersion:
      "Čia nėra versijos, kurią būtų galima sutaisyti; įdiekite ją iš naujo komanda helpovi onboard.",
    noVersion_app:
      "Čia nėra versijos, kurią būtų galima sutaisyti; meniu „Helpovi šiame kompiuteryje“ pasirinkite „Paleisti diegimą iš naujo“.",
    moved: "Dabar „Helpovi“ paleidžia „Hermes“ iš {{to}} (anksčiau iš {{from}})",
    gateway: "Atnaujinama „Hermes“ šliuzo paslauga",
    gatewayStarted: "„Hermes“ šliuzo paslauga atnaujinta ir veikia",
    gatewayFailed: "„Hermes“ šliuzo paslauga nepasileido",
    noGatewayService:
      "Šiame „Hermes“ aplanke šliuzo paslaugos nėra; šliuzą paleidžia „Helpovi“ serveris",
    memory: "Atmintis paleidžiama iš naujo",
    memoryStarted: "Atmintis vėl veikia",
    memoryFailed: "Atmintis nepasileido. {{reason}}",
    done: "Sutaisyta: „Helpovi“ pasiekia „Hermes“.",
    notDone:
      "„Helpovi“ vis dar nepasiekia „Hermes“; priežastis nurodyta aukščiau, „Hermes“ pranešime.",
    stopped: "Taisymas sustabdytas.",
  },
  uninstall: {
    purgeQuestion:
      "Ištrinti {{home}} su darbo erdvės duomenų baze, jos slaptuoju raktu ir „Helpovi“ naudojamu „Hermes“ aplanku? Šio veiksmo nebus galima anuliuoti.",
    keptData:
      "Pašalinta. Darbo erdvės duomenys lieka aplanke {{home}}; helpovi onboard juos vėl suras.",
    keptData_app:
      "Pašalinta. Darbo erdvės duomenys lieka aplanke {{home}}; iš naujo šiame kompiuteryje įdiegtas „Helpovi“ juos vėl suras.",
    purged: "Pašalinta kartu su visais duomenimis.",
  },
};
