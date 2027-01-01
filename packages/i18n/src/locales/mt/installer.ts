import type { Translated } from "../../translation";

export const installer: Translated = {
  common: {
    yes: "iva",
    no: "le",
    cancelled:
      "Waqaf. Il-passi li tlestew jibqgħu kif inhuma; biex tkompli, erġa’ ħaddem il-kmand.",
    needsAnswer:
      "M’hemmx risposta għal “{{question}}”. Ħaddem il-kmand f’terminal, jew agħti r-risposta bħala għażla (helpovi help).",
  },
  companion: {
    title: "Qabbad Hermes ma’ spazju tax-xogħol li diġà għandek",
    origin:
      "Daħħal l-indirizz HTTPS tal-ispazju tax-xogħol. Fuq is-server innifsu tista’ tuża http://127.0.0.1 bil-port tas-server.",
    name: "Agħti isem lill-installazzjoni ta’ Hermes fuq dan il-kompjuter. Biex terġa’ tqabbadha, uża l-istess isem.",
    invalidName:
      "Uża minn 1 sa 32 karattru: ittri żgħar minn a sa z, numri jew sing (-). Ibda b’ittra jew b’numru.",
    invalidOrigin:
      "Daħħal l-indirizz tal-ispazju tax-xogħol biss. Konnessjoni mill-bogħod teħtieġ HTTPS.",
    secret: "Daħħal il-kodiċi tat-tqabbid ta’ darba minn Settings > Server fl-ispazju tax-xogħol.",
    code: "Daħħal il-kodiċi tat-tqabbid sħiħ.",
    restore:
      "Trid tirkupra installazzjoni ta’ Hermes li ntilfet minn backup tal-ispazju tax-xogħol fuq dan il-kompjuter?",
    renewCode:
      "Minn Settings > Server, ġedded il-kodiċi tal-installazzjoni li ntilfet u daħħlu hawn. Il-kodiċi juri liema hu l-ispazju tax-xogħol.",
    backupFile: "Daħħal il-path sħiħ tal-backup .age tas-sid fuq dan il-kompjuter.",
    invalidFile: "Daħħal il-path sħiħ ta’ fajl .age li jeżisti.",
    installation:
      "Ikkopja l-ID tal-installazzjoni li ntilfet minn Settings > Server u daħħlu hawn.",
    invalidInstallation: "Daħħal l-ID sħiħ tal-installazzjoni, bis-singijiet b’kollox.",
    restoring: "Qed jirkupra l-installazzjoni ta’ Hermes li għażilt",
    restoreFailed:
      "L-installazzjoni ma ġietx irkuprata. Ara l-backup, l-ispazju tax-xogħol u l-ID tal-installazzjoni. Biex tirkupra x’imkien ieħor, uża isem ġdid.",
    incomplete:
      "Dan il-folder diġà fih id-dejta. Biex tirkupra l-backup, erġa’ ibda b’isem li għadu ma ntużax.",
    retry:
      "Din l-installazzjoni qed tistenna t-tqabbid. Iftaħ l-installer, uża l-istess isem u l-istess indirizz tal-ispazju tax-xogħol, u ġedded il-kodiċi tagħha minn Settings > Server.",
    foreign: "Dan l-isem huwa ta’ spazju tax-xogħol ieħor. Agħżel isem ġdid.",
    busy: "Din l-installazzjoni ta’ Hermes diġà għaddejja minn tqabbid jew manutenzjoni. Stenna sakemm tlesti.",
    protected:
      "Dan il-folder fih installazzjonijiet separati ta’ Hermes. Neħħi Helpovi mingħajr ma tħassar id-dejta tiegħu.",
    options:
      "Għal din il-konnessjoni m’hemmx bżonn taġġorna Hermes jew tħassar id-dejta tiegħu. Neħħi --hermes u --purge.",
    missing:
      "Ma nstabet l-ebda installazzjoni mqabbda b’dak l-isem. Ara l-isem jew erġa’ qabbad Hermes.",
    incompatible:
      "Din l-installazzjoni teħtieġ Hermes {{min}} jew iktar ġdid u l-klijent tal-gateway tiegħu. Ara liema verżjoni hemm fuq dan il-kompjuter.",
    working:
      "Mhux ċar jekk il-Bots humiex qed jaħdmu. Ara Hermes u stenna sakemm jitlesta x-xogħol li għaddej.",
    older:
      "Dan il-pakkett eqdem mill-verżjoni installata. Uża rollback bl-istess isem tal-installazzjoni.",
    affected: "Din il-bidla tolqot xi Bots fuq {{name}}: {{bots}}.",
    maintained:
      "{{name}}: l-installazzjoni reġgħet qabdet mal-ispazju tax-xogħol, b’Helpovi {{version}}.",
    removed:
      "Is-servizz tal-konnessjoni u l-verżjonijiet installati tneħħew. Il-folder ta’ Hermes, it-tqabbid u l-ispazju tax-xogħol għadhom kif kienu.",
    maintenanceFailed:
      "Il-manutenzjoni ma rnexxietx. Qabel terġa’ tipprova, ara l-fajls ta’ din l-installazzjoni u l-konnessjoni mal-ispazju tax-xogħol.",
    recovered:
      "Reġgħet lura l-verżjoni ta’ qabel. Biex terġa’ tipprova l-bidla, ħaddem il-kmand mill-ġdid.",
    recoveryFailed:
      "L-irkupru ma tlestiex. Ara Hermes u l-konnessjoni mal-ispazju tax-xogħol, imbagħad ħaddem repair bl-istess isem.",
    unavailable: "Dan il-kompjuter ma jistax iħaddem servizz fl-isfond.",
    pairing: "Qed jiċċekkja l-ispazju tax-xogħol u l-installazzjoni ta’ Hermes",
    failed:
      "Il-konnessjoni ma ġietx ivverifikata. Ara l-indirizz u ġib kodiċi ġdid mingħand is-sid tal-ispazju tax-xogħol.",
    done: "Hermes imqabbad. Minn Settings > Server tista’ tara fejn waslu l-kontrolli tal-aċċess.",
  },
  help: {
    companion: "Qabbad installazzjoni separata ta’ Hermes ma’ spazju tax-xogħol li diġà għandek",
    usage: "Użu: helpovi <command> [għażliet]",
    onboard: "Installa Helpovi fuq dan il-kompjuter, jew erġa’ ħaddem l-installazzjoni",
    doctor: "Iċċekkja dan il-kompjuter, Hermes u l-installazzjoni mingħajr ma tibdel xejn",
    repair: "Erġa’ sib Hermes u sewwi dak li qed iżomm lil Helpovi milli jaqbad miegħu",
    status: "Uri l-installazzjoni u jekk hix qed tirrispondi",
    control: "Ħaddem, waqqaf jew irristartja s-server (u t-tunnel tiegħu)",
    logs: "Uri l-output tas-server; -f jibqa’ jsegwih, --tunnel juri dak tat-tunnel",
    update:
      "Installa din il-verżjoni u rristartja; jaġġorna Hermes l-ewwel meta din il-verżjoni teħtieġu, jew b’--hermes",
    updateCheck:
      "Ipprova l-aġġornament fuq kopja tad-dejta u ara x’kien jagħmel; il-verżjoni ta’ bħalissa tibqa’ kif inhi",
    rollback:
      "Mur lura għall-verżjoni li kienet installata qabel din; --data jġib lura wkoll id-dejta ssejvjata qabel l-aġġornament",
    connect: "Ibdel kif jidħlu n-nies f’Helpovi",
    quick: "Iftaħ indirizz pubbliku temporanju mingħajr kont ta’ Cloudflare, sa Ctrl+C",
    serve: "Ħaddem is-server f’dan it-terminal (is-servizz iħaddem dan)",
    uninstall: "Neħħi s-servizzi u l-verżjonijiet installati; --purge iħassar id-dejta wkoll",
    backup: "Agħmel backup tal-installazzjoni kollha issa, bħal backup skedat",
    restore:
      "Poġġi backup minflok id-dejta ta’ din l-installazzjoni; titlobok iċ-ċavetta tal-irkupru",
    options: "Għażliet:",
    home: "Il-folder tal-installazzjoni (~/.helpovi b’mod default)",
    lang: "Il-lingwa ta’ dawn il-messaġġi",
    yes: "Tistaqsi xejn u ħu r-risposta default ta’ kull mistoqsija",
    access: "Kif jidħlu n-nies f’Helpovi, mingħajr mistoqsijiet",
    memory: "Ħejji Honcho għall-memorja f’Docker, jew le, mingħajr mistoqsijiet",
  },
  system: {
    title: "Dan il-kompjuter",
    checking: "Qed jiċċekkja dan il-kompjuter",
    checked: "Kompjuter iċċekkjat",
    lowMemory:
      "Dan il-kompjuter għandu inqas minn 2 GB RAM. Il-Bots jistgħu jaħdmu bil-mod jew jieqfu.",
    lowDisk: "Fadal inqas minn 5 GB ħielsa fuq id-disk.",
    inContainer:
      "Dan jidher li hu container. F’container, l-image ta’ Helpovi (deploy/docker) hija t-triq l-iktar faċli.",
  },
  node: {
    looking: "Qed ifittex Node li jħaddem is-server ta’ Helpovi",
    hermes: "Node {{version}} minn Hermes",
    system: "Node {{version}} fuq dan il-kompjuter ({{path}})",
    installing: "Qed jitlob lil Hermes jinstalla Node tiegħu",
    installFailed: "Hermes ma rnexxilux jinstalla Node tiegħu (kodiċi {{code}}).",
    missing:
      "La Hermes u lanqas dan il-kompjuter m’għandhom Node {{min}} jew iktar ġdid, u Hermes ma rnexxilux jinstallah.",
  },
  report: {
    os: "{{name}} ({{arch}})",
    memory: "RAM: {{free}} GB ħielsa minn {{total}} GB",
    disk: "Disk: {{free}} GB ħielsa",
    service: "Servizzi fl-isfond: {{manager}}",
    serviceNone:
      "M’hemmx x’jieħu ħsieb is-servizzi fl-isfond; Helpovi jaħdem biss sakemm iżommu miftuħ terminal",
    linger:
      "Is-servizzi ta’ {{user}} jieqfu meta toħroġ mill-kont. Biex Helpovi jibqa’ jaħdem, ħaddem darba: sudo loginctl enable-linger {{user}}",
    container: "Qed jaħdem ġo container",
    root: "Qed jaħdem bħala root. Kont normali huwa iktar sigur għall-Bots.",
    tools: "Instabu: {{tools}}",
    hermesNone: "M’hemmx Hermes fuq dan il-kompjuter",
    hermesWsl:
      "Hemm Hermes installat ġo Linux fuq dan il-kompjuter (WSL): {{path}}. Helpovi għandu bżonn wieħed fuq Windows innifsu. Biex iġġib l-aġenti tiegħu, ħaddem hermes backup f’Linux, u meta Hermes ikun installat fuq Windows, ħaddem hermes import hemm bil-fajl li ħareġ.",
    hermesBroken: "mhux jaħdem: {{error}}",
    hermesMethod: "installat permezz ta’ {{method}} fil-folder {{dir}}",
    hermesOld: "eqdem minn {{min}}, l-eqdem Hermes li jaħdem ma’ Helpovi",
    hermesNoClient: "dan Hermes m’għandux klijent tal-gateway għal Node; aġġornah",
    hermesDesktop: "L-app tad-desktop ta’ Hermes hija installata: {{path}}",
    hermesContainer: "Hemm container ta’ Hermes qed jaħdem: {{name}}",
    homeMissing: "{{path}} għadu ma jeżistix",
    home: "{{path}}",
    homeProfiles_one: "Aġent wieħed: {{names}}",
    homeProfiles_two: "Żewġ aġenti: {{names}}",
    homeProfiles_few: "{{count}} aġenti: {{names}}",
    homeProfiles_many: "{{count}}-il aġent: {{names}}",
    homeProfiles_other: "{{count}} aġent: {{names}}",
    homeModel: "Mudell: {{model}} ({{provider}})",
    homeNoModel: "Għad m’hemmx mudell magħżul",
    homeGatewayUp: "Il-gateway qed jaħdem (v{{version}})",
    homeGatewayDown: "Il-gateway mhux qed jaħdem",
    homePluginOn: "Il-plugin ta’ Helpovi mixgħul ({{target}})",
    homePluginOff: "Il-plugin ta’ Helpovi imqabbad imma mitfi ({{target}})",
    homeBotMode: "Diġà fih il-Bots ta’ Helpovi",
  },
  hermes: {
    title: "Hermes",
    looking: "Qed ifittex Hermes",
    shared:
      "Waqaf, għax bidla f’Hermes tista’ tfixkel xogħol f’installazzjonijiet oħra: {{names}}. Qabel taġġorna jew issewwi Hermes, ara liema installazzjonijiet jużawh flimkien.",
    unknown: "installazzjoni lokali mhux magħrufa",
    found_one: "Instab Hermes wieħed",
    found_two: "Instabu żewġ installazzjonijiet ta’ Hermes",
    found_few: "Instabu {{count}} installazzjonijiet ta’ Hermes",
    found_many: "Instabu {{count}}-il installazzjoni ta’ Hermes",
    found_other: "Instabu {{count}} installazzjoni ta’ Hermes",
    oldQuestion: "Hermes {{version}} eqdem minn {{min}}. X’tixtieq tagħmel?",
    update: "Aġġorna dan Hermes",
    install: "Installa Hermes ġdid bl-installer uffiċjali tiegħu",
    folder: "Qiegħed f’folder ieħor",
    folderQuestion: "F’liema folder qiegħed Hermes tiegħek?",
    folderEmpty: "F’dan il-folder m’hemmx Hermes. Agħżel dak li fih il-config.yaml ta’ Hermes.",
    folderTaken:
      "Dan il-folder hu ta’ Helpovi installat fuq dan il-kompjuter. Agħżel folder ieħor.",
    folderNoProgram:
      "F’dan il-folder hemm l-aġenti ta’ Hermes, imma mhux il-programm li jħaddimhom. Agħżel folder ieħor. Biex iżżomm dawn l-aġenti, ikkanċella, erġa’ ibda, installa Hermes ġdid, u semmi dan il-folder meta tintalab fejn jgħixu l-Bots.",
    stop: "Ieqaf hawn",
    stopHint: "Installa Hermes int, imbagħad erġa’ ħaddem dan",
    missingQuestion:
      "Fuq dan il-kompjuter m’hemmx Hermes li Helpovi jista’ juża. Trid tinstallah issa?",
    namedBroken:
      "Hermes magħżul għal Helpovi mhux jaħdem ({{bin}}: {{problem}}). Ma nbidel xejn. Sewwi dak Hermes jew agħżel ieħor, imbagħad erġa’ ħaddem dan.",
    namedNoClient:
      "Hermes magħżul għal Helpovi ({{bin}}) m’għandux klijent tal-gateway għal Helpovi. Ma nbidel xejn. Aġġorna dak Hermes jew agħżel ieħor, imbagħad erġa’ ħaddem dan.",
    stopped: "Waqaf. Installa Hermes ({{url}}), imbagħad erġa’ ħaddem helpovi onboard.",
    stopped_app:
      "Waqaf. Installa Hermes ({{url}}), imbagħad erġa’ installa Helpovi fuq dan il-kompjuter.",
    updating: "Qed jaġġorna Hermes bl-għodda tiegħu stess",
    updateFailed: "L-aġġornament ta’ Hermes intemm bil-kodiċi {{code}}.",
    installing: "Qed iħaddem l-installer ta’ Hermes ({{url}})",
    installFailed: "L-installer ta’ Hermes intemm bil-kodiċi {{code}}.",
    installerChanged:
      "L-installer ta’ Hermes li tniżżel mhux dak li jistenna Helpovi ({{url}}). Ma tħaddem xejn.",
    installerUnreachable:
      "L-installer ta’ Hermes ma tniżżilx ({{url}}). Ma tħaddem xejn. Ara l-konnessjoni tal-internet ta’ dan il-kompjuter.",
    retry: "Erġa’ pprova",
    installed: "Hermes installat",
    notSettled:
      "Anke wara l-installazzjoni u l-aġġornament, għad m’hemmx Hermes li Helpovi jista’ juża. Ara helpovi doctor.",
    notSettled_app:
      "Anke wara l-installazzjoni u l-aġġornament, għad m’hemmx Hermes li Helpovi jista’ juża. Mill-menu, agħżel Helpovi fuq dan il-kompjuter > Iċċekkja dan il-kompjuter.",
    preparing: "Qed iħejji Hermes tal-ispazju tax-xogħol",
    prepared: "Hermes lest",
  },
  home: {
    title: "Folders ta’ Hermes",
    question: "Fejn għandhom joqogħdu l-Bots tal-ispazju tax-xogħol?",
    separate: "F’folder ta’ Hermes għalihom (rakkomandat)",
    separateHint: "{{path}}; Hermes tiegħek jibqa’ kif inhu",
    existing: "F’Hermes tiegħek",
    existingHint_one: "{{path}}; l-aġent li fih isir Bot",
    existingHint_two: "{{path}}; iż-żewġ aġenti li fih isiru Bots",
    existingHint_few: "{{path}}; fih {{count}} aġenti li jsiru Bots",
    existingHint_many: "{{path}}; fih {{count}}-il aġent li jsiru Bots",
    existingHint_other: "{{path}}; fih {{count}} aġent li jsiru Bots",
    existingNew: "{{path}}, jinħoloq issa",
    folder: "F’Hermes f’folder ieħor",
    sharedGateway: "Il-gateway ta’ Hermes tiegħek qed jaħdem; Helpovi jużah ukoll.",
  },
  workspace: {
    question: "Folder għall-fajls u l-proġetti tal-Bots",
    absolute: "Daħħal path sħiħ: jibda b’/, jew bl-ittra tad-drive fuq Windows.",
    inRepository:
      "{{repository}} huwa repository ta’ git. Bots li jaħdmu fih jaħsbuh il-proġett tagħhom.",
  },
  port: {
    invalid: "{{port}} mhux numru ta’ port (1 sa 65535).",
    moved: "Il-port {{from}} meħud; Helpovi juża {{to}}.",
    busy: "Programm ieħor qed juża l-port {{port}}.",
  },
  access: {
    question: "Kif se jidħlu n-nies f’Helpovi?",
    addressUsed: "Dan l-indirizz qed jużah spazju tax-xogħol ieħor. Agħżel hostname differenti.",
    invalidHostname: "Daħħal hostname bħal helpovi.example.com, mingħajr https://.",
    local: {
      label: "Dan il-kompjuter biss",
      hint: "http://localhost; tista’ żżid aċċess minn barra meta trid minn Settings > Aċċess mill-bogħod, jew b’helpovi connect",
      hint_app:
        "http://localhost; tista’ żżid aċċess minn barra meta trid minn Helpovi fuq dan il-kompjuter fil-menu",
    },
    lan: {
      label: "Netwerk lokali",
      hint: "Mowbajls fuq l-istess netwerk jiftħu {{address}}",
      none: "Dan il-kompjuter m’għandux indirizz fuq in-netwerk lokali.",
      passkeys:
        "Il-browsers iħallu passkeys u notifiki biss fuq HTTPS jew localhost. Fuq indirizz tan-netwerk lokali, idħol b’password.",
    },
    cloudflare: {
      label: "Cloudflare Tunnel (rakkomandat għal aċċess minn barra)",
      hint: "Indirizz https fiss fuq id-dominju tiegħek, mingħajr port miftuħ; teħtieġ kont ta’ Cloudflare li fih id-dominju",
      hostname: "Indirizz fuq id-dominju tiegħek",
      downloading: "Qed iniżżel cloudflared",
      downloaded: "cloudflared niżel",
      needsLogin:
        "Biex tidħol f’Cloudflare trid browser. Ħaddem helpovi connect f’terminal, jew agħżel it-triq bit-token (cloudflare-token).",
      loginNote:
        "Tinfetaħ paġna ta’ Cloudflare fil-browser: idħol, agħżel id-dominju u approva. Jekk ma jinfetaħx browser, iftaħ il-link li jtik cloudflared.",
      loginFailed: "Id-dħul f’Cloudflare ma tlestiex.",
      downloadFailed: "cloudflared ma niżilx.",
      creating: "Qed jissettja t-tunnel",
      tunnelFailed: "It-tunnel ma ġiex issettjat.",
      routing: "Qed iqabbad l-indirizz mat-tunnel",
      recordExists: "{{host}} diġà jwassal x’imkien ieħor. Trid tqabbdu ma’ dan it-tunnel minflok?",
      routeFailed: "Ir-rekord tad-DNS ma nħoloqx.",
    },
    cloudflareToken: {
      label: "Cloudflare Tunnel b’token",
      hint: "Oħloq it-tunnel fid-dashboard ta’ Cloudflare u ppejstja t-token tiegħu; hawn ma tridx browser",
      steps:
        "1. Fid-dashboard ta’ Cloudflare: Zero Trust > Networks > Tunnels > Create a tunnel (Cloudflared).\n2. Żid public hostname u bħala service daħħal {{service}}\n3. Ikkopja t-token mill-kmand tal-installazzjoni li jidher hemm (it-test twil wara --token).",
      token: "Token tat-tunnel",
      invalid: "Dan ma jidhirx li hu token ta’ tunnel.",
    },
    tailscale: {
      label: "Tailscale (netwerk privat)",
      ready: "L-apparati tiegħek fuq it-tailnet jiftħu https://{{name}}",
      stopped: "Tailscale installat imma mhux konness. L-ewwel ħaddem tailscale up.",
      missing: "Tailscale mhux installat (tailscale.com/download).",
      serving: "Qed jixgħel l-indirizz tat-tailnet",
      serveFailed:
        "tailscale serve ma ħadimx. Jista’ jkun li trid tixgħel HTTPS għat-tailnet fl-admin console ta’ Tailscale. Biex jaħdem mingħajr sudo, ħaddem darba: sudo tailscale set --operator=$USER",
    },
    proxy: {
      address: "L-indirizz IP tal-kompjuter tal-proxy (Helpovi jemmen lilu biss dwar min qed iżur)",
      invalidAddress: "Daħħal indirizz IP, bħal 192.168.1.10.",
      label: "Dominju tiegħi u reverse proxy",
      hint: "Caddy, nginx, Traefik jew proxy ieħor quddiem dan il-kompjuter",
      url: "L-indirizz li jiftħu n-nies",
      invalid: "Daħħal indirizz sħiħ, bħal https://helpovi.example.com.",
      remote:
        "Il-proxy jaħdem fuq kompjuter ieħor? F’dak il-każ Helpovi jisma’ fuq in-netwerk, mhux fuq dan il-kompjuter biss.",
      snippet: "Settings tal-proxy (issejvjati wkoll fil-folder {{folder}})",
    },
  },
  app: {
    installing: "Qed jinstalla Helpovi",
    installed: "Helpovi {{folder}} installat",
  },
  plugin: {
    enabling: "Qed jixgħel il-plugin ta’ Helpovi f’Hermes",
    enabled: "Plugin mixgħul",
    keptFolder: "Il-folder tal-plugin tħalla kif inhu",
    keptFolderNote:
      "Hermes diġà għandu folder plugins/helpovi tiegħu, u għalhekk tħalla kif inhu. Biex tuża l-plugin ta’ din il-verżjoni, neħħih u erġa’ ħaddem dan.",
    reloading: "Qed jillowdja l-plugin il-ġdid f’Hermes",
    reloaded_one: "Hermes qed iħaddem il-plugin il-ġdid għal Bot wieħed",
    reloaded_two: "Hermes qed iħaddem il-plugin il-ġdid għal żewġ Bots",
    reloaded_few: "Hermes qed iħaddem il-plugin il-ġdid għal {{count}} Bots",
    reloaded_many: "Hermes qed iħaddem il-plugin il-ġdid għal {{count}}-il Bot",
    reloaded_other: "Hermes qed iħaddem il-plugin il-ġdid għal {{count}} Bot",
    noGateway: "Il-gateway ta’ Hermes mhux qed jaħdem; jillowdja l-plugin il-ġdid meta jibda",
    notReloaded: "Hermes żamm il-plugin ta’ qabel",
    reloadFailed:
      "Sakemm jirristartja l-gateway (hermes gateway restart), Hermes iżomm il-plugin ta’ qabel għal: {{bots}}.",
    reloadFailed_app:
      "Sakemm jirristartja l-gateway, pereżempju meta tirristartja dan il-kompjuter, Hermes iżomm il-plugin ta’ qabel għal: {{bots}}.",
  },
  gateway: {
    installing: "Qed jissettja l-gateway ta’ Hermes bħala servizz",
    installed: "Is-servizz tal-gateway ta’ Hermes lest",
    failed:
      "Is-servizz tal-gateway ta’ Hermes ma ġiex issettjat; is-server ta’ Helpovi jixgħel il-gateway meta jkollu bżonnu",
    stopping: "Qed iwaqqaf il-gateway ta’ Hermes għall-Bots ta’ Helpovi",
    stopped: "Il-gateway ta’ Hermes waqaf",
    notStopped: "Il-gateway ta’ Hermes ma waqafx; il-Bots tiegħu jibqgħu jaħdmu sakemm jieqaf",
    checking: "Qed jara li Helpovi jaqbad ma’ Hermes",
    reachable: "Helpovi jaqbad ma’ Hermes",
    unreachable: "Helpovi mhux qed jaqbad ma’ Hermes",
    reasonTitle: "X’jgħid Hermes",
    repairLater:
      "Il-Bots ma jistgħux jirrispondu sakemm Helpovi jaqbad ma’ Hermes. Meta tissolva l-kawża ta’ hawn fuq, helpovi repair jiċċekkja l-konnessjoni u jsewwiha.",
    repairLater_app:
      "Il-Bots ma jistgħux jirrispondu sakemm Helpovi jaqbad ma’ Hermes. Meta tissolva l-kawża ta’ hawn fuq, agħżel mill-menu Helpovi fuq dan il-kompjuter > Sewwi l-konnessjoni ma’ Hermes.",
  },
  service: {
    installing: "Qed jissettja s-servizz fl-isfond",
    installed: "Servizz lest ({{manager}})",
    starting: "Qed jixgħel Helpovi",
    started: "Helpovi beda jaħdem",
    unavailable:
      "Dan il-kompjuter m’għandux x’jieħu ħsieb is-servizzi fl-isfond; ħaddem Helpovi int.",
    linger:
      "Is-servizzi ta’ {{user}} jieqfu meta toħroġ mill-kont. Biex Helpovi jibqa’ jaħdem, ħaddem darba: sudo loginctl enable-linger {{user}}",
    lingerOn: "Helpovi jibqa’ jaħdem wara li toħroġ mill-kont",
    runYourself: "Ħaddem Helpovi b’dan il-kmand",
  },
  health: {
    waiting: "Qed jistenna lis-server jirrispondi",
    up: "Is-server qed jirrispondi (v{{version}})",
    timeout: "Is-server ma rrispondiex fi żmien 90 sekonda",
    failed: "Helpovi ma bediex.",
    logsTitle: "Ara għaliex b’dan il-kmand",
  },
  done: {
    title: "Helpovi lest",
    open: "Iftaħ {{url}}",
    addresses: "Jirrispondi wkoll fuq:",
    ownerLink:
      "Oħloq il-kont tas-sid tal-ispazju tax-xogħol minn dan il-link; il-kodiċi tal-issettjar diġà fih:",
    ownerCode: "Il-kodiċi tal-issettjar, jekk tikteb l-indirizz int: {{code}}",
    model: "Imbagħad l-app titlobok kont ta’ mudell, u l-ewwel Bot jistenniek fiċ-chat tiegħu.",
    connectLater: "Biex tidħol minn mowbajl jew minn x’imkien ieħor: helpovi connect",
    outro: "Lest.",
  },
  onboard: {
    title: "Helpovi {{version}}",
    again:
      "Helpovi {{version}} diġà installat fil-folder {{home}}. Din id-darba d-dejta tal-ispazju tax-xogħol tibqa’ kif inhi u jinbidel biss dak li tagħżel int.",
    applying: "Qed jinstalla",
    stopped: "L-installazzjoni waqfet.",
  },
  doctor: {
    title: "Kontroll ta’ Helpovi",
    noInstall: "Helpovi għadu mhux installat fil-folder {{home}} (helpovi onboard).",
    noInstall_app: "Helpovi għadu mhux installat fil-folder {{home}}.",
    done: "Il-kontroll lest; ma nbidel xejn.",
  },
  status: {
    title: "Installazzjoni",
    version: "Verżjoni {{version}} ({{root}})",
    address: "Indirizz: {{url}}",
    access: "Dħul permezz ta’: {{kind}}",
    workspace: "Folder tax-xogħol: {{path}}",
    hermes: "Hermes: {{bin}}, folder {{home}}",
    server: "Servizz tas-server: {{state}}",
    tunnel: "Servizz tat-tunnel: {{state}}",
    noService: "M’hemmx servizz fl-isfond; jinxtegħel bl-idejn",
    up: "Qed jirrispondi (v{{version}})",
    down: "Mhux qed jirrispondi",
    ownerLink: "Kont tas-sid (sakemm jinħoloq l-ewwel kont): {{link}}",
    memory: "Memorja (Honcho): {{url}}, {{state}}",
    memoryUp: "qed taħdem",
    memoryDown: "waqfet",
    memoryUnknown: "Docker mhux qed jirrispondi",
    kinds: {
      local: "dan il-kompjuter biss",
      lan: "netwerk lokali",
      cloudflare: "Cloudflare Tunnel",
      "cloudflare-token": "Cloudflare Tunnel b’token",
      tailscale: "Tailscale",
      proxy: "dominju tiegħek u reverse proxy",
    },
  },
  manage: {
    notInstalled: "Helpovi mhux installat fil-folder {{home}} (helpovi onboard).",
    notInstalled_app: "Helpovi mhux installat fil-folder {{home}}.",
    noService: "Din l-installazzjoni m’għandhiex servizz fl-isfond; ħaddimha b’helpovi serve.",
    noService_app:
      "Din l-installazzjoni taħdem mingħajr servizz fl-isfond, u għalhekk l-app ma tistax tħaddimha jew twaqqafha.",
    started: "Beda jaħdem",
    stopped: "Waqaf",
    restarted: "Reġa’ beda jaħdem",
    restartYourself: "Biex tuża l-verżjoni l-ġdida, irristartja helpovi serve li qed jaħdem.",
    restartYourself_app: "Biex tuża l-verżjoni l-ġdida, irristartja Helpovi minn fejn qed tħaddmu.",
  },
  memory: {
    ask: "Trid tissettja l-memorja fuq dan il-kompjuter? Helpovi iniżżel issa Honcho, is-servizz tal-memorja, f’Docker, u jixgħelu meta tagħżel il-mudelli tal-memorja fl-app.",
    preparing: "Qed iniżżel Honcho għall-memorja (l-ewwel darba ddum ftit minuti)",
    prepared: "Honcho niżel",
    turnOn:
      "Biex tixgħel il-memorja, agħżel il-mudelli tagħha fl-app minn Settings > Memorja, imbagħad agħfas Issettja l-memorja.",
    elsewhere:
      "Il-memorja taħdem fuq Honcho. Helpovi jissettjah waħdu fuq Linux u macOS; hawn, qabbad Honcho li tħaddem int, fl-app minn Settings > Memorja.",
    docker: {
      missing:
        "Il-memorja taħdem fuq Honcho f’Docker, u dan il-kompjuter m’għandux Docker. Installa Docker b’Compose, imbagħad issettja l-memorja fl-app minn Settings > Memorja.",
      stopped:
        "Il-memorja taħdem fuq Honcho f’Docker, u Docker mhux qed jaħdem. Ixgħel Docker, imbagħad issettja l-memorja fl-app minn Settings > Memorja.",
      denied:
        "Il-memorja taħdem fuq Honcho f’Docker, u Docker ma jagħtix aċċess lil dan l-utent. Żid l-utent mal-grupp docker, imbagħad issettja l-memorja fl-app minn Settings > Memorja.",
    },
    problems: {
      unsupported: "Helpovi jista’ jissettja waħdu l-Honcho tal-memorja fuq Linux u macOS biss.",
      noDocker: "Docker b’Compose nieqes.",
      dockerStopped: "Docker mhux qed jaħdem.",
      dockerDenied: "Docker ma jagħtix aċċess lil dan l-utent.",
      portsBusy: "Programm ieħor qed juża l-ports li jeħtieġ Honcho.",
      download: "Honcho ma niżilx; erġa’ pprova fl-app minn Settings > Memorja.",
      start: "Honcho ma bediex.",
      timeout: "Honcho dam wisq ma wieġeb.",
      database: "Id-database tal-memorja ma setgħetx tinqara jew tinkiteb.",
    },
    failed: "Honcho ma tħejjiex għall-memorja; erġa’ pprova fl-app minn Settings > Memorja.",
    updating: "Qed jaġġorna Honcho tal-memorja",
    updated: "Honcho tal-memorja aġġornat",
    updateFailed: "Honcho tal-memorja ma ġiex aġġornat",
    updateFailedNote:
      "Honcho tal-memorja għadu jaħdem bil-verżjoni ta’ qabel. Ara li Docker qed jaħdem, imbagħad erġa’ aġġorna.",
  },
  update: {
    title: "Qed jaġġorna Helpovi",
    done: "Aġġornat.",
    same: "Din il-verżjoni ta’ Helpovi ({{version}}) diġà qed taħdem.",
    older:
      "Dan il-pakkett fih {{version}}, eqdem minn {{installed}} li hemm installat. Biex tmur lura għal verżjoni ta’ qabel, uża helpovi rollback.",
    older_app:
      "Din l-app fiha {{version}}, eqdem minn {{installed}} li hemm installat. Biex tmur lura, agħżel mill-menu Helpovi fuq dan il-kompjuter > Mur lura għall-verżjoni ta’ qabel.",
    busy: "Għaddej backup jew irkupru. Aġġorna meta jlesti.",
    checkTitle: "Qed jipprova l-aġġornament għal Helpovi {{version}}",
    checkInstalled: "Il-pakketti tal-verżjoni l-ġdida jinstallaw sew",
    checkBefore: "Qabel taġġorna",
    checkOneWay:
      "Dan l-aġġornament jagħti identità ġdida lill-Bots, u wara li jirnexxi, helpovi rollback ma jistax ireġġgħu lura. L-ewwel agħmel kopja tad-disk ta’ dan il-kompjuter.",
    checkHermes:
      "Dan jaġġorna wkoll Hermes għall-aħħar verżjoni, u dik il-bidla ma tistax titreġġa’ lura.",
    checkUntried:
      "Din il-prova ma tistax tara jekk il-verżjoni l-ġdida tibdiex. Jekk ma tibdiex, l-aġġornament iġib lura din il-verżjoni.",
    checkDone:
      "L-aġġornament irnexxa fuq kopja tad-dejta tiegħek. Ma nbidel xejn: Helpovi {{version}} baqa’ jaħdem. Biex tinstallah, ħaddem helpovi update.",
    checkFailed:
      "L-aġġornament kien jieqaf hawn. Ma nbidel xejn: Helpovi {{version}} baqa’ jaħdem.",
    diskFilled:
      "Id-disk imtela waqt li kienet qed tiġi ssejvjata d-database tal-memorja. Battal ftit spazju, imbagħad erġa’ aġġorna.",
    noRoom: "L-aġġornament jeħtieġ {{needed}} ħielsa fuq dan id-disk, u fadal {{free}}.",
    hermesNeeded:
      "Din il-verżjoni teħtieġ Hermes {{min}} jew iktar ġdid, u hemm installat {{version}}. Hermes jiġi aġġornat wara li l-verżjoni l-ġdida tkun ġiet ippruvata fuq kopja tad-dejta tiegħek.",
    hermesOld:
      "Hermes għadu {{version}}, u din il-verżjoni ta’ Helpovi teħtieġ {{min}} jew iktar ġdid. Helpovi ma nbidilx. Aġġorna Hermes, imbagħad erġa’ aġġorna Helpovi.",
    hermesUntested:
      "Din il-verżjoni ta’ Helpovi għadha ma ġietx ittestjata ma’ Hermes {{version}}; l-iktar ġdida ttestjata hija {{tested}}. Settings > Server juri jekk xi parti ta’ Helpovi hijiex milquta.",
    stopping: "Qed iwaqqaf is-server",
    stopped: "Is-server waqaf",
    saving: "Qed jissejvja d-database kif inhi",
    saved: "Id-database issejvjata fil-fajl {{file}}",
    savingMemory: "Qed jissejvja d-database tal-memorja",
    memorySaved: "Id-database tal-memorja ssejvjata fil-fajl {{file}}",
    memoryNotSaved:
      "Id-database tal-memorja ma ġietx issejvjata, u għalhekk din id-darba l-memorja żżomm il-verżjoni li għandha.",
    memoryKept:
      "Il-memorja żżomm il-verżjoni li għandha, għax id-database tagħha ma setgħetx tiġi ssejvjata qabel.",
    trying: "Qed jipprova l-bidliet fid-database tal-verżjoni l-ġdida fuq kopja",
    tried_one: "Bidla waħda fid-database taħdem sew",
    tried_two: "Żewġ bidliet fid-database jaħdmu sew",
    tried_few: "{{count}} bidliet fid-database jaħdmu sew",
    tried_many: "{{count}}-il bidla fid-database jaħdmu sew",
    tried_other: "{{count}} bidla fid-database jaħdmu sew",
    noChanges: "Din il-verżjoni ma tibdel xejn fid-database",
    transferring: "Qed jivverifika l-identità tal-Bots u r-rekords tal-ispazju tax-xogħol",
    transferred: "Ir-rekords tal-ispazju tax-xogħol u r-rabtiet tal-Bots ivverifikati",
    incompatible:
      "Din il-verżjoni ma tistax tiftaħ l-ispazji tax-xogħol kollha. Agħżel waħda li taħdem magħhom.",
    protected:
      "Din l-installazzjoni fiha spazji tax-xogħol oħra. Neħħiha mingħajr ma tħassar id-dejta tagħhom.",
    savedTransfer:
      "Diġà hemm database ta’ qabel għal din il-verżjoni. Il-fajls tal-irkupru tagħha nżammu.",
    uncertain:
      "Xi rekords ma ġewx ivverifikati. Uża l-installazzjoni oriġinali ta’ Hermes, il-kronoloġija tal-Bots u l-ispazju tax-xogħol.",
    unverified: {
      home: "{{subject}} mhux dak li bih ġiet issettjata din l-installazzjoni. Poġġi lura l-folder oriġinali ta’ Hermes, il-link tal-plugin u l-folder tax-xogħol, imbagħad erġa’ aġġorna.",
      renamed:
        "Il-Bot {{subject}} qabel kellu isem ieħor, u għalhekk ir-rekords ta’ qabel ma jistgħux jingħarfu minn dawk ta’ Bot ieħor.",
      older:
        "{{subject}} eqdem mill-Bot b’dak l-isem, u għalhekk jista’ jkun ta’ Bot ta’ qablu. Anke folder ta’ Hermes ikkupjat jew irkuprat jidher iktar ġdid mir-rekords tiegħu.",
      history:
        "L-azzjonijiet irreġistrati għall-Bot {{subject}} jinsabu fil-kronoloġija ta’ Bot ieħor, u għalhekk jistgħu jkunu tiegħu.",
      folder: "{{subject}} huwa link. Poġġi l-folder innifsu minfloku, imbagħad erġa’ aġġorna.",
      database: "Id-database ma nkitbitx minn verżjoni li ħarġet ({{subject}}).",
      record: "Dan ir-rekord ma setax jinqara: {{subject}}.",
      changed: "{{subject}} inbidel waqt l-aġġornament. Erġa’ aġġorna.",
    },
    deletedBots:
      "Ir-rekords u l-fajls ta’ Bots imħassra nżammu taħt l-identità tagħhom: {{names}}.",
    severalPeople:
      "Issa kull persuna għandha ċ-chats tagħha. Iċ-chats li kien hemm s’issa jibqgħu għand l-ewwel sid, u l-kontijiet l-oħra kollha jistgħu jitkellmu ma’ kull Bot u jagħtuh xogħol. Ibdel dan minn Settings > Nies.",
    unclaimed_one:
      "Mhux ċar min issettja rutina jew karta waħda, u għalhekk għalissa taqra biss. Iftaħha u ssejvjaha biex taħdem f’ismek.",
    unclaimed_two:
      "Mhux ċar min issettja żewġ rutini jew karti, u għalhekk għalissa jaqraw biss. Iftaħ kull waħda u ssejvjaha biex taħdem f’ismek.",
    unclaimed_few:
      "Mhux ċar min issettja {{count}} rutini u karti, u għalhekk għalissa jaqraw biss. Iftaħ kull waħda u ssejvjaha biex taħdem f’ismek.",
    unclaimed_many:
      "Mhux ċar min issettja {{count}}-il rutina u karta, u għalhekk għalissa jaqraw biss. Iftaħ kull waħda u ssejvjaha biex taħdem f’ismek.",
    unclaimed_other:
      "Mhux ċar min issettja {{count}} rutina u karta, u għalhekk għalissa jaqraw biss. Iftaħ kull waħda u ssejvjaha biex taħdem f’ismek.",
    trialFailed: "Il-bidliet fid-database tal-verżjoni l-ġdida fallew fuq il-kopja",
    stoppedBy: "X’waqqaf l-aġġornament",
    unchanged: "Ma nbidel xejn: Helpovi {{version}} reġa’ qed jaħdem, bid-dejta kif kienet.",
    stillDown:
      "Ma nbidel xejn, imma Helpovi {{version}} ma rrispondiex meta reġa’ beda. Ara għaliex b’helpovi logs.",
    stillDown_app:
      "Ma nbidel xejn, imma Helpovi {{version}} ma rrispondiex meta reġa’ beda. Biex tara għaliex, agħżel mill-menu Helpovi fuq dan il-kompjuter > Output tas-server.",
    waiting: "Qed jistenna lil Helpovi {{version}} jirrispondi",
    noAnswer: "Helpovi {{version}} ma rrispondiex",
    didNotStart: "Helpovi {{version}} ma bediex.",
    serverOutput: "L-aħħar output tas-server:",
    reverting: "Qed imur lura għal {{version}}, bid-database kif kienet qabel l-aġġornament",
    reverted:
      "Helpovi {{version}} reġa’ qed jaħdem, bid-dejta kif kienet qabel l-aġġornament. L-aġġornament ma sarx.",
    revertFailed:
      "Lanqas Helpovi {{version}} ma beda. Id-database kif kienet qabel l-aġġornament qiegħda fil-fajl {{file}}. Ara għaliex b’helpovi logs.",
    revertFailed_app:
      "Lanqas Helpovi {{version}} ma beda. Id-database kif kienet qabel l-aġġornament qiegħda fil-fajl {{file}}. Biex tara għaliex, agħżel mill-menu Helpovi fuq dan il-kompjuter > Output tas-server.",
    cannotRevert: "M’hemmx verżjoni ta’ qabel li tmur lura għaliha. Ara għaliex b’helpovi logs.",
    cannotRevert_app:
      "M’hemmx verżjoni ta’ qabel li tmur lura għaliha. Biex tara għaliex, agħżel mill-menu Helpovi fuq dan il-kompjuter > Output tas-server.",
  },
  connect: {
    title: "Kif jidħlu n-nies f’Helpovi",
    address: "L-indirizz il-ġdid",
    done: "In-nies jidħlu f’Helpovi minn {{url}}.",
  },
  quick: {
    starting: "Qed jiftaħ indirizz temporanju",
    ready: "Indirizz temporanju (sa Ctrl+C)",
    temporary:
      "Kull min għandu dan l-indirizz jasal sal-paġna tad-dħul. Jinbidel kull darba; għal wieħed fiss, uża helpovi connect.",
    closed: "L-indirizz temporanju ngħalaq.",
  },
  backup: {
    title: "Qed jagħmel backup ta’ Helpovi",
    off: "Il-backups għad m’għandhomx ċavetta tal-irkupru. Ixgħelhom fl-app minn Settings > Backups; iċ-ċavetta tidher darba biss.",
    steps: {
      hermes:
        "Backup ta’ Hermes: kull Bot, il-konversazzjonijiet, il-memorja, il-ħiliet, ir-rutini u d-dħul tiegħu fis-servizzi",
      database: "Backup tad-database u tas-sigrieti ta’ Helpovi",
      memory: "Backup tad-database tal-memorja",
      archive: "Qed jikkripta l-backup biċ-ċavetta tal-irkupru, bil-folder tax-xogħol b’kollox",
      folder: "Qed jikkupjah fil-folder tal-backups",
      s3: "Qed itellgħu fil-ħażna",
    },
    problems: {
      off: "Il-backups għad m’għandhomx ċavetta tal-irkupru.",
      notInstalled: "Helpovi mhux installat hawn.",
      busy: "Għaddej backup jew irkupru ieħor.",
      changed:
        "Kien hemm Bots qed jaħdmu waqt li kien qed isir il-backup. Erġa’ pprova meta jkunu lesti.",
      hermes: "Hermes ma rnexxilux jagħmel backup tiegħu nnifsu.",
      database: "Id-database ta’ Helpovi ma setgħetx tinqara.",
      archive: "Il-fajl tal-backup ma nkitibx. Ara kemm fadal spazju fuq id-disk.",
    },
    done: "Backup lest: {{file}} ({{size}})",
    missingMachines:
      "F’dan il-backup hemm nieqsa dejta minn installazzjoni ta’ Hermes jew iktar. Ara l-konnessjonijiet tagħhom minn Settings > Server u erġa’ agħmel backup.",
    missingMemory: "Id-database tal-memorja mhix f’dan il-backup, għax Honcho ma kienx qed jaħdem.",
    missingHermesFiles:
      "Hermes ħalla xi fajls barra mill-parti tiegħu; il-bqija qegħdin fil-backup.",
    missingMemoryElsewhere:
      "Id-database tal-memorja mhix f’dan il-backup: is-servizz tagħha jaħdem barra minn Helpovi. Agħmel backup tagħha fejn taħdem.",
    otherUser:
      "Dan il-kmand irid jitħaddem bħala l-utent li bih jaħdem Helpovi, inkella jħalli fajls li Helpovi ma jistax jaqra. F’container, żid --user hermes eżatt wara docker exec jew docker compose exec.",
    folderFailed: "Il-kopja fil-folder tal-backups ma saritx.",
    s3Failed: "Il-backup ma telax fil-ħażna.",
  },
  restore: {
    title: "Qed jirkupra backup",
    noFile: "M’hemm l-ebda fajl hawn: {{file}}.",
    askKey: "Iċ-ċavetta tal-irkupru tal-backup",
    notAKey: "Ċavetta tal-irkupru tibda b’AGE-SECRET-KEY-PQ-1.",
    fetching: "Qed iniżżel il-backup mill-ħażna",
    opening: "Qed jiftaħ il-backup",
    opened: "Infetaħ il-backup li sar: {{date}}",
    wrongKey: "Din iċ-ċavetta tal-irkupru ma tiftaħx il-backup.",
    notABackup: "Dan il-fajl mhux backup ta’ Helpovi, jew għandu l-ħsara.",
    otherVersion:
      "Dan il-backup sar b’verżjoni iktar ġdida ta’ Helpovi jew ta’ Hermes, għalhekk ma nbidel xejn. L-ewwel aġġorna Helpovi hawn, imbagħad irkuprah.",
    otherAccess:
      "Dan in-Helpovi diġà għandu kontijiet, u mhumiex l-istess bħal dawk tal-backup, għalhekk ma nbidel xejn. Irkupra l-backup f’Helpovi ġdid u vojt qabel ma xi ħadd joħloq kont hemm.",
    nextStart:
      "Il-backup hu ċċekkjat u lest. Helpovi issa jieqaf u jpoġġih f’postu meta jerġa’ jibda l-container tiegħu. Jekk il-container ma jibdiex waħdu f’minuta, ibdih int. Il-log tiegħu jgħid meta l-irkupru jkun lest.",
    nextStartUndo: "Biex treġġgħu lura wara, irkupra {{file}} bl-istess ċavetta tal-irkupru.",
    summaryTitle: "Fil-backup",
    summary: "Data: {{date}}. Magħmul b’Helpovi {{helpovi}} u Hermes {{hermes}}.",
    summaryMemory: "Fih id-database tal-memorja.",
    summaryNoMemory: "Ma fihx id-database tal-memorja.",
    undoPoint:
      "L-ewwel qed isir backup ta’ din l-installazzjoni, biex l-irkupru jkun jista’ jitreġġa’ lura",
    undoPointMade: "Il-backup ta’ din l-installazzjoni: {{file}}",
    stopping: "Qed iwaqqaf Helpovi u l-Bots tiegħu",
    steps: {
      hermes:
        "Qed iġib lura Hermes: kull Bot, il-konversazzjonijiet, il-memorja u d-dħul tiegħu fis-servizzi",
      database: "Qed iġib lura d-database u s-sigriet ta’ Helpovi",
      workspace: "Qed iġib lura l-folder tax-xogħol",
      memory: "Qed iġib lura d-database tal-memorja u jixgħel Honcho",
    },
    hermesNote: "Hermes ħalla barra xi fajls:",
    hermesRefused:
      "Hermes ma aċċettax il-backup u ma rkupra xejn. Din l-installazzjoni ma nbidlitx.",
    unchanged: "Helpovi reġa’ qed jaħdem kif kien.",
    startYourself:
      "Erġa’ ħaddem Helpovi int: din l-installazzjoni m’għandhiex servizz li jixgħelu.",
    workspaceAside: "Il-folder tax-xogħol li kien hawn issa jismu {{folder}}.",
    memoryFailed:
      "Honcho tal-memorja ma ġiex lura: {{problem}} Il-Bots ma jistgħux jużaw il-memorja sakemm jerġa’ jaħdem.",
    done: "L-irkupru lest. Biex treġġgħu lura, irkupra {{file}} bl-istess ċavetta tal-irkupru.",
    failed: "L-irkupru waqaf qabel ma tlesta.",
    undo: "Parti mill-backup diġà tpoġġiet f’postha. Biex tmur lura kif kont, irkupra {{file}} bl-istess ċavetta tal-irkupru.",
  },
  rollback: {
    incompatible:
      "Din il-verżjoni ma tistax taqra l-IDs tal-Bots tal-ispazju tax-xogħol. Irkupra l-verżjoni ta’ qabel bid-database u l-folders tax-xogħol tagħha.",
    newerData:
      "Ma nbidel xejn. Il-verżjoni li qed tħaddem issa bidlet id-dejta, għalhekk il-verżjoni ta’ qabel ma tistax tużaha kif inhi.",
    askData:
      "Din il-verżjoni bidlet id-dejta, għalhekk jekk tmur lura, id-dejta terġa’ tkun kif kienet dakinhar: {{at}}. Dak li ġie rreġistrat f’Helpovi minn dakinhar ’l hawn ikun nieqes. Tinżamm kopja tad-database tal-lum. Trid tmur lura?",
    askMemory:
      "Din il-verżjoni bidlet il-memorja tal-Bots, għalhekk jekk tmur lura, il-memorja terġa’ tkun kif kienet dakinhar: {{at}}. Dak li tgħallmu l-Bots minn dakinhar ’l hawn ikun nieqes. Trid tmur lura?",
    askBoth:
      "Din il-verżjoni bidlet id-dejta u l-memorja tal-Bots, għalhekk jekk tmur lura, it-tnejn jerġgħu jkunu kif kienu dakinhar: {{at}}. Dak li ġie rreġistrat f’Helpovi u dak li tgħallmu l-Bots minn dakinhar ’l hawn ikun nieqes. Tinżamm kopja tad-database tal-lum. Trid tmur lura?",
    withData:
      "Biex xorta tmur lura, ħaddem helpovi rollback --data. Id-dejta terġa’ tkun kif kienet dakinhar: {{at}}. Dak li ġie rreġistrat minn dakinhar ’l hawn ikun nieqes; dak li qed jintuża llum jinżamm fil-ġenb.",
    stopFirst: "Ma nbidel xejn. L-ewwel waqqaf Helpovi, imbagħad erġa’ ħaddem dan il-kmand.",
    dataBack:
      "Id-dejta ta’ qabel l-aġġornament reġgħet lura. Id-database li kienet qed tintuża qiegħda hawn: {{kept}}",
    dataFailed: "Id-dejta ta’ qabel l-aġġornament ma ġietx lura, għalhekk tibqa’ din il-verżjoni.",
    memory: "Qed iġib lura l-memorja ta’ qabel l-aġġornament",
    memoryBack: "Il-memorja hi kif kienet qabel l-aġġornament",
    memoryFailed:
      "Il-memorja ma marritx lura għall-verżjoni ta’ qabel. Il-Bots jaħdmu mingħajrha; id-dejta tagħha ta’ qabel l-aġġornament qiegħda hawn: {{file}}",
    none: "M’hemmx verżjoni ta’ qabel li tmur lura għaliha.",
    done: "Mort lura għal {{folder}}.",
  },
  repair: {
    title: "Qed isewwi l-konnessjoni ta’ Helpovi ma’ Hermes",
    noVersion:
      "Din l-installazzjoni m’għandhiex verżjoni f’postha x’tissewwa; ħaddem helpovi onboard biex terġa’ tinstallaha.",
    noVersion_app:
      "Din l-installazzjoni m’għandhiex verżjoni f’postha x’tissewwa. Biex terġa’ tinstallaha, agħżel mill-menu Helpovi fuq dan il-kompjuter > Erġa’ ħaddem l-installazzjoni.",
    moved: "Issa Helpovi iħaddem Hermes minn {{to}} (qabel: {{from}})",
    gateway: "Qed jaġġorna s-servizz tal-gateway ta’ Hermes",
    gatewayStarted: "Is-servizz tal-gateway ta’ Hermes aġġornat u qed jaħdem",
    gatewayFailed: "Is-servizz tal-gateway ta’ Hermes ma bediex",
    noGatewayService:
      "Dan il-folder ta’ Hermes m’għandux servizz tal-gateway; il-gateway jixgħelu s-server ta’ Helpovi",
    memory: "Il-memorja qed terġa’ tibda",
    memoryStarted: "Il-memorja reġgħet qed taħdem",
    memoryFailed: "Il-memorja ma bdietx. {{reason}}",
    done: "Tiswija lesta: Helpovi jaqbad ma’ Hermes.",
    notDone:
      "Helpovi għadu mhux qed jaqbad ma’ Hermes; il-kawża tidher f’dak li jgħid Hermes hawn fuq.",
    stopped: "It-tiswija waqfet.",
  },
  uninstall: {
    purgeQuestion:
      "Trid tħassar {{home}}, bid-database u s-sigriet tal-ispazju tax-xogħol u bil-folder ta’ Hermes ta’ Helpovi? Dan ma jistax jitreġġa’ lura.",
    keptData:
      "Tneħħa. Id-dejta tal-ispazju tax-xogħol tibqa’ fil-folder {{home}}; helpovi onboard jerġa’ jsibha.",
    keptData_app:
      "Tneħħa. Id-dejta tal-ispazju tax-xogħol tibqa’ fil-folder {{home}}; jekk terġa’ tinstalla Helpovi fuq dan il-kompjuter, isibha.",
    purged: "Tneħħa, bid-dejta kollha.",
  },
};
