import type { Translated } from "../../translation";

export const installer: Translated = {
  common: {
    yes: "áno",
    no: "nie",
    cancelled:
      "Zastavené. Dokončené kroky ostávajú, ako sú. Ak chcete pokračovať, spustite príkaz znova.",
    needsAnswer:
      "Na otázku „{{question}}“ chýba odpoveď. Spustite príkaz v termináli alebo zadajte odpoveď ako možnosť príkazu (helpovi help).",
  },
  companion: {
    title: "Pripojiť Hermes k existujúcemu pracovnému priestoru",
    origin:
      "Zadajte adresu HTTPS pracovného priestoru. Priamo na serveri môžete použiť http://127.0.0.1 s portom servera.",
    name: "Pomenujte inštaláciu Hermesu na tomto počítači. Pri opätovnom pripojení použite rovnaký názov.",
    invalidName:
      "Použite 1 až 32 znakov: malé písmená a až z bez diakritiky, číslice alebo spojovníky. Začnite písmenom alebo číslicou.",
    invalidOrigin: "Zadajte iba adresu pracovného priestoru. Pripojenie na diaľku vyžaduje HTTPS.",
    secret:
      "Zadajte jednorazový párovací kód, ktorý nájdete vo svojom pracovnom priestore v časti Nastavenia > Server.",
    code: "Zadajte celý párovací kód.",
    restore:
      "Obnoviť na tomto počítači stratenú inštaláciu Hermesu zo zálohy pracovného priestoru?",
    renewCode:
      "V časti Nastavenia > Server vytvorte pre stratenú inštaláciu nový kód a zadajte ho sem. Podľa kódu sa určí pracovný priestor.",
    backupFile: "Zadajte úplnú cestu k zálohe .age od vlastníka, uloženej na tomto počítači.",
    invalidFile: "Zadajte úplnú cestu k existujúcemu súboru .age.",
    installation:
      "V časti Nastavenia > Server skopírujte ID stratenej inštalácie a zadajte ho sem.",
    invalidInstallation: "Zadajte celé ID inštalácie vrátane spojovníkov.",
    restoring: "Obnovuje sa vybraná inštalácia Hermesu",
    restoreFailed:
      "Túto inštaláciu sa nepodarilo obnoviť. Skontrolujte zálohu, pracovný priestor a ID inštalácie. Ak chcete obnoviť inú inštaláciu, použite nový názov.",
    incomplete:
      "V tomto priečinku už sú údaje. Ak chcete obnoviť zálohu, začnite znova s názvom, ktorý sa ešte nepoužil.",
    retry:
      "Táto inštalácia čaká na spárovanie. Otvorte inštalátor, použite rovnaký názov aj adresu pracovného priestoru a v časti Nastavenia > Server vytvorte pre túto inštaláciu nový kód.",
    foreign: "Tento názov patrí inému pracovnému priestoru. Vyberte nový.",
    busy: "Táto inštalácia Hermesu sa práve páruje alebo prebieha jej údržba. Počkajte, kým sa to skončí.",
    protected:
      "V tomto priečinku sú samostatné inštalácie Hermesu. Odinštalujte Helpovi bez odstránenia údajov.",
    options:
      "Údržba tohto pripojenia nevyžaduje aktualizáciu Hermesu ani odstránenie jeho údajov. Vynechajte --hermes a --purge.",
    missing:
      "Spárovaná inštalácia s týmto názvom sa nenašla. Skontrolujte názov alebo spárujte Hermes znova.",
    incompatible:
      "Táto inštalácia potrebuje Hermes {{min}} alebo novší a jeho klienta služby gateway. Skontrolujte verziu nainštalovanú na tomto počítači.",
    working:
      "Nepodarilo sa overiť, či Boty práve nepracujú. Skontrolujte Hermes a počkajte, kým sa rozrobená práca dokončí.",
    older:
      "Tento balík je starší ako nainštalovaná verzia. Použite príkaz rollback s rovnakým názvom inštalácie.",
    affected: "Zmena sa dotkne inštalácie {{name}}. Boty: {{bots}}.",
    maintained:
      "Inštalácia {{name}} je znova pripojená k pracovnému priestoru a používa Helpovi {{version}}.",
    removed:
      "Služba pripojenia a nainštalované verzie sú odstránené. Priečinok Hermesu, spárovanie aj pracovný priestor ostali zachované.",
    maintenanceFailed:
      "Údržba zlyhala. Skôr než to skúsite znova, skontrolujte súbory tejto inštalácie a pripojenie k pracovnému priestoru.",
    recovered:
      "Predchádzajúca verzia je obnovená. Ak chcete zmenu skúsiť znova, spustite príkaz ešte raz.",
    recoveryFailed:
      "Obnovenie sa nepodarilo dokončiť. Skontrolujte Hermes a pripojenie k pracovnému priestoru a potom spustite príkaz repair s rovnakým názvom.",
    unavailable: "Na tomto počítači nemôže bežať služba na pozadí.",
    pairing: "Overuje sa pracovný priestor a inštalácia Hermesu",
    failed:
      "Pripojenie sa nepodarilo overiť. Skontrolujte adresu a vypýtajte si nový kód od vlastníka pracovného priestoru.",
    done: "Hermes je spárovaný. Stav kontrol prístupu nájdete v časti Nastavenia > Server.",
  },
  help: {
    companion: "Pripojí samostatnú inštaláciu Hermesu k existujúcemu pracovnému priestoru",
    usage: "Použitie: helpovi <command> [možnosti]",
    onboard: "Nainštaluje Helpovi do tohto počítača alebo spustí inštaláciu znova",
    doctor: "Skontroluje tento počítač, jeho Hermes a inštaláciu, nič pritom nezmení",
    repair: "Znova vyhľadá Hermes a opraví, čo bráni Helpovi spojiť sa s ním",
    status: "Zobrazí inštaláciu a to, či odpovedá",
    control: "Spustí, zastaví alebo reštartuje server (aj jeho tunel)",
    logs: "Zobrazí výstup servera; -f ho sleduje priebežne, --tunnel zobrazí výstup tunela",
    update:
      "Nainštaluje túto verziu a reštartuje server; ak to verzia vyžaduje alebo zadáte --hermes, najprv aktualizuje Hermes",
    updateCheck:
      "Vyskúša aktualizáciu na kópii údajov a povie, čo by urobila; bežiaca verzia ostane, ako je",
    rollback:
      "Vráti verziu nainštalovanú pred touto; s možnosťou --data vráti aj údaje uložené pred aktualizáciou",
    connect: "Zmení, ako sa ľudia dostanú k Helpovi",
    quick: "Otvorí dočasnú verejnú adresu bez účtu Cloudflare, kým nestlačíte Ctrl+C",
    serve: "Spustí server v tomto termináli (takto ho spúšťa aj služba)",
    uninstall: "Odstráni služby a nainštalované verzie; --purge odstráni aj údaje",
    backup: "Hneď zálohuje celú inštaláciu, rovnako ako záloha podľa harmonogramu",
    restore: "Nahradí údaje tejto inštalácie zálohou; vypýta si jej kľúč na obnovenie",
    options: "Možnosti:",
    home: "Priečinok inštalácie (predvolene ~/.helpovi)",
    lang: "Jazyk týchto správ",
    yes: "Na nič sa nepýta a pri každej otázke použije predvolenú odpoveď",
    access: "Ako sa ľudia dostanú k Helpovi (inštalátor sa na to nespýta)",
    memory: "Či v Dockeri pripraviť službu Honcho pre pamäť (inštalátor sa na to nespýta)",
  },
  system: {
    title: "Tento počítač",
    checking: "Kontroluje sa tento počítač",
    checked: "Počítač skontrolovaný",
    lowMemory:
      "Tento počítač má menej ako 2 GB operačnej pamäte. Boty môžu pracovať pomaly alebo sa zastavovať.",
    lowDisk: "Na disku je voľných menej ako 5 GB.",
    inContainer:
      "Vyzerá to na kontajner. V kontajneri je jednoduchšie použiť obraz Helpovi (deploy/docker).",
  },
  node: {
    looking: "Hľadá sa Node, na ktorom pobeží server Helpovi",
    hermes: "Node {{version}} z Hermesu",
    system: "Node {{version}} na tomto počítači ({{path}})",
    installing: "Hermes inštaluje svoj Node",
    installFailed: "Hermesu sa nepodarilo nainštalovať Node (návratový kód {{code}}).",
    missing:
      "Node {{min}} alebo novší nemá Hermes ani tento počítač a Hermesu sa ho nepodarilo nainštalovať.",
  },
  report: {
    os: "{{name}} ({{arch}})",
    memory: "Operačná pamäť: voľných {{free}} GB z {{total}} GB",
    disk: "Disk: voľných {{free}} GB",
    service: "Služby na pozadí: {{manager}}",
    serviceNone: "Chýba správca služieb na pozadí; Helpovi beží, iba kým je otvorený terminál",
    linger:
      "Služby účtu {{user}} sa po odhlásení zastavia. Aby Helpovi bežal ďalej, spustite raz: sudo loginctl enable-linger {{user}}",
    container: "Beží v kontajneri",
    root: "Beží pod účtom root. Pre Boty je bezpečnejší bežný používateľský účet.",
    tools: "Nájdené: {{tools}}",
    hermesNone: "Na tomto počítači nie je Hermes",
    hermesWsl:
      "V Linuxe na tomto počítači (WSL) je nainštalovaný Hermes: {{path}}. Helpovi potrebuje Hermes priamo vo Windowse. Ak chcete preniesť jeho agentov, spustite v Linuxe hermes backup a po nainštalovaní Hermesu vo Windowse tam spustite hermes import so súborom, ktorý vznikol.",
    hermesBroken: "nefunguje: {{error}}",
    hermesMethod: "nainštalovaný cez {{method}} v priečinku {{dir}}",
    hermesOld: "starší ako {{min}}, najstaršia verzia Hermesu, s ktorou Helpovi funguje",
    hermesNoClient: "tento Hermes nemá klienta služby gateway pre Node; aktualizujte ho",
    hermesDesktop: "Nainštalovaná je aplikácia Hermesu pre počítač: {{path}}",
    hermesContainer: "Beží kontajner s Hermesom: {{name}}",
    homeMissing: "{{path}} zatiaľ neexistuje",
    home: "{{path}}",
    homeProfiles_one: "{{count}} agent: {{names}}",
    homeProfiles_few: "{{count}} agenti: {{names}}",
    homeProfiles_many: "{{count}} agenta: {{names}}",
    homeProfiles_other: "{{count}} agentov: {{names}}",
    homeModel: "Model: {{model}} ({{provider}})",
    homeNoModel: "Model zatiaľ nie je vybraný",
    homeGatewayUp: "Služba gateway beží (v{{version}})",
    homeGatewayDown: "Služba gateway nebeží",
    homePluginOn: "Doplnok Helpovi je zapnutý ({{target}})",
    homePluginOff: "Doplnok Helpovi je prepojený, ale vypnutý ({{target}})",
    homeBotMode: "Už sú v ňom Boty Helpovi",
  },
  hermes: {
    title: "Hermes",
    looking: "Hľadá sa Hermes",
    shared:
      "Zastavené, lebo zmena Hermesu by mohla prerušiť prácu aj tu: {{names}}. Pred aktualizáciou alebo opravou skontrolujte, ktoré inštalácie používajú ten istý Hermes.",
    unknown: "neznáma miestna inštalácia",
    found_one: "Našla sa {{count}} inštalácia Hermesu",
    found_few: "Našli sa {{count}} inštalácie Hermesu",
    found_many: "Našlo sa {{count}} inštalácie Hermesu",
    found_other: "Našlo sa {{count}} inštalácií Hermesu",
    oldQuestion: "Hermes {{version}} je starší ako {{min}}. Čo s ním?",
    update: "Aktualizovať tento Hermes",
    install: "Nainštalovať nový Hermes jeho oficiálnym inštalátorom",
    folder: "Je v inom priečinku",
    folderQuestion: "V ktorom priečinku je váš Hermes?",
    folderEmpty:
      "V tomto priečinku nie je Hermes. Vyberte priečinok, v ktorom je jeho súbor config.yaml.",
    folderTaken:
      "Tento priečinok patrí Helpovi nainštalovanému na tomto počítači. Vyberte iný priečinok.",
    folderNoProgram:
      "V tomto priečinku sú agenti Hermesu, ale nie program, ktorý ich spúšťa. Vyberte iný priečinok. Ak chcete týchto agentov zachovať, zrušte to, začnite znova, nainštalujte nový Hermes a keď sa vás opýta, kde majú byť Boty, uveďte tento priečinok.",
    stop: "Tu skončiť",
    stopHint: "Nainštalujte Hermes sami a potom to spustite znova",
    missingQuestion:
      "Na tomto počítači nie je Hermes, ktorý by Helpovi mohol použiť. Nainštalovať ho teraz?",
    namedBroken:
      "Hermes vybraný pre Helpovi nefunguje ({{bin}}: {{problem}}). Nič sa nezmenilo. Opravte ho alebo vyberte iný a potom to spustite znova.",
    namedNoClient:
      "Hermes vybraný pre Helpovi ({{bin}}) nemá klienta služby gateway, ktorého Helpovi potrebuje. Nič sa nezmenilo. Aktualizujte ho alebo vyberte iný a potom to spustite znova.",
    stopped: "Zastavené. Nainštalujte Hermes ({{url}}) a potom znova spustite helpovi onboard.",
    stopped_app:
      "Zastavené. Nainštalujte Hermes ({{url}}) a potom znova nainštalujte Helpovi do tohto počítača.",
    updating: "Hermes sa aktualizuje vlastným nástrojom",
    updateFailed: "Aktualizácia Hermesu sa skončila s kódom {{code}}.",
    installing: "Beží inštalátor Hermesu ({{url}})",
    installFailed: "Inštalátor Hermesu sa skončil s kódom {{code}}.",
    installerChanged:
      "Stiahnutý inštalátor Hermesu nie je to, čo Helpovi očakáva ({{url}}). Nič sa nespustilo.",
    installerUnreachable:
      "Inštalátor Hermesu sa nepodarilo stiahnuť ({{url}}). Nič sa nespustilo. Skontrolujte pripojenie tohto počítača na internet.",
    retry: "Skúsiť znova",
    installed: "Hermes nainštalovaný",
    notSettled:
      "Ani po inštalácii a aktualizácii tu nie je Hermes, ktorý by Helpovi mohol použiť. Pozrite si helpovi doctor.",
    notSettled_app:
      "Ani po inštalácii a aktualizácii tu nie je Hermes, ktorý by Helpovi mohol použiť. V ponuke vyberte Helpovi na tomto počítači > Skontrolovať tento počítač.",
    preparing: "Pripravuje sa Hermes pre pracovný priestor",
    prepared: "Hermes pripravený",
  },
  home: {
    title: "Priečinky Hermesu",
    question: "Kde majú bývať Boty pracovného priestoru?",
    separate: "Vo vlastnom priečinku Hermesu (odporúčané)",
    separateHint: "{{path}}; váš Hermes ostane, ako je",
    existing: "Vo vašom Hermese",
    existingHint_one: "{{path}}; z {{count}} agenta v ňom bude Bot",
    existingHint_few: "{{path}}; z {{count}} agentov v ňom budú Boty",
    existingHint_many: "{{path}}; z {{count}} agenta v ňom budú Boty",
    existingHint_other: "{{path}}; z {{count}} agentov v ňom budú Boty",
    existingNew: "{{path}}, vytvorí sa teraz",
    folder: "V Hermese v inom priečinku",
    sharedGateway: "Služba gateway vášho Hermesu beží; Helpovi ju používa tiež.",
  },
  workspace: {
    question: "Priečinok na súbory a projekty Botov",
    absolute: "Zadajte úplnú cestu, ktorá sa začína znakom / alebo vo Windowse písmenom disku.",
    inRepository:
      "{{repository}} je repozitár git. Boty by ho pri práci v ňom považovali za svoj projekt.",
  },
  port: {
    invalid: "{{port}} nie je číslo portu (od 1 do 65535).",
    moved: "Port {{from}} je obsadený; Helpovi použije {{to}}.",
    busy: "Port {{port}} používa iný program.",
  },
  access: {
    question: "Ako sa ľudia dostanú k Helpovi?",
    addressUsed: "Túto adresu používa iný pracovný priestor. Vyberte inú.",
    invalidHostname: "Zadajte adresu ako helpovi.example.com, bez https://.",
    local: {
      label: "Iba tento počítač",
      hint: "http://localhost; prístup odinakiaľ pridáte kedykoľvek v časti Nastavenia > Vzdialený prístup alebo príkazom helpovi connect",
      hint_app:
        "http://localhost; prístup odinakiaľ pridáte kedykoľvek v ponuke Helpovi na tomto počítači",
    },
    lan: {
      label: "Miestna sieť",
      hint: "Telefóny v rovnakej sieti otvoria {{address}}",
      none: "Tento počítač nemá adresu v miestnej sieti.",
      passkeys:
        "Prehliadače povoľujú prístupové kľúče a upozornenia iba cez HTTPS alebo na adrese localhost. Na adrese v miestnej sieti sa prihlasujte heslom.",
    },
    cloudflare: {
      label: "Cloudflare Tunnel (odporúčané na prístup odinakiaľ)",
      hint: "Stála adresa https na vašej doméne bez otvoreného portu; treba účet Cloudflare, v ktorom je táto doména",
      hostname: "Adresa na vašej doméne",
      downloading: "Sťahuje sa cloudflared",
      downloaded: "Program cloudflared stiahnutý",
      needsLogin:
        "Na prihlásenie do Cloudflare treba prehliadač. Spustite helpovi connect v termináli alebo vyberte spôsob s tokenom (cloudflare-token).",
      loginNote:
        "V prehliadači sa otvorí stránka Cloudflare: prihláste sa, vyberte doménu a potvrďte. Ak sa prehliadač neotvorí, otvorte odkaz, ktorý vypíše cloudflared.",
      loginFailed: "Prihlásenie do Cloudflare sa nedokončilo.",
      downloadFailed: "Program cloudflared sa nepodarilo stiahnuť.",
      creating: "Nastavuje sa tunel",
      tunnelFailed: "Tunel sa nepodarilo nastaviť.",
      routing: "Adresa sa smeruje na tunel",
      recordExists: "{{host}} už smeruje inam. Nasmerovať na tento tunel?",
      routeFailed: "Záznam DNS sa nepodarilo vytvoriť.",
    },
    cloudflareToken: {
      label: "Cloudflare Tunnel s tokenom",
      hint: "Vytvorte tunel v paneli Cloudflare a vložte jeho token; tu prehliadač netreba",
      steps:
        "1. V paneli Cloudflare: Zero Trust > Networks > Tunnels > Create a tunnel (Cloudflared).\n2. Pridajte Public hostname a ako Service nastavte {{service}}\n3. Skopírujte token z inštalačného príkazu, ktorý sa tam zobrazí (dlhý text za --token).",
      token: "Token tunela",
      invalid: "Toto nevyzerá ako token tunela.",
    },
    tailscale: {
      label: "Tailscale (súkromná sieť)",
      ready: "Vaše zariadenia v sieti tailnet otvoria https://{{name}}",
      stopped: "Tailscale je nainštalovaný, ale nie je pripojený. Najprv spustite tailscale up.",
      missing: "Tailscale nie je nainštalovaný (tailscale.com/download).",
      serving: "Zapína sa adresa v sieti tailnet",
      serveFailed:
        "Príkaz tailscale serve zlyhal. Možno treba v administrácii Tailscale zapnúť pre vašu sieť HTTPS. Aby to šlo bez sudo, spustite raz: sudo tailscale set --operator=$USER",
    },
    proxy: {
      address:
        "IP adresa počítača s proxy (iba od neho Helpovi prijíma údaj o tom, kto ho navštevuje)",
      invalidAddress: "Zadajte IP adresu, napríklad 192.168.1.10.",
      label: "Vlastná doména a reverse proxy",
      hint: "Caddy, nginx, Traefik alebo iný proxy server pred týmto počítačom",
      url: "Adresa, ktorú budú ľudia otvárať",
      invalid: "Zadajte úplnú adresu, napríklad https://helpovi.example.com.",
      remote:
        "Beží proxy na inom počítači? Helpovi potom bude prijímať pripojenia zo siete, nielen z tohto počítača.",
      snippet: "Nastavenia proxy (uložené aj v priečinku {{folder}})",
    },
  },
  app: {
    installing: "Inštaluje sa Helpovi",
    installed: "Helpovi {{folder}} nainštalovaný",
  },
  plugin: {
    enabling: "Zapína sa doplnok Helpovi pre Hermes",
    enabled: "Doplnok zapnutý",
    keptFolder: "Priečinok doplnku ostal, ako bol",
    keptFolderNote:
      "Hermes už má vlastný priečinok plugins/helpovi, preto ostal, ako bol. Ak chcete používať doplnok z tejto verzie, odstráňte tento priečinok a spustite to znova.",
    reloading: "Nový doplnok sa načítava do Hermesu",
    reloaded_one: "Hermes používa nový doplnok pre {{count}} Bota",
    reloaded_few: "Hermes používa nový doplnok pre {{count}} Boty",
    reloaded_many: "Hermes používa nový doplnok pre {{count}} Bota",
    reloaded_other: "Hermes používa nový doplnok pre {{count}} Botov",
    noGateway: "Služba gateway Hermesu nebeží; nový doplnok načíta, keď sa spustí",
    notReloaded: "Hermes ostal pri predchádzajúcom doplnku",
    reloadFailed:
      "Hermes používa predchádzajúci doplnok, kým sa jeho služba gateway nereštartuje (hermes gateway restart). Boty: {{bots}}.",
    reloadFailed_app:
      "Hermes používa predchádzajúci doplnok, kým sa jeho služba gateway nereštartuje, napríklad pri reštarte počítača. Boty: {{bots}}.",
  },
  gateway: {
    installing: "Nastavuje sa služba gateway Hermesu",
    installed: "Služba gateway Hermesu pripravená",
    failed:
      "Službu gateway Hermesu sa nepodarilo nastaviť; server Helpovi ju spustí, keď ju bude potrebovať",
    stopping: "Zastavuje sa služba gateway Hermesu pre Boty Helpovi",
    stopped: "Služba gateway Hermesu zastavená",
    notStopped: "Služba gateway Hermesu sa nezastavila; kým beží, jej Boty pracujú ďalej",
    checking: "Kontroluje sa, či sa Helpovi spojí s Hermesom",
    reachable: "Helpovi má spojenie s Hermesom",
    unreachable: "Helpovi sa nevie spojiť s Hermesom",
    reasonTitle: "Odpoveď Hermesu",
    repairLater:
      "Kým sa Helpovi nespojí s Hermesom, Boty nemôžu odpovedať. Keď odstránite príčinu uvedenú vyššie, helpovi repair spojenie skontroluje a opraví.",
    repairLater_app:
      "Kým sa Helpovi nespojí s Hermesom, Boty nemôžu odpovedať. Keď odstránite príčinu uvedenú vyššie, vyberte v ponuke Helpovi na tomto počítači > Opraviť spojenie s Hermesom.",
  },
  service: {
    installing: "Nastavuje sa služba na pozadí",
    installed: "Služba pripravená ({{manager}})",
    starting: "Spúšťa sa Helpovi",
    started: "Helpovi spustený",
    unavailable: "Tento počítač nemá správcu služieb na pozadí; spustite Helpovi sami.",
    linger:
      "Služby účtu {{user}} sa po odhlásení zastavia. Aby Helpovi bežal ďalej, spustite raz: sudo loginctl enable-linger {{user}}",
    lingerOn: "Helpovi pobeží aj po odhlásení",
    runYourself: "Helpovi spustíte príkazom",
  },
  health: {
    waiting: "Čaká sa na odpoveď servera",
    up: "Server odpovedá (v{{version}})",
    timeout: "Server neodpovedal do 90 sekúnd",
    failed: "Helpovi sa nespustil.",
    logsTitle: "Príčinu zistíte príkazom",
  },
  done: {
    title: "Helpovi je pripravený",
    open: "Otvorte {{url}}",
    addresses: "Odpovedá aj na týchto adresách:",
    ownerLink:
      "Na tomto odkaze vytvorte účet vlastníka pracovného priestoru; inštalačný kód je v ňom:",
    ownerCode: "Inštalačný kód, ak adresu napíšete ručne: {{code}}",
    model: "Aplikácia si potom vypýta účet pre model a prvý Bot vás už čaká vo svojom čete.",
    connectLater: "Prístup z telefónu alebo odinakiaľ: helpovi connect",
    outro: "Hotovo.",
  },
  onboard: {
    title: "Helpovi {{version}}",
    again:
      "Helpovi {{version}} už je nainštalovaný v priečinku {{home}}. Údaje pracovného priestoru ostanú a zmení sa iba to, čo vyberiete.",
    applying: "Inštaluje sa",
    stopped: "Inštalácia sa zastavila.",
  },
  doctor: {
    title: "Kontrola Helpovi",
    noInstall: "Helpovi zatiaľ nie je nainštalovaný v priečinku {{home}} (helpovi onboard).",
    noInstall_app: "Helpovi zatiaľ nie je nainštalovaný v priečinku {{home}}.",
    done: "Kontrola sa skončila; nič sa nezmenilo.",
  },
  status: {
    title: "Inštalácia",
    version: "Verzia {{version}} ({{root}})",
    address: "Adresa: {{url}}",
    access: "Prístup: {{kind}}",
    workspace: "Pracovný priečinok: {{path}}",
    hermes: "Hermes: {{bin}}, priečinok {{home}}",
    server: "Služba servera: {{state}}",
    tunnel: "Služba tunela: {{state}}",
    noService: "Bez služby na pozadí; spúšťa sa ručne",
    up: "Odpovedá (v{{version}})",
    down: "Neodpovedá",
    ownerLink: "Registrácia vlastníka (kým nevznikne prvý účet): {{link}}",
    memory: "Pamäť (Honcho): {{url}}, {{state}}",
    memoryUp: "beží",
    memoryDown: "nebeží",
    memoryUnknown: "Docker neodpovedá",
    kinds: {
      local: "iba tento počítač",
      lan: "miestna sieť",
      cloudflare: "Cloudflare Tunnel",
      "cloudflare-token": "Cloudflare Tunnel s tokenom",
      tailscale: "Tailscale",
      proxy: "vlastná doména a reverse proxy",
    },
  },
  manage: {
    notInstalled: "Helpovi nie je nainštalovaný v priečinku {{home}} (helpovi onboard).",
    notInstalled_app: "Helpovi nie je nainštalovaný v priečinku {{home}}.",
    noService: "Táto inštalácia nemá službu na pozadí; spustite ju príkazom helpovi serve.",
    noService_app:
      "Táto inštalácia beží bez služby na pozadí, preto ju aplikácia nemôže spustiť ani zastaviť.",
    started: "Spustené",
    stopped: "Zastavené",
    restarted: "Reštartované",
    restartYourself: "Ak chcete používať novú verziu, reštartujte bežiaci príkaz helpovi serve.",
    restartYourself_app: "Ak chcete používať novú verziu, reštartujte Helpovi tam, kde beží.",
  },
  memory: {
    ask: "Nastaviť pamäť na tomto počítači? Helpovi teraz do Dockera stiahne Honcho, službu pre pamäť, a spustí ju, keď v aplikácii vyberiete modely pre pamäť.",
    preparing: "Sťahuje sa služba Honcho pre pamäť (prvýkrát to trvá pár minút)",
    prepared: "Služba Honcho pre pamäť stiahnutá",
    turnOn:
      "Ak chcete pamäť zapnúť, v aplikácii v časti Nastavenia > Pamäť vyberte jej modely a potom „Nastaviť pamäť“.",
    elsewhere:
      "Pamäť beží na službe Honcho. V systémoch Linux a macOS ju Helpovi nastaví sám; tu pripojte vlastnú službu Honcho v aplikácii v časti Nastavenia > Pamäť.",
    docker: {
      missing:
        "Pamäť beží na službe Honcho v Dockeri, ktorý na tomto počítači chýba. Nainštalujte Docker s Compose a potom nastavte pamäť v aplikácii v časti Nastavenia > Pamäť.",
      stopped:
        "Pamäť beží na službe Honcho v Dockeri, ktorý je vypnutý. Spustite Docker a potom nastavte pamäť v aplikácii v časti Nastavenia > Pamäť.",
      denied:
        "Pamäť beží na službe Honcho v Dockeri, ku ktorému tento účet nemá prístup. Pridajte účet do skupiny docker a potom nastavte pamäť v aplikácii v časti Nastavenia > Pamäť.",
    },
    problems: {
      unsupported: "Službu Honcho pre pamäť nastaví Helpovi sám iba v systémoch Linux a macOS.",
      noDocker: "Chýba Docker s Compose.",
      dockerStopped: "Docker nebeží.",
      dockerDenied: "Tento účet nemá prístup k Dockeru.",
      portsBusy: "Porty, ktoré potrebuje služba Honcho pre pamäť, používa iný program.",
      download:
        "Službu Honcho pre pamäť sa nepodarilo stiahnuť; skúsiť to znova môžete v aplikácii v časti Nastavenia > Pamäť.",
      start: "Služba Honcho pre pamäť sa nespustila.",
      timeout: "Služba Honcho pre pamäť neodpovedala včas.",
      database: "Databázu pamäti sa nepodarilo prečítať alebo zapísať.",
    },
    failed:
      "Službu Honcho pre pamäť sa nepodarilo pripraviť; skúsiť to znova môžete v aplikácii v časti Nastavenia > Pamäť.",
    updating: "Aktualizuje sa služba Honcho pre pamäť",
    updated: "Služba Honcho pre pamäť je aktuálna",
    updateFailed: "Služba Honcho pre pamäť sa neaktualizovala",
    updateFailedNote:
      "Služba Honcho pre pamäť beží ďalej vo svojej staršej verzii. Skontrolujte, či beží Docker, a aktualizujte znova.",
  },
  update: {
    title: "Aktualizuje sa Helpovi",
    done: "Aktualizované.",
    same: "Toto zostavenie Helpovi {{version}} už beží.",
    older:
      "Tento balík obsahuje verziu {{version}}, ktorá je staršia ako nainštalovaná {{installed}}. K staršej verzii sa vrátite príkazom helpovi rollback.",
    older_app:
      "Táto aplikácia obsahuje verziu {{version}}, ktorá je staršia ako nainštalovaná {{installed}}. K staršej verzii sa vrátite v ponuke Helpovi na tomto počítači > Vrátiť sa k predchádzajúcej verzii.",
    busy: "Prebieha zálohovanie alebo obnovenie. Aktualizujte, keď sa skončí.",
    checkTitle: "Skúša sa aktualizácia na Helpovi {{version}}",
    checkInstalled: "Balíky novej verzie sa dajú nainštalovať",
    checkBefore: "Skôr než aktualizujete",
    checkOneWay:
      "Táto aktualizácia dá Botom nové identifikátory a po úspešnom dokončení ju helpovi rollback nevráti späť. Najprv si urobte kópiu disku tohto počítača.",
    checkHermes: "Aktualizácia prinesie aj najnovšiu verziu Hermesu a tá sa nedá vrátiť späť.",
    checkUntried:
      "Spustenie novej verzie sa takto overiť nedá. Ak sa nespustí, aktualizácia vráti túto verziu.",
    checkDone:
      "Aktualizácia na kópii vašich údajov prešla. Nič sa nezmenilo: Helpovi {{version}} bežal ďalej. Aktualizáciu nainštalujete príkazom helpovi update.",
    checkFailed:
      "Aktualizácia by sa tu zastavila. Nič sa nezmenilo: Helpovi {{version}} bežal ďalej.",
    diskFilled:
      "Pri ukladaní databázy pamäti sa zaplnil disk. Uvoľnite miesto a aktualizujte znova.",
    noRoom:
      "Aktualizácia potrebuje na tomto disku voľné miesto {{needed}}, k dispozícii je {{free}}.",
    hermesNeeded:
      "Táto verzia potrebuje Hermes {{min}} alebo novší, nainštalovaný je {{version}}. Hermes sa aktualizuje, keď sa nová verzia vyskúša na kópii vašich údajov.",
    hermesOld:
      "Hermes je stále vo verzii {{version}} a táto verzia Helpovi potrebuje {{min}} alebo novšiu. Helpovi sa nezmenil. Aktualizujte Hermes a potom znova Helpovi.",
    hermesUntested:
      "Táto verzia Helpovi ešte nie je vyskúšaná s Hermesom {{version}}; najnovší vyskúšaný je {{tested}}. Či sa to dotýka niektorej časti Helpovi, zistíte v časti Nastavenia > Server.",
    stopping: "Zastavuje sa server",
    stopped: "Server zastavený",
    saving: "Ukladá sa súčasný stav databázy",
    saved: "Databáza uložená v súbore {{file}}",
    savingMemory: "Ukladá sa databáza pamäti",
    memorySaved: "Databáza pamäti uložená v súbore {{file}}",
    memoryNotSaved:
      "Databázu pamäti sa nepodarilo uložiť, preto pamäť tentoraz ostáva v súčasnej verzii.",
    memoryKept: "Pamäť ostáva v súčasnej verzii, lebo jej databázu sa nepodarilo vopred uložiť.",
    trying: "Zmeny databázy v novej verzii sa skúšajú na kópii",
    tried_one: "{{count}} zmena databázy prešla bez chyby",
    tried_few: "{{count}} zmeny databázy prešli bez chyby",
    tried_many: "{{count}} zmeny databázy prešlo bez chyby",
    tried_other: "{{count}} zmien databázy prešlo bez chyby",
    noChanges: "Táto verzia v databáze nič nemení",
    transferring: "Overuje sa identita Botov a záznamy pracovného priestoru",
    transferred: "Záznamy pracovného priestoru a väzby Botov overené",
    incompatible:
      "Toto zostavenie nevie otvoriť všetky pracovné priestory. Vyberte také, ktoré ich podporuje.",
    protected:
      "V tejto inštalácii sú ďalšie pracovné priestory. Odinštalujte Helpovi bez odstránenia ich údajov.",
    savedTransfer:
      "Predchádzajúca databáza pre toto zostavenie už existuje. Jej súbory na obnovenie ostali zachované.",
    uncertain:
      "Niektoré záznamy sa nepodarilo overiť. Použite pôvodnú inštaláciu Hermesu, históriu Botov a pracovný priečinok.",
    unverified: {
      home: "{{subject}} nezodpovedá tomu, s čím sa táto inštalácia nastavovala. Vráťte na miesto pôvodný priečinok Hermesu, odkaz na doplnok a pracovný priečinok a potom aktualizujte znova.",
      renamed:
        "Bot {{subject}} mal predtým iné meno, preto sa jeho staršie záznamy nedajú odlíšiť od záznamov iného Bota.",
      older:
        "Položka {{subject}} je staršia ako Bot s týmto menom, takže môže patriť skoršiemu Botovi. Aj skopírovaný alebo obnovený priečinok Hermesu vyzerá novší ako záznamy v ňom.",
      history:
        "Akcie zaznamenané pre Bota {{subject}} sú v histórii iného Bota, takže môžu patriť jemu.",
      folder:
        "{{subject}} je odkaz. Dajte na jeho miesto samotný priečinok a potom aktualizujte znova.",
      database: "Túto databázu nezapísala žiadna vydaná verzia ({{subject}}).",
      record: "Tento záznam sa nepodarilo prečítať: {{subject}}.",
      changed: "Počas aktualizácie sa zmenilo: {{subject}}. Aktualizujte znova.",
    },
    deletedBots:
      "Záznamy a súbory odstránených Botov ostali zachované pod ich vlastnou identitou: {{names}}.",
    severalPeople:
      "Každý má odteraz vlastné čety. Doterajšie čety ostávajú prvému vlastníkovi a všetky ostatné účty si môžu písať s každým Botom a zadávať mu úlohy. Zmeníte to v časti Nastavenia > Ľudia.",
    unclaimed_one:
      "Nedá sa zistiť, kto nastavil {{count}} rutinu alebo kartu, preto zatiaľ iba číta. Ak má konať za vás, otvorte ju a uložte.",
    unclaimed_few:
      "Nedá sa zistiť, kto nastavil {{count}} rutiny a karty, preto zatiaľ iba čítajú. Ak majú konať za vás, každú otvorte a uložte.",
    unclaimed_many:
      "Nedá sa zistiť, kto nastavil {{count}} rutiny a karty, preto zatiaľ iba čítajú. Ak majú konať za vás, každú otvorte a uložte.",
    unclaimed_other:
      "Nedá sa zistiť, kto nastavil {{count}} rutín a kariet, preto zatiaľ iba čítajú. Ak majú konať za vás, každú otvorte a uložte.",
    trialFailed: "Zmeny databázy v novej verzii na kópii zlyhali",
    stoppedBy: "Čo zastavilo aktualizáciu",
    unchanged: "Nič sa nezmenilo: Helpovi {{version}} znova beží s pôvodnými údajmi.",
    stillDown:
      "Nič sa nezmenilo, ale Helpovi {{version}} po opätovnom spustení neodpovedal. Príčinu zistíte príkazom helpovi logs.",
    stillDown_app:
      "Nič sa nezmenilo, ale Helpovi {{version}} po opätovnom spustení neodpovedal. Príčinu zistíte v ponuke Helpovi na tomto počítači > Výstup servera.",
    waiting: "Čaká sa, kým Helpovi {{version}} odpovie",
    noAnswer: "Helpovi {{version}} neodpovedal",
    didNotStart: "Helpovi {{version}} sa nespustil.",
    serverOutput: "Posledný výstup servera:",
    reverting: "Vracia sa verzia {{version}} s databázou spred aktualizácie",
    reverted:
      "Helpovi {{version}} znova beží s údajmi spred aktualizácie. Aktualizácia sa neuskutočnila.",
    revertFailed:
      "Nespustil sa ani Helpovi {{version}}. Databáza spred aktualizácie je v súbore {{file}}. Príčinu zistíte príkazom helpovi logs.",
    revertFailed_app:
      "Nespustil sa ani Helpovi {{version}}. Databáza spred aktualizácie je v súbore {{file}}. Príčinu zistíte v ponuke Helpovi na tomto počítači > Výstup servera.",
    cannotRevert:
      "Staršia verzia, ku ktorej by sa dalo vrátiť, neexistuje. Príčinu zistíte príkazom helpovi logs.",
    cannotRevert_app:
      "Staršia verzia, ku ktorej by sa dalo vrátiť, neexistuje. Príčinu zistíte v ponuke Helpovi na tomto počítači > Výstup servera.",
  },
  connect: {
    title: "Ako sa ľudia dostanú k Helpovi",
    address: "Nová adresa",
    done: "Ľudia nájdu Helpovi na adrese {{url}}.",
  },
  quick: {
    starting: "Otvára sa dočasná adresa",
    ready: "Dočasná adresa (do stlačenia Ctrl+C)",
    temporary:
      "Prihlasovaciu stránku otvorí každý, kto má túto adresu. Pri každom spustení je iná; stálu adresu nastavíte príkazom helpovi connect.",
    closed: "Dočasná adresa je zatvorená.",
  },
  backup: {
    title: "Helpovi sa zálohuje",
    off: "Zálohy zatiaľ nemajú kľúč na obnovenie. Zapnite ich v aplikácii v časti Nastavenia > Zálohy; kľúč sa zobrazí iba raz.",
    steps: {
      hermes:
        "Zálohuje sa Hermes: všetky Boty, ich konverzácie, pamäť, zručnosti, rutiny a prihlásenia",
      database: "Zálohuje sa databáza Helpovi a tajné údaje",
      memory: "Zálohuje sa databáza pamäti",
      archive: "Záloha vrátane pracovného priečinka sa šifruje kľúčom na obnovenie",
      folder: "Kopíruje sa do priečinka záloh",
      s3: "Nahráva sa do úložiska",
    },
    problems: {
      off: "Zálohy zatiaľ nemajú kľúč na obnovenie.",
      notInstalled: "Helpovi tu nie je nainštalovaný.",
      busy: "Prebieha iné zálohovanie alebo obnovenie.",
      changed: "Boty pracovali, kým sa zálohovalo. Skúste to znova, keď skončia.",
      hermes: "Hermesu sa nepodarilo urobiť vlastnú zálohu.",
      database: "Databázu Helpovi sa nepodarilo prečítať.",
      archive: "Súbor zálohy sa nepodarilo zapísať. Skontrolujte voľné miesto na disku.",
    },
    done: "Zálohované: {{file}} ({{size}})",
    missingMachines:
      "V zálohe chýbajú údaje aspoň z jednej inštalácie Hermesu. Skontrolujte pripojenia v časti Nastavenia > Server a zálohujte znova.",
    missingMemory: "Databáza pamäti v tejto zálohe nie je, lebo služba Honcho nebežala.",
    missingHermesFiles: "Hermes niektoré súbory zo svojej časti vynechal; ostatné v zálohe sú.",
    missingMemoryElsewhere:
      "Databáza pamäti v tejto zálohe nie je: jej služba beží mimo Helpovi. Zálohujte ju tam, kde beží.",
    otherUser:
      "Tento príkaz musí bežať ako používateľ, pod ktorým beží Helpovi, inak po sebe nechá súbory, ktoré Helpovi nevie čítať. V kontajneri pridajte --user hermes hneď za docker exec alebo docker compose exec.",
    folderFailed: "Kopírovanie do priečinka záloh zlyhalo.",
    s3Failed: "Nahrávanie do úložiska zlyhalo.",
  },
  restore: {
    title: "Obnovuje sa záloha",
    noFile: "Súbor {{file}} neexistuje.",
    askKey: "Kľúč na obnovenie zálohy",
    notAKey: "Kľúč na obnovenie sa začína na AGE-SECRET-KEY-PQ-1.",
    fetching: "Záloha sa sťahuje z úložiska",
    opening: "Záloha sa otvára",
    opened: "Otvorená záloha: {{date}}",
    wrongKey: "Tento kľúč na obnovenie zálohu neotvorí.",
    notABackup: "Tento súbor nie je zálohou Helpovi alebo je poškodený.",
    otherVersion:
      "Túto zálohu vytvorila novšia verzia Helpovi alebo Hermesu, preto sa nič nezmenilo. Najprv tu aktualizujte Helpovi a potom zálohu obnovte.",
    otherAccess:
      "Tento Helpovi už má účty a líšia sa od tých v zálohe, preto sa nič nezmenilo. Obnovte zálohu do nového, prázdneho Helpovi skôr, ako tam niekto vytvorí účet.",
    nextStart:
      "Záloha je skontrolovaná a pripravená. Helpovi sa teraz zastaví a vloží ju na miesto, keď sa jeho kontajner znova spustí. Ak sa kontajner do minúty nespustí sám, spustite ho. Jeho záznam povie, keď bude obnovenie hotové.",
    nextStartUndo:
      "Ak to budete chcieť neskôr vrátiť, obnovte {{file}} tým istým kľúčom na obnovenie.",
    summaryTitle: "V zálohe",
    summary: "Vytvorená {{date}}, Helpovi {{helpovi}}, Hermes {{hermes}}.",
    summaryMemory: "Databáza pamäti v nej je.",
    summaryNoMemory: "Databáza pamäti v nej nie je.",
    undoPoint: "Najprv sa zálohuje táto inštalácia, aby sa obnovenie dalo vrátiť späť",
    undoPointMade: "Záloha tejto inštalácie: {{file}}",
    stopping: "Zastavuje sa Helpovi a jeho Boty",
    steps: {
      hermes: "Obnovuje sa Hermes: všetky Boty, ich konverzácie, pamäť a prihlásenia",
      database: "Obnovuje sa databáza Helpovi a jeho tajný kľúč",
      workspace: "Obnovuje sa pracovný priečinok",
      memory: "Obnovuje sa databáza pamäti a spúšťa sa jej služba Honcho",
    },
    hermesNote: "Hermes niektoré súbory vynechal:",
    hermesRefused: "Hermes zálohu odmietol a nič neobnovil. Táto inštalácia sa nezmenila.",
    unchanged: "Helpovi znova beží ako predtým.",
    startYourself: "Spustite Helpovi znova: táto inštalácia nemá službu, ktorá by ho spustila.",
    workspaceAside: "Pôvodný pracovný priečinok je teraz tu: {{folder}}.",
    memoryFailed:
      "Službu Honcho pre pamäť sa nepodarilo obnoviť: {{problem}} Kým znova nepobeží, Boty nemajú prístup k pamäti.",
    done: "Obnovené. Ak to chcete vrátiť späť, obnovte {{file}} rovnakým kľúčom na obnovenie.",
    failed: "Obnovenie sa zastavilo skôr, než skončilo.",
    undo: "Časť zálohy je už na mieste. Ak sa chcete vrátiť späť, obnovte {{file}} rovnakým kľúčom na obnovenie.",
  },
  rollback: {
    incompatible:
      "Táto verzia nevie prečítať ID Botov v pracovnom priestore. Obnovte staršiu verziu s jej vlastnou databázou a pracovnými priečinkami.",
    newerData:
      "Nič sa nezmenilo. Verzia, ktorú teraz používate, zmenila údaje, preto ich predchádzajúca verzia v tejto podobe nevie použiť.",
    askData:
      "Táto verzia zmenila údaje, preto sa s návratom vrátia aj údaje do stavu: {{at}}. To, čo sa odvtedy v Helpovi zaznamenalo, bude chýbať. Kópia dnešnej databázy ostane uložená. Vrátiť sa?",
    askMemory:
      "Táto verzia zmenila pamäť Botov, preto sa s návratom vráti aj pamäť do stavu: {{at}}. To, čo sa Boty odvtedy naučili, bude chýbať. Vrátiť sa?",
    askBoth:
      "Táto verzia zmenila údaje aj pamäť Botov, preto sa s návratom oboje vráti do stavu: {{at}}. To, čo sa odvtedy v Helpovi zaznamenalo a čo sa Boty naučili, bude chýbať. Kópia dnešnej databázy ostane uložená. Vrátiť sa?",
    withData:
      "Ak sa chcete aj tak vrátiť s údajmi v stave {{at}}, spustite helpovi rollback --data. To, čo sa odvtedy zaznamenalo, potom bude chýbať; dnes používané údaje ostanú odložené bokom.",
    stopFirst: "Nič sa nezmenilo. Najprv zastavte Helpovi a potom to spustite znova.",
    dataBack: "Údaje spred aktualizácie sú späť. Doteraz používaná databáza je uložená v {{kept}}",
    dataFailed: "Údaje spred aktualizácie sa nepodarilo vrátiť, preto ostáva táto verzia.",
    memory: "Vracia sa pamäť spred aktualizácie",
    memoryBack: "Pamäť je v stave pred aktualizáciou",
    memoryFailed:
      "Pamäť sa nepodarilo vrátiť na staršiu verziu. Boty pracujú aj bez nej; jej údaje spred aktualizácie sú v {{file}}",
    none: "Staršia verzia, ku ktorej by sa dalo vrátiť, neexistuje.",
    done: "Znova beží verzia {{folder}}.",
  },
  repair: {
    title: "Opravuje sa spojenie Helpovi s Hermesom",
    noVersion:
      "V tejto inštalácii nie je verzia, ktorá by sa dala opraviť; nainštalujte ju znova príkazom helpovi onboard.",
    noVersion_app:
      "V tejto inštalácii nie je verzia, ktorá by sa dala opraviť; nainštalujte ju znova v ponuke Helpovi na tomto počítači > Spustiť inštaláciu znova.",
    moved: "Helpovi teraz spúšťa Hermes z {{to}} (predtým {{from}})",
    gateway: "Aktualizuje sa služba gateway Hermesu",
    gatewayStarted: "Služba gateway Hermesu je aktuálna a beží",
    gatewayFailed: "Služba gateway Hermesu sa nespustila",
    noGatewayService: "V tomto priečinku Hermesu nie je služba gateway; spúšťa ju server Helpovi",
    memory: "Pamäť sa znova spúšťa",
    memoryStarted: "Pamäť opäť beží",
    memoryFailed: "Pamäť sa nespustila. {{reason}}",
    done: "Opravené: Helpovi má spojenie s Hermesom.",
    notDone: "Helpovi sa stále nevie spojiť s Hermesom; príčinu uvádza odpoveď Hermesu vyššie.",
    stopped: "Oprava sa zastavila.",
  },
  uninstall: {
    purgeQuestion:
      "Odstrániť {{home}} s databázou pracovného priestoru, jeho tajným kľúčom a priečinkom Hermesu, ktorý patrí Helpovi? Nedá sa to vrátiť späť.",
    keptData:
      "Odinštalované. Údaje pracovného priestoru ostávajú v priečinku {{home}}; helpovi onboard ich znova nájde.",
    keptData_app:
      "Odinštalované. Údaje pracovného priestoru ostávajú v priečinku {{home}}; keď Helpovi do tohto počítača znova nainštalujete, nájde ich.",
    purged: "Odinštalované vrátane všetkých údajov.",
  },
};
