import type { Translated } from "../../translation";

export const installer: Translated = {
  common: {
    yes: "ano",
    no: "ne",
    cancelled:
      "Zastaveno. Dokončené kroky zůstávají, jak jsou. Pokračovat můžete novým spuštěním příkazu.",
    needsAnswer:
      "Chybí odpověď na otázku „{{question}}“. Spusťte příkaz v terminálu, nebo odpověď zadejte jako volbu (helpovi help).",
  },
  companion: {
    title: "Propojit Hermes s existujícím pracovním prostorem",
    origin:
      "Zadejte adresu HTTPS pracovního prostoru. Přímo na serveru můžete použít http://127.0.0.1 s portem serveru.",
    name: "Pojmenujte instalaci Hermesu na tomto počítači. Pod stejným názvem ji později znovu propojíte.",
    invalidName:
      "Použijte 1 až 32 znaků: malá písmena bez diakritiky (a až z), číslice nebo spojovníky. Začněte písmenem nebo číslicí.",
    invalidOrigin: "Zadejte jen adresu pracovního prostoru. Vzdálené připojení vyžaduje HTTPS.",
    secret:
      "Zadejte jednorázový párovací kód. Najdete ho v pracovním prostoru v Nastavení > Server.",
    code: "Zadejte celý párovací kód.",
    restore: "Obnovit na tomto počítači ztracenou instalaci Hermesu ze zálohy pracovního prostoru?",
    renewCode:
      "V Nastavení > Server získejte pro ztracenou instalaci nový kód a zadejte ho sem. Kód určuje, ke kterému pracovnímu prostoru instalace patří.",
    backupFile: "Zadejte úplnou cestu k záloze .age od vlastníka, uložené na tomto počítači.",
    invalidFile: "Zadejte úplnou cestu k existujícímu souboru .age.",
    installation: "V Nastavení > Server zkopírujte ID ztracené instalace a zadejte ho sem.",
    invalidInstallation: "Zadejte celé ID instalace i se spojovníky.",
    restoring: "Obnovování vybrané instalace Hermesu",
    restoreFailed:
      "Instalaci se nepodařilo obnovit. Zkontrolujte zálohu, pracovní prostor a ID instalace. Pokud chcete obnovit jinou, zadejte nový název.",
    incomplete:
      "V této složce už jsou data. Pokud chcete obnovit zálohu, začněte znovu s názvem, který se ještě nepoužívá.",
    retry:
      "Tato instalace čeká na spárování. Otevřete instalátor, zadejte stejný název i adresu pracovního prostoru a v Nastavení > Server pro ni získejte nový kód.",
    foreign: "Tento název patří jinému pracovnímu prostoru. Vyberte jiný.",
    busy: "Tato instalace Hermesu se právě páruje nebo na ní probíhá údržba. Počkejte, až to skončí.",
    protected: "V této složce jsou samostatné instalace Hermesu. Odeberte Helpovi bez smazání dat.",
    options:
      "Údržba tohoto propojení nevyžaduje aktualizaci Hermesu ani smazání dat. Vynechte --hermes a --purge.",
    missing:
      "Spárovaná instalace s tímto názvem neexistuje. Zkontrolujte název, nebo Hermes spárujte znovu.",
    incompatible:
      "Tato instalace potřebuje Hermes {{min}} nebo novější a jeho klienta brány. Zkontrolujte, jaká verze je na tomto počítači.",
    working:
      "Nepodařilo se ověřit, že Boti právě nepracují. Zkontrolujte Hermes a počkejte, až se rozdělaná práce dokončí.",
    older:
      "Tento balíček je starší než nainstalovaná verze. Použijte rollback se stejným názvem instalace.",
    affected: "Změna se dotkne Botů v instalaci {{name}}: {{bots}}.",
    maintained:
      "Instalace {{name}} je znovu propojená s pracovním prostorem (Helpovi {{version}}).",
    removed:
      "Služba pro propojení a nainstalované verze jsou odebrané. Složka Hermesu, spárování i pracovní prostor zůstaly beze změny.",
    maintenanceFailed:
      "Údržba selhala. Než to zkusíte znovu, zkontrolujte soubory této instalace a její propojení s pracovním prostorem.",
    recovered:
      "Předchozí verze je zpět. Pokud chcete změnu zkusit znovu, spusťte příkaz ještě jednou.",
    recoveryFailed:
      "Obnovení se nepodařilo dokončit. Zkontrolujte Hermes a propojení s pracovním prostorem a pak spusťte repair se stejným názvem.",
    unavailable: "Na tomto počítači nejde spustit služba na pozadí.",
    pairing: "Kontrola pracovního prostoru a instalace Hermesu",
    failed:
      "Propojení se nepodařilo ověřit. Zkontrolujte adresu a vyžádejte si od vlastníka pracovního prostoru nový kód.",
    done: "Hermes je spárovaný. Jak dopadly kontroly přístupu, zjistíte v Nastavení > Server.",
  },
  help: {
    companion: "Propojí samostatnou instalaci Hermesu s existujícím pracovním prostorem",
    usage: "Použití: helpovi <command> [options]",
    onboard: "Nainstaluje Helpovi na tento počítač nebo spustí instalaci znovu",
    doctor: "Zkontroluje počítač, Hermes i instalaci a nic nezmění",
    repair: "Znovu najde Hermes a opraví, co brání Helpovi v propojení",
    status: "Ukáže instalaci a jestli odpovídá",
    control: "Spustí, zastaví nebo restartuje server (i jeho tunel)",
    logs: "Ukáže výstup serveru; -f ho sleduje průběžně, --tunnel ukáže výstup tunelu",
    update:
      "Nainstaluje tuto verzi a restartuje; když to verze vyžaduje nebo s volbou --hermes, aktualizuje nejdřív Hermes",
    updateCheck:
      "Vyzkouší aktualizaci na kopii dat a řekne, co by udělala; běžící verze se nezmění",
    rollback:
      "Vrátí verzi nainstalovanou před touto; s volbou --data vrátí i data uložená před aktualizací",
    connect: "Změní, jak se lidé k Helpovi dostanou",
    quick: "Otevře dočasnou veřejnou adresu bez účtu Cloudflare; platí, dokud nestisknete Ctrl+C",
    serve: "Spustí server v tomto terminálu (tento příkaz používá služba)",
    uninstall: "Odebere služby a nainstalované verze; s --purge smaže i data",
    backup: "Hned zálohuje celou instalaci, stejně jako naplánované zálohování",
    restore: "Nahradí data této instalace zálohou; zeptá se na obnovovací klíč",
    options: "Volby:",
    home: "Složka instalace (výchozí je ~/.helpovi)",
    lang: "Jazyk těchto zpráv",
    yes: "Na nic se neptá a u každé otázky použije výchozí odpověď",
    access: "Jak se lidé k Helpovi dostanou, bez ptaní",
    memory: "Jestli pro paměť připravit službu Honcho v Dockeru, bez ptaní",
  },
  system: {
    title: "Tento počítač",
    checking: "Kontrola počítače",
    checked: "Počítač zkontrolován",
    lowMemory:
      "Tento počítač má méně než 2 GB paměti RAM. Boti můžou běžet pomalu nebo se zastavit.",
    lowDisk: "Na disku je volných méně než 5 GB.",
    inContainer:
      "Vypadá to na kontejner. V kontejneru je jednodušší použít image Helpovi (deploy/docker).",
  },
  node: {
    looking: "Hledání Node pro server Helpovi",
    hermes: "Node {{version}} z Hermesu",
    system: "Node {{version}} na tomto počítači ({{path}})",
    installing: "Hermes instaluje svůj Node",
    installFailed: "Hermes svůj Node nenainstaloval (návratový kód {{code}}).",
    missing:
      "Hermes ani tento počítač nemá Node {{min}} nebo novější a Hermesu se ho nepodařilo nainstalovat.",
  },
  report: {
    os: "{{name}} ({{arch}})",
    memory: "Paměť RAM: volných {{free}} GB z {{total}} GB",
    disk: "Disk: volných {{free}} GB",
    service: "Služby na pozadí: {{manager}}",
    serviceNone: "Bez správce služeb na pozadí; Helpovi běží jen v otevřeném terminálu",
    linger:
      "Služby účtu {{user}} se při odhlášení zastaví. Aby Helpovi běžel dál, spusťte jednou: sudo loginctl enable-linger {{user}}",
    container: "Běží v kontejneru",
    root: "Běží pod účtem root. Pro Boty je bezpečnější běžný účet.",
    tools: "Nalezeno: {{tools}}",
    hermesNone: "Na tomto počítači není Hermes",
    hermesWsl:
      "Uvnitř Linuxu na tomto počítači (WSL) je nainstalovaný Hermes: {{path}}. Helpovi potřebuje Hermes přímo ve Windows. Chcete-li přenést jeho agenty, spusťte v Linuxu hermes backup, a až bude Hermes nainstalovaný ve Windows, spusťte tam hermes import se souborem, který vznikl.",
    hermesBroken: "nejde spustit: {{error}}",
    hermesMethod: "instalace přes {{method}} ve složce {{dir}}",
    hermesOld: "starší než {{min}}, nejstarší verze, se kterou Helpovi funguje",
    hermesNoClient: "tento Hermes nemá klienta brány pro Node; aktualizujte ho",
    hermesDesktop: "Je tu aplikace Hermesu pro počítač: {{path}}",
    hermesContainer: "Běží kontejner s Hermesem: {{name}}",
    homeMissing: "{{path}} zatím neexistuje",
    home: "{{path}}",
    homeProfiles_one: "{{count}} agent: {{names}}",
    homeProfiles_few: "{{count}} agenti: {{names}}",
    homeProfiles_many: "{{count}} agenta: {{names}}",
    homeProfiles_other: "{{count}} agentů: {{names}}",
    homeModel: "Model: {{model}} ({{provider}})",
    homeNoModel: "Zatím bez modelu",
    homeGatewayUp: "Brána běží (v{{version}})",
    homeGatewayDown: "Brána neběží",
    homePluginOn: "Plugin Helpovi je zapnutý ({{target}})",
    homePluginOff: "Plugin Helpovi je propojený, ale vypnutý ({{target}})",
    homeBotMode: "Už obsahuje Boty Helpovi",
  },
  hermes: {
    title: "Hermes",
    looking: "Hledání Hermesu",
    shared:
      "Zastaveno, protože změna Hermesu by mohla přerušit práci jinde: {{names}}. Než ho aktualizujete nebo opravíte, zjistěte, které instalace ho sdílejí.",
    unknown: "neznámá místní instalace",
    found_one: "Nalezena {{count}} instalace Hermesu",
    found_few: "Nalezeny {{count}} instalace Hermesu",
    found_many: "Nalezeno {{count}} instalace Hermesu",
    found_other: "Nalezeno {{count}} instalací Hermesu",
    oldQuestion: "Hermes {{version}} je starší než {{min}}. Co s ním?",
    update: "Aktualizovat tento Hermes",
    install: "Nainstalovat nový Hermes oficiálním instalátorem",
    folder: "Je v jiné složce",
    folderQuestion: "Ve které složce je váš Hermes?",
    folderEmpty: "V této složce žádný Hermes není. Vyberte tu, kde je soubor config.yaml Hermesu.",
    folderTaken:
      "Tato složka patří Helpovi nainstalovanému na tomto počítači. Vyberte jinou složku.",
    folderNoProgram:
      "V této složce jsou agenti Hermesu, ale ne program, který je spouští. Vyberte jinou složku. Chcete-li tyto agenty zachovat, zrušte to, začněte znovu, nainstalujte nový Hermes a na otázku, kde Boti bydlí, uveďte tuto složku.",
    stop: "Tady skončit",
    stopHint: "Nainstalujte Hermes ručně a pak spusťte příkaz znovu",
    missingQuestion:
      "Na tomto počítači není Hermes, který by Helpovi mohl použít. Nainstalovat ho teď?",
    namedBroken:
      "Hermes vybraný pro Helpovi nejde spustit ({{bin}}: {{problem}}). Nic se nezměnilo. Opravte ho nebo vyberte jiný a pak příkaz spusťte znovu.",
    namedNoClient:
      "Hermes vybraný pro Helpovi ({{bin}}) nemá klienta brány pro Helpovi. Nic se nezměnilo. Aktualizujte ho nebo vyberte jiný a pak příkaz spusťte znovu.",
    stopped: "Zastaveno. Nainstalujte Hermes ({{url}}) a pak znovu spusťte helpovi onboard.",
    stopped_app:
      "Zastaveno. Nainstalujte Hermes ({{url}}) a pak na tento počítač znovu nainstalujte Helpovi.",
    updating: "Aktualizace Hermesu jeho vlastním nástrojem",
    updateFailed: "Aktualizace Hermesu skončila s kódem {{code}}.",
    installing: "Běží instalátor Hermesu ({{url}})",
    installFailed: "Instalátor Hermesu skončil s kódem {{code}}.",
    installerChanged:
      "Stažený instalátor Hermesu není takový, jaký Helpovi čeká ({{url}}). Nic se nespustilo.",
    installerUnreachable:
      "Instalátor Hermesu se nepodařilo stáhnout ({{url}}). Nic se nespustilo. Zkontrolujte připojení tohoto počítače k internetu.",
    retry: "Zkusit znovu",
    installed: "Hermes nainstalován",
    notSettled:
      "Ani po instalaci a aktualizaci tu není Hermes, který by Helpovi mohl použít. Víc zjistí helpovi doctor.",
    notSettled_app:
      "Ani po instalaci a aktualizaci tu není Hermes, který by Helpovi mohl použít. Víc zjistíte v nabídce Helpovi na tomto počítači > Zkontrolovat tento počítač.",
    preparing: "Příprava Hermesu pro pracovní prostor",
    prepared: "Hermes připraven",
  },
  home: {
    title: "Složky Hermesu",
    question: "Kde mají být Boti pracovního prostoru?",
    separate: "Ve vlastní složce Hermesu (doporučeno)",
    separateHint: "{{path}}; váš Hermes zůstane beze změny",
    existing: "Ve vašem Hermesu",
    existingHint_one: "{{path}}; z {{count}} agenta se stane Bot",
    existingHint_few: "{{path}}; ze {{count}} agentů se stanou Boti",
    existingHint_many: "{{path}}; z {{count}} agenta se stanou Boti",
    existingHint_other: "{{path}}; z {{count}} agentů se stanou Boti",
    existingNew: "{{path}}, vytvoří se teď",
    folder: "V Hermesu v jiné složce",
    sharedGateway: "Brána vašeho Hermesu běží; Helpovi ji bude používat taky.",
  },
  workspace: {
    question: "Složka pro soubory a projekty Botů",
    absolute: "Zadejte úplnou cestu: začíná znakem /, ve Windows písmenem disku.",
    inRepository:
      "{{repository}} je repozitář git. Boti, kteří by v něm pracovali, by ho brali jako svůj projekt.",
  },
  port: {
    invalid: "{{port}} není číslo portu (od 1 do 65535).",
    moved: "Port {{from}} je obsazený; Helpovi použije {{to}}.",
    busy: "Port {{port}} používá jiný program.",
  },
  access: {
    question: "Jak se lidé k Helpovi dostanou?",
    addressUsed: "Tuto adresu používá jiný pracovní prostor. Vyberte jinou.",
    invalidHostname: "Zadejte název hostitele, například helpovi.example.com, bez https://.",
    local: {
      label: "Jen z tohoto počítače",
      hint: "http://localhost; přístup odjinud můžete kdykoli přidat v Nastavení > Vzdálený přístup nebo příkazem helpovi connect",
      hint_app:
        "http://localhost; přístup odjinud můžete kdykoli přidat v nabídce Helpovi na tomto počítači",
    },
    lan: {
      label: "Z místní sítě",
      hint: "Telefony ve stejné síti otevřou {{address}}",
      none: "Tento počítač nemá adresu v místní síti.",
      passkeys:
        "Prohlížeče povolují přístupové klíče a oznámení jen přes HTTPS nebo na localhost. Na adrese v místní síti se přihlašujte heslem.",
    },
    cloudflare: {
      label: "Cloudflare Tunnel (doporučeno pro přístup odjinud)",
      hint: "Stálá adresa https na vaší doméně bez otevřeného portu; doménu musíte mít v účtu Cloudflare",
      hostname: "Adresa na vaší doméně",
      downloading: "Stahování nástroje cloudflared",
      downloaded: "Nástroj cloudflared stažen",
      needsLogin:
        "Přihlášení ke Cloudflare potřebuje prohlížeč. Spusťte v terminálu helpovi connect, nebo vyberte způsob s tokenem (cloudflare-token).",
      loginNote:
        "V prohlížeči se otevře stránka Cloudflare: přihlaste se, vyberte doménu a potvrďte. Pokud se prohlížeč neotevře, použijte odkaz, který vypíše cloudflared.",
      loginFailed: "Přihlášení ke Cloudflare se nedokončilo.",
      downloadFailed: "Nástroj cloudflared se nepodařilo stáhnout.",
      creating: "Nastavování tunelu",
      tunnelFailed: "Tunel se nepodařilo nastavit.",
      routing: "Směrování adresy na tunel",
      recordExists: "{{host}} už někam směřuje. Nasměrovat místo toho na tento tunel?",
      routeFailed: "Záznam DNS se nepodařilo vytvořit.",
    },
    cloudflareToken: {
      label: "Cloudflare Tunnel s tokenem",
      hint: "Tunel vytvoříte v dashboardu Cloudflare a sem vložíte jeho token; prohlížeč tu není potřeba",
      steps:
        "1. V dashboardu Cloudflare: Zero Trust > Networks > Tunnels > Create a tunnel (Cloudflared).\n2. Přidejte public hostname a jako službu nastavte {{service}}\n3. Z instalačního příkazu, který se tam ukáže, zkopírujte token (dlouhý text za --token).",
      token: "Token tunelu",
      invalid: "Toto nevypadá jako token tunelu.",
    },
    tailscale: {
      label: "Tailscale (soukromá síť)",
      ready: "Vaše zařízení v síti Tailscale otevřou https://{{name}}",
      stopped: "Tailscale je nainstalovaný, ale není připojený. Nejdřív spusťte tailscale up.",
      missing: "Tailscale není nainstalovaný (tailscale.com/download).",
      serving: "Zapínání adresy v síti Tailscale",
      serveFailed:
        "Příkaz tailscale serve selhal. Možná je potřeba v administraci Tailscale zapnout pro vaši síť HTTPS. Aby fungoval bez sudo, spusťte jednou: sudo tailscale set --operator=$USER",
    },
    proxy: {
      address: "IP adresa počítače s proxy (jen podle něj Helpovi pozná, kdo přichází)",
      invalidAddress: "Zadejte IP adresu, například 192.168.1.10.",
      label: "Vlastní doména a reverse proxy",
      hint: "Caddy, nginx, Traefik nebo jiná proxy před tímto počítačem",
      url: "Adresa, kterou lidé otevřou",
      invalid: "Zadejte celou adresu, například https://helpovi.example.com.",
      remote:
        "Běží proxy na jiném počítači? Pak bude Helpovi dostupný v síti, ne jen na tomto počítači.",
      snippet: "Nastavení proxy (uložené i ve složce {{folder}})",
    },
  },
  app: {
    installing: "Instalace Helpovi",
    installed: "Helpovi {{folder}} nainstalován",
  },
  plugin: {
    enabling: "Zapínání pluginu Helpovi v Hermesu",
    enabled: "Plugin zapnut",
    keptFolder: "Složka pluginu zůstala, jak je",
    keptFolderNote:
      "Hermes už má vlastní složku plugins/helpovi, takže zůstala beze změny. Pokud chcete použít plugin z této verze, odeberte ji a spusťte příkaz znovu.",
    reloading: "Načítání nového pluginu do Hermesu",
    reloaded_one: "Hermes používá nový plugin pro {{count}} Bota",
    reloaded_few: "Hermes používá nový plugin pro {{count}} Boty",
    reloaded_many: "Hermes používá nový plugin pro {{count}} Bota",
    reloaded_other: "Hermes používá nový plugin pro {{count}} Botů",
    noGateway: "Brána Hermesu neběží; nový plugin načte, až se spustí",
    notReloaded: "Hermes zůstal u předchozího pluginu",
    reloadFailed:
      "Dokud se brána Hermesu nerestartuje (hermes gateway restart), platí předchozí plugin pro: {{bots}}.",
    reloadFailed_app:
      "Dokud se brána Hermesu nerestartuje, třeba při restartu tohoto počítače, platí předchozí plugin pro: {{bots}}.",
  },
  gateway: {
    installing: "Nastavování brány Hermesu jako služby",
    installed: "Služba brány Hermesu připravena",
    failed:
      "Službu brány Hermesu se nepodařilo nastavit; server Helpovi bránu spustí, až ji bude potřebovat",
    stopping: "Zastavování brány Hermesu pro Boty Helpovi",
    stopped: "Brána Hermesu zastavena",
    notStopped: "Brána Hermesu se nezastavila; dokud neskončí, její Boti pracují dál",
    checking: "Kontrola propojení Helpovi s Hermesem",
    reachable: "Helpovi je propojený s Hermesem",
    unreachable: "Hermes Helpovi neodpovídá",
    reasonTitle: "Hermes hlásí",
    repairLater:
      "Dokud se Helpovi s Hermesem nepropojí, Boti nemůžou odpovídat. Až příčinu uvedenou výše vyřešíte, spusťte helpovi repair, který propojení zkontroluje a opraví.",
    repairLater_app:
      "Dokud se Helpovi s Hermesem nepropojí, Boti nemůžou odpovídat. Až příčinu uvedenou výše vyřešíte, vyberte v nabídce Helpovi na tomto počítači > Opravit propojení s Hermesem.",
  },
  service: {
    installing: "Nastavování služby na pozadí",
    installed: "Služba připravena ({{manager}})",
    starting: "Spouštění Helpovi",
    started: "Helpovi spuštěn",
    unavailable: "Tento počítač nemá správce služeb na pozadí; Helpovi spouštějte ručně.",
    linger:
      "Služby účtu {{user}} se při odhlášení zastaví. Aby Helpovi běžel dál, spusťte jednou: sudo loginctl enable-linger {{user}}",
    lingerOn: "Helpovi poběží i po odhlášení",
    runYourself: "Helpovi spustíte příkazem",
  },
  health: {
    waiting: "Čekání na odpověď serveru",
    up: "Server odpovídá (v{{version}})",
    timeout: "Server do 90 sekund neodpověděl",
    failed: "Helpovi se nespustil.",
    logsTitle: "Důvod zjistíte příkazem",
  },
  done: {
    title: "Helpovi je připravený",
    open: "Otevřete {{url}}",
    addresses: "Odpovídá i na adresách:",
    ownerLink:
      "Na tomto odkazu vytvořte účet vlastníka pracovního prostoru; instalační kód je v něm obsažený:",
    ownerCode: "Instalační kód, pokud budete adresu psát ručně: {{code}}",
    model: "Aplikace si pak řekne o účet pro model a první Bot už bude čekat v chatu.",
    connectLater: "Pro přístup z telefonu nebo odjinud: helpovi connect",
    outro: "Hotovo.",
  },
  onboard: {
    title: "Helpovi {{version}}",
    again:
      "Helpovi {{version}} už je nainstalovaný ve složce {{home}}. Data pracovního prostoru zůstanou a změní se jen to, co vyberete.",
    applying: "Instalace",
    stopped: "Instalace zastavena.",
  },
  doctor: {
    title: "Kontrola Helpovi",
    noInstall: "Helpovi zatím není ve složce {{home}} nainstalovaný (helpovi onboard).",
    noInstall_app: "Helpovi zatím není ve složce {{home}} nainstalovaný.",
    done: "Kontrola skončila; nic se nezměnilo.",
  },
  status: {
    title: "Instalace",
    version: "Verze {{version}} ({{root}})",
    address: "Adresa: {{url}}",
    access: "Přístup: {{kind}}",
    workspace: "Pracovní složka: {{path}}",
    hermes: "Hermes: {{bin}}, složka {{home}}",
    server: "Služba serveru: {{state}}",
    tunnel: "Služba tunelu: {{state}}",
    noService: "Bez služby na pozadí; spouští se ručně",
    up: "Odpovídá (v{{version}})",
    down: "Neodpovídá",
    ownerLink: "Registrace vlastníka (do vytvoření prvního účtu): {{link}}",
    memory: "Paměť (Honcho): {{url}}, {{state}}",
    memoryUp: "běží",
    memoryDown: "zastaveno",
    memoryUnknown: "Docker neodpovídá",
    kinds: {
      local: "jen z tohoto počítače",
      lan: "z místní sítě",
      cloudflare: "Cloudflare Tunnel",
      "cloudflare-token": "Cloudflare Tunnel s tokenem",
      tailscale: "Tailscale",
      proxy: "vlastní doména a reverse proxy",
    },
  },
  manage: {
    notInstalled: "Helpovi není ve složce {{home}} nainstalovaný (helpovi onboard).",
    notInstalled_app: "Helpovi není ve složce {{home}} nainstalovaný.",
    noService: "Tato instalace nemá službu na pozadí; spusťte ji příkazem helpovi serve.",
    noService_app:
      "Tato instalace běží bez služby na pozadí, takže ji aplikace nemůže spustit ani zastavit.",
    started: "Spuštěno",
    stopped: "Zastaveno",
    restarted: "Restartováno",
    restartYourself: "Aby se použila nová verze, restartujte běžící helpovi serve.",
    restartYourself_app: "Aby se použila nová verze, restartujte Helpovi tam, kde běží.",
  },
  memory: {
    ask: "Nastavit na tomto počítači paměť? Helpovi teď do Dockeru stáhne Honcho, službu pro paměť, a spustí ji, až v aplikaci vyberete modely pro paměť.",
    preparing: "Stahování služby Honcho pro paměť (napoprvé to trvá několik minut)",
    prepared: "Služba Honcho pro paměť stažena",
    turnOn:
      "Paměť zapnete v aplikaci: v Nastavení > Paměť vyberte modely a pak klikněte na Nastavit paměť.",
    elsewhere:
      "Paměť běží na službě Honcho. V Linuxu a macOS ji Helpovi nastaví sám; na tomto počítači propojte v aplikaci v Nastavení > Paměť službu Honcho, kterou už někde provozujete.",
    docker: {
      missing:
        "Paměť běží na službě Honcho v Dockeru a ten na tomto počítači není. Nainstalujte Docker s Compose a pak paměť nastavte v aplikaci v Nastavení > Paměť.",
      stopped:
        "Paměť běží na službě Honcho v Dockeru a ten není spuštěný. Spusťte Docker a pak paměť nastavte v aplikaci v Nastavení > Paměť.",
      denied:
        "Paměť běží na službě Honcho v Dockeru a ten tento účet odmítá. Přidejte účet do skupiny docker a pak paměť nastavte v aplikaci v Nastavení > Paměť.",
    },
    problems: {
      unsupported: "Službu Honcho pro paměť nastaví Helpovi sám jen v Linuxu a macOS.",
      noDocker: "Chybí Docker s Compose.",
      dockerStopped: "Docker neběží.",
      dockerDenied: "Docker tento účet odmítá.",
      portsBusy: "Porty, které potřebuje služba Honcho, používá jiný program.",
      download:
        "Službu Honcho se nepodařilo stáhnout; zkuste to znovu v aplikaci v Nastavení > Paměť.",
      start: "Služba Honcho se nespustila.",
      timeout: "Služba Honcho včas neodpověděla.",
      database: "Databázi paměti se nepodařilo přečíst nebo zapsat.",
    },
    failed:
      "Službu Honcho se nepodařilo připravit; zkuste to znovu v aplikaci v Nastavení > Paměť.",
    updating: "Aktualizace služby Honcho pro paměť",
    updated: "Služba Honcho pro paměť je aktuální",
    updateFailed: "Služba Honcho pro paměť se neaktualizovala",
    updateFailedNote:
      "Služba Honcho běží dál ve starší verzi. Zkontrolujte, jestli běží Docker, a spusťte aktualizaci znovu.",
  },
  update: {
    title: "Aktualizace Helpovi",
    done: "Aktualizováno.",
    same: "Helpovi {{version}} už v tomto sestavení běží.",
    older:
      "Tento balíček obsahuje verzi {{version}}, starší než nainstalovaná {{installed}}. Ke starší verzi se vrátíte příkazem helpovi rollback.",
    older_app:
      "Tato aplikace obsahuje verzi {{version}}, starší než nainstalovaná {{installed}}. Ke starší verzi se vrátíte v nabídce Helpovi na tomto počítači > Vrátit předchozí verzi.",
    busy: "Právě probíhá zálohování nebo obnovení. Aktualizujte, až skončí.",
    checkTitle: "Kontrola aktualizace na Helpovi {{version}}",
    checkInstalled: "Balíčky nové verze jdou nainstalovat",
    checkBefore: "Než začnete s aktualizací",
    checkOneWay:
      "Tato aktualizace dá Botům nová ID a po úspěšném dokončení ji helpovi rollback nevrátí zpět. Nejdřív si udělejte kopii disku tohoto počítače.",
    checkHermes: "Aktualizace převede na nejnovější verzi i Hermes, což nejde vrátit zpět.",
    checkUntried:
      "Kontrola neumí vyzkoušet spuštění nové verze. Pokud se nespustí, aktualizace vrátí tuto verzi.",
    checkDone:
      "Aktualizace na kopii vašich dat prošla. Nic se nezměnilo: Helpovi {{version}} běžel celou dobu. Novou verzi nainstalujete příkazem helpovi update.",
    checkFailed:
      "Aktualizace by se tady zastavila. Nic se nezměnilo: Helpovi {{version}} běžel celou dobu.",
    diskFilled:
      "Při ukládání databáze paměti došlo místo na disku. Uvolněte ho a spusťte aktualizaci znovu.",
    noRoom: "Aktualizace potřebuje na tomto disku volných {{needed}}, k dispozici je {{free}}.",
    hermesNeeded:
      "Tato verze potřebuje Hermes {{min}} nebo novější, nainstalovaný je {{version}}. Hermes se aktualizuje, až se nová verze vyzkouší na kopii vašich dat.",
    hermesOld:
      "Hermes má pořád verzi {{version}}, ale tato verze Helpovi potřebuje {{min}} nebo novější. Helpovi se nezměnil. Aktualizujte Hermes a pak znovu Helpovi.",
    hermesUntested:
      "Tato verze Helpovi ještě není vyzkoušená s Hermesem {{version}}; nejnovější vyzkoušený je {{tested}}. Jestli to má vliv na některou část Helpovi, zjistíte v Nastavení > Server.",
    stopping: "Zastavování serveru",
    stopped: "Server zastaven",
    saving: "Ukládání databáze v současném stavu",
    saved: "Databáze uložena do souboru {{file}}",
    savingMemory: "Ukládání databáze paměti",
    memorySaved: "Databáze paměti uložena do souboru {{file}}",
    memoryNotSaved:
      "Databázi paměti se nepodařilo uložit, takže paměť tentokrát zůstává ve své současné verzi.",
    memoryKept:
      "Paměť zůstává ve své současné verzi, protože její databázi se nepodařilo předem uložit.",
    trying: "Zkouška databázových změn nové verze na kopii",
    tried_one: "{{count}} změna databáze proběhla bez potíží",
    tried_few: "{{count}} změny databáze proběhly bez potíží",
    tried_many: "{{count}} změny databáze proběhlo bez potíží",
    tried_other: "{{count}} změn databáze proběhlo bez potíží",
    noChanges: "Tato verze v databázi nic nemění",
    transferring: "Ověřování ID Botů a záznamů pracovního prostoru",
    transferred: "Záznamy pracovního prostoru a vazby na Boty ověřeny",
    incompatible:
      "Toto sestavení neumí otevřít všechny pracovní prostory. Vyberte takové, které je podporuje.",
    protected:
      "V této instalaci jsou další pracovní prostory. Odinstalujte ji bez smazání jejich dat.",
    savedTransfer:
      "Předchozí databáze pro toto sestavení už existuje. Její soubory pro obnovení zůstaly zachované.",
    uncertain:
      "Některé záznamy se nepodařilo ověřit. Použijte původní instalaci Hermesu, historii Botů a pracovní prostor.",
    unverified: {
      home: "{{subject}} neodpovídá tomu, s čím se tato instalace nastavovala. Vraťte původní složku Hermesu, odkaz na plugin a pracovní složku a spusťte aktualizaci znovu.",
      renamed:
        "Bot {{subject}} měl dřív jiné jméno, takže jeho starší záznamy nejde odlišit od záznamů jiného Bota.",
      older:
        "{{subject}} je starší než Bot s tímto jménem, takže může patřit nějakému dřívějšímu. Novější než své záznamy vypadá i zkopírovaná nebo obnovená složka Hermesu.",
      history:
        "Akce zaznamenané u Bota {{subject}} jsou v historii jiného Bota, takže můžou patřit jemu.",
      folder: "{{subject}} je odkaz. Dejte na jeho místo přímo složku a spusťte aktualizaci znovu.",
      database: "Tuto databázi nevytvořila žádná vydaná verze ({{subject}}).",
      record: "Tento záznam se nepodařilo přečíst: {{subject}}.",
      changed: "{{subject}}: změna v průběhu aktualizace. Spusťte aktualizaci znovu.",
    },
    deletedBots:
      "Záznamy a soubory smazaných Botů zůstaly uložené pod jejich vlastním ID: {{names}}.",
    severalPeople:
      "Každý má teď vlastní chaty. Dosavadní chaty zůstávají prvnímu vlastníkovi a všechny ostatní účty si můžou psát s každým Botem a zadávat mu práci. Změníte to v Nastavení > Lidé.",
    unclaimed_one:
      "U {{count}} rutiny nebo karty není jasné, kdo ji nastavil, takže zatím může jen číst. Aby pracovala za vás, otevřete ji a uložte.",
    unclaimed_few:
      "U {{count}} rutin a karet není jasné, kdo je nastavil, takže zatím můžou jen číst. Aby pracovaly za vás, každou otevřete a uložte.",
    unclaimed_many:
      "U {{count}} rutiny nebo karty není jasné, kdo je nastavil, takže zatím můžou jen číst. Aby pracovaly za vás, každou otevřete a uložte.",
    unclaimed_other:
      "U {{count}} rutin a karet není jasné, kdo je nastavil, takže zatím můžou jen číst. Aby pracovaly za vás, každou otevřete a uložte.",
    trialFailed: "Databázové změny nové verze na kopii selhaly",
    stoppedBy: "Co aktualizaci zastavilo",
    unchanged: "Nic se nezměnilo: Helpovi {{version}} znovu běží s původními daty.",
    stillDown:
      "Nic se nezměnilo, ale Helpovi {{version}} po novém spuštění neodpověděl. Důvod zjistíte příkazem helpovi logs.",
    stillDown_app:
      "Nic se nezměnilo, ale Helpovi {{version}} po novém spuštění neodpověděl. Důvod zjistíte v nabídce Helpovi na tomto počítači > Výstup serveru.",
    waiting: "Čekání, až Helpovi {{version}} odpoví",
    noAnswer: "Helpovi {{version}} neodpověděl",
    didNotStart: "Helpovi {{version}} se nespustil.",
    serverOutput: "Poslední výstup serveru:",
    reverting: "Návrat k verzi {{version}} s databází z doby před aktualizací",
    reverted:
      "Helpovi {{version}} znovu běží s daty z doby před aktualizací. Aktualizace se neprovedla.",
    revertFailed:
      "Nespustil se ani Helpovi {{version}}. Databáze z doby před aktualizací je v souboru {{file}}. Důvod zjistíte příkazem helpovi logs.",
    revertFailed_app:
      "Nespustil se ani Helpovi {{version}}. Databáze z doby před aktualizací je v souboru {{file}}. Důvod zjistíte v nabídce Helpovi na tomto počítači > Výstup serveru.",
    cannotRevert:
      "Není žádná starší verze, ke které by se šlo vrátit. Důvod zjistíte příkazem helpovi logs.",
    cannotRevert_app:
      "Není žádná starší verze, ke které by se šlo vrátit. Důvod zjistíte v nabídce Helpovi na tomto počítači > Výstup serveru.",
  },
  connect: {
    title: "Jak se lidé k Helpovi dostanou",
    address: "Nová adresa",
    done: "Helpovi je teď dostupný na {{url}}.",
  },
  quick: {
    starting: "Otevírání dočasné adresy",
    ready: "Dočasná adresa (do stisknutí Ctrl+C)",
    temporary:
      "Každý, kdo tuto adresu zná, se dostane na přihlašovací stránku. Při každém spuštění je jiná; stálou nastavíte příkazem helpovi connect.",
    closed: "Dočasná adresa je zavřená.",
  },
  backup: {
    title: "Zálohování Helpovi",
    off: "Zálohy zatím nemají obnovovací klíč. Zapněte je v aplikaci v Nastavení > Zálohy; klíč se ukáže jen jednou.",
    steps: {
      hermes:
        "Zálohování Hermesu: všichni Boti, jejich konverzace, paměť, dovednosti, rutiny a přihlášení",
      database: "Zálohování databáze a tajných údajů Helpovi",
      memory: "Zálohování databáze paměti",
      archive: "Šifrování zálohy i s pracovní složkou pomocí obnovovacího klíče",
      folder: "Kopírování do složky pro zálohy",
      s3: "Nahrávání do úložiště",
    },
    problems: {
      off: "Zálohy zatím nemají obnovovací klíč.",
      notInstalled: "Helpovi tu není nainstalovaný.",
      busy: "Už probíhá jiné zálohování nebo obnovení.",
      changed: "Během zálohování Boti pracovali. Zkuste to znovu, až skončí.",
      hermes: "Hermes se nepodařilo zálohovat.",
      database: "Databázi Helpovi se nepodařilo přečíst.",
      archive: "Soubor se zálohou se nepodařilo zapsat. Zkontrolujte volné místo na disku.",
    },
    done: "Zálohováno: {{file}} ({{size}})",
    missingMachines:
      "V této záloze chybí data z jedné nebo více instalací Hermesu. Zkontrolujte jejich propojení v Nastavení > Server a zálohujte znovu.",
    missingMemory: "Databáze paměti v této záloze není: služba Honcho neběžela.",
    missingHermesFiles: "Hermes ze své části některé soubory vynechal; zbytek v záloze je.",
    missingMemoryElsewhere:
      "Databáze paměti v této záloze není: její služba běží odděleně od Helpovi. Zálohujte ji tam, kde běží.",
    otherUser:
      "Tento příkaz se musí spouštět pod uživatelem, pod kterým běží Helpovi, jinak po sobě nechá soubory, které Helpovi nepřečte. V kontejneru přidejte --user hermes hned za docker exec nebo docker compose exec.",
    folderFailed: "Kopírování do složky pro zálohy selhalo.",
    s3Failed: "Nahrání do úložiště selhalo.",
  },
  restore: {
    title: "Obnovení ze zálohy",
    noFile: "Soubor {{file}} neexistuje.",
    askKey: "Obnovovací klíč zálohy",
    notAKey: "Obnovovací klíč začíná na AGE-SECRET-KEY-PQ-1.",
    fetching: "Stahování zálohy z úložiště",
    opening: "Otevírání zálohy",
    opened: "Otevřena záloha: {{date}}",
    wrongKey: "Tento obnovovací klíč zálohu neotevře.",
    notABackup: "Tento soubor není záloha Helpovi, nebo je poškozený.",
    otherVersion:
      "Tuto zálohu vytvořila novější verze Helpovi nebo Hermesu, proto se nic nezměnilo. Nejdřív tady aktualizujte Helpovi a potom zálohu obnovte.",
    otherAccess:
      "Tento Helpovi už má účty a liší se od těch v záloze, proto se nic nezměnilo. Obnovte zálohu do nového, prázdného Helpovi dřív, než tam někdo vytvoří účet.",
    nextStart:
      "Záloha je zkontrolovaná a připravená. Helpovi se teď zastaví a při příštím startu kontejneru ji nasadí. Pokud se kontejner do minuty nespustí sám, spusťte ho. V jeho logu uvidíte, až bude obnovení hotové.",
    nextStartUndo:
      "Chcete-li to potom vrátit zpět, obnovte soubor {{file}} se stejným obnovovacím klíčem.",
    summaryTitle: "Co je v záloze",
    summary: "Vytvořeno: {{date}}, Helpovi {{helpovi}}, Hermes {{hermes}}.",
    summaryMemory: "Obsahuje databázi paměti.",
    summaryNoMemory: "Databázi paměti neobsahuje.",
    undoPoint: "Nejdřív záloha této instalace, aby šlo obnovení vrátit zpět",
    undoPointMade: "Záloha této instalace je v souboru {{file}}",
    stopping: "Zastavování Helpovi a Botů",
    steps: {
      hermes: "Obnovování Hermesu: všichni Boti, jejich konverzace, paměť a přihlášení",
      database: "Obnovování databáze a tajného klíče Helpovi",
      workspace: "Obnovování pracovní složky",
      memory: "Obnovování databáze paměti a spouštění služby Honcho",
    },
    hermesNote: "Hermes některé soubory vynechal:",
    hermesRefused: "Hermes zálohu odmítl a nic neobnovil. Tato instalace se nezměnila.",
    unchanged: "Helpovi znovu běží jako předtím.",
    startYourself: "Spusťte Helpovi znovu: tato instalace nemá službu, která by to udělala.",
    workspaceAside: "Původní pracovní složka je teď {{folder}}.",
    memoryFailed:
      "Službu Honcho pro paměť se nepodařilo obnovit: {{problem}} Dokud znovu nepoběží, Boti nebudou mít paměť k dispozici.",
    done: "Obnoveno. Pokud to chcete vrátit zpět, obnovte {{file}} se stejným obnovovacím klíčem.",
    failed: "Obnovení skončilo předčasně.",
    undo: "Část zálohy už je na místě. Pokud se chcete vrátit k původnímu stavu, obnovte {{file}} se stejným obnovovacím klíčem.",
  },
  rollback: {
    incompatible:
      "Tato verze neumí číst ID Botů v pracovním prostoru. Obnovte starší verzi i s její databází a pracovními složkami.",
    newerData:
      "Nic se nezměnilo. Verze, kterou teď používáte, změnila data, takže je dřívější verze v této podobě nedokáže použít.",
    askData:
      "Tato verze změnila data, takže se s návratem vrátí i data do stavu: {{at}}. Co se od té doby v Helpovi zaznamenalo, bude chybět. Kopie dnešní databáze zůstane uložená. Vrátit se?",
    askMemory:
      "Tato verze změnila paměť Botů, takže se s návratem vrátí i paměť do stavu: {{at}}. Co se Boti od té doby naučili, bude chybět. Vrátit se?",
    askBoth:
      "Tato verze změnila data i paměť Botů, takže se s návratem obojí vrátí do stavu: {{at}}. Co se od té doby v Helpovi zaznamenalo a co se Boti naučili, bude chybět. Kopie dnešní databáze zůstane uložená. Vrátit se?",
    withData:
      "Chcete-li se přesto vrátit s daty ve stavu {{at}}, spusťte helpovi rollback --data. Co se od té doby zaznamenalo, pak bude chybět; dnes používaná data zůstanou uložená stranou.",
    stopFirst: "Nic se nezměnilo. Nejdřív zastavte Helpovi a potom to spusťte znovu.",
    dataBack:
      "Data z doby před aktualizací jsou zpět. Dosud používaná databáze je uložená na {{kept}}",
    dataFailed: "Data z doby před aktualizací se nepodařilo vrátit, proto zůstává tato verze.",
    memory: "Vracení paměti z doby před aktualizací",
    memoryBack: "Paměť je ve stavu před aktualizací",
    memoryFailed:
      "Paměť se nepodařilo vrátit na dřívější verzi. Boti pracují i bez ní; její data z doby před aktualizací jsou na {{file}}",
    none: "Není žádná starší verze, ke které by se šlo vrátit.",
    done: "Znovu běží {{folder}}.",
  },
  repair: {
    title: "Oprava propojení Helpovi s Hermesem",
    noVersion:
      "V této instalaci není žádná verze, kterou by šlo opravit; nainstalujte ji znovu příkazem helpovi onboard.",
    noVersion_app:
      "V této instalaci není žádná verze, kterou by šlo opravit; nainstalujte ji znovu v nabídce Helpovi na tomto počítači > Spustit instalaci znovu.",
    moved: "Helpovi teď spouští Hermes z {{to}} (dřív {{from}})",
    gateway: "Aktualizace služby brány Hermesu",
    gatewayStarted: "Služba brány Hermesu je aktuální a běží",
    gatewayFailed: "Služba brány Hermesu se nespustila",
    noGatewayService: "V této složce Hermesu není služba brány; bránu spouští server Helpovi",
    memory: "Opětovné spouštění paměti",
    memoryStarted: "Paměť zase běží",
    memoryFailed: "Paměť se nespustila. {{reason}}",
    done: "Opraveno: Helpovi je propojený s Hermesem.",
    notDone: "Hermes Helpovi pořád neodpovídá; příčinu uvádí hlášení Hermesu výše.",
    stopped: "Oprava zastavena.",
  },
  uninstall: {
    purgeQuestion:
      "Smazat {{home}} s databází pracovního prostoru, jeho tajným klíčem a složkou Hermesu pro Helpovi? Tuto akci nejde vrátit zpět.",
    keptData:
      "Odebráno. Data pracovního prostoru zůstávají ve složce {{home}}; helpovi onboard je znovu najde.",
    keptData_app:
      "Odebráno. Data pracovního prostoru zůstávají ve složce {{home}}; když Helpovi na tento počítač znovu nainstalujete, najde je.",
    purged: "Odebráno i se všemi daty.",
  },
};
