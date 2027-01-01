import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "Instellingen",
  loadError:
    "De server is nu niet bereikbaar. Controleer of de server draait en probeer het opnieuw.",
  hermesOffline:
    "Hermes is nu niet bereikbaar. Controleer of Hermes draait en probeer het opnieuw.",
  repair: {
    intro:
      "Bij het herstellen wordt Hermes opnieuw opgezocht, de gatewayservice bijgewerkt en de verbinding gecontroleerd. De gegevens van je werkruimte blijven zoals ze zijn.",
    start: "Verbinding herstellen",
    running: "Herstellen…",
    reason: "Melding van Hermes",
    done: "Hersteld. Helpovi heeft weer verbinding met Hermes.",
    restarting: "Hersteld. Helpovi start opnieuw om de verbinding te gebruiken…",
    notDone: "Hermes is nog steeds niet bereikbaar. In de laatste stappen hierboven zie je waarom.",
    failed: "Het herstellen is halverwege gestopt. Probeer het opnieuw.",
    notInstalled: "Deze server draait niet vanuit een installatie die Helpovi kan herstellen.",
  },
  readOnly: "Alleen een eigenaar kan dit wijzigen.",
  mainBot: {
    fallback: "Je hoofdbot",
  },
  sections: {
    label: "Onderdelen van de instellingen",
    setup: "Installatie",
    account: "Account",
    company: "Werkruimte",
    models: "Modellen",
    notifications: "Meldingen",
    security: "Beveiliging",
    assistants: "AI-assistenten",
    remoteAccess: "Toegang op afstand",
    backups: "Back-ups",
    memory: "Geheugen",
    server: "Server",
    changes: "Logboek",
    deleted: "Verwijderd",
    about: "Over Helpovi",
  },
  groups: {
    you: "Jij",
    workspace: "Werkruimte en Bots",
    server: "Server en toegang",
  },
  search: {
    label: "Instellingen zoeken",
    results: "Gevonden instellingen",
    found_one: "{{count}} instelling gevonden",
    found_other: "{{count}} instellingen gevonden",
    none: "Geen instellingen gevonden. Probeer een ander woord.",
    everywhere: "In heel Helpovi zoeken",
  },
  frame: {
    person: "{{name}}, {{title}}",
    line: "{{company}} · {{person}}",
  },
  index: {
    titleEmail: "{{title}} · {{email}}",
    services_one: "{{count}} dienst",
    services_other: "{{count}} diensten",
    quiet: "Stil {{start}}–{{end}}",
    devices_one: "{{count}} apparaat",
    devices_other: "{{count}} apparaten",
    version: "Versie {{version}}",
    serverHealthy: "Werkt goed",
    serverDegraded: "Vraagt aandacht",
    serverUnreachable: "Hermes is niet bereikbaar",
  },
  account: {
    title: "Account",
    intro: "Mensen in deze werkruimte zien je naam en foto.",
  },
  company: {
    title: "Werkruimte",
    intro: "Iedereen in deze werkruimte ziet dezelfde naam, dezelfde kleur en hetzelfde logo.",
    name: "Naam",
    nameHint: "Staat naast het pictogram van de werkruimte, in menu’s en op de pagina Werkruimte.",
    nameFailed: "De naam is niet opgeslagen. Probeer het opnieuw.",
    saveName: "Naam opslaan",
    timeZone: "Tijdzone",
    timeZoneNote:
      "Nieuwe routines en weekrapporten volgen deze klok. Routines die je al hebt, houden hun eigen tijdzone.",
    timeZoneFailed: "De tijdzone is niet opgeslagen. Probeer het opnieuw.",
    contents: "In deze werkruimte",
    teams: "Teams",
    budget: "Budget",
    monthlyLimit: "Maandlimiet",
    noLimit: "Geen",
    spent: "Deze maand uitgegeven",
    spentShare: "{{spent}} · {{share}}%",
  },
  rows: {
    models: "Modellen",
    modelsNone: "Nog geen",
    bots: "Bots",
    people: "Mensen",
    transfer: "Verhuizen en overdragen",
    backupsOn: "Aan",
    backupsOff: "Uit",
  },
  chat: {
    title: "Chat",
    steps: "Stappen tonen terwijl een Bot werkt",
    stepsNote:
      "Staat dit uit, dan zie je alleen de laatste stap. Tik erop om alle stappen te zien.",
    lookout: "Kanttekeningen terwijl een Bot werkt",
    lookoutNote:
      "Is een Bot langer voor je bezig geweest, dan wordt de chat kort nagelopen. Je krijgt hooguit één ding te zien dat je niet had willen missen. Dit gebeurt met het model van de Bot zelf.",
    suggest: "Mijn volgende bericht voorstellen",
    suggestNote:
      "Na een antwoord toont het lege berichtveld wat je hierna zou kunnen vragen. Het wordt pas verstuurd als jij het verstuurt. Elk voorstel is nog een kort verzoek aan het eigen model van de Bot, wat een beetje kost.",
  },
  appearance: {
    title: "Uiterlijk",
    theme: "Thema",
    system: "Systeem",
    light: "Licht",
    dark: "Donker",
    sample: "A",
    textSize: "Tekstgrootte",
    small: "Kleine tekst",
    default: "Standaardgrootte",
    large: "Grote tekst",
    larger: "Grotere tekst",
    largest: "Grootste tekst",
    note: "Wordt bij je account bewaard, zodat het er op elk apparaat waarop je inlogt hetzelfde uitziet.",
    columnsNote: "Alleen de pagina blijft in beeld. Haal ze terug met {{keys}}",
    companyColour: "Kleur van de werkruimte",
    companyColourNote:
      "Het pictogram boven in het menu heeft voor iedereen deze kleur. Kies een kleur waaraan je je werkruimtes uit elkaar houdt.",
    companyColourFailed: "De kleur is niet gewijzigd. Probeer het opnieuw.",
    companyLogo: "Logo van de werkruimte",
    companyLogoNote:
      "Iedereen ziet dit logo links op een breed scherm, in het browsertabblad en in de lijst met werkruimtes van de desktopapp.",
    companyLogoFailed: "Het logo is niet gewijzigd. Probeer het opnieuw.",
  },
  picture: {
    choose: "Afbeelding kiezen",
    change: "Wijzigen",
    remove: "Verwijderen",
    unreadable:
      "Helpovi kan dit bestand niet als afbeelding lezen. Kies een PNG, JPEG, WebP of SVG.",
  },
  profile: {
    title: "Profiel",
    picture: "Je foto",
    pictureNote: "Iedereen in deze werkruimte ziet je foto naast je naam.",
    pictureFailed: "De foto is niet gewijzigd. Probeer het opnieuw.",
    name: "Naam",
    nameHint: "De naam die mensen in deze werkruimte zien.",
    nameEmpty: "Vul een naam in.",
    nameFailed: "De naam is niet gewijzigd. Probeer het opnieuw.",
    save: "Opslaan",
    email: "E-mailadres",
  },
  language: {
    title: "Taal",
    beta: "{{name}} (bèta)",
  },
  timeZone: {
    title: "Tijdzone",
    note: "Alle tijden die je ziet en instelt, volgen deze klok.",
    device: "Automatisch ({{zone}})",
    server: "De klok van de server",
    company: "De klok van de werkruimte",
  },
  signOut: "Uitloggen",
  signingOut: "Uitloggen…",
  signOutFailed: "Uitloggen is niet gelukt. Controleer je verbinding en probeer het opnieuw.",
  backups: {
    title: "Back-ups",
    intro:
      "Helpovi maakt volgens je eigen schema een back-up van de gegevens, de accounts, de werkmap en het geheugen van de werkruimte. Ook de Bots, gesprekken en routines op elke gekoppelde computer gaan mee.",
    unavailable:
      "Deze server draait zonder installatiemap en maakt dus geen back-ups. Stop Helpovi en kopieer de gegevensmap zelf.",
    unavailableRestore:
      "Wil je terug naar een eerdere situatie, stop dan Helpovi, zet de gegevensmap terug uit je eigen kopie en start Helpovi opnieuw.",
    off: {
      title: "Volgens schema een back-up van de werkruimte maken",
      body: "Elke back-up is versleuteld met een herstelsleutel die alleen jij hebt. Zonder die sleutel kan niemand een back-up openen, ook Helpovi niet.",
      start: "Back-ups aanzetten",
      bodyKept:
        "Back-ups gaan verder met de herstelsleutel die je eerder hebt opgeslagen. Heb je die niet meer, maak dan een nieuwe.",
      resume: "Aanzetten met de opgeslagen sleutel",
    },
    key: {
      title: "Je herstelsleutel",
      body: "Bewaar de sleutel in een wachtwoordmanager, of print de sleutel en berg die veilig op. Je opent er elke back-up mee die vanaf nu wordt gemaakt. Helpovi bewaart de sleutel niet en kan die niet nog een keer tonen.",
      replacing:
        "Eerdere back-ups gaan alleen open met de oude sleutel. Bewaar die sleutel totdat die back-ups er niet meer zijn.",
      copy: "Kopiëren",
      copied: "Gekopieerd",
      save: "Opslaan als bestand",
      fileName: "helpovi-herstelsleutel.txt",
      fileText:
        "# Herstelsleutel van Helpovi\n# Hiermee open je de back-ups die met deze sleutel zijn gemaakt: helpovi restore --key-file <dit bestand>, of age -d -i <dit bestand>.\n{{key}}\n",
      saved: "Ik heb de herstelsleutel opgeslagen",
      turnOn: "Back-ups aanzetten",
      useNew: "Nieuwe sleutel gebruiken",
      cancel: "Annuleren",
      failed: "Een sleutel maken is niet gelukt. Probeer het opnieuw.",
      gone: "Na deze herstelsleutel is er nog een gemaakt, dus back-ups gebruiken deze niet. Maak een nieuwe sleutel en sla die op.",
    },
    status: {
      title: "Status",
      last: "Laatste back-up",
      never: "Nog geen",
      next: "Volgende back-up",
      soon: "Over een paar minuten",
      running: "Back-up maken",
      now: "Nu back-up maken",
      failed: "De laatste back-up is mislukt",
    },
    steps: {
      hermes: "Back-up van de Bots maken",
      database: "Back-up van de gegevens van Helpovi maken",
      memory: "Back-up van het geheugen maken",
      archive: "Back-up versleutelen",
      folder: "Naar de map kopiëren",
      s3: "Naar de opslag uploaden",
    },
    problems: {
      off: "Er is nog geen herstelsleutel voor de back-ups.",
      notInstalled: "Deze server maakt geen back-ups.",
      busy: "Er wordt al een back-up gemaakt of teruggezet. Probeer het opnieuw zodra dat klaar is.",
      changed:
        "Bots waren aan het werk terwijl de back-up werd gemaakt, dus er is geen back-up bewaard. Probeer het opnieuw als ze klaar zijn.",
      hermes:
        "Hermes kon geen back-up van zichzelf maken. Controleer of Hermes draait en probeer het opnieuw.",
      database: "De gegevens van Helpovi konden niet worden gelezen.",
      archive:
        "De back-up kon niet worden opgeslagen. Controleer hoeveel schijfruimte er vrij is op de server.",
    },
    missingMachines:
      "In de laatste back-up ontbreken gegevens van een of meer gekoppelde computers. Verbind ze opnieuw en maak een nieuwe back-up voordat je de werkruimte terugzet.",
    missingMemory:
      "De database van het geheugen zit niet in de laatste back-up, omdat de achtergrondservice van het geheugen niet draaide. Kijk bij Instellingen > Geheugen.",
    missingHermesFiles:
      "Hermes heeft een paar bestanden niet in de laatste back-up opgenomen. De rest zit er wel in.",
    missingMemoryElsewhere:
      "Het geheugen draait als eigen dienst waarvan Helpovi hiervandaan geen back-up kan maken, dus de database zit niet in de back-up. Maak er een back-up van waar die draait. Terugzetten laat die zoals die is.",
    sameVolume:
      "Helpovi draait in een container en deze back-ups staan in hetzelfde volume als de werkruimte. Gaat dat volume verloren, dan ook de back-ups. Stel hieronder Kopiëren naar S3-opslag in, of download een back-up en bewaar die ergens anders.",
    leftOut: {
      title: "Niet in een back-up",
      signIns:
        "De sites waarop Bots in hun browser zijn ingelogd. Log ze na het terugzetten opnieuw in.",
      downloads:
        "Wat de tools van Bots opnieuw kunnen downloaden, zoals lokale modellen, programma’s en caches. Het eerste gebruik na het terugzetten duurt langer.",
      memory: "De database van een geheugendienst die Helpovi niet zelf draait.",
    },
    folderFailed: "De laatste back-up kon niet naar de map worden gekopieerd.",
    s3Failed: "De laatste back-up kon niet naar de opslag worden geüpload.",
    kept: {
      title: "Op de server",
      footer_one: "In {{location}} op de server. Op elke plek bewaart Helpovi alleen de nieuwste.",
      footer_other:
        "In {{location}} op de server. Op elke plek bewaart Helpovi de {{count}} nieuwste.",
      incomplete: "Onvolledige back-up",
      memory: "met geheugen",
      beforeRestore: "vóór het terugzetten gemaakt",
      download: "Back-up van {{date}} downloaden",
      none: "Zodra de eerste back-up klaar is, zie je die hier.",
    },
    schedule: {
      title: "Wanneer",
      shortcuts: "Snelle keuzes",
      nightly: "Elke nacht om 04:00",
      sixHours: "Elke 6 uur",
      hourly: "Elk uur",
      weekly: "Op zondag om 04:00",
      custom: "Aangepast",
      clock: "Volgens de klok van de server ({{zone}}).",
      label: "Cron-expressie",
      hint: "Minuut, uur, dag van de maand, maand en dag van de week, volgens de klok van de server ({{zone}}).",
      next: "Volgende: {{runs}}.",
      invalid:
        "Dit is geen geldig schema. Vul vijf velden in, bijvoorbeeld 0 4 * * * voor elke nacht om 04:00.",
      save: "Opslaan",
      footer:
        "Stond de server uit tijdens een geplande back-up, dan wordt die gemaakt zodra de server weer aan is. Met “Nu back-up maken” maak je er op elk moment zelf een.",
    },
    keep: {
      title: "Bewaren",
      label: "Aantal back-ups per plek",
      roomLabel: "Maximale ruimte per plek, in GB",
      roomHint:
        "Laat dit leeg voor geen limiet. De oudste verdwijnen eerst. De nieuwste blijft, ook als die groter is.",
      roomInvalid: "Vul een heel aantal GB in of laat dit leeg.",
      hint: "Bij elke nieuwe back-up verdwijnt de oudste.",
      invalid: "Vul een heel getal in van 1 tot en met {{max}}.",
      save: "Opslaan",
    },
    folder: {
      title: "Naar een map kopiëren",
      footer:
        "Een map op de computer van de server, bijvoorbeeld op een andere schijf of een map die een synchronisatie-app uploadt. Elke back-up wordt ook daarheen gekopieerd.",
      label: "Map",
      hint: "Het volledige pad van een bestaande map, bijvoorbeeld /mnt/backup/helpovi",
      none: "Geen",
      save: "Opslaan",
      remove: "Stoppen met kopiëren",
      unwritable:
        "Helpovi kan niets in deze map opslaan. Controleer of de map bestaat en of de server er schrijfrechten voor heeft.",
    },
    s3: {
      title: "Naar S3-opslag kopiëren",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2 of andere opslag met de S3-API. Elke back-up wordt ook daarheen geüpload, versleuteld.",
      endpoint: "Endpoint",
      endpointHint:
        "Bijvoorbeeld https://<account>.r2.cloudflarestorage.com of https://s3.eu-central-1.amazonaws.com",
      region: "Regio",
      regionHint: "auto voor Cloudflare R2",
      bucket: "Bucket",
      prefix: "Map in de bucket",
      prefixHint: "Optioneel, eindigt op /, bijvoorbeeld helpovi/",
      accessKeyId: "Access key ID",
      secretAccessKey: "Secret access key",
      secretKept: "Laat leeg om de opgeslagen key te behouden",
      save: "Controleren en opslaan",
      remove: "Stoppen met uploaden",
      refused:
        "De opslag heeft de access key geweigerd ({{code}}). Controleer de bucket en de rechten van de key.",
      unreachable: "De opslag is niet bereikbaar. Controleer het endpoint.",
      needsSecret: "Vul de secret access key in.",
    },
    recovery: {
      title: "Herstelsleutel",
      newKey: "Nieuwe herstelsleutel maken",
      newKeyHint: "Voor als iemand anders je sleutel misschien heeft gezien",
    },
    turnOff: "Back-ups uitzetten",
    turnedOff: "Back-ups staan uit",
    undo: "Ongedaan maken",
    saved: "Instellingen voor back-ups opgeslagen",
    row: {
      failed: "Laatste back-up mislukt",
      copyFailed: "Laatste kopie mislukt",
    },
    tell: {
      title: "Back-ups maken lukt niet",
      copyTitle: "Back-ups worden niet gekopieerd",
      body: "{{why}} Helpovi probeert het opnieuw op het volgende geplande tijdstip. Bekijk wat er nodig is bij [Instellingen > Back-ups](/settings/backups).",
    },
    restore: {
      title: "Terugzetten",
      footer:
        "Helpovi maakt eerst een back-up van deze server, zodat je het terugzetten ongedaan kunt maken. Bij het terugzetten worden de gegevens van de werkruimte vervangen en wordt iedereen uitgelogd. Is een Bot na de back-up bij iemand weggehaald, dan blijft dat zo. Op een nieuwe computer houden eerst alleen de eigenaren hun Bots. Met Ongedaan maken bij “Recente wijzigingen in het organogram” op de pagina Organogram krijgt iedereen in één keer de eigen Bots terug.",
      pairing:
        "Open op elke gekoppelde computer de desktopapp van Helpovi. Gebruik daar het archief van die computer uit de teruggezette back-up en een nieuwe koppelcode uit de werkruimte.",
      start: "Back-up terugzetten",
      startHint: "Van de server, uit de map, uit de opslag of uit een bestand op dit apparaat",
      container:
        "Helpovi draait hier in een container. Terugzetten stopt de container en zet de back-up op zijn plaats als die opnieuw start. Docker en Coolify starten hem vanzelf, tenzij het herstartbeleid uit staat. Start hem dan zelf.",
      noService: {
        title: "Deze server kan zichzelf niet opnieuw starten",
        body: "Helpovi stopt om een back-up terug te zetten, en hier is geen achtergrondservice die Helpovi daarna weer start. Voer op de computer van de server helpovi restore uit met het back-upbestand.",
      },
      last: "Laatst teruggezet",
      stages: {
        fetching: "Back-up uit de opslag downloaden",
        opening: "Back-up openen",
        undoPoint: "Back-up maken van wat er nu staat, zodat je terug kunt",
        stopping: "Helpovi en de Bots stoppen",
        hermes: "Bots terugzetten",
        database: "Gegevens van Helpovi terugzetten",
        workspace: "Werkmap terugzetten",
        memory: "Geheugen terugzetten",
        starting: "Helpovi weer starten",
      },
      restarting:
        "Helpovi staat stil terwijl de back-up wordt teruggezet. Daarna gaat deze pagina vanzelf verder.",
      done: "De back-up van {{date}} is op deze server teruggezet.",
      undo: "Wil je dit ongedaan maken, zet dan met dezelfde herstelsleutel de back-up terug die er net voor is gemaakt ({{backup}}).",
      changedUndo:
        "Een deel van de back-up is teruggezet. Wil je terug naar hoe het was, zet dan met dezelfde herstelsleutel de back-up terug die er net voor is gemaakt ({{backup}}).",
      hermesNote: "Hermes heeft een paar bestanden weggelaten.",
      hermesSays: "Melding van Hermes",
      workspaceAside: "De werkmap die hier stond, vind je nu op de server als {{folder}}.",
      memoryFailed:
        "Het geheugen terugzetten is niet gelukt. Bij Instellingen > Geheugen zie je wat er nodig is.",
      signIn:
        "Helpovi is terug, met de accounts uit de back-up. Log in met een account zoals het toen was om te zien hoe het terugzetten is verlopen.",
      signInAction: "Inloggen",
      notBack:
        "Helpovi is nog niet terug. Laad deze pagina over een paar minuten opnieuw. Komt het niet terug, start Helpovi of de container waarin het draait dan op de computer van de server.",
      problems: {
        notInstalled: "Deze server heeft geen installatie waarop je een back-up kunt terugzetten.",
        noService:
          "Er is geen achtergrondservice die deze server na het terugzetten weer start. Voer helpovi restore uit op de computer van de server.",
        busy: "Er wordt al een back-up gemaakt of teruggezet. Probeer het opnieuw zodra dat klaar is.",
        updating: "Hermes wordt bijgewerkt. Zet de back-up terug zodra de update klaar is.",
        noFile: "De back-up staat niet meer op dezelfde plek. Kies het bestand opnieuw.",
        fetch:
          "De back-up downloaden uit de opslag is niet gelukt. Controleer “Naar S3-opslag kopiëren” en probeer het opnieuw.",
        wrongKey: "Deze herstelsleutel past niet op de back-up.",
        notABackup:
          "Helpovi kon deze back-up niet controleren. Kies een andere, volledige back-up.",
        otherVersion:
          "Een nieuwere versie van Helpovi of Hermes heeft deze back-up gemaakt, dus er is niets gewijzigd. Werk eerst Helpovi hier bij en zet de back-up daarna terug.",
        otherAccess:
          "De accounts of rechten zijn sinds deze back-up gewijzigd, of hij komt uit een andere werkruimte, dus er is niets gewijzigd. Zet hem terug in een nieuwe, lege Helpovi voordat iemand er een account aanmaakt.",
        undoPoint:
          "Er kon vooraf geen back-up worden gemaakt van wat er nu staat. Daarom is er niets teruggezet.",
        hermesRefused:
          "Hermes heeft de back-up geweigerd en niets teruggezet. Aan deze Helpovi is niets veranderd.",
        failed: "Het terugzetten is halverwege gestopt.",
        lost: "Het terugzetten is gestopt, maar het is niet bekend hoe het is afgelopen.",
      },
      sheet: {
        title: "Back-up terugzetten",
        description:
          "De back-up die je kiest, vervangt de gegevens van de werkruimte op deze server.",
        backup: "Back-up",
        choose: "Back-up kiezen",
        loadFailed: "De back-ups laden lukt nu niet.",
        none: "Hier staan nog geen back-ups. Upload er een vanaf dit apparaat.",
        incomplete:
          "Om de werkruimte terug te zetten heb je een volledige back-up nodig. Kies een andere back-up of upload een bestand.",
        unverified: "Niet gecontroleerd",
        checkOnOpen:
          "Dit bestand is nog niet gecontroleerd. Helpovi controleert het met je herstelsleutel voordat er gegevens worden vervangen.",
        places: {
          here: "Op de server",
          folder: "In de map",
          s3: "In de opslag",
        },
        unread: {
          folder:
            "De map met de kopieën kon niet worden gelezen. De back-ups daarin staan dus niet in de lijst.",
          s3: "De opslag is niet bereikbaar. De back-ups daarin staan dus niet in de lijst.",
        },
        upload: "Back-upbestand uploaden",
        uploading: "{{name}} uploaden: {{percent}}",
        uploaded: "Van dit apparaat: {{name}}",
        uploadFailed: "De upload is gestopt. Probeer het opnieuw.",
        uploadNoRoom:
          "Op de schijf van de server is geen ruimte voor deze back-up. Maak ruimte vrij en probeer het opnieuw.",
        cancelUpload: "Upload annuleren",
        key: "Herstelsleutel",
        keyHint:
          "De sleutel die je hebt opgeslagen toen je back-ups aanzette. Die begint met AGE-SECRET-KEY-PQ-1.",
        warning:
          "Helpovi maakt een back-up van de huidige gegevens, vervangt ze en logt iedereen uit. Log na het opnieuw starten in met een account uit de back-up.",
        run: "Terugzetten",
      },
    },
    moving: {
      title: "Verhuizen naar een andere computer",
      steps:
        "Maak een volledige back-up en zet de oude server uit, zodat de Bots maar op één plek draaien. Installeer dezelfde versie van Helpovi op de nieuwe computer. Voer daar, voordat iemand een account aanmaakt, helpovi restore uit met het back-upbestand en je herstelsleutel.",
    },
  },
  remoteAccess: {
    title: "Toegang op afstand",
    intro:
      "Hoe telefoons en andere computers deze Helpovi bereiken: thuis, op kantoor of waar dan ook.",
    now: "Nu",
    alsoAt: "Ook bereikbaar via {{addresses}}.",
    reach: {
      checking: "Controleren of het adres opent",
      open: "Bereikbaar",
      silent: "Niet bereikbaar",
      silentWith: {
        cloudflare:
          "Helpovi heeft geprobeerd de tunnel opnieuw te starten. Controleer de internetverbinding van deze computer en het domein in je Cloudflare-account.",
        cloudflareToken:
          "Controleer in het dashboard van Cloudflare of de tunnel verbonden is en of de public hostname naar deze computer verwijst.",
        tailscale: "Controleer of Tailscale op deze computer verbonden is.",
        proxy: "Controleer of de proxy draait en dit adres doorstuurt naar Helpovi.",
        local: "Dit adres opent alleen op deze computer.",
        lan: "Dit adres opent alleen op apparaten in hetzelfde netwerk.",
      },
      again: "Opnieuw controleren",
    },
    choose: "Wijzigen in",
    kinds: {
      local: "Alleen deze computer",
      lan: "Lokaal netwerk",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel met een token",
      tailscale: "Tailscale",
      proxy: "Eigen domein en reverse proxy",
    },
    hints: {
      local: "Gaat alleen op deze computer open, via {{address}}.",
      lan: "Apparaten in hetzelfde netwerk openen {{address}}. Toegangssleutels en meldingen werken alleen met HTTPS, dus log daar in met je wachtwoord.",
      lanNone: "Deze computer heeft geen adres in een lokaal netwerk.",
      cloudflare:
        "Aanbevolen als je er overal bij wilt: een vast https-adres op je eigen domein, zonder open poort. Je hebt een Cloudflare-account nodig waar het domein in staat.",
      cloudflareToken:
        "Voor een tunnel die je in het dashboard van Cloudflare maakt: plak hier het token.",
      tailscaleReady:
        "Je apparaten in het tailnet openen https://{{name}} zolang Tailscale aanstaat.",
      tailscaleStopped: "Tailscale is op deze computer geïnstalleerd, maar heeft geen verbinding.",
      tailscaleMissing: "Tailscale is niet op deze computer geïnstalleerd.",
      proxy: "Caddy, nginx of een andere reverse proxy die je vóór deze computer hebt gezet.",
    },
    hostname: "Adres op je domein",
    hostnameHint:
      "Bijvoorbeeld helpovi.example.com, zonder https://. Het domein moet in je Cloudflare-account staan.",
    signedIn: "Deze computer is ingelogd bij Cloudflare.",
    signInFirst:
      "Je moet eerst inloggen bij Cloudflare: hier verschijnt een link, en daar kies je het domein en geef je toestemming.",
    tokenSteps:
      "Open in het dashboard van Cloudflare Zero Trust > Networks > Tunnels en maak een tunnel (Cloudflared). Voeg een public hostname toe met http://127.0.0.1:{{port}} als service. Kopieer daarna het token uit het installatiecommando dat je daar ziet: de lange tekst na --token.",
    tokenStepsSocket:
      "Open in het dashboard van Cloudflare Zero Trust > Networks > Tunnels en maak een tunnel (Cloudflared). Voeg een public hostname toe met unix:{{socket}} als service. Kopieer daarna het token uit het installatiecommando dat je daar ziet: de lange tekst na --token.",
    token: "Tunneltoken",
    tokenHint: "Blijft op deze computer en is alleen leesbaar voor Helpovi.",
    proxyUrl: "Het adres dat mensen openen",
    proxyUrlHint: "Bijvoorbeeld https://helpovi.example.com.",
    remoteProxy: "De proxy draait op een andere computer",
    remoteProxyHint: "Helpovi luistert dan in het netwerk, niet alleen op deze computer.",
    proxyAddress: "IP-adres van de proxycomputer",
    proxyAddressHint:
      "Bijvoorbeeld 192.168.1.10. Helpovi beperkt het aantal inlogpogingen per bezoeker en vertrouwt alleen dit adres als het doorgeeft wie de bezoeker is.",
    onlyThere:
      "Dit kun je alleen wijzigen op de computer waarop Helpovi draait, omdat een wijziging de verbinding van dit apparaat kan verbreken.",
    onlyThereHow:
      "Open op die computer {{address}}. Voer op een server zonder scherm helpovi connect uit.",
    leaving:
      "Telefoons en andere computers kunnen {{address}} na de wijziging niet meer openen. Ze openen dan {{next}}.",
    leavingAll:
      "Telefoons en andere computers kunnen {{address}} na de wijziging niet meer openen. Helpovi opent dan alleen nog op deze computer.",
    passkeys:
      "Een toegangssleutel werkt alleen op het adres waar je die hebt gemaakt. Log op het nieuwe adres één keer in met je wachtwoord en voeg daar een toegangssleutel toe.",
    apply: "Toepassen",
    applying: "Toepassen…",
    stop: "Stoppen",
    stopped: "Gestopt. Er is niets gewijzigd.",
    steps: {
      download: "cloudflared downloaden",
      signIn: "Wachten tot je bij Cloudflare bent ingelogd",
      tunnel: "Tunnel instellen",
      route: "Adres naar de tunnel laten verwijzen",
      serve: "Tailnet-adres aanzetten",
    },
    starting: "Starten",
    signInTitle: "Inloggen bij Cloudflare",
    signInBody:
      "Open de inlogpagina, kies het domein en geef toestemming. Daarna gaat deze pagina vanzelf verder. De link werkt op elk apparaat.",
    signInOpen: "Inlogpagina van Cloudflare openen",
    restarting: "Opgeslagen. Helpovi start opnieuw met het nieuwe adres…",
    back: "De toegang op afstand is gewijzigd. Helpovi is bereikbaar via {{address}}.",
    later: "Opgeslagen. Dit gaat in als Helpovi de volgende keer start.",
    timeout: "Helpovi is nog niet terug. Wacht even en laad deze pagina opnieuw.",
    proxySettings: "Zet deze instellingen in je proxy. Ze zijn ook opgeslagen in {{folder}}.",
    done: "Klaar",
    tryAgain: "Opnieuw proberen",
    replaceRecord: "Hierheen laten verwijzen",
    notInstalled:
      "Deze Helpovi draait zonder het installatieprogramma, bijvoorbeeld in een container. Het adres stel je in op de plek waar Helpovi draait.",
    answersAt: "Bereikbaar via {{addresses}}.",
    problems: {
      busy: "Er loopt al een andere wijziging. Probeer het opnieuw zodra die klaar is.",
      notInstalled:
        "Deze Helpovi draait zonder het installatieprogramma. Het adres stel je in op de plek waar Helpovi draait.",
      hostname: "Vul een adres in zoals helpovi.example.com, zonder https://.",
      token: "Dit lijkt geen tunneltoken.",
      proxyUrl: "Vul een volledig adres in, bijvoorbeeld https://helpovi.example.com.",
      proxyAddress: "Vul een IP-adres in, bijvoorbeeld 192.168.1.10.",
      noLanAddress: "Deze computer heeft geen adres in een lokaal netwerk.",
      download:
        "cloudflared downloaden is niet gelukt. Controleer de internetverbinding van deze computer en probeer het opnieuw.",
      signIn:
        "Het inloggen bij Cloudflare is niet afgerond. Probeer het opnieuw en geef toestemming op de pagina die opengaat.",
      tunnel: "Cloudflare heeft de tunnel niet ingesteld. Probeer het zo opnieuw.",
      recordExists:
        "{{host}} verwijst al naar iets anders. Wil je het naar deze tunnel laten verwijzen?",
      route:
        "Cloudflare heeft het adres niet gemaakt. Controleer of het domein in het Cloudflare-account staat waarmee je bent ingelogd.",
      tailscaleMissing:
        "Tailscale is niet op deze computer geïnstalleerd. Installeer het via tailscale.com, maak verbinding en probeer het opnieuw.",
      tailscaleStopped:
        "Tailscale is geïnstalleerd, maar heeft geen verbinding. Maak verbinding en probeer het opnieuw.",
      addressUsed: "Een andere werkruimte gebruikt dit adres al. Kies een andere hostnaam.",
      tailscaleServe:
        "Tailscale heeft het adres niet geopend. Misschien moet je HTTPS voor het tailnet nog aanzetten in de beheerconsole van Tailscale.",
      failed: "De toegang op afstand wijzigen is niet gelukt. Probeer het opnieuw.",
    },
  },
  keepAwake: {
    title: "Deze computer wakker houden",
    off: "Uit",
    offHint:
      "De computer gaat volgens de eigen instellingen in slaapstand, ook als er Bots aan het werk zijn.",
    working: "Terwijl Bots werken",
    workingHint: "De computer blijft wakker zolang er een Bot op aan het werk is.",
    always: "Altijd",
    alwaysHint: "De computer blijft wakker zolang Helpovi draait.",
    holding: "Wordt nu wakker gehouden.",
    resting: "Wordt nu niet wakker gehouden.",
    lid: "Klap je een laptop dicht, dan gaat die toch in slaapstand.",
    notHere:
      "Helpovi draait hier in een container en kan de computer dus niet wakker houden. Stel de slaapstand in op de computer waarop de container draait.",
    failed: "Wijzigen is niet gelukt. Probeer het opnieuw.",
  },
  health: {
    title: "Systeemstatus",
    logs: "Logs",
    logsLine: "Wat Hermes en deze server tijdens het werk hebben vastgelegd",
    hermesLogs: "Wat Hermes op deze computer heeft vastgelegd",
    issues: "Problemen in de instellingen",
    issuesNone: "Hermes vindt op deze computer geen problemen in de instellingen van de Bots.",
    issuesCount_one: "{{count}} probleem",
    issuesCount_other: "{{count}} problemen",
    issuesFailed: "De problemen in de instellingen laden is niet gelukt.",
    codex:
      "Met OpenAI-modellen antwoordt voor deze Bot niet Hermes maar Codex. Helpovi ondersteunt dat niet: de Bot kan dan het eigen geheugen en de tools van Helpovi niet gebruiken.",
    codexLeave: "Hermes gebruiken",
    codexLeaveFor: "Hermes gebruiken voor {{name}}",
    codexLeft: "Vanaf het volgende antwoord gebruikt {{name}} Hermes",
    codexFailed: "Wijzigen is niet gelukt. Probeer het opnieuw.",
    error: "Fout",
    warning: "Waarschuwing",
    audit: "Beveiligingscontrole",
    auditRun: "Nu controleren",
    auditRunning: "De pakketten controleren waarop Hermes draait…",
    auditNever: "Nog niet gecontroleerd",
    auditClean_one: "Geen bekende kwetsbaarheden in {{count}} pakket",
    auditClean_other: "Geen bekende kwetsbaarheden in {{count}} pakketten",
    auditFound_one: "{{count}} bekende kwetsbaarheid, {{components}} pakketten gecontroleerd",
    auditFound_other: "{{count}} bekende kwetsbaarheden, {{components}} pakketten gecontroleerd",
    auditAt: "Gecontroleerd: {{day}}, {{time}}",
    auditFailed: "De controle is niet afgerond. Melding van Hermes:",
    auditStartFailed: "De controle starten is niet gelukt. Probeer het opnieuw.",
    auditPrivacy:
      "Hermes controleert op deze computer de pakketten van Hermes zelf, van de plugins en van de koppelingen van de standaardbot. Alleen de namen en versies van de pakketten gaan naar OSV.dev, een openbare database met kwetsbaarheden.",
    fixedIn: "Opgelost in {{versions}}",
    noFix: "Nog geen versie waarin dit is opgelost",
    severity: {
      critical: "Kritiek",
      high: "Hoog",
      moderate: "Gemiddeld",
      low: "Laag",
      unknown: "Niet beoordeeld",
    },
  },
  problems: {
    what: {
      value: "De instelling “{{setting}}” heeft een waarde die Hermes niet kan gebruiken: {{now}}.",
      hidden: "De instelling “{{setting}}” heeft een waarde die Hermes niet kan gebruiken.",
      timezone:
        "De tijdzone van deze Bot, “{{now}}”, bestaat niet, dus de klok en routines gebruiken de tijd van de server.",
      list: "De instelling “{{setting}}” bevat een lijst als gewone tekst, dus Hermes negeert die: {{now}}",
      misplaced: "De instelling “{{setting}}” staat op een plek waar Hermes die niet leest.",
      twice: "De instelling “{{setting}}” staat er twee keer en Hermes leest er maar een.",
      differs:
        "De instelling “{{setting}}” heeft twee verschillende waarden: {{next}}, die het model van deze Bot gebruikt, en {{now}}, die Hermes niet leest.",
      servers: "De lijst met modelservers die deze Bot kan gebruiken, bevat een fout.",
      backup:
        "Het reservemodel van deze Bot is niet goed ingesteld, dus het springt mogelijk niet in als het hoofdmodel uitvalt.",
      unreadable:
        "De instellingen van deze Bot kunnen niet worden gelezen, dus die antwoordt mogelijk niet.",
      other: "Iets in de instellingen van deze Bot klopt niet.",
    },
    repair: {
      usual: "Herstellen zet de eigen waarde van Hermes terug: {{next}}.",
      cleared: "Herstellen haalt deze waarde weg, en Hermes gaat verder zonder.",
      timezone: "Herstellen haalt die weg, en de Bot houdt de tijdzone van de server.",
      list: "Herstellen maakt van de tekst de lijst die erin staat, en die telt vanaf dan: {{next}}",
      twice: "Herstellen verwijdert de waarde die Hermes niet leest. Verder verandert er niets.",
    },
    fix: "Herstellen",
    fixFor: "Deze instelling van {{name}} herstellen",
    fixed: "De instelling van {{name}} is hersteld",
    stays: "Hermes vindt dit probleem nog in de instellingen van {{name}}",
    fixFailed: "Herstellen is niet gelukt. Probeer het opnieuw.",
    undoFailed: "De oude waarde terugzetten is niet gelukt. Probeer het opnieuw.",
    ask: "Laat een Bot dit oplossen",
    askFor: "Laat een Bot deze instelling van {{name}} herstellen",
    mainOut:
      "Je hoofdbot {{bot}} kan nu niet worden gevraagd. Herstel de verbinding van de server met Hermes en probeer het opnieuw.",
    details: "Details",
    message:
      "Hermes vindt een probleem in de instellingen van {{name}}. Los het op: kijk eerst naar de instelling, wijzig die met de instellingenactie zodat ik het ongedaan kan maken, en controleer daarna of het probleem weg is. Mag je het niet wijzigen, of verschillen twee waarden en weet je niet welke klopt, wijzig dan niets en vertel me in gewone woorden wat ik moet doen. Dit zegt Hermes:",
  },
  logs: {
    title: "Logs",
    intro:
      "De nieuwste regels, met de allernieuwste onderaan. Er kan in staan wat een Bot heeft gelezen of geschreven, dus alleen jij ziet ze.",
    source: "Log",
    bot: "Bot",
    level: "Niveau",
    search: "Zoeken",
    searchHint: "Toont alleen regels waar deze woorden in staan.",
    refresh: "Vernieuwen",
    sources: {
      errors: "Fouten",
      agent: "Werk van Bots",
      gateway: "Gateway",
      mcp: "Koppelingen",
      update: "Updates van Hermes",
      server: "Helpovi-server",
    },
    levels: {
      all: "Alles",
      info: "Info",
      warning: "Waarschuwingen",
      error: "Fouten",
    },
    lines: "Logregels",
    empty: "Geen regels gevonden.",
    noServerLog:
      "Deze server is hier niet als achtergrondservice geïnstalleerd. Het log staat op de plek waar Helpovi is gestart.",
    failed: "Het log laden is niet gelukt.",
  },
  server: {
    title: "Server",
    intro: "Hoe Hermes op deze computer draait.",
    status: "Status",
    healthy: "Werkt goed",
    degraded: "Vraagt aandacht",
    hermes: "Hermes",
    plugin: "Helpovi-plugin",
    pluginOff: "Staat niet aan",
    pluginStopped:
      "Zolang de plugin uitstaat, blijven de onderdelen van de werkruimte verborgen. Vraag {{name}} in de chat om de plugin helpovi in Hermes aan te zetten.",
    background: "Berichtenapps en routines",
    running: "Draait",
    stopped: "Gestopt",
    backgroundStopped:
      "Routines en berichtenapps wachten tot dit weer draait. Vraag {{name}} in de chat om het te starten.",
    storage: "Opslag",
    storageOk: "In orde",
    storageDegraded: "Vraagt aandacht",
    unknown: "Onbekend",
    apps: "Berichtenapps",
    appsCount: "{{connected}} van {{configured}} gekoppeld",
    memory: "Werkgeheugen",
    disk: "Schijf",
    free: "{{free}} van {{total}} vrij",
    memoryElevated: "Er is weinig werkgeheugen vrij. Bots kunnen trager worden.",
    memoryCritical: "Het werkgeheugen is bijna vol. Hermes kan stoppen totdat er weer ruimte is.",
    diskElevated: "Er is weinig schijfruimte vrij.",
    diskCritical:
      "De schijf is bijna vol. Nieuw werk wordt misschien niet opgeslagen totdat er weer ruimte is.",
    data: "Waar Hermes gegevens bewaart",
    dataLine:
      "Hier bewaart Hermes de chats, het geheugen, de routines en het takenbord van deze computer.",
    update: "Updates van Hermes",
    checking: "Controleren…",
    upToDate: "Up-to-date",
    updateAvailable: "Er is een nieuwere versie van Hermes",
    behind_one: "Loopt {{count}} wijziging achter",
    behind_other: "Loopt {{count}} wijzigingen achter",
    updateUnknown: "Controleren op updates lukt nu niet.",
  },
  workspaces: {
    title: "Andere werkruimtes op deze server",
    refresh: "Werkruimtes vernieuwen",
    loadFailed: "De werkruimtes laden is niet gelukt. Vernieuw de lijst.",
    empty: "Dit is de enige werkruimte op deze server.",
    name: "Naam van de nieuwe werkruimte",
    hint: "Elke werkruimte heeft eigen accounts, Bots en bestanden.",
    invalid: "Vul een naam in van 1 tot en met 80 tekens.",
    create: "Werkruimte maken",
    making:
      "Dit kan ongeveer een minuut duren, daarna opent hij vanzelf. Als je deze pagina verlaat, gaat het instellen door en kun je de werkruimte openen via Instellingen.",
    steps: {
      hermes: "Een eigen plek in Hermes",
      plugin: "De verbinding tussen Hermes en Helpovi",
      start: "De database en de eerste start",
    },
    createFailed:
      "Het is niet zeker of de nieuwe werkruimte er is. Kijk eerst in de lijst voordat je het opnieuw probeert.",
    open: "Openen",
    openNamed: "{{name}} openen",
    openFailed: "Deze werkruimte openen is niet gelukt. Probeer het opnieuw.",
    unavailable: "Niet beschikbaar. Vernieuw de lijst om het opnieuw te controleren.",
  },
  machines: {
    title: "Hermes-computers",
    primary: "Deze server",
    unnamed: "Computer {{id}}",
    add: "Nog een computer koppelen",
    empty: "Nog geen computers gekoppeld.",
    refresh: "Computers vernieuwen",
    loadFailed: "De computers van deze werkruimte laden is niet gelukt.",
    state: {
      online: "Online",
      pending: "Controles lopen nog",
      offline: "Offline",
      paused: "Gepauzeerd",
      unpaired: "Moet worden gekoppeld",
    },
    pending:
      "Het werk ligt stil totdat Helpovi de regels van de werkruimte, de budgetten, de plugins en de toegang tot bestanden heeft gecontroleerd.",
    paused: "Maak opnieuw verbinding om deze computer weer toegang tot de werkruimte te geven.",
    unpaired: "Maak een nieuwe koppelcode om deze computer weer te verbinden.",
    address: "Adres van de computer",
    version: "Hermes-versie",
    identity: "Installatie-ID van Hermes",
    seen: "Laatst verbonden",
    never: "Nooit",
    capabilities: "Gemelde onderdelen",
    pluginFailed: "De Helpovi-plugin controleren is niet gelukt.",
    noModules: "Geen modules",
    roster: "Lijst met Bots",
    busyInput: "Berichten terwijl een Bot werkt",
    none: "Niets gemeld",
    name: "Naam van de computer",
    invalid:
      "Gebruik 1 tot en met 64 tekens: letters, cijfers, spaties, punten, liggende streepjes, koppeltekens en haakjes.",
    create: "Koppelcode ophalen",
    pairHelp:
      "Open op de andere computer het installatieprogramma van de hulpapp. Vul daar het HTTPS-adres van je werkruimte en deze eenmalige code in.",
    expires: "Deze code verloopt om {{time}} en verdwijnt als je dit venster sluit.",
    expired: "De code is verlopen. Sluit dit venster en haal een nieuwe code op.",
    pairFailed:
      "Een code ophalen is niet gelukt. Kijk eerst in de lijst met computers voordat je het opnieuw probeert.",
    rename: "Naam wijzigen",
    save: "Naam opslaan",
    test: "Verbinding testen",
    testing: "Verbinding testen…",
    testOk: "De computer heeft gereageerd.",
    testFailed: "Geen reactie. Controleer of de hulpapp draait en probeer het opnieuw.",
    disconnect: "Verbinding pauzeren",
    reconnect: "Opnieuw verbinden",
    rotate: "Koppelsleutel vervangen",
    recoveryId: "Computer-ID om terug te zetten uit een back-up",
    rotateWarning:
      "Zodra je een code maakt, werkt de huidige sleutel niet meer. Je moet deze computer dan opnieuw koppelen voordat die weer verbinding kan maken.",
    revoke: "Toegang intrekken",
    revokeWarning:
      "De computer verliest voorgoed de toegang tot deze werkruimte. Je kunt dit niet ongedaan maken. De gegevens op de andere computer blijven daar staan.",
    saving: "Wijzigingen opslaan…",
    failed:
      "Het is niet zeker of de wijziging is gelukt. Vernieuw eerst de lijst met computers voordat je het opnieuw probeert.",
  },
  maintenanceRisk:
    "Door het onderhoud kan ook het werk op deze computers stilvallen: {{names}}. Verbind computers die offline zijn opnieuw. Delen meerdere computers dezelfde Hermes, stem de update of het herstel daar dan op elkaar af.",
  unknownMachine: "onbekende computer",
  updates: {
    title: "Updates van Helpovi",
    notSetUp:
      "In deze versie zijn automatische updates niet ingesteld. Helpovi zoekt niet vanzelf naar nieuwe versies.",
    neverChecked: "Nog niet gecontroleerd",
    checked: "Up-to-date. Laatst gecontroleerd: {{time}}.",
    checkedWaiting: "Laatst gecontroleerd: {{time}}",
    check: "Nu controleren",
    checking: "Controleren…",
    checkFailed: "Controleren is niet gelukt. Probeer het opnieuw.",
    loadFailed: "De updates van Helpovi laden is niet gelukt.",
    problem: {
      unreachable:
        "Bij de laatste controle kwam er geen antwoord. Helpovi probeert het binnen ongeveer een uur opnieuw.",
      refused:
        "Bij de laatste controle is iets gevonden wat niet door de makers van Helpovi is ondertekend. Het is niet gebruikt en deze versie blijft draaien.",
      tooNew:
        "Er is een nieuwe versie waar deze versie niet mee overweg kan. Voer helpovi update uit op de server of installeer de nieuwste desktopapp.",
      older:
        "Bij de laatste controle is een oudere versie gevonden dan eerder al was gezien. Die is niet gebruikt.",
    },
    quiet: {
      unreached:
        "Helpovi kan het updateadres al twee weken niet bereiken en mist dus misschien beveiligingsupdates. Controleer de internetverbinding van de server.",
      old: "Helpovi heeft al maanden niets nieuws gezien. Is er toch een nieuwere versie, dan is die misschien niet bereikbaar voor deze server.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Dringende beveiligingsupdate",
      security: "Beveiligingsupdate",
      ordinary: "Nieuwe versie",
    },
    when: "Wordt vanzelf geïnstalleerd na {{from}}, zodra je Bots klaar zijn met hun werk, en uiterlijk op {{latest}}.",
    whenQuiet:
      "Wordt vanzelf geïnstalleerd na {{from}}, zodra niemand Helpovi gebruikt en je Bots klaar zijn met hun werk, en uiterlijk op {{latest}}.",
    postponed:
      "Uitgesteld tot {{from}}. Daarna wordt de update vanzelf geïnstalleerd, uiterlijk op {{latest}}.",
    hold: {
      hermes:
        "Hiervoor is Hermes {{hermes}} of nieuwer nodig. Werk hieronder eerst Hermes bij. Een update van Hermes kun je niet ongedaan maken, daarom doet Helpovi dat niet vanzelf.",
      shared:
        "Een andere Helpovi op deze computer gebruikt dezelfde Hermes. Daarom wordt deze versie niet vanzelf geïnstalleerd. Kies een goed moment en installeer die hier.",
      off: "Automatisch installeren staat uit. De update wacht op jou.",
      takenBack:
        "Iemand is teruggegaan naar de vorige versie. Daarom wordt deze niet vanzelf geïnstalleerd.",
      failed:
        "Installeren is een paar keer niet gelukt. Helpovi probeert het niet vanzelf opnieuw.",
    },
    way: {
      container:
        "Deze Helpovi draait vanuit een Docker-image. Maak vóór het bijwerken een back-up en download die, of kopieer die naar S3-opslag. Werk daarna de image bij waar je die host.",
      noService:
        "Deze server heeft geen achtergrondservice en kan zichzelf dus niet opnieuw starten. Voer helpovi update uit op de server om nieuwe versies te krijgen.",
      development: "Dit is een ontwikkelversie. Nieuwe versies komen mee met de code.",
      workspace:
        "De eerste werkruimte op deze server regelt de updates voor alle werkruimtes. Open de instellingen van die werkruimte om de updates te bekijken.",
    },
    backUpFirst: "Naar Back-ups",
    notes: "Wat er verandert",
    install: "Nu installeren",
    postpone: "Een dag uitstellen",
    installHint:
      "Tijdens het installeren is Helpovi een paar minuten niet bereikbaar. Je Bots werken gewoon door.",
    failedAction: "Dat is niet gelukt. Op de pagina zie je nu hoe het ervoor staat.",
    running: {
      starting: "Helpovi {{version}} installeren. Voorbereiden…",
      downloading: "Helpovi {{version}} installeren. Downloaden…",
      checking: "Helpovi {{version}} installeren. Download controleren…",
      installing:
        "Helpovi {{version}} installeren. Helpovi is zo een paar minuten niet bereikbaar…",
    },
    lastDone: "Helpovi {{version}} is geïnstalleerd op {{time}}.",
    lastFailed: "Op {{time}} is het niet gelukt om Helpovi {{version}} te installeren. {{why}}",
    why: {
      busy: "Er liep al een back-up of een andere wijziging. Helpovi probeert het opnieuw.",
      download: "De download is niet afgerond.",
      refused: "De download was niet de ondertekende versie en is daarom niet gebruikt.",
      hermes: "De versie van Hermes is te oud.",
      update: "De vorige versie draait nog.",
      interrupted: "De installatie is onderbroken. De vorige versie draait nog.",
    },
    automatic: "Updates automatisch installeren",
    automaticHint:
      "Helpovi zet nieuwe versies op de achtergrond klaar en schakelt over als niemand Helpovi gebruikt. Voor en na een beveiligingsupdate krijg je een bericht.",
    automaticFailed: "Wijzigen is niet gelukt. Probeer het opnieuw.",
    tell: {
      willTitle: "Helpovi {{version}} lost een beveiligingsprobleem op",
      willBody:
        "De update wordt vanzelf geïnstalleerd na {{from}}, zodra je Bots klaar zijn met hun werk, en uiterlijk op {{latest}}. Uitstellen kan bij Instellingen > Server.\n\n{{notes}}",
      newTitle: "Helpovi {{version}} is uit",
      newBody:
        "Installeer de nieuwe versie bij Instellingen > Server wanneer het je uitkomt.\n\n{{notes}}",
      needsTitle: "Helpovi {{version}} lost een beveiligingsprobleem op en wacht op jou",
      needs: {
        hermes:
          "Hiervoor is Hermes {{hermes}} of nieuwer nodig. Een update van Hermes kun je niet ongedaan maken. Werk daarom eerst zelf Hermes bij en installeer daarna Helpovi, allebei bij Instellingen > Server.",
        shared:
          "Een andere Helpovi op deze computer gebruikt dezelfde Hermes. Daarom wordt deze versie niet vanzelf geïnstalleerd. Kies een goed moment en installeer die bij Instellingen > Server.",
        off: "Automatisch installeren staat uit. Installeer de update bij Instellingen > Server.",
        container:
          "Deze Helpovi draait vanuit een Docker-image. Maak eerst een back-up in Instellingen, Back-ups en download die. Werk daarna de image bij waar je die host.",
        noService: "Voer helpovi update uit op de server om de update te installeren.",
      },
      doneTitle: "Helpovi {{version}} is geïnstalleerd",
      doneBody: "Deze versie vervangt {{from}}. Alles draait weer.",
      failedTitle: "Helpovi {{version}} installeren is niet gelukt",
      failedBody:
        "Versie {{from}} draait nog en Helpovi probeert het niet vanzelf opnieuw. Bij Instellingen > Server zie je wat er is gebeurd.",
      failedAgain:
        "Versie {{from}} draait nog. Helpovi probeert het vanzelf opnieuw. Bij Instellingen > Server zie je wat er is gebeurd.",
      quietTitle: "Helpovi mist misschien updates",
      quietBody:
        "Deze server heeft al lang geen nieuw bericht over updates gezien. Bij Instellingen > Server zie je waarom.",
    },
  },
  hermesCheck: {
    works: "Gecontroleerd: een bericht en een routine werken",
    chats: "Gecontroleerd: een routine werkt, een bericht niet",
    routines: "Gecontroleerd: een bericht werkt, een routine niet",
    chatsAndRoutines: "Gecontroleerd: een bericht en een routine werken niet",
    waiting: "Een bericht en een routine worden binnenkort geprobeerd",
    running: "Een bericht en een routine proberen…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}, gecontroleerd: {{when}}",
    messageSaid: "Melding van Hermes over het bericht: {{reason}}",
    routineSaid: "Melding van Hermes over de routine: {{reason}}",
    next: "Het werk dat hierdoor stilligt, wacht. In Voor jou kun je opnieuw controleren.",
    cost: "Na elke update van Hermes krijgt je hoofdbot één kort bericht en voert die één routine uit die niets verstuurt. Elk kost één kleine beurt.",
  },
  hermesUpdate: {
    start: "Bijwerken",
    startUntested: "Toch bijwerken",
    untested: "Hermes {{version}} is uit, maar nog niet getest met deze Helpovi",
    untestedAny:
      "Er is een nieuwere versie van Hermes, maar die is nog niet getest met deze Helpovi",
    untestedHint:
      "De geteste versie komt mee met een update van Helpovi. Werk je Hermes nu bij, dan werken delen van Helpovi misschien niet meer, en Helpovi kan de oude Hermes niet terugzetten.",
    ahead: "Hermes {{version}} is nieuwer dan de versies waarmee deze Helpovi is getest",
    aheadFine:
      "Alles wat Helpovi van Hermes gebruikt, is er nog. Of Hermes zich anders gedraagt, zie je hier niet.",
    aheadUnknown: "Helpovi kon niet controleren of alles wat het van Hermes gebruikt er nog is.",
    aheadAffected:
      "Deze onderdelen werken misschien niet totdat Helpovi is bijgewerkt: {{parts}}. Hermes biedt iets wat ze gebruiken niet meer aan.",
    part: {
      connection: "de verbinding met Hermes",
      plugin: "de plugin van Helpovi in Hermes",
      chat: "chat",
      bots: "Bots",
      groups: "groepen",
      models: "modellen en accounts",
      connections: "koppelingen",
      passwords: "wachtwoorden en sleutels",
      abilities: "mogelijkheden",
      tasks: "taken",
      routines: "routines",
      memory: "geheugen",
      files: "bestanden",
      messaging: "berichtenapps",
      computer: "de computer van de Bots",
      voice: "spraak",
      apps: "apps",
      settings: "serverinstellingen",
    },
    starting: "Update starten…",
    waiting: "Wachten op het werk van {{names}}. Tot dat klaar is, verandert Hermes niets.",
    waitingAnyone: "Wachten op werk dat nog loopt. Tot dat klaar is, verandert Hermes niets.",
    waitLeft_one:
      "Duurt het werk langer dan {{count}} minuut, dan stopt de update zonder iets te veranderen.",
    waitLeft_other:
      "Duurt het werk langer dan {{count}} minuten, dan stopt de update zonder iets te veranderen.",
    stopWork: "Werk stoppen en nu bijwerken",
    cancel: "Update annuleren",
    cancelling: "Update annuleren…",
    updating: "Hermes bijwerken…",
    fitting: "Hermes is bijgewerkt. Helpovi maakt zich klaar om de nieuwe versie te gebruiken…",
    steps: "Stappen van Hermes",
    passed: "Die keuze is er niet meer.",
    restarting: "De nieuwe Hermes is geïnstalleerd. Helpovi start opnieuw om die te gebruiken…",
    restartingVersion:
      "Hermes {{version}} is geïnstalleerd. Helpovi start opnieuw om die versie te gebruiken…",
    done: "De nieuwe Hermes is klaar voor gebruik en je Bots zijn weer bereikbaar.",
    doneVersion: "Hermes {{version}} is klaar voor gebruik en je Bots zijn weer bereikbaar.",
    note: "Hermes heeft nog één ding voor je:",
    notReached:
      "Hermes is bijgewerkt, maar nog niet bereikbaar. Herstel de verbinding om Hermes weer te gebruiken.",
    failed: "De update is niet afgerond. Herstel de verbinding als een Bot niet antwoordt.",
    refused: "Hermes heeft de update niet gestart.",
    lost: "Helpovi kan de update niet meer volgen. Kijk over een paar minuten nog eens en herstel de verbinding als een Bot niet antwoordt.",
    cancelled: "De update is geannuleerd. Er is niets veranderd.",
    notInstalled:
      "Deze server draait niet vanuit een installatie die Helpovi kan bijwerken. Werk Hermes bij op de plek waar Hermes is geïnstalleerd.",
    elsewhere:
      "Deze Hermes werk je niet hier bij, maar samen met de omgeving waarin die draait, zoals de containerimage.",
    hermesSays: "Melding van Hermes",
  },
  whatsNew: {
    title: "Wat is er nieuw",
    heading: "Nieuw in Helpovi {{version}}",
    intro: "Helpovi is bijgewerkt. Dit is er nieuw.",
    row: "Wat is er nieuw",
    rowHint: "Wat er in deze versie van Helpovi is bijgekomen",
    done: "Begrepen",
    open: "Openen",
    notes: {
      restingFaces: {
        title: "Minder werk voor je telefoon",
        body: "Het gezicht van een Bot rust nu als er niets gebeurt, dus de telefoonapp werkt minder terwijl een chat openstaat.",
      },
      appLockTime: {
        title: "Kies wanneer de telefoonapp vergrendelt",
        body: "Met de appvergrendeling aan hoef je na een korte blik op een andere app niet meer te laten zien wie je bent. Je kiest zelf hoelang je weg kunt zijn.",
      },
      accessAtHome: {
        title: "Toegang op afstand is veiliger te wijzigen",
        body: "Dat kan nu alleen op de computer waarop Helpovi draait, zodat niemand per ongeluk de eigen telefoon afsluit.",
      },
      quietUpdates: {
        title: "Updates gaan vanzelf",
        body: "Nieuwe versies worden nu geïnstalleerd als niemand Helpovi gebruikt en er geen Bot werkt. Je hoeft er niets voor te doen. Een eigenaar kan dit uitzetten.",
      },
      worksLocally: {
        title: "Geen onderbreking op de computer van Helpovi",
        body: "De desktopapp heeft daar geen verbinding van buitenaf meer nodig. In een browser krijg je daar het aanbod om dezelfde pagina met één klik zonder die verbinding te openen.",
      },
      everyDevice: {
        title: "Meldingen komen op al je apparaten",
        body: "Je telefoon, browsers en desktopapp krijgen hetzelfde nieuws nu tegelijk. Komt een melding niet aan, dan wordt die opnieuw verstuurd.",
      },
      findSettings: {
        title: "Vind elke instelling",
        body: "De instellingen staan in drie groepen. Met het zoekveld erboven open je de instelling die je zoekt, meteen op de juiste plek.",
      },
      keptForms: {
        title: "Wat je begon te schrijven, blijft staan",
        body: "Sluit je een nieuwe taak, een routine of een opmerking halverwege, dan staat alles er nog als je terugkomt, zolang de app open blijft.",
      },
      openSource: {
        title: "Helpovi is open source",
        body: "De licentie is nu Apache 2.0. Je mag Helpovi gebruiken, aanpassen en delen, ook voor je bedrijf.",
      },
      remoteBack: {
        title: "Toegang op afstand komt vanzelf terug",
        body: "Als de verbinding stopt waarmee Helpovi ergens anders opent, start die vanzelf opnieuw. Herstellen brengt die ook terug.",
      },
      assistantsDoAll: {
        title: "Je eigen AI-assistent kan alles wat jij kunt",
        body: "ChatGPT, Claude en andere assistenten die je koppelt, weten nu hoe het werk hier gaat en kunnen doen wat jij kunt, ook met bestanden en instellingen.",
      },
      loginsFile: {
        title: "Veel inloggegevens in één keer toevoegen",
        body: "Exporteer je wachtwoorden uit je browser en kies het bestand op de pagina Wachtwoorden van een Bot. Jij bepaalt welke inloggegevens de Bot krijgt.",
      },
      fasterChat: {
        title: "Sneller in de chat",
        body: "Beantwoord de vraag van een Bot met het nummer, haal je eerdere berichten terug met pijl omhoog en typ “stop” om een antwoord te beëindigen.",
      },
      lastDay: {
        title: "Routines kunnen vanzelf eindigen",
        body: "Geef een routine een laatste dag en daarna stopt die.",
      },
      safeReturn: {
        title: "Oudere back-ups werken en teruggaan is veiliger",
        body: "Helpovi zet nu ook back-ups van een eerdere versie terug, en als je teruggaat naar de vorige versie kun je ook je bewaarde gegevens terugkrijgen.",
      },
      updateReady: {
        title: "Updates worden op de achtergrond klaargezet",
        body: "Vanaf de volgende update downloadt en controleert Helpovi een nieuwe versie voordat je die installeert, zodat je minder lang hoeft te wachten.",
      },
      ownModel: {
        title: "Je hoofdbot houdt zijn eigen model",
        body: "Als je een model kiest voor je hoofdbot, blijft die dat gebruiken, ook als je het standaardmodel voor de andere Bots wijzigt.",
      },
      saferConnections: {
        title: "Een beveiligingslek is gedicht",
        body: "Iemand op internet had ervoor kunnen zorgen dat Helpovi niet meer werkte. Deze versie dicht dat lek, en je hoeft niets te doen.",
      },
      oneYes: {
        title: "Eén ja voor al het werk",
        body: "Met volledige toegang voor de werkruimte versturen Bots berichten, wijzigen ze items en kopen ze binnen je limiet zonder opnieuw te vragen. Je geeft die één keer onder Beleid.",
      },
      findsAndSettles: {
        title: "Je hoofdbot pakt op wat daar ligt",
        body: "Met volledige toegang kijkt die drie keer per dag door je gekoppelde accounts, regelt wat moet gebeuren en vertelt het je in jullie chat.",
      },
      untilDone: {
        title: "Bots gaan door tot het werk klaar is",
        body: "Bij werk met meerdere stappen gaat een Bot vanzelf door tot alles af is. Je hoeft niet meer “ga door” te schrijven.",
      },
      wholeLists: {
        title: "Lange lijsten in één keer",
        body: "Een Bot kan voor elke rij van een lange lijst iets beantwoorden, wijzigen of schrijven, en doet geen rij twee keer.",
      },
      outsideAssistants: {
        title: "Gebruik Helpovi vanuit ChatGPT of Claude",
        body: "Koppel een AI-assistent die je al gebruikt. Die werkt hier met jouw rechten, en je kunt hem altijd ontkoppelen.",
      },
      freshChat: {
        title: "Een chat opnieuw beginnen",
        body: "Typ /new om de eerdere berichten achter te laten. Je kunt ze nog lezen, en de Bot houdt geheugen, regels en vaardigheden.",
      },
      workspaceComputers: {
        title: "Bots werken alleen op de computers van de werkruimte",
        body: "Ze gebruiken de computers waarop Helpovi draait volledig en werken nooit op je eigen telefoon of computer. Daarmee schrijf je en bekijk je de resultaten.",
      },
      mainBotEquips: {
        title: "Je hoofdbot rust de andere Bots uit",
        body: "Die geeft ze de tools en rechten die hun werk nodig heeft zonder het je te vragen, en laat het daarna weten. Wil je zelf beslissen, verlaag dan het niveau van de hoofdbot op zijn pagina.",
      },
      botPlugins: {
        title: "Vind plugins voor je Bots",
        body: "Bekijk nieuwe tools op één pagina en geef ze aan elke Bot of alleen aan de Bots die je kiest.",
      },
      routineSkill: {
        title: "Routines volgen vaste stappen",
        body: "Een Bot kan opschrijven hoe terugkerend werk wordt gedaan en gecontroleerd. Elke uitvoering volgt dat en het resultaat wordt eraan getoetst.",
      },
      workAsApp: {
        title: "Een app voor doorlopend werk",
        body: "Voor bestellingen, producten of klanten die een Bot wekenlang volgt, kan die een app maken die de geschiedenis bewaart. Eerst zie alleen jij die.",
      },
      betterWay: {
        title: "Bots merken als ze in kringetjes draaien",
        body: "Bij lang werk staat een Bot even stil en vraagt zich af of het beter kan.",
      },
      shorterRules: {
        title: "Regels blijven kort",
        body: "Staat het geheugen aan, dan kort de Bot voor het geheugen gedeelde regels ’s nachts in. Het logboek bewaart elke eerdere tekst.",
      },
      newName: {
        title: "Novogent heet nu Helpovi",
        body: "Alleen de naam is veranderd. Je Bots, chats, bestanden en instellingen zijn hetzelfde. Installeer op een telefoon de Helpovi-app en log opnieuw in.",
      },
      botsAfterRestart: {
        title: "Bots komen terug na opnieuw starten",
        body: "Als de computer opnieuw startte of het systeem werd bijgewerkt, konden alle Bots onbereikbaar worden. Nu blijven je Bots verbonden.",
      },
      nextStep: {
        title: "Een doel dat achterloopt krijgt een volgende stap",
        body: "De Bot die voor het doel verantwoordelijk is, zoekt werk dat het vooruithelpt, of vraagt het je. Je kunt een doel op elk moment overnemen.",
      },
      secondLook: {
        title: "Belangrijk werk krijgt een tweede blik",
        body: "Een andere Bot controleert cijfers waar mensen op handelen en e-mail die het bedrijf verlaat, voordat de taak klaar is. Je kunt de controle van een taak halen.",
      },
      leftToBot: {
        title: "Niet meer steeds dezelfde vraag beantwoorden",
        body: "Na vijf keer een simpel ja op één soort vraag biedt Voor jou aan die 90 dagen aan de Bot over te laten.",
      },
      undoInChat: {
        title: "Een bestandswijziging in de chat ongedaan maken",
        body: "Ongedaan maken staat nu naast het antwoord dat een bestand of pagina heeft gewijzigd.",
      },
      asksLess: {
        title: "Zie of Bots je minder vragen",
        body: "Zie week voor week hoeveel vragen een Bot stelde en hoeveel van het werk van de Bot is teruggestuurd.",
      },
      phoneCatchesUp: {
        title: "De telefoonapp kan meer",
        body: "Plan kaarten, start routines met gebeurtenissen, beheer mensen, e-mail en geheugen en reageer op bestanden vanaf je telefoon.",
      },
      ownersRead: {
        title: "Eigenaren kunnen elke chat lezen",
        body: "Een eigenaar kan openen wat mensen met de Bots en in groepen schrijven, en het alleen lezen. Leden zien nog steeds alleen hun eigen chats en wat met hen is gedeeld.",
      },
      quietTopics: {
        title: "Stille onderwerpen ruimen zichzelf op",
        body: "Een onderwerp waarin 30 dagen niemand schreef, gaat naar het archief. Vastgemaakte onderwerpen en onderwerpen met open werk blijven. Schrijf in een gearchiveerd onderwerp en het is terug.",
      },
      botMail: {
        title: "E-mail doorsturen aan een Bot",
        body: "Een eigenaar koppelt op de pagina van de Bot een postvak aan de Bot. Stuur daarna door waaraan die moet werken. Bevestig één keer de adressen waarvandaan je schrijft.",
      },
      meetingNotes: {
        title: "Laat een Bot notities maken in een gesprek",
        body: "Stuur een Bot vanaf de eigen pagina naar een Google Meet-gesprek. Daarna lees je de samenvatting en de beslissingen en zet je taken op het bord.",
      },
      fileVersions: {
        title: "Terug naar een eerder bestand",
        body: "Als een Bot een bestand opnieuw oplevert, blijven de eerdere versies. Open het bestand om ze te vergelijken of er een terug te zetten.",
      },
      mailStyle: {
        title: "Bots kunnen e-mail schrijven zoals jij",
        body: "Kies e-mails die je hebt verstuurd, en je Bots leren hoe jij groet, antwoordt en afsluit. Jij beslist wat ze daarvan bewaren.",
      },
      nameThings: {
        title: "Wijs met @ naar een onderwerp, taak of bestand",
        body: "Typ @ in de chat van een Bot en kies wat je bedoelt. De Bot leest dan precies dat.",
      },
      decideAlone: {
        title: "Kies hoe ver Bots zelf beslissen",
        body: "Stel Begeleid, Standaard of Zelfstandig in voor het hele bedrijf, een team of één Bot. Berichten van een begeleide Bot aan mensen buiten wachten als concept op jou.",
      },
      sendsOutside: {
        title: "Bots versturen nu aan mensen buiten",
        body: "Staat iemand in het bedrijf achter het werk, dan gaat het bericht van een Bot weg en wordt het vastgelegd onder Beslissingen. Werk dat door een bericht van buiten is begonnen, wacht nog als concept. Een eigenaar kan in het beleid elk bericht tegenhouden.",
      },
      peopleRights: {
        title: "Geef mensen precies wat ze nodig hebben",
        body: "Eigenaren kunnen elke Bot gebruiken. Een lid kun je apart toestaan Bots te maken, de werkmap te gebruiken, budgetten in te stellen of mensen uit te nodigen.",
      },
      freshData: {
        title: "Oude gegevens blijven niet meer onopgemerkt",
        body: "Zet de gegevens op een rij waarop je bedrijf leunt, de Bot die ze beheert en hoe oud ze mogen worden. Worden ze te oud, dan krijgt die Bot de taak ze bij te werken.",
      },
      routineChecked: {
        title: "Een Bot kan de resultaten van een routine controleren",
        body: "Kies een Bot die elk resultaat van een routine leest en om verbeteringen vraagt. Na twee verbeteringen beslist een persoon. Een mislukte routine gaat naar de Bot erboven.",
      },
      signInCode: {
        title: "Een code na je wachtwoord",
        body: "Voeg onder Inloggen en beveiliging een authenticator-app toe. Inloggen met je wachtwoord vraagt dan ook om die code.",
      },
      ownLayout: {
        title: "Richt de chat in zoals jij wilt",
        body: "Verberg beide zijbalken, maak chats bovenaan de lijst vast en kies hoe breed berichten lopen. Je andere apparaten volgen.",
      },
      menuBarPanel: {
        title: "Je Bots in de menubalk van de Mac",
        body: "Het menubalkpictogram van de desktopapp opent een paneel met je werkruimtes, hun Bots en een snelle chat.",
      },
      makingBot: {
        title: "Zie hoe een nieuwe Bot wordt klaargezet",
        body: "Terwijl Hermes een nieuwe Bot instelt, zie je op de pagina van de Bot elke stap die klaar is. Je kunt gerust weggaan: de Bot komt er toch.",
      },
      languageLook: {
        title: "Vanaf het begin je eigen taal en thema",
        body: "Wie nieuw is, kiest eerst de taal en het thema voor het eigen apparaat. De taal van het apparaat staat al klaar, en anders Engels.",
      },
      securityUpdates: {
        title: "Beveiligingsupdates gaan vanzelf",
        body: "Helpovi installeert de eigen beveiligingsupdates nu zelf en laat dat de eigenaar weten. Waar dat niet kan, zoals in Docker, ziet de eigenaar een melding met wat er moet gebeuren. De eigenaar kan dit uitzetten bij Instellingen > Server.",
      },
      botsCall: {
        title: "Bots kunnen je bellen",
        body: "Een Bot kan je in Helpovi bellen als je daarom hebt gevraagd of als er iets belangrijks is. Je kiest zelf welke Bots mogen bellen en wanneer.",
      },
      setupInChat: {
        title: "Instellen door te chatten met een Bot",
        body: "In de chat helpt de hoofdbot de eigenaar stap voor stap met het instellen van Helpovi. Na een akkoord doet de Bot het meeste zelf.",
      },
      designedCards: {
        title: "Mooiere kaarten van je Bots",
        body: "Wat een Bot in een antwoord tekent, staat nu op een kaart met ruimte langs de randen en met eigen lettertypen en pictogrammen. Bots beginnen met vijftien kant-en-klare ontwerpen en krijgen het te horen als tekst slecht leesbaar was of buiten de kaart viel.",
      },
      cardsEverywhere: {
        title: "Getekende kaarten laden zonder hulp van buiten",
        body: "Een kaart die een Bot tekent, wacht niet meer op lettertypen of stijlen van een andere site. Je ziet de kaart ook als je Helpovi opent op een adres zonder https.",
      },
      repliesStay: {
        title: "Antwoorden blijven staan",
        body: "Begint de Bot meteen aan een volgend antwoord, dan blijft het vorige gewoon staan. Ook een pagina die je daaruit op volledig scherm hebt geopend, sluit niet meer.",
      },
      onAMac: {
        title: "Getest op een Mac",
        body: "Helpovi heeft nu op een Mac met Apple silicon gedraaid: de desktopapp, de server op de achtergrond, de updates en Cloudflare Tunnel.",
      },
      pullToRefresh: {
        title: "Omlaag trekken om te vernieuwen",
        body: "Heb je de app op het beginscherm van je telefoon gezet, trek een pagina dan vanaf de bovenkant omlaag om de nieuwste versie te laden.",
      },
      pagesAfterUpdate: {
        title: "Pagina’s werken door na een update",
        body: "Een pagina die nog openstond van vóór een update, laadt de nieuwe versie vanzelf, in plaats van een fout te geven.",
      },
      memoryCap: {
        title: "Geheugen werkt met meer modellen",
        body: "Het geheugen vraagt elk model nu om een antwoord op de manier die bij dat model past. Zo kunnen ook modellen als DeepSeek uit gesprekken halen wat er te leren valt.",
      },
      notePlaces: {
        title: "Meldingen openen de juiste plek",
        body: "Een antwoord van een Bot opent de chat precies bij dat antwoord, ook in de app op het beginscherm van je telefoon. Een verzoek om een computer over te nemen opent dat verzoek.",
      },
      memoryFormat: {
        title: "Geheugen leert met meer modellen",
        body: "Weigert een model de vorm waarin het geheugen een antwoord vraagt, dan antwoordt het nu zonder die vorm. Zo blijft bewaard wat er uit gesprekken te leren valt.",
      },
      liveChat: {
        title: "Antwoorden die je kunt volgen",
        body: "Je ziet een antwoord terwijl de Bot het schrijft, ook op je telefoon. Een bewerkt bericht zie je meteen, en de tekst in de stappen van een Bot kun je kopiëren.",
      },
      pauseAll: {
        title: "Alles pauzeren",
        body: "Eén schakelaar zet alle Bots stil: routines en nieuwe beurten wachten tot iemand ze hervat, en werk dat al loopt wordt afgemaakt.",
      },
      forYou: {
        title: "Voor jou als lijst",
        body: "Wat op je wacht, staat in één lijst, met het nieuwste bovenaan. Elk item gaat ernaast open. Daar antwoord je, en je kunt het ook weer ongedaan maken.",
      },
      views: {
        title: "Weergaven voor de gegevens van een Bot",
        body: "Bots kunnen een opgeslagen weergave opnieuw gebruiken om resultaten in antwoorden te tonen. Open Weergaven om de weergaven in je werkruimte te bekijken of te verwijderen.",
      },
      calls: {
        title: "Oproepen die meteen meeluisteren",
        body: "In een oproep word je gehoord terwijl je praat. Je krijgt antwoord in je eigen taal, en dat begint al terwijl de rest van het geluid nog wordt gemaakt.",
      },
      planBudget: {
        title: "Wat er over is van een abonnement",
        body: "Werkt een Bot op een abonnement, dan zie je op de pagina Budget hoeveel daarvan over is.",
      },
      restoreBackup: {
        title: "Een back-up terugzetten in de app",
        body: "Jij of een Bot kan de werkruimte op de pagina Back-ups terugzetten uit een back-up.",
      },
      usageHistory: {
        title: "Gebruiksoverzicht",
        body: "Wat de Bots hebben gekost en hoeveel tokens ze hebben gebruikt, per dienst, model en Bot, over 7, 30 of 90 dagen.",
      },
      pageLinks: {
        title: "Links naar de juiste pagina",
        body: "Wijst een Bot je op een instelling, dan opent de link die pagina in de app. Staat de link alleen, dan zie je een kaart.",
      },
      reviews: {
        title: "Opties van een Bot één voor één beoordelen",
        body: "Vraagt een Bot je om opties te beoordelen, dan kun je elke optie goedkeuren, met een opmerking laten aanpassen of overslaan. Daarna verstuur je alles tegelijk.",
      },
      tasksLine: {
        title: "Open taken van een Bot boven de chat",
        body: "Een regel boven het berichtveld laat zien wat de Bot nog moet doen. Vandaaruit open je elke taak.",
      },
      learning: {
        title: "Kies hoe een Bot leert",
        body: "Op de geheugenpagina van een Bot zet je zelfstandig leren aan of uit, of laat je de Bot eerst vragen voordat die iets bewaart.",
      },
      filePanel: {
        title: "Bestanden openen naast de chat",
        body: "Een bestand dat een Bot oplevert, opent in het zijpaneel. Zo lees je het zonder het gesprek te verlaten.",
      },
    },
  },
  about: {
    title: "Over Helpovi",
    versionRow: "Versie",
    hermes: "Hermes",
    connection: "Verbinding",
    connected: "Verbonden",
    notConnected: "Niet verbonden",
    chats: "Waar je chats staan",
    chatsLine: "In Hermes op deze server.",
    license: "Licentie",
    licenseLine: "Apache License 2.0. Helpovi is gratis en open source, ook voor bedrijven.",
    diagnostics: "Diagnosebestand downloaden",
    diagnosticsPreparing: "Voorbereiden…",
    diagnosticsFooter:
      "Versies en instellingen voor ondersteuning. Van sleutels zie je alleen of ze zijn ingesteld, en er staan geen berichten, notities of bestanden in. Er wordt niets verstuurd.",
    diagnosticsFailed: "Het diagnosebestand maken is niet gelukt. Probeer het opnieuw.",
  },
};
