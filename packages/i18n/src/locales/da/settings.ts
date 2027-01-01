import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "Indstillinger",
  loadError: "Der er ingen forbindelse til serveren lige nu. Tjek, at den kører, og prøv igen.",
  hermesOffline:
    "Der er ingen forbindelse til Hermes lige nu. Tjek, at Hermes kører, og prøv igen.",
  repair: {
    intro:
      "Reparationen finder Hermes igen, opdaterer gatewayens baggrundstjeneste og tjekker forbindelsen. Arbejdsområdets data bliver, som de er.",
    start: "Reparer forbindelsen",
    running: "Reparerer…",
    reason: "Svar fra Hermes",
    done: "Repareret. Helpovi har forbindelse til Hermes igen.",
    restarting: "Repareret. Helpovi genstarter for at tage forbindelsen i brug…",
    notDone:
      "Helpovi har stadig ikke forbindelse til Hermes. Årsagen står i de sidste trin ovenfor.",
    failed: "Reparationen stoppede, før den var færdig. Prøv igen.",
    notInstalled: "Serveren kører ikke fra en installation, som Helpovi kan reparere.",
  },
  readOnly: "Kun en ejer kan ændre det.",
  mainBot: {
    fallback: "Din hovedbot",
  },
  sections: {
    label: "Afsnit i indstillinger",
    setup: "Opsætning",
    account: "Konto",
    company: "Arbejdsområde",
    models: "Modeller",
    notifications: "Notifikationer",
    security: "Sikkerhed",
    assistants: "AI-assistenter",
    remoteAccess: "Fjernadgang",
    backups: "Backup",
    memory: "Hukommelse",
    server: "Server",
    changes: "Ændringslog",
    deleted: "Slettet",
    about: "Om",
  },
  groups: {
    you: "Dig",
    workspace: "Arbejdsområde og Bots",
    server: "Server og adgang",
  },
  search: {
    label: "Søg i indstillinger",
    results: "Fundne indstillinger",
    found_one: "{{count}} indstilling fundet",
    found_other: "{{count}} indstillinger fundet",
    none: "Ingen indstillinger fundet. Prøv et andet ord.",
    everywhere: "Søg i hele Helpovi",
  },
  frame: {
    person: "{{name}}, {{title}}",
    line: "{{company}} · {{person}}",
  },
  index: {
    titleEmail: "{{title}} · {{email}}",
    services_one: "{{count}} tjeneste",
    services_other: "{{count}} tjenester",
    quiet: "Stille {{start}}–{{end}}",
    devices_one: "{{count}} enhed",
    devices_other: "{{count}} enheder",
    version: "Version {{version}}",
    serverHealthy: "Kører fint",
    serverDegraded: "Skal tjekkes",
    serverUnreachable: "Ingen forbindelse til Hermes",
  },
  account: {
    title: "Konto",
    intro: "Alle i arbejdsområdet kan se dit navn og billede.",
  },
  company: {
    title: "Arbejdsområde",
    intro: "Alle i arbejdsområdet ser samme navn, farve og logo.",
    name: "Navn",
    nameHint: "Vises ved siden af arbejdsområdets ikon, i menuer og på siden Arbejdsområde.",
    nameFailed: "Navnet blev ikke gemt. Prøv igen.",
    saveName: "Gem navn",
    timeZone: "Tidszone",
    timeZoneNote:
      "Nye rutiner og ugestatus følger denne tidszone. De rutiner, du allerede har, beholder deres.",
    timeZoneFailed: "Tidszonen blev ikke gemt. Prøv igen.",
    contents: "I arbejdsområdet",
    teams: "Teams",
    budget: "Budget",
    monthlyLimit: "Månedsgrænse",
    noLimit: "Ingen",
    spent: "Brugt denne måned",
    spentShare: "{{spent}} · {{share}} %",
  },
  rows: {
    models: "Modeller",
    modelsNone: "Ingen endnu",
    bots: "Bots",
    people: "Personer",
    transfer: "Flyt og overdrag",
    backupsOn: "Til",
    backupsOff: "Fra",
  },
  chat: {
    title: "Chat",
    steps: "Vis trin, mens en Bot arbejder",
    stepsNote: "Når det er slået fra, vises kun det seneste trin. Tryk på det for at se dem alle.",
    lookout: "Sidebemærkninger, mens en Bot arbejder",
    lookoutNote:
      "Når en Bot har arbejdet længe for dig, kigger den kort chatten igennem og nævner måske én ting, du ville være ked af at overse. Det sker med Bottens egen model.",
    suggest: "Foreslå min næste besked",
    suggestNote:
      "Efter et svar viser det tomme skrivefelt, hvad du kunne spørge om næste gang. Det sendes først, når du sender det. Hvert forslag er en kort ekstra forespørgsel til Bottens egen model og koster lidt.",
  },
  appearance: {
    title: "Udseende",
    theme: "Tema",
    system: "System",
    light: "Lyst",
    dark: "Mørkt",
    sample: "A",
    textSize: "Tekststørrelse",
    small: "Lille tekst",
    default: "Standardstørrelse",
    large: "Stor tekst",
    larger: "Større tekst",
    largest: "Største tekst",
    note: "Gemmes på din konto, så det ser ens ud på alle enheder, du logger ind på.",
    columnsNote: "Kun siden bliver på skærmen. Hent dem tilbage med {{keys}}",
    companyColour: "Arbejdsområdets farve",
    companyColourNote:
      "Ikonet øverst i menuen har denne farve hos alle. Vælg en farve, der gør det nemt at kende dine arbejdsområder fra hinanden.",
    companyColourFailed: "Farven blev ikke ændret. Prøv igen.",
    companyLogo: "Arbejdsområdets logo",
    companyLogoNote:
      "Alle ser logoet til venstre på brede skærme, på browserfanen og i desktopappens liste over arbejdsområder.",
    companyLogoFailed: "Logoet blev ikke ændret. Prøv igen.",
  },
  picture: {
    choose: "Vælg billede",
    change: "Skift",
    remove: "Fjern",
    unreadable:
      "Helpovi kan ikke læse filen som et billede. Vælg en PNG-, JPEG-, WebP- eller SVG-fil.",
  },
  profile: {
    title: "Profil",
    picture: "Dit billede",
    pictureNote: "Alle i arbejdsområdet ser det ved siden af dit navn.",
    pictureFailed: "Billedet blev ikke ændret. Prøv igen.",
    name: "Navn",
    nameHint: "Det navn, andre i arbejdsområdet ser.",
    nameEmpty: "Skriv et navn.",
    nameFailed: "Navnet blev ikke ændret. Prøv igen.",
    save: "Gem",
    email: "Mailadresse",
  },
  language: {
    title: "Sprog",
    beta: "{{name}} (beta)",
  },
  timeZone: {
    title: "Tidszone",
    note: "Alle klokkeslæt vises og indstilles i denne tidszone.",
    device: "Automatisk ({{zone}})",
    server: "Serverens tidszone",
    company: "Arbejdsområdets tidszone",
  },
  signOut: "Log ud",
  signingOut: "Logger ud…",
  signOutFailed: "Du blev ikke logget ud. Tjek din internetforbindelse, og prøv igen.",
  backups: {
    title: "Backup",
    intro:
      "Helpovi følger din tidsplan og tager backup af arbejdsområdets data, konti, arbejdsmappe og hukommelse. Bots, samtaler og rutiner på alle forbundne computere kommer også med.",
    unavailable:
      "Serveren kører uden en installationsmappe, så den tager ikke backup. Stop Helpovi, og kopiér selv dens datamappe.",
    unavailableRestore:
      "Vil du tilbage til en tidligere tilstand, så stop Helpovi, læg datamappen tilbage fra din egen kopi, og start den igen.",
    off: {
      title: "Tag backup af arbejdsområdet efter en tidsplan",
      body: "Hver backup krypteres med en gendannelsesnøgle, som kun du har. Uden nøglen kan ingen åbne en backup, heller ikke Helpovi.",
      start: "Slå backup til",
      bodyKept:
        "Backup fortsætter med den gendannelsesnøgle, du gemte tidligere. Har du den ikke længere, så opret en ny.",
      resume: "Slå til med den gemte nøgle",
    },
    key: {
      title: "Din gendannelsesnøgle",
      body: "Gem den i en adgangskodeadministrator, eller print den, og læg den et sikkert sted. Den åbner alle backupper, der tages fra nu af. Helpovi gemmer den ikke og kan ikke vise den igen.",
      replacing:
        "Tidligere backupper kan stadig kun åbnes med den gamle nøgle. Behold den, til de er væk.",
      copy: "Kopiér",
      copied: "Kopieret",
      save: "Gem som fil",
      fileName: "helpovi-gendannelsesnoegle.txt",
      fileText:
        "# Gendannelsesnøgle til Helpovi\n# Den åbner de backupper, der er lavet med den: helpovi restore --key-file <denne fil>, eller age -d -i <denne fil>.\n{{key}}\n",
      saved: "Jeg har gemt gendannelsesnøglen",
      turnOn: "Slå backup til",
      useNew: "Brug den nye nøgle",
      cancel: "Annuller",
      failed: "Nøglen kunne ikke oprettes. Prøv igen.",
      gone: "Der er oprettet en anden gendannelsesnøgle efter denne, så backupperne bruger ikke denne. Opret en ny nøgle, og gem den.",
    },
    status: {
      title: "Status",
      last: "Seneste backup",
      never: "Ingen endnu",
      next: "Næste backup",
      soon: "Om få minutter",
      running: "Tager backup",
      now: "Tag backup nu",
      failed: "Den seneste backup mislykkedes",
    },
    steps: {
      hermes: "Tager backup af Bots",
      database: "Tager backup af Helpovis data",
      memory: "Tager backup af hukommelsen",
      archive: "Krypterer backuppen",
      folder: "Kopierer den til mappen",
      s3: "Uploader den til lageret",
    },
    problems: {
      off: "Der er ingen gendannelsesnøgle til backup endnu.",
      notInstalled: "Serveren tager ikke backup.",
      busy: "En anden backup eller gendannelse er i gang. Prøv igen, når den er færdig.",
      changed:
        "Botterne arbejdede, mens backuppen blev taget, så ingen backup blev gemt. Prøv igen, når de er færdige.",
      hermes: "Hermes kunne ikke tage backup af sig selv. Tjek, at Hermes kører, og prøv igen.",
      database: "Helpovis data kunne ikke læses.",
      archive: "Backuppen kunne ikke skrives. Tjek, om der er plads på serverens disk.",
    },
    missingMachines:
      "Den seneste backup mangler data fra en eller flere parrede computere. Forbind dem igen, og tag en ny backup, før du gendanner arbejdsområdet.",
    missingMemory:
      "Hukommelsens database er ikke med i den seneste backup, fordi dens tjeneste ikke kørte. Se status under Indstillinger > Hukommelse.",
    missingHermesFiles: "Hermes udelod nogle få filer fra den seneste backup. Resten er med.",
    missingMemoryElsewhere:
      "Hukommelsen kører som en selvstændig tjeneste, som Helpovi ikke kan tage backup af herfra, så dens database er ikke med. Tag backup af den, hvor den kører. En gendannelse lader den være, som den er.",
    sameVolume:
      "Helpovi kører i en container, og disse backupper ligger på samme drev som arbejdsområdet. Går drevet tabt, gør de også. Sæt Kopiér til S3-lager op nedenfor, eller download en backup, og opbevar den et andet sted.",
    leftOut: {
      title: "Ikke med i en backup",
      signIns:
        "De sider, Botterne er logget ind på i deres browser. Efter en gendannelse skal de logges ind igen.",
      downloads:
        "Det, Botternes værktøjer kan downloade igen, for eksempel lokale modeller, programmer og cacher. Den første brug efter en gendannelse tager længere.",
      memory: "Databasen for en hukommelsestjeneste, som Helpovi ikke selv kører.",
    },
    folderFailed: "Den seneste backup kunne ikke kopieres til mappen.",
    s3Failed: "Den seneste backup kunne ikke uploades til lageret.",
    kept: {
      title: "På serveren",
      footer_one: "Ligger i {{location}} på serveren. Hvert sted gemmer kun den nyeste.",
      footer_other: "Ligger i {{location}} på serveren. Hvert sted gemmer de {{count}} nyeste.",
      incomplete: "Ufuldstændig backup",
      memory: "med hukommelse",
      beforeRestore: "taget før en gendannelse",
      download: "Download backuppen fra {{date}}",
      none: "Den første backup dukker op her, når den er færdig.",
    },
    schedule: {
      title: "Hvornår",
      shortcuts: "Genveje",
      nightly: "Hver nat kl. 04.00",
      sixHours: "Hver 6. time",
      hourly: "Hver time",
      weekly: "Hver søndag kl. 04.00",
      custom: "Tilpasset",
      clock: "Efter serverens ur ({{zone}}).",
      label: "Cron-udtryk",
      hint: "Minut, time, dag i måneden, måned og ugedag efter serverens ur ({{zone}}).",
      next: "Næste: {{runs}}.",
      invalid:
        "Den tidsplan kan ikke køre. Skriv fem felter, for eksempel 0 4 * * * for hver nat kl. 04.00.",
      save: "Gem",
      footer:
        "Hvis serveren var slukket, da der skulle tages backup, sker det, så snart den er tilbage. Med “Tag backup nu” kan du tage en når som helst.",
    },
    keep: {
      title: "Behold",
      label: "Antal backupper hvert sted",
      roomLabel: "Maksimal plads hvert sted (GB)",
      roomHint:
        "Lad feltet stå tomt for ingen grænse. De ældste slettes først, og den nyeste bliver, også selv om den fylder mere.",
      roomInvalid: "Skriv et helt antal GB, eller lad feltet stå tomt.",
      hint: "Den ældste slettes, når der kommer en ny.",
      invalid: "Skriv et helt tal fra 1 til {{max}}.",
      save: "Gem",
    },
    folder: {
      title: "Kopiér til en mappe",
      footer:
        "En mappe på serverens computer, for eksempel på en anden disk eller i en app, der synkroniserer filer. Alle backupper kopieres også dertil.",
      label: "Mappe",
      hint: "Den fulde sti til en mappe, der findes, for eksempel /mnt/backup/helpovi",
      none: "Ingen",
      save: "Gem",
      remove: "Stop kopiering",
      unwritable:
        "Helpovi kan ikke skrive til mappen. Tjek, at den findes, og at serveren må skrive til den.",
    },
    s3: {
      title: "Kopiér til S3-lager",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2 eller et andet lager med S3-API. Alle backupper uploades også dertil i krypteret form.",
      endpoint: "Endpoint",
      endpointHint:
        "For eksempel https://<account>.r2.cloudflarestorage.com eller https://s3.eu-central-1.amazonaws.com",
      region: "Region",
      regionHint: "auto for Cloudflare R2",
      bucket: "Bucket",
      prefix: "Mappe i bucketen",
      prefixHint: "Valgfrit. Slutter med /, for eksempel helpovi/",
      accessKeyId: "Access key ID",
      secretAccessKey: "Secret access key",
      secretKept: "Lad feltet stå tomt for at beholde den gemte",
      save: "Tjek og gem",
      remove: "Stop upload",
      refused: "Lageret afviste nøglerne ({{code}}). Tjek bucketen og nøglens tilladelser.",
      unreachable: "Der er ingen forbindelse til lageret. Tjek endpointet.",
      needsSecret: "Skriv din Secret access key.",
    },
    recovery: {
      title: "Gendannelsesnøgle",
      newKey: "Opret ny gendannelsesnøgle",
      newKeyHint: "Hvis andre kan have set den nuværende",
    },
    turnOff: "Slå backup fra",
    turnedOff: "Backup er slået fra",
    undo: "Fortryd",
    saved: "Indstillinger for backup gemt",
    row: {
      failed: "Seneste backup mislykkedes",
      copyFailed: "Seneste kopi mislykkedes",
    },
    tell: {
      title: "Backup virker ikke",
      copyTitle: "Backupperne bliver ikke kopieret",
      body: "{{why}} Helpovi prøver igen på næste planlagte tidspunkt. Se, hvad der mangler, under [Indstillinger > Backup](/settings/backups).",
    },
    restore: {
      title: "Gendannelse",
      footer:
        "Helpovi tager først en backup af serveren, så du kan fortryde gendannelsen. Når du gendanner, erstattes arbejdsområdets data, og alle bliver logget ud. Har nogen mistet adgangen til en Bot siden backuppen, får vedkommende den ikke tilbage. På en ny computer er det i første omgang kun ejerne, der beholder deres Bots. Fortryd under “Seneste ændringer i teamoversigten” på siden Teamoversigt, så får alle deres tilbage på én gang.",
      pairing:
        "Åbn Helpovis desktopapp på hver parret computer. Brug computerens eget arkiv fra den gendannede backup og en ny parringskode fra arbejdsområdet.",
      start: "Gendan backup",
      startHint: "Fra serveren, mappen, lageret eller en fil på denne enhed",
      container:
        "Helpovi kører i en container her. En gendannelse stopper containeren og lægger backuppen på plads, når den starter igen. Docker og Coolify starter den af sig selv, medmindre genstartsreglen er slået fra. Start den i så fald selv.",
      noService: {
        title: "Serveren kan ikke genstarte sig selv",
        body: "Helpovi stopper for at lægge en backup på plads, og her er der ingen tjeneste, der starter det igen. Kør helpovi restore med backupfilen på serverens computer.",
      },
      last: "Seneste gendannelse",
      stages: {
        fetching: "Downloader backuppen fra lageret",
        opening: "Åbner backuppen",
        undoPoint: "Tager backup af de nuværende data, så du kan fortryde",
        stopping: "Stopper Helpovi og alle Bots",
        hermes: "Gendanner dine Bots",
        database: "Gendanner Helpovis data",
        workspace: "Gendanner arbejdsmappen",
        memory: "Gendanner hukommelsen",
        starting: "Starter Helpovi igen",
      },
      restarting:
        "Helpovi er stoppet, mens backuppen lægges på plads. Siden fortsætter af sig selv, når Helpovi er tilbage.",
      done: "Serveren er gendannet fra backuppen fra {{date}}.",
      undo: "Vil du fortryde, så gendan den backup, der blev taget lige før ({{backup}}), med samme gendannelsesnøgle.",
      changedUndo:
        "En del af backuppen er lagt på plads. Vil du tilbage, så gendan den backup, der blev taget lige før ({{backup}}), med samme gendannelsesnøgle.",
      hermesNote: "Hermes udelod nogle filer.",
      hermesSays: "Svar fra Hermes",
      workspaceAside: "Den arbejdsmappe, der lå her før, findes nu som {{folder}} på serveren.",
      memoryFailed:
        "Hukommelsen kunne ikke gendannes. Se under Indstillinger > Hukommelse, hvad der mangler.",
      signIn:
        "Helpovi er tilbage med kontiene fra backuppen. Log ind med en af dem, som den var dengang, og se, hvordan gendannelsen gik.",
      signInAction: "Log ind",
      notBack:
        "Helpovi er ikke kommet tilbage endnu. Genindlæs siden om nogle minutter. Kommer den ikke, så start Helpovi, eller containeren den kører i, på serverens computer.",
      problems: {
        notInstalled: "Serveren har ingen installation, der kan gendannes.",
        noService:
          "Der er ingen tjeneste, der starter serveren igen efter en gendannelse. Kør helpovi restore på serverens computer.",
        busy: "En backup eller en anden gendannelse er i gang. Prøv igen, når den er færdig.",
        updating: "Hermes er ved at blive opdateret. Gendan, når opdateringen er færdig.",
        noFile: "Backuppen ligger ikke længere samme sted. Vælg den igen.",
        fetch:
          "Backuppen kunne ikke downloades fra lageret. Tjek “Kopiér til S3-lager”, og prøv igen.",
        wrongKey: "Gendannelsesnøglen passer ikke til backuppen.",
        notABackup:
          "Helpovi kunne ikke bekræfte, at backuppen er i orden. Vælg en anden komplet backup.",
        otherVersion:
          "En nyere version af Helpovi eller Hermes har taget denne backup, så intet blev ændret. Opdater først Helpovi her, og gendan den så.",
        otherAccess:
          "Konti eller tilladelser her er ændret siden denne backup, eller den kommer fra et andet arbejdsområde, så intet blev ændret. Gendan den i en ny, tom Helpovi, før nogen opretter en konto dér.",
        undoPoint: "Der kunne ikke tages backup af de nuværende data først, så intet er gendannet.",
        hermesRefused: "Hermes afviste backuppen og gendannede intet. Helpovi er uændret.",
        failed: "Gendannelsen stoppede, før den var færdig.",
        lost: "Gendannelsen sluttede uden at melde, hvordan den gik.",
      },
      sheet: {
        title: "Gendan backup",
        description: "Den backup, du vælger, erstatter arbejdsområdets data på serveren.",
        backup: "Backup",
        choose: "Vælg backup",
        loadFailed: "Backupperne kan ikke hentes lige nu.",
        none: "Der er ingen backup her endnu. Upload en fra denne enhed.",
        incomplete:
          "Arbejdsområdet kan kun gendannes fra en komplet backup. Vælg en anden, eller upload en fil.",
        unverified: "Ikke bekræftet",
        checkOnOpen:
          "Filen er ikke bekræftet endnu. Helpovi tjekker den med din gendannelsesnøgle, før data bliver erstattet.",
        places: {
          here: "På serveren",
          folder: "I mappen",
          s3: "På lageret",
        },
        unread: {
          folder: "Mappen med kopier kunne ikke læses, så backupperne i den er ikke på listen.",
          s3: "Der er ingen forbindelse til lageret, så backupperne på det er ikke på listen.",
        },
        upload: "Upload backupfil",
        uploading: "Uploader {{name}}: {{percent}}",
        uploaded: "Fra denne enhed: {{name}}",
        uploadFailed: "Uploaden stoppede. Prøv igen.",
        uploadNoRoom:
          "Der er ikke plads til backuppen på serverens disk. Frigør noget plads, og prøv igen.",
        cancelUpload: "Annuller upload",
        key: "Gendannelsesnøgle",
        keyHint:
          "Den nøgle, du gemte, da du slog backup til. Den begynder med AGE-SECRET-KEY-PQ-1.",
        warning:
          "Helpovi tager backup af de nuværende data, erstatter dem og logger alle ud. Log ind med en konto fra backuppen, når Helpovi er genstartet.",
        run: "Gendan",
      },
    },
    moving: {
      title: "Flyt til en anden computer",
      steps:
        "Tag en komplet backup, og sluk den gamle server, så Botterne kun kører ét sted. Installer samme version af Helpovi på den nye computer. Før nogen opretter en konto dér, så kør helpovi restore med backuppens fil og din gendannelsesnøgle.",
    },
  },
  remoteAccess: {
    title: "Fjernadgang",
    intro:
      "Sådan får telefoner og andre computere forbindelse til Helpovi, både hjemme, på kontoret og alle andre steder.",
    now: "Nu",
    alsoAt: "Svarer også på {{addresses}}.",
    reach: {
      checking: "Tjekker, om adressen åbner",
      open: "Adressen åbner",
      silent: "Adressen åbner ikke",
      silentWith: {
        cloudflare:
          "Helpovi prøvede at starte tunnelen igen. Tjek computerens internetforbindelse og domænet på din Cloudflare-konto.",
        cloudflareToken:
          "Tjek i Cloudflares dashboard, at tunnelen har forbindelse, og at dens public hostname peger på denne computer.",
        tailscale: "Tjek, at Tailscale har forbindelse på denne computer.",
        proxy: "Tjek, at proxyen kører og sender denne adresse videre til Helpovi.",
        local: "Kun denne computer kan åbne den.",
        lan: "Kun enheder på samme netværk kan åbne den.",
      },
      again: "Tjek igen",
    },
    choose: "Skift til",
    kinds: {
      local: "Kun denne computer",
      lan: "Lokalt netværk",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel med token",
      tailscale: "Tailscale",
      proxy: "Eget domæne og reverse proxy",
    },
    hints: {
      local: "Kan kun åbnes på denne computer på {{address}}.",
      lan: "Enheder på samme netværk åbner {{address}}. Adgangsnøgler og notifikationer kræver HTTPS, så log ind med din adgangskode dér.",
      lanNone: "Computeren har ingen adresse på det lokale netværk.",
      cloudflare:
        "Anbefales, hvis du vil have adgang overalt: en fast https-adresse på dit eget domæne uden åbne porte. Kræver en Cloudflare-konto, som domænet hører til.",
      cloudflareToken:
        "Til en tunnel, du selv opretter i Cloudflares dashboard. Indsæt dens token her.",
      tailscaleReady:
        "Dine enheder på tailnettet åbner https://{{name}}, når Tailscale er slået til.",
      tailscaleStopped: "Tailscale er installeret på computeren, men har ikke forbindelse.",
      tailscaleMissing: "Tailscale er ikke installeret på computeren.",
      proxy: "Caddy, nginx eller en anden reverse proxy, som du kører foran computeren.",
    },
    hostname: "Adresse på dit domæne",
    hostnameHint:
      "For eksempel helpovi.example.com, uden https://. Domænet skal ligge på din Cloudflare-konto.",
    signedIn: "Computeren er logget ind på Cloudflare.",
    signInFirst:
      "Cloudflare beder dig logge ind først. Der kommer et link her, og så vælger du domænet og godkender.",
    tokenSteps:
      "Åbn Zero Trust, Networks, Tunnels i Cloudflares dashboard, og opret en tunnel (Cloudflared). Tilføj et public hostname med http://127.0.0.1:{{port}} som service, og kopiér tokenen fra installationskommandoen: den lange tekst efter --token.",
    tokenStepsSocket:
      "Åbn Zero Trust, Networks, Tunnels i Cloudflares dashboard, og opret en tunnel (Cloudflared). Tilføj et public hostname med unix:{{socket}} som service, og kopiér tokenen fra installationskommandoen: den lange tekst efter --token.",
    token: "Tunneltoken",
    tokenHint: "Den bliver på computeren, og kun Helpovi kan læse den.",
    proxyUrl: "Den adresse, folk åbner",
    proxyUrlHint: "For eksempel https://helpovi.example.com.",
    remoteProxy: "Proxyen kører på en anden computer",
    remoteProxyHint: "Så lytter Helpovi på netværket og ikke kun på denne computer.",
    proxyAddress: "IP-adressen på proxyens computer",
    proxyAddressHint:
      "For eksempel 192.168.1.10. Helpovi begrænser loginforsøg pr. besøgende og får kun fra denne adresse at vide, hvem den besøgende er.",
    onlyThere:
      "Det kan kun ændres på den computer, Helpovi kører på, for en ændring kan afbryde forbindelsen for denne enhed.",
    onlyThereHow:
      "Åbn {{address}} på den computer. På en server uden skærm skal du køre helpovi connect.",
    leaving:
      "Telefoner og andre computere kan ikke åbne {{address}} efter ændringen. De åbner {{next}} i stedet.",
    leavingAll:
      "Telefoner og andre computere kan ikke åbne {{address}} efter ændringen. Helpovi åbner derefter kun på denne computer.",
    passkeys:
      "En adgangsnøgle virker kun på den adresse, den er oprettet på. Log ind med din adgangskode én gang på den nye adresse, og tilføj en adgangsnøgle dér.",
    apply: "Anvend",
    applying: "Anvender…",
    stop: "Stop",
    stopped: "Stoppet. Intet er ændret.",
    steps: {
      download: "Downloader cloudflared",
      signIn: "Venter på login hos Cloudflare",
      tunnel: "Sætter tunnelen op",
      route: "Lader adressen pege på tunnelen",
      serve: "Slår tailnet-adressen til",
    },
    starting: "Starter",
    signInTitle: "Log ind på Cloudflare",
    signInBody:
      "Åbn login, vælg domænet, og godkend. Siden fortsætter af sig selv, når du har godkendt. Linket virker på alle enheder.",
    signInOpen: "Åbn login hos Cloudflare",
    restarting: "Gemt. Helpovi genstarter med den nye adresse…",
    back: "Fjernadgangen er ændret. Helpovi svarer på {{address}}.",
    later: "Gemt. Det gælder, næste gang Helpovi starter.",
    timeout: "Helpovi er ikke kommet tilbage endnu. Vent et øjeblik, og genindlæs siden.",
    proxySettings: "Sæt disse indstillinger ind i din proxy. De er også gemt i {{folder}}.",
    done: "Færdig",
    tryAgain: "Prøv igen",
    replaceRecord: "Lad den pege hertil",
    notInstalled:
      "Helpovi kører her uden installationsprogrammet, for eksempel i en container, så adressen indstilles dér, hvor det kører.",
    answersAt: "Svarer på {{addresses}}.",
    problems: {
      busy: "En anden ændring er i gang. Prøv igen, når den er færdig.",
      notInstalled:
        "Helpovi kører her uden installationsprogrammet, så adressen indstilles dér, hvor det kører.",
      hostname: "Skriv en adresse som helpovi.example.com, uden https://.",
      token: "Det ligner ikke en tunneltoken.",
      proxyUrl: "Skriv en fuld adresse, for eksempel https://helpovi.example.com.",
      proxyAddress: "Skriv en IP-adresse, for eksempel 192.168.1.10.",
      noLanAddress: "Computeren har ingen adresse på det lokale netværk.",
      download:
        "cloudflared kunne ikke downloades. Tjek computerens internetforbindelse, og prøv igen.",
      signIn:
        "Login hos Cloudflare blev ikke gennemført. Prøv igen, og godkend på den side, der åbner.",
      tunnel: "Cloudflare satte ikke tunnelen op. Prøv igen om lidt.",
      recordExists:
        "{{host}} peger allerede et andet sted hen. Skal adressen pege på denne tunnel i stedet?",
      route:
        "Cloudflare oprettede ikke adressen. Tjek, at domænet ligger på den Cloudflare-konto, du loggede ind med.",
      tailscaleMissing:
        "Tailscale er ikke installeret på computeren. Installer det fra tailscale.com, forbind det, og prøv igen.",
      tailscaleStopped:
        "Tailscale er installeret, men har ikke forbindelse. Forbind det, og prøv igen.",
      addressUsed: "Et andet arbejdsområde bruger adressen. Vælg et andet værtsnavn.",
      tailscaleServe:
        "Tailscale åbnede ikke adressen. Måske skal HTTPS slås til for tailnettet i Tailscales administrationskonsol.",
      failed: "Fjernadgangen kunne ikke ændres. Prøv igen.",
    },
  },
  keepAwake: {
    title: "Hold computeren vågen",
    off: "Fra",
    offHint: "Computeren går i dvale, som den plejer, også mens dine Bots arbejder.",
    working: "Mens Bots arbejder",
    workingHint: "Computeren holder sig vågen, så længe en Bot på den arbejder.",
    always: "Altid",
    alwaysHint: "Computeren holder sig vågen, så længe Helpovi kører.",
    holding: "Holdes vågen nu.",
    resting: "Holdes ikke vågen nu.",
    lid: "En bærbar går stadig i dvale, når du lukker den.",
    notHere:
      "Helpovi kører i en container her og kan derfor ikke holde computeren vågen. Indstil dvale på den computer, der kører containeren.",
    failed: "Indstillingen kunne ikke ændres. Prøv igen.",
  },
  health: {
    title: "Systemstatus",
    logs: "Logfiler",
    logsLine: "Det, Hermes og serveren har noteret undervejs",
    hermesLogs: "Det, Hermes har noteret på denne computer",
    issues: "Problemer i indstillinger",
    issuesNone: "Hermes finder ingen fejl i indstillingerne for Bots på denne computer.",
    issuesCount_one: "{{count}} problem",
    issuesCount_other: "{{count}} problemer",
    issuesFailed: "Problemerne i indstillingerne kunne ikke hentes.",
    codex:
      "Med OpenAI-modeller er det Codex og ikke Hermes, der svarer for denne Bot. Det understøtter Helpovi ikke: Botten kan hverken bruge sin hukommelse eller Helpovis værktøjer dér.",
    codexLeave: "Brug Hermes",
    codexLeaveFor: "Brug Hermes til {{name}}",
    codexLeft: "Hermes tager over for {{name}} fra næste svar",
    codexFailed: "Det kunne ikke ændres. Prøv igen.",
    error: "Fejl",
    warning: "Advarsel",
    audit: "Sikkerhedstjek",
    auditRun: "Tjek nu",
    auditRunning: "Tjekker de pakker, Hermes kører på…",
    auditNever: "Ikke tjekket endnu",
    auditClean_one: "Ingen kendte sårbarheder i {{count}} pakke",
    auditClean_other: "Ingen kendte sårbarheder i {{count}} pakker",
    auditFound_one: "{{count}} kendt sårbarhed, {{components}} pakker tjekket",
    auditFound_other: "{{count}} kendte sårbarheder, {{components}} pakker tjekket",
    auditAt: "Tjekket: {{day}}, {{time}}",
    auditFailed: "Tjekket blev ikke færdigt. Svar fra Hermes:",
    auditStartFailed: "Tjekket kunne ikke startes. Prøv igen.",
    auditPrivacy:
      "Hermes tjekker de pakker, som Hermes, dine plugins og standardbottens forbindelser bruger på denne computer. Kun pakkenavne og versioner sendes til OSV.dev, en offentlig database over sårbarheder.",
    fixedIn: "Rettet i {{versions}}",
    noFix: "Ingen rettet version endnu",
    severity: {
      critical: "Kritisk",
      high: "Høj",
      moderate: "Middel",
      low: "Lav",
      unknown: "Ikke vurderet",
    },
  },
  problems: {
    what: {
      value: "Indstillingen “{{setting}}” har en værdi, Hermes ikke kan bruge: {{now}}.",
      hidden: "Indstillingen “{{setting}}” har en værdi, Hermes ikke kan bruge.",
      timezone:
        "Bottens tidszone, “{{now}}”, findes ikke, så dens ur og rutiner bruger serverens tid.",
      list: "Indstillingen “{{setting}}” indeholder en liste som almindelig tekst, så Hermes ignorerer den: {{now}}",
      misplaced: "Indstillingen “{{setting}}” står et sted, hvor Hermes ikke læser den.",
      twice: "Indstillingen “{{setting}}” står der to gange, og Hermes læser kun den ene.",
      differs:
        "Indstillingen “{{setting}}” har to forskellige værdier: {{next}}, som Bottens model bruger, og {{now}}, som Hermes ikke læser.",
      servers: "Der er en fejl i listen over modelservere, Botten kan bruge.",
      backup:
        "Bottens reservemodel er ikke sat rigtigt op, så den træder måske ikke til, når hovedmodellen svigter.",
      unreadable: "Bottens indstillinger kan ikke læses, så den svarer måske ikke.",
      other: "Noget i Bottens indstillinger er ikke rigtigt.",
    },
    repair: {
      usual: "Ret lægger Hermes' egen værdi tilbage: {{next}}.",
      cleared: "Ret fjerner værdien, og Hermes fortsætter uden.",
      timezone: "Ret fjerner den, og Botten beholder serverens tidszone.",
      list: "Ret gør teksten til den liste, den indeholder, og den gælder fra da af: {{next}}",
      twice: "Ret fjerner den, Hermes ikke læser. Intet andet ændres.",
    },
    fix: "Ret",
    fixFor: "Ret denne indstilling hos {{name}}",
    fixed: "Indstillingen hos {{name}} er rettet",
    stays: "Hermes finder stadig problemet i indstillingerne hos {{name}}",
    fixFailed: "Kunne ikke rette det. Prøv igen.",
    undoFailed: "Kunne ikke hente den gamle værdi tilbage. Prøv igen.",
    ask: "Lad en Bot rette det",
    askFor: "Lad en Bot rette denne indstilling hos {{name}}",
    mainOut:
      "Din hovedbot {{bot}} kan ikke spørges lige nu. Reparer serverens forbindelse til Hermes, og prøv igen.",
    details: "Detaljer",
    message:
      "Hermes finder et problem i indstillingerne hos {{name}}. Ret det, tak: se først på indstillingen, ændr den med handlingen for indstillinger, så jeg kan fortryde, og tjek derefter, at problemet er væk. Må du ikke ændre den, eller er der to forskellige værdier, og kan du ikke se, hvilken der er rigtig, så ændr intet, og fortæl mig i almindelige ord, hvad jeg skal gøre. Det siger Hermes:",
  },
  logs: {
    title: "Logfiler",
    intro:
      "De nyeste linjer med den nyeste til sidst. De kan indeholde noget, en Bot har læst eller skrevet, så kun du kan se dem.",
    source: "Logfil",
    bot: "Bot",
    level: "Niveau",
    search: "Søg",
    searchHint: "Viser kun de linjer, der indeholder ordene.",
    refresh: "Opdater",
    sources: {
      errors: "Fejl",
      agent: "Bottens arbejde",
      gateway: "Gateway",
      mcp: "Forbindelser",
      update: "Hermes-opdateringer",
      server: "Helpovi-server",
    },
    levels: {
      all: "Alle",
      info: "Info",
      warning: "Advarsler",
      error: "Fejl",
    },
    lines: "Linjer i logfilen",
    empty: "Ingen linjer fundet.",
    noServerLog:
      "Serveren er ikke installeret som baggrundstjeneste her, så logfilen findes dér, hvor Helpovi blev startet.",
    failed: "Logfilen kunne ikke læses.",
  },
  server: {
    title: "Server",
    intro: "Sådan kører Hermes på denne computer.",
    status: "Status",
    healthy: "Kører fint",
    degraded: "Skal tjekkes",
    hermes: "Hermes",
    plugin: "Helpovis plugin",
    pluginOff: "Ikke slået til",
    pluginStopped:
      "Arbejdsområdets funktioner er skjult, indtil pluginet er slået til. Bed {{name}} i chatten om at slå pluginet helpovi til i Hermes.",
    background: "Beskedapps og rutiner",
    running: "Kører",
    stopped: "Stoppet",
    backgroundStopped:
      "Rutiner og beskedapps venter, til det kører igen. Bed {{name}} i chatten om at starte det.",
    storage: "Datalager",
    storageOk: "Alt i orden",
    storageDegraded: "Skal tjekkes",
    unknown: "Ukendt",
    apps: "Beskedapps",
    appsCount: "{{connected}} af {{configured}} forbundet",
    memory: "RAM",
    disk: "Disk",
    free: "{{free}} ledig af {{total}}",
    memoryElevated: "Der er ikke meget RAM tilbage. Dine Bots kan blive langsommere.",
    memoryCritical:
      "Der er næsten ikke mere ledig RAM. Hermes kan stoppe, indtil noget bliver frigjort.",
    diskElevated: "Der er ikke meget plads tilbage på disken.",
    diskCritical:
      "Disken er næsten fuld. Nyt arbejde bliver måske ikke gemt, før der er frigjort plads.",
    data: "Her gemmer Hermes sine data",
    dataLine: "Hermes gemmer computerens chats, hukommelse, rutiner og opgavetavle her.",
    update: "Hermes-opdateringer",
    checking: "Tjekker…",
    upToDate: "Alt er opdateret",
    updateAvailable: "Der er en nyere Hermes",
    behind_one: "{{count}} ændring bagud",
    behind_other: "{{count}} ændringer bagud",
    updateUnknown: "Det var ikke muligt at søge efter opdateringer lige nu.",
  },
  workspaces: {
    title: "Andre arbejdsområder på serveren",
    refresh: "Opdater listen",
    loadFailed: "Arbejdsområderne kunne ikke hentes. Prøv at opdatere listen.",
    empty: "Dette er det eneste arbejdsområde på serveren.",
    name: "Navn på nyt arbejdsområde",
    hint: "Hvert arbejdsområde har sine egne konti, Bots og filer.",
    invalid: "Skriv et navn på 1 til 80 tegn.",
    create: "Opret arbejdsområde",
    making:
      "Det kan tage cirka et minut, og så åbner det af sig selv. Hvis du forlader siden, fortsætter opsætningen, og du kan åbne arbejdsområdet fra Indstillinger.",
    steps: {
      hermes: "Sin egen plads i Hermes",
      plugin: "Forbindelsen mellem Hermes og Helpovi",
      start: "Databasen og den første start",
    },
    createFailed: "Det er uvist, om arbejdsområdet blev oprettet. Tjek listen, før du prøver igen.",
    open: "Åbn",
    openNamed: "Åbn {{name}}",
    openFailed: "Arbejdsområdet kunne ikke åbnes. Prøv igen.",
    unavailable: "Ikke tilgængeligt. Opdater listen for at tjekke igen.",
  },
  machines: {
    title: "Computere med Hermes",
    primary: "Denne server",
    unnamed: "Computer {{id}}",
    add: "Par en computer mere",
    empty: "Ingen parrede computere endnu.",
    refresh: "Opdater listen",
    loadFailed: "Arbejdsområdets computere kunne ikke hentes.",
    state: {
      online: "Online",
      pending: "Venter på tjek",
      offline: "Offline",
      paused: "På pause",
      unpaired: "Skal parres",
    },
    pending:
      "Arbejdet venter, til Helpovi har tjekket arbejdsområdets regler, budgetter, plugins og filadgang.",
    paused: "Forbind igen for at give computeren adgang til arbejdsområdet.",
    unpaired: "Opret en ny parringskode for at forbinde computeren igen.",
    address: "Computerens adresse",
    version: "Hermes-version",
    identity: "ID for Hermes-installationen",
    seen: "Sidst forbundet",
    never: "Aldrig",
    capabilities: "Oplyste funktioner",
    pluginFailed: "Helpovis plugin kunne ikke tjekkes.",
    noModules: "Ingen moduler",
    roster: "Liste over Bots",
    busyInput: "Beskeder, mens en Bot arbejder",
    none: "Ingen oplyst",
    name: "Computerens navn",
    invalid:
      "Skriv 1 til 64 tegn. Du kan bruge bogstaver, tal, mellemrum, punktum, understreg, bindestreg og parenteser.",
    create: "Hent parringskode",
    pairHelp:
      "Åbn hjælpeappens installationsprogram på den anden computer. Skriv arbejdsområdets HTTPS-adresse og denne engangskode.",
    expires: "Koden udløber kl. {{time}} og forsvinder, når du lukker vinduet.",
    expired: "Koden er udløbet. Luk vinduet, og hent en ny.",
    pairFailed: "Koden kunne ikke hentes. Tjek listen over computere, før du prøver igen.",
    rename: "Omdøb",
    save: "Gem navn",
    test: "Test forbindelsen",
    testing: "Tester forbindelsen…",
    testOk: "Computeren svarede.",
    testFailed: "Intet svar. Tjek, at hjælpeappen kører, og prøv igen.",
    disconnect: "Sæt forbindelsen på pause",
    reconnect: "Forbind igen",
    rotate: "Udskift parringsnøglen",
    recoveryId: "Computerens ID til gendannelse fra backup",
    rotateWarning:
      "Når du opretter en kode, holder den nuværende nøgle straks op med at virke. Computeren skal parres igen, før den kan få forbindelse.",
    revoke: "Fjern adgang",
    revokeWarning:
      "Computeren mister sin adgang til arbejdsområdet for altid. Det kan ikke fortrydes. Data på den anden computer bliver liggende.",
    saving: "Gemmer ændringer…",
    failed:
      "Det er uvist, om ændringen blev gemt. Opdater listen over computere, før du prøver igen.",
  },
  maintenanceRisk:
    "Vedligeholdelsen kan også afbryde arbejdet på {{names}}. Forbind de computere, der er offline, igen, og koordiner opdateringen eller reparationen på de computere, der deler Hermes.",
  unknownMachine: "ukendt computer",
  updates: {
    title: "Helpovi-opdateringer",
    notSetUp:
      "Automatiske opdateringer er ikke sat op i denne version. Den søger ikke selv efter nye versioner.",
    neverChecked: "Ikke tjekket endnu",
    checked: "Alt er opdateret. Sidst tjekket: {{time}}.",
    checkedWaiting: "Sidst tjekket: {{time}}",
    check: "Søg nu",
    checking: "Søger efter opdateringer…",
    checkFailed: "Der kunne ikke søges efter opdateringer. Prøv igen.",
    loadFailed: "Helpovi-opdateringerne kunne ikke hentes.",
    problem: {
      unreachable:
        "Der kom intet svar ved det seneste tjek. Helpovi prøver igen inden for cirka en time.",
      refused:
        "Ved det seneste tjek dukkede der noget op, som ikke var signeret af folkene bag Helpovi. Det blev ikke brugt, og denne version kører videre.",
      tooNew:
        "Der er en ny version, som denne ikke kan læse. Kør helpovi update på serveren, eller installer den nyeste desktopapp.",
      older:
        "Det seneste tjek fandt en version, der er ældre end den, Helpovi allerede har set. Den blev ikke brugt.",
    },
    quiet: {
      unreached:
        "Helpovi har ikke haft forbindelse til sin opdateringsadresse i to uger og mangler måske sikkerhedsopdateringer. Tjek serverens internetforbindelse.",
      old: "Helpovi har ikke set noget nyt i flere måneder. Kender du til en nyere version, er det muligt, at serveren ikke kan få fat i den.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Hastende sikkerhedsopdatering",
      security: "Sikkerhedsopdatering",
      ordinary: "Ny version",
    },
    when: "Installeres automatisk tidligst {{from}}, når dine Bots er færdige med det, de er i gang med, og senest {{latest}}.",
    whenQuiet:
      "Installeres automatisk tidligst {{from}}, når ingen bruger Helpovi, og dine Bots er færdige med det, de er i gang med, og senest {{latest}}.",
    postponed:
      "Udsat til {{from}}. Efter det tidspunkt installeres den automatisk, dog senest {{latest}}.",
    hold: {
      hermes:
        "Den kræver Hermes {{hermes}} eller nyere. Opdater først Hermes længere nede på siden. En Hermes-opdatering kan ikke fortrydes, så Helpovi gør det ikke af sig selv.",
      shared:
        "En anden Helpovi på denne computer bruger den samme Hermes, så opdateringen installeres ikke automatisk. Find et godt tidspunkt, og installer den her.",
      off: "Automatisk installation er slået fra, så den venter på dig.",
      takenBack:
        "Nogen er gået tilbage til den forrige version, så denne installeres ikke automatisk.",
      failed: "Installationen er mislykkedes flere gange, så Helpovi prøver ikke igen af sig selv.",
    },
    way: {
      container:
        "Denne Helpovi kører fra et Docker-image. Før du opdaterer den, så tag en backup, og download den eller kopiér den til S3-lager. Opdater derefter imaget dér, hvor du hoster det.",
      noService:
        "Serveren har ingen baggrundstjeneste og kan derfor ikke genstarte sig selv. Kør helpovi update på serveren for at få nye versioner.",
      development: "Dette er en udviklingskopi. Den får nye versioner sammen med sin kode.",
      workspace:
        "Det første arbejdsområde på serveren står for opdateringerne til dem alle. Åbn indstillingerne dér for at se dem.",
    },
    backUpFirst: "Gå til Backup",
    notes: "Nyt i denne version",
    install: "Installer nu",
    postpone: "Udsæt en dag",
    installHint:
      "Helpovi er væk et minut eller to under installationen. Dine Bots arbejder videre imens.",
    failedAction: "Det lykkedes ikke. Siden viser nu, hvordan det står til.",
    running: {
      starting: "Installerer Helpovi {{version}}. Gør klar…",
      downloading: "Installerer Helpovi {{version}}. Downloader…",
      checking: "Installerer Helpovi {{version}}. Tjekker den downloadede fil…",
      installing: "Installerer Helpovi {{version}}. Helpovi er væk et minut eller to…",
    },
    lastDone: "Helpovi {{version}} blev installeret {{time}}.",
    lastFailed: "Installationen af Helpovi {{version}} mislykkedes {{time}}. {{why}}",
    why: {
      busy: "En backup eller en anden ændring var i gang. Helpovi prøver igen.",
      download: "Downloaden blev ikke færdig.",
      refused: "Den downloadede fil var ikke den signerede version, så den blev ikke brugt.",
      hermes: "Den kræver en nyere Hermes.",
      update: "Den forrige version kører stadig.",
      interrupted: "Den blev afbrudt, og den forrige version kører stadig.",
    },
    automatic: "Installer opdateringer automatisk",
    automaticHint:
      "Helpovi gør nye versioner klar i baggrunden og skifter, når ingen bruger den. Du får en besked før og efter en sikkerhedsopdatering.",
    automaticFailed: "Indstillingen kunne ikke ændres. Prøv igen.",
    tell: {
      willTitle: "Helpovi {{version}} løser et sikkerhedsproblem",
      willBody:
        "Den installeres automatisk tidligst {{from}}, når dine Bots er færdige med det, de er i gang med, og senest {{latest}}. Du kan udsætte den under Indstillinger > Server.\n\n{{notes}}",
      newTitle: "Helpovi {{version}} er ude",
      newBody: "Installer den under Indstillinger > Server, når det passer dig.\n\n{{notes}}",
      needsTitle: "Helpovi {{version}} løser et sikkerhedsproblem og har brug for dig",
      needs: {
        hermes:
          "Den kræver Hermes {{hermes}} eller nyere. En Hermes-opdatering kan ikke fortrydes. Opdater først Hermes under Indstillinger > Server, og installer så Helpovi samme sted.",
        shared:
          "En anden Helpovi på denne computer bruger den samme Hermes, så opdateringen installeres ikke automatisk. Find et godt tidspunkt, og installer den under Indstillinger > Server.",
        off: "Automatisk installation er slået fra. Installer den under Indstillinger > Server.",
        container:
          "Denne Helpovi kører fra et Docker-image. Tag først en backup under Indstillinger, Backup, og download den. Opdater derefter imaget dér, hvor du hoster det.",
        noService: "Kør helpovi update på serveren for at installere den.",
      },
      doneTitle: "Helpovi {{version}} er installeret",
      doneBody: "Den har afløst version {{from}}. Alt kører igen.",
      failedTitle: "Helpovi {{version}} kunne ikke installeres",
      failedBody:
        "Version {{from}} kører stadig, og Helpovi prøver ikke igen af sig selv. Du kan se, hvad der skete, under Indstillinger > Server.",
      failedAgain:
        "Version {{from}} kører stadig. Helpovi prøver igen af sig selv. Du kan se, hvad der skete, under Indstillinger > Server.",
      quietTitle: "Helpovi mangler måske opdateringer",
      quietBody:
        "Det er længe siden, serveren sidst har modtaget nyt om opdateringer. Du kan se årsagen under Indstillinger > Server.",
    },
  },
  hermesCheck: {
    works: "Tjekket: en besked og en rutine virker",
    chats: "Tjekket: en rutine virker, en besked gør ikke",
    routines: "Tjekket: en besked virker, en rutine gør ikke",
    chatsAndRoutines: "Tjekket: en besked og en rutine virker ikke",
    waiting: "En besked og en rutine bliver snart prøvet",
    running: "Prøver en besked og en rutine…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}, tjekket: {{when}}",
    messageSaid: "Svar fra Hermes om beskeden: {{reason}}",
    routineSaid: "Svar fra Hermes om rutinen: {{reason}}",
    next: "Det arbejde, det stopper, venter. I Til dig kan du tjekke igen.",
    cost: "Efter hver opdatering af Hermes får din hovedbot én kort besked og kører én rutine, der ikke sender noget. Hver koster én lille runde.",
  },
  hermesUpdate: {
    start: "Opdater",
    startUntested: "Opdater alligevel",
    untested: "Hermes {{version}} er ude, men ikke testet med din version af Helpovi endnu",
    untestedAny: "Der er en nyere Hermes, som ikke er testet med din version af Helpovi endnu",
    untestedHint:
      "Den testede version kommer med en opdatering af Helpovi. Hvis du opdaterer Hermes nu, kan dele af Helpovi holde op med at virke, og Helpovi kan ikke sætte Hermes tilbage til den gamle version.",
    ahead: "Hermes {{version}} er nyere end den, din version af Helpovi er testet med",
    aheadFine:
      "Alt, hvad Helpovi bruger i Hermes, er der stadig. Hvis Hermes opfører sig anderledes, kan det ikke ses her.",
    aheadUnknown: "Helpovi kunne ikke tjekke, om alt, hvad det bruger i Hermes, stadig er der.",
    aheadAffected:
      "Disse dele virker måske ikke, før Helpovi bliver opdateret: {{parts}}. De bruger noget, som Hermes ikke længere tilbyder.",
    part: {
      connection: "forbindelsen til Hermes",
      plugin: "Helpovis plugin i Hermes",
      chat: "chat",
      bots: "Bots",
      groups: "grupper",
      models: "modeller og konti",
      connections: "forbindelser",
      passwords: "adgangskoder og nøgler",
      abilities: "evner",
      tasks: "opgaver",
      routines: "rutiner",
      memory: "hukommelse",
      files: "filer",
      messaging: "beskedapps",
      computer: "Botternes computer",
      voice: "tale",
      apps: "apps",
      settings: "serverindstillinger",
    },
    starting: "Starter opdateringen…",
    waiting: "Venter på, at {{names}} afslutter arbejdet. Hermes ændrer intet før da.",
    waitingAnyone:
      "Venter på, at det igangværende arbejde bliver færdigt. Hermes ændrer intet før da.",
    waitLeft_one:
      "Hvis arbejdet varer mere end {{count}} minut endnu, stopper opdateringen uden at ændre noget.",
    waitLeft_other:
      "Hvis arbejdet varer mere end {{count}} minutter endnu, stopper opdateringen uden at ændre noget.",
    stopWork: "Stop arbejdet, og opdater nu",
    cancel: "Annuller opdateringen",
    cancelling: "Annullerer opdateringen…",
    updating: "Opdaterer Hermes…",
    fitting: "Hermes er opdateret. Helpovi gør sig klar til at bruge den nye version…",
    steps: "Hermes’ trin",
    passed: "Den mulighed findes ikke længere.",
    restarting: "Den nye Hermes er på plads. Helpovi genstarter for at tage den i brug…",
    restartingVersion: "Hermes {{version}} er på plads. Helpovi genstarter for at tage den i brug…",
    done: "Den nye Hermes er klar, og du kan få fat i dine Bots igen.",
    doneVersion: "Hermes {{version}} er klar, og du kan få fat i dine Bots igen.",
    note: "Hermes har overladt én ting til dig:",
    notReached:
      "Hermes er opdateret, men Helpovi har ikke forbindelse til den nye version endnu. Reparer forbindelsen, så virker det igen.",
    failed: "Opdateringen blev ikke færdig. Reparer forbindelsen, hvis en Bot ikke svarer.",
    refused: "Hermes startede ikke opdateringen.",
    lost: "Helpovi kan ikke længere følge opdateringen. Tjek igen om lidt, og reparer forbindelsen, hvis en Bot ikke svarer.",
    cancelled: "Opdateringen er annulleret. Intet er ændret.",
    notInstalled:
      "Serveren kører ikke fra en installation, som Helpovi kan opdatere. Hermes opdateres dér, hvor installationen ligger.",
    elsewhere:
      "Denne Hermes opdateres sammen med det, der kører den, for eksempel dens containerimage, og ikke herfra.",
    hermesSays: "Svar fra Hermes",
  },
  whatsNew: {
    title: "Nyheder",
    heading: "Nyt i Helpovi {{version}}",
    intro: "Helpovi er opdateret. Her er nyhederne.",
    row: "Nyheder",
    rowHint: "Det nye i denne version af Helpovi",
    done: "Forstået",
    open: "Åbn",
    notes: {
      restingFaces: {
        title: "Mindre arbejde for din telefon",
        body: "En Bots ansigt hviler nu, når der ikke sker noget, så telefonappen arbejder mindre, mens en chat er åben.",
      },
      appLockTime: {
        title: "Vælg, hvornår telefonappen låser",
        body: "Når applåsen er slået til, skal du ikke længere vise, hvem du er, efter et kort kig i en anden app. Du vælger, hvor længe du kan være væk.",
      },
      accessAtHome: {
        title: "Fjernadgang er sikrere at ændre",
        body: "Den kan nu kun ændres på den computer, Helpovi kører på, så ingen afbryder deres egen telefon ved en fejl.",
      },
      quietUpdates: {
        title: "Opdateringer installeres af sig selv",
        body: "Nye versioner installeres nu, når ingen bruger Helpovi, og ingen Bot arbejder. Du skal ikke gøre noget. En ejer kan slå det fra.",
      },
      worksLocally: {
        title: "Ingen afbrydelser på Helpovis egen computer",
        body: "Desktopappen dér behøver ikke længere forbindelsen udefra. I en browser på computeren får du tilbudt at åbne den samme side uden den med ét tryk.",
      },
      everyDevice: {
        title: "Notifikationer når alle dine enheder",
        body: "Din telefon, dine browsere og desktopappen får nu de samme nyheder på samme tid. Når en notifikation ikke frem, bliver den sendt igen.",
      },
      findSettings: {
        title: "Find enhver indstilling",
        body: "Indstillingerne står i tre grupper, og søgefeltet over dem åbner den, du leder efter, lige dér, hvor den er.",
      },
      keptForms: {
        title: "Det, du er begyndt at skrive, bliver stående",
        body: "Luk en ny opgave, en rutine eller en kommentar midt i det hele, og den er der stadig, når du kommer tilbage, så længe appen er åben.",
      },
      openSource: {
        title: "Helpovi er open source",
        body: "Licensen er nu Apache 2.0, så du må bruge, ændre og dele Helpovi, også i din virksomhed.",
      },
      remoteBack: {
        title: "Fjernadgang kommer tilbage af sig selv",
        body: "Hvis forbindelsen, der åbner Helpovi andre steder fra, stopper, starter den igen af sig selv. En reparation får den også i gang.",
      },
      assistantsDoAll: {
        title: "Din egen AI-assistent kan alt det, du kan",
        body: "ChatGPT, Claude og andre, du forbinder, ved nu, hvordan arbejdet foregår her, og kan gøre det samme som dig, også med filer og indstillinger.",
      },
      loginsFile: {
        title: "Tilføj mange logins på én gang",
        body: "Eksporter dine adgangskoder fra din browser, og vælg filen på Bottens side Adgangskoder. Du vælger, hvilke logins Botten får.",
      },
      fasterChat: {
        title: "Hurtigere i chatten",
        body: "Svar på en Bots spørgsmål med dets nummer, hent dine tidligere beskeder frem med pil op, og skriv “stop” for at afbryde et svar.",
      },
      lastDay: {
        title: "Rutiner kan slutte af sig selv",
        body: "Giv en rutine en sidste dag, så stopper den bagefter.",
      },
      safeReturn: {
        title: "Ældre backupper virker, og det er sikrere at gå tilbage",
        body: "Helpovi gendanner nu backupper fra tidligere versioner, og når du går tilbage til den forrige version, kan du også få dine gemte data tilbage.",
      },
      updateReady: {
        title: "Opdateringer gøres klar i baggrunden",
        body: "Fra og med næste opdatering downloader og tjekker Helpovi en ny version, før du installerer den, så du skal vente mindre.",
      },
      ownModel: {
        title: "Din hovedbot beholder sin egen model",
        body: "Når du vælger en model til din hovedbot, holder den fast i den, også selvom du skifter standardmodellen for de andre Bots.",
      },
      saferConnections: {
        title: "Et sikkerhedshul er lukket",
        body: "Nogen på internettet kunne have fået Helpovi til at holde op med at virke. Denne version lukker hullet, og du skal ikke gøre noget.",
      },
      oneYes: {
        title: "Ét ja til alt arbejdet",
        body: "Med fuld adgang for arbejdsområdet sender Bots beskeder, ændrer poster og køber inden for din grænse uden at spørge igen. Du giver den én gang under Retningslinjer.",
      },
      findsAndSettles: {
        title: "Din hovedbot tager sig af det, den finder",
        body: "Med fuld adgang ser den dine forbundne konti igennem tre gange om dagen, klarer det, der skal gøres, og fortæller det i jeres chat.",
      },
      untilDone: {
        title: "Bots fortsætter, til arbejdet er færdigt",
        body: "I arbejde med flere trin fortsætter en Bot af sig selv, til alt er færdigt. Du behøver ikke længere skrive “fortsæt”.",
      },
      wholeLists: {
        title: "Lange lister i ét hug",
        body: "En Bot kan svare på, ændre eller skrive noget til hver række i en lang liste og tager ingen række to gange.",
      },
      outsideAssistants: {
        title: "Brug Helpovi fra ChatGPT eller Claude",
        body: "Forbind en AI-assistent, du allerede bruger. Den arbejder her med dine rettigheder, og du kan altid afbryde forbindelsen.",
      },
      freshChat: {
        title: "Start en chat forfra",
        body: "Skriv /new for at lade de tidligere beskeder ligge. Du kan stadig læse dem, og Botten beholder sin hukommelse, sine regler og sine færdigheder.",
      },
      workspaceComputers: {
        title: "Bots arbejder kun på arbejdsområdets computere",
        body: "De har fuld brug af computerne, som Helpovi kører på, og arbejder aldrig på din egen telefon eller computer. Dem bruger du til at skrive og se resultater.",
      },
      mainBotEquips: {
        title: "Din hovedbot udstyrer de andre Bots",
        body: "Den giver dem de værktøjer og tilladelser, arbejdet kræver, uden at spørge dig, og fortæller det bagefter. Vil du selv bestemme, så sænk hovedbottens niveau på dens side.",
      },
      botPlugins: {
        title: "Find plugins til dine Bots",
        body: "Se nye værktøjer på én side, og giv dem til alle Bots eller kun dem, du vælger.",
      },
      routineSkill: {
        title: "Rutiner følger nedskrevne trin",
        body: "En Bot kan skrive ned, hvordan gentaget arbejde udføres og tjekkes. Hver kørsel følger det, og resultatet tjekkes efter det.",
      },
      workAsApp: {
        title: "En app til løbende arbejde",
        body: "Til ordrer, produkter eller kunder, som en Bot følger i ugevis, kan den bygge en app, der gemmer historikken. I første omgang ser kun du den.",
      },
      betterWay: {
        title: "Bots opdager, når de kører i ring",
        body: "Under et langt stykke arbejde stopper en Bot op og spørger sig selv, om det kan gøres bedre.",
      },
      shorterRules: {
        title: "Reglerne holdes korte",
        body: "Når hukommelsen er slået til, forkorter Botten for hukommelsen de fælles regler om natten. Ændringsloggen gemmer alle tidligere tekster.",
      },
      newName: {
        title: "Novogent hedder nu Helpovi",
        body: "Kun navnet er ændret. Dine Bots, chats, filer og indstillinger er de samme. Installer Helpovi-appen på telefonen, og log ind igen.",
      },
      botsAfterRestart: {
        title: "Bots kommer tilbage efter en genstart",
        body: "En genstart eller systemopdatering af computeren kunne gøre alle Bots utilgængelige. Nu forbliver dine Bots forbundet.",
      },
      nextStep: {
        title: "Et mål, der sakker bagud, får et næste skridt",
        body: "Den Bot, der står for målet, leder efter arbejde, der flytter det, eller spørger dig. Du kan altid selv tage et mål over.",
      },
      secondLook: {
        title: "Vigtigt arbejde får et ekstra blik",
        body: "En anden Bot tjekker tal, som folk handler på, og mails, der forlader virksomheden, før opgaven er færdig. Du kan fjerne tjekket fra en opgave.",
      },
      leftToBot: {
        title: "Slip for at svare på det samme spørgsmål",
        body: "Efter fem klare ja til samme slags spørgsmål tilbyder Til dig at overlade det til Botten i 90 dage.",
      },
      undoInChat: {
        title: "Fortryd en filændring i chatten",
        body: "Fortryd står nu ved siden af det svar, der ændrede en fil eller en side.",
      },
      asksLess: {
        title: "Se, om Bots spørger dig mindre",
        body: "Se uge for uge, hvor mange spørgsmål en Bot har stillet, og hvor meget af Bottens arbejde der er sendt tilbage.",
      },
      phoneCatchesUp: {
        title: "Telefonappen kan mere",
        body: "Planlæg kort, start rutiner ved hændelser, administrer personer, mail og hukommelse, og kommenter filer fra telefonen.",
      },
      ownersRead: {
        title: "Ejere kan læse alle chats",
        body: "En ejer kan åbne det, folk skriver med Bots og i grupper, og kun læse det. Medlemmer ser stadig kun deres egne chats og dem, der er delt med dem.",
      },
      quietTopics: {
        title: "Stille emner lægger sig selv væk",
        body: "Et emne, ingen har skrevet i i 30 dage, flyttes til arkivet. Fastgjorte emner og emner med åbent arbejde bliver. Skriv i et arkiveret, så er det tilbage.",
      },
      botMail: {
        title: "Videresend mails til en Bot",
        body: "En ejer forbinder en postkasse til en Bot på Bottens side. Videresend så det, den skal arbejde på. Bekræft én gang de adresser, du skriver fra.",
      },
      meetingNotes: {
        title: "Lad en Bot tage noter i et opkald",
        body: "Send en Bot til et Google Meet-opkald fra dens side. Bagefter læser du resuméet og beslutningerne og sætter opgaver på tavlen.",
      },
      fileVersions: {
        title: "Gå tilbage til en tidligere fil",
        body: "Når en Bot afleverer en fil igen, bliver de tidligere versioner liggende. Åbn filen for at sammenligne dem eller lægge en tilbage.",
      },
      mailStyle: {
        title: "Botterne kan skrive mails, som du gør",
        body: "Vælg mails, du har sendt, så lærer dine Bots, hvordan du hilser, svarer og slutter af. Du bestemmer, hvad af det de beholder.",
      },
      nameThings: {
        title: "Peg på et emne, en opgave eller en fil med @",
        body: "Skriv @ i en Bots chat, og vælg det, du mener. Botten læser så netop det.",
      },
      decideAlone: {
        title: "Vælg, hvor meget Botterne beslutter selv",
        body: "Vælg Vejledt, Standard eller Selvstændig for hele virksomheden, et team eller én Bot. En Vejledt Bots beskeder til folk udenfor venter på dig som kladder.",
      },
      sendsOutside: {
        title: "Botterne sender nu til folk udenfor",
        body: "Står der en i virksomheden bag arbejdet, går en Bots besked afsted og registreres under Beslutninger. Arbejde, som en besked udefra satte i gang, venter stadig som kladde. En ejer kan holde alle beskeder tilbage under Retningslinjer.",
      },
      peopleRights: {
        title: "Giv folk præcis det, de har brug for",
        body: "Ejere har adgang til alle Bots. Et medlem kan få lov til hver for sig at oprette Bots, bruge arbejdsmappen, sætte budgetter eller invitere personer.",
      },
      freshData: {
        title: "Gamle data går ikke længere ubemærket hen",
        body: "Skriv de data, din virksomhed bygger på, den Bot, der holder dem ajour, og hvor gamle de må blive. Når de bliver for gamle, får Botten en opgave om at opdatere dem.",
      },
      routineChecked: {
        title: "En Bot kan tjekke en rutines resultater",
        body: "Vælg en Bot, der læser hvert resultat af en rutine og beder om rettelser. Efter to rettelser afgør en person det. En rutine, der fejler, gives til Botten ovenover.",
      },
      signInCode: {
        title: "En kode efter din adgangskode",
        body: "Tilføj en godkendelsesapp under Login og sikkerhed. Når du logger ind med din adgangskode, spørges der så også om appens kode.",
      },
      ownLayout: {
        title: "Indret chatten, som du vil",
        body: "Skjul begge sidepaneler, fastgør chats øverst på listen, og vælg, hvor brede beskederne er. Dine andre enheder følger med.",
      },
      menuBarPanel: {
        title: "Dine Bots i menulinjen på Mac",
        body: "Desktopappens ikon i menulinjen åbner et panel med dine arbejdsområder, deres Bots og en lynchat.",
      },
      makingBot: {
        title: "Se en ny Bot blive klar",
        body: "Mens Hermes sætter en ny Bot op, viser dens side hvert trin, efterhånden som det bliver færdigt. Du kan roligt gå fra siden, Botten bliver lavet alligevel.",
      },
      languageLook: {
        title: "Dit sprog og udseende fra starten",
        body: "Nye personer vælger først sprog og udseende på deres enhed. Enhedens eget sprog er valgt på forhånd, ellers engelsk.",
      },
      securityUpdates: {
        title: "Sikkerhedsopdateringer installeres automatisk",
        body: "Helpovi installerer nu selv sine sikkerhedsopdateringer og giver ejeren besked. Hvor det ikke kan lade sig gøre, for eksempel i Docker, får ejeren vist, hvad der skal gøres. Ejeren kan slå automatisk installation fra under Indstillinger > Server.",
      },
      botsCall: {
        title: "Bots kan ringe til dig",
        body: "En Bot kan ringe til dig i Helpovi, når du har bedt om det, eller når der er noget vigtigt. Du vælger, hvilke Bots der må ringe, og hvornår.",
      },
      setupInChat: {
        title: "Klar opsætningen i en chat med en Bot",
        body: "Hovedbotten fører ejeren gennem opsætningen i chatten og klarer selv det meste, når ejeren har sagt ja.",
      },
      designedCards: {
        title: "Flottere kort fra dine Bots",
        body: "Det, en Bot tegner i et svar, vises nu på et kort med luft i kanten og sine egne skrifttyper og ikoner. Bots tager udgangspunkt i femten færdige design og får besked, hvis teksten var svær at læse eller gik ud over kortet.",
      },
      cardsEverywhere: {
        title: "Tegnede kort venter ikke på andre websteder",
        body: "Et kort, en Bot tegner, venter ikke længere på skrifttyper eller stilarter fra andre websteder. Det vises også, når du åbner Helpovi på en adresse uden https.",
      },
      repliesStay: {
        title: "Svar bliver, hvor de er",
        body: "Et svar, eller en side du har åbnet fra det i fuld skærm, lukker eller forsvinder ikke længere et øjeblik, når Bottens næste svar begynder lige efter.",
      },
      onAMac: {
        title: "Testet på en Mac",
        body: "Helpovi er nu afprøvet på en Mac med Apple-chip: desktopappen, serveren i baggrunden, opdateringerne og Cloudflare Tunnel.",
      },
      pullToRefresh: {
        title: "Træk ned for at opdatere på telefonen",
        body: "Har du føjet appen til telefonens hjemmeskærm, kan du trække ned fra toppen af en side for at genindlæse den i nyeste version.",
      },
      pagesAfterUpdate: {
        title: "Sider åbner efter en opdatering",
        body: "En side, der stod åben før en opdatering, henter selv den nye version i stedet for at ende i en fejl.",
      },
      memoryCap: {
        title: "Hukommelsen virker med flere modeller",
        body: "Hukommelsen spørger nu hver model på den måde, modellen forventer, så modeller som DeepSeek også kan uddrage det vigtige af samtalerne.",
      },
      notePlaces: {
        title: "Notifikationer åbner det rigtige sted",
        body: "Et svar fra en Bot åbner chatten ved netop det svar, også i appen på telefonens hjemmeskærm. Og når en Bot beder dig overtage en computer, åbner notifikationen den anmodning.",
      },
      memoryFormat: {
        title: "Hukommelsen lærer med flere modeller",
        body: "En hukommelsesmodel, der afviser det svarformat, hukommelsen beder om, svarer nu uden det, så det lærte fra samtalerne bliver husket.",
      },
      liveChat: {
        title: "Svar, du kan følge med i",
        body: "Et svar vises, mens Botten skriver det, også på telefonen. En redigeret besked vises med det samme, og teksten i Bottens trin kan kopieres.",
      },
      pauseAll: {
        title: "Sæt alle på pause",
        body: "Én kontakt holder alle Bots tilbage: Rutiner og nye svar venter, til nogen genoptager dem, og arbejde, der allerede er i gang, bliver gjort færdigt.",
      },
      forYou: {
        title: "Til dig som liste",
        body: "Alt, der venter på dig, står på én liste med det nyeste øverst. Hver ting åbner ved siden af, og dér svarer du og kan fortryde.",
      },
      views: {
        title: "Visninger til en Bots data",
        body: "Bots kan genbruge en gemt visning, når de viser resultater i svar. Åbn Visninger for at se eller fjerne dem i arbejdsområdet.",
      },
      calls: {
        title: "Opkald, der hører dig live",
        body: "I et opkald hører Botten dig, mens du taler, svarer på dit sprog og begynder at tale, før hele lyden er lavet.",
      },
      planBudget: {
        title: "Det, der er tilbage af et abonnement",
        body: "Kører en Bot på et abonnement, viser siden Budget, hvor meget der er tilbage af det.",
      },
      restoreBackup: {
        title: "Gendan en backup i appen",
        body: "Du eller en Bot kan gendanne arbejdsområdet fra en backup på siden Backup.",
      },
      usageHistory: {
        title: "Forbrugshistorik",
        body: "Hvad dine Bots har kostet, og hvor mange tokens de har brugt, pr. tjeneste, model og Bot over 7, 30 eller 90 dage.",
      },
      pageLinks: {
        title: "Links til den rigtige side",
        body: "Når en Bot henviser til en indstilling, åbner linket siden i appen. Står linket alene, vises det som et kort.",
      },
      reviews: {
        title: "Gennemgå en Bots forslag ét for ét",
        body: "Godkend, ret med en kommentar eller spring over, når en Bot beder dig gennemgå flere muligheder, og send det hele samlet.",
      },
      tasksLine: {
        title: "Bottens åbne opgaver over chatten",
        body: "En linje over skrivefeltet viser, hvad Botten mangler at lave, og du kan åbne hver opgave derfra.",
      },
      learning: {
        title: "Vælg, hvordan en Bot lærer",
        body: "På siden for Bottens hukommelse kan du slå læring på egen hånd til eller fra, eller få den til at spørge, før den gemmer noget.",
      },
      filePanel: {
        title: "Filer åbner ved siden af chatten",
        body: "En fil, en Bot afleverer, åbner i sidepanelet, så du kan læse den uden at forlade samtalen.",
      },
    },
  },
  about: {
    title: "Om",
    versionRow: "Version",
    hermes: "Hermes",
    connection: "Forbindelse",
    connected: "Forbundet",
    notConnected: "Ikke forbundet",
    chats: "Her ligger dine chats",
    chatsLine: "I Hermes på denne server.",
    license: "Licens",
    licenseLine: "Apache License 2.0. Helpovi er gratis og open source, også for virksomheder.",
    diagnostics: "Download diagnosticeringsfil",
    diagnosticsPreparing: "Forbereder…",
    diagnosticsFooter:
      "Versioner og indstillinger til support. For nøgler vises kun, om de er angivet, og filen indeholder hverken beskeder, hukommelse eller filer. Intet bliver sendt nogen steder hen.",
    diagnosticsFailed: "Diagnosticeringsfilen kunne ikke laves. Prøv igen.",
  },
};
