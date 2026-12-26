import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Logáilte isteach mar {{name}}",
    workspaces: "Do spásanna oibre",
    remove: "Bain den ghuthán seo",
    connected: "Tá Novogent ag {{host}}.",
    offline:
      "Níor fhreagair {{host}}. Féach an bhfuil ceangal agat, nó an bhfuil an freastalaí ar siúl.",
    serverTooOld: {
      title: "Tá nuashonrú ag teastáil ón spás oibre seo",
      body: "Tá Novogent níos sine ag rith ag {{host}} ná mar a oibríonn an aip seo leis. Tá an t-úinéir in ann é a nuashonrú ar an ngréasán, faoi Socruithe > Freastalaí.",
    },
    appTooOld: {
      title: "Tá nuashonrú ag teastáil ón aip seo",
      reopen:
        "Tá Novogent níos nuaí ag rith ag {{host}} agus tá an nuashonrú aige. Dún an aip agus oscail arís í.",
      install:
        "Tá Novogent níos nuaí ag rith ag {{host}} ná mar a oibríonn an aip seo leis. Suiteáil an aip is nuaí, ansin oscail arís í.",
    },
  },
  signIn: {
    title: "Logáil isteach ar {{host}}",
    waiting: "Logáil isteach ansin agus faomh an cód seo. Logálann an aip isteach uaithi féin.",
    wrongPassword: "Tá an ríomhphost nó an pasfhocal mícheart.",
    tooMany: "An iomarca iarrachtaí. Fan nóiméad agus bain triail eile as.",
    denied: "Diúltaíodh don logáil isteach sa bhrabhsálaí.",
    expired: "Chuaigh an cód as feidhm sular faomhadh é. Bain triail eile as.",
    failed:
      "Níor éirigh leis an logáil isteach. Féach an bhfuil ceangal agat agus bain triail eile as.",
  },
  pair: {
    scan: "Scan cód",
    where:
      "Ar ríomhaire a bhfuil tú logáilte isteach air, oscail Socruithe > Logáil isteach agus slándáil, agus taispeáin cód.",
    body: "Ná lean ar aghaidh ach má scan tú cód anois díreach ó do Novogent féin.",
    noCamera:
      "Níl cead ag an aip an ceamara a úsáid. Ceadaigh é i socruithe do ghutháin, nó scríobh an seoladh.",
    unreachable:
      "Níor fhreagair {{host}}. Féach an bhfuil do ghuthán ar líne agus in ann teacht air.",
    used: "Chuaigh an cód seo as feidhm nó úsáideadh cheana é. Taispeáin ceann nua agus scan é.",
    other:
      "Is do chuntas eile ag {{host}} an cód seo. Chun cuntas a athrú ar an nguthán seo, logáil amach ansin ar dtús.",
    failed: "Níor éirigh leis an logáil isteach. Bain triail eile as.",
  },
  lock: {
    title: "Glas aipe",
    body: "Iarrann an aip d’aghaidh, do mhéarlorg nó do phaschód nuair a fhilleann tú uirthi, agus folaíonn malartóir na n-aipeanna a bhfuil uirthi.",
    bodyAndroid:
      "Iarrann an aip d’aghaidh, do mhéarlorg nó glas an scáileáin nuair a fhilleann tú uirthi. Folaíonn malartóir na n-aipeanna a bhfuil uirthi, agus tá seatanna scáileáin den aip múchta.",
    noPasscode: "Socraigh glas scáileáin i socruithe do ghutháin ar dtús.",
    locked: "Tá Novogent faoi ghlas",
    unlock: "Díghlasáil",
    ask: "Díghlasáil Novogent",
  },
  files: {
    from: "Cad as?",
    library: "Grianghraif agus físeáin",
    camera: "Glac grianghraf",
    documents: "Comhaid",
    paste: "Greamaigh pictiúr",
    noPicture: "Níl aon phictiúr ar an ngearrthaisce.",
    noCamera: "Níl cead ag an aip an ceamara a úsáid. Ceadaigh é i socruithe do ghutháin.",
    notRead: "Níorbh fhéidir an comhad sin a léamh. Bain triail eile as.",
    sending: "{{percent}}%",
    share: "Sábháil nó comhroinn",
    shareNamed: "Sábháil nó comhroinn {{name}}",
    openElsewhere: "Oscail in aip eile",
    noApp: "Níl aon aip ar an nguthán seo a osclaíonn {{name}}.",
    refused: "Níl cead agat an comhad seo a oscailt.",
    options: "Scag agus sórtáil",
    seek: "An áit in {{name}}",
    zoom: "Leathnaigh le dhá mhéar nó tapáil faoi dhó chun féachaint níos gaire.",
  },
  push: {
    blocked:
      "Cuireann do ghuthán bac ar fhógraí Novogent. Ceadaigh iad i socruithe do ghutháin, ansin cuir é seo ar siúl.",
    noPush:
      "Níorbh fhéidir leis an nguthán seo clárú d’fhógraí le Google Play. Bain triail eile as níos déanaí.",
    general: "Tá scéala agat. Oscail Novogent chun é a fheiceáil.",
    sending: "Do fhreagra á sheoladh",
    failed: "Níor glacadh le do fhreagra. Oscail Novogent chun freagairt.",
    gone: "Níl an rud ar bhain an fógra seo leis anseo a thuilleadh.",
    channel: {
      requests: "Iarratais agus cinntí",
      messages: "Teachtaireachtaí",
      calls: "Glaonna caillte",
      routines: "Gnáthaimh",
      company: "Obair agus buiséad",
    },
  },
  progress: {
    channel: "Botanna ag obair",
    stopping: "Á stopadh",
    failed: "Níorbh fhéidir stopadh. Oscail Novogent",
  },
  board: {
    choose: "Roghnaigh",
  },
  chat: {
    select: "Roghnaigh téacs",
    selectHint: "Coinnigh focal brúite agus tarraing go dtí an ceann deireanach atá uait.",
    emojiHint: "Scríobh aon emoji ó do mhéarchlár.",
  },
  groups: {
    link: {
      title: "Níl an spás oibre sin ar eolas ag an nguthán seo",
      body: "Is ó {{host}} an nasc. Cuir an spás oibre sin leis agus logáil isteach ann, ansin oscail an nasc arís.",
    },
  },
  cards: {
    frameAsks: "Ligean don leathanach seo leanúint ar aghaidh?",
    frameOpens: "An seoladh seo a oscailt?",
    frameSends: "É seo a sheoladh chuig an mBot?",
    frameYes: "Lean ar aghaidh",
  },
  company: {
    moveUnder: "Bog faoi dhuine eile",
    moved: "Is é {{to}} an ceannaire atá ag {{name}} anois.",
    movedToTop: "Níl aon cheannaire ag {{name}} anois.",
  },
  abilities: {
    toApp: "Ag dul ar ais chuig an aip chun an logáil isteach ar {{service}} a chríochnú.",
    openApp: "Oscail an aip",
    shareCode: "Sábháil nó comhroinn an cód",
    codeName: "cód",
    shareFailed: "Níorbh fhéidir an cód a chomhroinnt. Bain triail eile as.",
  },
  settings: {
    textSize: "Leanann sé méid an téacs i socruithe do ghutháin.",
    otherPerson: "Logáil duine eile isteach ansin. Logáil isteach mar thú féin.",
    passkeyInBrowser: "Osclaíonn sé an spás oibre seo i mbrabhsálaí do ghutháin.",
    pairAnother: "Logáil guthán eile isteach gan seoladh ná pasfhocal a scríobh.",
    sendLink: "Seol an nasc",
    openPhoneSettings: "Oscail socruithe an ghutháin",
    notifyAlways:
      "Cuireann Novogent in iúl duit nuair a chríochnaíonn Bot, nuair a bhíonn sé ag fanacht leat nó nuair a bhíonn scéala ó ghnáthamh aige, fiú nuair atá sé dúnta.",
    notifyWhileOpen:
      "Cuireann Novogent in iúl duit nuair a chríochnaíonn Bot, nuair a bhíonn sé ag fanacht leat nó nuair a bhíonn scéala ó ghnáthamh aige, fad atá an aip oscailte. Nuair atá sí dúnta, ní thagann aon rud anseo.",
    notifyUnsupported:
      "Níl seirbhísí Google Play ar an nguthán seo. Is iad a iompraíonn fógraí, mar sin ní thagann aon cheann anseo.",
    menuHint:
      "Bog leathanach nó rannóg lena chnaipe roghanna. Fanann leathanaigh fholaithe faoi “Tuilleadh”.",
    menuEmpty: "Níl aon leathanach ann fós. Bog ceann anseo lena chnaipe roghanna.",
    menuAllShown: "Tá gach leathanach sa roghchlár.",
    moveTo: "Bog go dtí “{{name}}”",
    colour: {
      title: "Roghnaigh dath",
      use: "Úsáid an dath seo",
      hue: "Lí",
      saturation: "Sáithiú",
      brightness: "Gile",
    },
  },
  voice: {
    micDenied:
      "Níl cead ag an aip an micreafón a úsáid. Ceadaigh é i socruithe do ghutháin. Is féidir leat scríobh fós.",
    paused: "Ghlac rud éigin eile ar do ghuthán an fhuaim. Tá an glao ar feitheamh.",
    resume: "Lean ar aghaidh leis an nglao",
    speed: "Luas athsheanma {{speed}}",
    tooLong: "Tá an taifeadadh seo rófhada le seinm anseo. Oscail é ó na Comhaid.",
    gestures:
      "Tapáil chun cliceáil, coinnigh brúite chun deaschliceáil agus tarraing chun roghnú. Scrollaigh le dhá mhéar, agus leathnaigh nó cúngaigh iad chun zúmáil.",
    whole: "Taispeáin an scáileán ar fad",
  },
  apps: {
    saves: "An comhad seo a shábháil?",
    noMicrophone:
      "Níl cead ag an aip an micreafón a úsáid. Ceadaigh é i socruithe do ghutháin, ansin bain triail eile as.",
  },
  server: {
    workspaceThere:
      "Ní osclaíonn an spás oibre seo ach ar ríomhaire an fhreastalaí féin. Socraigh cianrochtain sna socruithe ansin chun é a oscailt anseo.",
    copyCode: "Cóipeáil an cód",
    codeCopied: "Cóipeáilte",
    sendThere: "Seol chuig gléas eile é",
    leavingPhone:
      "Caillfidh an guthán seo an spás oibre ag {{address}}. Ina dhiaidh sin, oscail anseo é ag {{next}}.",
    leavingPhoneThere:
      "Caillfidh an guthán seo an spás oibre. Ina dhiaidh sin ní osclóidh sé ach ar ríomhaire an fhreastalaí féin, ag http://localhost:{{port}}.",
    elsewhere: "Tá Novogent ag bogadh go seoladh nua. Oscail ansin é i gceann nóiméid.",
    onlyThere:
      "Ní osclaíonn Novogent anois ach ar ríomhaire an fhreastalaí féin. Úsáid an seoladh seo ansin.",
    notThereYet:
      "Ní fhreagraíonn aon rud ag an seoladh nua ón nguthán seo fós. Bain triail eile as i gceann nóiméid.",
  },
  notFound: {
    title: "Níl an leathanach seo ann",
    home: "Téigh go dtí an tús",
  },
};
