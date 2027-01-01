import type { Translated } from "../../translation";

export const installer: Translated = {
  common: {
    yes: "igen",
    no: "nem",
    cancelled:
      "Leállítva. A már befejezett lépések megmaradnak; a folytatáshoz futtasd újra a parancsot.",
    needsAnswer:
      "Nincs válasz erre: „{{question}}”. Futtasd a parancsot egy terminálban, vagy add meg a választ kapcsolóként (helpovi help).",
  },
  companion: {
    title: "Hermes csatlakoztatása egy meglévő munkaterülethez",
    origin:
      "Add meg a munkaterület HTTPS-címét. Magán a szerveren a http://127.0.0.1 címet is használhatod a szerver portjával.",
    name: "Nevezd el a számítógépen lévő Hermes-telepítést. Újracsatlakoztatáskor ugyanezt a nevet add meg.",
    invalidName:
      "1–32 karakter lehet: ékezet nélküli kisbetű (a–z), számjegy vagy kötőjel. Betűvel vagy számjeggyel kezdődjön.",
    invalidOrigin: "Csak a munkaterület címét add meg. Távoli kapcsolathoz HTTPS kell.",
    secret:
      "Írd be az egyszer használható párosítási kódot. A munkaterületen itt találod: Beállítások > Szerver.",
    code: "Írd be a teljes párosítási kódot.",
    restore:
      "Visszaállítasz egy elveszett Hermes-telepítést erre a számítógépre a munkaterület biztonsági mentéséből?",
    renewCode:
      "A Beállítások > Szerver oldalon kérj új kódot az elveszett telepítéshez, és írd be ide. A kód azonosítja a munkaterületet.",
    backupFile:
      "Add meg a tulajdonos .age biztonsági mentésének teljes elérési útját ezen a számítógépen.",
    invalidFile: "Egy létező .age fájl teljes elérési útját add meg.",
    installation:
      "Másold ki az elveszett telepítés azonosítóját a Beállítások > Szerver oldalról, és írd be ide.",
    invalidInstallation: "A teljes telepítési azonosítót írd be, a kötőjelekkel együtt.",
    restoring: "A kiválasztott Hermes-telepítés visszaállítása",
    restoreFailed:
      "Nem sikerült visszaállítani ezt a telepítést. Ellenőrizd a mentést, a munkaterületet és a telepítés azonosítóját. Ha másik telepítést állítanál vissza, adj meg új nevet.",
    incomplete:
      "Ebben a mappában már vannak adatok. A mentés visszaállításához kezdd újra egy még nem használt névvel.",
    retry:
      "Ez a telepítés párosításra vár. Nyisd meg a telepítőt, használd ugyanazt a nevet és munkaterületcímet, és kérj új kódot ehhez a telepítéshez a Beállítások > Szerver oldalon.",
    foreign: "Ez a név egy másik munkaterülethez tartozik. Válassz új nevet.",
    busy: "Ezt a Hermes-telepítést éppen párosítják vagy karbantartják. Várd meg, amíg befejeződik.",
    protected:
      "Ebben a mappában különálló Hermes-telepítések vannak. Távolítsd el a Helpovit az adatok törlése nélkül.",
    options:
      "Ezt a kapcsolatot a Hermes frissítése és az adatok törlése nélkül is karban lehet tartani. Hagyd el a --hermes és a --purge kapcsolót.",
    missing:
      "Ezen a néven nincs párosított telepítés. Ellenőrizd a nevet, vagy párosítsd újra a Hermest.",
    incompatible:
      "Ehhez a telepítéshez legalább Hermes {{min}} és a hozzá tartozó átjárókliens kell. Ellenőrizd a számítógépre telepített verziót.",
    working:
      "Nem sikerült megállapítani, hogy a Botok szabadok-e. Ellenőrizd a Hermest, és várd meg, amíg minden munka befejeződik.",
    older:
      "Ez a csomag régebbi a telepített verziónál. Használd a rollback parancsot ugyanazzal a telepítésnévvel.",
    affected: "{{name}}: a módosítás ezeket a Botokat érinti: {{bots}}.",
    maintained: "{{name}} újra csatlakozik a munkaterülethez, Helpovi {{version}} verzióval.",
    removed:
      "A kapcsolati szolgáltatás és a telepített verziók eltávolítva. A Hermes-mappa, a párosítás és a munkaterület érintetlen.",
    maintenanceFailed:
      "A karbantartás nem sikerült. Mielőtt újra próbálod, ellenőrizd a telepítés fájljait és a kapcsolatot a munkaterülettel.",
    recovered:
      "Az előző verzió visszaállt. Ha újra próbálnád a módosítást, futtasd ismét a parancsot.",
    recoveryFailed:
      "A helyreállítás nem fejeződött be. Ellenőrizd a Hermest és a kapcsolatot a munkaterülettel, majd futtasd a repair parancsot ugyanezzel a névvel.",
    unavailable: "Ezen a számítógépen nem futtatható háttérszolgáltatás.",
    pairing: "A munkaterület és a Hermes-telepítés ellenőrzése",
    failed:
      "Nem sikerült ellenőrizni a kapcsolatot. Nézd meg a címet, és kérj új kódot a munkaterület tulajdonosától.",
    done: "A Hermes párosítva. A hozzáférés ellenőrzésének állapotát a Beállítások > Szerver oldalon látod.",
  },
  help: {
    companion: "Különálló Hermes-telepítés csatlakoztatása egy meglévő munkaterülethez",
    usage: "Használat: helpovi <command> [kapcsolók]",
    onboard: "Telepíti a Helpovit erre a gépre, vagy újrafuttatja a telepítést",
    doctor: "Ellenőrzi a gépet, a Hermest és a telepítést, és semmit sem módosít",
    repair: "Újra megkeresi a Hermest, és megjavítja, ami miatt a Helpovi nem éri el",
    status: "Megmutatja a telepítést, és hogy válaszol-e",
    control: "Elindítja, leállítja vagy újraindítja a szervert (és az alagútját)",
    logs: "Megmutatja a szerver kimenetét; -f: folyamatosan követi, --tunnel: az alagútét mutatja",
    update:
      "Telepíti ezt a verziót, és újraindít; előbb a Hermest frissíti, ha ez a verzió igényli, vagy a --hermes kapcsolóval",
    updateCheck:
      "Az adatok egy másolatán kipróbálja a frissítést, és megmutatja, mit tenne; a futó verzió nem változik",
    rollback:
      "Visszatér az ez előtt telepített verzióra; a --data a frissítés előtt mentett adatokat is visszahozza",
    connect: "Módosítja, hogyan érhető el a Helpovi",
    quick: "Ideiglenes nyilvános címet nyit Cloudflare-fiók nélkül, a Ctrl+C lenyomásáig",
    serve: "Ebben a terminálban futtatja a szervert (a szolgáltatás is ezt futtatja)",
    uninstall:
      "Eltávolítja a szolgáltatásokat és a telepített verziókat; --purge: az adatokat is törli",
    backup:
      "Most készít biztonsági mentést a teljes telepítésről, ugyanúgy, mint az ütemezett mentés",
    restore:
      "A telepítés adatait egy biztonsági mentésre cseréli; ehhez elkéri a helyreállítási kulcsot",
    options: "Kapcsolók:",
    home: "A telepítés mappája (alapértelmezés: ~/.helpovi)",
    lang: "Az üzenetek nyelve",
    yes: "Nem kérdez semmit, minden kérdésnél az alapértelmezést választja",
    access: "Hogyan legyen elérhető a Helpovi, kérdés nélkül",
    memory: "Előkészítse-e a memóriához a Honchót a Dockerben, kérdés nélkül",
  },
  system: {
    title: "Ez a gép",
    checking: "A gép ellenőrzése",
    checked: "A gép ellenőrizve",
    lowMemory: "Ebben a gépben 2 GB-nál kevesebb RAM van. A Botok lelassulhatnak vagy leállhatnak.",
    lowDisk: "5 GB-nál kevesebb szabad hely van a lemezen.",
    inContainer:
      "Ez konténernek tűnik. Konténerben egyszerűbb a Helpovi lemezképét (deploy/docker) használni.",
  },
  node: {
    looking: "A Helpovi szerverét futtató Node keresése",
    hermes: "Node {{version}}, a Hermesből",
    system: "Node {{version}}, erről a számítógépről ({{path}})",
    installing: "A Hermes telepíti a saját Node-ját",
    installFailed: "A Hermes nem tudta telepíteni a Node-ját (kilépési kód: {{code}}).",
    missing:
      "Sem a Hermesben, sem ezen a számítógépen nincs Node {{min}} vagy újabb, és a Hermes nem tudta telepíteni.",
  },
  report: {
    os: "{{name}} ({{arch}})",
    memory: "RAM: {{free}} GB szabad, összesen {{total}} GB",
    disk: "Lemez: {{free}} GB szabad",
    service: "Háttérszolgáltatások: {{manager}}",
    serviceNone:
      "Nincs háttérszolgáltatás-kezelő; a Helpovi csak addig fut, amíg egy terminálban nyitva van",
    linger:
      "{{user}} szolgáltatásai kijelentkezéskor leállnak. Hogy a Helpovi tovább fusson, futtasd le egyszer: sudo loginctl enable-linger {{user}}",
    container: "Konténerben fut",
    root: "Root felhasználóként fut. A Botokhoz biztonságosabb egy hétköznapi felhasználói fiók.",
    tools: "Megvan: {{tools}}",
    hermesNone: "Nincs Hermes ezen a gépen",
    hermesWsl:
      "Ezen a számítógépen Linuxon (WSL) belül van egy Hermes: {{path}}. A Helpovinak magán a Windowson telepített Hermes kell. Az ügynökei átviteléhez futtasd Linuxban a hermes backup parancsot, majd ha a Hermes Windowson telepítve van, ott futtasd a hermes import parancsot az elkészült fájllal.",
    hermesBroken: "nem fut: {{error}}",
    hermesMethod: "telepítés módja: {{method}}, helye: {{dir}}",
    hermesOld: "régebbi, mint {{min}}, a legrégebbi Hermes, amellyel a Helpovi működik",
    hermesNoClient: "ebben a Hermesben nincs átjárókliens a Node-hoz; frissítsd",
    hermesDesktop: "A Hermes asztali alkalmazása telepítve van: {{path}}",
    hermesContainer: "Fut egy Hermes-konténer: {{name}}",
    homeMissing: "{{path}} még nem létezik",
    home: "{{path}}",
    homeProfiles_one: "{{count}} ügynök: {{names}}",
    homeProfiles_other: "{{count}} ügynök: {{names}}",
    homeModel: "Modell: {{model}} ({{provider}})",
    homeNoModel: "Még nincs kiválasztva modell",
    homeGatewayUp: "Az átjáró fut (v{{version}})",
    homeGatewayDown: "Az átjáró nem fut",
    homePluginOn: "A Helpovi bővítménye be van kapcsolva ({{target}})",
    homePluginOff: "A Helpovi bővítménye megvan, de nincs bekapcsolva ({{target}})",
    homeBotMode: "Már a Helpovi Botjai vannak benne",
  },
  hermes: {
    title: "Hermes",
    looking: "A Hermes keresése",
    shared:
      "Leállt, mert a Hermes módosítása megszakíthatna egy folyamatban lévő munkát itt: {{names}}. Frissítés vagy javítás előtt nézd meg, mely telepítések használják közösen a Hermest.",
    unknown: "ismeretlen helyi telepítés",
    found_one: "{{count}} Hermes-telepítés található",
    found_other: "{{count}} Hermes-telepítés található",
    oldQuestion: "A Hermes {{version}} régebbi, mint {{min}}. Mi legyen?",
    update: "Hermes frissítése",
    install: "Új Hermes telepítése a hivatalos telepítővel",
    folder: "Másik mappában van",
    folderQuestion: "Melyik mappában van a Hermesed?",
    folderEmpty:
      "Ebben a mappában nincs Hermes. Válaszd azt, amelyikben a Hermes config.yaml fájlja van.",
    folderTaken:
      "Ez a mappa egy ezen a számítógépen telepített Helpovihoz tartozik. Válassz másik mappát.",
    folderNoProgram:
      "Ebben a mappában egy Hermes ügynökei vannak, de az őket futtató program nincs. Válassz másik mappát. Az ügynökök megtartásához vond vissza, kezdd újra, telepíts új Hermest, és ezt a mappát add meg, amikor megkérdezzük, hol legyenek a Botok.",
    stop: "Leállítás",
    stopHint: "Telepítsd a Hermest magad, majd futtasd ezt újra",
    missingQuestion:
      "Ezen a gépen nincs olyan Hermes, amelyet a Helpovi használni tudna. Telepíted most?",
    namedBroken:
      "A Helpovihoz kiválasztott Hermes nem fut ({{bin}}: {{problem}}). Semmi sem változott. Javítsd meg, vagy válassz másikat, majd futtasd ezt újra.",
    namedNoClient:
      "A Helpovihoz kiválasztott Hermesben ({{bin}}) nincs átjárókliens a Helpovihoz. Semmi sem változott. Frissítsd, vagy válassz másikat, majd futtasd ezt újra.",
    stopped:
      "Leállítva. Telepítsd a Hermest ({{url}}), majd futtasd újra a helpovi onboard parancsot.",
    stopped_app:
      "Leállítva. Telepítsd a Hermest ({{url}}), majd telepítsd újra a Helpovit erre a számítógépre.",
    updating: "A Hermes frissítése a saját frissítőjével",
    updateFailed: "A Hermes frissítése ezzel a kóddal ért véget: {{code}}.",
    installing: "A Hermes telepítőjének futtatása ({{url}})",
    installFailed: "A Hermes telepítője ezzel a kóddal állt le: {{code}}.",
    installerChanged:
      "A Hermes letöltött telepítője nem az, amit a Helpovi vár ({{url}}). Semmi sem futott le.",
    installerUnreachable:
      "A Hermes telepítőjét nem sikerült letölteni ({{url}}). Semmi sem futott le. Ellenőrizd a számítógép internetkapcsolatát.",
    retry: "Újra",
    installed: "A Hermes telepítve",
    notSettled:
      "A telepítés és a frissítés után sincs olyan Hermes, amelyet a Helpovi használni tudna. Nézd meg a helpovi doctor paranccsal.",
    notSettled_app:
      "A telepítés és a frissítés után sincs olyan Hermes, amelyet a Helpovi használni tudna. A menüben: Helpovi ezen a számítógépen > Számítógép ellenőrzése.",
    preparing: "A munkaterület Hermesének előkészítése",
    prepared: "A Hermes használatra kész",
  },
  home: {
    title: "Hermes-mappák",
    question: "Hol éljenek a munkaterület Botjai?",
    separate: "Saját Hermes-mappában (ajánlott)",
    separateHint: "{{path}}; a saját Hermesed nem változik",
    existing: "A te Hermesedben",
    existingHint_one: "{{path}}; a benne lévő {{count}} ügynökből Bot lesz",
    existingHint_other: "{{path}}; a benne lévő {{count}} ügynökből Bot lesz",
    existingNew: "{{path}}, most jön létre",
    folder: "Egy másik mappában lévő Hermesben",
    sharedGateway: "A Hermesed átjárója fut; a Helpovi is ezt használja.",
  },
  workspace: {
    question: "Mappa a Botok fájljainak és projektjeinek",
    absolute: "Teljes elérési utat adj meg: / jellel kezdődjön, Windowson pedig meghajtóbetűvel.",
    inRepository:
      "{{repository}} egy git-repository. A benne dolgozó Botok a saját projektjüknek néznék.",
  },
  port: {
    invalid: "{{port}} nem portszám (1 és 65535 között lehet).",
    moved: "Foglalt port: {{from}}. A Helpovi ezt használja: {{to}}.",
    busy: "Ezt a portot egy másik program használja: {{port}}.",
  },
  access: {
    question: "Hogyan legyen elérhető a Helpovi?",
    addressUsed: "Ezt a címet egy másik munkaterület használja. Válassz másikat.",
    invalidHostname: "Ilyen címet adj meg: helpovi.example.com, https:// nélkül.",
    local: {
      label: "Csak ezen a számítógépen",
      hint: "http://localhost; a távoli elérést bármikor beállíthatod: Beállítások > Távoli elérés, vagy helpovi connect",
      hint_app:
        "http://localhost; a távoli elérést bármikor beállíthatod a menüben: Helpovi ezen a számítógépen",
    },
    lan: {
      label: "Helyi hálózat",
      hint: "Az ugyanezen a hálózaton lévő telefonok ezt nyitják meg: {{address}}",
      none: "Ennek a gépnek nincs helyi hálózati címe.",
      passkeys:
        "A böngészők csak HTTPS-en vagy a localhost címen engedik az azonosítókulcsokat és az értesítéseket. Helyi hálózati címen jelszóval jelentkezz be.",
    },
    cloudflare: {
      label: "Cloudflare Tunnel (távoli eléréshez ajánlott)",
      hint: "Állandó https-cím a saját domaineden, nyitott port nélkül; olyan Cloudflare-fiók kell hozzá, amelyben a domain is benne van",
      hostname: "Cím a domaineden",
      downloading: "A cloudflared letöltése",
      downloaded: "A cloudflared letöltve",
      needsLogin:
        "A Cloudflare-bejelentkezéshez böngésző kell. Futtasd a helpovi connect parancsot egy terminálban, vagy válaszd a tokenes módot (cloudflare-token).",
      loginNote:
        "Megnyílik egy Cloudflare-oldal a böngészőben: jelentkezz be, válaszd ki a domaint, és hagyd jóvá. Ha nem nyílik meg böngésző, nyisd meg a linket, amelyet a cloudflared kiír.",
      loginFailed: "A Cloudflare-bejelentkezés nem fejeződött be.",
      downloadFailed: "Nem sikerült letölteni a cloudflared programot.",
      creating: "Az alagút beállítása",
      tunnelFailed: "Nem sikerült beállítani az alagutat.",
      routing: "A cím átirányítása az alagútra",
      recordExists: "{{host}} már máshová mutat. Átirányítod erre az alagútra?",
      routeFailed: "Nem sikerült létrehozni a DNS-rekordot.",
    },
    cloudflareToken: {
      label: "Cloudflare Tunnel tokennel",
      hint: "Hozd létre az alagutat a Cloudflare irányítópultján, és illeszd be a tokenjét; itt nem kell hozzá böngésző",
      steps:
        "1. A Cloudflare irányítópultján: Zero Trust > Networks > Tunnels > Create a tunnel (Cloudflared).\n2. Adj hozzá egy public hostname-et, és állítsd be szolgáltatásként ezt: {{service}}\n3. Másold ki a tokent az ott látható telepítési parancsból (a --token utáni hosszú szöveg).",
      token: "Az alagút tokenje",
      invalid: "Ez nem tűnik alagúttokennek.",
    },
    tailscale: {
      label: "Tailscale (magánhálózat)",
      ready: "A tailneten lévő készülékeid ezt nyitják meg: https://{{name}}",
      stopped:
        "A Tailscale telepítve van, de nem csatlakozik. Előbb futtasd a tailscale up parancsot.",
      missing: "A Tailscale nincs telepítve (tailscale.com/download).",
      serving: "A tailnet-cím bekapcsolása",
      serveFailed:
        "A tailscale serve nem sikerült. Lehet, hogy a Tailscale felügyeleti konzoljában be kell kapcsolni a HTTPS-t a tailnethez, sudo nélkül pedig egyszer le kell futtatni ezt: sudo tailscale set --operator=$USER",
    },
    proxy: {
      address:
        "A proxyt futtató gép IP-címe (a Helpovi csak erről a címről fogadja el, hogy ki a látogató)",
      invalidAddress: "Adj meg egy IP-címet, például 192.168.1.10.",
      label: "Saját domain és reverse proxy",
      hint: "Caddy, nginx, Traefik vagy más proxy a gép előtt",
      url: "A cím, amelyet az emberek megnyitnak",
      invalid: "Teljes címet adj meg, például https://helpovi.example.com.",
      remote:
        "Másik gépen fut a proxy? Akkor a Helpovi nemcsak ezen a gépen, hanem a hálózaton is fogadja a kapcsolatokat.",
      snippet: "Proxybeállítások (ide is mentve: {{folder}})",
    },
  },
  app: {
    installing: "A Helpovi telepítése",
    installed: "Helpovi {{folder}} telepítve",
  },
  plugin: {
    enabling: "A Helpovi Hermes-bővítményének bekapcsolása",
    enabled: "Bővítmény bekapcsolva",
    keptFolder: "A bővítmény mappája változatlan maradt",
    keptFolderNote:
      "A Hermesben már van egy saját plugins/helpovi mappa, ezért változatlan maradt. Ha ennek a verziónak a bővítményét szeretnéd használni, távolítsd el a mappát, és futtasd ezt újra.",
    reloading: "Az új bővítmény betöltése a Hermesbe",
    reloaded_one: "A Hermes {{count}} Botnál már az új bővítményt futtatja",
    reloaded_other: "A Hermes {{count}} Botnál már az új bővítményt futtatja",
    noGateway: "A Hermes átjárója nem fut; indításkor tölti be az új bővítményt",
    notReloaded: "A Hermes az előző bővítményt tartotta meg",
    reloadFailed:
      "Az átjáró újraindításáig (hermes gateway restart) a Hermes az előző bővítményt használja ezeknél a Botoknál: {{bots}}.",
    reloadFailed_app:
      "Az átjáró újraindulásáig, például a számítógép újraindításáig a Hermes az előző bővítményt használja ezeknél a Botoknál: {{bots}}.",
  },
  gateway: {
    installing: "A Hermes átjárójának beállítása szolgáltatásként",
    installed: "A Hermes átjárószolgáltatása használatra kész",
    failed:
      "Nem sikerült beállítani a Hermes átjárószolgáltatását; a Helpovi szervere indítja el az átjárót, amikor kell",
    stopping: "A Helpovi Botjait kiszolgáló Hermes-átjáró leállítása",
    stopped: "A Hermes átjárója leállt",
    notStopped: "A Hermes átjárója nem állt le; a Botjai addig dolgoznak, amíg ki nem lép",
    checking: "A Helpovi és a Hermes kapcsolatának ellenőrzése",
    reachable: "A Helpovi eléri a Hermest",
    unreachable: "A Helpovi nem éri el a Hermest",
    reasonTitle: "A Hermes válasza",
    repairLater:
      "Amíg a Helpovi nem éri el a Hermest, a Botok nem tudnak válaszolni. Ha a fenti ok megszűnt, a helpovi repair ellenőrzi és megjavítja a kapcsolatot.",
    repairLater_app:
      "Amíg a Helpovi nem éri el a Hermest, a Botok nem tudnak válaszolni. Ha a fenti ok megszűnt, a menüben ellenőrizheted és megjavíthatod a kapcsolatot: Helpovi ezen a számítógépen > Hermes-kapcsolat javítása.",
  },
  service: {
    installing: "A háttérszolgáltatás beállítása",
    installed: "A szolgáltatás használatra kész ({{manager}})",
    starting: "A Helpovi indítása",
    started: "A Helpovi elindult",
    unavailable: "Ezen a gépen nincs háttérszolgáltatás-kezelő; a Helpovit neked kell elindítanod.",
    linger:
      "{{user}} szolgáltatásai kijelentkezéskor leállnak. Hogy a Helpovi tovább fusson, futtasd le egyszer: sudo loginctl enable-linger {{user}}",
    lingerOn: "A Helpovi a kijelentkezésed után is fut",
    runYourself: "Így indítsd el a Helpovit",
  },
  health: {
    waiting: "Várakozás a szerver válaszára",
    up: "A szerver válaszol (v{{version}})",
    timeout: "A szerver 90 másodpercen belül nem válaszolt",
    failed: "A Helpovi nem indult el.",
    logsTitle: "Így nézheted meg az okát",
  },
  done: {
    title: "A Helpovi használatra kész",
    open: "Nyisd meg: {{url}}",
    addresses: "Ezeken a címeken is elérhető:",
    ownerLink:
      "Ezen a linken hozd létre a munkaterület tulajdonosi fiókját; a beállítási kód is benne van:",
    ownerCode: "Beállítási kód, ha magad írod be a címet: {{code}}",
    model: "Ezután az alkalmazás kér egy modellfiókot, és az első Bot a csevegésében vár.",
    connectLater: "Ha telefonról vagy máshonnan is elérnéd: helpovi connect",
    outro: "Kész.",
  },
  onboard: {
    title: "Helpovi {{version}}",
    again:
      "A Helpovi {{version}} már telepítve van itt: {{home}}. Ez a futtatás megtartja a munkaterület adatait, és csak azt módosítja, amit kiválasztasz.",
    applying: "Telepítés",
    stopped: "A telepítés leállt.",
  },
  doctor: {
    title: "A Helpovi ellenőrzése",
    noInstall: "A Helpovi még nincs telepítve itt: {{home}} (helpovi onboard).",
    noInstall_app: "A Helpovi még nincs telepítve itt: {{home}}.",
    done: "Az ellenőrzés kész; semmi sem változott.",
  },
  status: {
    title: "Telepítés",
    version: "Verzió: {{version}} ({{root}})",
    address: "Cím: {{url}}",
    access: "Elérés: {{kind}}",
    workspace: "Munkamappa: {{path}}",
    hermes: "Hermes: {{bin}}, mappája: {{home}}",
    server: "Szerverszolgáltatás: {{state}}",
    tunnel: "Alagútszolgáltatás: {{state}}",
    noService: "Nincs háttérszolgáltatás; kézzel indul",
    up: "Válaszol (v{{version}})",
    down: "Nem válaszol",
    ownerLink: "Tulajdonosi regisztráció (az első fiókig): {{link}}",
    memory: "Memória (Honcho): {{url}}, {{state}}",
    memoryUp: "fut",
    memoryDown: "leállítva",
    memoryUnknown: "a Docker nem válaszol",
    kinds: {
      local: "csak ezen a számítógépen",
      lan: "helyi hálózat",
      cloudflare: "Cloudflare Tunnel",
      "cloudflare-token": "Cloudflare Tunnel tokennel",
      tailscale: "Tailscale",
      proxy: "saját domain és reverse proxy",
    },
  },
  manage: {
    notInstalled: "A Helpovi nincs telepítve itt: {{home}} (helpovi onboard).",
    notInstalled_app: "A Helpovi nincs telepítve itt: {{home}}.",
    noService:
      "Ennek a telepítésnek nincs háttérszolgáltatása; futtasd a helpovi serve paranccsal.",
    noService_app:
      "Ez a telepítés háttérszolgáltatás nélkül fut, ezért az alkalmazás nem tudja elindítani vagy leállítani.",
    started: "Elindítva",
    stopped: "Leállítva",
    restarted: "Újraindítva",
    restartYourself: "Az új verzióhoz indítsd újra a futó helpovi serve parancsot.",
    restartYourself_app: "Az új verzióhoz indítsd újra a Helpovit ott, ahol fut.",
  },
  memory: {
    ask: "Beállítod a memóriát ezen a számítógépen? A Helpovi most letölti a Dockerbe a Honchót, a memória szolgáltatását, és elindítja, amint az alkalmazásban kiválasztod a memória modelljeit.",
    preparing: "A memóriához tartozó Honcho letöltése (első alkalommal néhány percig tart)",
    prepared: "A memóriához tartozó Honcho letöltve",
    turnOn:
      "A memória bekapcsolásához válaszd ki a modelljeit az alkalmazásban a Beállítások > Memória oldalon, majd állítsd be a memóriát.",
    elsewhere:
      "A memória a Honchón fut. Linuxon és macOS-en a Helpovi magától beállítja; itt egy általad futtatott Honchót csatlakoztathatsz az alkalmazásban: Beállítások > Memória.",
    docker: {
      missing:
        "A memória a Dockerben futó Honchót használja, de ezen a számítógépen nincs Docker. Telepítsd a Dockert a Compose-zal együtt, majd állítsd be a memóriát az alkalmazásban: Beállítások > Memória.",
      stopped:
        "A memória a Dockerben futó Honchót használja, de a Docker nem fut. Indítsd el, majd állítsd be a memóriát az alkalmazásban: Beállítások > Memória.",
      denied:
        "A memória a Dockerben futó Honchót használja, de a Docker elutasítja ezt a felhasználót. Add hozzá a felhasználót a docker csoporthoz, majd állítsd be a memóriát az alkalmazásban: Beállítások > Memória.",
    },
    problems: {
      unsupported:
        "A Helpovi csak Linuxon és macOS-en állítja be magától a memóriához tartozó Honchót.",
      noDocker: "Hiányzik a Docker a Compose-zal.",
      dockerStopped: "A Docker nem fut.",
      dockerDenied: "A Docker elutasítja ezt a felhasználót.",
      portsBusy: "A memóriához tartozó Honcho portjait egy másik program használja.",
      download:
        "Nem sikerült letölteni a memóriához tartozó Honchót. Az alkalmazásban újra próbálhatod: Beállítások > Memória.",
      start: "A memóriához tartozó Honcho nem indult el.",
      timeout: "A memóriához tartozó Honcho nem válaszolt időben.",
      database: "A memória adatbázisát nem sikerült olvasni vagy írni.",
    },
    failed:
      "Nem sikerült előkészíteni a memóriához tartozó Honchót. Az alkalmazásban újra próbálhatod: Beállítások > Memória.",
    updating: "A memóriához tartozó Honcho frissítése",
    updated: "A memóriához tartozó Honcho naprakész",
    updateFailed: "A memóriához tartozó Honcho nem frissült",
    updateFailedNote:
      "A memóriához tartozó Honcho a korábbi verzióval fut tovább. Ellenőrizd, hogy fut-e a Docker, majd frissíts újra.",
  },
  update: {
    title: "A Helpovi frissítése",
    done: "Frissítve.",
    same: "A Helpovi {{version}} már ezt a buildet futtatja.",
    older:
      "Ebben a csomagban {{version}} van, ami régebbi a telepítettnél ({{installed}}). Korábbi verzióra a helpovi rollback paranccsal térhetsz vissza.",
    older_app:
      "Ebben az alkalmazásban {{version}} van, ami régebbi a telepítettnél ({{installed}}). Korábbi verzióra a menüben térhetsz vissza: Helpovi ezen a számítógépen > Vissza az előző verzióra.",
    busy: "Biztonsági mentés vagy visszaállítás fut. Frissíts, amikor befejeződött.",
    checkTitle: "Frissítés ellenőrzése: Helpovi {{version}}",
    checkInstalled: "Az új verzió csomagjai telepíthetők",
    checkBefore: "Frissítés előtt",
    checkOneWay:
      "Ez a frissítés új azonosítót ad a Botoknak, és ha egyszer sikeresen lefutott, a helpovi rollback nem tudja visszavonni. Előbb készíts másolatot a számítógép lemezéről.",
    checkHermes: "A frissítés a Hermest is a legújabb verzióra hozza, és ez nem vonható vissza.",
    checkUntried:
      "Azt, hogy az új verzió elindul-e, ez az ellenőrzés nem tudja kipróbálni. Ha nem indul el, a frissítés visszaállítja a mostani verziót.",
    checkDone:
      "A frissítés az adataid másolatán hiba nélkül lefutott. Semmi sem változott, a Helpovi {{version}} végig futott. A telepítéshez futtasd a helpovi update parancsot.",
    checkFailed:
      "A frissítés itt leállna. Semmi sem változott, a Helpovi {{version}} végig futott.",
    diskFilled:
      "Betelt a lemez a memória adatbázisának mentése közben. Szabadíts fel helyet, majd frissíts újra.",
    noRoom: "A frissítéshez {{needed}} szabad hely kell ezen a lemezen, de csak {{free}} van.",
    hermesNeeded:
      "Ehhez a verzióhoz Hermes {{min}} vagy újabb kell, a telepített verzió pedig {{version}}. A Hermes azután frissül, hogy az új verzió kipróbálása az adataid másolatán sikerült.",
    hermesOld:
      "A Hermes még mindig {{version}} verziójú, a Helpovinak ehhez a verziójához pedig {{min}} vagy újabb kell. A Helpovi nem változott. Frissítsd a Hermest, majd újra a Helpovit.",
    hermesUntested:
      "A Helpovinak ezt a verzióját még nem próbálták ki a Hermes {{version}} verziójával; a legújabb kipróbált verzió: {{tested}}. A Beállítások > Szerver oldalon látod, hogy érinti-e ez a Helpovi valamelyik részét.",
    stopping: "A szerver leállítása",
    stopped: "A szerver leállt",
    saving: "Az adatbázis mentése a jelenlegi állapotában",
    saved: "Adatbázis mentve ide: {{file}}",
    savingMemory: "A memória adatbázisának mentése",
    memorySaved: "A memória adatbázisa mentve ide: {{file}}",
    memoryNotSaved:
      "Nem sikerült menteni a memória adatbázisát, ezért a memória most a jelenlegi verziójánál marad.",
    memoryKept:
      "A memória a jelenlegi verziójánál marad, mert előtte nem sikerült menteni az adatbázisát.",
    trying: "Az új verzió adatbázis-módosításainak kipróbálása egy másolaton",
    tried_one: "{{count}} adatbázis-módosítás hiba nélkül lefut",
    tried_other: "{{count}} adatbázis-módosítás hiba nélkül lefut",
    noChanges: "Ez a verzió semmit sem módosít az adatbázisban",
    transferring: "A Botok azonosítóinak és a munkaterület adatainak ellenőrzése",
    transferred: "A munkaterület adatai és a Botok hozzárendelései ellenőrizve",
    incompatible:
      "Ez a verzió nem tudja megnyitni az összes munkaterületet. Válassz olyat, amelyik támogatja őket.",
    protected:
      "Ebben a telepítésben további munkaterületek is vannak. Távolítsd el az adataik törlése nélkül.",
    savedTransfer:
      "Ehhez a verzióhoz már van egy korábbi adatbázis. A helyreállítási fájljai megmaradtak.",
    uncertain:
      "Néhány adatot nem sikerült ellenőrizni. Az eredeti Hermes-telepítést, Bot-előzményeket és munkamappát használd.",
    unverified: {
      home: "{{subject}} eltér attól, amivel ezt a telepítést beállították. Tedd vissza az eredeti Hermes-mappát, a bővítmény linkjét és a munkamappát, majd frissíts újra.",
      renamed:
        "{{subject}} Botnak korábban más neve volt, ezért a régebbi adatai nem különböztethetők meg egy másik Bot adataitól.",
      older:
        "{{subject}} régebbi az ilyen nevű Botnál, ezért lehet, hogy egy korábbi, ugyanilyen nevű Bothoz tartozik. Az átmásolt vagy visszaállított Hermes-mappa is újabbnak látszik a hozzá tartozó adatoknál.",
      history:
        "{{subject}} Bot rögzített műveletei egy másik Bot előzményeiben vannak, ezért lehet, hogy ahhoz a Bothoz tartoznak.",
      folder: "{{subject}} csak egy link. Tedd a helyére magát a mappát, majd frissíts újra.",
      database: "Az adatbázist nem egy kiadott verzió hozta létre ({{subject}}).",
      record: "Ezt az adatot nem sikerült beolvasni: {{subject}}.",
      changed: "{{subject}} megváltozott a frissítés közben. Frissíts újra.",
    },
    deletedBots: "A törölt Botok adatai és fájljai a saját azonosítójukkal megmaradtak: {{names}}.",
    severalPeople:
      "Mostantól mindenkinek saját csevegései vannak. Az eddigi csevegések az első tulajdonosnál maradnak, a többi fiók pedig minden Bottal beszélhet, és feladatot is adhat nekik. Ezt itt módosíthatod: Beállítások > Emberek.",
    unclaimed_one:
      "Nem látszik, ki állított be {{count}} rutint vagy kártyát, ezért az egyelőre csak olvasni tud. Nyisd meg, és mentsd el, hogy a nevedben dolgozhasson.",
    unclaimed_other:
      "Nem látszik, ki állított be {{count}} rutint és kártyát, ezért ezek egyelőre csak olvasni tudnak. Nyisd meg őket egyenként, és mentsd el mindegyiket, hogy a nevedben dolgozhassanak.",
    trialFailed: "Az új verzió adatbázis-módosításai a másolaton nem sikerültek",
    stoppedBy: "Ami leállította a frissítést",
    unchanged: "Semmi sem változott: a Helpovi {{version}} újra fut, az adatai a régiek.",
    stillDown:
      "Semmi sem változott, de a Helpovi {{version}} az újraindítás után nem válaszolt. Az okát a helpovi logs paranccsal nézheted meg.",
    stillDown_app:
      "Semmi sem változott, de a Helpovi {{version}} az újraindítás után nem válaszolt. Az okát a menüben nézheted meg: Helpovi ezen a számítógépen > Szerver kimenete.",
    waiting: "Várakozás a Helpovi {{version}} válaszára",
    noAnswer: "A Helpovi {{version}} nem válaszolt",
    didNotStart: "A Helpovi {{version}} nem indult el.",
    serverOutput: "A szerver utolsó kimenete:",
    reverting: "Visszatérés erre a verzióra: {{version}}, a frissítés előtti adatbázissal",
    reverted:
      "A Helpovi {{version}} újra fut, a frissítés előtti adataival. A frissítés nem lépett életbe.",
    revertFailed:
      "A Helpovi {{version}} sem indult el. A frissítés előtti adatbázis itt van: {{file}}. Az okát a helpovi logs paranccsal nézheted meg.",
    revertFailed_app:
      "A Helpovi {{version}} sem indult el. A frissítés előtti adatbázis itt van: {{file}}. Az okát a menüben nézheted meg: Helpovi ezen a számítógépen > Szerver kimenete.",
    cannotRevert:
      "Nincs korábbi verzió, amelyre vissza lehetne térni. Az okot a helpovi logs paranccsal nézheted meg.",
    cannotRevert_app:
      "Nincs korábbi verzió, amelyre vissza lehetne térni. Az okot a menüben nézheted meg: Helpovi ezen a számítógépen > Szerver kimenete.",
  },
  connect: {
    title: "A Helpovi elérése",
    address: "Az új cím",
    done: "A Helpovi itt érhető el: {{url}}.",
  },
  quick: {
    starting: "Ideiglenes cím megnyitása",
    ready: "Ideiglenes cím (a Ctrl+C lenyomásáig)",
    temporary:
      "Aki ismeri ezt a címet, eljut a bejelentkezési oldalra. A cím minden futtatáskor változik; állandó címhez használd a helpovi connect parancsot.",
    closed: "Az ideiglenes cím megszűnt.",
  },
  backup: {
    title: "Biztonsági mentés a Helpoviról",
    off: "A biztonsági mentésekhez még nincs helyreállítási kulcs. Kapcsold be őket az alkalmazásban a Beállítások > Biztonsági mentések oldalon; a kulcsot csak egyszer mutatja meg.",
    steps: {
      hermes:
        "A Hermes mentése: minden Bot a beszélgetéseivel, memóriájával, készségeivel, rutinjaival és bejelentkezéseivel",
      database: "A Helpovi adatbázisának és titkos adatainak mentése",
      memory: "A memória adatbázisának mentése",
      archive: "A mentés titkosítása a helyreállítási kulccsal, a munkamappával együtt",
      folder: "Másolás a biztonsági mentések mappájába",
      s3: "Feltöltés a tárhelyre",
    },
    problems: {
      off: "A biztonsági mentésekhez még nincs helyreállítási kulcs.",
      notInstalled: "A Helpovi itt nincs telepítve.",
      busy: "Másik biztonsági mentés vagy visszaállítás fut.",
      changed: "A mentés készítése közben Botok dolgoztak. Próbáld újra, ha végeztek.",
      hermes: "A Hermes nem tudott biztonsági mentést készíteni magáról.",
      database: "Nem sikerült olvasni a Helpovi adatbázisát.",
      archive: "Nem sikerült megírni a mentés fájlját. Ellenőrizd a szabad lemezterületet.",
    },
    done: "Biztonsági mentés kész: {{file}} ({{size}})",
    missingMachines:
      "Ebből a mentésből hiányoznak egy vagy több Hermes-telepítés adatai. Ellenőrizd a kapcsolatukat a Beállítások > Szerver oldalon, és készíts új mentést.",
    missingMemory: "A memória adatbázisa nincs benne ebben a mentésben: a Honcho nem futott.",
    missingHermesFiles:
      "A Hermes kihagyott néhány fájlt a saját részéből; a többi benne van a mentésben.",
    missingMemoryElsewhere:
      "A memória adatbázisa nincs benne ebben a mentésben: a szolgáltatása a Helpovitól külön fut. Ott készíts róla mentést, ahol fut.",
    otherUser:
      "Ezt a parancsot azzal a felhasználóval kell futtatni, akivel a Helpovi fut, különben olyan fájlok maradnak, amelyeket a Helpovi nem tud olvasni. Konténerben add hozzá a --user hermes kapcsolót közvetlenül a docker exec vagy a docker compose exec után.",
    folderFailed: "Nem sikerült a mentések mappájába másolni.",
    s3Failed: "Nem sikerült feltölteni a tárhelyre.",
  },
  restore: {
    title: "Biztonsági mentés visszaállítása",
    noFile: "Itt nincs fájl: {{file}}.",
    askKey: "A mentés helyreállítási kulcsa",
    notAKey: "A helyreállítási kulcs így kezdődik: AGE-SECRET-KEY-PQ-1.",
    fetching: "A mentés letöltése a tárhelyről",
    opening: "A mentés megnyitása",
    opened: "Mentés megnyitva, készült: {{date}}",
    wrongKey: "Ez a helyreállítási kulcs nem nyitja a mentést.",
    notABackup: "Ez a fájl nem a Helpovi biztonsági mentése, vagy megsérült.",
    otherVersion:
      "Ezt a mentést a Helpovi vagy a Hermes újabb verziója készítette, ezért semmi sem változott. Előbb frissítsd itt a Helpovit, majd állítsd vissza a mentést.",
    otherAccess:
      "Ebben a Helpoviban már vannak fiókok, és eltérnek a mentésben lévőktől, ezért semmi sem változott. A mentést egy új, üres Helpoviba állítsd vissza, mielőtt ott bárki fiókot hoz létre.",
    nextStart:
      "A mentés ellenőrizve, készen áll. A Helpovi most leáll, és a konténer újraindulásakor a helyére teszi. Ha a konténer egy percen belül nem indul el magától, indítsd el. A naplójában látszik, mikor készült el a visszaállítás.",
    nextStartUndo:
      "Ha utána vissza akarod vonni, állítsd vissza ezt ugyanazzal a helyreállítási kulccsal: {{file}}.",
    summaryTitle: "A mentés tartalma",
    summary: "Készült: {{date}}, Helpovi {{helpovi}}, Hermes {{hermes}}.",
    summaryMemory: "A memória adatbázisa benne van.",
    summaryNoMemory: "A memória adatbázisa nincs benne.",
    undoPoint:
      "Előbb mentés készül erről a telepítésről, hogy a visszaállítást vissza lehessen vonni",
    undoPointMade: "Ennek a telepítésnek a mentése: {{file}}",
    stopping: "A Helpovi és a Botjai leállítása",
    steps: {
      hermes:
        "A Hermes visszaállítása: minden Bot a beszélgetéseivel, memóriájával és bejelentkezéseivel",
      database: "A Helpovi adatbázisának és titkos kulcsának visszaállítása",
      workspace: "A munkamappa visszaállítása",
      memory: "A memória adatbázisának visszaállítása és a Honcho indítása",
    },
    hermesNote: "A Hermes kihagyott néhány fájlt:",
    hermesRefused:
      "A Hermes elutasította a mentést, és semmit sem állított vissza. Ez a telepítés nem változott.",
    unchanged: "A Helpovi újra fut, ugyanúgy, mint előtte.",
    startYourself:
      "Indítsd el újra a Helpovit: ebben a telepítésben nincs szolgáltatás, amely elindítaná.",
    workspaceAside: "Az itt lévő munkamappa új helye: {{folder}}.",
    memoryFailed:
      "Nem sikerült visszaállítani a memóriához tartozó Honchót: {{problem}} Amíg nem fut újra, a Botok nem érik el a memóriát.",
    done: "Visszaállítva. Ha visszavonnád, állítsd vissza ezt a mentést ugyanazzal a helyreállítási kulccsal: {{file}}.",
    failed: "A visszaállítás félbeszakadt.",
    undo: "A mentés egy része már a helyén van. Ha visszatérnél a korábbi állapothoz, állítsd vissza ezt a mentést ugyanazzal a helyreállítási kulccsal: {{file}}.",
  },
  rollback: {
    incompatible:
      "Ez a verzió nem tudja olvasni a munkaterület Bot-azonosítóit. A korábbi verziót a saját adatbázisával és munkamappáival együtt állítsd vissza.",
    newerData:
      "Semmi sem változott. A most futó verzió módosította az adatokat, ezért a korábbi verzió így nem tudja használni őket.",
    askData:
      "Ez a verzió módosította az adatokat, ezért visszatéréskor az adatok is visszaállnak a korábbi állapotukra ({{at}}). Ami azóta a Helpoviba került, hiányozni fog. A mostani adatbázisról megmarad egy másolat. Visszatérsz?",
    askMemory:
      "Ez a verzió módosította a Botok memóriáját, ezért visszatéréskor a memória is visszaáll a korábbi állapotára ({{at}}). Amit a Botok azóta tanultak, hiányozni fog. Visszatérsz?",
    askBoth:
      "Ez a verzió módosította az adatokat és a Botok memóriáját, ezért visszatéréskor mindkettő visszaáll a korábbi állapotára ({{at}}). Ami azóta a Helpoviba került, és amit a Botok azóta tanultak, hiányozni fog. A mostani adatbázisról megmarad egy másolat. Visszatérsz?",
    withData:
      "Ha mégis visszatérnél, az adatok korábbi állapotával ({{at}}), futtasd ezt: helpovi rollback --data. Ami azóta bekerült, hiányozni fog; a most használt adatok külön megmaradnak.",
    stopFirst: "Semmi sem változott. Előbb állítsd le a Helpovit, majd futtasd ezt újra.",
    dataBack:
      "Visszaálltak a frissítés előtti adatok. Az eddig használt adatbázis itt maradt meg: {{kept}}",
    dataFailed: "Nem sikerült visszaállítani a frissítés előtti adatokat, ezért ez a verzió marad.",
    memory: "A frissítés előtti memória visszaállítása",
    memoryBack: "A memória olyan, amilyen a frissítés előtt volt",
    memoryFailed:
      "A memória nem tudott visszatérni a korábbi verziójára. A Botok nélküle is dolgoznak; a frissítés előtti adatai itt vannak: {{file}}",
    none: "Nincs korábbi verzió, amelyre vissza lehetne térni.",
    done: "Újra ez a verzió fut: {{folder}}.",
  },
  repair: {
    title: "A Helpovi és a Hermes kapcsolatának javítása",
    noVersion:
      "Ebben a telepítésben nincs megjavítható verzió; a helpovi onboard paranccsal telepítsd újra.",
    noVersion_app:
      "Ebben a telepítésben nincs megjavítható verzió; telepítsd újra a menüben: Helpovi ezen a számítógépen > Telepítés újrafuttatása.",
    moved: "A Helpovi mostantól innen futtatja a Hermest: {{to}} (korábban: {{from}})",
    gateway: "A Hermes átjárószolgáltatásának frissítése",
    gatewayStarted: "A Hermes átjárószolgáltatása naprakész, és fut",
    gatewayFailed: "A Hermes átjárószolgáltatása nem indult el",
    noGatewayService:
      "Ebben a Hermes-mappában nincs átjárószolgáltatás; az átjárót a Helpovi szervere indítja el",
    memory: "A memória újraindítása",
    memoryStarted: "A memória újra működik",
    memoryFailed: "A memória nem indult el. {{reason}}",
    done: "Megjavítva: a Helpovi eléri a Hermest.",
    notDone: "A Helpovi továbbra sem éri el a Hermest; az okot a Hermes fenti üzenete írja le.",
    stopped: "A javítás leállt.",
  },
  uninstall: {
    purgeQuestion:
      "Törlöd ezt a mappát: {{home}}? Vele együtt törlődik a munkaterület adatbázisa, a titkos kulcsa és a Helpovi Hermes-mappája. Ez nem vonható vissza.",
    keptData:
      "Eltávolítva. A munkaterület adatai itt maradnak: {{home}}; a helpovi onboard újra megtalálja őket.",
    keptData_app:
      "Eltávolítva. A munkaterület adatai itt maradnak: {{home}}; ha újra telepíted a Helpovit erre a számítógépre, megtalálja őket.",
    purged: "Eltávolítva, az összes adattal együtt.",
  },
};
