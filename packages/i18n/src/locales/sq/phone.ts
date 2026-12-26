import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Ke hyrë si {{name}}",
    workspaces: "Hapësirat e tua të punës",
    remove: "Hiq nga ky telefon",
    connected: "{{host}} është Novogent.",
    offline: "{{host}} nuk u përgjigj. Kontrollo lidhjen, ose nëse serveri është i ndezur.",
    serverTooOld: {
      title: "Kjo hapësirë pune ka nevojë për përditësim",
      body: "{{host}} ka një Novogent më të vjetër nga ai me të cilin punon ky aplikacion. Pronari mund ta përditësojë në internet, te Cilësimet > Serveri.",
    },
    appTooOld: {
      title: "Ky aplikacion ka nevojë për përditësim",
      reopen:
        "{{host}} ka një Novogent më të ri dhe e ka përditësimin. Mbylle aplikacionin dhe hape përsëri.",
      install:
        "{{host}} ka një Novogent më të ri nga ai me të cilin punon ky aplikacion. Instalo aplikacionin më të ri, pastaj hape përsëri.",
    },
  },
  signIn: {
    title: "Hyr te {{host}}",
    waiting: "Hyr atje dhe mirato këtë kod. Aplikacioni hyn vetë.",
    wrongPassword: "Emaili ose fjalëkalimi është i gabuar.",
    tooMany: "Tepër përpjekje. Prit një minutë dhe provo përsëri.",
    denied: "Hyrja u refuzua në shfletues.",
    expired: "Kodi skadoi para se të miratohej. Provo përsëri.",
    failed: "Hyrja nuk funksionoi. Kontrollo lidhjen dhe provo përsëri.",
  },
  pair: {
    scan: "Skano një kod",
    where: "Në një kompjuter ku ke hyrë, hap Cilësimet > Hyrja dhe siguria dhe shfaq një kod.",
    body: "Vazhdo vetëm nëse sapo skanove një kod nga Novogent yt.",
    noCamera:
      "Aplikacioni nuk ka leje të përdorë kamerën. Lejoje te cilësimet e telefonit ose shkruaj adresën.",
    unreachable:
      "{{host}} nuk u përgjigj. Kontrollo nëse telefoni është në linjë dhe mund të lidhet me të.",
    used: "Ky kod ka skaduar ose është përdorur tashmë. Shfaq një të ri dhe skanoje.",
    other:
      "Ky kod është për një llogari tjetër te {{host}}. Për të ndërruar llogari në këtë telefon, më parë dil atje.",
    failed: "Hyrja nuk funksionoi. Provo përsëri.",
  },
  lock: {
    title: "Kyçja e aplikacionit",
    body: "Aplikacioni kërkon fytyrën, gjurmën e gishtit ose kodin kur kthehesh në të, dhe ndërruesi i aplikacioneve e fsheh përmbajtjen e tij.",
    bodyAndroid:
      "Aplikacioni kërkon fytyrën, gjurmën e gishtit ose kyçjen e ekranit kur kthehesh në të. Ndërruesi i aplikacioneve e fsheh përmbajtjen e tij, dhe pamjet e ekranit nuk lejohen.",
    noPasscode: "Më parë vendos një kyçje ekrani te cilësimet e telefonit.",
    locked: "Novogent është i kyçur",
    unlock: "Shkyç",
    ask: "Shkyç Novogent",
  },
  files: {
    from: "Nga ku?",
    library: "Foto dhe video",
    camera: "Bëj një foto",
    documents: "Skedarë",
    paste: "Ngjit një imazh",
    noPicture: "Nuk ka asnjë imazh te kujtesa e fragmenteve.",
    noCamera: "Aplikacioni nuk ka leje të përdorë kamerën. Lejoje te cilësimet e telefonit.",
    notRead: "Ai skedar nuk u lexua. Provo përsëri.",
    sending: "{{percent}}%",
    share: "Ruaj ose ndaj",
    shareNamed: "Ruaj ose ndaj {{name}}",
    openElsewhere: "Hap në një aplikacion tjetër",
    noApp: "Asnjë aplikacion në këtë telefon nuk e hap {{name}}.",
    refused: "Nuk ke leje ta hapësh këtë skedar.",
    options: "Filtro dhe rendit",
    seek: "Pozicioni te {{name}}",
    zoom: "Afro me dy gishta ose prek dy herë për të parë më nga afër.",
  },
  push: {
    blocked:
      "Telefoni i bllokon njoftimet e Novogent. Lejoji te cilësimet e telefonit, pastaj aktivizoje këtë.",
    noPush: "Ky telefon nuk u regjistrua dot për njoftime te Google Play. Provo përsëri më vonë.",
    general: "Ke diçka të re. Hap Novogent për ta parë.",
    sending: "Po dërgohet përgjigjja jote",
    failed: "Përgjigjja jote nuk u pranua. Hap Novogent për t’u përgjigjur.",
    gone: "Ajo për të cilën ishte ky njoftim nuk është më këtu.",
    channel: {
      requests: "Kërkesat dhe vendimet",
      messages: "Mesazhet",
      calls: "Thirrjet e humbura",
      routines: "Rutinat",
      company: "Puna dhe buxheti",
    },
  },
  progress: {
    channel: "Botët në punë",
    stopping: "Po ndalet",
    failed: "Nuk u ndal. Hap Novogent",
  },
  board: {
    choose: "Zgjidh",
  },
  chat: {
    select: "Zgjidh tekst",
    selectHint: "Mbaj shtypur një fjalë dhe zvarrit te e fundit që do.",
    emojiHint: "Shkruaj çdo emoji nga tastiera.",
  },
  groups: {
    link: {
      title: "Ky telefon nuk e njeh atë hapësirë pune",
      body: "Linku i përket {{host}}. Shto atë hapësirë pune dhe hyr në të, pastaj hape përsëri linkun.",
    },
  },
  cards: {
    frameAsks: "Ta lejosh këtë faqe të vazhdojë?",
    frameOpens: "Të hapet kjo adresë?",
    frameSends: "T’i dërgohet kjo Botit?",
    frameYes: "Vazhdo",
  },
  company: {
    moveUnder: "Zhvendos nën dikë tjetër",
    moved: "{{name}} raporton tani te {{to}}.",
    movedToTop: "{{name}} nuk raporton më te askush.",
  },
  abilities: {
    toApp: "Po kthehesh te aplikacioni për ta mbaruar hyrjen te {{service}}.",
    openApp: "Hap aplikacionin",
    shareCode: "Ruaj ose ndaj kodin",
    codeName: "kodi",
    shareFailed: "Kodi nuk u nda. Provo përsëri.",
  },
  settings: {
    textSize: "Ndjek madhësinë e tekstit te cilësimet e telefonit.",
    otherPerson: "Atje hyri dikush tjetër. Hyr me llogarinë tënde.",
    passkeyInBrowser: "E hap këtë hapësirë pune në shfletuesin e telefonit.",
    pairAnother: "Hyr në një telefon tjetër pa shkruar adresë a fjalëkalim.",
    sendLink: "Dërgo linkun",
    openPhoneSettings: "Hap cilësimet e telefonit",
    notifyAlways:
      "Novogent të njofton kur një Bot mbaron, ka nevojë për ty ose ka diçka të re nga një rutinë, edhe kur është i mbyllur.",
    notifyWhileOpen:
      "Novogent të njofton kur një Bot mbaron, ka nevojë për ty ose ka diçka të re nga një rutinë, sa kohë aplikacioni është i hapur. Kur mbyllet, këtu nuk vjen asgjë.",
    notifyUnsupported:
      "Ky telefon nuk ka shërbimet e Google Play, që i sjellin njoftimet, prandaj këtu nuk vjen asnjë.",
    menuHint:
      "Zhvendos një faqe a një grup me butonin e opsioneve. Faqet e fshehura mbeten te Më shumë.",
    menuEmpty: "Ende pa faqe. Zhvendos një këtu me butonin e opsioneve.",
    menuAllShown: "Të gjitha faqet janë te menyja.",
    moveTo: "Zhvendos te {{name}}",
    colour: {
      title: "Zgjidh një ngjyrë",
      use: "Përdor këtë ngjyrë",
      hue: "Nuanca",
      saturation: "Ngopja",
      brightness: "Ndriçimi",
    },
  },
  voice: {
    micDenied:
      "Aplikacioni nuk ka leje të përdorë mikrofonin. Lejoje te cilësimet e telefonit. Mund të shkruash ende.",
    paused: "Zërin e mori diçka tjetër në telefon. Thirrja është në pritje.",
    resume: "Vazhdo thirrjen",
    speed: "Shpejtësia e luajtjes {{speed}}",
    tooLong: "Ky regjistrim është tepër i gjatë për t’u luajtur këtu. Hape te Skedarët.",
    gestures:
      "Prek për të klikuar, mbaj shtypur për klik të djathtë dhe zvarrit për të zgjedhur. Me dy gishta rrëshqet, dhe duke i afruar a larguar zmadhon.",
    whole: "Shfaq të gjithë ekranin",
  },
  apps: {
    saves: "Të ruhet ky skedar?",
    noMicrophone:
      "Aplikacioni nuk ka leje të përdorë mikrofonin. Lejoje te cilësimet e telefonit, pastaj provo përsëri.",
  },
  server: {
    workspaceThere:
      "Kjo hapësirë pune hapet vetëm në vetë kompjuterin e serverit. Konfiguro qasjen në distancë te cilësimet e saj atje, për ta hapur këtu.",
    copyCode: "Kopjo kodin",
    codeCopied: "U kopjua",
    sendThere: "Dërgoje te një pajisje tjetër",
    leavingPhone:
      "Ky telefon do ta humbë hapësirën e punës te {{address}}. Pastaj hape këtu te {{next}}.",
    leavingPhoneThere:
      "Ky telefon do ta humbë hapësirën e punës. Pastaj ajo hapet vetëm në vetë kompjuterin e serverit, te http://localhost:{{port}}.",
    elsewhere: "Novogent po kalon në një adresë të re. Hape atje pas pak.",
    onlyThere:
      "Novogent tani hapet vetëm në vetë kompjuterin e serverit. Përdore këtë adresë atje.",
    notThereYet: "Te adresa e re nuk përgjigjet ende asgjë nga ky telefon. Provo përsëri pas pak.",
  },
  notFound: {
    title: "Kjo faqe nuk ekziston",
    home: "Shko te fillimi",
  },
};
