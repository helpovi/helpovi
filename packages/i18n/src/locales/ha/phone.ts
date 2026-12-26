import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "An shiga a matsayin {{name}}",
    workspaces: "Wuraren aikinku",
    remove: "Cire daga wannan wayar",
    connected: "{{host}} Novogent ne.",
    offline: "{{host}} bai amsa ba. Ku duba intanet ɗinku, ko server na kunne.",
    serverTooOld: {
      title: "Wannan wurin aiki na buƙatar sabuntawa",
      body: "{{host}} na aiki da tsohuwar sigar Novogent da wannan manhajar ba ta aiki da ita. Mai mallakarsa zai iya sabunta shi a burauza, a Saituna > Server.",
    },
    appTooOld: {
      title: "Wannan manhajar na buƙatar sabuntawa",
      reopen:
        "{{host}} na aiki da sabuwar sigar Novogent kuma yana da sabuntawar. Ku rufe manhajar ku sake buɗe ta.",
      install:
        "{{host}} na aiki da sabuwar sigar Novogent da wannan manhajar ba ta aiki da ita. Ku girka sabuwar manhaja, sannan ku sake buɗe ta.",
    },
  },
  signIn: {
    title: "Shiga {{host}}",
    waiting: "Ku shiga a can ku amince da wannan lambar. Manhajar za ta shiga da kanta.",
    wrongPassword: "Imel ko kalmar sirrin ba daidai ba ce.",
    tooMany: "An gwada sau da yawa. Ku jira minti ɗaya ku sake gwadawa.",
    denied: "An ƙi shigar a burauza.",
    expired: "Lambar ta ƙare kafin a amince da ita. Ku sake gwadawa.",
    failed: "Shigar ba ta yi ba. Ku duba intanet ku sake gwadawa.",
  },
  pair: {
    scan: "Duba lambar QR",
    where: "A kwamfutar da kuka shiga, ku buɗe Saituna > Shiga da tsaro, ku nuna lamba.",
    body: "Ku ci gaba ne kawai idan yanzu kuka duba lamba daga Novogent ɗinku.",
    noCamera:
      "Manhajar ba ta da izinin amfani da kyamara. Ku ba ta izini a saitunan wayarku, ko ku shigar da adireshin.",
    unreachable:
      "{{host}} bai amsa ba. Ku tabbatar wayarku na kan intanet kuma tana iya isa gare shi.",
    used: "Wannan lambar ta ƙare ko an riga an yi amfani da ita. Ku nuna sabuwa ku duba ta.",
    other:
      "Wannan lambar ta wani asusu ce a {{host}}. Don canza asusu a wannan wayar, ku fara fita a can.",
    failed: "Shigar ba ta yi ba. Ku sake gwadawa.",
  },
  lock: {
    title: "Kulle manhaja",
    body: "Manhajar na neman fuskarku, zanen yatsa ko lambar buɗe waya idan kuka dawo gare ta, kuma jerin manhajojin da ke buɗe na ɓoye abin da ke cikinta.",
    bodyAndroid:
      "Manhajar na neman fuskarku, zanen yatsa ko makullin sikirin idan kuka dawo gare ta. Jerin manhajojin da ke buɗe na ɓoye abin da ke cikinta, kuma ba za a iya ɗaukar hoton sikirin manhajar ba.",
    noPasscode: "Ku fara saita makullin sikirin a saitunan wayarku.",
    locked: "Novogent a kulle yake",
    unlock: "Buɗe",
    ask: "Buɗe Novogent",
  },
  files: {
    from: "Daga ina?",
    library: "Hotuna da bidiyo",
    camera: "Ɗauki hoto",
    documents: "Fayiloli",
    paste: "Manna hoto",
    noPicture: "Babu hoton da aka kwafa.",
    noCamera: "Manhajar ba ta da izinin amfani da kyamara. Ku ba ta izini a saitunan wayarku.",
    notRead: "An kasa karanta wannan fayil ɗin. Ku sake gwadawa.",
    sending: "{{percent}}%",
    share: "Ajiye ko raba",
    shareNamed: "Ajiye ko raba {{name}}",
    openElsewhere: "Buɗe a wata manhaja",
    noApp: "Babu manhajar da ke buɗe {{name}} a wannan wayar.",
    refused: "Ba ku da izinin buɗe wannan fayil ɗin.",
    options: "Tace da jera",
    seek: "Wuri a cikin {{name}}",
    zoom: "Ku buɗe da yatsu biyu ko ku taɓa sau biyu don kallo kusa.",
  },
  push: {
    blocked:
      "Wayarku ta hana sanarwar Novogent. Ku ba da izini a saitunan wayarku, sannan ku kunna wannan.",
    noPush: "Wannan wayar ta kasa yin rajistar sanarwa da Google Play. Ku sake gwadawa daga baya.",
    general: "Kuna da sabon labari. Ku buɗe Novogent don ganinsa.",
    sending: "Ana aika amsarku",
    failed: "Ba a karɓi amsarku ba. Ku buɗe Novogent don amsawa.",
    gone: "Abin da wannan sanarwar ke magana a kai ba ya nan yanzu.",
    channel: {
      requests: "Buƙatu da shawarwari",
      messages: "Saƙonni",
      calls: "Kiran da aka rasa",
      routines: "Ayyukan kullum",
      company: "Aiki da kasafin kuɗi",
    },
  },
  progress: {
    channel: "Bots da ke aiki",
    stopping: "Ana tsayarwa",
    failed: "An kasa tsayarwa. Ku buɗe Novogent",
  },
  board: {
    choose: "Zaɓa",
  },
  chat: {
    select: "Zaɓi rubutu",
    selectHint: "Ku danna kalma ku riƙe, ku ja zuwa ta ƙarshe da kuke so.",
    emojiHint: "Ku rubuta kowane emoji daga madannanku.",
  },
  groups: {
    link: {
      title: "Wannan wayar ba ta san wannan wurin aiki ba",
      body: "Link ɗin na {{host}} ne. Ku ƙara wannan wurin aiki ku shiga cikinsa, sannan ku sake buɗe link ɗin.",
    },
  },
  cards: {
    frameAsks: "A bar wannan shafin ya ci gaba?",
    frameOpens: "A buɗe wannan adireshin?",
    frameSends: "A aika wannan ga Bot?",
    frameYes: "Ci gaba",
  },
  company: {
    moveUnder: "Matsar ƙarƙashin wani",
    moved: "{{name}} na ƙarƙashin {{to}} yanzu.",
    movedToTop: "Yanzu babu wanda {{name}} ke ƙarƙashinsa.",
  },
  abilities: {
    toApp: "Ana komawa manhajar don gama shiga {{service}}.",
    openApp: "Buɗe manhajar",
    shareCode: "Ajiye ko raba code ɗin",
    codeName: "code",
    shareFailed: "An kasa raba code ɗin. Ku sake gwadawa.",
  },
  settings: {
    textSize: "Yana bin girman rubutu da ke saitunan wayarku.",
    otherPerson: "Wani ne ya shiga a can. Ku shiga a matsayin kanku.",
    passkeyInBrowser: "Yana buɗe wannan wurin aiki a burauzar wayarku.",
    pairAnother: "Shigar da wata wayar ba tare da rubuta adireshi ko kalmar sirri ba.",
    sendLink: "Aika link",
    openPhoneSettings: "Buɗe saitunan wayar",
    notifyAlways:
      "Novogent na sanar da ku idan Bot ya gama, yana buƙatarku ko yana da labari daga aikin kullum, ko da yana rufe.",
    notifyWhileOpen:
      "Novogent na sanar da ku idan Bot ya gama, yana buƙatarku ko yana da labari daga aikin kullum, yayin da manhajar ke buɗe. Idan ta rufe, babu abin da zai iso nan.",
    notifyUnsupported:
      "Wannan wayar ba ta da Google Play services, waɗanda ke ɗaukar sanarwa, don haka babu wadda za ta iso nan.",
    menuHint:
      "Ku matsar da shafi ko rukuni da maɓallin zaɓuɓɓukansa. Shafukan da aka ɓoye na zama a “Ƙari”.",
    menuEmpty: "Babu shafuka tukuna. Ku matsar da ɗaya nan da maɓallin zaɓuɓɓukansa.",
    menuAllShown: "Duk shafuka suna cikin menu.",
    moveTo: "Matsar zuwa {{name}}",
    colour: {
      title: "Zaɓi launi",
      use: "Yi amfani da wannan launin",
      hue: "Irin launi",
      saturation: "Ƙarfin launi",
      brightness: "Haske",
    },
  },
  voice: {
    micDenied:
      "Manhajar ba ta da izinin amfani da makirufo. Ku ba ta izini a saitunan wayarku. Har yanzu kuna iya rubutu.",
    paused: "Wani abu a wayarku ya ɗauki sautin. An dakatar da kiran.",
    resume: "Ci gaba da kiran",
    speed: "Saurin kunnawa {{speed}}",
    tooLong: "Wannan naɗin ya yi tsawo a kunna shi a nan. Ku buɗe shi daga Fayiloli.",
    gestures:
      "Ku taɓa don dannawa, ku riƙe don danna dama, ku ja don zaɓe. Yatsu biyu na gungurawa, buɗe su kuma na ƙara girma.",
    whole: "Nuna duk sikirin",
  },
  apps: {
    saves: "A ajiye wannan fayil ɗin?",
    noMicrophone:
      "Manhajar ba ta da izinin amfani da makirufo. Ku ba ta izini a saitunan wayarku, sannan ku sake gwadawa.",
  },
  server: {
    workspaceThere:
      "Wannan wurin aiki na buɗewa a kwamfutar server kaɗai. Ku kafa shiga daga nesa a saitunansa a can don buɗe shi a nan.",
    copyCode: "Kwafa lambar",
    codeCopied: "An kwafa",
    sendThere: "Aika shi zuwa wata na’ura",
    leavingPhone:
      "Wannan wayar za ta rasa wurin aiki da ke {{address}}. Bayan haka, ku buɗe shi a nan a {{next}}.",
    leavingPhoneThere:
      "Wannan wayar za ta rasa wurin aiki. Bayan haka zai buɗe a kwamfutar server kaɗai, a http://localhost:{{port}}.",
    elsewhere: "Novogent na komawa sabon adireshi. Ku buɗe shi a can nan da ɗan lokaci.",
    onlyThere:
      "Yanzu Novogent na buɗewa a kwamfutar server kaɗai. Ku yi amfani da wannan adireshin a can.",
    notThereYet:
      "Babu abin da ke amsawa a sabon adireshin daga wannan wayar tukuna. Ku sake gwadawa nan da ɗan lokaci.",
  },
  notFound: {
    title: "Babu wannan shafin",
    home: "Je zuwa farko",
  },
};
