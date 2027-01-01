import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "Nastavení",
  loadError: "Server neodpovídá. Zkontrolujte, jestli běží, a zkuste to znovu.",
  hermesOffline: "Hermes neodpovídá. Zkontrolujte, jestli běží, a zkuste to znovu.",
  repair: {
    intro:
      "Oprava znovu najde Hermes, aktualizuje službu jeho brány a zkontroluje propojení. Data pracovního prostoru zůstanou beze změny.",
    start: "Opravit propojení s Hermesem",
    running: "Oprava propojení…",
    reason: "Co hlásí Hermes",
    done: "Opraveno. Helpovi je znovu propojený s Hermesem.",
    restarting: "Opraveno. Helpovi se restartuje, aby se změna projevila…",
    notDone: "Hermes Helpovi pořád neodpovídá. Důvod najdete v posledních krocích výše.",
    failed: "Oprava skončila předčasně. Zkuste ji spustit znovu.",
    notInstalled: "Tento server neběží z instalace, kterou by Helpovi uměl opravit.",
  },
  readOnly: "Toto může změnit jen vlastník.",
  mainBot: {
    fallback: "Hlavní Bot",
  },
  sections: {
    label: "Části nastavení",
    setup: "Příprava",
    account: "Účet",
    company: "Prostor",
    models: "Modely",
    notifications: "Oznámení",
    security: "Zabezpečení",
    assistants: "AI asistenti",
    remoteAccess: "Vzdálený přístup",
    backups: "Zálohy",
    memory: "Paměť",
    server: "Server",
    changes: "Historie změn",
    deleted: "Smazané",
    about: "O aplikaci",
  },
  groups: {
    you: "Vy",
    workspace: "Pracovní prostor a Boti",
    server: "Server a přístup",
  },
  search: {
    label: "Hledat v nastavení",
    results: "Nalezená nastavení",
    found_one: "Nalezeno {{count}} nastavení",
    found_few: "Nalezena {{count}} nastavení",
    found_many: "Nalezeno {{count}} nastavení",
    found_other: "Nalezeno {{count}} nastavení",
    none: "Žádné nastavení neodpovídá. Zkuste jiné slovo.",
    everywhere: "Hledat v celém Helpovi",
  },
  frame: {
    person: "{{name}}, {{title}}",
    line: "{{company}} · {{person}}",
  },
  index: {
    titleEmail: "{{title}} · {{email}}",
    services_one: "{{count}} služba",
    services_few: "{{count}} služby",
    services_many: "{{count}} služby",
    services_other: "{{count}} služeb",
    quiet: "Ticho {{start}}–{{end}}",
    devices_one: "{{count}} zařízení",
    devices_few: "{{count}} zařízení",
    devices_many: "{{count}} zařízení",
    devices_other: "{{count}} zařízení",
    version: "Verze {{version}}",
    serverHealthy: "Funguje správně",
    serverDegraded: "Vyžaduje pozornost",
    serverUnreachable: "Hermes neodpovídá",
  },
  account: {
    title: "Účet",
    intro: "Pod tímto jménem a fotkou vás uvidí lidé v pracovním prostoru.",
  },
  company: {
    title: "Pracovní prostor",
    intro: "Název, barvu a logo vidí všichni v pracovním prostoru stejně.",
    name: "Název",
    nameHint:
      "Zobrazuje se vedle ikony pracovního prostoru, v nabídkách a na stránce „Pracovní prostor“.",
    nameFailed: "Název se nepodařilo uložit. Zkuste to znovu.",
    saveName: "Uložit název",
    timeZone: "Časové pásmo",
    timeZoneNote:
      "Podle tohoto pásma poběží nové rutiny a týdenní reporty. Stávající rutiny si nechají své.",
    timeZoneFailed: "Časové pásmo se nepodařilo uložit. Zkuste to znovu.",
    contents: "V tomto pracovním prostoru",
    teams: "Týmy",
    budget: "Rozpočet",
    monthlyLimit: "Měsíční limit",
    noLimit: "Žádný",
    spent: "Utraceno tento měsíc",
    spentShare: "{{spent}} · {{share}} %",
  },
  rows: {
    models: "Modely",
    modelsNone: "Zatím žádné",
    bots: "Boti",
    people: "Lidé",
    transfer: "Přesun a předání",
    backupsOn: "Zapnuto",
    backupsOff: "Vypnuto",
  },
  chat: {
    title: "Chat",
    steps: "Zobrazovat kroky, když Bot pracuje",
    stepsNote: "Když je to vypnuté, uvidíte jen poslední krok. Klepnutím zobrazíte všechny.",
    lookout: "Postřehy, když Bot pracuje",
    lookoutNote:
      "Když pro vás Bot dokončí delší práci, krátce projde chat a může upozornit na jednu věc, kterou by byla škoda přehlédnout. Používá k tomu svůj vlastní model.",
    suggest: "Navrhovat mou další zprávu",
    suggestNote:
      "Po odpovědi ukáže prázdné pole pro zprávu, na co se můžete zeptat dál. Odešle se, jen když to odešlete ručně. Každý návrh je jeden krátký dotaz navíc na vlastní model Bota a něco stojí.",
  },
  appearance: {
    title: "Vzhled",
    theme: "Motiv",
    system: "Systémový",
    light: "Světlý",
    dark: "Tmavý",
    sample: "A",
    textSize: "Velikost textu",
    small: "Malý text",
    default: "Výchozí velikost textu",
    large: "Velký text",
    larger: "Větší text",
    largest: "Největší text",
    note: "Ukládá se k účtu, takže vše vypadá stejně na každém zařízení, kde se přihlásíte.",
    columnsNote: "Na obrazovce zůstane jen stránka. Panely vrátíte klávesami {{keys}}",
    companyColour: "Barva pracovního prostoru",
    companyColourNote:
      "Tuto barvu má pro všechny ikona nahoře v nabídce. Vyberte takovou, podle které své pracovní prostory snadno rozeznáte.",
    companyColourFailed: "Barvu se nepodařilo změnit. Zkuste to znovu.",
    companyLogo: "Logo pracovního prostoru",
    companyLogoNote:
      "Logo vidí všichni: na široké obrazovce vlevo, na kartě prohlížeče a v seznamu pracovních prostorů v aplikaci pro počítač.",
    companyLogoFailed: "Logo se nepodařilo změnit. Zkuste to znovu.",
  },
  picture: {
    choose: "Vybrat obrázek",
    change: "Změnit",
    remove: "Odebrat",
    unreadable: "Tento soubor nejde načíst jako obrázek. Vyberte PNG, JPEG, WebP nebo SVG.",
  },
  profile: {
    title: "Profil",
    picture: "Vaše fotka",
    pictureNote: "Všichni v pracovním prostoru ji vidí vedle vašeho jména.",
    pictureFailed: "Fotku se nepodařilo změnit. Zkuste to znovu.",
    name: "Jméno",
    nameHint: "Jméno, pod kterým vás uvidí lidé v pracovním prostoru.",
    nameEmpty: "Zadejte jméno.",
    nameFailed: "Jméno se nepodařilo změnit. Zkuste to znovu.",
    save: "Uložit",
    email: "E-mail",
  },
  language: {
    title: "Jazyk",
    beta: "{{name}} (beta)",
  },
  timeZone: {
    title: "Časové pásmo",
    note: "V tomto pásmu se časy zobrazují i zadávají.",
    device: "Automaticky ({{zone}})",
    server: "Čas serveru",
    company: "Čas pracovního prostoru",
  },
  signOut: "Odhlásit se",
  signingOut: "Odhlašování…",
  signOutFailed: "Odhlášení se nepodařilo. Zkontrolujte připojení a zkuste to znovu.",
  backups: {
    title: "Zálohy",
    intro:
      "Helpovi podle vašeho harmonogramu zálohuje záznamy, účty, pracovní složku a paměť pracovního prostoru. Zálohuje také Boty, konverzace a rutiny na všech připojených počítačích.",
    unavailable:
      "Tento server běží bez instalační složky, takže nedělá zálohy. Zastavte Helpovi a ručně zkopírujte jeho datovou složku.",
    unavailableRestore:
      "Chcete-li se vrátit k dřívějšímu stavu, zastavte Helpovi, vraťte datovou složku ze své kopie a znovu ho spusťte.",
    off: {
      title: "Zálohujte pracovní prostor pravidelně",
      body: "Každá záloha je zašifrovaná obnovovacím klíčem, který máte jen vy. Bez něj zálohu nikdo neotevře, ani Helpovi.",
      start: "Zapnout zálohy",
      bodyKept:
        "Zálohy budou dál používat obnovovací klíč, který už máte uložený. Pokud ho nemáte, vytvořte nový.",
      resume: "Zapnout s uloženým klíčem",
    },
    key: {
      title: "Váš obnovovací klíč",
      body: "Uložte si ho do správce hesel, nebo ho vytiskněte a dobře schovejte. Otevře každou zálohu, která od této chvíle vznikne. Helpovi si ho neukládá a znovu ho už nezobrazí.",
      replacing:
        "Dřívější zálohy dál otevře jen starý klíč. Schovejte si ho, dokud tyto zálohy nezmizí.",
      copy: "Kopírovat",
      copied: "Zkopírováno",
      save: "Uložit jako soubor",
      fileName: "helpovi-obnovovaci-klic.txt",
      fileText:
        "# Obnovovací klíč Helpovi\n# Otevře zálohy, které s ním vznikly: helpovi restore --key-file <tento soubor>, nebo age -d -i <tento soubor>.\n{{key}}\n",
      saved: "Obnovovací klíč mám uložený",
      turnOn: "Zapnout zálohy",
      useNew: "Použít nový klíč",
      cancel: "Zrušit",
      failed: "Klíč se nepodařilo vytvořit. Zkuste to znovu.",
      gone: "Po tomto obnovovacím klíči vznikl další, takže zálohy tento nepoužívají. Vytvořte nový klíč a uložte si ho.",
    },
    status: {
      title: "Stav",
      last: "Poslední záloha",
      never: "Zatím žádná",
      next: "Další záloha",
      soon: "Za pár minut",
      running: "Probíhá zálohování",
      now: "Zálohovat teď",
      failed: "Poslední záloha selhala",
    },
    steps: {
      hermes: "Zálohování Botů",
      database: "Zálohování záznamů Helpovi",
      memory: "Zálohování paměti",
      archive: "Šifrování zálohy",
      folder: "Kopírování do složky",
      s3: "Nahrávání do úložiště",
    },
    problems: {
      off: "Zálohy zatím nemají obnovovací klíč.",
      notInstalled: "Tento server zálohy nevytváří.",
      busy: "Právě probíhá jiné zálohování nebo obnovení. Zkuste to, až skončí.",
      changed:
        "Během zálohování Boti pracovali, takže se žádná záloha neuchovala. Zkuste to znovu, až skončí.",
      hermes: "Hermes se nepodařilo zálohovat. Zkontrolujte, jestli běží, a zkuste to znovu.",
      database: "Záznamy Helpovi se nepodařilo přečíst.",
      archive: "Zálohu se nepodařilo zapsat. Zkontrolujte volné místo na disku serveru.",
    },
    missingMachines:
      "V poslední záloze chybí data aspoň z jednoho spárovaného počítače. Než budete pracovní prostor obnovovat, počítače znovu připojte a udělejte novou zálohu.",
    missingMemory:
      "Databáze paměti v poslední záloze chybí, protože služba paměti neběžela. Její stav najdete v Nastavení > Paměť.",
    missingHermesFiles:
      "Hermes do poslední zálohy nezahrnul několik souborů. Všechno ostatní v ní je.",
    missingMemoryElsewhere:
      "Paměť běží jako samostatná služba, kterou Helpovi odsud neumí zálohovat, takže její databáze v záloze není. Zálohujte ji tam, kde běží. Obnovení ji nechá, jak je.",
    sameVolume:
      "Helpovi běží v kontejneru a tyto zálohy jsou ve stejném svazku jako pracovní prostor. Když o ten svazek přijdete, přijdete i o ně. Nastavte níže „Kopírovat do úložiště S3“, nebo si zálohu stáhněte a uložte jinde.",
    leftOut: {
      title: "Co v záloze není",
      signIns:
        "Weby, ke kterým jsou Boti přihlášení ve svém prohlížeči. Po obnovení je přihlaste znovu.",
      downloads:
        "Co si nástroje Botů umí znovu stáhnout, například místní modely, programy a mezipaměti. První použití po obnovení trvá déle.",
      memory: "Databáze paměťové služby, kterou Helpovi sám neprovozuje.",
    },
    folderFailed: "Poslední zálohu se nepodařilo zkopírovat do složky.",
    s3Failed: "Poslední zálohu se nepodařilo nahrát do úložiště.",
    kept: {
      title: "Na serveru",
      footer_one:
        "Na serveru ve složce {{location}}. Na každém místě zůstává {{count}} nejnovější záloha.",
      footer_few:
        "Na serveru ve složce {{location}}. Na každém místě zůstávají {{count}} nejnovější zálohy.",
      footer_many:
        "Na serveru ve složce {{location}}. Na každém místě zůstává {{count}} nejnovější zálohy.",
      footer_other:
        "Na serveru ve složce {{location}}. Na každém místě zůstává {{count}} nejnovějších záloh.",
      incomplete: "Neúplná záloha",
      memory: "včetně paměti",
      beforeRestore: "vytvořená před obnovením",
      download: "Stáhnout zálohu z {{date}}",
      none: "Tady se objeví první záloha, až bude hotová.",
    },
    schedule: {
      title: "Kdy",
      shortcuts: "Rychlá volba",
      nightly: "Každou noc ve 04:00",
      sixHours: "Každých 6 hodin",
      hourly: "Každou hodinu",
      weekly: "V neděli ve 04:00",
      custom: "Vlastní",
      clock: "Podle času serveru ({{zone}}).",
      label: "Výraz cron",
      hint: "Minuta, hodina, den v měsíci, měsíc a den v týdnu, podle času serveru ({{zone}}).",
      next: "Další: {{runs}}.",
      invalid:
        "Podle tohoto harmonogramu se nic nespustí. Zadejte pět polí, například 0 4 * * * pro každou noc ve 04:00.",
      save: "Uložit",
      footer:
        "Když server zálohu zmešká, protože je vypnutý, udělá ji hned po spuštění. Tlačítkem „Zálohovat teď“ ji spustíte kdykoli.",
    },
    keep: {
      title: "Kolik záloh uchovávat",
      label: "Počet záloh na každém místě",
      roomLabel: "Maximální velikost záloh na každém místě (GB)",
      roomHint:
        "Pokud limit nechcete, nechte pole prázdné. Jako první se mažou nejstarší zálohy. Nejnovější zůstane, i když se do limitu nevejde.",
      roomInvalid: "Zadejte celé číslo v GB, nebo nechte pole prázdné.",
      hint: "Když přibude nová, nejstarší se smaže.",
      invalid: "Zadejte celé číslo od 1 do {{max}}.",
      save: "Uložit",
    },
    folder: {
      title: "Kopírovat do složky",
      footer:
        "Složka na počítači, kde běží server, například na jiném disku nebo synchronizovaná s cloudem. Každá záloha se zkopíruje i tam.",
      label: "Složka",
      hint: "Úplná cesta k existující složce, například /mnt/zalohy/helpovi",
      none: "Žádná",
      save: "Uložit",
      remove: "Přestat kopírovat",
      unwritable:
        "Helpovi do této složky nemůže zapisovat. Zkontrolujte, jestli existuje a jestli do ní server smí zapisovat.",
    },
    s3: {
      title: "Kopírovat do úložiště S3",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2 nebo jiné úložiště s API S3. Každá záloha se zašifrovaná nahraje i tam.",
      endpoint: "Endpoint",
      endpointHint:
        "Například https://<account>.r2.cloudflarestorage.com nebo https://s3.eu-central-1.amazonaws.com",
      region: "Oblast",
      regionHint: "Pro Cloudflare R2 zadejte auto",
      bucket: "Bucket",
      prefix: "Složka v bucketu",
      prefixHint: "Nepovinné, končí znakem /, například helpovi/",
      accessKeyId: "ID přístupového klíče",
      secretAccessKey: "Tajný přístupový klíč",
      secretKept: "Když pole necháte prázdné, zůstane uložený klíč",
      save: "Ověřit a uložit",
      remove: "Přestat nahrávat",
      refused: "Úložiště klíče odmítlo ({{code}}). Zkontrolujte bucket a oprávnění klíče.",
      unreachable: "Úložiště neodpovídá. Zkontrolujte endpoint.",
      needsSecret: "Zadejte tajný přístupový klíč.",
    },
    recovery: {
      title: "Obnovovací klíč",
      newKey: "Vytvořit nový obnovovací klíč",
      newKeyHint: "Pro případ, že ten starý mohl vidět někdo jiný",
    },
    turnOff: "Vypnout zálohy",
    turnedOff: "Zálohy jsou vypnuté",
    undo: "Vrátit zpět",
    saved: "Nastavení záloh uloženo",
    row: {
      failed: "Poslední záloha selhala",
      copyFailed: "Poslední kopírování selhalo",
    },
    tell: {
      title: "Zálohování nefunguje",
      copyTitle: "Zálohy se nekopírují",
      body: "{{why}} Helpovi to zkusí znovu v dalším naplánovaném čase. Co je potřeba, najdete tady: [Nastavení > Zálohy](/settings/backups).",
    },
    restore: {
      title: "Obnovení",
      footer:
        "Helpovi nejdřív zálohuje tento server, aby šlo obnovení vrátit zpět. Obnovení nahradí data pracovního prostoru a všechny odhlásí. Komu byl Bot po vytvoření zálohy odebrán, ten ho zpět nedostane. Na novém počítači zůstanou Boti nejdřív jen vlastníkům. Všem ostatním je najednou vrátíte na stránce „Struktura týmu“ v části „Poslední změny ve struktuře“ tlačítkem „Vrátit zpět“.",
      pairing:
        "Na každém spárovaném počítači otevřete aplikaci Helpovi pro počítač. Použijte archiv tohoto počítače z obnovené zálohy a nový párovací kód z pracovního prostoru.",
      start: "Obnovit ze zálohy",
      startHint: "Ze serveru, ze složky, z úložiště nebo ze souboru v tomto zařízení",
      container:
        "Helpovi tady běží v kontejneru. Obnovení kontejner zastaví a zálohu nasadí při jeho dalším startu. Docker a Coolify ho spustí samy, pokud nemá vypnutou politiku restartu. V tom případě ho spusťte ručně.",
      noService: {
        title: "Tento server se neumí sám restartovat",
        body: "Aby Helpovi mohl zálohu obnovit, musí se zastavit, a tady ho pak žádná služba znovu nespustí. Na počítači, kde běží server, spusťte helpovi restore se souborem zálohy.",
      },
      last: "Poslední obnovení",
      stages: {
        fetching: "Stahování zálohy z úložiště",
        opening: "Otevírání zálohy",
        undoPoint: "Zálohování současného stavu, aby šlo obnovení vrátit zpět",
        stopping: "Zastavování Helpovi a Botů",
        hermes: "Obnovování Botů",
        database: "Obnovování záznamů Helpovi",
        workspace: "Obnovování pracovní složky",
        memory: "Obnovování paměti",
        starting: "Spouštění Helpovi",
      },
      restarting:
        "Po dobu obnovení je Helpovi zastavený. Jakmile znovu poběží, tato stránka bude sama pokračovat.",
      done: "Server je obnovený ze zálohy z {{date}}.",
      undo: "Pokud to chcete vrátit, obnovte stejným obnovovacím klíčem zálohu, která vznikla těsně předtím ({{backup}}).",
      changedUndo:
        "Obnovila se jen část zálohy. Pokud se chcete vrátit, obnovte stejným obnovovacím klíčem zálohu, která vznikla těsně předtím ({{backup}}).",
      hermesNote: "Hermes některé soubory vynechal.",
      hermesSays: "Co hlásí Hermes",
      workspaceAside: "Původní pracovní složku najdete na serveru v {{folder}}.",
      memoryFailed: "Paměť se nepodařilo obnovit. Co potřebuje, najdete v Nastavení > Paměť.",
      signIn:
        "Helpovi znovu běží s účty ze zálohy. Přihlaste se jedním z nich s tehdejšími údaji a uvidíte, jak obnovení dopadlo.",
      signInAction: "Přihlásit se",
      notBack:
        "Helpovi se zatím nevrátil. Za pár minut načtěte tuto stránku znovu. Pokud se neobjeví, spusťte na počítači serveru Helpovi nebo kontejner, ve kterém běží.",
      problems: {
        notInstalled: "Na tomto serveru není žádná instalace, kterou by šlo obnovit.",
        noService:
          "Po obnovení tento server žádná služba znovu nespustí. Spusťte helpovi restore na počítači, kde server běží.",
        busy: "Právě probíhá zálohování nebo jiné obnovení. Zkuste to, až skončí.",
        updating: "Hermes se právě aktualizuje. Obnovení spusťte, až aktualizace skončí.",
        noFile: "Záloha už není tam, kde byla. Vyberte ji znovu.",
        fetch:
          "Zálohu se nepodařilo stáhnout z úložiště. Zkontrolujte část „Kopírovat do úložiště S3“ a zkuste to znovu.",
        wrongKey: "Tento obnovovací klíč zálohu neotevře.",
        notABackup: "Zálohu se nepodařilo ověřit. Vyberte jinou, úplnou zálohu.",
        otherVersion:
          "Tuto zálohu vytvořila novější verze Helpovi nebo Hermesu, proto se nic nezměnilo. Nejdřív tady aktualizujte Helpovi a potom zálohu obnovte.",
        otherAccess:
          "Účty nebo oprávnění se tady od této zálohy změnily, nebo pochází z jiného pracovního prostoru, proto se nic nezměnilo. Obnovte ji do nového, prázdného Helpovi dřív, než tam někdo vytvoří účet.",
        undoPoint: "Současný stav se nepodařilo předem zálohovat, takže se nic neobnovilo.",
        hermesRefused: "Hermes zálohu odmítl a nic neobnovil. Tento Helpovi zůstal beze změny.",
        failed: "Obnovení skončilo předčasně.",
        lost: "Obnovení skončilo, ale není jasné jak.",
      },
      sheet: {
        title: "Obnovit ze zálohy",
        description: "Vybraná záloha nahradí data pracovního prostoru na tomto serveru.",
        backup: "Záloha",
        choose: "Vyberte zálohu",
        loadFailed: "Seznam záloh teď nejde načíst.",
        none: "Zatím tu není žádná záloha. Nahrajte ji z tohoto zařízení.",
        incomplete:
          "Pracovní prostor jde obnovit jen z úplné zálohy. Vyberte jinou nebo nahrajte soubor.",
        unverified: "Neověřeno",
        checkOnOpen:
          "Tento soubor zatím není ověřený. Než Helpovi nahradí jakákoli data, zkontroluje ho vaším obnovovacím klíčem.",
        places: {
          here: "Na serveru",
          folder: "Ve složce",
          s3: "V úložišti",
        },
        unread: {
          folder:
            "Složku, kam se zálohy kopírují, se nepodařilo přečíst, proto tu její zálohy chybí.",
          s3: "Úložiště neodpovídá, proto tu jeho zálohy chybí.",
        },
        upload: "Nahrát soubor zálohy",
        uploading: "Nahrávání: {{name}}, {{percent}}",
        uploaded: "Z tohoto zařízení: {{name}}",
        uploadFailed: "Nahrávání se přerušilo. Zkuste to znovu.",
        uploadNoRoom:
          "Na disku serveru není pro tuto zálohu dost místa. Uvolněte ho a zkuste to znovu.",
        cancelUpload: "Zrušit nahrávání",
        key: "Obnovovací klíč",
        keyHint: "Klíč, který se ukázal při zapnutí záloh. Začíná na AGE-SECRET-KEY-PQ-1.",
        warning:
          "Helpovi současná data zálohuje, nahradí je a všechny odhlásí. Po restartu se přihlaste účtem ze zálohy.",
        run: "Obnovit",
      },
    },
    moving: {
      title: "Přesun na jiný počítač",
      steps:
        "Udělejte úplnou zálohu a starý server vypněte, aby Boti běželi jen na jednom místě. Na nový počítač nainstalujte stejnou verzi Helpovi. Než tam někdo vytvoří účet, spusťte helpovi restore se souborem zálohy a svým obnovovacím klíčem.",
    },
  },
  remoteAccess: {
    title: "Vzdálený přístup",
    intro:
      "Jak se k tomuto Helpovi připojí telefony a další počítače doma, v kanceláři i odkudkoli jinud.",
    now: "Teď",
    alsoAt: "Funguje také na: {{addresses}}.",
    reach: {
      checking: "Zjišťuje se, jestli se otevírá",
      open: "Otevírá se",
      silent: "Neotevírá se",
      silentWith: {
        cloudflare:
          "Helpovi zkusil tunel znovu spustit. Zkontrolujte připojení tohoto počítače k internetu a doménu ve svém účtu Cloudflare.",
        cloudflareToken:
          "Zkontrolujte v dashboardu Cloudflare, jestli je tunel připojený a jeho veřejný název hostitele vede na tento počítač.",
        tailscale: "Zkontrolujte, jestli je Tailscale na tomto počítači připojený.",
        proxy: "Zkontrolujte, jestli proxy běží a předává tuto adresu Helpovi.",
        local: "Otevře se jen na tomto počítači.",
        lan: "Otevře se jen na zařízeních ve stejné síti.",
      },
      again: "Zkontrolovat znovu",
    },
    choose: "Změnit na",
    kinds: {
      local: "Jen tento počítač",
      lan: "Místní síť",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel s tokenem",
      tailscale: "Tailscale",
      proxy: "Vlastní doména a reverse proxy",
    },
    hints: {
      local: "Otevře se jen na tomto počítači, na adrese {{address}}.",
      lan: "Zařízení ve stejné síti otevřou {{address}}. Přístupové klíče a oznámení potřebují HTTPS, takže se tam přihlašujte heslem.",
      lanNone: "Tento počítač nemá adresu v místní síti.",
      cloudflare:
        "Doporučeno pro přístup odkudkoli: stálá adresa https na vlastní doméně, bez otevřeného portu. Potřebujete účet Cloudflare, ve kterém doménu máte.",
      cloudflareToken:
        "Pro tunel, který si vytvoříte v dashboardu Cloudflare: vložte sem jeho token.",
      tailscaleReady:
        "Když je Tailscale zapnutý, vaše zařízení v síti Tailscale otevřou https://{{name}}.",
      tailscaleStopped: "Tailscale je na tomto počítači nainstalovaný, ale není připojený.",
      tailscaleMissing: "Tailscale na tomto počítači není nainstalovaný.",
      proxy: "Caddy, nginx nebo jiná reverse proxy, která běží před tímto počítačem.",
    },
    hostname: "Adresa na vaší doméně",
    hostnameHint:
      "Například helpovi.example.com, bez https://. Doménu musíte mít ve svém účtu Cloudflare.",
    signedIn: "Tento počítač je přihlášený ke Cloudflare.",
    signInFirst:
      "Cloudflare nejdřív vyžaduje přihlášení: objeví se tu odkaz, přes který vyberete doménu a přístup schválíte.",
    tokenSteps:
      "V dashboardu Cloudflare otevřete Zero Trust, Networks, Tunnels a vytvořte tunel (Cloudflared). Přidejte public hostname se službou http://127.0.0.1:{{port}} a z instalačního příkazu, který se tam zobrazí, zkopírujte token: dlouhý text za --token.",
    tokenStepsSocket:
      "V dashboardu Cloudflare otevřete Zero Trust, Networks, Tunnels a vytvořte tunel (Cloudflared). Přidejte public hostname se službou unix:{{socket}} a z instalačního příkazu, který se tam zobrazí, zkopírujte token: dlouhý text za --token.",
    token: "Token tunelu",
    tokenHint: "Zůstane na tomto počítači a přečte ho jen Helpovi.",
    proxyUrl: "Adresa, kterou lidé otevřou",
    proxyUrlHint: "Například https://helpovi.example.com.",
    remoteProxy: "Proxy běží na jiném počítači",
    remoteProxyHint: "Helpovi pak bude dostupný v síti, nejen na tomto počítači.",
    proxyAddress: "IP adresa počítače s proxy",
    proxyAddressHint:
      "Například 192.168.1.10. Helpovi omezuje počet pokusů o přihlášení na návštěvníka a kdo přichází, zjistí jen z této adresy.",
    onlyThere:
      "Změnit to jde jen na počítači, kde Helpovi běží, protože změna by mohla odpojit toto zařízení.",
    onlyThereHow:
      "Na tom počítači otevřete {{address}}. Na serveru bez obrazovky spusťte helpovi connect.",
    leaving:
      "Telefony a další počítače po změně {{address}} neotevřou. Místo toho otevřou {{next}}.",
    leavingAll:
      "Telefony a další počítače po změně {{address}} neotevřou. Helpovi se pak otevře jen na tomto počítači.",
    passkeys:
      "Přístupový klíč funguje jen na adrese, kde vznikl. Na nové adrese se jednou přihlaste heslem a přidejte si tam nový.",
    apply: "Použít",
    applying: "Provádění změny…",
    stop: "Zastavit",
    stopped: "Zastaveno. Nic se nezměnilo.",
    steps: {
      download: "Stahování cloudflared",
      signIn: "Čekání na přihlášení ke Cloudflare",
      tunnel: "Nastavování tunelu",
      route: "Směrování adresy na tunel",
      serve: "Zapínání adresy v síti Tailscale",
    },
    starting: "Spouštění",
    signInTitle: "Přihlaste se ke Cloudflare",
    signInBody:
      "Otevřete přihlášení, vyberte doménu a potvrďte ji. Tato stránka pak bude sama pokračovat. Odkaz funguje na každém zařízení.",
    signInOpen: "Otevřít přihlášení ke Cloudflare",
    restarting: "Uloženo. Helpovi se restartuje s novou adresou…",
    back: "Vzdálený přístup změněn. Helpovi najdete na {{address}}.",
    later: "Uloženo. Projeví se při příštím spuštění Helpovi.",
    timeout: "Helpovi se zatím nerozběhl. Chvíli počkejte a pak stránku načtěte znovu.",
    proxySettings: "Přidejte toto nastavení do své proxy. Uložené je i ve složce {{folder}}.",
    done: "Hotovo",
    tryAgain: "Zkusit znovu",
    replaceRecord: "Nasměrovat sem",
    notInstalled:
      "Tento Helpovi neběží z instalátoru, ale třeba v kontejneru, takže se jeho adresa nastavuje tam, kde běží.",
    answersAt: "Funguje na: {{addresses}}.",
    problems: {
      busy: "Právě probíhá jiná změna. Zkuste to, až skončí.",
      notInstalled:
        "Tento Helpovi neběží z instalátoru, takže se jeho adresa nastavuje tam, kde běží.",
      hostname: "Zadejte adresu, například helpovi.example.com, bez https://.",
      token: "Toto nevypadá jako token tunelu.",
      proxyUrl: "Zadejte celou adresu, například https://helpovi.example.com.",
      proxyAddress: "Zadejte IP adresu, například 192.168.1.10.",
      noLanAddress: "Tento počítač nemá adresu v místní síti.",
      download:
        "Program cloudflared se nepodařilo stáhnout. Zkontrolujte připojení tohoto počítače k internetu a zkuste to znovu.",
      signIn:
        "Přihlášení ke Cloudflare se nedokončilo. Zkuste to znovu a na stránce, která se otevře, přístup schvalte.",
      tunnel: "Tunel se u Cloudflare nepodařilo nastavit. Zkuste to za chvíli znovu.",
      recordExists: "Adresa {{host}} už vede jinam. Chcete ji nasměrovat na tento tunel?",
      route:
        "Adresu se u Cloudflare nepodařilo vytvořit. Zkontrolujte, jestli máte doménu v účtu Cloudflare, kterým se přihlašujete.",
      tailscaleMissing:
        "Tailscale na tomto počítači není nainstalovaný. Nainstalujte ho z tailscale.com, připojte a zkuste to znovu.",
      tailscaleStopped:
        "Tailscale je nainstalovaný, ale není připojený. Připojte ho a zkuste to znovu.",
      addressUsed: "Tuto adresu používá jiný pracovní prostor. Vyberte jinou.",
      tailscaleServe:
        "Adresu se přes Tailscale nepodařilo otevřít. Možná je potřeba v administraci Tailscale zapnout pro vaši síť HTTPS.",
      failed: "Vzdálený přístup se nepodařilo změnit. Zkuste to znovu.",
    },
  },
  keepAwake: {
    title: "Neuspávat tento počítač",
    off: "Vypnuto",
    offHint: "Počítač se uspí podle svého nastavení, i když Boti pracují.",
    working: "Když Boti pracují",
    workingHint: "Počítač se neuspí, dokud na něm pracuje aspoň jeden Bot.",
    always: "Vždy",
    alwaysHint: "Počítač se neuspí, dokud běží Helpovi.",
    holding: "Teď se neuspí.",
    resting: "Teď se může uspat.",
    lid: "Zavřením víka se notebook uspí i tak.",
    notHere:
      "Helpovi tu běží v kontejneru, takže uspání počítače nezabrání. Nastavte režim spánku na počítači, kde kontejner běží.",
    failed: "Nastavení se nepodařilo změnit. Zkuste to znovu.",
  },
  health: {
    title: "Stav systému",
    logs: "Logy",
    logsLine: "Co si při práci zapsal Hermes a tento server",
    hermesLogs: "Co si Hermes zapsal na tomto počítači",
    issues: "Problémy v nastavení",
    issuesNone: "Hermes na tomto počítači nenašel v nastavení žádného Bota nic špatně.",
    issuesCount_one: "{{count}} problém",
    issuesCount_few: "{{count}} problémy",
    issuesCount_many: "{{count}} problému",
    issuesCount_other: "{{count}} problémů",
    issuesFailed: "Problémy v nastavení se nepodařilo načíst.",
    codex:
      "S modely OpenAI za tohoto Bota neodpovídá Hermes, ale Codex. To Helpovi nepodporuje: Bot tam nemá přístup ke své paměti ani k nástrojům Helpovi.",
    codexLeave: "Používat Hermes",
    codexLeaveFor: "Používat Hermes: {{name}}",
    codexLeft: "{{name}} bude od příští odpovědi používat Hermes",
    codexFailed: "Změna se nepodařila. Zkuste to znovu.",
    error: "Chyba",
    warning: "Varování",
    audit: "Kontrola zabezpečení",
    auditRun: "Zkontrolovat teď",
    auditRunning: "Kontrola balíčků, na kterých Hermes běží…",
    auditNever: "Zatím nezkontrolováno",
    auditClean_one: "{{count}} balíček, žádná známá zranitelnost",
    auditClean_few: "{{count}} balíčky, žádná známá zranitelnost",
    auditClean_many: "{{count}} balíčku, žádná známá zranitelnost",
    auditClean_other: "{{count}} balíčků, žádná známá zranitelnost",
    auditFound_one: "{{count}} známá zranitelnost, zkontrolováno balíčků: {{components}}",
    auditFound_few: "{{count}} známé zranitelnosti, zkontrolováno balíčků: {{components}}",
    auditFound_many: "{{count}} známé zranitelnosti, zkontrolováno balíčků: {{components}}",
    auditFound_other: "{{count}} známých zranitelností, zkontrolováno balíčků: {{components}}",
    auditAt: "Zkontrolováno: {{day}}, {{time}}",
    auditFailed: "Kontrola se nedokončila. Hermes hlásí:",
    auditStartFailed: "Kontrolu se nepodařilo spustit. Zkuste to znovu.",
    auditPrivacy:
      "Hermes zkontroluje balíčky, které na tomto počítači používá on sám, jeho pluginy a propojení výchozího Bota. Do veřejné databáze zranitelností OSV.dev pošle jen názvy a verze balíčků.",
    fixedIn: "Opraveno ve verzi: {{versions}}",
    noFix: "Opravená verze zatím není",
    severity: {
      critical: "Kritická",
      high: "Vysoká",
      moderate: "Střední",
      low: "Nízká",
      unknown: "Neurčená",
    },
  },
  problems: {
    what: {
      value: "Nastavení „{{setting}}“ má hodnotu, kterou Hermes neumí použít: {{now}}.",
      hidden: "Nastavení „{{setting}}“ má hodnotu, kterou Hermes neumí použít.",
      timezone:
        "Časové pásmo tohoto Bota, „{{now}}“, neexistuje, takže jeho hodiny a rutiny používají čas serveru.",
      list: "Nastavení „{{setting}}“ obsahuje seznam jako prostý text, takže ho Hermes ignoruje: {{now}}",
      misplaced: "Nastavení „{{setting}}“ je na místě, kde ho Hermes nečte.",
      twice: "Nastavení „{{setting}}“ je tam dvakrát a Hermes čte jen jedno z nich.",
      differs:
        "Nastavení „{{setting}}“ má dvě různé hodnoty: {{next}}, kterou používá model tohoto Bota, a {{now}}, kterou Hermes nečte.",
      servers: "V seznamu serverů s modely, které může tento Bot používat, je chyba.",
      backup:
        "Záložní model tohoto Bota není správně nastavený, takže nemusí zaskočit, když hlavní model selže.",
      unreadable: "Nastavení tohoto Bota nejde přečíst, takže nemusí odpovídat.",
      other: "Něco v nastavení tohoto Bota není v pořádku.",
    },
    repair: {
      usual: "„Opravit“ vrátí vlastní hodnotu Hermesu: {{next}}.",
      cleared: "„Opravit“ tuto hodnotu odstraní a Hermes pojede bez ní.",
      timezone: "„Opravit“ ji odstraní a Bot si nechá časové pásmo serveru.",
      list: "„Opravit“ změní text na seznam, který obsahuje, a od té doby platí: {{next}}",
      twice: "„Opravit“ smaže tu, kterou Hermes nečte. Nic jiného se nezmění.",
    },
    fix: "Opravit",
    fixFor: "Opravit toto nastavení: {{name}}",
    fixed: "{{name}}: nastavení je opravené",
    stays: "Hermes v nastavení ({{name}}) tento problém pořád nachází",
    fixFailed: "Nepodařilo se to opravit. Zkuste to znovu.",
    undoFailed: "Starou hodnotu se nepodařilo vrátit. Zkuste to znovu.",
    ask: "Ať to opraví Bot",
    askFor: "Nechat toto nastavení ({{name}}) opravit Botem",
    mainOut:
      "Hlavního Bota {{bot}} teď nejde požádat. Opravte propojení serveru s Hermesem a zkuste to znovu.",
    details: "Podrobnosti",
    message:
      "Hermes našel problém v nastavení Bota {{name}}. Oprav ho prosím: nejdřív se na nastavení podívej, změň ho akcí pro nastavení, ať to můžu vrátit zpět, a potom ověř, že je problém pryč. Když ho měnit nesmíš, nebo se dvě hodnoty liší a nepoznáš, která je správná, nic neměň a napiš mi jednoduše, co udělat. Hermes hlásí:",
  },
  logs: {
    title: "Logy",
    intro:
      "Poslední řádky, nejnovější na konci. Může v nich být, co Bot četl nebo psal, proto je vidíte jen vy.",
    source: "Log",
    bot: "Bot",
    level: "Úroveň",
    search: "Hledat",
    searchHint: "Zobrazí jen řádky, které obsahují tato slova.",
    refresh: "Načíst znovu",
    sources: {
      errors: "Chyby",
      agent: "Práce Botů",
      gateway: "Brána",
      mcp: "Propojení",
      update: "Aktualizace Hermesu",
      server: "Server Helpovi",
    },
    levels: {
      all: "Vše",
      info: "Informace",
      warning: "Varování",
      error: "Chyby",
    },
    lines: "Řádky logu",
    empty: "Žádný řádek neodpovídá.",
    noServerLog:
      "Tento server tu není nainstalovaný jako služba, takže log najdete tam, odkud byl Helpovi spuštěn.",
    failed: "Log se nepodařilo načíst.",
  },
  server: {
    title: "Server",
    intro: "V jakém stavu je Hermes na tomto počítači.",
    status: "Stav",
    healthy: "Funguje správně",
    degraded: "Vyžaduje pozornost",
    hermes: "Hermes",
    plugin: "Plugin Helpovi",
    pluginOff: "Vypnuto",
    pluginStopped:
      "Dokud plugin nebude zapnutý, funkce pracovního prostoru zůstanou skryté. Plugin helpovi v Hermesu zapne {{name}}, stačí o to požádat v chatu.",
    background: "Chatovací aplikace a rutiny",
    running: "Běží",
    stopped: "Zastaveno",
    backgroundStopped:
      "Rutiny a chatovací aplikace čekají, až to znovu poběží. Spustí to {{name}}, stačí o to požádat v chatu.",
    storage: "Úložiště",
    storageOk: "V pořádku",
    storageDegraded: "Vyžaduje pozornost",
    unknown: "Neznámý stav",
    apps: "Chatovací aplikace",
    appsCount: "Připojeno: {{connected}} z {{configured}}",
    memory: "Paměť RAM",
    disk: "Disk",
    free: "Volno: {{free}} z {{total}}",
    memoryElevated: "Paměti RAM ubývá. Boti se můžou zpomalit.",
    memoryCritical: "Paměť RAM je skoro plná. Dokud se část neuvolní, Hermes se může zastavit.",
    diskElevated: "Na disku dochází místo.",
    diskCritical: "Disk je skoro plný. Dokud se neuvolní místo, nová práce se nemusí uložit.",
    data: "Kam Hermes ukládá data",
    dataLine: "Tady má Hermes chaty, paměť, rutiny a nástěnku úkolů z tohoto počítače.",
    update: "Aktualizace Hermesu",
    checking: "Kontrola…",
    upToDate: "Aktuální",
    updateAvailable: "Je k dispozici novější Hermes",
    behind_one: "Chybí {{count}} změna",
    behind_few: "Chybí {{count}} změny",
    behind_many: "Chybí {{count}} změny",
    behind_other: "Chybí {{count}} změn",
    updateUnknown: "Aktualizace teď nejde zkontrolovat.",
  },
  workspaces: {
    title: "Další pracovní prostory na tomto serveru",
    refresh: "Načíst pracovní prostory znovu",
    loadFailed: "Seznam pracovních prostorů se nepodařilo načíst. Zkuste ho načíst znovu.",
    empty: "Na tomto serveru je jen tento pracovní prostor.",
    name: "Název nového pracovního prostoru",
    hint: "Každý pracovní prostor má vlastní účty, Boty a soubory.",
    invalid: "Zadejte název dlouhý 1 až 80 znaků.",
    create: "Vytvořit pracovní prostor",
    making:
      "Může to trvat asi minutu, pak se prostor otevře sám. Když tuto stránku opustíš, příprava pokračuje a prostor můžeš otevřít v Nastavení.",
    steps: {
      hermes: "Vlastní místo v Hermesu",
      plugin: "Spojení mezi Hermesem a Helpovi",
      start: "Databáze a první spuštění",
    },
    createFailed:
      "Není jisté, jestli se nový pracovní prostor vytvořil. Než to zkusíte znovu, podívejte se do seznamu.",
    open: "Otevřít",
    openNamed: "Otevřít {{name}}",
    openFailed: "Pracovní prostor se nepodařilo otevřít. Zkuste to znovu.",
    unavailable: "Není k dispozici. Načtěte seznam znovu a uvidíte, jestli se to změnilo.",
  },
  machines: {
    title: "Počítače s Hermesem",
    primary: "Tento server",
    unnamed: "Počítač {{id}}",
    add: "Spárovat další počítač",
    empty: "Zatím žádné spárované počítače.",
    refresh: "Načíst počítače znovu",
    loadFailed: "Počítače připojené k tomuto pracovnímu prostoru se nepodařilo načíst.",
    state: {
      online: "Online",
      pending: "Čeká na kontrolu",
      offline: "Offline",
      paused: "Pozastaveno",
      unpaired: "Čeká na spárování",
    },
    pending:
      "Práce začne, až Helpovi zkontroluje pravidla pracovního prostoru, rozpočty, pluginy a přístup k souborům.",
    paused: "Když počítač znovu připojíte, bude mít k pracovnímu prostoru zase přístup.",
    unpaired: "Pokud chcete tento počítač znovu připojit, vytvořte nový párovací kód.",
    address: "Adresa počítače",
    version: "Verze Hermesu",
    identity: "ID instalace Hermesu",
    seen: "Naposledy připojeno",
    never: "Nikdy",
    capabilities: "Nahlášené funkce",
    pluginFailed: "Plugin Helpovi se nepodařilo zkontrolovat.",
    noModules: "Žádné moduly",
    roster: "Seznam Botů",
    busyInput: "Zprávy, když Bot pracuje",
    none: "Žádné",
    name: "Název počítače",
    invalid:
      "Zadejte 1 až 64 znaků. Můžete použít písmena, číslice, mezery, tečky, podtržítka, spojovníky a závorky.",
    create: "Získat párovací kód",
    pairHelp:
      "Na druhém počítači otevřete instalátor doprovodné aplikace. Zadejte adresu HTTPS svého pracovního prostoru a tento jednorázový kód.",
    expires: "Kód platí do {{time}} a zmizí, jakmile toto okno zavřete.",
    expired: "Kód vypršel. Zavřete toto okno a požádejte o nový.",
    pairFailed: "Kód se nepodařilo získat. Než to zkusíte znovu, podívejte se do seznamu počítačů.",
    rename: "Přejmenovat",
    save: "Uložit název",
    test: "Vyzkoušet připojení",
    testing: "Zkouška připojení…",
    testOk: "Počítač odpověděl.",
    testFailed:
      "Počítač neodpověděl. Zkontrolujte, jestli běží doprovodná aplikace, a zkuste to znovu.",
    disconnect: "Pozastavit připojení",
    reconnect: "Znovu připojit",
    rotate: "Vyměnit párovací klíč",
    recoveryId: "ID počítače pro obnovení ze zálohy",
    rotateWarning:
      "Jakmile kód vytvoříte, současný klíč přestane platit. Počítač se znovu připojí, až ho spárujete.",
    revoke: "Zrušit přístup",
    revokeWarning:
      "Počítač natrvalo ztratí přístup k tomuto pracovnímu prostoru. Tuto akci nejde vrátit zpět. Data na něm zůstanou.",
    saving: "Ukládání změn…",
    failed:
      "Není jisté, jestli se změna uložila. Než to zkusíte znovu, načtěte si aktuální seznam počítačů.",
  },
  maintenanceRisk:
    "Údržba může přerušit práci i tady: {{names}}. Počítače, které jsou offline, znovu připojte. Ty, které sdílejí Hermes, aktualizujte nebo opravte společně.",
  unknownMachine: "neznámý počítač",
  updates: {
    title: "Aktualizace Helpovi",
    notSetUp: "Tato verze nemá nastavené automatické aktualizace. Nové verze sama nevyhledává.",
    neverChecked: "Zatím nezkontrolováno",
    checked: "Aktuální verze. Poslední kontrola: {{time}}.",
    checkedWaiting: "Poslední kontrola: {{time}}",
    check: "Zkontrolovat teď",
    checking: "Vyhledávání aktualizací…",
    checkFailed: "Aktualizace se nepodařilo zkontrolovat. Zkuste to znovu.",
    loadFailed: "Aktualizace Helpovi se nepodařilo načíst.",
    problem: {
      unreachable: "Při poslední kontrole nepřišla odpověď. Helpovi to zkusí znovu asi do hodiny.",
      refused:
        "Poslední kontrola našla něco, co tvůrci Helpovi nepodepsali. Helpovi to nepoužil a dál běží tato verze.",
      tooNew:
        "Vyšla nová verze, kterou tato neumí přečíst. Spusťte na serveru helpovi update, nebo nainstalujte nejnovější aplikaci pro počítač.",
      older: "Poslední kontrola našla starší verzi, než jakou už Helpovi viděl. Nepoužil ji.",
    },
    quiet: {
      unreached:
        "Helpovi se už dva týdny nespojil se svou aktualizační adresou, takže mu můžou chybět bezpečnostní aktualizace. Zkontrolujte připojení serveru k internetu.",
      old: "Helpovi už měsíce nenašel nic nového. Pokud víte o novější verzi, tento server se k ní možná nedostane.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Naléhavá bezpečnostní aktualizace",
      security: "Bezpečnostní aktualizace",
      ordinary: "Nová verze",
    },
    when: "Nainstaluje se sama, až vaši Boti dokončí rozdělanou práci. Nejdřív: {{from}}. Nejpozději: {{latest}}.",
    whenQuiet:
      "Nainstaluje se sama, až Helpovi nebude nikdo používat a vaši Boti dokončí rozdělanou práci. Nejdřív: {{from}}. Nejpozději: {{latest}}.",
    postponed: "Odloženo do: {{from}}. Potom se nainstaluje sama. Nejpozději: {{latest}}.",
    hold: {
      hermes:
        "Potřebuje Hermes {{hermes}} nebo novější. Nejdřív níže aktualizujte Hermes. Jeho aktualizaci nejde vrátit zpět, proto ji Helpovi sám nespustí.",
      shared:
        "Stejný Hermes používá na tomto počítači ještě jiný Helpovi, proto se aktualizace nenainstaluje sama. Vyberte vhodnou chvíli a nainstalujte ji tady.",
      off: "Automatická instalace je vypnutá, takže aktualizace čeká na vás.",
      takenBack: "Někdo se vrátil k předchozí verzi, proto se tato nenainstaluje sama.",
      failed: "Instalace několikrát selhala, proto se už sama nespustí.",
    },
    way: {
      container:
        "Tento Helpovi běží z obrazu Dockeru. Před aktualizací vytvořte zálohu a stáhněte ji, nebo ji zkopírujte do úložiště S3. Potom aktualizujte obraz tam, kde ho provozujete.",
      noService:
        "Tento server neběží jako služba na pozadí, takže se neumí sám restartovat. Nové verze získáte, když na něm spustíte helpovi update.",
      development: "Toto je vývojová kopie. Nové verze dostává spolu s kódem.",
      workspace:
        "O aktualizace všech pracovních prostorů na tomto serveru se stará ten první. Uvidíte je v jeho nastavení.",
    },
    backUpFirst: "Přejít na zálohy",
    notes: "Co se změní",
    install: "Nainstalovat teď",
    postpone: "Odložit o den",
    installHint:
      "Během instalace nebude Helpovi minutu nebo dvě dostupný. Boti budou pracovat dál.",
    failedAction: "Nepodařilo se to. Stránka teď ukazuje aktuální stav.",
    running: {
      starting: "Instalace Helpovi {{version}}. Připravování…",
      downloading: "Instalace Helpovi {{version}}. Stahování…",
      checking: "Instalace Helpovi {{version}}. Kontrola staženého souboru…",
      installing: "Instalace Helpovi {{version}}. Helpovi nebude minutu nebo dvě dostupný…",
    },
    lastDone: "Poslední instalace: Helpovi {{version}}, {{time}}.",
    lastFailed: "Helpovi {{version}} se nepodařilo nainstalovat ({{time}}). {{why}}",
    why: {
      busy: "Právě probíhalo zálohování nebo jiná změna. Helpovi to zkusí znovu.",
      download: "Stahování se nedokončilo.",
      refused: "Stažený soubor nebyl podepsaný tvůrci Helpovi, takže se nepoužil.",
      hermes: "Hermes je starší, než je potřeba.",
      update: "Dál běží předchozí verze.",
      interrupted: "Instalace se přerušila a dál běží předchozí verze.",
    },
    automatic: "Instalovat aktualizace automaticky",
    automaticHint:
      "Helpovi si nové verze připraví na pozadí a přejde na ně, když ho nikdo nepoužívá. Před bezpečnostní aktualizací i po ní dostanete zprávu.",
    automaticFailed: "Změnu se nepodařilo uložit. Zkuste to znovu.",
    tell: {
      willTitle: "Helpovi {{version}} opravuje bezpečnostní problém",
      willBody:
        "Nainstaluje se sám, až vaši Boti dokončí rozdělanou práci. Nejdřív: {{from}}. Nejpozději: {{latest}}. Odložit to můžete v Nastavení > Server.\n\n{{notes}}",
      newTitle: "Vyšel Helpovi {{version}}",
      newBody: "Nainstalujte ho v Nastavení > Server, až se vám to bude hodit.\n\n{{notes}}",
      needsTitle: "Helpovi {{version}} opravuje bezpečnostní problém a čeká na vás",
      needs: {
        hermes:
          "Potřebuje Hermes {{hermes}} nebo novější. Aktualizaci Hermesu nejde vrátit zpět. V Nastavení > Server proto nejdřív aktualizujte Hermes a pak tam nainstalujte Helpovi.",
        shared:
          "Stejný Hermes používá na tomto počítači ještě jiný Helpovi, proto se aktualizace nenainstaluje sama. Vyberte vhodnou chvíli a nainstalujte ji v Nastavení > Server.",
        off: "Automatická instalace je vypnutá. Nainstalujte ho v Nastavení > Server.",
        container:
          "Tento Helpovi běží z obrazu Dockeru. Nejdřív v Nastavení, Zálohy, vytvořte zálohu a stáhněte ji. Potom aktualizujte obraz tam, kde ho provozujete.",
        noService: "Nainstalujete ho tak, že na serveru spustíte helpovi update.",
      },
      doneTitle: "Helpovi {{version}} je nainstalovaný",
      doneBody: "Nahradil verzi {{from}}. Všechno zase běží.",
      failedTitle: "Helpovi {{version}} se nepodařilo nainstalovat",
      failedBody:
        "Dál běží verze {{from}} a Helpovi už to sám znovu nezkusí. Co se stalo, najdete v Nastavení > Server.",
      failedAgain:
        "Dál běží verze {{from}}. Helpovi to sám zkusí znovu. Co se stalo, najdete v Nastavení > Server.",
      quietTitle: "Helpovi můžou chybět aktualizace",
      quietBody:
        "Tento server už dlouho nedostal žádnou novou zprávu o aktualizacích. Proč, zjistíte v Nastavení > Server.",
    },
  },
  hermesCheck: {
    works: "Zkontrolováno: zpráva i rutina fungují",
    chats: "Zkontrolováno: rutina funguje, zpráva ne",
    routines: "Zkontrolováno: zpráva funguje, rutina ne",
    chatsAndRoutines: "Zkontrolováno: zpráva ani rutina nefungují",
    waiting: "Zpráva a rutina se brzy vyzkoušejí",
    running: "Zkouší se zpráva a rutina…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}, zkontrolováno: {{when}}",
    messageSaid: "Hermes ke zprávě hlásí: {{reason}}",
    routineSaid: "Hermes k rutině hlásí: {{reason}}",
    next: "Práce, kterou to zastavuje, čeká. Na stránce „Pro vás“ to můžete zkontrolovat znovu.",
    cost: "Po každé aktualizaci Hermesu dostane váš hlavní Bot jednu krátkou zprávu a spustí jednu rutinu, která nic neposílá. Každá stojí jako jedno malé kolo.",
  },
  hermesUpdate: {
    start: "Aktualizovat",
    startUntested: "Přesto aktualizovat",
    untested: "Vyšel Hermes {{version}}, s tímto Helpovi zatím nevyzkoušený",
    untestedAny: "Vyšel novější Hermes, s tímto Helpovi zatím nevyzkoušený",
    untestedHint:
      "Vyzkoušenou verzi přinese aktualizace Helpovi. Když Hermes aktualizujete teď, některé části Helpovi můžou přestat fungovat a Helpovi ho na starší verzi vrátit neumí.",
    ahead: "Hermes {{version}} je novější než verze vyzkoušené s tímto Helpovi",
    aheadFine:
      "Všechno, co Helpovi z Hermesu používá, tam pořád je. Jestli se Hermes začal chovat jinak, tu ale neuvidíte.",
    aheadUnknown:
      "Nepodařilo se zkontrolovat, jestli v Hermesu pořád je všechno, co z něj Helpovi používá.",
    aheadAffected:
      "Tyto části možná nebudou fungovat, dokud neaktualizujete Helpovi: {{parts}}. Hermes už nenabízí něco, co používají.",
    part: {
      connection: "propojení s Hermesem",
      plugin: "plugin Helpovi v Hermesu",
      chat: "chat",
      bots: "Boti",
      groups: "skupiny",
      models: "modely a účty",
      connections: "propojení",
      passwords: "hesla a klíče",
      abilities: "schopnosti",
      tasks: "úkoly",
      routines: "rutiny",
      memory: "paměť",
      files: "soubory",
      messaging: "chatovací aplikace",
      computer: "počítač Botů",
      voice: "hlas",
      apps: "aplikace",
      settings: "nastavení serveru",
    },
    starting: "Spouštění aktualizace…",
    waiting: "Než aktualizace začne, dokončí svou práci: {{names}}. Do té doby Hermes nic nezmění.",
    waitingAnyone: "Čeká se na dokončení rozdělané práce. Do té doby Hermes nic nezmění.",
    waitLeft_one:
      "Pokud bude práce trvat déle než {{count}} minutu, aktualizace skončí a nic se nezmění.",
    waitLeft_few:
      "Pokud bude práce trvat déle než {{count}} minuty, aktualizace skončí a nic se nezmění.",
    waitLeft_many:
      "Pokud bude práce trvat déle než {{count}} minuty, aktualizace skončí a nic se nezmění.",
    waitLeft_other:
      "Pokud bude práce trvat déle než {{count}} minut, aktualizace skončí a nic se nezmění.",
    stopWork: "Zastavit práci a aktualizovat teď",
    cancel: "Zrušit aktualizaci",
    cancelling: "Rušení aktualizace…",
    updating: "Aktualizace Hermesu…",
    fitting: "Hermes je aktualizovaný. Helpovi se na něj připravuje…",
    steps: "Kroky Hermesu",
    passed: "Tato možnost už není k dispozici.",
    restarting: "Nový Hermes je nainstalovaný. Helpovi se restartuje, aby ho začal používat…",
    restartingVersion:
      "Hermes {{version}} je nainstalovaný. Helpovi se restartuje, aby ho začal používat…",
    done: "Nový Hermes je připravený a vaši Boti jsou zase k dispozici.",
    doneVersion: "Hermes {{version}} je připravený a vaši Boti jsou zase k dispozici.",
    note: "Jednu věc nechal Hermes na vás:",
    notReached: "Hermes je aktualizovaný, ale zatím neodpovídá. Pomůže oprava propojení.",
    failed:
      "Aktualizace se nedokončila. Pokud některý Bot neodpovídá, opravte propojení s Hermesem.",
    refused: "Hermes aktualizaci nespustil.",
    lost: "Helpovi ztratil o aktualizaci přehled. Podívejte se znovu za chvíli, a pokud některý Bot neodpovídá, opravte propojení s Hermesem.",
    cancelled: "Aktualizace zrušena. Nic se nezměnilo.",
    notInstalled:
      "Tento server neběží z instalace, kterou by Helpovi uměl aktualizovat. Hermes se aktualizuje tam, kde byl nainstalován.",
    elsewhere:
      "Tento Hermes se neaktualizuje odsud, ale spolu s tím, v čem běží, například s obrazem kontejneru.",
    hermesSays: "Co hlásí Hermes",
  },
  whatsNew: {
    title: "Co je nového",
    heading: "Novinky v Helpovi {{version}}",
    intro: "Helpovi se aktualizoval. Podívejte se, co je v něm nového.",
    row: "Co je nového",
    rowHint: "Co přinesla tato verze Helpovi",
    done: "Rozumím",
    open: "Otevřít",
    notes: {
      restingFaces: {
        title: "Méně práce pro váš telefon",
        body: "Tvář Bota teď odpočívá, když se nic neděje, takže aplikace v telefonu při otevřeném chatu méně pracuje.",
      },
      appLockTime: {
        title: "Zvolte, kdy se aplikace v telefonu zamkne",
        body: "Se zapnutým zámkem aplikace se vás Helpovi po krátkém pohledu do jiné aplikace už neptá, kdo jste. Sami volíte, jak dlouho můžete být pryč.",
      },
      accessAtHome: {
        title: "Bezpečnější změna vzdáleného přístupu",
        body: "Teď se mění jen na počítači, kde Helpovi běží, takže si nikdo omylem neodpojí vlastní telefon.",
      },
      quietUpdates: {
        title: "Aktualizace se instalují samy",
        body: "Nové verze se teď instalují, když Helpovi nikdo nepoužívá a žádný Bot nepracuje. Nemusíte nic dělat. Vlastník to může vypnout.",
      },
      worksLocally: {
        title: "Bez výpadků na počítači, kde Helpovi běží",
        body: "Aplikace na tomto počítači už nepotřebuje vnější připojení. V prohlížeči tam stejnou stránku otevřete bez něj, jedním kliknutím.",
      },
      everyDevice: {
        title: "Oznámení na všech vašich zařízeních",
        body: "Telefon, prohlížeče i aplikace pro počítač teď dostávají stejné novinky najednou. Když se oznámení nepodaří doručit, Helpovi to zkusí znovu.",
      },
      findSettings: {
        title: "Najděte jakékoli nastavení",
        body: "Nastavení jsou ve třech skupinách a hledání nad nimi otevře to, které chcete, přímo na jeho místě.",
      },
      keptForms: {
        title: "Rozepsaný text nezmizí",
        body: "Zavřete nový úkol, rutinu nebo komentář v půlce a po návratu tam budou, dokud je aplikace otevřená.",
      },
      openSource: {
        title: "Helpovi má otevřený zdrojový kód",
        body: "Helpovi má teď licenci Apache 2.0, takže ho můžete používat, měnit a sdílet, i ve své firmě.",
      },
      remoteBack: {
        title: "Vzdálený přístup se obnoví sám",
        body: "Když se spojení, přes které se Helpovi otevírá odjinud, zastaví, samo se znovu spustí. Obnoví ho i oprava.",
      },
      assistantsDoAll: {
        title: "Váš AI asistent tu zvládne všechno co vy",
        body: "ChatGPT, Claude a další propojení asistenti teď vědí, jak se tu pracuje, a zvládnou totéž co vy, včetně souborů a nastavení.",
      },
      loginsFile: {
        title: "Přidejte mnoho přihlášení najednou",
        body: "Exportujte hesla z prohlížeče a vyberte soubor na stránce „Hesla“ daného Bota. Které přihlašovací údaje Bot dostane, určíte vy.",
      },
      fasterChat: {
        title: "V chatu to jde rychleji",
        body: "Na otázku Bota odpovězte číslem vybrané možnosti, dřívější zprávy vyvolejte šipkou nahoru a odpověď ukončete tím, že napíšete „stop“.",
      },
      lastDay: {
        title: "Rutiny můžou samy skončit",
        body: "Nastavte rutině poslední den a potom se už nespustí.",
      },
      safeReturn: {
        title: "Starší zálohy fungují a návrat je bezpečnější",
        body: "Helpovi teď obnoví i zálohy z dřívější verze a návrat k předchozí verzi může vrátit také vaše uložená data.",
      },
      updateReady: {
        title: "Aktualizace se připravují na pozadí",
        body: "Od příští aktualizace bude Helpovi novou verzi stahovat a kontrolovat ještě předtím, než ji nainstalujete, takže se čekání zkrátí.",
      },
      ownModel: {
        title: "Hlavní Bot si nechá svůj model",
        body: "Když hlavnímu Botovi vyberete model, zůstane u něj, i když změníte výchozí model ostatních Botů.",
      },
      saferConnections: {
        title: "Bezpečnostní chyba je opravená",
        body: "Kvůli této chybě by někdo z internetu mohl Helpovi zastavit. Tato verze ji odstraňuje a vy nemusíte nic dělat.",
      },
      oneYes: {
        title: "Jeden souhlas pro veškerou práci",
        body: "S plným přístupem pro pracovní prostor posílají Boti zprávy, mění záznamy a nakupují do vašeho limitu bez dalšího ptaní. Udělíte ho jednou v provozních zásadách.",
      },
      findsAndSettles: {
        title: "Hlavní Bot se postará o to, co najde",
        body: "S plným přístupem třikrát denně projde vaše propojené účty, vyřídí, co je potřeba, a řekne vám to v chatu.",
      },
      untilDone: {
        title: "Boti pokračují, dokud není hotovo",
        body: "U práce o více krocích Bot sám pokračuje, dokud není všechno hotové. Už nemusíte psát „pokračuj“.",
      },
      wholeLists: {
        title: "Dlouhé seznamy najednou",
        body: "Bot umí pro každý řádek dlouhého seznamu něco zodpovědět, změnit nebo napsat a žádný řádek nedělá dvakrát.",
      },
      outsideAssistants: {
        title: "Helpovi z ChatGPT nebo Claude",
        body: "Připojte AI asistenta, kterého už používáte. Pracuje tu s vašimi oprávněními a kdykoli ho můžete odpojit.",
      },
      freshChat: {
        title: "Chat načisto",
        body: "Napište /new a dřívější zprávy necháte za sebou. Pořád je můžete číst a Bot si nechá paměť, pravidla a dovednosti.",
      },
      workspaceComputers: {
        title: "Boti pracují jen na počítačích pracovního prostoru",
        body: "Počítače, na kterých běží Helpovi, využívají naplno a na vašem telefonu ani počítači nikdy nepracují. Z nich píšete a sledujete výsledky.",
      },
      mainBotEquips: {
        title: "Hlavní Bot vybavuje ostatní Boty",
        body: "Nástroje a oprávnění, které k práci potřebují, jim dává bez ptaní a pak vám to sdělí. Chcete-li rozhodovat sami, snižte na stránce hlavního Bota, jak moc rozhoduje sám.",
      },
      botPlugins: {
        title: "Najděte Botům pluginy",
        body: "Prohlédněte si nové nástroje na jedné stránce a dejte je všem Botům, nebo jen vybraným.",
      },
      routineSkill: {
        title: "Rutiny se řídí sepsanými kroky",
        body: "Bot si může sepsat, jak se opakovaná práce dělá a kontroluje. Každé spuštění se tím řídí a podle toho se kontroluje výsledek.",
      },
      workAsApp: {
        title: "Aplikace pro práci, která pokračuje",
        body: "Pro objednávky, produkty nebo zákazníky, které Bot sleduje týdny, může postavit aplikaci s jejich historií. Zpočátku ji vidíte jen vy.",
      },
      betterWay: {
        title: "Boti si všimnou, že se točí v kruhu",
        body: "Při dlouhé práci se Bot zastaví a zeptá se sám sebe, jestli to nejde lépe.",
      },
      shorterRules: {
        title: "Pravidla zůstávají krátká",
        body: "Když je zapnutá paměť, Bot pro paměť v noci zkracuje společná pravidla. Historie změn uchovává všechna dřívější znění.",
      },
      newName: {
        title: "Novogent se teď jmenuje Helpovi",
        body: "Změnil se jen název. Vaši Boti, chaty, soubory i nastavení jsou stejné. V telefonu nainstalujte aplikaci Helpovi a znovu se přihlaste.",
      },
      botsAfterRestart: {
        title: "Boti se po restartu vrátí",
        body: "Restart nebo systémová aktualizace počítače mohly odříznout všechny Boty. Vaši Boti teď zůstávají připojení.",
      },
      nextStep: {
        title: "Zaostávající cíl dostane další krok",
        body: "Bot, který za cíl odpovídá, hledá práci, která ho posune, nebo se zeptá vás. Cíl můžete kdykoli převzít.",
      },
      secondLook: {
        title: "Důležitou práci zkontroluje ještě někdo",
        body: "Čísla, podle kterých se lidé rozhodují, a poštu, která odchází z firmy, zkontroluje před dokončením úkolu jiný Bot. Kontrolu můžete z úkolu odebrat.",
      },
      leftToBot: {
        title: "Konec stále stejné otázky",
        body: "Po pěti prostých „ano“ na jeden druh otázky stránka „Pro vás“ nabídne, že ji na 90 dní přenechá Botovi.",
      },
      undoInChat: {
        title: "Vrácení změny souboru přímo v chatu",
        body: "Vrácení zpět je teď vedle odpovědi, která změnila soubor nebo stránku.",
      },
      asksLess: {
        title: "Podívejte se, jestli se vás Boti ptají méně",
        body: "Týden po týdnu uvidíte, kolik otázek Bot položil a kolik jeho práce se vrátilo k úpravě.",
      },
      phoneCatchesUp: {
        title: "Aplikace v telefonu umí víc",
        body: "Plánujte karty, spouštějte rutiny podle událostí, spravujte lidi, poštu a paměť a komentujte soubory z telefonu.",
      },
      ownersRead: {
        title: "Vlastníci si můžou přečíst každý chat",
        body: "Vlastník si může otevřít, co lidé píšou Botům a ve skupinách, ale jen číst. Členové dál vidí jen vlastní chaty a ty, které s nimi někdo sdílí.",
      },
      quietTopics: {
        title: "Tichá témata se sama uklidí",
        body: "Téma, do kterého 30 dní nikdo nenapsal, se přesune do archivu. Připnutá témata a ta s otevřenou prací zůstávají. Napište do archivovaného a je zpátky.",
      },
      botMail: {
        title: "Přeposílejte poštu Botovi",
        body: "Vlastník propojí schránku s Botem na jeho stránce. Potom mu přepošlete, na čem má pracovat. Adresy, ze kterých píšete, jednou potvrďte.",
      },
      meetingNotes: {
        title: "Nechte Bota dělat zápisky z hovoru",
        body: "Pošlete Bota na hovor v Google Meet z jeho stránky. Potom si přečtete shrnutí a rozhodnutí a přidáte úkoly na nástěnku.",
      },
      fileVersions: {
        title: "Vraťte se k dřívějšímu souboru",
        body: "Když Bot předá soubor znovu, dřívější verze zůstanou. Otevřete soubor a porovnejte je, nebo některou vraťte.",
      },
      mailStyle: {
        title: "Boti umí psát e-maily jako vy",
        body: "Vyberte odeslané e-maily a vaši Boti se naučí, jak zdravíte, odpovídáte a loučíte se. Co z toho si nechají, rozhodnete vy.",
      },
      nameThings: {
        title: "Ukažte na téma, úkol nebo soubor pomocí @",
        body: "V chatu s Botem napište @ a vyberte, co myslíte. Bot pak čte přesně to.",
      },
      decideAlone: {
        title: "Vyberte, jak moc Boti rozhodují sami",
        body: "Nastavte „S vedením“, „Standardní“, nebo „Nezávislý“ pro celou firmu, tým nebo jednoho Bota. Zprávy Bota s vedením lidem zvenku na vás čekají jako koncepty.",
      },
      sendsOutside: {
        title: "Boti teď posílají zprávy lidem zvenku",
        body: "Když za prací stojí někdo z firmy, zpráva Bota odejde a zapíše se v Rozhodnutích. Práce, kterou začala zpráva zvenku, dál čeká jako koncept. Vlastník může v Provozních zásadách zadržet každou zprávu.",
      },
      peopleRights: {
        title: "Dejte lidem přesně to, co potřebují",
        body: "Vlastníci dosáhnou na každého Bota. Členovi jde zvlášť povolit vytvářet Boty, používat pracovní složku, nastavovat rozpočty nebo zvát lidi.",
      },
      freshData: {
        title: "Stará data už neproklouznou",
        body: "Uveďte data, na která vaše firma spoléhá, Bota, který je udržuje, a jak stará smějí být. Když zastarají, ten Bot dostane úkol je obnovit.",
      },
      routineChecked: {
        title: "Bot umí kontrolovat výsledky rutiny",
        body: "Vyberte Bota, který přečte každý výsledek rutiny a požádá o opravy. Po dvou opravách rozhodne člověk. Rutina, která selže, jde nadřízenému Botovi.",
      },
      signInCode: {
        title: "Kód po hesle",
        body: "V „Přihlášení a zabezpečení“ přidejte ověřovací aplikaci. Přihlášení heslem pak chce i její kód.",
      },
      ownLayout: {
        title: "Uspořádejte si chat po svém",
        body: "Skryjte oba boční panely, připněte chaty na začátek seznamu a vyberte, jak široké mají zprávy být. Vaše ostatní zařízení to převezmou.",
      },
      menuBarPanel: {
        title: "Vaši Boti v liště nabídek na Macu",
        body: "Ikona aplikace pro počítač v liště nabídek otevře panel s pracovními prostory, jejich Boty a rychlým chatem.",
      },
      makingBot: {
        title: "Sledujte, jak se nový Bot připravuje",
        body: "Když Hermes nastavuje nového Bota, jeho stránka ukazuje každý dokončený krok. Klidně odejděte, Bot vznikne i tak.",
      },
      languageLook: {
        title: "Váš jazyk a vzhled hned od začátku",
        body: "Kdo přijde poprvé, vybere si nejdřív jazyk a vzhled na svém zařízení. Předvolený je jazyk zařízení, a pokud chybí, angličtina.",
      },
      securityUpdates: {
        title: "Bezpečnostní aktualizace se instalují samy",
        body: "Helpovi si teď své bezpečnostní aktualizace instaluje sám a dá o tom vlastníkovi vědět. Kde to nejde, třeba v Dockeru, uvidí vlastník oznámení s tím, co má udělat. Automatickou instalaci může vypnout v Nastavení > Server.",
      },
      botsCall: {
        title: "Boti vám můžou zavolat",
        body: "Bot vám může v Helpovi zavolat, když ho o to požádáte nebo když jde o něco důležitého. Vyberete si, kteří Boti můžou volat a kdy.",
      },
      setupInChat: {
        title: "Nastavení v chatu s Botem",
        body: "Hlavní Bot provede vlastníka v chatu celým nastavením a s jeho souhlasem většinu věcí udělá sám.",
      },
      designedCards: {
        title: "Hezčí karty od vašich Botů",
        body: "Co Bot v odpovědi nakreslí, má teď vlastní kartu s okraji, písmy a ikonami. Boti vycházejí z patnácti hotových návrhů a dozvědí se, když se text špatně četl nebo se na kartu nevešel.",
      },
      cardsEverywhere: {
        title: "Nakreslené karty na nic nečekají",
        body: "Karta, kterou Bot nakreslí, už nečeká na písma ani styly z jiného webu. Zobrazí se i tehdy, když Helpovi otevřete na adrese bez https.",
      },
      repliesStay: {
        title: "Odpovědi zůstávají na místě",
        body: "Odpověď ani stránka, kterou z ní otevřete na celou obrazovku, se už nezavře a neproblikne, když hned po ní začne další odpověď Bota.",
      },
      onAMac: {
        title: "Vyzkoušeno na Macu",
        body: "Helpovi už běžel i na Macu s čipem Apple: aplikace pro počítač, server na pozadí, jeho aktualizace i Cloudflare Tunnel.",
      },
      pullToRefresh: {
        title: "Načtení stránky tažením na telefonu",
        body: "V aplikaci přidané na plochu telefonu potáhněte stránku shora dolů a načte se znovu v nejnovější verzi.",
      },
      pagesAfterUpdate: {
        title: "Stránky se po aktualizaci otevřou",
        body: "Stránka, která zůstala otevřená z doby před aktualizací, si sama načte novou verzi a neskončí chybou.",
      },
      memoryCap: {
        title: "Paměť funguje s více modely",
        body: "Paměť teď každý model žádá o odpověď způsobem, který očekává, takže si z konverzací dokážou odnést důležité věci i modely jako DeepSeek.",
      },
      notePlaces: {
        title: "Oznámení otevřou správné místo",
        body: "Oznámení o odpovědi Bota otevře chat přímo u ní, i v aplikaci přidané na plochu telefonu. Žádost o převzetí počítače otevře tuto žádost.",
      },
      memoryFormat: {
        title: "Paměť se učí s více modely",
        body: "Když model paměti odmítne formát odpovědi, který po něm paměť chce, odpoví teď i bez něj. Paměť si tak uchová, co se z konverzací dozví.",
      },
      liveChat: {
        title: "Odpovědi, které můžete sledovat",
        body: "Odpověď vidíte, už když ji Bot píše, i na telefonu. Upravená zpráva se zobrazí hned a text kroků Bota jde kopírovat.",
      },
      pauseAll: {
        title: "Pozastavit vše",
        body: "Jeden přepínač zastaví všechny Boty: rutiny a nová práce počkají, až někdo práci znovu spustí, a co už běží, se dokončí.",
      },
      forYou: {
        title: "„Pro vás“ jako seznam",
        body: "Co na vás čeká, je v jednom seznamu od nejnovějšího. Každá položka se otevře vedle něj, tam na ni odpovíte a můžete to i vrátit zpět.",
      },
      views: {
        title: "Zobrazení pro data Botů",
        body: "Boti můžou výsledky v odpovědích ukázat v uloženém zobrazení. Na stránce „Zobrazení“ si je prohlédnete nebo odeberete.",
      },
      calls: {
        title: "Hovory, které vás slyší živě",
        body: "Bot vás při hovoru poslouchá, už když mluvíte, odpovídá vaším jazykem a začne mluvit, ještě než je celá odpověď hotová.",
      },
      planBudget: {
        title: "Kolik zbývá z tarifu",
        body: "U Bota, který běží na tarifu, stránka „Rozpočet“ ukazuje, kolik z tarifu ještě zbývá.",
      },
      restoreBackup: {
        title: "Obnovení ze zálohy přímo v aplikaci",
        body: "Pracovní prostor obnovíte ze zálohy na stránce „Zálohy“. Umí to i Bot.",
      },
      usageHistory: {
        title: "Historie využití",
        body: "Kolik Boti stáli a kolik použili tokenů, podle služby, modelu a Bota, za 7, 30 nebo 90 dní.",
      },
      pageLinks: {
        title: "Odkazy na správnou stránku",
        body: "Když vás Bot odkáže na nějaké nastavení, odkaz otevře jeho stránku přímo v aplikaci. Samostatný odkaz se zobrazí jako karta.",
      },
      reviews: {
        title: "Posuďte návrhy Bota jeden po druhém",
        body: "Každou možnost, kterou máte posoudit, schvalte, upravte s poznámkou nebo přeskočte a pak vše odešlete najednou.",
      },
      tasksLine: {
        title: "Otevřené úkoly Bota nad chatem",
        body: "Řádek nad polem pro zprávu ukazuje, co má Bot ještě udělat. Každý úkol z něj jde rovnou otevřít.",
      },
      learning: {
        title: "Vyberte, jak se Bot učí",
        body: "Na stránce paměti Bota zapnete nebo vypnete samostatné učení, nebo nastavíte, ať se Bot nejdřív zeptá, než si něco zapamatuje.",
      },
      filePanel: {
        title: "Soubory se otevřou vedle chatu",
        body: "Soubor, který vám Bot předá, se otevře v postranním panelu, takže si ho přečtete a z konverzace neodejdete.",
      },
    },
  },
  about: {
    title: "O aplikaci",
    versionRow: "Verze",
    hermes: "Hermes",
    connection: "Připojení",
    connected: "Připojeno",
    notConnected: "Nepřipojeno",
    chats: "Kde jsou vaše chaty",
    chatsLine: "V Hermesu na tomto serveru.",
    license: "Licence",
    licenseLine:
      "Apache License 2.0. Helpovi je zdarma a s otevřeným zdrojovým kódem, i pro firmy.",
    diagnostics: "Stáhnout diagnostický soubor",
    diagnosticsPreparing: "Příprava…",
    diagnosticsFooter:
      "Verze a nastavení pro podporu. U klíčů je vidět jen to, jestli jsou nastavené. Diagnostický soubor neobsahuje zprávy, paměť ani vaše soubory a nikam se neposílá.",
    diagnosticsFailed: "Diagnostický soubor se nepodařilo připravit. Zkuste to znovu.",
  },
};
