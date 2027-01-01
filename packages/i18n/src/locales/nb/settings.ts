import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "Innstillinger",
  loadError: "Får ikke kontakt med serveren akkurat nå. Sjekk at den kjører, og prøv igjen.",
  hermesOffline: "Får ikke kontakt med Hermes akkurat nå. Sjekk at Hermes kjører, og prøv igjen.",
  repair: {
    intro:
      "Reparasjonen finner Hermes igjen, oppdaterer gateway-tjenesten og sjekker tilkoblingen. Dataene i arbeidsområdet blir ikke endret.",
    start: "Reparer tilkoblingen",
    running: "Reparerer…",
    reason: "Dette sier Hermes",
    done: "Reparert. Helpovi har kontakt med Hermes igjen.",
    restarting: "Reparert. Helpovi starter på nytt for å bruke tilkoblingen…",
    notDone: "Helpovi får fortsatt ikke kontakt med Hermes. De siste trinnene over viser hvorfor.",
    failed: "Reparasjonen stoppet før den var ferdig. Prøv igjen.",
    notInstalled: "Denne serveren kjører ikke fra en installasjon Helpovi kan reparere.",
  },
  readOnly: "Bare en eier kan endre dette.",
  mainBot: {
    fallback: "Hovedboten din",
  },
  sections: {
    label: "Deler av innstillingene",
    setup: "Oppsett",
    account: "Konto",
    company: "Arbeidsområde",
    models: "Modeller",
    notifications: "Varsler",
    security: "Sikkerhet",
    assistants: "KI-assistenter",
    remoteAccess: "Fjerntilgang",
    backups: "Sikkerhetskopiering",
    memory: "Minne",
    server: "Server",
    changes: "Endringslogg",
    deleted: "Slettet",
    about: "Om",
  },
  groups: {
    you: "Du",
    workspace: "Arbeidsområde og Boter",
    server: "Server og tilgang",
  },
  search: {
    label: "Søk i innstillinger",
    results: "Treff i innstillingene",
    found_one: "Fant {{count}} innstilling",
    found_other: "Fant {{count}} innstillinger",
    none: "Ingen treff blant innstillingene. Prøv et annet ord.",
    everywhere: "Søk i hele Helpovi",
  },
  frame: {
    person: "{{name}}, {{title}}",
    line: "{{company}} · {{person}}",
  },
  index: {
    titleEmail: "{{title}} · {{email}}",
    services_one: "{{count}} tjeneste",
    services_other: "{{count}} tjenester",
    quiet: "Stilletid {{start}}–{{end}}",
    devices_one: "{{count}} enhet",
    devices_other: "{{count}} enheter",
    version: "Versjon {{version}}",
    serverHealthy: "Alt fungerer",
    serverDegraded: "Bør sjekkes",
    serverUnreachable: "Får ikke kontakt med Hermes",
  },
  account: {
    title: "Konto",
    intro: "Alle i arbeidsområdet ser navnet og bildet ditt.",
  },
  company: {
    title: "Arbeidsområde",
    intro: "Alle i arbeidsområdet ser samme navn, farge og logo.",
    name: "Navn",
    nameHint: "Vises ved siden av ikonet for arbeidsområdet, i menyer og på siden Arbeidsområde.",
    nameFailed: "Navnet ble ikke lagret. Prøv igjen.",
    saveName: "Lagre navnet",
    timeZone: "Tidssone",
    timeZoneNote:
      "Nye rutiner og ukesrapporter følger denne tidssonen. Rutiner du allerede har, beholder sin.",
    timeZoneFailed: "Tidssonen ble ikke lagret. Prøv igjen.",
    contents: "I dette arbeidsområdet",
    teams: "Team",
    budget: "Budsjett",
    monthlyLimit: "Månedsgrense",
    noLimit: "Ingen",
    spent: "Brukt denne måneden",
    spentShare: "{{spent}} · {{share}} %",
  },
  rows: {
    models: "Modeller",
    modelsNone: "Ingen ennå",
    bots: "Boter",
    people: "Personer",
    transfer: "Flytt og overfør",
    backupsOn: "På",
    backupsOff: "Av",
  },
  chat: {
    title: "Chat",
    steps: "Vis trinnene mens en Bot jobber",
    stepsNote: "Når dette er av, vises bare det siste trinnet. Trykk på det for å se alle.",
    lookout: "Vis sidebemerkninger mens en Bot jobber",
    lookoutNote:
      "Når en Bot har jobbet lenge for deg, sjekkes chatten raskt, og du kan få beskjed om én ting du ikke bør gå glipp av. Sjekken bruker Botens egen modell.",
    suggest: "Foreslå neste melding for meg",
    suggestNote:
      "Etter et svar viser det tomme skrivefeltet hva du kan spørre om videre. Det sendes først når du sender det. Hvert forslag er enda en kort forespørsel til Botens egen modell, som koster litt.",
  },
  appearance: {
    title: "Utseende",
    theme: "Tema",
    system: "System",
    light: "Lyst",
    dark: "Mørkt",
    sample: "A",
    textSize: "Tekststørrelse",
    small: "Liten tekst",
    default: "Standard tekststørrelse",
    large: "Stor tekst",
    larger: "Større tekst",
    largest: "Størst tekst",
    note: "Lagres i kontoen din, så det ser likt ut på alle enheter der du logger inn.",
    columnsNote: "Bare siden blir på skjermen. Hent dem tilbake med {{keys}}",
    companyColour: "Farge på arbeidsområdet",
    companyColourNote:
      "Ikonet øverst i menyen får denne fargen for alle. Velg en farge som gjør det lett å skille arbeidsområdene dine fra hverandre.",
    companyColourFailed: "Fargen ble ikke endret. Prøv igjen.",
    companyLogo: "Logo for arbeidsområdet",
    companyLogoNote:
      "Alle ser logoen til venstre på brede skjermer, i nettleserfanen og i listen over arbeidsområder i skrivebordsappen.",
    companyLogoFailed: "Logoen ble ikke endret. Prøv igjen.",
  },
  picture: {
    choose: "Velg et bilde",
    change: "Endre",
    remove: "Fjern",
    unreadable: "Helpovi kan ikke lese filen som et bilde. Velg PNG, JPEG, WebP eller SVG.",
  },
  profile: {
    title: "Profil",
    picture: "Bildet ditt",
    pictureNote: "Alle i arbeidsområdet ser det ved siden av navnet ditt.",
    pictureFailed: "Bildet ble ikke endret. Prøv igjen.",
    name: "Navn",
    nameHint: "Navnet andre ser i dette arbeidsområdet.",
    nameEmpty: "Skriv et navn.",
    nameFailed: "Navnet ble ikke endret. Prøv igjen.",
    save: "Lagre",
    email: "E-postadresse",
  },
  language: {
    title: "Språk",
    beta: "{{name}} (beta)",
  },
  timeZone: {
    title: "Tidssone",
    note: "Klokkeslett vises og stilles inn i denne tidssonen.",
    device: "Automatisk ({{zone}})",
    server: "Serverens tidssone",
    company: "Tidssonen for arbeidsområdet",
  },
  signOut: "Logg ut",
  signingOut: "Logger ut…",
  signOutFailed: "Kunne ikke logge ut. Sjekk nettforbindelsen og prøv igjen.",
  backups: {
    title: "Sikkerhetskopiering",
    intro:
      "Helpovi sikkerhetskopierer data, kontoer, arbeidsmappen og minnet i arbeidsområdet etter tidsplanen din. Botene, samtalene og rutinene på hver tilkoblede datamaskin blir også med.",
    unavailable:
      "Denne serveren kjører uten installasjonsmappe og lager derfor ingen sikkerhetskopier. Stopp Helpovi og kopier datamappen selv.",
    unavailableRestore:
      "Vil du tilbake til en tidligere tilstand, stopper du Helpovi, legger datamappen tilbake fra din egen kopi og starter den igjen.",
    off: {
      title: "Sikkerhetskopier arbeidsområdet etter en tidsplan",
      body: "Hver sikkerhetskopi krypteres med en gjenopprettingsnøkkel som bare du har. Uten nøkkelen kan ingen åpne en sikkerhetskopi, heller ikke Helpovi.",
      start: "Slå på sikkerhetskopiering",
      bodyKept:
        "Sikkerhetskopieringen fortsetter med gjenopprettingsnøkkelen du lagret tidligere. Hvis du ikke har den lenger, lager du en ny.",
      resume: "Slå på med den lagrede nøkkelen",
    },
    key: {
      title: "Gjenopprettingsnøkkelen din",
      body: "Oppbevar den i en passordbehandler, eller skriv den ut og legg den på et trygt sted. Den åpner alle sikkerhetskopier som lages fra nå av. Helpovi lagrer den ikke og kan ikke vise den igjen.",
      replacing:
        "Eldre sikkerhetskopier kan fortsatt bare åpnes med den gamle nøkkelen. Ta vare på den til de er borte.",
      copy: "Kopier",
      copied: "Kopiert",
      save: "Lagre som fil",
      fileName: "helpovi-gjenopprettingsnokkel.txt",
      fileText:
        "# Gjenopprettingsnøkkel for Helpovi\n# Den åpner sikkerhetskopiene som er laget med den: helpovi restore --key-file <denne filen>, eller age -d -i <denne filen>.\n{{key}}\n",
      saved: "Jeg har lagret gjenopprettingsnøkkelen",
      turnOn: "Slå på sikkerhetskopiering",
      useNew: "Bruk den nye nøkkelen",
      cancel: "Avbryt",
      failed: "Kunne ikke lage en nøkkel. Prøv igjen.",
      gone: "Det er laget en annen gjenopprettingsnøkkel etter denne, så sikkerhetskopiene bruker ikke denne. Lag en ny nøkkel og lagre den.",
    },
    status: {
      title: "Status",
      last: "Siste sikkerhetskopi",
      never: "Ingen ennå",
      next: "Neste sikkerhetskopi",
      soon: "Om noen få minutter",
      running: "Sikkerhetskopierer",
      now: "Sikkerhetskopier nå",
      failed: "Den siste sikkerhetskopieringen mislyktes",
    },
    steps: {
      hermes: "Sikkerhetskopierer Botene",
      database: "Sikkerhetskopierer dataene i Helpovi",
      memory: "Sikkerhetskopierer minnet",
      archive: "Krypterer sikkerhetskopien",
      folder: "Kopierer den til mappen",
      s3: "Laster den opp til lagringen",
    },
    problems: {
      off: "Sikkerhetskopieringen har ingen gjenopprettingsnøkkel ennå.",
      notInstalled: "Denne serveren lager ingen sikkerhetskopier.",
      busy: "En annen sikkerhetskopiering eller gjenoppretting pågår. Prøv igjen når den er ferdig.",
      changed:
        "Botene jobbet mens sikkerhetskopien ble laget, så ingen kopi ble beholdt. Prøv igjen når de er ferdige.",
      hermes:
        "Hermes kunne ikke sikkerhetskopiere sine data. Sjekk at Hermes kjører, og prøv igjen.",
      database: "Kunne ikke lese dataene i Helpovi.",
      archive: "Kunne ikke skrive sikkerhetskopien. Sjekk hvor mye ledig plass det er på serveren.",
    },
    missingMachines:
      "Den siste sikkerhetskopien mangler data fra én eller flere sammenkoblede datamaskiner. Koble dem til igjen og ta en ny sikkerhetskopi før du gjenoppretter arbeidsområdet.",
    missingMemory:
      "Databasen til minnet er ikke med i den siste sikkerhetskopien fordi minnetjenesten ikke kjørte. Du ser statusen i Innstillinger > Minne.",
    missingHermesFiles:
      "Hermes utelot noen få filer fra den siste sikkerhetskopien. Resten er med.",
    missingMemoryElsewhere:
      "Minnet kjører som en egen tjeneste Helpovi ikke kan sikkerhetskopiere herfra, så databasen er ikke med i sikkerhetskopien. Sikkerhetskopier den der den kjører. En gjenoppretting lar den være som den er.",
    sameVolume:
      "Helpovi kjører i en container, og disse sikkerhetskopiene ligger i samme volum som arbeidsområdet. Går volumet tapt, gjør de det også. Sett opp Kopier til S3-lagring nedenfor, eller last ned en sikkerhetskopi og oppbevar den et annet sted.",
    leftOut: {
      title: "Ikke med i en sikkerhetskopi",
      signIns:
        "Nettstedene Botene er logget inn på i nettleseren. Etter en gjenoppretting må du logge dem inn på nytt.",
      downloads:
        "Det Botenes verktøy kan laste ned på nytt, for eksempel lokale modeller, programmer og cacher. Første bruk etter en gjenoppretting tar lengre tid.",
      memory: "Databasen til en minnetjeneste Helpovi ikke kjører selv.",
    },
    folderFailed: "Kunne ikke kopiere den siste sikkerhetskopien til mappen.",
    s3Failed: "Kunne ikke laste opp den siste sikkerhetskopien til lagringen.",
    kept: {
      title: "På serveren",
      footer_one: "I {{location}} på serveren. Hvert sted beholder bare den nyeste.",
      footer_other: "I {{location}} på serveren. Hvert sted beholder de {{count}} nyeste.",
      incomplete: "Ufullstendig sikkerhetskopi",
      memory: "med minne",
      beforeRestore: "tatt før en gjenoppretting",
      download: "Last ned sikkerhetskopien fra {{date}}",
      none: "Den første sikkerhetskopien vises her når den er ferdig.",
    },
    schedule: {
      title: "Når",
      shortcuts: "Forslag",
      nightly: "Hver natt kl. 04:00",
      sixHours: "Hver sjette time",
      hourly: "Hver time",
      weekly: "Søndager kl. 04:00",
      custom: "Egendefinert",
      clock: "Etter serverens klokke ({{zone}}).",
      label: "Cron-uttrykk",
      hint: "Minutt, time, dag i måneden, måned og ukedag, etter serverens klokke ({{zone}}).",
      next: "Neste: {{runs}}.",
      invalid:
        "Dette er ikke en gyldig tidsplan. Skriv fem felt, for eksempel 0 4 * * * for hver natt kl. 04:00.",
      save: "Lagre",
      footer:
        "Går serveren glipp av en sikkerhetskopi mens den er av, tas den så snart serveren er i gang igjen. Med «Sikkerhetskopier nå» tar du en når som helst.",
    },
    keep: {
      title: "Oppbevaring",
      label: "Antall sikkerhetskopier per sted",
      roomLabel: "Maks plass per sted, i GB",
      roomHint:
        "La feltet stå tomt for ingen grense. De eldste slettes først, og den nyeste beholdes selv om den er større.",
      roomInvalid: "Skriv et helt antall GB, eller la feltet stå tomt.",
      hint: "Den eldste slettes når en ny lages.",
      invalid: "Skriv et helt tall fra 1 til {{max}}.",
      save: "Lagre",
    },
    folder: {
      title: "Kopier til en mappe",
      footer:
        "En mappe på serverens datamaskin, for eksempel på en annen disk eller en mappe som en synkroniseringsapp laster opp. Hver sikkerhetskopi kopieres dit også.",
      label: "Mappe",
      hint: "Hele stien til en mappe som finnes, for eksempel /mnt/backup/helpovi",
      none: "Ingen",
      save: "Lagre",
      remove: "Slutt å kopiere",
      unwritable:
        "Helpovi kan ikke skrive til denne mappen. Sjekk at den finnes, og at serveren har skrivetilgang.",
    },
    s3: {
      title: "Kopier til S3-lagring",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2 eller annen lagring med S3-API. Hver sikkerhetskopi lastes også opp dit, kryptert.",
      endpoint: "Endepunkt",
      endpointHint:
        "For eksempel https://<account>.r2.cloudflarestorage.com eller https://s3.eu-central-1.amazonaws.com",
      region: "Region",
      regionHint: "auto for Cloudflare R2",
      bucket: "Bucket",
      prefix: "Mappe i bucketen",
      prefixHint: "Valgfritt. Avslutt med /, for eksempel helpovi/",
      accessKeyId: "Access key ID",
      secretAccessKey: "Secret access key",
      secretKept: "La feltet stå tomt for å beholde den lagrede",
      save: "Sjekk og lagre",
      remove: "Slutt å laste opp",
      refused: "Lagringen avviste nøklene ({{code}}). Sjekk bucketen og tillatelsene til nøkkelen.",
      unreachable: "Får ikke kontakt med lagringen. Sjekk endepunktet.",
      needsSecret: "Skriv inn Secret access key.",
    },
    recovery: {
      title: "Gjenopprettingsnøkkel",
      newKey: "Lag en ny gjenopprettingsnøkkel",
      newKeyHint: "Hvis noen andre kan ha sett nøkkelen",
    },
    turnOff: "Slå av sikkerhetskopiering",
    turnedOff: "Sikkerhetskopiering er av",
    undo: "Angre",
    saved: "Innstillingene for sikkerhetskopiering er lagret",
    row: {
      failed: "Siste sikkerhetskopi mislyktes",
      copyFailed: "Siste kopi mislyktes",
    },
    tell: {
      title: "Sikkerhetskopieringen virker ikke",
      copyTitle: "Sikkerhetskopiene blir ikke kopiert",
      body: "{{why}} Helpovi prøver igjen til neste planlagte tid. Se hva som trengs, under [Innstillinger > Sikkerhetskopiering](/settings/backups).",
    },
    restore: {
      title: "Gjenoppretting",
      footer:
        "Helpovi sikkerhetskopierer denne serveren først, så du kan angre gjenopprettingen. Dataene i arbeidsområdet blir erstattet, og alle blir logget ut. En Bot som noen mistet etter at sikkerhetskopien ble tatt, får de ikke tilbake. På en ny datamaskin beholder bare eiere Botene sine til å begynne med. Angre under «Siste endringer i teamoversikten» i Teamoversikt, så får alle sine tilbake på én gang.",
      pairing:
        "Åpne Helpovis skrivebordsapp på hver sammenkoblede datamaskin. Bruk datamaskinens eget arkiv fra den gjenopprettede sikkerhetskopien og en ny paringskode fra arbeidsområdet.",
      start: "Gjenopprett en sikkerhetskopi",
      startHint: "Fra serveren, mappen, lagringen eller en fil på denne enheten",
      container:
        "Helpovi kjører i en container her. En gjenoppretting stopper containeren og legger sikkerhetskopien på plass når den starter igjen. Docker og Coolify starter den av seg selv, med mindre omstartsregelen er av. Da starter du den selv.",
      noService: {
        title: "Denne serveren kan ikke starte seg selv på nytt",
        body: "Helpovi må stoppe for å legge en sikkerhetskopi på plass, og her er det ingen tjeneste som starter Helpovi igjen. Kjør helpovi restore med sikkerhetskopifilen på serverens datamaskin.",
      },
      last: "Siste gjenoppretting",
      stages: {
        fetching: "Laster ned sikkerhetskopien fra lagringen",
        opening: "Åpner sikkerhetskopien",
        undoPoint: "Sikkerhetskopierer det som er her nå, så gjenopprettingen kan angres",
        stopping: "Stopper Helpovi og Botene",
        hermes: "Gjenoppretter Botene",
        database: "Gjenoppretter dataene i Helpovi",
        workspace: "Gjenoppretter arbeidsmappen",
        memory: "Gjenoppretter minnet",
        starting: "Starter Helpovi igjen",
      },
      restarting:
        "Helpovi er stoppet mens sikkerhetskopien legges på plass. Siden fortsetter av seg selv når Helpovi er tilbake.",
      done: "Denne serveren er gjenopprettet med sikkerhetskopien fra {{date}}.",
      undo: "Vil du angre, gjenoppretter du sikkerhetskopien som ble tatt rett før ({{backup}}), med samme gjenopprettingsnøkkel.",
      changedUndo:
        "Deler av sikkerhetskopien er på plass. Vil du tilbake, gjenoppretter du sikkerhetskopien som ble tatt rett før ({{backup}}), med samme gjenopprettingsnøkkel.",
      hermesNote: "Hermes utelot noen filer.",
      hermesSays: "Dette sa Hermes",
      workspaceAside: "Arbeidsmappen som var her, ligger nå i {{folder}} på serveren.",
      memoryFailed: "Kunne ikke gjenopprette minnet. Innstillinger > Minne viser hva som trengs.",
      signIn:
        "Helpovi er tilbake med kontoene fra sikkerhetskopien. Logg inn med en av dem slik den var da, for å se hvordan gjenopprettingen gikk.",
      signInAction: "Logg inn",
      notBack:
        "Helpovi er ikke tilbake ennå. Last inn siden på nytt om noen minutter. Kommer den ikke tilbake, start Helpovi, eller containeren den kjører i, på datamaskinen til serveren.",
      problems: {
        notInstalled: "Denne serveren har ingen installasjon å gjenopprette.",
        noService:
          "Ingen tjeneste starter denne serveren igjen etter en gjenoppretting. Kjør helpovi restore på serverens datamaskin.",
        busy: "En sikkerhetskopiering eller en annen gjenoppretting pågår. Prøv igjen når den er ferdig.",
        updating: "Hermes blir oppdatert. Gjenopprett når oppdateringen er ferdig.",
        noFile: "Sikkerhetskopien ligger ikke lenger der den var. Velg den på nytt.",
        fetch:
          "Kunne ikke laste ned sikkerhetskopien fra lagringen. Sjekk «Kopier til S3-lagring» og prøv igjen.",
        wrongKey: "Denne gjenopprettingsnøkkelen åpner ikke sikkerhetskopien.",
        notABackup:
          "Helpovi kunne ikke bekrefte denne sikkerhetskopien. Velg en annen fullstendig sikkerhetskopi.",
        otherVersion:
          "En nyere versjon av Helpovi eller Hermes har laget denne sikkerhetskopien, så ingenting ble endret. Oppdater Helpovi her først, og gjenopprett den etterpå.",
        otherAccess:
          "Kontoene eller tillatelsene her er endret siden denne sikkerhetskopien, eller den er fra et annet arbeidsområde, så ingenting ble endret. Gjenopprett den i en ny, tom Helpovi før noen oppretter en konto der.",
        undoPoint:
          "Kunne ikke sikkerhetskopiere det som er her nå, så ingenting ble gjenopprettet.",
        hermesRefused:
          "Hermes avviste sikkerhetskopien og gjenopprettet ingenting. Ingenting er endret her.",
        failed: "Gjenopprettingen stoppet før den var ferdig.",
        lost: "Gjenopprettingen ble avsluttet uten å si hvordan det gikk.",
      },
      sheet: {
        title: "Gjenopprett en sikkerhetskopi",
        description:
          "Sikkerhetskopien du velger, erstatter dataene i arbeidsområdet på denne serveren.",
        backup: "Sikkerhetskopi",
        choose: "Velg en sikkerhetskopi",
        loadFailed: "Kan ikke vise sikkerhetskopiene akkurat nå.",
        none: "Ingen sikkerhetskopier her ennå. Last opp en fra denne enheten.",
        incomplete:
          "Du trenger en fullstendig sikkerhetskopi for å gjenopprette arbeidsområdet. Velg en annen eller last opp en fil.",
        unverified: "Ikke bekreftet",
        checkOnOpen:
          "Denne filen er ikke bekreftet. Helpovi sjekker den med gjenopprettingsnøkkelen din før noen data blir erstattet.",
        places: {
          here: "På serveren",
          folder: "I mappen",
          s3: "I lagringen",
        },
        unread: {
          folder:
            "Kunne ikke lese mappen sikkerhetskopiene kopieres til, så de som ligger der, vises ikke.",
          s3: "Får ikke kontakt med lagringen, så sikkerhetskopiene der vises ikke.",
        },
        upload: "Last opp en sikkerhetskopifil",
        uploading: "Laster opp {{name}}: {{percent}}",
        uploaded: "Fra denne enheten: {{name}}",
        uploadFailed: "Opplastingen stoppet. Prøv igjen.",
        uploadNoRoom:
          "Det er ikke plass til denne sikkerhetskopien på serverens disk. Frigjør litt plass og prøv igjen.",
        cancelUpload: "Avbryt opplastingen",
        key: "Gjenopprettingsnøkkel",
        keyHint:
          "Nøkkelen du lagret da sikkerhetskopieringen ble slått på. Den begynner med AGE-SECRET-KEY-PQ-1.",
        warning:
          "Helpovi sikkerhetskopierer dataene som er her nå, erstatter dem og logger ut alle. Etter omstarten logger du inn med en konto fra sikkerhetskopien.",
        run: "Gjenopprett",
      },
    },
    moving: {
      title: "Flytte til en annen datamaskin",
      steps:
        "Ta en fullstendig sikkerhetskopi og slå av den gamle serveren, så Botene bare kjører ett sted. Installer samme versjon av Helpovi på den nye datamaskinen. Før noen oppretter en konto der, kjør helpovi restore med sikkerhetskopifilen og gjenopprettingsnøkkelen din.",
    },
  },
  remoteAccess: {
    title: "Fjerntilgang",
    intro:
      "Slik får telefoner og andre datamaskiner kontakt med denne Helpovi-installasjonen, hjemme, på kontoret eller hvor som helst.",
    now: "Nå",
    alsoAt: "Svarer også på {{addresses}}.",
    reach: {
      checking: "Sjekker om adressen åpnes",
      open: "Adressen åpnes",
      silent: "Adressen åpnes ikke",
      silentWith: {
        cloudflare:
          "Helpovi prøvde å starte tunnelen på nytt. Sjekk nettforbindelsen på denne datamaskinen og domenet i Cloudflare-kontoen din.",
        cloudflareToken:
          "Sjekk i Cloudflares kontrollpanel at tunnelen er tilkoblet, og at tunnelens public hostname peker til denne datamaskinen.",
        tailscale: "Sjekk at Tailscale er tilkoblet på denne datamaskinen.",
        proxy: "Sjekk at proxyen kjører og sender denne adressen videre til Helpovi.",
        local: "Adressen åpnes bare på denne datamaskinen.",
        lan: "Adressen åpnes bare på enheter på samme nettverk.",
      },
      again: "Sjekk på nytt",
    },
    choose: "Bytt til",
    kinds: {
      local: "Bare denne datamaskinen",
      lan: "Lokalt nettverk",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel med token",
      tailscale: "Tailscale",
      proxy: "Eget domene og omvendt proxy",
    },
    hints: {
      local: "Åpnes bare på denne datamaskinen, på {{address}}.",
      lan: "Enheter på samme nettverk åpner {{address}}. Tilgangsnøkler og varsler krever HTTPS, så der logger du inn med passordet ditt.",
      lanNone: "Denne datamaskinen har ingen adresse på det lokale nettverket.",
      cloudflare:
        "Anbefales for tilgang fra hvor som helst: en fast https-adresse på ditt eget domene, uten åpne porter. Krever en Cloudflare-konto som har domenet.",
      cloudflareToken:
        "For en tunnel du oppretter i Cloudflares kontrollpanel: lim inn tokenet her.",
      tailscaleReady: "Enhetene på tailnettet ditt åpner https://{{name}} mens Tailscale er på.",
      tailscaleStopped: "Tailscale er installert på denne datamaskinen, men ikke tilkoblet.",
      tailscaleMissing: "Tailscale er ikke installert på denne datamaskinen.",
      proxy: "Caddy, nginx eller en annen omvendt proxy du kjører foran denne datamaskinen.",
    },
    hostname: "Adresse på domenet ditt",
    hostnameHint:
      "For eksempel helpovi.example.com, uten https://. Domenet må ligge i Cloudflare-kontoen din.",
    signedIn: "Denne datamaskinen er logget inn på Cloudflare.",
    signInFirst:
      "Cloudflare ber deg logge inn først: Det dukker opp en lenke her, og du velger domenet og godkjenner.",
    tokenSteps:
      "Åpne Zero Trust > Networks > Tunnels i Cloudflares kontrollpanel og opprett en tunnel (Cloudflared). Legg til et public hostname med http://127.0.0.1:{{port}} som service, og kopier tokenet fra installasjonskommandoen som vises der: den lange teksten etter --token.",
    tokenStepsSocket:
      "Åpne Zero Trust > Networks > Tunnels i Cloudflares kontrollpanel og opprett en tunnel (Cloudflared). Legg til et public hostname med unix:{{socket}} som service, og kopier tokenet fra installasjonskommandoen som vises der: den lange teksten etter --token.",
    token: "Tunneltoken",
    tokenHint: "Det blir på denne datamaskinen, og bare Helpovi kan lese det.",
    proxyUrl: "Adressen folk åpner",
    proxyUrlHint: "For eksempel https://helpovi.example.com.",
    remoteProxy: "Proxyen kjører på en annen datamaskin",
    remoteProxyHint: "Da lytter Helpovi på nettverket, ikke bare på denne datamaskinen.",
    proxyAddress: "IP-adressen til proxyens datamaskin",
    proxyAddressHint:
      "For eksempel 192.168.1.10. Helpovi begrenser innloggingsforsøk per besøkende og stoler bare på det denne adressen oppgir om hvem som kobler seg til.",
    onlyThere:
      "Dette kan bare endres på datamaskinen Helpovi kjører på, for en endring kan koble fra denne enheten.",
    onlyThereHow:
      "Åpne {{address}} på den datamaskinen. På en server uten skjerm kjører du helpovi connect.",
    leaving:
      "Telefoner og andre datamaskiner kan ikke åpne {{address}} etter endringen. De åpner {{next}} i stedet.",
    leavingAll:
      "Telefoner og andre datamaskiner kan ikke åpne {{address}} etter endringen. Helpovi åpnes da bare på denne datamaskinen.",
    passkeys:
      "En tilgangsnøkkel virker bare på adressen der den ble laget. På den nye adressen logger du inn med passordet én gang og legger til en tilgangsnøkkel der.",
    apply: "Bruk",
    applying: "Tar i bruk…",
    stop: "Stopp",
    stopped: "Stoppet. Ingenting ble endret.",
    steps: {
      download: "Laster ned cloudflared",
      signIn: "Venter på innlogging hos Cloudflare",
      tunnel: "Setter opp tunnelen",
      route: "Peker adressen til tunnelen",
      serve: "Slår på tailnet-adressen",
    },
    starting: "Starter",
    signInTitle: "Logg inn på Cloudflare",
    signInBody:
      "Åpne innloggingen, velg domenet og godkjenn. Siden her fortsetter av seg selv når du har godkjent. Lenken virker på alle enheter.",
    signInOpen: "Åpne Cloudflare-innlogging",
    restarting: "Lagret. Helpovi starter på nytt med den nye adressen…",
    back: "Fjerntilgangen er endret. Helpovi svarer på {{address}}.",
    later: "Lagret. Endringen gjelder neste gang Helpovi starter.",
    timeout: "Helpovi er ikke tilbake ennå. Vent litt og last inn siden på nytt.",
    proxySettings: "Legg disse innstillingene inn i proxyen din. De er også lagret i {{folder}}.",
    done: "Ferdig",
    tryAgain: "Prøv igjen",
    replaceRecord: "Pek den hit",
    notInstalled:
      "Helpovi kjører her uten installasjonsprogrammet, for eksempel i en container, så adressen angis der det kjører.",
    answersAt: "Svarer på {{addresses}}.",
    problems: {
      busy: "En annen endring pågår. Prøv igjen når den er ferdig.",
      notInstalled:
        "Helpovi kjører her uten installasjonsprogrammet, så adressen angis der det kjører.",
      hostname: "Skriv en adresse som helpovi.example.com, uten https://.",
      token: "Dette ser ikke ut som et tunneltoken.",
      proxyUrl: "Oppgi en fullstendig adresse, for eksempel https://helpovi.example.com.",
      proxyAddress: "Oppgi en IP-adresse, for eksempel 192.168.1.10.",
      noLanAddress: "Denne datamaskinen har ingen adresse på det lokale nettverket.",
      download:
        "Kunne ikke laste ned cloudflared. Sjekk nettforbindelsen på denne datamaskinen og prøv igjen.",
      signIn:
        "Innloggingen hos Cloudflare ble ikke fullført. Prøv igjen og godkjenn på siden som åpnes.",
      tunnel: "Cloudflare satte ikke opp tunnelen. Prøv igjen om litt.",
      recordExists:
        "{{host}} peker allerede et annet sted. Vil du peke adressen til denne tunnelen i stedet?",
      route:
        "Cloudflare opprettet ikke adressen. Sjekk at domenet ligger i Cloudflare-kontoen du logget inn med.",
      tailscaleMissing:
        "Tailscale er ikke installert på denne datamaskinen. Installer det fra tailscale.com, koble til og prøv igjen.",
      tailscaleStopped: "Tailscale er installert, men ikke tilkoblet. Koble til og prøv igjen.",
      addressUsed: "Et annet arbeidsområde bruker denne adressen. Velg et annet vertsnavn.",
      tailscaleServe:
        "Tailscale åpnet ikke adressen. Det kan hende at HTTPS må slås på for tailnettet i administrasjonskonsollen til Tailscale.",
      failed: "Kunne ikke endre fjerntilgangen. Prøv igjen.",
    },
  },
  keepAwake: {
    title: "Hold denne datamaskinen våken",
    off: "Av",
    offHint: "Datamaskinen går i dvale som vanlig, også mens Boter jobber.",
    working: "Mens Boter jobber",
    workingHint: "Datamaskinen holder seg våken så lenge minst én Bot på den jobber.",
    always: "Alltid",
    alwaysHint: "Datamaskinen holder seg våken så lenge Helpovi kjører.",
    holding: "Holdes våken nå.",
    resting: "Holdes ikke våken nå.",
    lid: "En bærbar datamaskin går likevel i dvale når du lukker lokket.",
    notHere:
      "Helpovi kjører i en container her og kan derfor ikke holde datamaskinen våken. Still inn dvale på datamaskinen som kjører containeren.",
    failed: "Kunne ikke endre innstillingen. Prøv igjen.",
  },
  health: {
    title: "Systemstatus",
    logs: "Logger",
    logsLine: "Det Hermes og denne serveren har notert underveis",
    hermesLogs: "Det Hermes har logget på denne datamaskinen",
    issues: "Problemer i innstillingene",
    issuesNone: "Hermes finner ingen feil i innstillingene til Botene på denne datamaskinen.",
    issuesCount_one: "{{count}} problem",
    issuesCount_other: "{{count}} problemer",
    issuesFailed: "Kunne ikke lese problemene i innstillingene.",
    codex:
      "Med OpenAI-modeller er det Codex og ikke Hermes som svarer for denne Boten. Helpovi støtter ikke det: Boten kan ikke bruke minnet sitt eller verktøyene fra Helpovi der.",
    codexLeave: "Bruk Hermes",
    codexLeaveFor: "Bruk Hermes for {{name}}",
    codexLeft: "Hermes svarer for {{name}} fra og med neste svar",
    codexFailed: "Kunne ikke endre det. Prøv igjen.",
    error: "Feil",
    warning: "Advarsel",
    audit: "Sikkerhetssjekk",
    auditRun: "Sjekk nå",
    auditRunning: "Sjekker pakkene Hermes bruker…",
    auditNever: "Ikke sjekket ennå",
    auditClean_one: "Ingen kjente sårbarheter i {{count}} pakke",
    auditClean_other: "Ingen kjente sårbarheter i {{count}} pakker",
    auditFound_one: "{{count}} kjent sårbarhet, {{components}} pakker sjekket",
    auditFound_other: "{{count}} kjente sårbarheter, {{components}} pakker sjekket",
    auditAt: "Sjekket {{day}} kl. {{time}}",
    auditFailed: "Sjekken ble ikke ferdig. Hermes svarte:",
    auditStartFailed: "Kunne ikke starte sjekken. Prøv igjen.",
    auditPrivacy:
      "Hermes sjekker pakkene som Hermes selv, pluginene og tilkoblingene til standardboten bruker på denne datamaskinen. Bare pakkenavn og versjoner sendes til OSV.dev, en åpen database over sårbarheter.",
    fixedIn: "Rettet i {{versions}}",
    noFix: "Ingen rettet versjon ennå",
    severity: {
      critical: "Kritisk",
      high: "Høy",
      moderate: "Middels",
      low: "Lav",
      unknown: "Ikke vurdert",
    },
  },
  problems: {
    what: {
      value: "Innstillingen «{{setting}}» har en verdi Hermes ikke kan bruke: {{now}}.",
      hidden: "Innstillingen «{{setting}}» har en verdi Hermes ikke kan bruke.",
      timezone:
        "Tidssonen til denne Boten, «{{now}}», finnes ikke, så klokken og rutinene bruker tiden til serveren.",
      list: "Innstillingen «{{setting}}» inneholder en liste som ren tekst, så Hermes overser den: {{now}}",
      misplaced: "Innstillingen «{{setting}}» står der Hermes ikke leser den.",
      twice: "Innstillingen «{{setting}}» står der to ganger, og Hermes leser bare den ene.",
      differs:
        "Innstillingen «{{setting}}» har to ulike verdier: {{next}}, som modellen til denne Boten bruker, og {{now}}, som Hermes ikke leser.",
      servers: "Listen over modellservere denne Boten kan bruke, har en feil.",
      backup:
        "Reservemodellen til denne Boten er ikke satt opp riktig, så den trår kanskje ikke til når hovedmodellen svikter.",
      unreadable: "Innstillingene til denne Boten kan ikke leses, så den svarer kanskje ikke.",
      other: "Noe i innstillingene til denne Boten er ikke riktig.",
    },
    repair: {
      usual: "«Reparer» legger tilbake verdien til Hermes selv: {{next}}.",
      cleared: "«Reparer» tar ut denne verdien, og Hermes fortsetter uten.",
      timezone: "«Reparer» tar den ut, og Boten beholder tidssonen til serveren.",
      list: "«Reparer» gjør teksten om til listen den inneholder, og den gjelder fra da av: {{next}}",
      twice: "«Reparer» fjerner den Hermes ikke leser. Ingenting annet endres.",
    },
    fix: "Reparer",
    fixFor: "Reparer denne innstillingen til {{name}}",
    fixed: "Innstillingen til {{name}} er reparert",
    stays: "Hermes finner fortsatt dette problemet i innstillingene til {{name}}",
    fixFailed: "Kunne ikke reparere det. Prøv igjen.",
    undoFailed: "Kunne ikke hente tilbake den gamle verdien. Prøv igjen.",
    ask: "La en Bot reparere dette",
    askFor: "La en Bot reparere denne innstillingen til {{name}}",
    mainOut:
      "Hovedboten din {{bot}} kan ikke spørres akkurat nå. Reparer serverens forbindelse til Hermes, og prøv igjen.",
    details: "Detaljer",
    message:
      "Hermes finner et problem i innstillingene til {{name}}. Reparer det: se på innstillingen først, endre den med innstillingshandlingen så jeg kan angre, og sjekk så at problemet er borte. Får du ikke lov til å endre den, eller to verdier er ulike og du ikke kan se hvilken som er riktig, endre ingenting og si med enkle ord hva jeg skal gjøre. Dette sier Hermes:",
  },
  logs: {
    title: "Logger",
    intro:
      "De nyeste linjene, med den aller nyeste nederst. De kan inneholde det en Bot har lest eller skrevet, så bare du ser dem.",
    source: "Logg",
    bot: "Bot",
    level: "Nivå",
    search: "Søk",
    searchHint: "Viser bare linjer som inneholder disse ordene.",
    refresh: "Oppdater",
    sources: {
      errors: "Feil",
      agent: "Botenes arbeid",
      gateway: "Gateway",
      mcp: "Tilkoblinger",
      update: "Hermes-oppdateringer",
      server: "Helpovi-server",
    },
    levels: {
      all: "Alle",
      info: "Info",
      warning: "Advarsler",
      error: "Feil",
    },
    lines: "Logglinjer",
    empty: "Ingen treff.",
    noServerLog:
      "Serveren er ikke installert som en bakgrunnstjeneste her, så loggen ligger der Helpovi ble startet.",
    failed: "Kunne ikke lese loggen.",
  },
  server: {
    title: "Server",
    intro: "Slik kjører Hermes på denne datamaskinen.",
    status: "Status",
    healthy: "Alt fungerer",
    degraded: "Bør sjekkes",
    hermes: "Hermes",
    plugin: "Helpovi-plugin",
    pluginOff: "Ikke slått på",
    pluginStopped:
      "Funksjonene for arbeidsområdet er skjult til pluginen er på. Be {{name}} i chatten om å slå på pluginen helpovi i Hermes.",
    background: "Meldingsapper og rutiner",
    running: "Kjører",
    stopped: "Stoppet",
    backgroundStopped:
      "Rutiner og meldingsapper venter til dette kjører igjen. Be {{name}} i chatten om å starte det.",
    storage: "Lagring",
    storageOk: "I orden",
    storageDegraded: "Bør sjekkes",
    unknown: "Ukjent",
    apps: "Meldingsapper",
    appsCount: "{{connected}} av {{configured}} tilkoblet",
    memory: "Arbeidsminne",
    disk: "Disk",
    free: "{{free}} ledig av {{total}}",
    memoryElevated: "Det er lite arbeidsminne igjen. Botene kan bli tregere.",
    memoryCritical: "Arbeidsminnet er nesten fullt. Hermes kan stoppe til noe blir frigjort.",
    diskElevated: "Det er lite diskplass igjen.",
    diskCritical:
      "Disken er nesten full. Nytt arbeid blir kanskje ikke lagret før det er frigjort plass.",
    data: "Her lagrer Hermes data",
    dataLine: "Her ligger chattene, minnet, rutinene og oppgavetavlen på denne datamaskinen.",
    update: "Hermes-oppdateringer",
    checking: "Sjekker…",
    upToDate: "Oppdatert",
    updateAvailable: "Det finnes en nyere Hermes",
    behind_one: "Mangler {{count}} endring",
    behind_other: "Mangler {{count}} endringer",
    updateUnknown: "Kunne ikke se etter oppdateringer akkurat nå.",
  },
  workspaces: {
    title: "Andre arbeidsområder på denne serveren",
    refresh: "Oppdater listen over arbeidsområder",
    loadFailed: "Kunne ikke laste inn arbeidsområdene. Prøv å oppdatere listen.",
    empty: "Dette er det eneste arbeidsområdet på serveren.",
    name: "Navn på nytt arbeidsområde",
    hint: "Hvert arbeidsområde har sine egne kontoer, Boter og filer.",
    invalid: "Skriv et navn på 1 til 80 tegn.",
    create: "Opprett arbeidsområde",
    making:
      "Dette kan ta omtrent ett minutt, og så åpnes det av seg selv. Hvis du forlater siden, fortsetter oppsettet, og du kan åpne arbeidsområdet fra Innstillinger.",
    steps: {
      hermes: "Sin egen plass i Hermes",
      plugin: "Forbindelsen mellom Hermes og Helpovi",
      start: "Databasen og den første oppstarten",
    },
    createFailed: "Kunne ikke bekrefte det nye arbeidsområdet. Sjekk listen før du prøver igjen.",
    open: "Åpne",
    openNamed: "Åpne {{name}}",
    openFailed: "Kunne ikke åpne arbeidsområdet. Prøv igjen.",
    unavailable: "Ikke tilgjengelig. Oppdater listen for å sjekke på nytt.",
  },
  machines: {
    title: "Datamaskiner med Hermes",
    primary: "Denne serveren",
    unnamed: "Datamaskin {{id}}",
    add: "Koble sammen med en ny datamaskin",
    empty: "Ingen sammenkoblede datamaskiner ennå.",
    refresh: "Oppdater listen over datamaskiner",
    loadFailed: "Kunne ikke laste inn datamaskinene i arbeidsområdet.",
    state: {
      online: "Tilkoblet",
      pending: "Venter på sjekk",
      offline: "Frakoblet",
      paused: "På pause",
      unpaired: "Må kobles sammen",
    },
    pending:
      "Arbeidet venter til Helpovi har sjekket arbeidsområdets regler, budsjetter, pluginer og filtilgang.",
    paused: "Koble til igjen for å gi datamaskinen tilgang til arbeidsområdet.",
    unpaired: "Lag en ny paringskode for å koble til denne datamaskinen igjen.",
    address: "Datamaskinens adresse",
    version: "Hermes-versjon",
    identity: "ID for Hermes-installasjonen",
    seen: "Sist tilkoblet",
    never: "Aldri",
    capabilities: "Rapporterte funksjoner",
    pluginFailed: "Kunne ikke sjekke Helpovi-pluginen.",
    noModules: "Ingen moduler",
    roster: "Botliste",
    busyInput: "Meldinger mens en Bot jobber",
    none: "Ingen rapporterte",
    name: "Navn på datamaskinen",
    invalid:
      "Bruk 1 til 64 tegn. Bokstaver, tall, mellomrom, punktum, understrek, bindestrek og parenteser er tillatt.",
    create: "Hent paringskode",
    pairHelp:
      "Åpne installasjonsprogrammet for hjelpeappen på den andre datamaskinen. Skriv inn HTTPS-adressen til arbeidsområdet og denne engangskoden.",
    expires: "Koden utløper kl. {{time}} og forsvinner når du lukker dette vinduet.",
    expired: "Koden er utløpt. Lukk vinduet og hent en ny.",
    pairFailed: "Kunne ikke hente en kode. Sjekk listen over datamaskiner før du prøver igjen.",
    rename: "Gi nytt navn",
    save: "Lagre navnet",
    test: "Test tilkoblingen",
    testing: "Tester tilkoblingen…",
    testOk: "Datamaskinen svarte.",
    testFailed: "Fikk ikke svar. Sjekk at hjelpeappen kjører, og prøv igjen.",
    disconnect: "Sett tilkoblingen på pause",
    reconnect: "Koble til igjen",
    rotate: "Bytt paringsnøkkel",
    recoveryId: "Datamaskin-ID for gjenoppretting fra en sikkerhetskopi",
    rotateWarning:
      "Når du lager en kode, slutter den gjeldende nøkkelen å virke med en gang. Datamaskinen må kobles sammen på nytt før den kan koble til igjen.",
    revoke: "Fjern tilgangen",
    revokeWarning:
      "Datamaskinen mister tilgangen til dette arbeidsområdet for godt. Dette kan ikke angres. Dataene på den andre datamaskinen blir liggende der.",
    saving: "Lagrer endringene…",
    failed: "Kunne ikke bekrefte endringen. Oppdater listen over datamaskiner før du prøver igjen.",
  },
  maintenanceRisk:
    "Vedlikeholdet kan også avbryte arbeidet på {{names}}. Koble til datamaskiner som er frakoblet, og samordne oppdateringen eller reparasjonen på datamaskiner som deler Hermes.",
  unknownMachine: "ukjent datamaskin",
  updates: {
    title: "Helpovi-oppdateringer",
    notSetUp:
      "Automatiske oppdateringer er ikke satt opp i denne versjonen. Den ser ikke etter nye versjoner av seg selv.",
    neverChecked: "Ikke sjekket ennå",
    checked: "Oppdatert. Sist sjekket: {{time}}.",
    checkedWaiting: "Sist sjekket: {{time}}",
    check: "Sjekk nå",
    checking: "Sjekker…",
    checkFailed: "Kunne ikke se etter oppdateringer. Prøv igjen.",
    loadFailed: "Kunne ikke laste inn Helpovi-oppdateringene.",
    problem: {
      unreachable:
        "Det kom ikke noe svar ved siste sjekk. Helpovi prøver igjen innen omtrent en time.",
      refused:
        "Siste sjekk fant noe som ikke er signert av dem som lager Helpovi. Det ble ikke brukt, og denne versjonen kjører videre.",
      tooNew:
        "Det finnes en ny versjon som denne versjonen ikke kan lese. Kjør helpovi update på serveren, eller installer den nyeste skrivebordsappen.",
      older:
        "Siste sjekk fant en eldre versjon enn den Helpovi har sett tidligere. Den ble ikke brukt.",
    },
    quiet: {
      unreached:
        "Helpovi har ikke nådd oppdateringsadressen sin på to uker og kan mangle sikkerhetsoppdateringer. Sjekk nettforbindelsen til serveren.",
      old: "Helpovi har ikke sett noe nytt på flere måneder. Vet du om en nyere versjon, kan det hende at denne serveren ikke når den.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Sikkerhetsoppdatering som haster",
      security: "Sikkerhetsoppdatering",
      ordinary: "Ny versjon",
    },
    when: "Installeres av seg selv etter {{from}}, så snart Botene dine er ferdige med det de holder på med, og senest {{latest}}.",
    whenQuiet:
      "Installeres av seg selv etter {{from}}, så snart ingen bruker Helpovi og Botene dine er ferdige med det de holder på med, og senest {{latest}}.",
    postponed: "Utsatt til {{from}}. Etter det installeres den av seg selv, senest {{latest}}.",
    hold: {
      hermes:
        "Den trenger Hermes {{hermes}} eller nyere. Oppdater Hermes nedenfor først. En Hermes-oppdatering kan ikke angres, så Helpovi gjør det ikke av seg selv.",
      shared:
        "En annen Helpovi på denne datamaskinen bruker samme Hermes, så oppdateringen installeres ikke av seg selv. Installer den her når det passer.",
      off: "Automatisk installasjon er slått av, så versjonen venter på deg.",
      takenBack: "Noen gikk tilbake til versjonen før denne, så den installeres ikke av seg selv.",
      failed:
        "Installasjonen har mislyktes flere ganger, så Helpovi prøver ikke igjen av seg selv.",
    },
    way: {
      container:
        "Denne Helpovi kjører fra et Docker-bilde. Før du oppdaterer den, ta en sikkerhetskopi og last den ned eller kopier den til S3-lagring. Oppdater så bildet der du drifter det.",
      noService:
        "Denne serveren har ingen bakgrunnstjeneste og kan derfor ikke starte seg selv på nytt. Kjør helpovi update på serveren for å få nye versjoner.",
      development: "Dette er en utviklingskopi. Den får nye versjoner sammen med koden.",
      workspace:
        "Det første arbeidsområdet på denne serveren tar seg av oppdateringene for alle. Åpne innstillingene der for å se dem.",
    },
    backUpFirst: "Gå til sikkerhetskopier",
    notes: "Dette er nytt",
    install: "Installer nå",
    postpone: "Utsett én dag",
    installHint:
      "Helpovi er borte et minutt eller to under installasjonen. Botene dine jobber videre.",
    failedAction: "Det gikk ikke. Siden viser nå hvordan det står til.",
    running: {
      starting: "Installerer Helpovi {{version}}. Gjør klar…",
      downloading: "Installerer Helpovi {{version}}. Laster ned…",
      checking: "Installerer Helpovi {{version}}. Sjekker nedlastingen…",
      installing: "Installerer Helpovi {{version}}. Helpovi blir borte et minutt eller to…",
    },
    lastDone: "Helpovi {{version}} ble installert {{time}}.",
    lastFailed: "Helpovi {{version}} kunne ikke installeres {{time}}. {{why}}",
    why: {
      busy: "En sikkerhetskopiering eller en annen endring var i gang. Helpovi prøver igjen.",
      download: "Nedlastingen ble ikke ferdig.",
      refused: "Det som ble lastet ned, var ikke den signerte versjonen og ble derfor ikke brukt.",
      hermes: "Hermes er for gammel for denne versjonen.",
      update: "Den forrige versjonen kjører fortsatt.",
      interrupted: "Installasjonen ble avbrutt, og den forrige versjonen kjører fortsatt.",
    },
    automatic: "Installer oppdateringer automatisk",
    automaticHint:
      "Helpovi gjør klar nye versjoner i bakgrunnen og bytter når ingen bruker Helpovi. Du får en melding før og etter en sikkerhetsoppdatering.",
    automaticFailed: "Kunne ikke endre dette. Prøv igjen.",
    tell: {
      willTitle: "Helpovi {{version}} retter et sikkerhetsproblem",
      willBody:
        "Oppdateringen installeres av seg selv etter {{from}}, så snart Botene dine er ferdige med det de holder på med, og senest {{latest}}. Du kan utsette den under Innstillinger > Server.\n\n{{notes}}",
      newTitle: "Helpovi {{version}} er ute",
      newBody: "Installer den under Innstillinger > Server når det passer deg.\n\n{{notes}}",
      needsTitle: "Helpovi {{version}} retter et sikkerhetsproblem og venter på deg",
      needs: {
        hermes:
          "Den trenger Hermes {{hermes}} eller nyere. En Hermes-oppdatering kan ikke angres. Oppdater derfor Hermes under Innstillinger > Server først, og installer Helpovi der etterpå.",
        shared:
          "En annen Helpovi på denne datamaskinen bruker samme Hermes, så oppdateringen installeres ikke av seg selv. Installer den under Innstillinger > Server når det passer.",
        off: "Automatisk installasjon er slått av. Installer oppdateringen under Innstillinger > Server.",
        container:
          "Denne Helpovi kjører fra et Docker-bilde. Ta først en sikkerhetskopi under Innstillinger, Sikkerhetskopiering, og last den ned. Oppdater så bildet der du drifter det.",
        noService: "Kjør helpovi update på serveren for å installere oppdateringen.",
      },
      doneTitle: "Helpovi {{version}} er installert",
      doneBody: "Den erstattet versjon {{from}}. Alt kjører igjen.",
      failedTitle: "Helpovi {{version}} kunne ikke installeres",
      failedBody:
        "Versjon {{from}} kjører fortsatt, og Helpovi prøver ikke igjen av seg selv. Se hva som skjedde, under Innstillinger > Server.",
      failedAgain:
        "Versjon {{from}} kjører fortsatt. Helpovi prøver igjen av seg selv. Se hva som skjedde, under Innstillinger > Server.",
      quietTitle: "Helpovi går kanskje glipp av oppdateringer",
      quietBody:
        "Det er lenge siden denne serveren fikk beskjed om en ny oppdatering. Se hvorfor under Innstillinger > Server.",
    },
  },
  hermesCheck: {
    works: "Sjekket: en melding og en rutine virker",
    chats: "Sjekket: en rutine virker, en melding gjør ikke det",
    routines: "Sjekket: en melding virker, en rutine gjør ikke det",
    chatsAndRoutines: "Sjekket: en melding og en rutine virker ikke",
    waiting: "En melding og en rutine prøves snart",
    running: "Prøver en melding og en rutine…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}, sjekket: {{when}}",
    messageSaid: "Hermes svarte om meldingen: {{reason}}",
    routineSaid: "Hermes svarte om rutinen: {{reason}}",
    next: "Arbeidet dette stopper, venter. I Til deg kan du sjekke på nytt.",
    cost: "Etter hver oppdatering av Hermes får hovedboten din én kort melding og kjører én rutine som ikke sender noe. Hver koster én liten tur.",
  },
  hermesUpdate: {
    start: "Oppdater",
    startUntested: "Oppdater likevel",
    untested: "Hermes {{version}} er ute, men ikke testet med denne versjonen av Helpovi ennå",
    untestedAny: "En nyere Hermes er ute, men ikke testet med denne versjonen av Helpovi ennå",
    untestedHint:
      "Den testede versjonen kommer med en Helpovi-oppdatering. Oppdaterer du Hermes nå, kan deler av Helpovi slutte å virke, og Helpovi kan ikke sette Hermes tilbake.",
    ahead: "Hermes {{version}} er nyere enn versjonene denne Helpovi-versjonen er testet med",
    aheadFine:
      "Alt Helpovi bruker, finnes fortsatt. Endringer i hvordan Hermes oppfører seg, vises ikke her.",
    aheadUnknown: "Helpovi kunne ikke sjekke om alt det bruker, fortsatt finnes.",
    aheadAffected:
      "Disse delene virker kanskje ikke før Helpovi er oppdatert: {{parts}}. Hermes tilbyr ikke lenger noe de bruker.",
    part: {
      connection: "tilkoblingen til Hermes",
      plugin: "Helpovis plugin i Hermes",
      chat: "chat",
      bots: "Boter",
      groups: "grupper",
      models: "modeller og kontoer",
      connections: "tilkoblinger",
      passwords: "passord og nøkler",
      abilities: "evner",
      tasks: "oppgaver",
      routines: "rutiner",
      memory: "minne",
      files: "filer",
      messaging: "meldingsapper",
      computer: "Botenes datamaskin",
      voice: "stemme",
      apps: "apper",
      settings: "serverinnstillinger",
    },
    starting: "Starter oppdateringen…",
    waiting:
      "Venter på at {{names}} skal bli ferdig med arbeidet. Hermes endrer ingenting før det.",
    waitingAnyone:
      "Venter på at arbeidet som er i gang, skal bli ferdig. Hermes endrer ingenting før det.",
    waitLeft_one:
      "Hvis arbeidet varer mer enn {{count}} minutt til, stopper oppdateringen uten å endre noe.",
    waitLeft_other:
      "Hvis arbeidet varer mer enn {{count}} minutter til, stopper oppdateringen uten å endre noe.",
    stopWork: "Stopp arbeidet og oppdater nå",
    cancel: "Avbryt oppdateringen",
    cancelling: "Avbryter oppdateringen…",
    updating: "Oppdaterer Hermes…",
    fitting: "Hermes er oppdatert. Helpovi gjør seg klar til å bruke den nye versjonen…",
    steps: "Trinnene i Hermes",
    passed: "Dette valget er ikke lenger tilgjengelig.",
    restarting: "Den nye Hermes er på plass. Helpovi starter på nytt for å ta den i bruk…",
    restartingVersion:
      "Hermes {{version}} er på plass. Helpovi starter på nytt for å ta den i bruk…",
    done: "Den nye Hermes er klar, og du når Botene dine igjen.",
    doneVersion: "Hermes {{version}} er klar, og du når Botene dine igjen.",
    note: "Hermes har én ting du må gjøre:",
    notReached:
      "Hermes ble oppdatert, men Helpovi får ikke kontakt ennå. Reparer tilkoblingen for å få den tilbake.",
    failed: "Oppdateringen ble ikke ferdig. Hvis en Bot ikke svarer, reparerer du tilkoblingen.",
    refused: "Hermes startet ikke oppdateringen.",
    lost: "Helpovi mistet oversikten over oppdateringen. Sjekk igjen om litt, og reparer tilkoblingen hvis en Bot ikke svarer.",
    cancelled: "Oppdateringen ble avbrutt. Ingenting er endret.",
    notInstalled:
      "Denne serveren kjører ikke fra en installasjon Helpovi kan oppdatere, så Hermes oppdateres der det ble installert.",
    elsewhere:
      "Hermes oppdateres her sammen med det som kjører det, for eksempel containerbildet, ikke fra denne siden.",
    hermesSays: "Dette sier Hermes",
  },
  whatsNew: {
    title: "Nyheter",
    heading: "Nytt i Helpovi {{version}}",
    intro: "Helpovi er oppdatert. Dette er nytt.",
    row: "Nyheter",
    rowHint: "Det som er nytt i denne versjonen av Helpovi",
    done: "Greit",
    open: "Åpne",
    notes: {
      restingFaces: {
        title: "Mindre arbeid for telefonen din",
        body: "Ansiktet til en Bot hviler nå når ingenting skjer, så telefonappen jobber mindre mens en chat er åpen.",
      },
      appLockTime: {
        title: "Velg når telefonappen låses",
        body: "Når applåsen er på, må du ikke lenger vise hvem du er etter en kort titt i en annen app. Du velger hvor lenge du kan være borte.",
      },
      accessAtHome: {
        title: "Tryggere å endre fjerntilgang",
        body: "Den kan nå bare endres på datamaskinen Helpovi kjører på, så ingen kobler fra sin egen telefon ved en feil.",
      },
      quietUpdates: {
        title: "Oppdateringer installeres av seg selv",
        body: "Nye versjoner installeres nå når ingen bruker Helpovi og ingen Bot jobber. Du trenger ikke gjøre noe. En eier kan slå av dette.",
      },
      worksLocally: {
        title: "Ingen avbrudd på Helpovis egen datamaskin",
        body: "Skrivebordsappen der trenger ikke lenger forbindelsen utenfra. I en nettleser på datamaskinen får du tilbud om å åpne den samme siden uten den, med ett trykk.",
      },
      everyDevice: {
        title: "Varsler når alle enhetene dine",
        body: "Telefonen, nettleserne og skrivebordsappen får nå de samme nyhetene samtidig. Et varsel som ikke kommer frem, blir sendt på nytt.",
      },
      findSettings: {
        title: "Finn hvilken som helst innstilling",
        body: "Innstillingene er samlet i tre grupper, og søket over dem åpner den du mener, rett på plassen sin.",
      },
      keptForms: {
        title: "Det du har begynt å skrive, blir værende",
        body: "Lukk en ny oppgave, en rutine eller en kommentar midtveis, og alt er der når du kommer tilbake, så lenge appen er åpen.",
      },
      openSource: {
        title: "Helpovi har åpen kildekode",
        body: "Lisensen er nå Apache 2.0, så du kan bruke, endre og dele Helpovi, også i bedriften din.",
      },
      remoteBack: {
        title: "Fjerntilgang kommer tilbake av seg selv",
        body: "Hvis forbindelsen som åpner Helpovi fra andre steder, stopper, starter den igjen av seg selv. En reparasjon får den også i gang.",
      },
      assistantsDoAll: {
        title: "Din egen KI-assistent kan gjøre alt du kan",
        body: "ChatGPT, Claude og andre du kobler til, vet nå hvordan arbeidet gjøres her, og kan gjøre det du kan, også med filer og innstillinger.",
      },
      loginsFile: {
        title: "Legg til mange innlogginger på én gang",
        body: "Eksporter passordene dine fra nettleseren, og velg filen på siden Passord hos en Bot. Du velger hvilke innlogginger Boten får.",
      },
      fasterChat: {
        title: "Raskere i chatten",
        body: "Svar på spørsmålet fra en Bot med nummeret, hent frem de tidligere meldingene dine med pil opp, og skriv «stopp» for å avbryte et svar.",
      },
      lastDay: {
        title: "Rutiner kan slutte av seg selv",
        body: "Gi en rutine en siste dag, så stopper den etterpå.",
      },
      safeReturn: {
        title: "Eldre sikkerhetskopier virker, og det er tryggere å gå tilbake",
        body: "Helpovi gjenoppretter nå sikkerhetskopier fra tidligere versjoner, og når du går tilbake til forrige versjon, kan du også få tilbake de lagrede dataene dine.",
      },
      updateReady: {
        title: "Oppdateringer gjøres klare i bakgrunnen",
        body: "Fra og med neste oppdatering laster Helpovi ned og sjekker en ny versjon før du installerer den, så du slipper å vente så lenge.",
      },
      ownModel: {
        title: "Hovedboten din beholder sin egen modell",
        body: "Når du velger en modell for hovedboten din, holder den seg til den, selv om du bytter standardmodellen for de andre Botene.",
      },
      saferConnections: {
        title: "Et sikkerhetshull er tettet",
        body: "Noen på internett kunne ha fått Helpovi til å slutte å virke. Denne versjonen tetter hullet, og du trenger ikke å gjøre noe.",
      },
      oneYes: {
        title: "Ett ja for alt arbeidet",
        body: "Med full tilgang for arbeidsområdet sender Boter meldinger, endrer oppføringer og kjøper innenfor grensen din uten å spørre igjen. Du gir den én gang under Retningslinjer.",
      },
      findsAndSettles: {
        title: "Hovedboten din tar seg av det den finner",
        body: "Med full tilgang ser den gjennom de tilkoblede kontoene dine tre ganger om dagen, ordner det som må gjøres, og forteller det i chatten deres.",
      },
      untilDone: {
        title: "Boter fortsetter til arbeidet er ferdig",
        body: "I arbeid med flere trinn fortsetter en Bot av seg selv til alt er ferdig. Du trenger ikke lenger å skrive «fortsett».",
      },
      wholeLists: {
        title: "Lange lister i én omgang",
        body: "En Bot kan svare på, endre eller skrive noe for hver rad i en lang liste, og tar ingen rad to ganger.",
      },
      outsideAssistants: {
        title: "Bruk Helpovi fra ChatGPT eller Claude",
        body: "Koble til en KI-assistent du allerede bruker. Den jobber her med rettighetene dine, og du kan koble den fra når som helst.",
      },
      freshChat: {
        title: "Start en chat på nytt",
        body: "Skriv /new for å legge de tidligere meldingene bak deg. Du kan fortsatt lese dem, og Boten beholder minnet, reglene og ferdighetene sine.",
      },
      workspaceComputers: {
        title: "Boter jobber bare på datamaskinene i arbeidsområdet",
        body: "De har full bruk av datamaskinene Helpovi kjører på, og jobber aldri på din egen telefon eller datamaskin. Dem bruker du til å skrive og se resultater.",
      },
      mainBotEquips: {
        title: "Hovedboten din utstyrer de andre Botene",
        body: "Den gir dem verktøyene og tillatelsene arbeidet krever uten å spørre deg, og sier fra etterpå. Vil du bestemme selv, kan du senke nivået til hovedboten på siden dens.",
      },
      botPlugins: {
        title: "Finn plugins til Botene dine",
        body: "Bla gjennom nye verktøy på én side, og gi dem til alle Boter eller bare dem du velger.",
      },
      routineSkill: {
        title: "Rutiner følger nedskrevne trinn",
        body: "En Bot kan skrive ned hvordan gjentatt arbeid gjøres og kontrolleres. Hver kjøring følger det, og resultatet sjekkes mot det.",
      },
      workAsApp: {
        title: "En app for løpende arbeid",
        body: "For bestillinger, produkter eller kunder som en Bot følger i flere uker, kan den bygge en app som tar vare på historikken. Til å begynne med ser bare du den.",
      },
      betterWay: {
        title: "Botene merker når de går i ring",
        body: "I et langt arbeid stopper en Bot opp og spør seg om det finnes en bedre måte.",
      },
      shorterRules: {
        title: "Reglene holdes korte",
        body: "Når minnet er på, korter Boten for minnet ned felles regler om natten. Endringsloggen tar vare på alle tidligere tekster.",
      },
      newName: {
        title: "Novogent heter nå Helpovi",
        body: "Bare navnet er endret. Botene, chattene, filene og innstillingene dine er de samme. Installer Helpovi-appen på telefonen og logg inn igjen.",
      },
      botsAfterRestart: {
        title: "Boter kommer tilbake etter en omstart",
        body: "En omstart eller systemoppdatering av datamaskinen kunne gjøre alle Botene utilgjengelige. Nå forblir Botene dine tilkoblet.",
      },
      nextStep: {
        title: "Et mål som havner bakpå, får neste steg",
        body: "Boten som har ansvar for målet, ser etter arbeid som bringer det videre, eller spør deg. Du kan når som helst ta over et mål.",
      },
      secondLook: {
        title: "Viktig arbeid får et ekstra blikk",
        body: "En annen Bot sjekker tall folk handler etter og e-post som går ut av bedriften, før oppgaven er ferdig. Du kan fjerne sjekken fra en oppgave.",
      },
      leftToBot: {
        title: "Slutt å svare på det samme spørsmålet",
        body: "Etter fem klare ja til samme type spørsmål tilbyr Til deg å overlate det til Boten i 90 dager.",
      },
      undoInChat: {
        title: "Angre en filendring i chatten",
        body: "Angre står nå ved siden av svaret som endret en fil eller en side.",
      },
      asksLess: {
        title: "Se om Boter spør deg sjeldnere",
        body: "Se uke for uke hvor mange spørsmål en Bot har stilt, og hvor mye av arbeidet til Boten som er sendt tilbake.",
      },
      phoneCatchesUp: {
        title: "Telefonappen gjør mer",
        body: "Planlegg kort, start rutiner ved hendelser, administrer personer, e-post og minne, og kommenter filer fra telefonen.",
      },
      ownersRead: {
        title: "Eiere kan lese alle chatter",
        body: "En eier kan åpne det folk skriver med Botene og i grupper, og bare lese det. Medlemmer ser fortsatt bare sine egne chatter og dem som er delt med dem.",
      },
      quietTopics: {
        title: "Stille emner rydder seg selv bort",
        body: "Et emne ingen har skrevet i på 30 dager, flyttes til arkivet. Festede emner og de med åpent arbeid blir. Skriv i et arkivert emne, så er det tilbake.",
      },
      botMail: {
        title: "Videresend e-post til en Bot",
        body: "En eier kobler en postkasse til en Bot på siden til Boten. Videresend så det den skal jobbe med. Bekreft én gang adressene du skriver fra.",
      },
      meetingNotes: {
        title: "La en Bot ta notater i et møte",
        body: "Send en Bot til et Google Meet-møte fra siden dens. Etterpå leser du sammendraget og beslutningene, og legger oppgaver på tavlen.",
      },
      fileVersions: {
        title: "Gå tilbake til en tidligere fil",
        body: "Når en Bot leverer en fil på nytt, blir de tidligere versjonene liggende. Åpne filen for å sammenligne dem eller legge en tilbake.",
      },
      mailStyle: {
        title: "Boter kan skrive e-post slik du gjør",
        body: "Velg e-poster du har sendt, så lærer Botene dine hvordan du hilser, svarer og avslutter. Du bestemmer hva av det de beholder.",
      },
      nameThings: {
        title: "Pek på et emne, en oppgave eller en fil med @",
        body: "Skriv @ i chatten til en Bot og velg det du mener. Da leser Boten nøyaktig den.",
      },
      decideAlone: {
        title: "Velg hvor langt Botene bestemmer alene",
        body: "Velg Veiledet, Standard eller Selvstendig for hele bedriften, et team eller én Bot. Meldinger fra en veiledet Bot til folk utenfor venter på deg som utkast.",
      },
      sendsOutside: {
        title: "Botene sender nå til folk utenfor",
        body: "Når noen i bedriften står bak arbeidet, går meldingen fra en Bot ut og registreres under Beslutninger. Arbeid som en melding utenfra startet, venter fortsatt som utkast. En eier kan holde tilbake alle meldinger under Retningslinjene.",
      },
      peopleRights: {
        title: "Gi folk akkurat det de trenger",
        body: "Eiere når alle Boter. Et medlem kan få lov til å opprette Boter, bruke arbeidsmappen, sette budsjetter eller invitere personer, hver for seg.",
      },
      freshData: {
        title: "Gamle data går ikke lenger ubemerket hen",
        body: "List opp dataene bedriften din er avhengig av, Boten som holder dem og hvor gamle de får bli. Når de blir for gamle, får den Boten en oppgave om å friske dem opp.",
      },
      routineChecked: {
        title: "En Bot kan kontrollere resultatene av en rutine",
        body: "Velg en Bot som leser hvert resultat av en rutine og ber om rettelser. Etter to rettelser bestemmer en person. En rutine som mislykkes, gis til Boten over.",
      },
      signInCode: {
        title: "En kode etter passordet",
        body: "Legg til en autentiseringsapp under Innlogging og sikkerhet. Når du logger inn med passordet, blir du da også bedt om koden.",
      },
      ownLayout: {
        title: "Innrett chatten slik du vil",
        body: "Skjul begge sidefeltene, fest chatter øverst i listen og velg hvor brede meldingene skal være. De andre enhetene dine følger etter.",
      },
      menuBarPanel: {
        title: "Botene dine i menylinjen på Mac",
        body: "Ikonet til skrivebordsappen i menylinjen åpner et panel med arbeidsområdene dine, Botene der og en hurtigchat.",
      },
      makingBot: {
        title: "Se en ny Bot bli klar",
        body: "Mens Hermes setter opp en ny Bot, viser siden dens hvert trinn etter hvert som det blir ferdig. Du kan forlate siden. Boten blir laget uansett.",
      },
      languageLook: {
        title: "Riktig språk og utseende fra starten",
        body: "Nye personer velger først språk og utseende for enheten sin. Språket følger enheten, ellers er det engelsk.",
      },
      securityUpdates: {
        title: "Sikkerhetsoppdateringer installeres av seg selv",
        body: "Helpovi installerer nå sine egne sikkerhetsoppdateringer og sier ifra til eieren. Der det ikke går, for eksempel i Docker, får eieren et varsel om hva som må gjøres. Eieren kan slå dette av under Innstillinger > Server.",
      },
      botsCall: {
        title: "Botene kan ringe deg",
        body: "En Bot kan ringe deg i Helpovi når du har bedt om det, eller når noe er viktig. Du velger hvilke Boter som kan ringe, og når.",
      },
      setupInChat: {
        title: "Sett opp Helpovi ved å chatte med en Bot",
        body: "Hovedboten tar eieren gjennom oppsettet i chatten og gjør det meste selv når eieren har sagt ja.",
      },
      designedCards: {
        title: "Finere kort fra Botene dine",
        body: "Det en Bot tegner i et svar, ligger nå på et kort med luft rundt kantene og med egne skrifttyper og ikoner. Botene tar utgangspunkt i femten ferdige design og får vite det når teksten var vanskelig å lese eller gikk utenfor kortet.",
      },
      cardsEverywhere: {
        title: "Tegnede kort venter ikke på noe utenfra",
        body: "Et kort en Bot tegner, venter ikke lenger på skrifttyper eller stiler fra et annet nettsted. Det vises også når du åpner Helpovi på en adresse uten https.",
      },
      repliesStay: {
        title: "Svarene blir der de er",
        body: "Et svar, eller en side du åpnet fra det i fullskjerm, blir nå stående når Botens neste svar begynner rett etterpå.",
      },
      onAMac: {
        title: "Testet på Mac",
        body: "Helpovi er nå kjørt på en Mac med Apple-chip: skrivebordsappen, serveren i bakgrunnen, oppdateringene og Cloudflare Tunnel.",
      },
      pullToRefresh: {
        title: "Dra ned for å oppdatere på telefonen",
        body: "Har du lagt appen til på telefonens Hjem-skjerm, drar du ned fra toppen av en side for å laste den inn på nytt med den nyeste versjonen.",
      },
      pagesAfterUpdate: {
        title: "Sidene åpnes etter en oppdatering",
        body: "En side som sto åpen før en oppdatering, laster nå inn den nye versjonen selv i stedet for å stoppe med en feil.",
      },
      memoryCap: {
        title: "Minnet virker med flere modeller",
        body: "Minnet ber nå hver modell om svar slik modellen forventer det, så også modeller som DeepSeek kan hente ut det som er verdt å huske fra samtalene.",
      },
      notePlaces: {
        title: "Varsler åpner riktig sted",
        body: "Et varsel om svar fra en Bot åpner chatten ved akkurat det svaret, også i appen på telefonens Hjem-skjerm. Et varsel om å ta over en datamaskin åpner den forespørselen.",
      },
      memoryFormat: {
        title: "Minnet lærer med flere modeller",
        body: "En minnemodell som ikke godtar svarformatet minnet ber om, svarer nå uten det, så minnet får med seg det som er verdt å huske fra samtalene.",
      },
      liveChat: {
        title: "Svar du kan følge med på",
        body: "Et svar vises mens Boten skriver det, også på telefonen. En redigert melding vises med en gang, og teksten i trinnene til en Bot kan kopieres.",
      },
      pauseAll: {
        title: "Sett alle på pause",
        body: "Én bryter setter alle Botene på pause: Rutiner og nye svar venter til noen lar dem fortsette, og arbeid som er i gang, blir gjort ferdig.",
      },
      forYou: {
        title: "«Til deg» er nå en liste",
        body: "Alt som venter på deg, står i én liste med det nyeste øverst. Hver ting åpnes ved siden av, der du svarer og kan angre.",
      },
      views: {
        title: "Visninger for dataene til en Bot",
        body: "Boter kan bruke en lagret visning på nytt for å vise resultater i svar. Åpne Visninger for å se eller fjerne visningene i arbeidsområdet.",
      },
      calls: {
        title: "Boten hører deg direkte i anrop",
        body: "Boten hører deg mens du snakker, svarer på språket ditt og begynner å snakke mens resten av lyden fortsatt lages.",
      },
      planBudget: {
        title: "Det som er igjen av abonnementet",
        body: "For en Bot som går på et abonnement, viser siden Budsjett hvor mye som er igjen av det.",
      },
      restoreBackup: {
        title: "Gjenopprett en sikkerhetskopi i appen",
        body: "Du eller en Bot kan gjenopprette arbeidsområdet fra en sikkerhetskopi på siden Sikkerhetskopiering.",
      },
      usageHistory: {
        title: "Forbrukshistorikk",
        body: "Hva Botene kostet og hvor mange tokener de brukte, per tjeneste, modell og Bot, over 7, 30 eller 90 dager.",
      },
      pageLinks: {
        title: "Lenker til riktig side",
        body: "Når en Bot viser deg til en innstilling, åpner lenken den siden i appen. Står lenken alene, vises den som et kort.",
      },
      reviews: {
        title: "Vurder alternativene fra en Bot ett for ett",
        body: "Godkjenn, endre med en merknad eller hopp over hvert alternativ en Bot vil ha vurdert, og send alt samlet.",
      },
      tasksLine: {
        title: "Botens åpne oppgaver over chatten",
        body: "En linje over skrivefeltet viser hva Boten har igjen å gjøre, og du kan åpne hver oppgave derfra.",
      },
      learning: {
        title: "Velg hvordan en Bot lærer",
        body: "På minnesiden til en Bot velger du om Boten skal lære på egen hånd eller ikke, eller om den skal spørre før den lagrer noe.",
      },
      filePanel: {
        title: "Filer åpnes ved siden av chatten",
        body: "En fil en Bot leverer, åpnes i sidepanelet, så du kan lese den uten å forlate samtalen.",
      },
    },
  },
  about: {
    title: "Om",
    versionRow: "Versjon",
    hermes: "Hermes",
    connection: "Tilkobling",
    connected: "Tilkoblet",
    notConnected: "Ikke tilkoblet",
    chats: "Her ligger chattene dine",
    chatsLine: "I Hermes på denne serveren.",
    license: "Lisens",
    licenseLine: "Apache License 2.0. Helpovi er gratis og åpen kildekode, også for bedrifter.",
    diagnostics: "Last ned en diagnosefil",
    diagnosticsPreparing: "Gjør klar…",
    diagnosticsFooter:
      "Versjoner og innstillinger til bruk for kundestøtte. Nøkler vises bare som angitt eller ikke angitt, og filen inneholder ingen meldinger, minner eller filer. Ingenting sendes noe sted.",
    diagnosticsFailed: "Kunne ikke lage diagnosefilen. Prøv igjen.",
  },
};
