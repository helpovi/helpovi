import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Umeingia kama {{name}}",
    workspaces: "Maeneo yako ya kazi",
    remove: "Ondoa kwenye simu hii",
    connected: "{{host}} ni Novogent.",
    offline: "{{host}} haikujibu. Angalia intaneti yako, au kama seva imewashwa.",
    serverTooOld: {
      title: "Eneo hili la kazi linahitaji kusasishwa",
      body: "{{host}} inatumia Novogent ya zamani kuliko inayofanya kazi na programu hii. Mmiliki wake anaweza kuisasisha kwenye kivinjari, kwenye Mipangilio > Seva.",
    },
    appTooOld: {
      title: "Programu hii inahitaji kusasishwa",
      reopen:
        "{{host}} inatumia Novogent mpya zaidi na ina sasisho. Funga programu, kisha uifungue tena.",
      install:
        "{{host}} inatumia Novogent mpya kuliko inayofanya kazi na programu hii. Sakinisha programu ya karibuni, kisha uifungue tena.",
    },
  },
  signIn: {
    title: "Ingia kwenye {{host}}",
    waiting: "Ingia huko na uidhinishe msimbo huu. Programu itaingia yenyewe.",
    wrongPassword: "Barua pepe au nenosiri si sahihi.",
    tooMany: "Umejaribu mara nyingi mno. Subiri dakika moja, kisha ujaribu tena.",
    denied: "Kuingia kumekataliwa kwenye kivinjari.",
    expired: "Muda wa msimbo umekwisha kabla haujaidhinishwa. Jaribu tena.",
    failed: "Imeshindwa kuingia. Angalia intaneti, kisha ujaribu tena.",
  },
  pair: {
    scan: "Changanua msimbo",
    where:
      "Kwenye kompyuta ambayo umeingia, fungua Mipangilio > Kuingia na usalama, kisha uonyeshe msimbo.",
    body: "Endelea tu ikiwa umechanganua sasa hivi msimbo kutoka Novogent yako mwenyewe.",
    noCamera:
      "Programu hairuhusiwi kutumia kamera. Iruhusu kwenye mipangilio ya simu, au weka anwani.",
    unreachable: "{{host}} haikujibu. Hakikisha simu yako ina intaneti na inaweza kuifikia.",
    used: "Muda wa msimbo huu umekwisha au umeshatumika. Onyesha mpya na uuchanganue.",
    other:
      "Msimbo huu ni wa akaunti nyingine kwenye {{host}}. Ili kubadilisha akaunti kwenye simu hii, ondoka huko kwanza.",
    failed: "Imeshindwa kuingia. Jaribu tena.",
  },
  lock: {
    title: "Kufunga programu",
    body: "Programu huomba uso, alama ya kidole au namba ya siri unaporudi, na kibadilisha programu huficha kilichomo.",
    bodyAndroid:
      "Programu huomba uso, alama ya kidole au mbinu ya kufunga skrini unaporudi. Kibadilisha programu huficha kilichomo, na picha za skrini za programu zimezimwa.",
    noPasscode: "Weka mbinu ya kufunga skrini kwenye mipangilio ya simu kwanza.",
    locked: "Novogent imefungwa",
    unlock: "Fungua",
    ask: "Fungua Novogent",
  },
  files: {
    from: "Kutoka wapi?",
    library: "Picha na video",
    camera: "Piga picha",
    documents: "Faili",
    paste: "Bandika picha",
    noPicture: "Hakuna picha kwenye ubao wa kunakili.",
    noCamera: "Programu hairuhusiwi kutumia kamera. Iruhusu kwenye mipangilio ya simu.",
    notRead: "Imeshindwa kusoma faili hiyo. Jaribu tena.",
    sending: "{{percent}}%",
    share: "Hifadhi au shiriki",
    shareNamed: "Hifadhi au shiriki {{name}}",
    openElsewhere: "Fungua kwa programu nyingine",
    noApp: "Hakuna programu kwenye simu hii inayofungua {{name}}.",
    refused: "Huruhusiwi kufungua faili hii.",
    options: "Chuja na upange",
    seek: "Mahali kwenye {{name}}",
    zoom: "Panua kwa vidole viwili au gusa mara mbili ili kuona kwa karibu.",
  },
  push: {
    blocked:
      "Simu yako inazuia arifa za Novogent. Ziruhusu kwenye mipangilio ya simu, kisha uwashe hii.",
    noPush: "Simu hii imeshindwa kujisajili kwa arifa kwenye Google Play. Jaribu tena baadaye.",
    general: "Una habari mpya. Fungua Novogent uzione.",
    sending: "Inatuma jibu lako",
    failed: "Jibu lako halikupokelewa. Fungua Novogent ili kujibu.",
    gone: "Jambo lililohusu arifa hii halipo tena hapa.",
    channel: {
      requests: "Maombi na maamuzi",
      messages: "Jumbe",
      calls: "Simu ambazo hazikujibiwa",
      routines: "Taratibu",
      company: "Kazi na bajeti",
    },
  },
  progress: {
    channel: "Bot walio kazini",
    stopping: "Inasimamisha",
    failed: "Imeshindwa kusimamisha. Fungua Novogent",
  },
  board: {
    choose: "Chagua",
  },
  chat: {
    select: "Chagua maandishi",
    selectHint: "Shikilia neno, kisha uburute hadi la mwisho unalotaka.",
    emojiHint: "Andika emoji yoyote kutoka kwenye kibodi yako.",
  },
  groups: {
    link: {
      title: "Simu hii haijui eneo hilo la kazi",
      body: "Kiungo hiki ni cha {{host}}. Ongeza eneo hilo la kazi na uingie, kisha ufungue kiungo tena.",
    },
  },
  cards: {
    frameAsks: "Ungependa ukurasa huu uendelee?",
    frameOpens: "Ungependa kufungua anwani hii?",
    frameSends: "Ungependa kumtumia Bot hii?",
    frameYes: "Endelea",
  },
  company: {
    moveUnder: "Hamishia chini ya mwingine",
    moved: "{{name}} sasa anaripoti kwa {{to}}.",
    movedToTop: "{{name}} sasa haripoti kwa yeyote.",
  },
  abilities: {
    toApp: "Inarudi kwenye programu ili kumaliza kuingia kwenye {{service}}.",
    openApp: "Fungua programu",
    shareCode: "Hifadhi au shiriki msimbo",
    codeName: "msimbo",
    shareFailed: "Imeshindwa kushiriki msimbo. Jaribu tena.",
  },
  settings: {
    textSize: "Hufuata ukubwa wa maandishi uliowekwa kwenye mipangilio ya simu.",
    otherPerson: "Mtu mwingine ameingia huko. Ingia kwa akaunti yako mwenyewe.",
    passkeyInBrowser: "Hufungua eneo hili la kazi kwenye kivinjari cha simu yako.",
    pairAnother: "Ingiza simu nyingine bila kuandika anwani wala nenosiri.",
    sendLink: "Tuma kiungo",
    openPhoneSettings: "Fungua mipangilio ya simu",
    notifyAlways:
      "Novogent hukuarifu Bot akimaliza, akikuhitaji au akiwa na habari za utaratibu, hata ikiwa imefungwa.",
    notifyWhileOpen:
      "Novogent hukuarifu Bot akimaliza, akikuhitaji au akiwa na habari za utaratibu, programu ikiwa wazi. Ikifungwa, hakuna kinachofika hapa.",
    notifyUnsupported:
      "Simu hii haina huduma za Google Play, ambazo hubeba arifa, kwa hiyo hakuna zinazofika hapa.",
    menuHint:
      "Hamisha ukurasa au kikundi kwa kitufe chake cha machaguo. Kurasa zilizofichwa hubaki kwenye Zaidi.",
    menuEmpty: "Bado hakuna kurasa. Hamishia mmoja hapa kwa kitufe chake cha machaguo.",
    menuAllShown: "Kurasa zote ziko kwenye menyu.",
    moveTo: "Hamishia kwenye {{name}}",
    colour: {
      title: "Chagua rangi",
      use: "Tumia rangi hii",
      hue: "Aina ya rangi",
      saturation: "Ukolezo",
      brightness: "Mwangaza",
    },
  },
  voice: {
    micDenied:
      "Programu hairuhusiwi kutumia maikrofoni. Iruhusu kwenye mipangilio ya simu. Bado unaweza kuandika.",
    paused: "Kitu kingine kwenye simu yako kimechukua sauti. Simu imesubirishwa.",
    resume: "Endelea na simu",
    speed: "Kasi ya kucheza {{speed}}",
    tooLong: "Rekodi hii ni ndefu mno kuchezwa hapa. Ifungue kutoka Faili.",
    gestures:
      "Gusa ili kubofya, gusa na ushikilie ili kubofya kulia, na uburute ili kuchagua. Vidole viwili husogeza, na kubana kwa vidole hukuza.",
    whole: "Onyesha skrini nzima",
  },
  apps: {
    saves: "Ungependa kuhifadhi faili hii?",
    noMicrophone:
      "Programu hairuhusiwi kutumia maikrofoni. Iruhusu kwenye mipangilio ya simu, kisha ujaribu tena.",
  },
  server: {
    workspaceThere:
      "Eneo hili la kazi hufunguka kwenye kompyuta ya seva yenyewe tu. Weka ufikiaji wa mbali kwenye mipangilio yake huko ili kulifungua hapa.",
    copyCode: "Nakili msimbo",
    codeCopied: "Umenakiliwa",
    sendThere: "Itume kwa kifaa kingine",
    leavingPhone:
      "Simu hii itapoteza eneo la kazi lililo {{address}}. Baadaye lifungue hapa kwa {{next}}.",
    leavingPhoneThere:
      "Simu hii itapoteza eneo la kazi. Baadaye litafunguka kwenye kompyuta ya seva yenyewe tu, kwa http://localhost:{{port}}.",
    elsewhere: "Novogent inahamia kwenye anwani mpya. Ifungue huko baada ya muda mfupi.",
    onlyThere: "Novogent sasa hufunguka kwenye kompyuta ya seva yenyewe tu. Tumia anwani hii huko.",
    notThereYet:
      "Bado hakuna kinachojibu kwenye anwani mpya kutoka simu hii. Jaribu tena baada ya muda mfupi.",
  },
  notFound: {
    title: "Ukurasa huu haupo",
    home: "Nenda mwanzo",
  },
};
