import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Sisse logitud kui {{name}}",
    workspaces: "Sinu tööruumid",
    remove: "Eemalda sellest telefonist",
    connected: "{{host}} on Novogent.",
    offline: "{{host}} ei vastanud. Kontrolli oma ühendust või seda, kas server on sees.",
    serverTooOld: {
      title: "See tööruum vajab uuendust",
      body: "{{host}} kasutab vanemat Novogenti, kui see rakendus toetab. Selle omanik saab selle veebis uuendada: Seaded, Server.",
    },
    appTooOld: {
      title: "See rakendus vajab uuendust",
      reopen:
        "{{host}} kasutab uuemat Novogenti ja sellel on uuendus. Sulge rakendus ja ava uuesti.",
      install:
        "{{host}} kasutab uuemat Novogenti, kui see rakendus toetab. Installi uusim rakendus ja ava see uuesti.",
    },
  },
  signIn: {
    title: "Logi sisse: {{host}}",
    waiting: "Logi seal sisse ja kiida see kood heaks. Rakendus logib ise sisse.",
    wrongPassword: "E-post või parool on vale.",
    tooMany: "Liiga palju katseid. Oota minut ja proovi uuesti.",
    denied: "Sisselogimine lükati brauseris tagasi.",
    expired: "Kood aegus enne heakskiitmist. Proovi uuesti.",
    failed: "Sisselogimine ei õnnestunud. Kontrolli ühendust ja proovi uuesti.",
  },
  pair: {
    scan: "Skanni kood",
    where:
      "Arvutis, kus oled sisse logitud, ava Seaded, Sisselogimine ja turvalisus ning näita koodi.",
    body: "Jätka ainult siis, kui skannisid just koodi oma Novogentist.",
    noCamera:
      "Rakendus ei tohi kaamerat kasutada. Luba seda telefoni seadetes või sisesta aadress.",
    unreachable: "{{host}} ei vastanud. Kontrolli, kas telefon on võrgus ja jõuab selleni.",
    used: "See kood on aegunud või juba kasutatud. Näita uut ja skanni see.",
    other:
      "See kood on aadressil {{host}} teise konto jaoks. Selles telefonis konto vahetamiseks logi seal enne välja.",
    failed: "Sisselogimine ei õnnestunud. Proovi uuesti.",
  },
  lock: {
    title: "Rakenduse lukk",
    body: "Rakendus küsib tagasi tulles sinu nägu, sõrmejälge või pääsukoodi ja rakenduste vahetaja peidab selle sisu.",
    bodyAndroid:
      "Rakendus küsib tagasi tulles sinu nägu, sõrmejälge või ekraanilukku. Rakenduste vahetaja peidab selle sisu ja rakendusest ei saa ekraanipilte teha.",
    noPasscode: "Määra enne telefoni seadetes ekraanilukk.",
    locked: "Novogent on lukus",
    unlock: "Ava lukk",
    ask: "Ava Novogenti lukk",
  },
  files: {
    from: "Kust?",
    library: "Fotod ja videod",
    camera: "Tee foto",
    documents: "Failid",
    paste: "Kleebi pilt",
    noPicture: "Lõikelaual pole pilti.",
    noCamera: "Rakendus ei tohi kaamerat kasutada. Luba seda telefoni seadetes.",
    notRead: "Seda faili ei õnnestunud lugeda. Proovi uuesti.",
    sending: "{{percent}}%",
    share: "Salvesta või jaga",
    shareNamed: "Salvesta või jaga: {{name}}",
    openElsewhere: "Ava teises rakenduses",
    noApp: "Selles telefonis pole rakendust, mis avaks faili {{name}}.",
    refused: "Sa ei tohi seda faili avada.",
    options: "Filtreeri ja sordi",
    seek: "Asukoht failis {{name}}",
    zoom: "Lähemalt vaatamiseks suumi kahe sõrmega või topeltpuuduta.",
  },
  push: {
    blocked:
      "Telefon blokeerib Novogenti teavitused. Luba need telefoni seadetes ja lülita siis see sisse.",
    noPush: "See telefon ei saanud Google Play teavitustele registreeruda. Proovi hiljem uuesti.",
    general: "Sul on uudiseid. Nende nägemiseks ava Novogent.",
    sending: "Sinu vastuse saatmine",
    failed: "Sinu vastust ei võetud vastu. Vastamiseks ava Novogent.",
    gone: "Seda, millest teavitus rääkis, enam siin pole.",
    channel: {
      requests: "Päringud ja otsused",
      messages: "Sõnumid",
      calls: "Vastamata kõned",
      routines: "Rutiinid",
      company: "Töö ja eelarve",
    },
  },
  progress: {
    channel: "Töötavad Botid",
    stopping: "Peatamine",
    failed: "Peatada ei õnnestunud. Ava Novogent",
  },
  board: {
    choose: "Vali",
  },
  chat: {
    select: "Märgista tekst",
    selectHint: "Hoia sõnal ja lohista viimaseni, mida soovid.",
    emojiHint: "Kirjuta klaviatuurilt mis tahes emoji.",
  },
  groups: {
    link: {
      title: "See telefon seda tööruumi ei tunne",
      body: "Link kuulub aadressile {{host}}. Lisa see tööruum, logi sisse ja ava link uuesti.",
    },
  },
  cards: {
    frameAsks: "Kas lasta sel lehel jätkata?",
    frameOpens: "Kas avada see aadress?",
    frameSends: "Kas saata see Botile?",
    frameYes: "Jätka",
  },
  company: {
    moveUnder: "Liiguta kellegi teise alla",
    moved: "{{name}} juht on nüüd {{to}}.",
    movedToTop: "{{name}} pole nüüd kellegi alluvuses.",
  },
  abilities: {
    toApp: "Tagasi rakendusse, et lõpetada teenusesse {{service}} sisselogimine.",
    openApp: "Ava rakendus",
    shareCode: "Salvesta või jaga koodi",
    codeName: "kood",
    shareFailed: "Koodi ei õnnestunud jagada. Proovi uuesti.",
  },
  settings: {
    textSize: "Järgib telefoni seadete tekstisuurust.",
    otherPerson: "Seal logis sisse keegi teine. Logi sisse iseendana.",
    passkeyInBrowser: "Avab selle tööruumi telefoni brauseris.",
    pairAnother: "Logi teine telefon sisse aadressi ja parooli sisestamata.",
    sendLink: "Saada link",
    openPhoneSettings: "Ava telefoni seaded",
    notifyAlways:
      "Novogent annab teada, kui Bot lõpetab, vajab sind või tal on rutiinist uudiseid, ka siis, kui rakendus on suletud.",
    notifyWhileOpen:
      "Novogent annab teada, kui Bot lõpetab, vajab sind või tal on rutiinist uudiseid, kuni rakendus on avatud. Kui see on suletud, siia midagi ei tule.",
    notifyUnsupported:
      "Selles telefonis pole Google Play teenuseid, mis teavitusi edastavad, seega neid siia ei tule.",
    menuHint:
      "Liiguta leht või grupp selle valikute nupuga. Peidetud lehed jäävad menüüsse „Rohkem“.",
    menuEmpty: "Lehti veel pole. Liiguta üks siia selle valikute nupuga.",
    menuAllShown: "Kõik lehed on menüüs.",
    moveTo: "Teisalda: {{name}}",
    colour: {
      title: "Vali värv",
      use: "Kasuta seda värvi",
      hue: "Värvitoon",
      saturation: "Küllastus",
      brightness: "Heledus",
    },
  },
  voice: {
    micDenied:
      "Rakendus ei tohi mikrofoni kasutada. Luba seda telefoni seadetes. Kirjutada saad ikka.",
    paused: "Telefonis võttis miski muu heli üle. Kõne on ootel.",
    resume: "Jätka kõnet",
    speed: "Taasesituse kiirus {{speed}}",
    tooLong: "See salvestis on siin esitamiseks liiga pikk. Ava see lehelt „Failid“.",
    gestures:
      "Puudutus on klõps, hoidmine paremklõps ja lohistamine märgistab. Kaks sõrme kerivad ja näpistus suumib.",
    whole: "Näita kogu ekraani",
  },
  apps: {
    saves: "Kas salvestada see fail?",
    noMicrophone:
      "Rakendus ei tohi mikrofoni kasutada. Luba seda telefoni seadetes ja proovi uuesti.",
  },
  server: {
    workspaceThere:
      "See tööruum avaneb ainult serveri enda arvutis. Siin avamiseks seadista seal seadetes kaugjuurdepääs.",
    copyCode: "Kopeeri kood",
    codeCopied: "Kopeeritud",
    sendThere: "Saada teise seadmesse",
    leavingPhone:
      "See telefon kaotab aadressil {{address}} oleva tööruumi. Seejärel ava see siin aadressil {{next}}.",
    leavingPhoneThere:
      "See telefon kaotab tööruumi. Seejärel avaneb see ainult serveri enda arvutis aadressil http://localhost:{{port}}.",
    elsewhere: "Novogent kolib uuele aadressile. Ava see hetke pärast seal.",
    onlyThere: "Novogent avaneb nüüd ainult serveri enda arvutis. Kasuta seal seda aadressi.",
    notThereYet:
      "Uuel aadressil ei vasta sellest telefonist veel midagi. Proovi hetke pärast uuesti.",
  },
  notFound: {
    title: "Sellist lehte pole",
    home: "Mine algusse",
  },
};
