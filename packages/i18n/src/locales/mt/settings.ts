import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "Settings",
  loadError: "Is-server mhux qed jirrispondi. Ara li qed jaħdem u erġa’ pprova.",
  hermesOffline: "Hermes mhux qed jirrispondi. Ara li qed jaħdem u erġa’ pprova.",
  repair: {
    intro:
      "It-tiswija terġa’ ssib Hermes, taġġorna s-servizz tal-gateway tiegħu u tiċċekkja l-konnessjoni. Id-dejta tal-ispazju tax-xogħol tibqa’ kif inhi.",
    start: "Sewwi l-konnessjoni",
    running: "Qed tissewwa…",
    reason: "Messaġġ minn Hermes",
    done: "It-tiswija rnexxiet. Helpovi reġa’ qabad ma’ Hermes.",
    restarting: "It-tiswija rnexxiet. Helpovi qed jirristartja…",
    notDone: "Helpovi għadu ma jistax jaqbad ma’ Hermes. Ir-raġuni tidher fl-aħħar passi hawn fuq.",
    failed: "It-tiswija waqfet qabel ma tlestiet. Erġa’ pprova.",
    notInstalled: "Dan is-server mhux qed jaħdem minn installazzjoni li Helpovi jista’ jsewwi.",
  },
  readOnly: "Dan jista’ jbiddlu biss wieħed mis-sidien.",
  mainBot: {
    fallback: "Bot prinċipali",
  },
  sections: {
    label: "Taqsimiet tas-settings",
    setup: "Issettjar",
    account: "Kont",
    company: "Spazju tax-xogħol",
    models: "Mudelli",
    notifications: "Notifiki",
    security: "Sigurtà",
    assistants: "Assistenti tal-AI",
    remoteAccess: "Aċċess mill-bogħod",
    backups: "Backups",
    memory: "Memorja",
    server: "Server",
    changes: "Kronoloġija tal-bidliet",
    deleted: "Imħassra",
    about: "Dwar",
  },
  groups: {
    you: "Int",
    workspace: "Spazju tax-xogħol u Bots",
    server: "Server u aċċess",
  },
  search: {
    label: "Fittex fis-settings",
    results: "Settings li nstabu",
    found_one: "Instab setting wieħed",
    found_two: "Instabu żewġ settings",
    found_few: "Instabu {{count}} settings",
    found_many: "Instabu {{count}}-il setting",
    found_other: "Instabu {{count}} setting",
    none: "Ma nstab l-ebda setting. Ipprova kelma oħra.",
    everywhere: "Fittex f’Helpovi kollu",
  },
  frame: {
    person: "{{name}}, {{title}}",
    line: "{{company}} · {{person}}",
  },
  index: {
    titleEmail: "{{title}} · {{email}}",
    services_one: "servizz wieħed",
    services_two: "żewġ servizzi",
    services_few: "{{count}} servizzi",
    services_many: "{{count}}-il servizz",
    services_other: "{{count}} servizz",
    quiet: "Kwiet {{start}}–{{end}}",
    devices_one: "apparat wieħed",
    devices_two: "żewġ apparati",
    devices_few: "{{count}} apparati",
    devices_many: "{{count}}-il apparat",
    devices_other: "{{count}} apparat",
    version: "Verżjoni {{version}}",
    serverHealthy: "Jaħdem sew",
    serverDegraded: "Agħti ħarsa",
    serverUnreachable: "Hermes mhux qed jirrispondi",
  },
  account: {
    title: "Kont",
    intro: "In-nies f’dan l-ispazju tax-xogħol jaraw ismek u r-ritratt tiegħek.",
  },
  company: {
    title: "Spazju tax-xogħol",
    intro: "Kulħadd f’dan l-ispazju tax-xogħol jara l-istess isem, kulur u logo.",
    name: "Isem",
    nameHint:
      "Jidher ħdejn l-ikona tal-ispazju tax-xogħol, fil-menus u fil-paġna Spazju tax-xogħol.",
    nameFailed: "L-isem ma ġiex issejvjat. Erġa’ pprova.",
    saveName: "Issejvja l-isem",
    timeZone: "Żona tal-ħin",
    timeZoneNote:
      "Ir-rutini l-ġodda u r-rapporti ta’ kull ġimgħa jimxu ma’ dan l-arloġġ. Ir-rutini li diġà għandek iżommu tagħhom.",
    timeZoneFailed: "Iż-żona tal-ħin ma ġietx issejvjata. Erġa’ pprova.",
    contents: "F’dan l-ispazju tax-xogħol",
    teams: "Timijiet",
    budget: "Baġit",
    monthlyLimit: "Limitu ta’ kull xahar",
    noLimit: "M’hemmx",
    spent: "Infiq ta’ dan ix-xahar",
    spentShare: "{{spent}} · {{share}}%",
  },
  rows: {
    models: "Mudelli",
    modelsNone: "Għad m’hemm xejn",
    bots: "Bots",
    people: "Nies",
    transfer: "Mexxi u għaddi",
    backupsOn: "Mixgħulin",
    backupsOff: "Mitfijin",
  },
  chat: {
    title: "Chat",
    steps: "Uri l-passi waqt li Bot ikun qed jaħdem",
    stepsNote: "Meta jkun mitfi, jidher biss l-aħħar pass. Agħfsu biex tarahom kollha.",
    lookout: "Noti fil-ġenb waqt li Bot ikun qed jaħdem",
    lookoutNote:
      "Wara xogħol twil li Bot ikun għamel għalik, ħarsa ħafifa lejn iċ-chat tista’ turik xi ħaġa waħda li jkun jisgħobbik titlef. Isir bil-mudell tal-Bot stess.",
    suggest: "Issuġġerixxi l-messaġġ li jmiss",
    suggestNote:
      "Wara risposta, il-kaxxa vojta tal-messaġġ turi x’tista’ tistaqsi wara. Jintbagħat biss meta tibagħtu int. Kull suġġeriment hu talba qasira oħra lill-mudell tal-Bot innifsu, u tiswa ftit.",
  },
  appearance: {
    title: "Dehra",
    theme: "Tema",
    system: "Sistema",
    light: "Ċara",
    dark: "Skura",
    sample: "A",
    textSize: "Daqs tal-kitba",
    small: "Kitba żgħira",
    default: "Kitba tad-daqs default",
    large: "Kitba kbira",
    larger: "Kitba ikbar",
    largest: "L-ikbar kitba",
    note: "Tinżamm mal-kont tiegħek, għalhekk tidher l-istess fuq kull apparat li tidħol minnu.",
    columnsNote: "Fuq l-iskrin tibqa’ l-paġna biss. Ġibhom lura b’{{keys}}",
    companyColour: "Kulur tal-ispazju tax-xogħol",
    companyColourNote:
      "L-ikona fuq nett tal-menu tieħu dan il-kulur għal kulħadd. Agħżel kulur li jgħinek tagħraf l-ispazji tax-xogħol tiegħek.",
    companyColourFailed: "Il-kulur ma nbidilx. Erġa’ pprova.",
    companyLogo: "Logo tal-ispazju tax-xogħol",
    companyLogoNote:
      "Kulħadd jara dan il-logo fuq ix-xellug ta’ skrin wiesa’, fit-tab tal-browser u fil-lista tal-ispazji tax-xogħol fl-app tad-desktop.",
    companyLogoFailed: "Il-logo ma nbidilx. Erġa’ pprova.",
  },
  picture: {
    choose: "Agħżel stampa",
    change: "Ibdel",
    remove: "Neħħi",
    unreadable: "Helpovi ma jistax jaqra dan il-fajl bħala stampa. Agħżel PNG, JPEG, WebP jew SVG.",
  },
  profile: {
    title: "Profil",
    picture: "Ir-ritratt tiegħek",
    pictureNote: "Kulħadd f’dan l-ispazju tax-xogħol jarah ħdejn ismek.",
    pictureFailed: "Ir-ritratt ma nbidilx. Erġa’ pprova.",
    name: "Isem",
    nameHint: "L-isem li jaraw in-nies f’dan l-ispazju tax-xogħol.",
    nameEmpty: "Ikteb isem.",
    nameFailed: "L-isem ma nbidilx. Erġa’ pprova.",
    save: "Issejvja",
    email: "Email",
  },
  language: {
    title: "Lingwa",
    beta: "{{name}} (beta)",
  },
  timeZone: {
    title: "Żona tal-ħin",
    note: "Il-ħinijiet jidhru u jiġu ssettjati skont dan l-arloġġ.",
    device: "Awtomatika ({{zone}})",
    server: "L-arloġġ tas-server",
    company: "L-arloġġ tal-ispazju tax-xogħol",
  },
  signOut: "Oħroġ",
  signingOut: "Qed toħroġ…",
  signOutFailed: "Ma ħriġtx mill-kont. Ara l-konnessjoni u erġa’ pprova.",
  backups: {
    title: "Backups",
    intro:
      "Skont l-iskeda tiegħek, Helpovi jagħmel backup tar-rekords, il-kontijiet, il-folder tax-xogħol u l-memorja tal-ispazju tax-xogħol. Jagħmel backup ukoll tal-Bots, il-konversazzjonijiet u r-rutini fuq kull kompjuter konness.",
    unavailable:
      "Dan is-server jaħdem mingħajr folder tal-installazzjoni, għalhekk ma jagħmilx backups. Waqqaf Helpovi u kkopja l-folder tad-dejta tiegħu int.",
    unavailableRestore:
      "Biex tmur lura għal stat ta’ qabel, waqqaf Helpovi, erġa’ poġġi l-folder tad-dejta mill-kopja tiegħek, u erġa’ ibdieh.",
    off: {
      title: "Agħmel backup tal-ispazju tax-xogħol bi skeda",
      body: "Kull backup hu kriptat b’ċavetta tal-irkupru li żżomm int biss. Mingħajrha ħadd ma jiftaħ backup, lanqas Helpovi.",
      start: "Ixgħel il-backups",
      bodyKept:
        "Il-backups ikomplu biċ-ċavetta tal-irkupru li ssejvjajt qabel. Jekk m’għadhiex għandek, oħloq waħda ġdida.",
      resume: "Ixgħel biċ-ċavetta ssejvjata",
    },
    key: {
      title: "Iċ-ċavetta tal-irkupru tiegħek",
      body: "Żommha f’password manager, jew ipprintjaha u erfagħha f’post sigur. Tiftaħ kull backup li jsir minn issa ’l quddiem. Helpovi ma jżommhiex u ma jerġax juriha.",
      replacing:
        "Il-backups li saru qabel jinfetħu biss biċ-ċavetta l-qadima. Żommha sakemm ma jibqa’ l-ebda wieħed minnhom.",
      copy: "Ikkopja",
      copied: "Ikkupjata",
      save: "Issejvja bħala fajl",
      fileName: "helpovi-cavetta-tal-irkupru.txt",
      fileText:
        "# Ċavetta tal-irkupru ta’ Helpovi\n# Tiftaħ il-backups li saru biha: helpovi restore --key-file <dan il-fajl>, jew age -d -i <dan il-fajl>.\n{{key}}\n",
      saved: "Issejvjajt iċ-ċavetta tal-irkupru",
      turnOn: "Ixgħel il-backups",
      useNew: "Uża ċ-ċavetta l-ġdida",
      cancel: "Ikkanċella",
      failed: "Iċ-ċavetta ma nħolqitx. Erġa’ pprova.",
      gone: "Wara din inħolqot ċavetta tal-irkupru oħra, għalhekk il-backups ma jużawx din. Oħloq ċavetta ġdida u ssejvjaha.",
    },
    status: {
      title: "Stat",
      last: "L-aħħar backup",
      never: "Għad m’hemm xejn",
      next: "Il-backup li jmiss",
      soon: "Fi ftit minuti",
      running: "Qed isir backup",
      now: "Agħmel backup issa",
      failed: "L-aħħar backup falla",
    },
    steps: {
      hermes: "Qed isir backup tal-Bots",
      database: "Qed isir backup tar-rekords ta’ Helpovi",
      memory: "Qed isir backup tal-memorja",
      archive: "Il-backup qed jiġi kriptat",
      folder: "Qed jiġi kkupjat fil-folder",
      s3: "Qed jittella’ fil-ħażna",
    },
    problems: {
      off: "Il-backups għad m’għandhomx ċavetta tal-irkupru.",
      notInstalled: "Dan is-server ma jagħmilx backups.",
      busy: "Għaddej backup jew irkupru ieħor. Erġa’ pprova meta jispiċċa.",
      changed:
        "Kien hemm Bots qed jaħdmu waqt li kien qed isir il-backup, għalhekk ma nżamm l-ebda backup. Erġa’ pprova meta jkunu lesti.",
      hermes: "Hermes ma setax jagħmel backup tiegħu nnifsu. Ara li qed jaħdem u erġa’ pprova.",
      database: "Ir-rekords ta’ Helpovi ma nqrawx.",
      archive: "Il-backup ma nkitibx. Ara kemm hemm spazju liberu fuq id-disk tas-server.",
    },
    missingMachines:
      "Fl-aħħar backup tonqos dejta minn wieħed jew iktar mill-kompjuters imqabbdin. Erġa’ kkonnettjahom u agħmel backup ieħor qabel tirkupra l-ispazju tax-xogħol.",
    missingMemory:
      "Id-database tal-memorja mhix fl-aħħar backup, għax is-servizz tal-memorja ma kienx qed jaħdem. Ara Settings > Memorja.",
    missingHermesFiles: "Hermes ħalla xi fajls barra mill-aħħar backup. Il-bqija qiegħed fih.",
    missingMemoryElsewhere:
      "Il-memorja taħdem bħala servizz għaliha li Helpovi ma jistax jagħmel backup tiegħu minn hawn, għalhekk id-database tagħha mhix fil-backup. Agħmel backup tagħha fejn taħdem. Irkupru jħalliha kif inhi.",
    sameVolume:
      "Helpovi jaħdem f’container, u dawn il-backups qegħdin fl-istess volum bħall-ispazju tax-xogħol. Jekk jintilef dak il-volum, jintilfu huma wkoll. Issettja “Ikkopja f’ħażna S3” hawn taħt, jew niżżel backup u żommu x’imkien ieħor.",
    leftOut: {
      title: "Mhux fil-backup",
      signIns: "Is-siti li l-Bots daħlu fihom fil-browser tagħhom. Wara irkupru, erġa’ daħħalhom.",
      downloads:
        "Dak li l-għodod tal-Bots jistgħu jerġgħu jniżżlu, bħal mudelli lokali, programmi u caches. L-ewwel użu wara irkupru jdum iktar.",
      memory: "Id-database ta’ servizz tal-memorja li Helpovi ma jħaddimx hu.",
    },
    folderFailed: "L-aħħar backup ma ġiex ikkupjat fil-folder.",
    s3Failed: "L-aħħar backup ma ttellax fil-ħażna.",
    kept: {
      title: "Fuq is-server",
      footer_one: "Fuq is-server, fil-folder {{location}}. Kull post iżomm l-aħħar backup.",
      footer_two: "Fuq is-server, fil-folder {{location}}. Kull post iżomm l-aħħar żewġ backups.",
      footer_few:
        "Fuq is-server, fil-folder {{location}}. Kull post iżomm l-aħħar {{count}} backups.",
      footer_many:
        "Fuq is-server, fil-folder {{location}}. Kull post iżomm l-aħħar {{count}}-il backup.",
      footer_other:
        "Fuq is-server, fil-folder {{location}}. Kull post iżomm l-aħħar {{count}} backup.",
      incomplete: "Backup mhux komplut",
      memory: "bil-memorja",
      beforeRestore: "sar qabel irkupru",
      download: "Niżżel il-backup: {{date}}",
      none: "L-ewwel backup jidher hawn meta jitlesta.",
    },
    schedule: {
      title: "Meta",
      shortcuts: "Għażliet ta’ malajr",
      nightly: "Kull lejl fl-4:00",
      sixHours: "Kull 6 sigħat",
      hourly: "Kull siegħa",
      weekly: "Kull nhar ta’ Ħadd fl-4:00",
      custom: "Personalizzata",
      clock: "Skont l-arloġġ tas-server ({{zone}}).",
      label: "Espressjoni cron",
      hint: "Minuta, siegħa, jum tax-xahar, xahar u jum tal-ġimgħa, skont l-arloġġ tas-server ({{zone}}).",
      next: "Li jmiss: {{runs}}.",
      invalid:
        "Din mhix skeda li taħdem. Ikteb ħames oqsma, bħal 0 4 * * * għal kull lejl fl-4:00.",
      save: "Issejvja",
      footer:
        "Backup li s-server ma għamilx għax kien mitfi jsir malli jerġa’ jixgħel. Bil-buttuna “Agħmel backup issa” tagħmel wieħed meta trid.",
    },
    keep: {
      title: "Kemm jinżammu",
      label: "Backups li jinżammu f’kull post",
      roomLabel: "L-ikbar spazju li jieħdu f’kull post, f’GB",
      roomHint:
        "Ħallih vojt jekk ma tridx limitu. L-eqdem imorru l-ewwel, u l-iktar ġdid jibqa’ anki jekk ikun ikbar.",
      roomInvalid: "Daħħal numru sħiħ ta’ GB, jew ħallih vojt.",
      hint: "Meta jsir wieħed ġdid, jitħassar l-eqdem wieħed.",
      invalid: "Daħħal numru sħiħ minn 1 sa {{max}}.",
      save: "Issejvja",
    },
    folder: {
      title: "Ikkopja f’folder",
      footer:
        "Folder fuq il-kompjuter tas-server, bħal disk ieħor jew folder li ttella’ app tas-sinkronizzazzjoni. Kull backup jiġi kkupjat hemm ukoll.",
      label: "Folder",
      hint: "Il-path sħiħ ta’ folder li jeżisti, bħal /mnt/backup/helpovi",
      none: "M’hemmx",
      save: "Issejvja",
      remove: "Tibqax tikkopja",
      unwritable:
        "Helpovi ma jistax jikteb f’dan il-folder. Ara li jeżisti u li s-server għandu permess jikteb fih.",
    },
    s3: {
      title: "Ikkopja f’ħażna S3",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2 jew kwalunkwe ħażna bl-API S3. Kull backup jittella’ hemm ukoll, kriptat.",
      endpoint: "Endpoint",
      endpointHint:
        "Bħal https://<account>.r2.cloudflarestorage.com jew https://s3.eu-central-1.amazonaws.com",
      region: "Reġjun",
      regionHint: "auto għal Cloudflare R2",
      bucket: "Bucket",
      prefix: "Folder fil-bucket",
      prefixHint: "Mhux obbligatorju. Jispiċċa b’/, bħal helpovi/",
      accessKeyId: "ID taċ-ċavetta tal-aċċess",
      secretAccessKey: "Ċavetta sigrieta tal-aċċess",
      secretKept: "Ħallih vojt biex iżżomm dik issejvjata",
      save: "Iċċekkja u ssejvja",
      remove: "Tibqax ittella’",
      refused:
        "Il-ħażna ma aċċettatx iċ-ċwievet ({{code}}). Iċċekkja l-bucket u l-permessi taċ-ċavetta.",
      unreachable: "Il-ħażna ma rrispondietx. Iċċekkja l-endpoint.",
      needsSecret: "Daħħal iċ-ċavetta sigrieta tal-aċċess.",
    },
    recovery: {
      title: "Ċavetta tal-irkupru",
      newKey: "Oħloq ċavetta tal-irkupru ġdida",
      newKeyHint: "Minflok ċavetta li setgħet spiċċat f’idejn ħaddieħor",
    },
    turnOff: "Itfi l-backups",
    turnedOff: "Il-backups mitfijin",
    undo: "Reġġa’ lura",
    saved: "Is-settings tal-backups ġew issejvjati",
    row: {
      failed: "L-aħħar backup falla",
      copyFailed: "L-aħħar kopja falliet",
    },
    tell: {
      title: "Il-backups mhux qed jaħdmu",
      copyTitle: "Il-backups mhux qed jiġu kkupjati",
      body: "{{why}} Helpovi jerġa’ jipprova fil-ħin skedat li jmiss. Ara x’hemm bżonn fil-paġna [Settings > Backups](/settings/backups).",
    },
    restore: {
      title: "Irkupru",
      footer:
        "L-ewwel Helpovi jagħmel backup ta’ dan is-server, biex tkun tista’ treġġa’ lura l-irkupru. L-irkupru jibdel id-dejta tal-ispazju tax-xogħol u joħroġ lil kulħadd mill-kont. Bot li ttieħed mingħand xi ħadd wara l-backup ma jerġax imur għandu. Fuq kompjuter ġdid, għall-ewwel iżommu l-Bots tagħhom is-sidien biss. Bil-buttuna Reġġa’ lura taħt “L-aħħar bidliet fl-organigramma”, fl-Organigramma, kulħadd jerġa’ jieħu tiegħu f’daqqa.",
      pairing:
        "Fuq kull kompjuter imqabbad, iftaħ l-app tad-desktop ta’ Helpovi. Uża l-arkivju ta’ dak il-kompjuter mill-backup irkuprat u kodiċi tat-tqabbid ġdid mill-ispazju tax-xogħol.",
      start: "Irkupra backup",
      startHint: "Mis-server, mill-folder, mill-ħażna jew minn fajl fuq dan l-apparat",
      container:
        "Hawn Helpovi jaħdem f’container. Irkupru jwaqqaf il-container u jpoġġi l-backup f’postu meta jerġa’ jibda. Docker u Coolify jibdewh waħedhom, sakemm ir-restart policy tiegħu ma tkunx mitfija. F’dak il-każ ibdih int.",
      noService: {
        title: "Dan is-server ma jistax jirristartja waħdu",
        body: "Helpovi jieqaf biex ipoġġi backup f’postu, u hawn m’hemmx servizz li jerġa’ jibdieh. Ħaddem helpovi restore bil-fajl tal-backup fuq il-kompjuter tas-server.",
      },
      last: "L-aħħar irkupru",
      stages: {
        fetching: "Il-backup qed jitniżżel mill-ħażna",
        opening: "Il-backup qed jinfetaħ",
        undoPoint:
          "Qed isir backup ta’ dak li hemm issa, biex l-irkupru jkun jista’ jitreġġa’ lura",
        stopping: "Helpovi u l-Bots tiegħu qed jieqfu",
        hermes: "Il-Bots qed jerġgħu lura",
        database: "Ir-rekords ta’ Helpovi qed jerġgħu lura",
        workspace: "Il-folder tax-xogħol qed jerġa’ lura",
        memory: "Il-memorja qed terġa’ lura",
        starting: "Helpovi qed jerġa’ jibda",
      },
      restarting:
        "Helpovi wieqaf sakemm jidħol il-backup. Din il-paġna tkompli waħedha meta jerġa’ jibda.",
      done: "Dan is-server ġie rkuprat minn dan il-backup: {{date}}.",
      undo: "Biex treġġgħu lura, irkupra l-backup li sar qablu ({{backup}}) bl-istess ċavetta tal-irkupru.",
      changedUndo:
        "Parti mill-backup daħlet f’posta. Biex tmur lura, irkupra l-backup li sar qablu ({{backup}}) bl-istess ċavetta tal-irkupru.",
      hermesNote: "Hermes ħalla xi fajls barra.",
      hermesSays: "Messaġġ minn Hermes",
      workspaceAside:
        "Il-folder tax-xogħol li kien hawn issa qiegħed fuq is-server hawnhekk: {{folder}}.",
      memoryFailed: "Il-memorja ma reġgħetx lura. Ara x’għandha bżonn f’Settings > Memorja.",
      signIn:
        "Helpovi reġa’ beda, bil-kontijiet tal-backup. Idħol b’wieħed minnhom kif kien dak iż-żmien biex tara kif spiċċa l-irkupru.",
      signInAction: "Idħol",
      notBack:
        "Helpovi għadu ma reġax beda. Erġa’ llowdja din il-paġna fi ftit minuti. Jekk jibqa’ ma jibdiex, ibda Helpovi, jew il-container li jaħdem fih, fuq il-kompjuter tas-server.",
      problems: {
        notInstalled: "Dan is-server m’għandux installazzjoni x’tirkupra.",
        noService:
          "M’hemmx servizz li jerġa’ jibda dan is-server wara rkupru. Ħaddem helpovi restore fuq il-kompjuter tas-server.",
        busy: "Għaddej backup jew irkupru ieħor. Erġa’ pprova meta jispiċċa.",
        updating: "Hermes qed jiġi aġġornat. Agħmel l-irkupru meta jispiċċa l-aġġornament.",
        noFile: "Il-backup m’għadux fejn kien. Erġa’ agħżlu.",
        fetch: "Il-backup ma tniżżilx mill-ħażna. Iċċekkja “Ikkopja f’ħażna S3” u erġa’ pprova.",
        wrongKey: "Din iċ-ċavetta tal-irkupru ma tiftaħx il-backup.",
        notABackup: "Helpovi ma setax jivverifika dan il-backup. Agħżel ieħor li jkun komplut.",
        otherVersion:
          "Dan il-backup sar b’verżjoni iktar ġdida ta’ Helpovi jew ta’ Hermes, għalhekk ma nbidel xejn. L-ewwel aġġorna Helpovi hawn, imbagħad irkuprah.",
        otherAccess:
          "Il-kontijiet jew il-permessi hawn inbidlu wara dan il-backup, jew hu minn spazju tax-xogħol ieħor, għalhekk ma nbidel xejn. Irkuprah f’Helpovi ġdid u vojt qabel ma xi ħadd joħloq kont hemm.",
        undoPoint: "Ma sarx backup ta’ dak li hemm issa, għalhekk ma ġie rkuprat xejn.",
        hermesRefused: "Hermes irrifjuta l-backup u ma rkupra xejn. Helpovi baqa’ kif kien.",
        failed: "L-irkupru waqaf qabel ma tlesta.",
        lost: "L-irkupru ntemm, imma mhux magħruf kif spiċċa.",
      },
      sheet: {
        title: "Irkupra backup",
        description:
          "Il-backup li tagħżel jieħu post id-dejta tal-ispazju tax-xogħol fuq dan is-server.",
        backup: "Backup",
        choose: "Agħżel backup",
        loadFailed: "Il-backups ma llowdjawx.",
        none: "Għad m’hemmx backups hawn. Tella’ wieħed minn dan l-apparat.",
        incomplete:
          "Biex tirkupra l-ispazju tax-xogħol trid backup komplut. Agħżel ieħor jew tella’ fajl.",
        unverified: "Mhux ivverifikat",
        checkOnOpen:
          "Dan il-fajl għadu ma ġiex ivverifikat. Helpovi jiċċekkjah biċ-ċavetta tal-irkupru tiegħek qabel jibdel xi dejta.",
        places: {
          here: "Fuq is-server",
          folder: "Fil-folder",
          s3: "Fil-ħażna",
        },
        unread: {
          folder:
            "Il-folder fejn jiġu kkupjati l-backups ma nqarax, għalhekk il-backups tiegħu mhumiex fil-lista.",
          s3: "Il-ħażna ma rrispondietx, għalhekk il-backups tagħha mhumiex fil-lista.",
        },
        upload: "Tella’ fajl ta’ backup",
        uploading: "Qed jittella’ {{name}}: {{percent}}",
        uploaded: "Minn dan l-apparat: {{name}}",
        uploadFailed: "Il-fajl ma ttellax kollu. Erġa’ pprova.",
        uploadNoRoom:
          "Fuq id-disk tas-server m’hemmx post għal dan il-backup. Battal ftit spazju u erġa’ pprova.",
        cancelUpload: "Tibqax ittella’ l-fajl",
        key: "Ċavetta tal-irkupru",
        keyHint: "Iċ-ċavetta li ssejvjajt meta nxtegħlu l-backups. Tibda b’AGE-SECRET-KEY-PQ-1.",
        warning:
          "Helpovi jagħmel backup tad-dejta ta’ bħalissa, jibdilha u joħroġ lil kulħadd mill-kont. Meta jerġa’ jibda, idħol b’kont mill-backup.",
        run: "Irkupra",
      },
    },
    moving: {
      title: "Kif taqleb għal kompjuter ieħor",
      steps:
        "Agħmel backup komplut u itfi s-server il-qadim, biex il-Bots jaħdmu f’post wieħed biss. Installa l-istess verżjoni ta’ Helpovi fuq il-kompjuter il-ġdid. Qabel ma xi ħadd joħloq kont hemm, ħaddem helpovi restore bil-fajl tal-backup u ċ-ċavetta tal-irkupru tiegħek.",
    },
  },
  remoteAccess: {
    title: "Aċċess mill-bogħod",
    intro:
      "Kif il-mowbajls u kompjuters oħra jaslu għal dan Helpovi, mid-dar, mill-uffiċċju jew minn kullimkien.",
    now: "Issa",
    alsoAt: "Jinfetaħ ukoll minn: {{addresses}}.",
    reach: {
      checking: "Qed jiċċekkja jekk jinfetaħx",
      open: "Jinfetaħ",
      silent: "Ma jinfetaħx",
      silentWith: {
        cloudflare:
          "Helpovi pprova jerġa’ jibda t-tunnel. Iċċekkja l-konnessjoni tal-internet ta’ dan il-kompjuter u d-dominju fil-kont tiegħek ta’ Cloudflare.",
        cloudflareToken:
          "Ara fid-dashboard ta’ Cloudflare li t-tunnel hu konness u li l-public hostname tiegħu jwassal għal dan il-kompjuter.",
        tailscale: "Ara li Tailscale hu konness fuq dan il-kompjuter.",
        proxy: "Ara li l-proxy qed jaħdem u jgħaddi dan l-indirizz lil Helpovi.",
        local: "Jinfetaħ fuq dan il-kompjuter biss.",
        lan: "Jinfetaħ biss fuq apparati fl-istess netwerk.",
      },
      again: "Erġa’ ċċekkja",
    },
    choose: "Ibdlu għal",
    kinds: {
      local: "Dan il-kompjuter biss",
      lan: "Netwerk lokali",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel b’token",
      tailscale: "Tailscale",
      proxy: "Dominju tiegħek u reverse proxy",
    },
    hints: {
      local: "Jinfetaħ fuq dan il-kompjuter biss, minn {{address}}.",
      lan: "Apparati fuq l-istess netwerk jiftħu {{address}}. Il-passkeys u n-notifiki jridu HTTPS, għalhekk hemm idħol bil-password.",
      lanNone: "Dan il-kompjuter m’għandux indirizz fuq netwerk lokali.",
      cloudflare:
        "Rakkomandat biex tidħol minn kullimkien: indirizz https fiss fuq id-dominju tiegħek, bla ebda port miftuħ. Trid kont ta’ Cloudflare li fih id-dominju.",
      cloudflareToken:
        "Għal tunnel li toħloq fid-dashboard ta’ Cloudflare: ippejstja t-token tiegħu hawn.",
      tailscaleReady:
        "L-apparati tiegħek fuq it-tailnet jiftħu https://{{name}} waqt li Tailscale ikun mixgħul.",
      tailscaleStopped: "Tailscale hu installat fuq dan il-kompjuter, imma mhux konness.",
      tailscaleMissing: "Tailscale mhux installat fuq dan il-kompjuter.",
      proxy: "Caddy, nginx jew reverse proxy ieħor li tħaddem quddiem dan il-kompjuter.",
    },
    hostname: "Indirizz fuq id-dominju tiegħek",
    hostnameHint:
      "Bħal helpovi.example.com, mingħajr https://. Id-dominju jrid ikun fil-kont tiegħek ta’ Cloudflare.",
    signedIn: "Dan il-kompjuter diġà daħal f’Cloudflare.",
    signInFirst:
      "L-ewwel trid tidħol f’Cloudflare: jitla’ link hawn, u int tagħżel id-dominju u tapprova.",
    tokenSteps:
      "Fid-dashboard ta’ Cloudflare, iftaħ Zero Trust, Networks, Tunnels u oħloq tunnel (Cloudflared). Żid public hostname bis-servizz http://127.0.0.1:{{port}}, u kkopja t-token mill-kmand tal-installazzjoni li jidher hemm: it-test twil wara --token.",
    tokenStepsSocket:
      "Fid-dashboard ta’ Cloudflare, iftaħ Zero Trust, Networks, Tunnels u oħloq tunnel (Cloudflared). Żid public hostname bis-servizz unix:{{socket}}, u kkopja t-token mill-kmand tal-installazzjoni li jidher hemm: it-test twil wara --token.",
    token: "Token tat-tunnel",
    tokenHint: "Jibqa’ fuq dan il-kompjuter, u jista’ jaqrah Helpovi biss.",
    proxyUrl: "L-indirizz li jiftħu n-nies",
    proxyUrlHint: "Bħal https://helpovi.example.com.",
    remoteProxy: "Il-proxy jaħdem fuq kompjuter ieħor",
    remoteProxyHint: "Hekk Helpovi jisma’ fuq in-netwerk, mhux fuq dan il-kompjuter biss.",
    proxyAddress: "Indirizz IP tal-kompjuter tal-proxy",
    proxyAddressHint:
      "Bħal 192.168.1.10. Helpovi jillimita kemm-il darba kull viżitatur jista’ jipprova jidħol, u minn dan l-indirizz biss isir jaf min qed iżur.",
    onlyThere:
      "Dan jista’ jinbidel biss fuq il-kompjuter li jaħdem fuqu Helpovi, għax bidla tista’ taqta’ l-konnessjoni ta’ dan l-apparat.",
    onlyThereHow:
      "Fuq dak il-kompjuter, iftaħ {{address}}. Fuq server mingħajr skrin, ħaddem helpovi connect.",
    leaving:
      "Wara l-bidla, il-mowbajls u kompjuters oħra ma jkunux jistgħu jiftħu {{address}}. Minfloku jiftħu {{next}}.",
    leavingAll:
      "Wara l-bidla, il-mowbajls u kompjuters oħra ma jkunux jistgħu jiftħu {{address}}. Helpovi mbagħad jinfetaħ biss fuq dan il-kompjuter.",
    passkeys:
      "Passkey taħdem biss fl-indirizz fejn inħolqot: fl-indirizz il-ġdid, idħol darba bil-password u żid passkey hemm.",
    apply: "Applika",
    applying: "Qed jiġi applikat…",
    stop: "Waqqaf",
    stopped: "Waqqaftha. Ma nbidel xejn.",
    steps: {
      download: "Qed jitniżżel cloudflared",
      signIn: "Qed jistenna d-dħul f’Cloudflare",
      tunnel: "It-tunnel qed jiġi ssettjat",
      route: "L-indirizz qed jitqabbad mat-tunnel",
      serve: "L-indirizz tat-tailnet qed jinxtegħel",
    },
    starting: "Se jibda",
    signInTitle: "Idħol f’Cloudflare",
    signInBody:
      "Iftaħ id-dħul, agħżel id-dominju u approva. Din il-paġna tkompli waħedha meta tapprova. Il-link jaħdem fuq kull apparat.",
    signInOpen: "Iftaħ id-dħul ta’ Cloudflare",
    restarting: "Il-bidla ġiet issejvjata. Helpovi qed jirristartja bl-indirizz il-ġdid…",
    back: "L-aċċess mill-bogħod inbidel. Helpovi jinfetaħ minn {{address}}.",
    later: "Il-bidla ġiet issejvjata. Tibda tgħodd id-darba li jmiss li jibda Helpovi.",
    timeout: "Helpovi għadu ma reġax beda. Stenna ftit u erġa’ llowdja din il-paġna.",
    proxySettings:
      "Daħħal dawn is-settings fil-proxy tiegħek. Huma ssejvjati wkoll f’dan il-folder: {{folder}}.",
    done: "Lest",
    tryAgain: "Erġa’ pprova",
    replaceRecord: "Qabbdu ma’ dan",
    notInstalled:
      "Dan Helpovi jaħdem mingħajr l-installer, pereżempju f’container, għalhekk l-indirizz tiegħu jiġi ssettjat fejn qed jaħdem.",
    answersAt: "Jinfetaħ minn: {{addresses}}.",
    problems: {
      busy: "Għaddejja bidla oħra. Erġa’ pprova meta tispiċċa.",
      notInstalled:
        "Dan Helpovi jaħdem mingħajr l-installer, għalhekk l-indirizz tiegħu jiġi ssettjat fejn qed jaħdem.",
      hostname: "Daħħal indirizz bħal helpovi.example.com, mingħajr https://.",
      token: "Dan ma jidhirx li hu token ta’ tunnel.",
      proxyUrl: "Daħħal indirizz sħiħ, bħal https://helpovi.example.com.",
      proxyAddress: "Daħħal indirizz IP, bħal 192.168.1.10.",
      noLanAddress: "Dan il-kompjuter m’għandux indirizz fuq netwerk lokali.",
      download:
        "cloudflared ma tniżżilx. Ara l-konnessjoni tal-internet ta’ dan il-kompjuter u erġa’ pprova.",
      signIn: "Id-dħul f’Cloudflare ma tlestiex. Erġa’ pprova u approva fil-paġna li tinfetaħ.",
      tunnel: "Cloudflare ma ssettjax it-tunnel. Erġa’ pprova ftit ieħor.",
      recordExists: "{{host}} diġà jwassal x’imkien ieħor. Trid tqabbdu ma’ dan it-tunnel minflok?",
      route:
        "Cloudflare ma ħoloqx l-indirizz. Ara li d-dominju qiegħed fil-kont ta’ Cloudflare li dħalt bih.",
      tailscaleMissing:
        "Tailscale mhux installat fuq dan il-kompjuter. Installah minn tailscale.com, ikkonnettjah u erġa’ pprova.",
      tailscaleStopped: "Tailscale hu installat imma mhux konness. Ikkonnettjah u erġa’ pprova.",
      addressUsed: "Dan l-indirizz qed jużah spazju tax-xogħol ieħor. Agħżel hostname differenti.",
      tailscaleServe:
        "Tailscale ma fetaħx l-indirizz. Jista’ jkun li trid tixgħel l-HTTPS għat-tailnet fl-admin console ta’ Tailscale.",
      failed: "L-aċċess mill-bogħod ma nbidilx. Erġa’ pprova.",
    },
  },
  keepAwake: {
    title: "Tħallix dan il-kompjuter jorqod",
    off: "Mitfi",
    offHint: "Il-kompjuter jorqod meta jmissu, anki waqt li l-Bots ikunu qed jaħdmu.",
    working: "Waqt li jaħdmu l-Bots",
    workingHint: "Il-kompjuter ma jorqodx waqt li xi Bot ikun qed jaħdem fuqu.",
    always: "Dejjem",
    alwaysHint: "Il-kompjuter ma jorqodx waqt li Helpovi ikun qed jaħdem.",
    holding: "Bħalissa l-kompjuter mhux se jorqod.",
    resting: "Bħalissa l-kompjuter jista’ jorqod.",
    lid: "Jekk tagħlaq l-għatu ta’ laptop, xorta jorqod.",
    notHere:
      "Hawn Helpovi jaħdem f’container, għalhekk ma jistax iżomm il-kompjuter milli jorqod. Issettja l-irqad fuq il-kompjuter li jħaddem il-container.",
    failed: "Il-bidla ma saritx. Erġa’ pprova.",
  },
  health: {
    title: "Saħħa tas-sistema",
    logs: "Logs",
    logsLine: "X’kitbu Hermes u dan is-server waqt li kienu qed jaħdmu",
    hermesLogs: "X’kiteb Hermes fuq dan il-kompjuter",
    issues: "Problemi fis-settings",
    issuesNone: "Fuq dan il-kompjuter, Hermes ma jsib xejn ħażin fis-settings tal-Bots.",
    issuesCount_one: "problema waħda",
    issuesCount_two: "żewġ problemi",
    issuesCount_few: "{{count}} problemi",
    issuesCount_many: "{{count}}-il problema",
    issuesCount_other: "{{count}} problema",
    issuesFailed: "Il-problemi fis-settings ma llowdjawx.",
    codex:
      "Bil-mudelli ta’ OpenAI, għal dan il-Bot jirrispondi Codex minflok Hermes. Helpovi ma jappoġġjax dan: hemm il-Bot ma jistax juża l-memorja tiegħu jew l-għodod ta’ Helpovi.",
    codexLeave: "Uża Hermes",
    codexLeaveFor: "Uża Hermes għal {{name}}",
    codexLeft: "Mir-risposta li jmiss, il-Bot {{name}} jaħdem b’Hermes",
    codexFailed: "Il-bidla ma saritx. Erġa’ pprova.",
    error: "Żball",
    warning: "Twissija",
    audit: "Kontroll tas-sigurtà",
    auditRun: "Iċċekkja issa",
    auditRunning: "Qed jiċċekkja l-pakketti li juża Hermes…",
    auditNever: "Għadu ma sarx",
    auditClean_one: "Pakkett wieħed iċċekkjat, l-ebda vulnerabbiltà magħrufa",
    auditClean_two: "Żewġ pakketti ċċekkjati, l-ebda vulnerabbiltà magħrufa",
    auditClean_few: "{{count}} pakketti ċċekkjati, l-ebda vulnerabbiltà magħrufa",
    auditClean_many: "{{count}}-il pakkett iċċekkjati, l-ebda vulnerabbiltà magħrufa",
    auditClean_other: "{{count}} pakkett iċċekkjati, l-ebda vulnerabbiltà magħrufa",
    auditFound_one: "Vulnerabbiltà waħda magħrufa, pakketti ċċekkjati: {{components}}",
    auditFound_two: "Żewġ vulnerabbiltajiet magħrufa, pakketti ċċekkjati: {{components}}",
    auditFound_few: "{{count}} vulnerabbiltajiet magħrufa, pakketti ċċekkjati: {{components}}",
    auditFound_many: "{{count}}-il vulnerabbiltà magħrufa, pakketti ċċekkjati: {{components}}",
    auditFound_other: "{{count}} vulnerabbiltà magħrufa, pakketti ċċekkjati: {{components}}",
    auditAt: "L-aħħar kontroll: {{day}}, {{time}}",
    auditFailed: "Il-kontroll ma tlestiex. Messaġġ minn Hermes:",
    auditStartFailed: "Il-kontroll ma bediex. Erġa’ pprova.",
    auditPrivacy:
      "Hermes jiċċekkja l-pakketti li jużaw hu, il-plugins tiegħu u l-konnessjonijiet tal-Bot default fuq dan il-kompjuter. Jibgħat biss l-ismijiet u l-verżjonijiet tagħhom lil OSV.dev, database pubblika tal-vulnerabbiltajiet.",
    fixedIn: "Irranġata fil-verżjoni: {{versions}}",
    noFix: "Għad m’hemmx verżjoni li ssolviha",
    severity: {
      critical: "Kritika",
      high: "Għolja",
      moderate: "Moderata",
      low: "Baxxa",
      unknown: "Bla grad",
    },
  },
  problems: {
    what: {
      value: "Is-setting “{{setting}}” għandu valur li Hermes ma jistax juża: {{now}}.",
      hidden: "Is-setting “{{setting}}” għandu valur li Hermes ma jistax juża.",
      timezone:
        "Iż-żona tal-ħin ta’ dan il-Bot, “{{now}}”, ma teżistix, għalhekk l-arloġġ u r-rutini tiegħu jużaw il-ħin tas-server.",
      list: "Is-setting “{{setting}}” fih lista miktuba bħala test, għalhekk Hermes jinjoraha: {{now}}",
      misplaced: "Is-setting “{{setting}}” qiegħed fejn Hermes ma jaqrahx.",
      twice: "Is-setting “{{setting}}” hemm darbtejn, u Hermes jaqra wieħed biss minnhom.",
      differs:
        "Is-setting “{{setting}}” għandu żewġ valuri differenti: {{next}}, li juża l-mudell ta’ dan il-Bot, u {{now}}, li Hermes ma jaqrax.",
      servers: "Hemm żball fil-lista ta’ servers tal-mudelli li jista’ juża dan il-Bot.",
      backup:
        "Il-mudell ta’ riżerva ta’ dan il-Bot mhux issettjat sew, għalhekk jista’ ma jidħolx minflok meta jfalli l-mudell prinċipali.",
      unreadable:
        "Is-settings ta’ dan il-Bot ma jistgħux jinqraw, għalhekk jista’ jkun li ma jirrispondix.",
      other: "Hemm xi ħaġa ħażina fis-settings ta’ dan il-Bot.",
    },
    repair: {
      usual: "“Sewwi” jerġa’ jpoġġi l-valur ta’ Hermes stess: {{next}}.",
      cleared: "“Sewwi” jneħħi dan il-valur, u Hermes ikompli mingħajru.",
      timezone: "“Sewwi” jneħħiha, u l-Bot iżomm iż-żona tal-ħin tas-server.",
      list: "“Sewwi” jibdel it-test fil-lista li fih, u minn hemm ’il quddiem tgħodd: {{next}}",
      twice: "“Sewwi” jneħħi dak li Hermes ma jaqrax. Ma jinbidel xejn iktar.",
    },
    fix: "Sewwi",
    fixFor: "Sewwi dan is-setting ta’ {{name}}",
    fixed: "Is-setting ta’ {{name}} issewwa",
    stays: "Hermes għadu jsib din il-problema fis-settings ta’ {{name}}",
    fixFailed: "Ma ssewwiex. Erġa’ pprova.",
    undoFailed: "Il-valur l-antik ma reġax lura. Erġa’ pprova.",
    ask: "Ħalli Bot isewwi dan",
    askFor: "Ħalli Bot isewwi dan is-setting ta’ {{name}}",
    mainOut:
      "Bħalissa l-Bot prinċipali tiegħek, {{bot}}, ma jistax jiġi mistoqsi. Sewwi l-konnessjoni tas-server ma’ Hermes, imbagħad erġa’ pprova.",
    details: "Dettalji",
    message:
      "Hermes isib problema fis-settings ta’ {{name}}. Sewwiha: l-ewwel ara s-setting, ibdlu bl-azzjoni tas-settings biex inkun nista’ nreġġgħu lura, imbagħad iċċekkja li l-problema m’għadhiex hemm. Jekk ma tistax tibdlu, jew żewġ valuri huma differenti u ma tistax tgħid liema hu t-tajjeb, tibdel xejn u għidli bi kliem sempliċi x’għandi nagħmel. Dan jgħid Hermes:",
  },
  logs: {
    title: "Logs",
    intro:
      "L-aħħar linji, bl-iktar ġdida fl-aħħar. Jista’ jkun fihom x’qara jew x’kiteb Bot, għalhekk tarahom int biss.",
    source: "Log",
    bot: "Bot",
    level: "Livell",
    search: "Fittex",
    searchHint: "Juri biss il-linji li fihom dan il-kliem.",
    refresh: "Aġġorna",
    sources: {
      errors: "Żbalji",
      agent: "Xogħol tal-Bots",
      gateway: "Gateway",
      mcp: "Konnessjonijiet",
      update: "Aġġornamenti ta’ Hermes",
      server: "Server ta’ Helpovi",
    },
    levels: {
      all: "Kollox",
      info: "Informazzjoni",
      warning: "Twissijiet",
      error: "Żbalji",
    },
    lines: "Linji tal-log",
    empty: "Ma nstabet l-ebda linja.",
    noServerLog:
      "Dan is-server mhux installat bħala servizz hawn, għalhekk il-log tiegħu qiegħed fejn inbeda Helpovi.",
    failed: "Il-log ma llowdjax.",
  },
  server: {
    title: "Server",
    intro: "Kif sejjer Hermes fuq dan il-kompjuter.",
    status: "Stat",
    healthy: "Jaħdem sew",
    degraded: "Agħti ħarsa",
    hermes: "Hermes",
    plugin: "Plugin ta’ Helpovi",
    pluginOff: "Mhux mixgħul",
    pluginStopped:
      "Il-funzjonijiet tal-ispazju tax-xogħol jibqgħu moħbija sakemm jinxtegħel il-plugin. Fiċ-chat, itlob lil {{name}} biex jinxtegħel il-plugin helpovi f’Hermes.",
    background: "Messaġġi u rutini",
    running: "Qed jaħdmu",
    stopped: "Waqfu",
    backgroundStopped:
      "Ir-rutini u l-apps tal-messaġġi jistennew sakemm jerġgħu jibdew. Itlob lil {{name}} fiċ-chat biex jerġgħu jinxtegħlu.",
    storage: "Ħażna",
    storageOk: "Tajba",
    storageDegraded: "Agħti ħarsa",
    unknown: "Mhux magħruf",
    apps: "Apps tal-messaġġi",
    appsCount: "Konnessi: {{connected}} minn {{configured}}",
    memory: "RAM",
    disk: "Disk",
    free: "Fadal {{free}} minn {{total}}",
    memoryElevated: "Ma tantx fadal RAM. Il-Bots jistgħu jimxu iktar bil-mod.",
    memoryCritical: "Ir-RAM kważi mtliet. Hermes jista’ jieqaf sakemm tinħeles ftit.",
    diskElevated: "Ma tantx fadal spazju fuq id-disk.",
    diskCritical:
      "Id-disk kważi mtela. Xogħol ġdid jista’ ma jiġix issejvjat sakemm tbattal ftit spazju.",
    data: "Fejn iżomm id-dejta Hermes",
    dataLine:
      "Hawn Hermes iżomm iċ-chats, il-memorja, ir-rutini u t-tabellun tal-kompiti ta’ dan il-kompjuter.",
    update: "Aġġornamenti ta’ Hermes",
    checking: "Qed jiċċekkja…",
    upToDate: "Aġġornat",
    updateAvailable: "Hemm verżjoni ġdida ta’ Hermes",
    behind_one: "tonqos bidla waħda",
    behind_two: "jonqsu żewġ bidliet",
    behind_few: "jonqsu {{count}} bidliet",
    behind_many: "jonqsu {{count}}-il bidla",
    behind_other: "jonqsu {{count}} bidla",
    updateUnknown: "Bħalissa mhux magħruf jekk hemmx aġġornamenti.",
  },
  workspaces: {
    title: "Spazji tax-xogħol oħra fuq dan is-server",
    refresh: "Aġġorna l-lista tal-ispazji tax-xogħol",
    loadFailed: "Il-lista tal-ispazji tax-xogħol ma llowdjatx. Ipprova aġġornaha.",
    empty: "Dan hu l-uniku spazju tax-xogħol fuq dan is-server.",
    name: "Isem tal-ispazju tax-xogħol il-ġdid",
    hint: "Kull spazju tax-xogħol għandu l-kontijiet, il-Bots u l-fajls tiegħu.",
    invalid: "Daħħal isem ta’ bejn 1 u 80 karattru.",
    create: "Oħloq spazju tax-xogħol",
    making:
      "Dan jista’ jieħu madwar minuta, imbagħad jinfetaħ waħdu. Jekk titlaq minn din il-paġna, it-tħejjija tkompli u tista’ tiftaħ l-ispazju tax-xogħol mis-Settings.",
    steps: {
      hermes: "Postu stess f’Hermes",
      plugin: "Il-konnessjoni bejn Hermes u Helpovi",
      start: "Id-database tiegħu u l-ewwel tnedija",
    },
    createFailed:
      "Mhux ċert jekk inħoloqx l-ispazju tax-xogħol. Ara l-lista qabel terġa’ tipprova.",
    open: "Iftaħ",
    openNamed: "Iftaħ {{name}}",
    openFailed: "L-ispazju tax-xogħol ma nfetaħx. Erġa’ pprova.",
    unavailable: "Mhux disponibbli. Aġġorna l-lista biex terġa’ tiċċekkja.",
  },
  machines: {
    title: "Kompjuters ta’ Hermes",
    primary: "Dan is-server",
    unnamed: "Kompjuter {{id}}",
    add: "Qabbad kompjuter ieħor",
    empty: "Għad m’hemmx kompjuters imqabbdin.",
    refresh: "Aġġorna l-lista tal-kompjuters",
    loadFailed: "Il-kompjuters imqabbdin ma’ dan l-ispazju tax-xogħol ma llowdjawx.",
    state: {
      online: "Online",
      pending: "Għad iridu jsiru l-kontrolli",
      offline: "Offline",
      paused: "Ippawżat",
      unpaired: "Irid jitqabbad",
    },
    pending:
      "Ix-xogħol wieqaf sakemm Helpovi jiċċekkja r-regoli tal-ispazju tax-xogħol, il-baġits, il-plugins u l-aċċess għall-fajls.",
    paused: "Erġa’ kkonnettja biex dan il-kompjuter jerġa’ jasal għall-ispazju tax-xogħol.",
    unpaired: "Oħloq kodiċi tat-tqabbid ġdid biex terġa’ tikkonnettja dan il-kompjuter.",
    address: "Indirizz tal-kompjuter",
    version: "Verżjoni ta’ Hermes",
    identity: "ID tal-installazzjoni ta’ Hermes",
    seen: "L-aħħar konnessjoni",
    never: "Qatt",
    capabilities: "Funzjonijiet irrappurtati",
    pluginFailed: "Il-plugin ta’ Helpovi ma ġiex iċċekkjat.",
    noModules: "L-ebda modulu",
    roster: "Lista tal-Bots",
    busyInput: "Messaġġi waqt li Bot ikun qed jaħdem",
    none: "L-ebda funzjoni rrappurtata",
    name: "Isem tal-kompjuter",
    invalid:
      "Uża bejn 1 u 64 karattru. Tista’ tuża ittri, numri, spazji, punti, underscores, sinjali - u parentesi.",
    create: "Ġib kodiċi tat-tqabbid",
    pairHelp:
      "Iftaħ l-installer tal-app tat-tqabbid fuq il-kompjuter l-ieħor. Daħħal l-indirizz HTTPS tal-ispazju tax-xogħol u dan il-kodiċi, li jaħdem darba biss.",
    expires: "Skadenza tal-kodiċi: {{time}}. Meta tagħlaq din it-tieqa, il-kodiċi jisparixxi.",
    expired: "Il-kodiċi skada. Agħlaq din it-tieqa u ġib kodiċi ġdid.",
    pairFailed: "Il-kodiċi ma ġiex. Ara l-lista tal-kompjuters qabel terġa’ tipprova.",
    rename: "Ibdel l-isem",
    save: "Issejvja l-isem",
    test: "Ipprova l-konnessjoni",
    testing: "Qed tiġi ppruvata l-konnessjoni…",
    testOk: "Il-kompjuter wieġeb.",
    testFailed: "Ma wieġeb ħadd. Ara li l-app tat-tqabbid qed taħdem u erġa’ pprova.",
    disconnect: "Ippawża l-konnessjoni",
    reconnect: "Erġa’ kkonnettja",
    rotate: "Ibdel iċ-ċavetta tat-tqabbid",
    recoveryId: "ID tal-kompjuter għall-irkupru minn backup",
    rotateWarning:
      "Malli toħloq kodiċi, iċ-ċavetta ta’ bħalissa ma tibqax taħdem. Dan il-kompjuter irid jerġa’ jitqabbad qabel ikun jista’ jikkonnettja.",
    revoke: "Irtira l-aċċess",
    revokeWarning:
      "Dan il-kompjuter jitlef għal dejjem l-aċċess għal dan l-ispazju tax-xogħol. Dan ma jistax jitreġġa’ lura. Id-dejta fuq il-kompjuter l-ieħor tibqa’ hemm.",
    saving: "Il-bidliet qed jiġu ssejvjati…",
    failed: "Mhux ċert jekk saritx il-bidla. Aġġorna l-lista tal-kompjuters qabel terġa’ tipprova.",
  },
  maintenanceRisk:
    "Ix-xogħol jista’ jieqaf ukoll fuq: {{names}}. Erġa’ kkonnettja l-kompjuters li huma offline, u agħmel l-aġġornament jew it-tiswija flimkien fuq dawk li jaqsmu l-istess Hermes.",
  unknownMachine: "kompjuter mhux magħruf",
  updates: {
    title: "Aġġornamenti ta’ Helpovi",
    notSetUp:
      "L-aġġornamenti awtomatiċi mhumiex issettjati f’din il-verżjoni. Helpovi ma jfittixx verżjonijiet ġodda waħdu.",
    neverChecked: "Għadu ma sarx kontroll",
    checked: "Aġġornat. L-aħħar kontroll: {{time}}.",
    checkedWaiting: "L-aħħar kontroll: {{time}}",
    check: "Iċċekkja issa",
    checking: "Qed jiċċekkja…",
    checkFailed: "Il-kontroll ma tlestiex. Erġa’ pprova.",
    loadFailed: "L-aġġornamenti ta’ Helpovi ma llowdjawx.",
    problem: {
      unreachable:
        "Fl-aħħar kontroll ma waslet l-ebda risposta. Helpovi jerġa’ jipprova fi żmien madwar siegħa.",
      refused:
        "Fl-aħħar kontroll instabet xi ħaġa li ma ffirmahiex min jagħmel Helpovi. Ma ntużatx, u din il-verżjoni għadha taħdem.",
      tooNew:
        "Hemm verżjoni ġdida li din ma tistax taqra. Ħaddem helpovi update fuq is-server, jew installa l-aħħar verżjoni tal-app tad-desktop.",
      older:
        "Fl-aħħar kontroll instabet verżjoni eqdem minn waħda li kienet diġà dehret. Ma ntużatx.",
    },
    quiet: {
      unreached:
        "Helpovi ilu ġimagħtejn ma jaqbad mal-indirizz tal-aġġornamenti tiegħu, għalhekk jista’ jkun li qed jitlef aġġornamenti tas-sigurtà. Ara l-konnessjoni tal-internet tas-server.",
      old: "Helpovi ilu xhur ma jara xejn ġdid. Jekk taf b’verżjoni iktar ġdida, jista’ jkun li dan is-server mhux qed jilħaqha.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Aġġornament urġenti tas-sigurtà",
      security: "Aġġornament tas-sigurtà",
      ordinary: "Verżjoni ġdida",
    },
    when: "Meta l-Bots tiegħek ilestu dak li qed jagħmlu, jinstalla ruħu wara dan il-ħin: {{from}}. L-iktar tard: {{latest}}.",
    whenQuiet:
      "Meta ħadd ma jkun qed juża Helpovi u l-Bots tiegħek ilestu dak li qed jagħmlu, jinstalla ruħu wara dan il-ħin: {{from}}. L-iktar tard: {{latest}}.",
    postponed: "Pospost sa dan il-ħin: {{from}}. Wara jinstalla ruħu. L-iktar tard: {{latest}}.",
    hold: {
      hermes:
        "Għandu bżonn Hermes {{hermes}} jew iktar ġdid. L-ewwel aġġorna Hermes hawn taħt. Aġġornament ta’ Hermes ma jistax jitreġġa’ lura, għalhekk Helpovi ma jagħmlux waħdu.",
      shared:
        "Helpovi ieħor fuq dan il-kompjuter juża l-istess Hermes, għalhekk l-aġġornament ma jinstallax ruħu. Agħżel ħin tajjeb u installah minn hawn.",
      off: "L-installazzjoni awtomatika mitfija, għalhekk l-aġġornament qed jistenniek.",
      takenBack:
        "Xi ħadd mar lura għall-verżjoni ta’ qabel, għalhekk l-aġġornament ma jinstallax ruħu.",
      failed: "L-installazzjoni falliet diversi drabi, għalhekk Helpovi ma jerġax jipprova waħdu.",
    },
    way: {
      container:
        "Dan Helpovi jaħdem minn image ta’ Docker. Qabel ma taġġornah, agħmel backup u niżżlu jew ikkopjah f’ħażna S3. Imbagħad aġġorna l-image fejn qed tħaddimha.",
      noService:
        "Dan is-server m’għandux servizz fl-isfond, għalhekk ma jistax jirristartja waħdu. Biex tikseb verżjonijiet ġodda, ħaddem helpovi update fuq is-server.",
      development: "Din hija kopja tal-iżvilupp. Il-verżjonijiet ġodda jaslu mal-kodiċi tagħha.",
      workspace:
        "L-ewwel spazju tax-xogħol fuq dan is-server jieħu ħsieb l-aġġornamenti għall-ispazji kollha. Biex tarahom, iftaħ is-settings tiegħu.",
    },
    backUpFirst: "Mur f’Backups",
    notes: "X’jinbidel",
    install: "Installa issa",
    postpone: "Ipposponi b’ġurnata",
    installHint:
      "Waqt l-installazzjoni, Helpovi ma jkunx disponibbli għal minuta jew tnejn. Il-Bots tiegħek ikomplu jaħdmu.",
    failedAction: "Dan ma rnexxiex. Il-paġna issa turi kif inhuma l-affarijiet.",
    running: {
      starting: "Helpovi {{version}} qed jiġi installat. Qed isiru t-tħejjijiet…",
      downloading: "Helpovi {{version}} qed jiġi installat. Qed jinżel…",
      checking: "Helpovi {{version}} qed jiġi installat. Qed jiġi ċċekkjat dak li niżel…",
      installing:
        "Helpovi {{version}} qed jiġi installat. Helpovi mhux se jkun disponibbli għal minuta jew tnejn…",
    },
    lastDone: "Helpovi {{version}} ġie installat: {{time}}.",
    lastFailed: "L-installazzjoni ta’ Helpovi {{version}} falliet: {{time}}. {{why}}",
    why: {
      busy: "Kien għaddej backup jew bidla oħra. Helpovi jerġa’ jipprova.",
      download: "It-tniżżil ma tlestiex.",
      refused: "Dak li niżel ma kienx il-verżjoni ffirmata, għalhekk ma ntużax.",
      hermes: "Hermes hu eqdem milli hemm bżonn.",
      update: "Il-verżjoni ta’ qabel għadha taħdem.",
      interrupted: "L-installazzjoni nqatgħet f’nofsha, u l-verżjoni ta’ qabel għadha taħdem.",
    },
    automatic: "Installa l-aġġornamenti awtomatikament",
    automaticHint:
      "Helpovi jħejji l-verżjonijiet il-ġodda fl-isfond u jaqleb għalihom meta ħadd ma jkun qed jużah. Tirċievi messaġġ qabel u wara aġġornament tas-sigurtà.",
    automaticFailed: "Il-bidla ma saritx. Erġa’ pprova.",
    tell: {
      willTitle: "Helpovi {{version}} isolvi problema ta’ sigurtà",
      willBody:
        "Meta l-Bots tiegħek ilestu dak li qed jagħmlu, jinstalla ruħu wara dan il-ħin: {{from}}. L-iktar tard: {{latest}}. Tista’ tipposponih minn Settings > Server.\n\n{{notes}}",
      newTitle: "Ħareġ Helpovi {{version}}",
      newBody: "Installah minn Settings > Server meta jaqbillek.\n\n{{notes}}",
      needsTitle: "Helpovi {{version}} isolvi problema ta’ sigurtà u għandu bżonnok",
      needs: {
        hermes:
          "Għandu bżonn Hermes {{hermes}} jew iktar ġdid. Aġġornament ta’ Hermes ma jistax jitreġġa’ lura. F’Settings > Server, l-ewwel aġġorna Hermes, imbagħad installa Helpovi.",
        shared:
          "Helpovi ieħor fuq dan il-kompjuter juża l-istess Hermes, għalhekk l-aġġornament ma jinstallax ruħu. Agħżel ħin tajjeb u installah minn Settings > Server.",
        off: "L-installazzjoni awtomatika mitfija. Installah minn Settings > Server.",
        container:
          "Dan Helpovi jaħdem minn image ta’ Docker. L-ewwel agħmel backup f’Settings > Backups u niżżlu. Imbagħad aġġorna l-image fejn qed tħaddimha.",
        noService: "Biex tinstallah, ħaddem helpovi update fuq is-server.",
      },
      doneTitle: "Helpovi {{version}} installat",
      doneBody: "Ħa post il-verżjoni {{from}}. Kollox reġa’ qed jaħdem.",
      failedTitle: "Helpovi {{version}} ma ġiex installat",
      failedBody:
        "Il-verżjoni {{from}} għadha taħdem, u Helpovi ma jerġax jipprova waħdu. F’Settings > Server tara x’ġara.",
      failedAgain:
        "Il-verżjoni {{from}} għadha taħdem. Helpovi jerġa’ jipprova waħdu. F’Settings > Server tara x’ġara.",
      quietTitle: "Jista’ jkun li Helpovi qed jitlef xi aġġornamenti",
      quietBody:
        "Dan is-server ilu żmien twil ma jara avviż ġdid dwar l-aġġornamenti. F’Settings > Server tara għaliex.",
    },
  },
  hermesCheck: {
    works: "Iċċekkjat: messaġġ u rutina jaħdmu",
    chats: "Iċċekkjat: rutina taħdem, messaġġ le",
    routines: "Iċċekkjat: messaġġ jaħdem, rutina le",
    chatsAndRoutines: "Iċċekkjat: la messaġġ u lanqas rutina ma jaħdmu",
    waiting: "Dalwaqt jiġu ppruvati messaġġ u rutina",
    running: "Qed jiġu ppruvati messaġġ u rutina…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}, iċċekkjat: {{when}}",
    messageSaid: "Dak li qal Hermes dwar il-messaġġ: {{reason}}",
    routineSaid: "Dak li qal Hermes dwar ir-rutina: {{reason}}",
    next: "Ix-xogħol li dan iwaqqaf jistenna. F’Għalik tista’ terġa’ tiċċekkja.",
    cost: "Wara kull aġġornament ta’ Hermes il-Bot prinċipali tiegħek jirċievi messaġġ qasir u jħaddem rutina li ma tibgħat xejn. Kull waħda tiswa risposta żgħira.",
  },
  hermesUpdate: {
    start: "Aġġorna",
    startUntested: "Aġġorna xorta waħda",
    untested: "Ħareġ Hermes {{version}}, imma għadu ma ġiex ittestjat ma’ dan Helpovi",
    untestedAny: "Ħareġ Hermes ġdid, imma għadu ma ġiex ittestjat ma’ dan Helpovi",
    untestedHint:
      "Il-verżjoni ttestjata tasal b’aġġornament ta’ Helpovi. Jekk taġġorna Hermes issa, xi partijiet ta’ Helpovi jistgħu ma jibqgħux jaħdmu, u Helpovi ma jistax jieħu Hermes lura.",
    ahead: "Hermes {{version}} hu iktar ġdid minn dak li ġie ttestjat ma’ dan Helpovi",
    aheadFine:
      "Dak kollu li Helpovi jitlob minn Hermes għadu hemm. Bidla fl-imġiba ta’ Hermes ma tidhirx hawn.",
    aheadUnknown: "Helpovi ma setax jiċċekkja jekk dak kollu li jitlob minn Hermes għadux hemm.",
    aheadAffected:
      "Dawn il-partijiet jistgħu ma jaħdmux sakemm jiġi aġġornat Helpovi: {{parts}}. Hermes m’għadux joffri xi ħaġa li jużaw.",
    part: {
      connection: "konnessjoni ma’ Hermes",
      plugin: "plugin ta’ Helpovi f’Hermes",
      chat: "chat",
      bots: "Bots",
      groups: "gruppi",
      models: "mudelli u kontijiet",
      connections: "konnessjonijiet",
      passwords: "passwords u ċwievet",
      abilities: "kapaċitajiet",
      tasks: "kompiti",
      routines: "rutini",
      memory: "memorja",
      files: "fajls",
      messaging: "apps tal-messaġġi",
      computer: "kompjuter tal-Bots",
      voice: "vuċi",
      apps: "apps",
      settings: "settings tas-server",
    },
    starting: "L-aġġornament se jibda…",
    waiting: "Qed jistenna li jintemm ix-xogħol ta’ {{names}}. Sadanittant Hermes ma jibdel xejn.",
    waitingAnyone:
      "Qed jistenna li jintemm ix-xogħol li għaddej. Sadanittant Hermes ma jibdel xejn.",
    waitLeft_one:
      "Jekk ix-xogħol idum iktar minn minuta, l-aġġornament jieqaf mingħajr ma jibdel xejn.",
    waitLeft_two:
      "Jekk ix-xogħol idum iktar minn żewġ minuti, l-aġġornament jieqaf mingħajr ma jibdel xejn.",
    waitLeft_few:
      "Jekk ix-xogħol idum iktar minn {{count}} minuti, l-aġġornament jieqaf mingħajr ma jibdel xejn.",
    waitLeft_many:
      "Jekk ix-xogħol idum iktar minn {{count}}-il minuta, l-aġġornament jieqaf mingħajr ma jibdel xejn.",
    waitLeft_other:
      "Jekk ix-xogħol idum iktar minn {{count}} minuta, l-aġġornament jieqaf mingħajr ma jibdel xejn.",
    stopWork: "Waqqfilhom xogħolhom u aġġorna issa",
    cancel: "Ikkanċella l-aġġornament",
    cancelling: "L-aġġornament qed jiġi kkanċellat…",
    updating: "Hermes qed jiġi aġġornat…",
    fitting: "Hermes ġie aġġornat. Helpovi qed jitlesta biex jużah…",
    steps: "Il-passi ta’ Hermes",
    passed: "Din l-għażla m’għadhiex disponibbli.",
    restarting: "Hermes il-ġdid daħal. Helpovi qed jirristartja biex jużah…",
    restartingVersion: "Hermes {{version}} daħal. Helpovi qed jirristartja biex jużah…",
    done: "Hermes il-ġdid lest, u l-Bots tiegħek reġgħu qed jirrispondu.",
    doneVersion: "Hermes {{version}} lest, u l-Bots tiegħek reġgħu qed jirrispondu.",
    note: "Hermes ħallielek ħaġa waħda x’tagħmel:",
    notReached:
      "Hermes ġie aġġornat, imma Helpovi għadu ma jistax jilħqu. Sewwi l-konnessjoni biex jerġa’ jaħdem.",
    failed: "L-aġġornament ma tlestiex. Jekk xi Bot ma jirrispondix, sewwi l-konnessjoni.",
    refused: "Hermes ma bediex l-aġġornament.",
    lost: "Helpovi m’għadux jaf fejn wasal l-aġġornament. Erġa’ ċċekkja ftit ieħor, u sewwi l-konnessjoni jekk xi Bot ma jirrispondix.",
    cancelled: "L-aġġornament ġie kkanċellat. Ma nbidel xejn.",
    notInstalled:
      "Dan is-server mhux qed jaħdem minn installazzjoni li Helpovi jista’ jaġġorna, għalhekk Hermes jiġi aġġornat minn fejn ġie installat.",
    elsewhere:
      "Dan Hermes jiġi aġġornat ma’ dak li jħaddmu, bħall-image tal-container tiegħu, mhux minn hawn.",
    hermesSays: "Messaġġ minn Hermes",
  },
  whatsNew: {
    title: "X’hemm ġdid",
    heading: "X’hemm ġdid f’Helpovi {{version}}",
    intro: "Helpovi ġie aġġornat. Ara x’ġab miegħu.",
    row: "X’hemm ġdid",
    rowHint: "X’ġabet din il-verżjoni ta’ Helpovi",
    done: "Fhimt",
    open: "Iftaħ",
    notes: {
      restingFaces: {
        title: "Inqas xogħol għall-mowbajl tiegħek",
        body: "Wiċċ Bot issa jistrieħ meta ma jkun qed jiġri xejn, u għalhekk l-app tal-mowbajl taħdem inqas waqt li chat tkun miftuħa.",
      },
      appLockTime: {
        title: "Agħżel meta tissakkar l-app tal-mowbajl",
        body: "Meta l-app tkun issettjata li tissakkar, ħarsa qasira lejn app oħra ma titolbokx aktar turi min int. Int tagħżel kemm tista’ ddum barra.",
      },
      accessAtHome: {
        title: "L-aċċess mill-bogħod jinbidel b’mod aktar sigur",
        body: "Issa jinbidel biss fuq il-kompjuter li jaħdem fuqu Helpovi, biex ħadd ma jaqta’ l-mowbajl tiegħu stess bi żball.",
      },
      quietUpdates: {
        title: "L-aġġornamenti jinstallaw ruħhom",
        body: "Issa l-verżjonijiet il-ġodda jidħlu meta ħadd ma jkun qed juża Helpovi u l-ebda Bot ma jkun qed jaħdem, mingħajr passi x’issegwi. Wieħed mis-sidien jista’ jitfi dan.",
      },
      worksLocally: {
        title: "Bla interruzzjoni fuq il-kompjuter ta’ Helpovi",
        body: "Hemmhekk l-app tad-desktop m’għadhiex teħtieġ il-konnessjoni ta’ barra. Fil-browser tista’ tiftaħ l-istess paġna mingħajrha, b’għafsa waħda.",
      },
      everyDevice: {
        title: "In-notifiki jaslu fuq l-apparati kollha tiegħek",
        body: "Il-mowbajl, il-browsers u l-app tad-desktop issa jirċievu l-istess aħbarijiet flimkien, u notifika li ma setgħetx tasal terġa’ tintbagħat.",
      },
      findSettings: {
        title: "Sib kwalunkwe setting",
        body: "Is-settings huma fi tliet gruppi, u t-tiftixa ta’ fuqhom tiftaħ dak li qed tfittex, eżatt f’postu.",
      },
      keptForms: {
        title: "Dak li bdejt tikteb jibqa’ hemm",
        body: "Agħlaq kompitu ġdid, rutina jew kumment f’nofsu, u ssibu hemm meta terġa’ lura, sakemm l-app tibqa’ miftuħa.",
      },
      openSource: {
        title: "Helpovi issa open source",
        body: "Il-liċenzja tiegħu issa hija Apache 2.0, għalhekk tista’ tużah, tibdlu u tixxerjah, anke għan-negozju tiegħek.",
      },
      remoteBack: {
        title: "L-aċċess mill-bogħod jerġa’ lura waħdu",
        body: "Jekk tieqaf il-konnessjoni li tiftaħ Helpovi minn postijiet oħra, terġa’ tibda waħedha. It-tiswija ġġibha lura wkoll.",
      },
      assistantsDoAll: {
        title: "L-assistent tal-AI tiegħek jista’ jagħmel dak kollu li tista’ int",
        body: "ChatGPT, Claude u assistenti oħra li tqabbad issa jafu kif isir ix-xogħol hawn u jistgħu jagħmlu dak li tista’ tagħmel int, inklużi l-fajls u s-settings.",
      },
      loginsFile: {
        title: "Żid ħafna logins f’daqqa",
        body: "Esporta l-passwords mill-browser tiegħek u agħżel il-fajl fil-paġna Passwords ta’ Bot. Int tagħżel liema logins jieħu l-Bot.",
      },
      fasterChat: {
        title: "Iktar malajr fiċ-chat",
        body: "Wieġeb il-mistoqsija ta’ Bot bin-numru tagħha, ġib lura l-messaġġi tiegħek ta’ qabel bil-vleġġa ’l fuq, u ikteb “ieqaf” biex twaqqaf risposta.",
      },
      lastDay: {
        title: "Ir-rutini jistgħu jintemmu waħedhom",
        body: "Iffissa l-aħħar jum ta’ rutina, u warajh tieqaf.",
      },
      safeReturn: {
        title: "Il-backups il-qodma jaħdmu, u tmur lura b’iktar sigurtà",
        body: "Helpovi issa jirkupra backups li saru b’verżjoni ta’ qabel, u meta tmur lura għall-verżjoni ta’ qabel tista’ ġġib lura wkoll id-dejta ssejvjata tiegħek.",
      },
      updateReady: {
        title: "L-aġġornamenti jitħejjew fl-isfond",
        body: "Mill-aġġornament li jmiss ’il quddiem, Helpovi jniżżel u jiċċekkja l-verżjoni l-ġdida qabel ma tinstallaha, u hekk tistenna inqas.",
      },
      ownModel: {
        title: "Il-Bot prinċipali tiegħek iżomm il-mudell tiegħu",
        body: "Meta tagħżel mudell għall-Bot prinċipali tiegħek, jibqa’ b’dak, anke jekk tibdel il-mudell default tal-Bots l-oħra.",
      },
      saferConnections: {
        title: "Ingħalqet vulnerabbiltà fis-sigurtà",
        body: "Xi ħadd fuq l-internet kien ikun jista’ jwaqqaf lil Helpovi milli jaħdem. Din il-verżjoni tagħlaq dik il-vulnerabbiltà, u m’għandek bżonn tagħmel xejn.",
      },
      oneYes: {
        title: "Iva waħda għax-xogħol kollu",
        body: "B’aċċess sħiħ għall-ispazju tax-xogħol, il-Bots jibagħtu messaġġi, jibdlu rekords u jixtru sal-limitu tiegħek bla ma jerġgħu jistaqsu. Tagħtih darba fil-Politika operattiva.",
      },
      findsAndSettles: {
        title: "Il-Bot prinċipali jieħu ħsieb dak li jsib",
        body: "B’aċċess sħiħ iħares lejn il-kontijiet konnessi tiegħek tliet darbiet kuljum, isolvi dak li hemm x’isir u jgħidlek fiċ-chat tiegħek.",
      },
      untilDone: {
        title: "Il-Bots ikomplu sakemm ix-xogħol ikun lest",
        body: "F’xogħol b’diversi passi, Bot ikompli waħdu sakemm ikun lest kollox. M’għadx għandek bżonn tikteb “kompli”.",
      },
      wholeLists: {
        title: "Listi twal f’daqqa",
        body: "Bot jista’ jirrispondi, jibdel jew jikteb xi ħaġa għal kull ringiela ta’ lista twila, u l-ebda ringiela ma jagħmilha darbtejn.",
      },
      outsideAssistants: {
        title: "Uża Helpovi minn ChatGPT jew Claude",
        body: "Qabbad assistent tal-AI li diġà tuża. Jaħdem hawn bid-drittijiet tiegħek, u tista’ tiskonnettjah meta trid.",
      },
      freshChat: {
        title: "Ibda chat mill-ġdid",
        body: "Ikteb /new biex tħalli warajk il-messaġġi ta’ qabel. Xorta tista’ taqrahom, u l-Bot iżomm il-memorja, ir-regoli u l-ħiliet tiegħu.",
      },
      workspaceComputers: {
        title: "Il-Bots jaħdmu biss fuq il-kompjuters tal-ispazju tax-xogħol",
        body: "Għandhom użu sħiħ tal-kompjuters li fuqhom jaħdem Helpovi, u qatt ma jaħdmu fuq il-mowbajl jew il-kompjuter tiegħek. Int tużahom biex tikteb u tara r-riżultati.",
      },
      mainBotEquips: {
        title: "Il-Bot prinċipali tiegħek jgħammar lill-Bots l-oħra",
        body: "Jagħtihom l-għodda u l-permessi li jeħtieġ xogħolhom bla ma jistaqsik, u jgħidlek wara. Biex tiddeċiedi int, baxxi l-livell tal-Bot prinċipali fil-paġna tiegħu.",
      },
      botPlugins: {
        title: "Sib plugins għall-Bots tiegħek",
        body: "Fittex għodod ġodda f’paġna waħda u agħtihom lil kull Bot jew biss lil dawk li tagħżel.",
      },
      routineSkill: {
        title: "Ir-rutini jsegwu passi miktuba",
        body: "Bot jista’ jniżżel kif jsir u jiġi ċċekkjat xogħol li jirrepeti ruħu. Kull tħaddima ssegwih, u r-riżultat jiġi ċċekkjat skontu.",
      },
      workAsApp: {
        title: "App għal xogħol li jibqa’ għaddej",
        body: "Għal ordnijiet, prodotti jew klijenti li jsegwi għal ġimgħat, Bot jista’ jibni app li żżomm il-kronoloġija. Għall-bidu taraha int biss.",
      },
      betterWay: {
        title: "Il-Bots jintebħu meta jduru f’ċirku",
        body: "F’biċċa xogħol twila, Bot jieqaf jistaqsi lilu nnifsu jekk hemmx mod aħjar.",
      },
      shorterRules: {
        title: "Ir-regoli jibqgħu qosra",
        body: "Meta l-memorja tkun mixgħula, il-Bot tal-memorja jqassar ir-regoli komuni billejl. Il-kronoloġija tal-bidliet iżżomm kull test ta’ qabel.",
      },
      newName: {
        title: "Novogent issa jismu Helpovi",
        body: "Inbidel biss l-isem. Il-Bots, iċ-chats, il-fajls u s-settings tiegħek huma l-istess. Fuq il-mowbajl, installa l-app ta’ Helpovi u erġa’ idħol.",
      },
      botsAfterRestart: {
        title: "Il-Bots jerġgħu lura wara restart",
        body: "Restart jew aġġornament tas-sistema tal-kompjuter seta’ jħalli lill-Bots kollha barra mill-firxa. Il-Bots tiegħek issa jibqgħu konnessi.",
      },
      nextStep: {
        title: "Għan li jibqa’ lura jikseb il-pass li jmiss",
        body: "Il-Bot responsabbli għall-għan ifittex xogħol li jmexxih, jew jistaqsik. Tista’ tieħu għan f’idejk f’kull ħin.",
      },
      secondLook: {
        title: "Xogħol importanti jieħu ħarsa oħra",
        body: "Bot ieħor jiċċekkja ċ-ċifri li n-nies jaġixxu fuqhom u l-emails li joħorġu mill-kumpanija qabel ma jitlesta l-kompitu. Tista’ tneħħi ċ-ċekk minn kompitu.",
      },
      leftToBot: {
        title: "Tibqax twieġeb l-istess mistoqsija",
        body: "Wara ħames iva sempliċi għal tip wieħed ta’ mistoqsija, Għalik joffri li tħalliha f’idejn il-Bot għal 90 ġurnata.",
      },
      undoInChat: {
        title: "Reġġa’ lura bidla f’fajl fiċ-chat",
        body: "Reġġa’ lura issa qiegħda ħdejn ir-risposta li biddlet fajl jew paġna.",
      },
      asksLess: {
        title: "Ara jekk il-Bots jistaqsukx inqas",
        body: "Ġimgħa b’ġimgħa, ara kemm mistoqsijiet staqsa Bot u kemm mix-xogħol tiegħu ntbagħat lura.",
      },
      phoneCatchesUp: {
        title: "L-app tal-mowbajl tagħmel iktar",
        body: "Mill-mowbajl tiegħek ippjana karti, ibda rutini b’avvenimenti, immaniġġja n-nies, l-emails u l-memorja, u ikkummenta fuq il-fajls.",
      },
      ownersRead: {
        title: "Is-sidien jistgħu jaqraw kull chat",
        body: "Sid jista’ jiftaħ dak li n-nies jiktbu mal-Bots u fil-gruppi, u jaqrah biss. Il-membri xorta jaraw biss iċ-chats tagħhom u dawk ikkondiviżi magħhom.",
      },
      quietTopics: {
        title: "Is-suġġetti kwieti jmorru waħedhom fl-arkivju",
        body: "Suġġett li ħadd ma kiteb fih għal 30 ġurnata jmur fl-arkivju. Is-suġġetti ppinnjati u dawk b’xogħol miftuħ jibqgħu. Ikteb f’wieħed arkivjat u jerġa’ lura.",
      },
      botMail: {
        title: "Għaddi emails lil Bot",
        body: "Wieħed mis-sidien jikkonnettja kaxxa tal-email ma’ Bot fil-paġna tal-Bot. Imbagħad għaddilu dak li għandu jaħdem fuqu. Ikkonferma darba l-indirizzi li tikteb minnhom.",
      },
      meetingNotes: {
        title: "Ħalli Bot jieħu n-noti f’telefonata",
        body: "Ibgħat Bot f’telefonata fuq Google Meet mill-paġna tiegħu. Wara taqra s-sommarju u d-deċiżjonijiet, u tpoġġi l-kompiti fuq it-tabellun.",
      },
      fileVersions: {
        title: "Erġa’ lura għal verżjoni ta’ qabel ta’ fajl",
        body: "Meta Bot jerġa’ jgħaddi fajl, il-verżjonijiet ta’ qabel jibqgħu. Iftaħ il-fajl biex tqabbilhom jew iġġib waħda lura.",
      },
      mailStyle: {
        title: "Il-Bots jistgħu jiktbu emails bħalek",
        body: "Agħżel emails li bgħatt, u l-Bots tiegħek jitgħallmu kif issellem, twieġeb u tagħlaq. Tiddeċiedi int x’iżommu.",
      },
      nameThings: {
        title: "Semmi suġġett, kompitu jew fajl b’@",
        body: "Ikteb @ fiċ-chat ta’ Bot u agħżel dak li trid tgħid. Il-Bot imbagħad jaqra dak eżatt.",
      },
      decideAlone: {
        title: "Agħżel kemm jiddeċiedu waħedhom il-Bots",
        body: "Iffissa Iggwidat, Standard jew Indipendenti għall-kumpanija kollha, għal tim jew għal Bot wieħed. Il-messaġġi ta’ Bot Iggwidat lil nies minn barra jistennewk bħala abbozzi.",
      },
      sendsOutside: {
        title: "Issa l-Bots jibagħtu lil nies minn barra",
        body: "Meta wara x-xogħol ikun hemm xi ħadd tal-kumpanija, il-messaġġ ta’ Bot joħroġ u jitniżżel f’Deċiżjonijiet. Xogħol li beda b’messaġġ minn barra għadu jistenna bħala abbozz. Wieħed mis-sidien jista’ jżomm kull messaġġ f’Politika operattiva.",
      },
      peopleRights: {
        title: "Agħti lin-nies eżatt dak li għandhom bżonn",
        body: "Is-sidien jilħqu kull Bot. Membru jista’ jingħata permess joħloq Bots, juża l-folder tax-xogħol, jiffissa baġits jew jistieden nies, kull wieħed għalih.",
      },
      freshData: {
        title: "Dejta antika ma tibqax tgħaddi inosservata",
        body: "Niżżel id-dejta li tiddependi fuqha l-kumpanija tiegħek, il-Bot li jżommha u kemm tista’ tiqdiem. Meta tiqdiem wisq, dak il-Bot jingħata kompitu biex jaġġornaha.",
      },
      routineChecked: {
        title: "Bot jista’ jiċċekkja r-riżultati ta’ rutina",
        body: "Agħżel Bot li jaqra kull riżultat ta’ rutina u jitlob il-korrezzjonijiet. Wara żewġ korrezzjonijiet tiddeċiedi persuna. Rutina li tfalli tingħata lill-Bot ta’ fuq.",
      },
      signInCode: {
        title: "Kodiċi wara l-password",
        body: "Żid authenticator app f’Dħul u sigurtà. Imbagħad, meta tidħol bil-password, tintalab ukoll il-kodiċi tagħha.",
      },
      ownLayout: {
        title: "Irranġa ċ-chat kif trid int",
        body: "Aħbi ż-żewġ pannelli tal-ġenb, ippinnja chats fuq nett tal-lista u agħżel kemm ikunu wiesgħa l-messaġġi. L-apparati l-oħra tiegħek jagħmlu l-istess.",
      },
      menuBarPanel: {
        title: "Il-Bots tiegħek fil-menu bar tal-Mac",
        body: "L-ikona tal-app tad-desktop fil-menu bar tiftaħ pannell bl-ispazji tax-xogħol tiegħek, il-Bots tagħhom u chat malajr.",
      },
      makingBot: {
        title: "Ara Bot ġdid jitlesta",
        body: "Waqt li Hermes jissettja Bot ġdid, il-paġna tiegħu turi kull pass kif jitlesta. Tista’ titlaq, u l-Bot xorta jinħoloq.",
      },
      languageLook: {
        title: "Il-lingwa u d-dehra tiegħek mill-bidu",
        body: "Min jidħol għall-ewwel darba jagħżel mal-ewwel il-lingwa u d-dehra tal-apparat tiegħu. Il-lingwa tibda bħal dik tal-apparat, inkella bl-Ingliż.",
      },
      securityUpdates: {
        title: "L-aġġornamenti tas-sigurtà jinstallaw ruħhom",
        body: "Helpovi issa jinstalla waħdu l-aġġornamenti tas-sigurtà tiegħu u jgħarraf lil sid l-ispazju tax-xogħol. Fejn ma jistax, pereżempju f’Docker, is-sid jara avviż li jgħidlu x’għandu jagħmel. Is-sid jista’ jitfi l-installazzjoni awtomatika minn Settings > Server.",
      },
      botsCall: {
        title: "Il-Bots jistgħu jċemplulek",
        body: "Bot jista’ jċempillek f’Helpovi meta tkun tlabtu jew meta jkun hemm xi ħaġa importanti. Int tagħżel liema Bots jistgħu jċemplulek, u meta.",
      },
      setupInChat: {
        title: "Issettja Helpovi billi titkellem ma’ Bot",
        body: "Il-Bot prinċipali jiggwida lis-sid fl-issettjar pass wara pass fiċ-chat, u malli jingħata l-OK jagħmel il-biċċa l-kbira tax-xogħol waħdu.",
      },
      designedCards: {
        title: "Karti isbaħ mill-Bots tiegħek",
        body: "Dak li jpinġi Bot f’risposta issa joqgħod fuq karta bi spazju fit-truf, bil-fonts u l-ikoni tagħha. Il-Bots jibdew minn ħmistax-il disinn lest, u jsiru jafu meta kitba kienet diffiċli tinqara jew ħarġet barra mill-karta.",
      },
      cardsEverywhere: {
        title: "Il-karti ma jistennew xejn minn barra",
        body: "Karta li jpinġi Bot ma tistenniex iktar fonts jew stili minn sit ieħor, u tidher ukoll meta tiftaħ Helpovi minn indirizz mingħajr https.",
      },
      repliesStay: {
        title: "Ir-risposti jibqgħu f’posthom",
        body: "Risposta, jew paġna li ftaħt minnha fuq l-iskrin kollu, ma tingħalaqx u ma tisparixxix iktar għal mument meta tibda warajha r-risposta li jmiss tal-Bot.",
      },
      onAMac: {
        title: "Ittestjat fuq Mac",
        body: "Helpovi issa ħadem fuq Mac b’Apple silicon: l-app tad-desktop, is-server fl-isfond, l-aġġornamenti tiegħu u Cloudflare Tunnel.",
      },
      pullToRefresh: {
        title: "Iġbed ’l isfel biex taġġorna fuq il-mowbajl",
        body: "Fl-app miżjuda mal-iskrin prinċipali tal-mowbajl, iġbed ’l isfel minn fuq nett ta’ paġna biex terġa’ tillowdja bl-aħħar verżjoni.",
      },
      pagesAfterUpdate: {
        title: "Il-paġni jinfetħu wara aġġornament",
        body: "Paġna li baqgħet miftuħa minn qabel aġġornament tillowdja l-verżjoni l-ġdida waħedha, minflok teħel fuq żball.",
      },
      memoryCap: {
        title: "Il-memorja taħdem ma’ iktar mudelli",
        body: "Il-memorja issa titlob ir-risposta minn kull mudell kif jistennieha hu, u hekk mudelli bħal DeepSeek jistgħu jiġbru x’jgħallmu l-konversazzjonijiet.",
      },
      notePlaces: {
        title: "In-notifiki jiftħu fil-post tagħhom",
        body: "Risposta ta’ Bot tiftaħ iċ-chat f’dik ir-risposta, anki fl-app miżjuda mal-iskrin prinċipali tal-mowbajl. Talba biex tieħu l-kontroll ta’ kompjuter tiftaħ dik it-talba.",
      },
      memoryFormat: {
        title: "Il-memorja titgħallem b’iktar mudelli",
        body: "Mudell tal-memorja li jirrifjuta l-format li titlob il-memorja issa jirrispondi mingħajru, u hekk il-memorja żżomm x’jgħallmu l-konversazzjonijiet.",
      },
      liveChat: {
        title: "Risposti li ssegwi waqt li jinkitbu",
        body: "Risposta tidher hekk kif jiktibha l-Bot, anki fuq il-mowbajl. Messaġġ editjat jidher mill-ewwel, u l-kliem fil-passi ta’ Bot jista’ jiġi kkupjat.",
      },
      pauseAll: {
        title: "Ippawża kollox",
        body: "Buttuna waħda żżomm il-Bots kollha: ir-rutini u x-xogħol ġdid jistennew sakemm xi ħadd ikompli, u x-xogħol li diġà għaddej jitlesta.",
      },
      forYou: {
        title: "Għalik issa hi lista",
        body: "Dak li qed jistenniek qiegħed f’lista waħda, l-iktar ġdid l-ewwel. Kull ħaġa tinfetaħ ħdejha, twieġeb hemm stess, u tista’ treġġa’ lura.",
      },
      views: {
        title: "Veduti għad-dejta ta’ Bot",
        body: "Il-Bots jistgħu jerġgħu jużaw veduta ssejvjata biex juru r-riżultati fir-risposti. Iftaħ Veduti biex tara jew tneħħi l-veduti tal-ispazju tax-xogħol.",
      },
      calls: {
        title: "Telefonati li jisimgħuk dak il-ħin stess",
        body: "Fit-telefonata, il-Bot jismagħk waqt li titkellem, jirrispondi bil-lingwa tiegħek u jibda jitkellem waqt li l-awdjo jkun għadu qed isir.",
      },
      planBudget: {
        title: "Kemm fadal minn pjan",
        body: "Għal Bot li jaħdem fuq pjan, il-paġna Baġit turi kemm fadal minn dak il-pjan.",
      },
      restoreBackup: {
        title: "Irkupra backup mill-app",
        body: "Int jew Bot tistgħu tirkupraw l-ispazju tax-xogħol minn backup fil-paġna Backups.",
      },
      usageHistory: {
        title: "Kronoloġija tal-użu",
        body: "Kemm sewew il-Bots u t-tokens li użaw, skont is-servizz, il-mudell u l-Bot, fuq 7 ġranet, 30 jew 90 ġurnata.",
      },
      pageLinks: {
        title: "Links għall-paġna t-tajba",
        body: "Meta Bot jibagħtek għal xi ħaġa fis-settings, il-link tiegħu jiftaħ dik il-paġna fl-app, u jidher bħala karta meta jkun waħdu.",
      },
      reviews: {
        title: "Irrevedi l-għażliet ta’ Bot waħda waħda",
        body: "Approva, ibdel b’nota jew aqbeż kull għażla li Bot jitolbok tirrevedi, u mbagħad ibgħathom flimkien.",
      },
      tasksLine: {
        title: "Il-kompiti miftuħa ta’ Bot fuq iċ-chat",
        body: "Linja fuq il-kaxxa tal-messaġġ turi x’għad fadallu jagħmel il-Bot, u kull kompitu jinfetaħ minnha.",
      },
      learning: {
        title: "Agħżel kif jitgħallem Bot",
        body: "Fil-paġna tal-memorja ta’ Bot, ixgħel jew itfi t-tagħlim waħdu, jew ħallih jistaqsi qabel iżomm xi ħaġa.",
      },
      filePanel: {
        title: "Il-fajls jinfetħu ħdejn iċ-chat",
        body: "Fajl li jgħaddilek Bot jinfetaħ fil-pannell tal-ġenb, biex taqrah mingħajr ma titlaq mill-konversazzjoni.",
      },
    },
  },
  about: {
    title: "Dwar",
    versionRow: "Verżjoni",
    hermes: "Hermes",
    connection: "Konnessjoni",
    connected: "Konness",
    notConnected: "Mhux konness",
    chats: "Fejn jinżammu ċ-chats tiegħek",
    chatsLine: "F’Hermes fuq dan is-server.",
    license: "Liċenzja",
    licenseLine: "Apache License 2.0. Helpovi huwa b’xejn u b’sors miftuħ, għall-kumpaniji wkoll.",
    diagnostics: "Niżżel fajl dijanjostiku",
    diagnosticsPreparing: "Qed jitlesta…",
    diagnosticsFooter:
      "Verżjonijiet u settings għas-support. Iċ-ċwievet jidhru biss bħala ssettjati jew le, u ma fihx messaġġi, memorja jew fajls. Ma jintbagħat xejn imkien.",
    diagnosticsFailed: "Il-fajl dijanjostiku ma tlestiex. Erġa’ pprova.",
  },
};
