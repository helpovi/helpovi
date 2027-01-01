import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "Nastavenia",
  loadError: "So serverom sa teraz nedá spojiť. Skontrolujte, či beží, a skúste to znova.",
  hermesOffline: "S Hermesom sa teraz nedá spojiť. Skontrolujte, či beží, a skúste to znova.",
  repair: {
    intro:
      "Oprava znova vyhľadá Hermes, aktualizuje jeho službu gateway a skontroluje pripojenie. Údaje pracovného priestoru sa nezmenia.",
    start: "Opraviť pripojenie",
    running: "Opravuje sa…",
    reason: "Odpoveď Hermesu",
    done: "Opravené. Helpovi má znova spojenie s Hermesom.",
    restarting: "Opravené. Helpovi sa reštartuje, aby sa oprava prejavila…",
    notDone: "Helpovi sa stále nevie spojiť s Hermesom. Dôvod nájdete v posledných krokoch vyššie.",
    failed: "Oprava sa zastavila skôr, než skončila. Skúste to znova.",
    notInstalled: "Tento server nebeží z inštalácie, ktorú by Helpovi vedel opraviť.",
  },
  readOnly: "Toto môže zmeniť iba vlastník.",
  mainBot: {
    fallback: "Váš hlavný Bot",
  },
  sections: {
    label: "Sekcie nastavení",
    setup: "Nastavenie",
    account: "Účet",
    company: "Pracovný priestor",
    models: "Modely",
    notifications: "Upozornenia",
    security: "Zabezpečenie",
    assistants: "AI asistenti",
    remoteAccess: "Vzdialený prístup",
    backups: "Zálohy",
    memory: "Pamäť",
    server: "Server",
    changes: "História zmien",
    deleted: "Odstránené",
    about: "Informácie",
  },
  groups: {
    you: "Vy",
    workspace: "Pracovný priestor a Boty",
    server: "Server a prístup",
  },
  search: {
    label: "Hľadať v nastaveniach",
    results: "Nájdené nastavenia",
    found_one: "Našlo sa {{count}} nastavenie",
    found_few: "Našli sa {{count}} nastavenia",
    found_many: "Našlo sa {{count}} nastavenia",
    found_other: "Našlo sa {{count}} nastavení",
    none: "Nenašlo sa žiadne nastavenie. Skúste iné slovo.",
    everywhere: "Hľadať v celom Helpovi",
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
    services_other: "{{count}} služieb",
    quiet: "Tiché hodiny {{start}} – {{end}}",
    devices_one: "{{count}} zariadenie",
    devices_few: "{{count}} zariadenia",
    devices_many: "{{count}} zariadenia",
    devices_other: "{{count}} zariadení",
    version: "Verzia {{version}}",
    serverHealthy: "Všetko funguje",
    serverDegraded: "Vyžaduje pozornosť",
    serverUnreachable: "Nedá sa spojiť s Hermesom",
  },
  account: {
    title: "Účet",
    intro: "Vaše meno a fotku vidia ľudia v tomto pracovnom priestore.",
  },
  company: {
    title: "Pracovný priestor",
    intro: "Všetci v tomto pracovnom priestore vidia rovnaký názov, farbu aj logo.",
    name: "Názov",
    nameHint:
      "Zobrazuje sa vedľa ikony pracovného priestoru, v ponukách a na stránke „Pracovný priestor“.",
    nameFailed: "Názov sa neuložil. Skúste to znova.",
    saveName: "Uložiť názov",
    timeZone: "Časové pásmo",
    timeZoneNote:
      "Riadia sa ním nové rutiny a týždenné reporty. Rutiny, ktoré už máte, si nechajú svoje.",
    timeZoneFailed: "Časové pásmo sa neuložilo. Skúste to znova.",
    contents: "V tomto pracovnom priestore",
    teams: "Tímy",
    budget: "Rozpočet",
    monthlyLimit: "Mesačný limit",
    noLimit: "Žiadny",
    spent: "Minuté tento mesiac",
    spentShare: "{{spent}} · {{share}} %",
  },
  rows: {
    models: "Modely",
    modelsNone: "Zatiaľ žiadne",
    bots: "Boty",
    people: "Ľudia",
    transfer: "Presun a odovzdanie",
    backupsOn: "Zapnuté",
    backupsOff: "Vypnuté",
  },
  chat: {
    title: "Čet",
    steps: "Zobrazovať kroky, keď Bot pracuje",
    stepsNote: "Keď je to vypnuté, vidíte iba posledný krok. Klepnutím naň zobrazíte všetky.",
    lookout: "Poznámky na okraj, keď Bot pracuje",
    lookoutNote:
      "Keď pre vás Bot dokončí dlhšiu prácu, čet sa krátko skontroluje a poznámka vás môže upozorniť na jednu vec, ktorú by bola škoda prehliadnuť. Kontrola beží na modeli daného Bota.",
    suggest: "Navrhovať moju ďalšiu správu",
    suggestNote:
      "Po odpovedi prázdne pole správy ukáže, čo by ste mohli chcieť ďalej. Odošle sa, len keď to odošlete sami. Každý návrh je ďalšia krátka požiadavka na vlastný model Bota a trochu stojí.",
  },
  appearance: {
    title: "Vzhľad",
    theme: "Motív",
    system: "Systém",
    light: "Svetlý",
    dark: "Tmavý",
    sample: "A",
    textSize: "Veľkosť textu",
    small: "Malý text",
    default: "Predvolená veľkosť textu",
    large: "Väčší text",
    larger: "Veľký text",
    largest: "Najväčší text",
    note: "Ukladá sa k účtu, takže to na každom zariadení, kde sa prihlásite, bude vyzerať rovnako.",
    columnsNote: "Na obrazovke zostane len stránka. Vrátite ich pomocou {{keys}}",
    companyColour: "Farba pracovného priestoru",
    companyColourNote:
      "Touto farbou sa všetkým zobrazuje ikona v hornej časti ponuky. Vyberte takú, podľa ktorej svoje pracovné priestory ľahko rozoznáte.",
    companyColourFailed: "Farba sa nezmenila. Skúste to znova.",
    companyLogo: "Logo pracovného priestoru",
    companyLogoNote:
      "Toto logo vidia všetci na širokej obrazovke vľavo, na karte prehliadača a v zozname pracovných priestorov v aplikácii pre počítač.",
    companyLogoFailed: "Logo sa nezmenilo. Skúste to znova.",
  },
  picture: {
    choose: "Vybrať obrázok",
    change: "Zmeniť",
    remove: "Odobrať",
    unreadable: "Helpovi tento súbor nevie načítať ako obrázok. Vyberte PNG, JPEG, WebP alebo SVG.",
  },
  profile: {
    title: "Profil",
    picture: "Vaša fotka",
    pictureNote: "Všetci v tomto pracovnom priestore ju vidia vedľa vášho mena.",
    pictureFailed: "Fotka sa nezmenila. Skúste to znova.",
    name: "Meno",
    nameHint: "Meno, ktoré vidia ľudia v tomto pracovnom priestore.",
    nameEmpty: "Napíšte meno.",
    nameFailed: "Meno sa nezmenilo. Skúste to znova.",
    save: "Uložiť",
    email: "E-mail",
  },
  language: {
    title: "Jazyk",
    beta: "{{name}} (beta)",
  },
  timeZone: {
    title: "Časové pásmo",
    note: "V tomto pásme sa časy zobrazujú aj nastavujú.",
    device: "Automaticky ({{zone}})",
    server: "Podľa servera",
    company: "Podľa pracovného priestoru",
  },
  signOut: "Odhlásiť sa",
  signingOut: "Odhlasuje sa…",
  signOutFailed: "Nepodarilo sa odhlásiť. Skontrolujte pripojenie a skúste to znova.",
  backups: {
    title: "Zálohy",
    intro:
      "Helpovi podľa vášho harmonogramu zálohuje záznamy, účty, pracovný priečinok a pamäť pracovného priestoru. Na každom pripojenom počítači zálohuje aj Boty, konverzácie a rutiny.",
    unavailable:
      "Tento server beží bez inštalačného priečinka, takže nezálohuje. Zastavte Helpovi a sami skopírujte jeho dátový priečinok.",
    unavailableRestore:
      "Ak sa chcete vrátiť k staršiemu stavu, zastavte Helpovi, vráťte dátový priečinok z vlastnej kópie a spustite ho znova.",
    off: {
      title: "Zálohujte pracovný priestor pravidelne",
      body: "Každá záloha sa zašifruje kľúčom na obnovenie, ktorý máte iba vy. Bez neho zálohu nikto neotvorí, ani Helpovi.",
      start: "Zapnúť zálohovanie",
      bodyKept:
        "Zálohy budú ďalej používať kľúč na obnovenie, ktorý ste si už uložili. Ak ho nemáte, vytvorte nový.",
      resume: "Zapnúť s uloženým kľúčom",
    },
    key: {
      title: "Váš kľúč na obnovenie",
      body: "Uložte si ho do správcu hesiel alebo si ho vytlačte a dobre odložte. Otvorí každú zálohu, ktorá odteraz vznikne. Helpovi si ho neukladá a znova ho už nezobrazí.",
      replacing:
        "Staršie zálohy sa budú dať otvoriť iba starým kľúčom. Nechajte si ho, kým tieto zálohy existujú.",
      copy: "Kopírovať",
      copied: "Skopírované",
      save: "Uložiť ako súbor",
      fileName: "helpovi-kluc-na-obnovenie.txt",
      fileText:
        "# Kľúč na obnovenie pre Helpovi\n# Otvára zálohy, ktoré s ním vznikli: helpovi restore --key-file <tento súbor> alebo age -d -i <tento súbor>.\n{{key}}\n",
      saved: "Kľúč na obnovenie mám uložený",
      turnOn: "Zapnúť zálohovanie",
      useNew: "Použiť nový kľúč",
      cancel: "Zrušiť",
      failed: "Nepodarilo sa vytvoriť kľúč. Skúste to znova.",
      gone: "Po tomto kľúči na obnovenie vznikol ďalší, takže zálohy tento nepoužívajú. Vytvorte nový kľúč a uložte si ho.",
    },
    status: {
      title: "Stav",
      last: "Posledná záloha",
      never: "Zatiaľ žiadna",
      next: "Ďalšia záloha",
      soon: "O pár minút",
      running: "Zálohuje sa",
      now: "Zálohovať teraz",
      failed: "Posledná záloha zlyhala",
    },
    steps: {
      hermes: "Zálohujú sa Boty",
      database: "Zálohujú sa záznamy Helpovi",
      memory: "Zálohuje sa pamäť",
      archive: "Záloha sa šifruje",
      folder: "Kopíruje sa do priečinka",
      s3: "Nahráva sa do úložiska",
    },
    problems: {
      off: "Zálohy zatiaľ nemajú kľúč na obnovenie.",
      notInstalled: "Tento server nevytvára zálohy.",
      busy: "Práve prebieha iné zálohovanie alebo obnovenie. Keď skončí, skúste to znova.",
      changed:
        "Boty pracovali, kým sa zálohovalo, preto sa záloha neuchovala. Skúste to znova, keď skončia.",
      hermes: "Hermes sa nedokázal zálohovať. Skontrolujte, či beží, a skúste to znova.",
      database: "Záznamy Helpovi sa nepodarilo prečítať.",
      archive: "Zálohu sa nepodarilo zapísať. Skontrolujte voľné miesto na disku servera.",
    },
    missingMachines:
      "V poslednej zálohe chýbajú údaje aspoň z jedného spárovaného počítača. Skôr než pracovný priestor obnovíte, znova pripojte všetky počítače a spustite zálohovanie.",
    missingMemory:
      "V poslednej zálohe chýba databáza pamäti, lebo jej služba nebežala. Stav nájdete v časti Nastavenia > Pamäť.",
    missingHermesFiles:
      "Hermes do poslednej zálohy nezahrnul niekoľko súborov. Všetko ostatné v nej je.",
    missingMemoryElsewhere:
      "Pamäť beží ako samostatná služba, ktorú Helpovi odtiaľto nevie zálohovať, preto jej databáza v zálohe nie je. Zálohujte ju tam, kde beží. Obnovenie ju nechá tak.",
    sameVolume:
      "Helpovi beží v kontajneri a tieto zálohy sú v tom istom zväzku ako pracovný priestor. Ak o zväzok prídete, prídete aj o ne. Nižšie nastavte Kopírovanie do úložiska S3 alebo si zálohu stiahnite a uchovajte inde.",
    leftOut: {
      title: "V zálohe nie je",
      signIns:
        "Prihlásenia Botov na stránkach v ich prehliadači. Po obnovení ich treba znova prihlásiť.",
      downloads:
        "To, čo si nástroje Botov vedia znova stiahnuť, napríklad miestne modely, programy a vyrovnávacie pamäte. Prvé použitie po obnovení trvá dlhšie.",
      memory: "Databáza pamäťovej služby, ktorú Helpovi nespúšťa sám.",
    },
    folderFailed: "Poslednú zálohu sa nepodarilo skopírovať do priečinka.",
    s3Failed: "Poslednú zálohu sa nepodarilo nahrať do úložiska.",
    kept: {
      title: "Na serveri",
      footer_one:
        "Na serveri v priečinku {{location}}. Na každom mieste ostáva {{count}} najnovšia záloha.",
      footer_few:
        "Na serveri v priečinku {{location}}. Na každom mieste ostávajú {{count}} najnovšie zálohy.",
      footer_many:
        "Na serveri v priečinku {{location}}. Na každom mieste ostáva {{count}} najnovšej zálohy.",
      footer_other:
        "Na serveri v priečinku {{location}}. Na každom mieste ostáva {{count}} najnovších záloh.",
      incomplete: "Neúplná záloha",
      memory: "s pamäťou",
      beforeRestore: "vytvorená pred obnovením",
      download: "Stiahnuť zálohu: {{date}}",
      none: "Prvá záloha sa tu zobrazí, keď bude hotová.",
    },
    schedule: {
      title: "Kedy",
      shortcuts: "Skratky",
      nightly: "Každú noc o 4:00",
      sixHours: "Každých 6 hodín",
      hourly: "Každú hodinu",
      weekly: "V nedeľu o 4:00",
      custom: "Vlastný",
      clock: "Podľa času servera ({{zone}}).",
      label: "Výraz cron",
      hint: "Minúta, hodina, deň v mesiaci, mesiac a deň v týždni, podľa času servera ({{zone}}).",
      next: "Ďalšie: {{runs}}",
      invalid:
        "Podľa tohto harmonogramu sa nič nespustí. Napíšte päť polí, napríklad 0 4 * * * pre každú noc o 4:00.",
      save: "Uložiť",
      footer:
        "Zálohu, ktorú server zmeškal, lebo bol vypnutý, vytvorí hneď po zapnutí. Tlačidlom „Zálohovať teraz“ môžete zálohovať kedykoľvek.",
    },
    keep: {
      title: "Uchovávanie",
      label: "Počet záloh na každom mieste",
      roomLabel: "Maximálna veľkosť záloh na každom mieste, v GB",
      roomHint:
        "Ak nechcete limit, nechajte pole prázdne. Najprv sa odstraňujú najstaršie. Najnovšia ostane, aj keď je väčšia.",
      roomInvalid: "Zadajte celé číslo v GB alebo nechajte pole prázdne.",
      hint: "Keď pribudne nová, najstaršia sa odstráni.",
      invalid: "Zadajte celé číslo od 1 do {{max}}.",
      save: "Uložiť",
    },
    folder: {
      title: "Kopírovať do priečinka",
      footer:
        "Priečinok na počítači servera, napríklad na inom disku alebo taký, ktorý nahráva synchronizačná aplikácia. Každá záloha sa skopíruje aj tam.",
      label: "Priečinok",
      hint: "Úplná cesta k existujúcemu priečinku, napríklad /mnt/zaloha/helpovi",
      none: "Žiadny",
      save: "Uložiť",
      remove: "Prestať kopírovať",
      unwritable:
        "Helpovi nemôže zapisovať do tohto priečinka. Skontrolujte, či existuje a či doň server smie zapisovať.",
    },
    s3: {
      title: "Kopírovať do úložiska S3",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2 alebo iné úložisko s rozhraním S3 API. Každá záloha sa zašifrovaná nahrá aj tam.",
      endpoint: "Adresa služby",
      endpointHint:
        "Napríklad https://<account>.r2.cloudflarestorage.com alebo https://s3.eu-central-1.amazonaws.com",
      region: "Región",
      regionHint: "Pre Cloudflare R2 zadajte auto",
      bucket: "Bucket",
      prefix: "Priečinok v buckete",
      prefixHint: "Nepovinné, končí sa znakom /, napríklad helpovi/",
      accessKeyId: "Access key ID",
      secretAccessKey: "Secret access key",
      secretKept: "Ak pole necháte prázdne, ostane uložený kľúč",
      save: "Skontrolovať a uložiť",
      remove: "Prestať nahrávať",
      refused: "Úložisko kľúče odmietlo ({{code}}). Skontrolujte bucket a oprávnenia kľúča.",
      unreachable: "S úložiskom sa nepodarilo spojiť. Skontrolujte adresu služby.",
      needsSecret: "Zadajte Secret access key.",
    },
    recovery: {
      title: "Kľúč na obnovenie",
      newKey: "Vytvoriť nový kľúč na obnovenie",
      newKeyHint: "Ak ten doterajší mohol vidieť niekto iný",
    },
    turnOff: "Vypnúť zálohovanie",
    turnedOff: "Zálohy sú vypnuté",
    undo: "Vrátiť späť",
    saved: "Nastavenia záloh uložené",
    row: {
      failed: "Posledná záloha zlyhala",
      copyFailed: "Posledné kopírovanie zlyhalo",
    },
    tell: {
      title: "Zálohovanie nefunguje",
      copyTitle: "Zálohy sa nekopírujú",
      body: "{{why}} Helpovi to skúsi znova v najbližšom naplánovanom čase. Čo treba urobiť, nájdete tu: [Nastavenia > Zálohy](/settings/backups).",
    },
    restore: {
      title: "Obnovenie",
      footer:
        "Helpovi najprv zálohuje tento server, aby sa obnovenie dalo vrátiť späť. Obnovenie nahradí údaje pracovného priestoru a všetkých odhlási. Ak ste niekomu po vytvorení zálohy odobrali Bota, znova ho nedostane. Na novom počítači ostanú Boty spočiatku iba vlastníkom. Keď na stránke „Štruktúra tímu“ v časti „Posledné zmeny v štruktúre“ zvolíte „Vrátiť späť“, všetci dostanú svoje Boty naraz.",
      pairing:
        "Na každom spárovanom počítači otvorte aplikáciu Helpovi pre počítač. Použite archív daného počítača z obnovenej zálohy a nový párovací kód z pracovného priestoru.",
      start: "Obnoviť zo zálohy",
      startHint: "Zo servera, z priečinka, z úložiska alebo zo súboru v tomto zariadení",
      container:
        "Helpovi tu beží v kontajneri. Obnovenie kontajner zastaví a vloží zálohu na miesto, keď sa znova spustí. Docker a Coolify ho spustia samy, ak nie je vypnutá jeho politika reštartu. Vtedy ho spustite sami.",
      noService: {
        title: "Tento server sa nedokáže sám reštartovať",
        body: "Pri obnovovaní zálohy sa Helpovi zastaví a tu ho žiadna služba znova nespustí. Na počítači servera spustite príkaz helpovi restore so súborom zálohy.",
      },
      last: "Posledné obnovenie",
      stages: {
        fetching: "Záloha sa sťahuje z úložiska",
        opening: "Záloha sa otvára",
        undoPoint: "Zálohuje sa súčasný stav, aby sa obnovenie dalo vrátiť späť",
        stopping: "Zastavuje sa Helpovi a jeho Boty",
        hermes: "Obnovujú sa Boty",
        database: "Obnovujú sa záznamy Helpovi",
        workspace: "Obnovuje sa pracovný priečinok",
        memory: "Obnovuje sa pamäť",
        starting: "Helpovi sa znova spúšťa",
      },
      restarting:
        "Kým sa záloha obnovuje, Helpovi nebeží. Keď znova nabehne, táto stránka bude sama pokračovať.",
      done: "Server je obnovený zo zálohy: {{date}}",
      undo: "Ak to chcete vrátiť späť, obnovte zálohu vytvorenú tesne predtým ({{backup}}) tým istým kľúčom na obnovenie.",
      changedUndo:
        "Obnovila sa iba časť zálohy. Ak sa chcete vrátiť, obnovte zálohu vytvorenú tesne predtým ({{backup}}) tým istým kľúčom na obnovenie.",
      hermesNote: "Hermes niektoré súbory vynechal.",
      hermesSays: "Odpoveď Hermesu",
      workspaceAside: "Pôvodný pracovný priečinok nájdete na serveri tu: {{folder}}",
      memoryFailed:
        "Pamäť sa nepodarilo obnoviť. Čo potrebuje, zistíte v časti Nastavenia > Pamäť.",
      signIn:
        "Helpovi znova beží, s účtami zo zálohy. Prihláste sa údajmi, ktoré platili v čase zálohy, a uvidíte, ako obnovenie dopadlo.",
      signInAction: "Prihlásiť sa",
      notBack:
        "Helpovi sa ešte nevrátil. O pár minút načítajte túto stránku znova. Ak sa nevráti, spustite na počítači servera Helpovi alebo kontajner, v ktorom beží.",
      problems: {
        notInstalled: "Na tomto serveri nie je inštalácia, ktorá by sa dala obnoviť.",
        noService:
          "Po obnovení tento server žiadna služba znova nespustí. Na počítači servera spustite príkaz helpovi restore.",
        busy: "Práve prebieha zálohovanie alebo iné obnovenie. Keď skončí, skúste to znova.",
        updating: "Hermes sa práve aktualizuje. Obnovenie spustite, keď aktualizácia skončí.",
        noFile: "Záloha už nie je tam, kde bola. Vyberte ju znova.",
        fetch:
          "Zálohu sa nepodarilo stiahnuť z úložiska. Skontrolujte časť „Kopírovať do úložiska S3“ a skúste to znova.",
        wrongKey: "Tento kľúč na obnovenie zálohu neotvorí.",
        notABackup: "Helpovi nedokázal túto zálohu overiť. Vyberte inú úplnú zálohu.",
        otherVersion:
          "Túto zálohu vytvorila novšia verzia Helpovi alebo Hermesu, preto sa nič nezmenilo. Najprv tu aktualizujte Helpovi a potom zálohu obnovte.",
        otherAccess:
          "Účty alebo oprávnenia sa tu od tejto zálohy zmenili alebo je záloha z iného pracovného priestoru, preto sa nič nezmenilo. Obnovte ju do nového, prázdneho Helpovi skôr, ako tam niekto vytvorí účet.",
        undoPoint: "Súčasný stav sa nepodarilo najprv zálohovať, preto sa nič neobnovilo.",
        hermesRefused: "Hermes zálohu odmietol a nič neobnovil. Tento Helpovi sa nezmenil.",
        failed: "Obnovenie sa zastavilo skôr, než skončilo.",
        lost: "Obnovenie skončilo, ale nevie sa, s akým výsledkom.",
      },
      sheet: {
        title: "Obnoviť zo zálohy",
        description: "Vybraná záloha nahradí údaje pracovného priestoru na tomto serveri.",
        backup: "Záloha",
        choose: "Vyberte zálohu",
        loadFailed: "Zoznam záloh sa teraz nedá načítať.",
        none: "Zatiaľ tu nie je žiadna záloha. Nahrajte ju z tohto zariadenia.",
        incomplete:
          "Na obnovenie pracovného priestoru potrebujete úplnú zálohu. Vyberte inú alebo nahrajte súbor.",
        unverified: "Neoverené",
        checkOnOpen:
          "Tento súbor ešte nie je overený. Skôr než Helpovi nahradí akékoľvek údaje, skontroluje ho vaším kľúčom na obnovenie.",
        places: {
          here: "Na serveri",
          folder: "V priečinku",
          s3: "V úložisku",
        },
        unread: {
          folder:
            "Priečinok, do ktorého sa zálohy kopírujú, sa nepodarilo prečítať, preto jeho zálohy v zozname chýbajú.",
          s3: "S úložiskom sa nepodarilo spojiť, preto jeho zálohy v zozname chýbajú.",
        },
        upload: "Nahrať súbor zálohy",
        uploading: "Nahráva sa {{name}}: {{percent}}",
        uploaded: "Z tohto zariadenia: {{name}}",
        uploadFailed: "Nahrávanie sa zastavilo. Skúste to znova.",
        uploadNoRoom:
          "Na disku servera nie je pre túto zálohu miesto. Uvoľnite ho a skúste to znova.",
        cancelUpload: "Zrušiť nahrávanie",
        key: "Kľúč na obnovenie",
        keyHint:
          "Kľúč, ktorý ste si uložili pri zapnutí zálohovania. Začína sa na AGE-SECRET-KEY-PQ-1.",
        warning:
          "Helpovi zálohuje súčasné údaje, nahradí ich a všetkých odhlási. Po reštarte sa prihláste účtom zo zálohy.",
        run: "Obnoviť",
      },
    },
    moving: {
      title: "Presun na iný počítač",
      steps:
        "Urobte úplnú zálohu a starý server vypnite, aby Boty bežali len na jednom mieste. Na nový počítač nainštalujte tú istú verziu Helpovi. Skôr ako tam niekto vytvorí účet, spustite helpovi restore so súborom zálohy a kľúčom na obnovenie.",
    },
  },
  remoteAccess: {
    title: "Vzdialený prístup",
    intro:
      "Ako sa k tomuto Helpovi dostanú telefóny a iné počítače, doma, v kancelárii aj kdekoľvek inde.",
    now: "Teraz",
    alsoAt: "Dostupné aj na adresách: {{addresses}}",
    reach: {
      checking: "Zisťuje sa, či sa otvára",
      open: "Otvára sa",
      silent: "Neotvára sa",
      silentWith: {
        cloudflare:
          "Helpovi skúsil tunel znova spustiť. Skontrolujte pripojenie tohto počítača na internet a doménu vo svojom účte Cloudflare.",
        cloudflareToken:
          "V paneli Cloudflare skontrolujte, či je tunel pripojený a jeho verejný názov hostiteľa smeruje na tento počítač.",
        tailscale: "Skontrolujte, či je Tailscale na tomto počítači pripojený.",
        proxy: "Skontrolujte, či proxy beží a posiela túto adresu do Helpovi.",
        local: "Otvorí sa iba na tomto počítači.",
        lan: "Otvorí sa iba na zariadeniach v rovnakej sieti.",
      },
      again: "Skontrolovať znova",
    },
    choose: "Zmeniť na",
    kinds: {
      local: "Iba tento počítač",
      lan: "Miestna sieť",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel s tokenom",
      tailscale: "Tailscale",
      proxy: "Vlastná doména a reverse proxy",
    },
    hints: {
      local: "Otvára sa iba na tomto počítači, na adrese {{address}}.",
      lan: "Zariadenia v tej istej sieti otvárajú {{address}}. Prístupové kľúče a upozornenia vyžadujú HTTPS, preto sa tam prihlasujte heslom.",
      lanNone: "Tento počítač nemá adresu v miestnej sieti.",
      cloudflare:
        "Odporúčané pre prístup odkiaľkoľvek: stála adresa https na vašej doméne, bez otvoreného portu. Potrebujete účet Cloudflare, v ktorom je táto doména.",
      cloudflareToken: "Pre tunel, ktorý si vytvoríte v paneli Cloudflare: sem vložte jeho token.",
      tailscaleReady:
        "Kým je Tailscale zapnutý, vaše zariadenia v sieti tailnet otvárajú https://{{name}}.",
      tailscaleStopped: "Tailscale je na tomto počítači nainštalovaný, ale nie je pripojený.",
      tailscaleMissing: "Tailscale nie je na tomto počítači nainštalovaný.",
      proxy: "Caddy, nginx alebo iný reverse proxy, ktorý prevádzkujete pred týmto počítačom.",
    },
    hostname: "Adresa na vašej doméne",
    hostnameHint:
      "Napríklad helpovi.example.com, bez https://. Doména musí byť vo vašom účte Cloudflare.",
    signedIn: "Tento počítač je prihlásený do Cloudflare.",
    signInFirst:
      "Cloudflare vás najprv požiada o prihlásenie: zobrazí sa tu odkaz, vyberiete doménu a schválite prístup.",
    tokenSteps:
      "V paneli Cloudflare otvorte Zero Trust, Networks, Tunnels a vytvorte tunel (Cloudflared). Pridajte public hostname so službou http://127.0.0.1:{{port}} a potom z inštalačného príkazu, ktorý sa tam zobrazí, skopírujte token: dlhý text za --token.",
    tokenStepsSocket:
      "V paneli Cloudflare otvorte Zero Trust, Networks, Tunnels a vytvorte tunel (Cloudflared). Pridajte public hostname so službou unix:{{socket}} a potom z inštalačného príkazu, ktorý sa tam zobrazí, skopírujte token: dlhý text za --token.",
    token: "Token tunela",
    tokenHint: "Ostáva na tomto počítači a prečíta ho iba Helpovi.",
    proxyUrl: "Adresa, ktorú budú ľudia otvárať",
    proxyUrlHint: "Napríklad https://helpovi.example.com",
    remoteProxy: "Proxy beží na inom počítači",
    remoteProxyHint: "Helpovi potom počúva v celej sieti, nielen na tomto počítači.",
    proxyAddress: "IP adresa počítača s proxy",
    proxyAddressHint:
      "Napríklad 192.168.1.10. Helpovi obmedzuje počet pokusov o prihlásenie pre každého návštevníka a kto ním je, zistí iba z tejto adresy.",
    onlyThere:
      "Zmeniť to možno iba na počítači, kde beží Helpovi, lebo zmena by mohla odpojiť toto zariadenie.",
    onlyThereHow:
      "Na tom počítači otvorte {{address}}. Na serveri bez obrazovky spustite helpovi connect.",
    leaving:
      "Telefóny a iné počítače po zmene {{address}} neotvoria. Namiesto toho otvoria {{next}}.",
    leavingAll:
      "Telefóny a iné počítače po zmene {{address}} neotvoria. Helpovi sa potom otvorí iba na tomto počítači.",
    passkeys:
      "Prístupový kľúč funguje iba na adrese, na ktorej vznikol. Na novej adrese sa raz prihláste heslom a pridajte si tam nový.",
    apply: "Použiť",
    applying: "Nastavuje sa…",
    stop: "Zastaviť",
    stopped: "Zastavené. Nič sa nezmenilo.",
    steps: {
      download: "Sťahuje sa cloudflared",
      signIn: "Čaká sa na prihlásenie do Cloudflare",
      tunnel: "Nastavuje sa tunel",
      route: "Adresa sa smeruje na tunel",
      serve: "Zapína sa adresa v sieti tailnet",
    },
    starting: "Spúšťa sa",
    signInTitle: "Prihláste sa do Cloudflare",
    signInBody:
      "Otvorte prihlásenie, vyberte doménu a schváľte prístup. Táto stránka potom bude sama pokračovať. Odkaz funguje na každom zariadení.",
    signInOpen: "Otvoriť prihlásenie do Cloudflare",
    restarting: "Uložené. Helpovi sa reštartuje s novou adresou…",
    back: "Vzdialený prístup je zmenený. Helpovi nájdete na adrese {{address}}.",
    later: "Uložené. Prejaví sa pri ďalšom spustení Helpovi.",
    timeout: "Helpovi ešte nenabehol. Chvíľu počkajte a načítajte túto stránku znova.",
    proxySettings: "Tieto nastavenia vložte do svojho proxy. Uložené sú aj v priečinku {{folder}}.",
    done: "Hotovo",
    tryAgain: "Skúsiť znova",
    replaceRecord: "Nasmerovať sem",
    notInstalled:
      "Tento Helpovi beží bez inštalátora, napríklad v kontajneri, takže jeho adresa sa nastavuje tam, kde beží.",
    answersAt: "Dostupné na adresách: {{addresses}}",
    problems: {
      busy: "Práve prebieha iná zmena. Keď skončí, skúste to znova.",
      notInstalled:
        "Tento Helpovi beží bez inštalátora, takže jeho adresa sa nastavuje tam, kde beží.",
      hostname: "Zadajte adresu, napríklad helpovi.example.com, bez https://.",
      token: "Toto nevyzerá ako token tunela.",
      proxyUrl: "Zadajte úplnú adresu, napríklad https://helpovi.example.com.",
      proxyAddress: "Zadajte IP adresu, napríklad 192.168.1.10.",
      noLanAddress: "Tento počítač nemá adresu v miestnej sieti.",
      download:
        "Nepodarilo sa stiahnuť cloudflared. Skontrolujte pripojenie tohto počítača na internet a skúste to znova.",
      signIn:
        "Prihlásenie do Cloudflare sa nedokončilo. Skúste to znova a na stránke, ktorá sa otvorí, schváľte prístup.",
      tunnel: "Cloudflare tunel nenastavil. O chvíľu to skúste znova.",
      recordExists: "{{host}} už smeruje inam. Nasmerovať túto adresu na tento tunel?",
      route:
        "Cloudflare adresu nevytvoril. Skontrolujte, či je doména v účte Cloudflare, do ktorého ste sa prihlásili.",
      tailscaleMissing:
        "Tailscale nie je na tomto počítači nainštalovaný. Nainštalujte ho z tailscale.com, pripojte ho a skúste to znova.",
      tailscaleStopped:
        "Tailscale je nainštalovaný, ale nie je pripojený. Pripojte ho a skúste to znova.",
      addressUsed: "Túto adresu používa iný pracovný priestor. Vyberte inú.",
      tailscaleServe:
        "Tailscale adresu nesprístupnil. Možno treba v správcovskej konzole Tailscale zapnúť pre tailnet HTTPS.",
      failed: "Nepodarilo sa zmeniť vzdialený prístup. Skúste to znova.",
    },
  },
  keepAwake: {
    title: "Neuspávať tento počítač",
    off: "Vypnuté",
    offHint: "Počítač sa uspáva podľa vlastných nastavení, aj keď Boty pracujú.",
    working: "Keď Boty pracujú",
    workingHint: "Počítač sa neuspí, kým na ňom pracuje aspoň jeden Bot.",
    always: "Vždy",
    alwaysHint: "Počítač sa neuspí, kým beží Helpovi.",
    holding: "Počítač sa teraz neuspí.",
    resting: "Počítač sa teraz môže uspať.",
    lid: "Keď zavriete notebook, uspí sa aj tak.",
    notHere:
      "Helpovi tu beží v kontajneri, takže nedokáže zabrániť uspaniu počítača. Režim spánku nastavte na počítači, na ktorom kontajner beží.",
    failed: "Nepodarilo sa to zmeniť. Skúste to znova.",
  },
  health: {
    title: "Stav systému",
    logs: "Logy",
    logsLine: "Čo si Hermes a tento server počas práce zapísali",
    hermesLogs: "Čo si Hermes zapísal na tomto počítači",
    issues: "Problémy v nastaveniach",
    issuesNone: "Hermes na tomto počítači nenašiel v nastaveniach Botov žiadny problém.",
    issuesCount_one: "{{count}} problém",
    issuesCount_few: "{{count}} problémy",
    issuesCount_many: "{{count}} problému",
    issuesCount_other: "{{count}} problémov",
    issuesFailed: "Problémy v nastaveniach sa nepodarilo načítať.",
    codex:
      "Pri modeloch OpenAI odpovedá za tohto Bota Codex namiesto Hermesu. Helpovi to nepodporuje: Bot tam nemôže používať svoju pamäť ani nástroje Helpovi.",
    codexLeave: "Použiť Hermes",
    codexLeaveFor: "Použiť Hermes pre Bota {{name}}",
    codexLeft: "Od ďalšej odpovede bude za Bota {{name}} odpovedať Hermes",
    codexFailed: "Nepodarilo sa to zmeniť. Skúste to znova.",
    error: "Chyba",
    warning: "Varovanie",
    audit: "Kontrola zabezpečenia",
    auditRun: "Skontrolovať teraz",
    auditRunning: "Kontrolujú sa balíky, na ktorých Hermes beží…",
    auditNever: "Zatiaľ neskontrolované",
    auditClean_one: "V {{count}} balíku nie je žiadna známa zraniteľnosť",
    auditClean_few: "V {{count}} balíkoch nie je žiadna známa zraniteľnosť",
    auditClean_many: "V {{count}} balíka nie je žiadna známa zraniteľnosť",
    auditClean_other: "V {{count}} balíkoch nie je žiadna známa zraniteľnosť",
    auditFound_one: "{{count}} známa zraniteľnosť, skontrolované balíky: {{components}}",
    auditFound_few: "{{count}} známe zraniteľnosti, skontrolované balíky: {{components}}",
    auditFound_many: "{{count}} známej zraniteľnosti, skontrolované balíky: {{components}}",
    auditFound_other: "{{count}} známych zraniteľností, skontrolované balíky: {{components}}",
    auditAt: "Skontrolované: {{day}}, {{time}}",
    auditFailed: "Kontrola sa nedokončila. Odpoveď Hermesu:",
    auditStartFailed: "Nepodarilo sa spustiť kontrolu. Skúste to znova.",
    auditPrivacy:
      "Hermes na tomto počítači kontroluje balíky, ktoré používa on sám, jeho doplnky a pripojenia predvoleného Bota. Do verejnej databázy zraniteľností OSV.dev posiela iba názvy a verzie balíkov.",
    fixedIn: "Opravené vo verzii: {{versions}}",
    noFix: "Opravená verzia zatiaľ neexistuje",
    severity: {
      critical: "Kritická",
      high: "Vysoká",
      moderate: "Stredná",
      low: "Nízka",
      unknown: "Bez hodnotenia",
    },
  },
  problems: {
    what: {
      value: "Nastavenie „{{setting}}“ má hodnotu, ktorú Hermes nevie použiť: {{now}}.",
      hidden: "Nastavenie „{{setting}}“ má hodnotu, ktorú Hermes nevie použiť.",
      timezone:
        "Časové pásmo tohto Bota, „{{now}}“, neexistuje, preto jeho hodiny a rutiny používajú čas servera.",
      list: "Nastavenie „{{setting}}“ obsahuje zoznam ako obyčajný text, preto ho Hermes ignoruje: {{now}}",
      misplaced: "Nastavenie „{{setting}}“ je tam, kde ho Hermes nečíta.",
      twice: "Nastavenie „{{setting}}“ je tam dvakrát a Hermes číta len jedno z nich.",
      differs:
        "Nastavenie „{{setting}}“ má dve rôzne hodnoty: {{next}}, ktorú používa model tohto Bota, a {{now}}, ktorú Hermes nečíta.",
      servers: "V zozname modelových serverov, ktoré môže tento Bot používať, je chyba.",
      backup:
        "Záložný model tohto Bota nie je správne nastavený, preto nemusí zaskočiť, keď zlyhá hlavný model.",
      unreadable: "Nastavenia tohto Bota sa nedajú prečítať, preto nemusí odpovedať.",
      other: "V nastaveniach tohto Bota niečo nie je v poriadku.",
    },
    repair: {
      usual: "Opraviť vráti vlastnú hodnotu Hermesu: {{next}}.",
      cleared: "Opraviť túto hodnotu odstráni a Hermes bude pokračovať bez nej.",
      timezone: "Opraviť ju odstráni a Bot si nechá časové pásmo servera.",
      list: "Opraviť zmení text na zoznam, ktorý obsahuje, a odvtedy platí: {{next}}",
      twice: "Opraviť odstráni to, ktoré Hermes nečíta. Nič iné sa nezmení.",
    },
    fix: "Opraviť",
    fixFor: "Opraviť toto nastavenie Bota {{name}}",
    fixed: "Nastavenie Bota {{name}} je opravené",
    stays: "Hermes tento problém v nastaveniach Bota {{name}} stále nachádza",
    fixFailed: "Nepodarilo sa opraviť. Skúste to znova.",
    undoFailed: "Starú hodnotu sa nepodarilo vrátiť. Skúste to znova.",
    ask: "Nechať to opraviť Bota",
    askFor: "Nechať Bota opraviť toto nastavenie Bota {{name}}",
    mainOut:
      "Hlavný Bot {{bot}} sa teraz nedá požiadať. Opravte spojenie servera s Hermesom a skúste to znova.",
    details: "Podrobnosti",
    message:
      "Hermes našiel problém v nastaveniach Bota {{name}}. Oprav ho, prosím: najprv si pozri nastavenie, zmeň ho akciou nastavenia, aby som to mohol vrátiť, a potom skontroluj, že problém zmizol. Ak ho nesmieš zmeniť alebo sa dve hodnoty líšia a nevieš, ktorá je správna, nič nemeň a jednoducho mi povedz, čo mám urobiť. Toto hovorí Hermes:",
  },
  logs: {
    title: "Logy",
    intro:
      "Najnovšie riadky, posledný je na konci. Môže v nich byť aj to, čo Bot čítal alebo písal, preto ich vidíte iba vy.",
    source: "Log",
    bot: "Bot",
    level: "Úroveň",
    search: "Hľadať",
    searchHint: "Zobrazia sa iba riadky, ktoré obsahujú tieto slová.",
    refresh: "Načítať znova",
    sources: {
      errors: "Chyby",
      agent: "Práca Botov",
      gateway: "Služba gateway",
      mcp: "Pripojenia",
      update: "Aktualizácie Hermesu",
      server: "Server Helpovi",
    },
    levels: {
      all: "Všetko",
      info: "Informácie",
      warning: "Varovania",
      error: "Chyby",
    },
    lines: "Riadky logu",
    empty: "Nenašli sa žiadne riadky.",
    noServerLog:
      "Tento server tu nie je nainštalovaný ako služba, takže jeho log je tam, kde bol Helpovi spustený.",
    failed: "Log sa nepodarilo načítať.",
  },
  server: {
    title: "Server",
    intro: "Ako beží Hermes na tomto počítači.",
    status: "Stav",
    healthy: "Všetko funguje",
    degraded: "Vyžaduje pozornosť",
    hermes: "Hermes",
    plugin: "Doplnok Helpovi",
    pluginOff: "Nie je zapnutý",
    pluginStopped:
      "Kým doplnok nezapnete, funkcie pracovného priestoru ostanú skryté. V čete požiadajte Bota {{name}}, aby v Hermese zapol doplnok helpovi.",
    background: "Komunikácia a rutiny",
    running: "Beží",
    stopped: "Zastavené",
    backgroundStopped:
      "Rutiny a komunikačné aplikácie čakajú, kým sa služba znova nespustí. V čete o to požiadajte Bota {{name}}.",
    storage: "Úložisko",
    storageOk: "V poriadku",
    storageDegraded: "Vyžaduje pozornosť",
    unknown: "Neznáme",
    apps: "Komunikačné aplikácie",
    appsCount: "Pripojené: {{connected}} z {{configured}}",
    memory: "Operačná pamäť",
    disk: "Disk",
    free: "Voľné: {{free}} z {{total}}",
    memoryElevated: "Operačnej pamäte je málo. Boty sa môžu spomaliť.",
    memoryCritical: "Operačná pamäť je takmer plná. Kým sa časť neuvoľní, Hermes sa môže zastaviť.",
    diskElevated: "Na disku ubúda miesto.",
    diskCritical: "Disk je takmer plný. Kým neuvoľníte miesto, nová práca sa nemusí uložiť.",
    data: "Kde má Hermes údaje",
    dataLine: "Hermes tu uchováva čety, pamäť, rutiny a nástenku úloh z tohto počítača.",
    update: "Aktualizácie Hermesu",
    checking: "Kontroluje sa…",
    upToDate: "Aktuálne",
    updateAvailable: "K dispozícii je novší Hermes",
    behind_one: "Zaostáva o {{count}} zmenu",
    behind_few: "Zaostáva o {{count}} zmeny",
    behind_many: "Zaostáva o {{count}} zmeny",
    behind_other: "Zaostáva o {{count}} zmien",
    updateUnknown: "Aktualizácie sa teraz nedajú skontrolovať.",
  },
  workspaces: {
    title: "Iné pracovné priestory na tomto serveri",
    refresh: "Znova načítať pracovné priestory",
    loadFailed: "Nepodarilo sa načítať zoznam pracovných priestorov. Skúste ho načítať znova.",
    empty: "Toto je jediný pracovný priestor na tomto serveri.",
    name: "Názov nového pracovného priestoru",
    hint: "Každý pracovný priestor má vlastné účty, Boty a súbory.",
    invalid: "Zadajte názov dlhý 1 až 80 znakov.",
    create: "Vytvoriť pracovný priestor",
    making:
      "Môže to trvať asi minútu, potom sa priestor otvorí sám. Ak túto stránku opustíš, príprava pokračuje a pracovný priestor môžeš otvoriť v Nastaveniach.",
    steps: {
      hermes: "Vlastné miesto v Hermese",
      plugin: "Spojenie medzi Hermesom a Helpovi",
      start: "Databáza a prvé spustenie",
    },
    createFailed:
      "Nepodarilo sa overiť, či nový pracovný priestor vznikol. Skôr než to skúsite znova, pozrite sa do zoznamu.",
    open: "Otvoriť",
    openNamed: "Otvoriť {{name}}",
    openFailed: "Pracovný priestor sa nepodarilo otvoriť. Skúste to znova.",
    unavailable: "Nedostupné. Načítajte zoznam znova a uvidíte, či sa to zmenilo.",
  },
  machines: {
    title: "Počítače s Hermesom",
    primary: "Tento server",
    unnamed: "Počítač {{id}}",
    add: "Spárovať ďalší počítač",
    empty: "Zatiaľ žiadne spárované počítače.",
    refresh: "Znova načítať počítače",
    loadFailed: "Nepodarilo sa načítať počítače prepojené s týmto pracovným priestorom.",
    state: {
      online: "Online",
      pending: "Čaká na kontrolu",
      offline: "Offline",
      paused: "Pozastavené",
      unpaired: "Treba spárovať",
    },
    pending:
      "Práca počká, kým Helpovi skontroluje pravidlá pracovného priestoru, rozpočty, doplnky a prístup k súborom.",
    paused: "Pripojte tento počítač znova, aby sa dostal k pracovnému priestoru.",
    unpaired: "Ak chcete tento počítač znova pripojiť, vytvorte nový párovací kód.",
    address: "Adresa počítača",
    version: "Verzia Hermesu",
    identity: "ID inštalácie Hermesu",
    seen: "Naposledy pripojené",
    never: "Nikdy",
    capabilities: "Hlásené funkcie",
    pluginFailed: "Doplnok Helpovi sa nepodarilo skontrolovať.",
    noModules: "Žiadne moduly",
    roster: "Zoznam Botov",
    busyInput: "Správy, keď Bot pracuje",
    none: "Žiadne",
    name: "Názov počítača",
    invalid:
      "Zadajte 1 až 64 znakov. Povolené sú písmená, čísla, medzery, bodky, podčiarkovníky, spojovníky a zátvorky.",
    create: "Získať párovací kód",
    pairHelp:
      "Na druhom počítači otvorte inštalátor sprievodnej aplikácie. Zadajte v ňom HTTPS adresu pracovného priestoru a tento jednorazový kód.",
    expires: "Kód platí do {{time}} a po zavretí tohto okna sa už nezobrazí.",
    expired: "Kód vypršal. Zavrite toto okno a vyžiadajte si nový.",
    pairFailed:
      "Nepodarilo sa získať kód. Skôr než to skúsite znova, pozrite sa do zoznamu počítačov.",
    rename: "Premenovať",
    save: "Uložiť názov",
    test: "Vyskúšať pripojenie",
    testing: "Skúša sa pripojenie…",
    testOk: "Počítač odpovedal.",
    testFailed:
      "Počítač neodpovedá. Skontrolujte, či na ňom beží sprievodná aplikácia, a skúste to znova.",
    disconnect: "Pozastaviť pripojenie",
    reconnect: "Znova pripojiť",
    rotate: "Vymeniť párovací kľúč",
    recoveryId: "ID počítača na obnovenie zo zálohy",
    rotateWarning:
      "Vytvorením kódu doterajší kľúč hneď prestane platiť. Počítač sa znova pripojí až po novom spárovaní.",
    revoke: "Odobrať prístup",
    revokeWarning:
      "Počítač natrvalo stratí prístup k tomuto pracovnému priestoru. Nedá sa to vrátiť späť. Údaje na druhom počítači tam ostanú.",
    saving: "Ukladajú sa zmeny…",
    failed:
      "Zmenu sa nepodarilo overiť. Skôr než to skúsite znova, načítajte znova zoznam počítačov.",
  },
  maintenanceRisk:
    "Údržba môže prerušiť aj prácu na ďalších počítačoch: {{names}}. Pripojte tie, ktoré sú offline, a ak niektoré používajú spoločný Hermes, aktualizáciu či opravu na nich zosúlaďte.",
  unknownMachine: "neznámy počítač",
  updates: {
    title: "Aktualizácie Helpovi",
    notSetUp:
      "V tejto verzii nie sú nastavené automatické aktualizácie, takže Helpovi nové verzie sám nevyhľadáva.",
    neverChecked: "Zatiaľ neskontrolované",
    checked: "Aktuálna verzia. Posledná kontrola: {{time}}",
    checkedWaiting: "Posledná kontrola: {{time}}",
    check: "Skontrolovať",
    checking: "Kontroluje sa…",
    checkFailed: "Nepodarilo sa skontrolovať aktualizácie. Skúste to znova.",
    loadFailed: "Nepodarilo sa načítať aktualizácie Helpovi.",
    problem: {
      unreachable: "Pri poslednej kontrole neprišla odpoveď. Helpovi to asi do hodiny skúsi znova.",
      refused:
        "Posledná kontrola našla niečo, čo tvorcovia Helpovi nepodpísali. Nepoužilo sa to a ďalej beží táto verzia.",
      tooNew:
        "Vyšla nová verzia, ktorú táto nevie prečítať. Spustite na serveri príkaz helpovi update alebo si nainštalujte najnovšiu aplikáciu pre počítač.",
      older: "Posledná kontrola našla verziu staršiu ako tá, ktorú Helpovi už videl. Nepoužila sa.",
    },
    quiet: {
      unreached:
        "Helpovi sa už dva týždne nevie spojiť s adresou, z ktorej berie aktualizácie, takže mu môžu chýbať bezpečnostné aktualizácie. Skontrolujte pripojenie servera na internet.",
      old: "Helpovi už niekoľko mesiacov nenašiel nič nové. Ak viete o novšej verzii, tento server sa k nej možno nevie dostať.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Naliehavá bezpečnostná aktualizácia",
      security: "Bezpečnostná aktualizácia",
      ordinary: "Nová verzia",
    },
    when: "Nainštaluje sa sama, keď vaše Boty dokončia rozrobenú prácu. Najskôr: {{from}}. Najneskôr: {{latest}}.",
    whenQuiet:
      "Nainštaluje sa sama, keď Helpovi nebude nikto používať a vaše Boty dokončia rozrobenú prácu. Najskôr: {{from}}. Najneskôr: {{latest}}.",
    postponed:
      "Aktualizácia je odložená, neskôr sa nainštaluje sama. Najskôr: {{from}}. Najneskôr: {{latest}}.",
    hold: {
      hermes:
        "Potrebuje Hermes {{hermes}} alebo novší. Najprv nižšie aktualizujte Hermes. Aktualizácia Hermesu sa nedá vrátiť späť, preto ju Helpovi sám nerobí.",
      shared:
        "Ten istý Hermes používa na tomto počítači aj iný Helpovi, preto sa aktualizácia nenainštaluje sama. Vyberte si vhodný čas a nainštalujte ju tu.",
      off: "Automatická inštalácia je vypnutá, preto čaká na vás.",
      takenBack: "Niekto sa vrátil k predchádzajúcej verzii, preto sa táto nenainštaluje sama.",
      failed: "Niekoľkokrát sa ju nepodarilo nainštalovať, preto to už Helpovi sám skúšať nebude.",
    },
    way: {
      container:
        "Tento Helpovi beží z obrazu Dockera. Pred aktualizáciou urobte zálohu a stiahnite ju alebo ju skopírujte do úložiska S3. Potom aktualizujte obraz tam, kde ho prevádzkujete.",
      noService:
        "Tento server nebeží ako služba na pozadí, preto sa nedokáže sám reštartovať. Nové verzie nainštalujete na serveri príkazom helpovi update.",
      development: "Toto je vývojová kópia. Nové verzie dostáva spolu s kódom.",
      workspace:
        "O aktualizácie všetkých pracovných priestorov na tomto serveri sa stará prvý z nich. Nájdete ich v jeho nastaveniach.",
    },
    backUpFirst: "Prejsť na Zálohy",
    notes: "Čo sa zmení",
    install: "Nainštalovať teraz",
    postpone: "Odložiť o deň",
    installHint: "Helpovi bude počas inštalácie minútu či dve nedostupný. Vaše Boty pracujú ďalej.",
    failedAction: "Nepodarilo sa to. Stránka teraz ukazuje aktuálny stav.",
    running: {
      starting: "Inštaluje sa Helpovi {{version}}. Pripravuje sa…",
      downloading: "Inštaluje sa Helpovi {{version}}. Sťahuje sa…",
      checking: "Inštaluje sa Helpovi {{version}}. Kontroluje sa stiahnutý súbor…",
      installing: "Inštaluje sa Helpovi {{version}}. Minútu či dve bude nedostupný…",
    },
    lastDone: "Helpovi {{version}} je nainštalovaný. Dokončené: {{time}}",
    lastFailed: "Helpovi {{version}} sa nepodarilo nainštalovať ({{time}}). {{why}}",
    why: {
      busy: "Práve prebiehalo zálohovanie alebo iná zmena. Helpovi to skúsi znova.",
      download: "Sťahovanie sa nedokončilo.",
      refused: "Stiahnutý súbor nebol podpísanou verziou, preto sa nepoužil.",
      hermes: "Hermes je starší, než táto verzia potrebuje.",
      update: "Ďalej beží predchádzajúca verzia.",
      interrupted: "Inštalácia sa prerušila a ďalej beží predchádzajúca verzia.",
    },
    automatic: "Inštalovať aktualizácie automaticky",
    automaticHint:
      "Helpovi si nové verzie pripraví na pozadí a prejde na ne, keď ho nikto nepoužíva. Pred bezpečnostnou aktualizáciou aj po nej dostanete správu.",
    automaticFailed: "Nepodarilo sa to zmeniť. Skúste to znova.",
    tell: {
      willTitle: "Helpovi {{version}} opravuje bezpečnostný problém",
      willBody:
        "Aktualizácia sa nainštaluje sama, keď vaše Boty dokončia rozrobenú prácu. Najskôr: {{from}}. Najneskôr: {{latest}}. Odložiť ju môžete v časti Nastavenia > Server.\n\n{{notes}}",
      newTitle: "Vyšiel Helpovi {{version}}",
      newBody:
        "Keď sa vám to bude hodiť, nainštalujte ho v časti Nastavenia > Server.\n\n{{notes}}",
      needsTitle: "Helpovi {{version}} opravuje bezpečnostný problém a čaká na vás",
      needs: {
        hermes:
          "Potrebuje Hermes {{hermes}} alebo novší. Aktualizácia Hermesu sa nedá vrátiť späť, preto v časti Nastavenia > Server najprv aktualizujte Hermes a potom tam nainštalujte Helpovi.",
        shared:
          "Ten istý Hermes používa na tomto počítači aj iný Helpovi, preto sa aktualizácia nenainštaluje sama. Vyberte si vhodný čas a nainštalujte ju v časti Nastavenia > Server.",
        off: "Automatická inštalácia je vypnutá. Aktualizáciu nainštalujte v časti Nastavenia > Server.",
        container:
          "Tento Helpovi beží z obrazu Dockera. Najprv v Nastavenia > Zálohy urobte zálohu a stiahnite ju. Potom aktualizujte obraz tam, kde ho prevádzkujete.",
        noService: "Nainštalujete ho na serveri príkazom helpovi update.",
      },
      doneTitle: "Helpovi {{version}} je nainštalovaný",
      doneBody: "Nahradil verziu {{from}}. Všetko znova beží.",
      failedTitle: "Helpovi {{version}} sa nepodarilo nainštalovať",
      failedBody:
        "Ďalej beží verzia {{from}} a Helpovi to už sám skúšať nebude. Čo sa stalo, zistíte v časti Nastavenia > Server.",
      failedAgain:
        "Ďalej beží verzia {{from}}. Helpovi to skúsi znova sám. Čo sa stalo, zistíte v časti Nastavenia > Server.",
      quietTitle: "Helpovi možno chýbajú aktualizácie",
      quietBody:
        "Tento server už dlho nedostal nové oznámenie o aktualizáciách. Dôvod nájdete v časti Nastavenia > Server.",
    },
  },
  hermesCheck: {
    works: "Skontrolované: správa aj rutina fungujú",
    chats: "Skontrolované: rutina funguje, správa nie",
    routines: "Skontrolované: správa funguje, rutina nie",
    chatsAndRoutines: "Skontrolované: správa ani rutina nefungujú",
    waiting: "Správa a rutina sa čoskoro vyskúšajú",
    running: "Skúša sa správa a rutina…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}, skontrolované: {{when}}",
    messageSaid: "Odpoveď Hermesu o správe: {{reason}}",
    routineSaid: "Odpoveď Hermesu o rutine: {{reason}}",
    next: "Práca, ktorú to zastavuje, čaká. Na stránke „Pre vás“ to môžete skontrolovať znova.",
    cost: "Po každej aktualizácii Hermesu dostane váš hlavný Bot jednu krátku správu a spustí jednu rutinu, ktorá nič neposiela. Každá stojí ako jeden malý ťah.",
  },
  hermesUpdate: {
    start: "Aktualizovať",
    startUntested: "Aj tak aktualizovať",
    untested: "Vyšiel Hermes {{version}}, s týmto Helpovi zatiaľ nevyskúšaný",
    untestedAny: "Vyšiel novší Hermes, s týmto Helpovi zatiaľ nevyskúšaný",
    untestedHint:
      "Vyskúšanú verziu prinesie aktualizácia Helpovi. Ak Hermes aktualizujete teraz, niektoré časti Helpovi môžu prestať fungovať a Helpovi nevie vrátiť Hermes na staršiu verziu.",
    ahead: "Hermes {{version}} je novší než verzie, s ktorými bol tento Helpovi vyskúšaný",
    aheadFine:
      "Všetko, čo Helpovi z Hermesu používa, v ňom stále je. Ak sa však zmenilo správanie Hermesu, tu to neuvidíte.",
    aheadUnknown: "Helpovi nedokázal skontrolovať, či v Hermese stále je všetko, čo používa.",
    aheadAffected:
      "Kým neaktualizujete Helpovi, tieto časti nemusia fungovať: {{parts}}. Hermes už neponúka niečo, čo používajú.",
    part: {
      connection: "spojenie s Hermesom",
      plugin: "doplnok Helpovi v Hermese",
      chat: "čet",
      bots: "Boty",
      groups: "skupiny",
      models: "modely a účty",
      connections: "pripojenia",
      passwords: "heslá a kľúče",
      abilities: "schopnosti",
      tasks: "úlohy",
      routines: "rutiny",
      memory: "pamäť",
      files: "súbory",
      messaging: "komunikačné aplikácie",
      computer: "počítač Botov",
      voice: "hlas",
      apps: "aplikácie",
      settings: "nastavenia servera",
    },
    starting: "Spúšťa sa aktualizácia…",
    waiting: "Čaká sa, kým dokončia prácu: {{names}}. Dovtedy Hermes nič nezmení.",
    waitingAnyone: "Čaká sa na dokončenie rozbehnutej práce. Dovtedy Hermes nič nezmení.",
    waitLeft_one:
      "Ak bude práca trvať dlhšie ako {{count}} minútu, aktualizácia sa zastaví a nič nezmení.",
    waitLeft_few:
      "Ak bude práca trvať dlhšie ako {{count}} minúty, aktualizácia sa zastaví a nič nezmení.",
    waitLeft_many:
      "Ak bude práca trvať dlhšie ako {{count}} minúty, aktualizácia sa zastaví a nič nezmení.",
    waitLeft_other:
      "Ak bude práca trvať dlhšie ako {{count}} minút, aktualizácia sa zastaví a nič nezmení.",
    stopWork: "Zastaviť prácu a aktualizovať teraz",
    cancel: "Zrušiť aktualizáciu",
    cancelling: "Ruší sa aktualizácia…",
    updating: "Aktualizuje sa Hermes…",
    fitting: "Hermes je aktualizovaný. Helpovi sa naň pripravuje…",
    steps: "Kroky Hermesu",
    passed: "Táto možnosť už nie je k dispozícii.",
    restarting: "Nový Hermes je nainštalovaný. Helpovi sa reštartuje, aby ho začal používať…",
    restartingVersion:
      "Hermes {{version}} je nainštalovaný. Helpovi sa reštartuje, aby ho začal používať…",
    done: "Nový Hermes je pripravený a vaše Boty sú znova dostupné.",
    doneVersion: "Hermes {{version}} je pripravený a vaše Boty sú znova dostupné.",
    note: "Hermes vám nechal na dokončenie jednu vec:",
    notReached:
      "Hermes je aktualizovaný, ale Helpovi sa s ním zatiaľ nevie spojiť. Pomôže oprava pripojenia.",
    failed: "Aktualizácia sa nedokončila. Ak niektorý Bot neodpovedá, opravte pripojenie.",
    refused: "Hermes aktualizáciu nespustil.",
    lost: "Helpovi stratil o aktualizácii prehľad. O chvíľu to znova skontrolujte, a ak niektorý Bot neodpovedá, opravte pripojenie.",
    cancelled: "Aktualizácia je zrušená. Nič sa nezmenilo.",
    notInstalled:
      "Tento server nebeží z inštalácie, ktorú by Helpovi vedel aktualizovať, preto Hermes aktualizujte tam, kde je nainštalovaný.",
    elsewhere:
      "Tento Hermes sa neaktualizuje odtiaľto, ale spolu s tým, v čom beží, napríklad s obrazom kontajnera.",
    hermesSays: "Odpoveď Hermesu",
  },
  whatsNew: {
    title: "Čo je nové",
    heading: "Novinky v Helpovi {{version}}",
    intro: "Helpovi sa aktualizoval. Toto pribudlo.",
    row: "Čo je nové",
    rowHint: "Čo priniesla táto verzia Helpovi",
    done: "Rozumiem",
    open: "Otvoriť",
    notes: {
      restingFaces: {
        title: "Menej práce pre váš telefón",
        body: "Tvár Bota teraz oddychuje, keď sa nič nedeje, takže aplikácia v telefóne pri otvorenom čete menej pracuje.",
      },
      appLockTime: {
        title: "Vyberte, kedy sa aplikácia v telefóne zamkne",
        body: "So zapnutým zámkom aplikácie sa vás Helpovi po krátkom pohľade do inej aplikácie už nepýta, kto ste. Sami si vyberáte, ako dlho môžete byť preč.",
      },
      accessAtHome: {
        title: "Bezpečnejšia zmena vzdialeného prístupu",
        body: "Teraz sa mení iba na počítači, kde beží Helpovi, takže si nikto omylom neodpojí vlastný telefón.",
      },
      quietUpdates: {
        title: "Aktualizácie sa inštalujú samy",
        body: "Nové verzie sa teraz inštalujú, keď Helpovi nikto nepoužíva a žiadny Bot nepracuje. Nemusíte nič robiť. Vlastník to môže vypnúť.",
      },
      worksLocally: {
        title: "Bez výpadkov na počítači, kde beží Helpovi",
        body: "Aplikácia na tomto počítači už nepotrebuje vonkajšie pripojenie. V prehliadači tam tú istú stránku otvoríte bez neho, jedným kliknutím.",
      },
      everyDevice: {
        title: "Upozornenia na všetkých vašich zariadeniach",
        body: "Telefón, prehliadače aj aplikácia pre počítač teraz dostávajú tie isté novinky naraz. Ak sa upozornenie nepodarí doručiť, Helpovi to skúsi znova.",
      },
      findSettings: {
        title: "Nájdite každé nastavenie",
        body: "Nastavenia sú v troch skupinách a vyhľadávanie nad nimi otvorí to, ktoré chcete, priamo na jeho mieste.",
      },
      keptForms: {
        title: "Rozpísaný text nezmizne",
        body: "Zavrite novú úlohu, rutinu alebo komentár v polovici a po návrate tam budú, kým je aplikácia otvorená.",
      },
      openSource: {
        title: "Helpovi má otvorený zdrojový kód",
        body: "Helpovi má teraz licenciu Apache 2.0, takže ho môžete používať, meniť a zdieľať, aj vo svojej firme.",
      },
      remoteBack: {
        title: "Vzdialený prístup sa obnoví sám",
        body: "Keď sa spojenie, cez ktoré sa Helpovi otvára odinakiaľ, zastaví, samo sa znova spustí. Obnoví ho aj oprava.",
      },
      assistantsDoAll: {
        title: "Váš AI asistent tu dokáže všetko, čo vy",
        body: "ChatGPT, Claude a ďalší pripojení asistenti už vedia, ako sa tu pracuje, a dokážu to, čo vy, vrátane práce so súbormi a nastaveniami.",
      },
      loginsFile: {
        title: "Pridajte veľa prihlásení naraz",
        body: "Exportujte heslá z prehliadača a vyberte súbor na stránke „Heslá“ daného Bota. Ktoré prihlasovacie údaje Bot dostane, určíte vy.",
      },
      fasterChat: {
        title: "V čete to ide rýchlejšie",
        body: "Na otázku Bota odpovedzte číslom vybranej možnosti, predchádzajúce správy vyvolajte šípkou nahor a odpoveď ukončite tým, že napíšete „stop“.",
      },
      lastDay: {
        title: "Rutiny sa môžu samy skončiť",
        body: "Nastavte rutine posledný deň a potom sa už nespustí.",
      },
      safeReturn: {
        title: "Staršie zálohy fungujú a návrat je bezpečnejší",
        body: "Helpovi už obnoví aj zálohy zo staršej verzie a návrat k predchádzajúcej verzii môže vrátiť aj vaše uložené údaje.",
      },
      updateReady: {
        title: "Aktualizácie sa pripravujú na pozadí",
        body: "Od ďalšej aktualizácie bude Helpovi novú verziu sťahovať a kontrolovať ešte predtým, ako ju nainštalujete, takže budete čakať kratšie.",
      },
      ownModel: {
        title: "Hlavný Bot si ponechá svoj model",
        body: "Keď hlavnému Botovi vyberiete model, zostane pri ňom, aj keď zmeníte predvolený model ostatných Botov.",
      },
      saferConnections: {
        title: "Bezpečnostná chyba je opravená",
        body: "Pre túto chybu by niekto z internetu mohol Helpovi zastaviť. Táto verzia ju odstraňuje a vy nemusíte nič robiť.",
      },
      oneYes: {
        title: "Jeden súhlas na všetku prácu",
        body: "S plným prístupom pre pracovný priestor posielajú Boty správy, menia záznamy a nakupujú do vášho limitu bez ďalšieho pýtania. Udelíte ho raz v zásadách fungovania.",
      },
      findsAndSettles: {
        title: "Hlavný Bot sa postará o to, čo nájde",
        body: "S plným prístupom trikrát denne prejde vaše prepojené účty, vybaví, čo treba, a povie vám to v čete.",
      },
      untilDone: {
        title: "Boty pokračujú, kým nie je hotovo",
        body: "Pri práci s viacerými krokmi Bot sám pokračuje, kým nie je všetko hotové. Už nemusíte písať „pokračuj“.",
      },
      wholeLists: {
        title: "Dlhé zoznamy naraz",
        body: "Bot vie pre každý riadok dlhého zoznamu niečo zodpovedať, zmeniť alebo napísať a žiadny riadok nerobí dvakrát.",
      },
      outsideAssistants: {
        title: "Helpovi z ChatGPT alebo Claude",
        body: "Pripojte AI asistenta, ktorého už používate. Pracuje tu s vašimi oprávneniami a kedykoľvek ho môžete odpojiť.",
      },
      freshChat: {
        title: "Čet odznova",
        body: "Napíšte /new a staršie správy necháte za sebou. Stále si ich môžete prečítať a Bot si ponechá pamäť, pravidlá a zručnosti.",
      },
      workspaceComputers: {
        title: "Boty pracujú iba na počítačoch pracovného priestoru",
        body: "Počítače, na ktorých beží Helpovi, využívajú naplno a na vašom telefóne ani počítači nikdy nepracujú. Z nich píšete a sledujete výsledky.",
      },
      mainBotEquips: {
        title: "Hlavný Bot vybavuje ostatné Boty",
        body: "Nástroje a oprávnenia, ktoré na prácu potrebujú, im dáva bez pýtania a potom vám to oznámi. Ak chcete rozhodovať sami, znížte na stránke hlavného Bota, nakoľko rozhoduje sám.",
      },
      botPlugins: {
        title: "Nájdite Botom doplnky",
        body: "Prezrite si nové nástroje na jednej stránke a dajte ich všetkým Botom alebo len vybraným.",
      },
      routineSkill: {
        title: "Rutiny sa riadia spísanými krokmi",
        body: "Bot si môže spísať, ako sa opakovaná práca robí a kontroluje. Každé spustenie sa tým riadi a podľa toho sa skontroluje výsledok.",
      },
      workAsApp: {
        title: "Aplikácia pre prácu, ktorá pokračuje",
        body: "Pre objednávky, produkty alebo zákazníkov, ktorých sleduje týždne, môže Bot postaviť aplikáciu s ich históriou. Spočiatku ju vidíte len vy.",
      },
      betterWay: {
        title: "Boty si všimnú, že sa točia v kruhu",
        body: "Pri dlhej práci sa Bot zastaví a opýta sa sám seba, či to nejde lepšie.",
      },
      shorterRules: {
        title: "Pravidlá ostávajú krátke",
        body: "Keď je pamäť zapnutá, Bot pre pamäť v noci skracuje spoločné pravidlá. História zmien uchováva všetky skoršie znenia.",
      },
      newName: {
        title: "Novogent sa teraz volá Helpovi",
        body: "Zmenil sa iba názov. Vaše Boty, čety, súbory aj nastavenia sú rovnaké. V telefóne nainštalujte aplikáciu Helpovi a znova sa prihláste.",
      },
      botsAfterRestart: {
        title: "Boty sa po reštarte vrátia",
        body: "Reštart alebo systémová aktualizácia počítača mohli odrezať všetky Boty. Vaše Boty teraz zostávajú pripojené.",
      },
      nextStep: {
        title: "Zaostávajúci cieľ dostane ďalší krok",
        body: "Bot, ktorý za cieľ zodpovedá, hľadá prácu, ktorá ho posunie, alebo sa spýta vás. Cieľ môžete kedykoľvek prevziať.",
      },
      secondLook: {
        title: "Dôležitú prácu skontroluje ešte niekto",
        body: "Čísla, podľa ktorých sa ľudia rozhodujú, a poštu, ktorá odchádza z firmy, skontroluje pred dokončením úlohy iný Bot. Kontrolu môžete z úlohy odobrať.",
      },
      leftToBot: {
        title: "Koniec stále tej istej otázky",
        body: "Po piatich jednoduchých „áno“ na jeden druh otázky stránka „Pre vás“ ponúkne, že ju na 90 dní prenechá Botovi.",
      },
      undoInChat: {
        title: "Vrátenie zmeny súboru priamo v čete",
        body: "Vrátenie späť je teraz pri odpovedi, ktorá zmenila súbor alebo stránku.",
      },
      asksLess: {
        title: "Pozrite sa, či sa vás Boty pýtajú menej",
        body: "Týždeň po týždni uvidíte, koľko otázok Bot položil a koľko jeho práce sa vrátilo na úpravu.",
      },
      phoneCatchesUp: {
        title: "Aplikácia v telefóne dokáže viac",
        body: "Plánujte karty, spúšťajte rutiny podľa udalostí, spravujte ľudí, poštu a pamäť a komentujte súbory z telefónu.",
      },
      ownersRead: {
        title: "Vlastníci si môžu prečítať každý čet",
        body: "Vlastník si môže otvoriť, čo ľudia píšu Botom a v skupinách, ale len čítať. Členovia ďalej vidia iba vlastné čety a tie, ktoré s nimi niekto zdieľa.",
      },
      quietTopics: {
        title: "Tiché témy sa samy odkladajú",
        body: "Téma, do ktorej 30 dní nikto nepísal, sa presunie do archívu. Pripnuté témy a tie s otvorenou prácou zostávajú. Keď do archivovanej napíšete, vráti sa.",
      },
      botMail: {
        title: "Preposielajte poštu Botovi",
        body: "Vlastník pripojí Botovi schránku na jeho stránke. Potom mu preposielajte to, s čím má pracovať. Adresy, z ktorých píšete, raz potvrďte.",
      },
      meetingNotes: {
        title: "Nechajte Bota zapisovať v hovore",
        body: "Pošlite Bota do hovoru v Google Meet z jeho stránky. Potom si prečítate zhrnutie a rozhodnutia a úlohy dáte na nástenku.",
      },
      fileVersions: {
        title: "Vráťte sa k skoršiemu súboru",
        body: "Keď Bot súbor odovzdá znova, skoršie verzie zostávajú. Otvorte súbor a porovnajte ich alebo niektorú vráťte.",
      },
      mailStyle: {
        title: "Boty vedia písať poštu ako vy",
        body: "Vyberte e-maily, ktoré ste poslali, a Boty sa naučia, ako zdravíte, odpovedáte a končíte. Vy rozhodnete, čo si z toho ponechajú.",
      },
      nameThings: {
        title: "Ukážte na tému, úlohu alebo súbor cez @",
        body: "V čete Bota napíšte @ a vyberte, čo myslíte. Bot potom prečíta presne to.",
      },
      decideAlone: {
        title: "Vyberte, ako ďaleko Boty rozhodujú samy",
        body: "Pre celú firmu, tím alebo jedného Bota nastavte Vedený, Štandardný alebo Samostatný. Správy vedeného Bota ľuďom zvonku čakajú na vás ako koncepty.",
      },
      sendsOutside: {
        title: "Boty teraz posielajú správy ľuďom zvonku",
        body: "Ak za prácou stojí niekto z firmy, správa Bota odíde a zapíše sa do Rozhodnutí. Práca, ktorú začala správa zvonku, stále čaká ako koncept. Vlastník môže v Zásadách fungovania zadržať všetky správy.",
      },
      peopleRights: {
        title: "Dajte ľuďom presne to, čo potrebujú",
        body: "Vlastníci sa dostanú ku každému Botovi. Členovi možno osobitne povoliť vytvárať Boty, používať pracovný priečinok, nastavovať rozpočty alebo pozývať ľudí.",
      },
      freshData: {
        title: "Staré údaje už neujdú pozornosti",
        body: "Zapíšte údaje, na ktorých firma stojí, Bota, ktorý ich udržiava, a akého staré môžu byť. Keď zostarnú priveľmi, ten Bot dostane úlohu ich obnoviť.",
      },
      routineChecked: {
        title: "Výsledky rutiny môže kontrolovať Bot",
        body: "Vyberte Bota, ktorý číta každý výsledok rutiny a žiada opravy. Po dvoch opravách rozhodne človek. Rutina, ktorá zlyhá, prejde na Bota o úroveň vyššie.",
      },
      signInCode: {
        title: "Kód po hesle",
        body: "V časti Prihlásenie a zabezpečenie pridajte overovaciu aplikáciu. Pri prihlásení heslom si potom vyžiada aj jej kód.",
      },
      ownLayout: {
        title: "Usporiadajte si čet po svojom",
        body: "Skryte oba bočné panely, pripnite čety navrch zoznamu a vyberte šírku správ. Ostatné zariadenia sa prispôsobia.",
      },
      menuBarPanel: {
        title: "Boty na lište Macu",
        body: "Ikona aplikácie pre počítač na lište ponúk otvorí panel s vašimi pracovnými priestormi, ich Botmi a rýchlym četom.",
      },
      makingBot: {
        title: "Sledujte, ako sa nový Bot pripravuje",
        body: "Kým Hermes nastavuje nového Bota, jeho stránka ukazuje každý dokončený krok. Môžete z nej aj odísť, Bot sa vytvorí tak či tak.",
      },
      languageLook: {
        title: "Váš jazyk a vzhľad hneď od začiatku",
        body: "Kto príde prvýkrát, najprv si vyberie jazyk a vzhľad na svojom zariadení. Predvolený je jazyk zariadenia, a ak ho Helpovi nemá, angličtina.",
      },
      securityUpdates: {
        title: "Bezpečnostné aktualizácie sa inštalujú samy",
        body: "Helpovi si už bezpečnostné aktualizácie inštaluje sám a dá o nich vedieť vlastníkovi. Kde to nejde, napríklad v Dockeri, vlastník uvidí oznámenie s postupom. Automatickú inštaláciu môže vypnúť v časti Nastavenia > Server.",
      },
      botsCall: {
        title: "Boty vám môžu zavolať",
        body: "Bot vám môže v Helpovi zavolať, keď ho o to požiadate alebo keď ide o niečo dôležité. Vy rozhodujete, ktoré Boty môžu volať a kedy.",
      },
      setupInChat: {
        title: "Nastavenie v čete s Botom",
        body: "Hlavný Bot prevedie vlastníka nastavením priamo v čete a po jeho súhlase urobí väčšinu sám.",
      },
      designedCards: {
        title: "Krajšie karty od vašich Botov",
        body: "Čo Bot nakreslí v odpovedi, je teraz na karte s voľnými okrajmi, vlastným písmom a ikonami. Boty vychádzajú z pätnástich hotových návrhov a dozvedia sa, keď sa text zle čítal alebo sa na kartu nezmestil.",
      },
      cardsEverywhere: {
        title: "Nakreslené karty nečakajú na nič zvonka",
        body: "Karta, ktorú Bot nakreslí, už nečaká na písma ani štýly z iných stránok a zobrazí sa, aj keď Helpovi otvoríte na adrese bez https.",
      },
      repliesStay: {
        title: "Odpovede ostávajú na mieste",
        body: "Odpoveď ani stránka, ktorú ste z nej otvorili na celú obrazovku, sa už nezavrie ani na chvíľu nezmizne, keď hneď po nej začne ďalšia odpoveď Bota.",
      },
      onAMac: {
        title: "Vyskúšané na Macu",
        body: "Helpovi už beží aj na Macu s čipom Apple: aplikácia pre počítač, server na pozadí, jeho aktualizácie aj Cloudflare Tunnel.",
      },
      pullToRefresh: {
        title: "Potiahnutím načítate stránku znova",
        body: "V aplikácii pridanej na plochu telefónu potiahnite stránku zhora nadol a načíta sa znova, v najnovšej verzii.",
      },
      pagesAfterUpdate: {
        title: "Stránky sa po aktualizácii otvoria",
        body: "Stránka, ktorá ostala otvorená spred aktualizácie, sama načíta novú verziu a neskončí chybou.",
      },
      memoryCap: {
        title: "Pamäť funguje s viacerými modelmi",
        body: "Pamäť si teraz od každého modelu pýta odpoveď tak, ako to daný model očakáva. Poznatky z konverzácií tak dokážu získať aj modely ako DeepSeek.",
      },
      notePlaces: {
        title: "Upozornenia otvoria správne miesto",
        body: "Upozornenie na odpoveď Bota otvorí čet priamo pri nej, aj v aplikácii pridanej na plochu telefónu. Žiadosť o prevzatie počítača otvorí práve tú žiadosť.",
      },
      memoryFormat: {
        title: "Pamäť sa učí s viacerými modelmi",
        body: "Model pre pamäť, ktorý odmieta požadovaný formát odpovede, teraz odpovie aj bez neho. Pamäť si tak uchová, čo sa z konverzácií naučila.",
      },
      liveChat: {
        title: "Odpovede, ktoré môžete sledovať",
        body: "Odpoveď vidíte už počas toho, ako ju Bot píše, aj na telefóne. Upravená správa sa zobrazí hneď a texty z krokov Bota sa dajú skopírovať.",
      },
      pauseAll: {
        title: "Pozastaviť všetky",
        body: "Jeden prepínač pozastaví všetky Boty. Rutiny a nové odpovede počkajú, kým ich niekto znova nespustí, a rozbehnutá práca sa dokončí.",
      },
      forYou: {
        title: "„Pre vás“ ako zoznam",
        body: "Čo na vás čaká, je v jednom zozname, najnovšie hore. Každá vec sa otvorí vedľa neho, tam na ňu odpoviete a odpoveď môžete aj odvolať.",
      },
      views: {
        title: "Zobrazenia pre údaje Bota",
        body: "Boty môžu výsledky v odpovediach ukázať v uloženom zobrazení. Všetky zobrazenia pracovného priestoru nájdete na stránke „Zobrazenia“, kde ich môžete aj odstrániť.",
      },
      calls: {
        title: "Hovory, ktoré vás počúvajú naživo",
        body: "Bot vás v hovore počúva, už kým hovoríte, odpovedá vo vašom jazyku a začne rozprávať, ešte kým sa zvyšok zvuku pripravuje.",
      },
      planBudget: {
        title: "Koľko ostáva z plánu",
        body: "Pri Botovi, ktorý ide na plán, ukazuje stránka „Rozpočet“, koľko z plánu ešte ostáva.",
      },
      restoreBackup: {
        title: "Obnovenie zálohy v aplikácii",
        body: "Vy alebo Bot môžete pracovný priestor obnoviť zo zálohy na stránke „Zálohy“.",
      },
      usageHistory: {
        title: "História využitia",
        body: "Koľko stáli Boty a koľko tokenov minuli podľa služby, modelu a Bota za 7, 30 alebo 90 dní.",
      },
      pageLinks: {
        title: "Odkazy na správnu stránku",
        body: "Keď vás Bot nasmeruje na nejaké nastavenie, odkaz otvorí danú stránku v aplikácii. Ak stojí samostatne, zobrazí sa ako karta.",
      },
      reviews: {
        title: "Posúďte možnosti od Bota jednu po druhej",
        body: "Každú možnosť, ktorú vám Bot dá posúdiť, schváľte, zmeňte s poznámkou alebo preskočte. Potom ich odošlite naraz.",
      },
      tasksLine: {
        title: "Otvorené úlohy Bota nad četom",
        body: "Riadok nad poľom na správu ukazuje, čo má Bot ešte urobiť. Každú úlohu z neho aj otvoríte.",
      },
      learning: {
        title: "Vyberte, ako sa Bot učí",
        body: "Na stránke pamäti Bota môžete samostatné učenie zapnúť či vypnúť, alebo nastaviť, aby sa Bot pred uložením najprv opýtal.",
      },
      filePanel: {
        title: "Súbory sa otvárajú vedľa četu",
        body: "Súbor, ktorý vám Bot odovzdá, sa otvorí v bočnom paneli, takže pri čítaní neodídete z konverzácie.",
      },
    },
  },
  about: {
    title: "Informácie",
    versionRow: "Verzia",
    hermes: "Hermes",
    connection: "Pripojenie",
    connected: "Pripojené",
    notConnected: "Nepripojené",
    chats: "Kde sú vaše čety",
    chatsLine: "V Hermese na tomto serveri.",
    license: "Licencia",
    licenseLine:
      "Apache License 2.0. Helpovi je zadarmo a s otvoreným zdrojovým kódom, aj pre firmy.",
    diagnostics: "Stiahnuť diagnostický súbor",
    diagnosticsPreparing: "Pripravuje sa…",
    diagnosticsFooter:
      "Verzie a nastavenia pre podporu. Pri kľúčoch je uvedené iba to, či sú nastavené. Správy, pamäť ani súbory v ňom nie sú. Nič sa nikam neposiela.",
    diagnosticsFailed: "Diagnostický súbor sa nepodarilo pripraviť. Skúste to znova.",
  },
};
