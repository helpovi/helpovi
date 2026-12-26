import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "O wọlé gẹ́gẹ́ bí {{name}}",
    workspaces: "Àwọn ibi iṣẹ́ rẹ",
    remove: "Yọ ọ́ kúrò lórí fóònù yìí",
    connected: "Novogent wà ní {{host}}.",
    offline: "{{host}} kò dáhùn. Yẹ ìsopọ̀ rẹ wò, tàbí bóyá sáfà wà ní títàn.",
    serverTooOld: {
      title: "Ó yẹ kí ibi iṣẹ́ yìí dójú ìwọ̀n",
      body: "{{host}} ń lo Novogent tó pẹ́ ju èyí tí áàpù yìí ń bá ṣiṣẹ́ lọ. Olùdarí rẹ̀ lè mú un dójú ìwọ̀n lórí wẹ́ẹ̀bù, ní Ààtò > Sáfà.",
    },
    appTooOld: {
      title: "Ó yẹ kí áàpù yìí dójú ìwọ̀n",
      reopen:
        "{{host}} ń lo Novogent tó tuntun jù, ìmúdójúìwọ̀n náà sì wà níbẹ̀. Pa áàpù náà dé kí o sì tún ṣí i.",
      install:
        "{{host}} ń lo Novogent tó tuntun ju èyí tí áàpù yìí ń bá ṣiṣẹ́ lọ. Fi áàpù tó tuntun jù sórí ẹ̀rọ, kí o sì tún ṣí i.",
    },
  },
  signIn: {
    title: "Wọlé sí {{host}}",
    waiting: "Wọlé níbẹ̀ kí o sì fọwọ́ sí kóòdù yìí. Áàpù náà máa wọlé fúnra rẹ̀.",
    wrongPassword: "Ímeèlì tàbí ọ̀rọ̀ aṣínà náà kò tọ́.",
    tooMany: "O ti gbìyànjú jù. Dúró fún ìṣẹ́jú kan kí o sì tún gbìyànjú.",
    denied: "A kọ ìwọlé náà nínú aṣàwákiri.",
    expired: "Àkókò kóòdù náà kọjá kí o tó fọwọ́ sí i. Tún gbìyànjú.",
    failed: "Ìwọlé náà kò ṣiṣẹ́. Yẹ ìsopọ̀ rẹ wò kí o sì tún gbìyànjú.",
  },
  pair: {
    scan: "Ka kóòdù",
    where: "Lórí kọ̀ǹpútà tí o ti wọlé, ṣí Ààtò > Ìwọlé àti ààbò, kí o sì fi kóòdù hàn.",
    body: "Tẹ̀síwájú kìkì tí o bá ṣẹ̀ṣẹ̀ fi kámẹ́rà ka kóòdù láti inú Novogent tìrẹ.",
    noCamera:
      "Áàpù náà kò ní ìyọ̀ǹda láti lo kámẹ́rà. Gbà á láàyè nínú ààtò fóònù rẹ, tàbí kọ àdírẹ́sì náà.",
    unreachable: "{{host}} kò dáhùn. Rí i dájú pé fóònù rẹ wà lórí ayélujára, tó sì lè dé ibẹ̀.",
    used: "Àkókò kóòdù yìí ti kọjá, tàbí ẹnì kan ti lò ó. Fi tuntun hàn kí o sì fi kámẹ́rà kà á.",
    other:
      "Kóòdù yìí jẹ́ ti àkáǹtì mìíràn ní {{host}}. Láti yí àkáǹtì padà lórí fóònù yìí, kọ́kọ́ jáde níbẹ̀.",
    failed: "Ìwọlé náà kò ṣiṣẹ́. Tún gbìyànjú.",
  },
  lock: {
    title: "Títì áàpù",
    body: "Áàpù náà máa béèrè ojú rẹ, ìka ọwọ́ rẹ tàbí kóòdù fóònù rẹ nígbà tí o bá padà sínú rẹ̀, ojú ìwé yíyí áàpù padà á sì bo ohun tó wà nínú rẹ̀ mọ́lẹ̀.",
    bodyAndroid:
      "Áàpù náà máa béèrè ojú rẹ, ìka ọwọ́ rẹ tàbí títì ojú ẹ̀rọ rẹ nígbà tí o bá padà sínú rẹ̀. Ojú ìwé yíyí áàpù padà máa bo ohun tó wà nínú rẹ̀ mọ́lẹ̀, kò sì ní ṣeé ya àwòrán ojú áàpù náà.",
    noPasscode: "Kọ́kọ́ ṣètò títì ojú ẹ̀rọ nínú ààtò fóònù rẹ.",
    locked: "Novogent wà ní títì",
    unlock: "Ṣí i",
    ask: "Ṣí títì Novogent",
  },
  files: {
    from: "Láti ibo?",
    library: "Àwòrán àti fídíò",
    camera: "Ya àwòrán",
    documents: "Fáìlì",
    paste: "Lẹ àwòrán",
    noPicture: "Kò sí àwòrán tí o ṣàdàkọ.",
    noCamera: "Áàpù náà kò ní ìyọ̀ǹda láti lo kámẹ́rà. Gbà á láàyè nínú ààtò fóònù rẹ.",
    notRead: "Fáìlì yẹn kò ṣeé kà. Tún gbìyànjú.",
    sending: "{{percent}}%",
    share: "Fi pamọ́ tàbí pín in",
    shareNamed: "Fi {{name}} pamọ́ tàbí pín in",
    openElsewhere: "Ṣí i nínú áàpù mìíràn",
    noApp: "Kò sí áàpù lórí fóònù yìí tó lè ṣí {{name}}.",
    refused: "O kò ní ìyọ̀ǹda láti ṣí fáìlì yìí.",
    options: "Asẹ́ àti títò",
    seek: "Ibi tó dé nínú {{name}}",
    zoom: "Fi ìka 2 fẹ̀ ẹ́ tàbí tẹ̀ ẹ́ lẹ́ẹ̀mejì láti wò ó dáadáa.",
  },
  push: {
    blocked:
      "Fóònù rẹ ń dènà ìfitónilétí Novogent. Gbà wọ́n láàyè nínú ààtò fóònù rẹ, kí o sì tan èyí.",
    noPush: "Fóònù yìí kò lè forúkọ sílẹ̀ fún ìfitónilétí lọ́dọ̀ Google Play. Tún gbìyànjú tó bá yá.",
    general: "Ìròyìn wà fún ọ. Ṣí Novogent láti rí i.",
    sending: "Ń fi ìdáhùn rẹ ránṣẹ́",
    failed: "Ìdáhùn rẹ kò wọlé. Ṣí Novogent láti dáhùn.",
    gone: "Ohun tí ìfitónilétí yìí dá lé kò sí níbí mọ́.",
    channel: {
      requests: "Ìbéèrè àti ìpinnu",
      messages: "Àtẹ̀jíṣẹ́",
      calls: "Ìpè tí o kò gbé",
      routines: "Iṣẹ́ déédéé",
      company: "Iṣẹ́ àti ìṣúná",
    },
  },
  progress: {
    channel: "Àwọn Bot tó ń ṣiṣẹ́",
    stopping: "Ń dúró",
    failed: "Kò ṣeé dá dúró. Ṣí Novogent",
  },
  board: {
    choose: "Yan",
  },
  chat: {
    select: "Yan ọ̀rọ̀",
    selectHint: "Tẹ ọ̀rọ̀ kan mọ́lẹ̀ kí o sì fà á dé èyí tó kẹ́yìn tí o fẹ́.",
    emojiHint: "Kọ emoji èyíkéyìí láti orí bọ́tìnì fóònù rẹ.",
  },
  groups: {
    link: {
      title: "Fóònù yìí kò mọ ibi iṣẹ́ yẹn",
      body: "{{host}} ló ni líǹkì náà. Fi ibi iṣẹ́ yẹn kún un kí o sì wọlé síbẹ̀, lẹ́yìn náà tún ṣí líǹkì náà.",
    },
  },
  cards: {
    frameAsks: "Ṣé kí ojú ìwé yìí tẹ̀síwájú?",
    frameOpens: "Ṣé o fẹ́ ṣí àdírẹ́sì yìí?",
    frameSends: "Ṣé o fẹ́ fi èyí ránṣẹ́ sí Bot náà?",
    frameYes: "Tẹ̀síwájú",
  },
  company: {
    moveUnder: "Gbé e sábẹ́ ẹlòmíràn",
    moved: "{{name}} ń jábọ̀ fún {{to}} báyìí.",
    movedToTop: "{{name}} kò jábọ̀ fún ẹnikẹ́ni báyìí.",
  },
  abilities: {
    toApp: "Ń padà sínú áàpù láti parí ìwọlé sí {{service}}.",
    openApp: "Ṣí áàpù náà",
    shareCode: "Fi kóòdù náà pamọ́ tàbí pín in",
    codeName: "kóòdù",
    shareFailed: "Kóòdù náà kò ṣeé pín. Tún gbìyànjú.",
  },
  settings: {
    textSize: "Ó ń tẹ̀lé ìwọ̀n ọ̀rọ̀ tó wà nínú ààtò fóònù rẹ.",
    otherPerson: "Ẹlòmíràn ló wọlé níbẹ̀. Wọlé gẹ́gẹ́ bí ara rẹ.",
    passkeyInBrowser: "Ó ń ṣí ibi iṣẹ́ yìí nínú aṣàwákiri fóònù rẹ.",
    pairAnother: "Wọlé lórí fóònù mìíràn láìkọ àdírẹ́sì tàbí ọ̀rọ̀ aṣínà.",
    sendLink: "Fi líǹkì náà ránṣẹ́",
    openPhoneSettings: "Ṣí ààtò fóònù",
    notifyAlways:
      "Novogent máa jẹ́ kí o mọ̀ tí Bot bá parí, tó nílò rẹ tàbí tó ní ìròyìn láti inú iṣẹ́ déédéé kan, kódà nígbà tí áàpù bá wà ní pípa.",
    notifyWhileOpen:
      "Novogent máa jẹ́ kí o mọ̀ tí Bot bá parí, tó nílò rẹ tàbí tó ní ìròyìn láti inú iṣẹ́ déédéé kan, nígbà tí áàpù bá ṣí. Tó bá ti pa dé, kò sí ohun tó máa dé síbí.",
    notifyUnsupported:
      "Fóònù yìí kò ní Google Play services tó ń gbé ìfitónilétí, nítorí náà kò sí èyí tó máa dé síbí.",
    menuHint:
      "Fi bọ́tìnì àṣàyàn ojú ìwé tàbí ìsọ̀rí kan sún un. Ojú ìwé tí o bá bò mọ́lẹ̀ máa wà nínú “Púpọ̀ sí i”.",
    menuEmpty: "Kò tíì sí ojú ìwé. Fi bọ́tìnì àṣàyàn rẹ̀ sún ọ̀kan wá síbí.",
    menuAllShown: "Gbogbo ojú ìwé wà nínú mẹ́nù.",
    moveTo: "Sún un lọ sí {{name}}",
    colour: {
      title: "Yan àwọ̀ kan",
      use: "Lo àwọ̀ yìí",
      hue: "Irú àwọ̀",
      saturation: "Kíki àwọ̀",
      brightness: "Ìmọ́lẹ̀",
    },
  },
  voice: {
    micDenied:
      "Áàpù náà kò ní ìyọ̀ǹda láti lo gbohùngbohùn. Gbà á láàyè nínú ààtò fóònù rẹ. O ṣì lè kọ̀wé.",
    paused: "Nǹkan mìíràn lórí fóònù rẹ gba ohùn náà. Ìpè náà dúró ná.",
    resume: "Tẹ̀síwájú pẹ̀lú ìpè náà",
    speed: "Ìyára ohùn {{speed}}",
    tooLong: "Ohùn yìí gùn jù láti gbọ́ níbí. Ṣí i láti Fáìlì.",
    gestures:
      "Tẹ̀ ẹ́ láti yàn, tẹ̀ ẹ́ mọ́lẹ̀ fún bọ́tìnì ọ̀tún, fà á láti sàmì sí ọ̀rọ̀. Ìka 2 ń yí ojú ìwé, fífẹ̀ ìka 2 sì ń sọ ọ́ di ńlá.",
    whole: "Fi gbogbo ojú ẹ̀rọ hàn",
  },
  apps: {
    saves: "Ṣé o fẹ́ fi fáìlì yìí pamọ́?",
    noMicrophone:
      "Áàpù náà kò ní ìyọ̀ǹda láti lo gbohùngbohùn. Gbà á láàyè nínú ààtò fóònù rẹ, kí o sì tún gbìyànjú.",
  },
  server: {
    workspaceThere:
      "Orí kọ̀ǹpútà sáfà fúnra rẹ̀ nìkan ni ibi iṣẹ́ yìí ti ń ṣí. Láti ṣí i níbí, ṣètò ìwọlé láti òkèèrè nínú ààtò rẹ̀ níbẹ̀.",
    copyCode: "Ṣàdàkọ kóòdù náà",
    codeCopied: "Ti ṣàdàkọ",
    sendThere: "Fi í ránṣẹ́ sí ẹ̀rọ mìíràn",
    leavingPhone:
      "Fóònù yìí máa pàdánù ibi iṣẹ́ tó wà ní {{address}}. Lẹ́yìn náà, ṣí i níbí ní {{next}}.",
    leavingPhoneThere:
      "Fóònù yìí máa pàdánù ibi iṣẹ́ yìí. Lẹ́yìn náà, orí kọ̀ǹpútà sáfà fúnra rẹ̀ nìkan ló máa ti ṣí, ní http://localhost:{{port}}.",
    elsewhere: "Novogent ń kó lọ sí àdírẹ́sì tuntun. Ṣí i níbẹ̀ láìpẹ́.",
    onlyThere: "Orí kọ̀ǹpútà sáfà fúnra rẹ̀ nìkan ni Novogent ti ń ṣí báyìí. Lo àdírẹ́sì yìí níbẹ̀.",
    notThereYet: "Kò tíì sí ohun tó ń dáhùn fóònù yìí ní àdírẹ́sì tuntun. Tún gbìyànjú láìpẹ́.",
  },
  notFound: {
    title: "Ojú ìwé yìí kò sí",
    home: "Lọ sí ìbẹ̀rẹ̀",
  },
};
