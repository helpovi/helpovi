import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Dħalt bħala {{name}}",
    workspaces: "L-ispazji tax-xogħol tiegħek",
    remove: "Neħħi minn dan il-mowbajl",
    connected: "{{host}} hu Novogent.",
    offline: "{{host}} ma rrispondiex. Ara l-konnessjoni tiegħek, jew jekk is-server hux mixgħul.",
    serverTooOld: {
      title: "Dan l-ispazju tax-xogħol għandu bżonn aġġornament",
      body: "{{host}} iħaddem Novogent eqdem minn dak li taħdem miegħu din l-app. Is-sid jista’ jaġġornah fuq il-web, f’Settings > Server.",
    },
    appTooOld: {
      title: "Din l-app għandha bżonn aġġornament",
      reopen:
        "{{host}} iħaddem Novogent iktar ġdid u għandu l-aġġornament. Agħlaq l-app u erġa’ iftaħha.",
      install:
        "{{host}} iħaddem Novogent iktar ġdid minn dak li taħdem miegħu din l-app. Installa l-iktar app ġdida, imbagħad erġa’ iftaħha.",
    },
  },
  signIn: {
    title: "Idħol f’{{host}}",
    waiting: "Idħol hemm u approva dan il-kodiċi. L-app tidħol waħedha.",
    wrongPassword: "L-email jew il-password mhumiex tajbin.",
    tooMany: "Wisq tentattivi. Stenna minuta u erġa’ pprova.",
    denied: "Id-dħul ġie rrifjutat fil-browser.",
    expired: "Il-kodiċi skada qabel ma ġie approvat. Erġa’ pprova.",
    failed: "Id-dħul ma rnexxiex. Ara l-konnessjoni u erġa’ pprova.",
  },
  pair: {
    scan: "Skennja kodiċi",
    where: "Fuq kompjuter fejn diġà dħalt fil-kont, iftaħ Settings > Dħul u sigurtà, u uri kodiċi.",
    body: "Kompli biss jekk għadek kemm skennjajt kodiċi minn Novogent tiegħek.",
    noCamera:
      "L-app ma tistax tuża l-kamera. Ħalliha fis-settings tal-mowbajl, jew daħħal l-indirizz.",
    unreachable:
      "{{host}} ma rrispondiex. Ara li l-mowbajl tiegħek hu online u jista’ jaqbad miegħu.",
    used: "Dan il-kodiċi skada jew diġà ntuża. Uri wieħed ġdid u skennjah.",
    other:
      "Dan il-kodiċi hu għal kont ieħor f’{{host}}. Biex tibdel il-kont fuq dan il-mowbajl, l-ewwel oħroġ minn hemm.",
    failed: "Id-dħul ma rnexxiex. Erġa’ pprova.",
  },
  lock: {
    title: "App imsakkra",
    body: "L-app titlob wiċċek, il-marka ta’ subgħajk jew il-passcode meta terġa’ lura għaliha, u l-kontenut tagħha ma jidhirx meta taqleb bejn l-apps.",
    bodyAndroid:
      "L-app titlob wiċċek, il-marka ta’ subgħajk jew il-lock tal-iskrin meta terġa’ lura għaliha. Il-kontenut tagħha ma jidhirx meta taqleb bejn l-apps, u l-iscreenshots tal-app huma mitfijin.",
    noPasscode: "L-ewwel iffissa lock tal-iskrin fis-settings tal-mowbajl.",
    locked: "Novogent imsakkar",
    unlock: "Iftaħ",
    ask: "Iftaħ Novogent",
  },
  files: {
    from: "Minn fejn?",
    library: "Ritratti u vidjows",
    camera: "Ħu ritratt",
    documents: "Fajls",
    paste: "Ippejstja stampa",
    noPicture: "M’hemmx stampa fil-clipboard.",
    noCamera: "L-app ma tistax tuża l-kamera. Ħalliha fis-settings tal-mowbajl.",
    notRead: "Dak il-fajl ma nqarax. Erġa’ pprova.",
    sending: "{{percent}}%",
    share: "Issejvja jew ixxerja",
    shareNamed: "Issejvja jew ixxerja {{name}}",
    openElsewhere: "Iftaħ f’app oħra",
    noApp: "L-ebda app fuq dan il-mowbajl ma tiftaħ {{name}}.",
    refused: "M’għandekx permess tiftaħ dan il-fajl.",
    options: "Iffiltra u ssortja",
    seek: "Pożizzjoni f’{{name}}",
    zoom: "Iftaħ b’żewġt iswaba’ jew agħfas darbtejn biex tara mill-qrib.",
  },
  push: {
    blocked:
      "Il-mowbajl tiegħek jimblokka n-notifiki ta’ Novogent. Ħallihom fis-settings tal-mowbajl, imbagħad ixgħel dan.",
    noPush:
      "Dan il-mowbajl ma rnexxilux jirreġistra għan-notifiki ma’ Google Play. Erġa’ pprova iktar tard.",
    general: "Għandek aħbarijiet. Iftaħ Novogent biex tarahom.",
    sending: "Qed tintbagħat ir-risposta tiegħek",
    failed: "Ir-risposta tiegħek ma waslitx. Iftaħ Novogent biex twieġeb.",
    gone: "Dak li kienet dwaru din in-notifika m’għadux hawn.",
    channel: {
      requests: "Talbiet u deċiżjonijiet",
      messages: "Messaġġi",
      calls: "Telefonati mitlufa",
      routines: "Rutini",
      company: "Xogħol u baġit",
    },
  },
  progress: {
    channel: "Bots qed jaħdmu",
    stopping: "Qed jieqaf",
    failed: "Ma waqafx. Iftaħ Novogent",
  },
  board: {
    choose: "Agħżel",
  },
  chat: {
    select: "Agħżel test",
    selectHint: "Żomm kelma magħfusa u kaxkar sal-aħħar waħda li trid.",
    emojiHint: "Ikteb emoji mill-keyboard tiegħek.",
  },
  groups: {
    link: {
      title: "Dan il-mowbajl ma jafx dak l-ispazju tax-xogħol",
      body: "Il-link hu ta’ {{host}}. Żid dak l-ispazju tax-xogħol u idħol fih, imbagħad erġa’ iftaħ il-link.",
    },
  },
  cards: {
    frameAsks: "Tħalli din il-paġna tkompli?",
    frameOpens: "Tiftaħ dan l-indirizz?",
    frameSends: "Tibgħat dan lill-Bot?",
    frameYes: "Kompli",
  },
  company: {
    moveUnder: "Mexxi taħt xi ħadd ieħor",
    moved: "{{name}}: issa taħt {{to}}.",
    movedToTop: "{{name}}: issa taħt ħadd.",
  },
  abilities: {
    toApp: "Lura għall-app biex tlesti d-dħul f’{{service}}.",
    openApp: "Iftaħ l-app",
    shareCode: "Issejvja jew ixxerja l-kodiċi",
    codeName: "kodiċi",
    shareFailed: "Il-kodiċi ma ġiex ixxerjat. Erġa’ pprova.",
  },
  settings: {
    textSize: "Isegwi d-daqs tat-test fis-settings tal-mowbajl.",
    otherPerson: "Hemm daħal xi ħadd ieħor. Idħol bil-kont tiegħek.",
    passkeyInBrowser: "Jiftaħ dan l-ispazju tax-xogħol fil-browser tal-mowbajl.",
    pairAnother: "Idħol fuq mowbajl ieħor mingħajr ma tikteb indirizz jew password.",
    sendLink: "Ibgħat il-link",
    openPhoneSettings: "Iftaħ is-settings tal-mowbajl",
    notifyAlways:
      "Novogent jgħarrfek meta Bot ilesti, ikollu bżonnok jew ikollu aħbarijiet minn rutina, anki meta jkun magħluq.",
    notifyWhileOpen:
      "Novogent jgħarrfek meta Bot ilesti, ikollu bżonnok jew ikollu aħbarijiet minn rutina, waqt li l-app tkun miftuħa. Meta tkun magħluqa, hawn ma jasal xejn.",
    notifyUnsupported:
      "Dan il-mowbajl m’għandux Google Play services, li jġorru n-notifiki, għalhekk hawn ma jaslu l-ebda notifiki.",
    menuHint:
      "Mexxi paġna jew grupp bil-buttuna tal-għażliet tagħhom. Il-paġni moħbija jibqgħu f’Iktar.",
    menuEmpty: "Għad m’hemmx paġni. Mexxi waħda hawn bil-buttuna tal-għażliet tagħha.",
    menuAllShown: "Il-paġni kollha qegħdin fil-menu.",
    moveTo: "Mexxi għal {{name}}",
    colour: {
      title: "Agħżel kulur",
      use: "Uża dan il-kulur",
      hue: "Lewn",
      saturation: "Saturazzjoni",
      brightness: "Luminożità",
    },
  },
  voice: {
    micDenied:
      "L-app ma tistax tuża l-mikrofonu. Ħalliha fis-settings tal-mowbajl. Xorta tista’ tikteb.",
    paused: "Xi ħaġa oħra fuq il-mowbajl tiegħek ħadet il-ħoss. It-telefonata qed tistenna.",
    resume: "Kompli t-telefonata",
    speed: "Veloċità tad-daqq {{speed}}",
    tooLong: "Din ir-reġistrazzjoni twila wisq biex tindaqq hawn. Iftaħha minn Fajls.",
    gestures:
      "Agħfas biex tikklikkja, żomm magħfus għall-klikk tal-lemin u kaxkar biex tagħżel. Żewġt iswaba’ jiskrolljaw, u meta tiftaħhom jew tgħaqqadhom tikber jew tiċkien l-istampa.",
    whole: "Uri l-iskrin kollu",
  },
  apps: {
    saves: "Tissejvja dan il-fajl?",
    noMicrophone:
      "L-app ma tistax tuża l-mikrofonu. Ħalliha fis-settings tal-mowbajl, imbagħad erġa’ pprova.",
  },
  server: {
    workspaceThere:
      "Dan l-ispazju tax-xogħol jinfetaħ biss fuq il-kompjuter tas-server innifsu. Issettja l-aċċess mill-bogħod fis-settings tiegħu hemm biex tiftħu hawn.",
    copyCode: "Ikkopja l-kodiċi",
    codeCopied: "Ikkupjat",
    sendThere: "Ibagħtu lil apparat ieħor",
    leavingPhone:
      "Dan il-mowbajl jitlef l-ispazju tax-xogħol f’{{address}}. Wara, iftħu hawn f’{{next}}.",
    leavingPhoneThere:
      "Dan il-mowbajl jitlef l-ispazju tax-xogħol. Wara jinfetaħ biss fuq il-kompjuter tas-server innifsu, f’http://localhost:{{port}}.",
    elsewhere: "Novogent sejjer f’indirizz ġdid. Iftħu hemm ftit ieħor.",
    onlyThere:
      "Issa Novogent jinfetaħ biss fuq il-kompjuter tas-server innifsu. Uża dan l-indirizz hemm.",
    notThereYet:
      "Fl-indirizz il-ġdid għad ma jirrispondi xejn minn dan il-mowbajl. Erġa’ pprova ftit ieħor.",
  },
  notFound: {
    title: "Din il-paġna ma teżistix",
    home: "Mur għall-bidu",
  },
};
