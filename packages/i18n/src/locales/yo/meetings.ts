import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Àkíyèsí fún {{company}}",
  notice:
    "Ẹ ǹlẹ́ o, mo jẹ́ olùrànlọ́wọ́ AI ti {{company}}, mo sì ń kọ àkíyèsí nínú ìpè yìí fún ẹni tó ní kí n ṣe é. Mò ń ka ọ̀rọ̀ ìsàlẹ̀ Google, mi ò ká ohùn tàbí fídíò sílẹ̀. Tí ẹ kò bá fẹ́ kí n kọ àkíyèsí, ẹ yọ mí kúrò nínú ìpè náà.",
  title: "Àkíyèsí ìpàdé",
  untitled: "Ìpè Google Meet",
  intro:
    "Rán {{name}} lọ sínú ìpè Google Meet tí o bẹ̀rẹ̀ tàbí tí wọ́n pè ọ́ sí. Lẹ́yìn náà, àkópọ̀, ìpinnu àti iṣẹ́ á wà níbí.",
  loadError: "Àwọn ìpàdé rẹ kò ṣeé ṣí.",
  setUp: {
    title: "Múra {{name}} sílẹ̀ fún ìpè",
    body: "{{name}} nílò àfikún Google Meet fún Hermes Agent àti aṣàwákiri tirẹ̀. Ìgbàsílẹ̀ náà máa gba ìṣẹ́jú díẹ̀, ọ̀fẹ́ sì ni.",
    action: "Ṣètò rẹ̀",
    working: "Ń múra sílẹ̀ fún ìpè. Èyí máa gba ìṣẹ́jú díẹ̀, o sì lè kúrò lójú ìwé yìí.",
    failed: "Ìṣètò náà kò parí. Rí i dájú pé sáfà ní ìsopọ̀ àti àyè tó ṣófo, kí o sì tún gbìyànjú.",
    failedStart: "Ìṣètò náà kò ṣeé bẹ̀rẹ̀.",
    owner: "Olùdarí kan gbọ́dọ̀ kọ́kọ́ ṣètò èyí. Títẹ bọ́tìnì kan lójú ìwé yìí ti tó.",
  },
  unfit: {
    title: "{{name}} kò lè wọ ìpè níbí",
    body: "Kọ̀ǹpútà rẹ̀, tàbí ẹ̀yà àfikún Google Meet tó wà lórí rẹ̀, kò bá èyí mu. Ìmúdójúìwọ̀n Novogent lè dá a padà.",
  },
  away: "Kọ̀ǹpútà {{name}} kò dáhùn báyìí, nítorí náà kò lè wọ ìpè.",
  noRight: "O lè ka àkíyèsí rẹ níbí. Láti rán {{name}} lọ sínú ìpè, o nílò ẹ̀tọ́ láti fún un ní iṣẹ́.",
  start: {
    title: "Kọ àkíyèsí nínú ìpè kan",
    link: "Líǹkì Google Meet",
    linkHint: "Ìpè kan lẹ́ẹ̀kan, bíi meet.google.com/abc-defg-hij",
    language: "Èdè tí ẹ ń sọ nínú ìpè náà",
    action: "Kọ àkíyèsí",
    failed: "{{name}} kò ṣeé rán lọ sínú ìpè náà. Tún gbìyànjú.",
    refused: {
      link: "Èyí kì í ṣe líǹkì ìpè Google Meet. Ṣàdàkọ rẹ̀ láti inú ìwé ìpè tàbí láti inú ìpè náà fúnra rẹ̀.",
      busy: "Bot kan ti wà nínú ìpè fún ẹnì kan níbí. Ìpè kan ṣoṣo ni Bot lè kọ àkíyèsí rẹ̀ lẹ́ẹ̀kan.",
      held: "{{name}} dúró ná, tàbí ìṣúná rẹ̀ fún oṣù yìí ti tán.",
      notReady: "{{name}} kò tíì ṣe tán fún ìpè. Tún wo ojú ìwé yìí láìpẹ́.",
    },
  },
  upcoming: {
    title: "Láti inú kàlẹ́ńdà rẹ",
    footer: "Àwọn ìpè tó wà ní wákàtí 24 tó ń bọ̀. Yan ọ̀kan, kí o sì tẹ “Kọ àkíyèsí”.",
    none: "Kò sí ìpè Google Meet ní wákàtí 24 tó ń bọ̀.",
    failed: "Kàlẹ́ńdà rẹ kò ṣeé kà.",
    connect: "So Google Calendar rẹ pọ̀",
    connectNote: "Nígbà náà o máa lè yan ìpè níbí dípò kí o lẹ líǹkì rẹ̀.",
  },
  facts: {
    title: "Kí o tó bẹ̀rẹ̀",
    notice:
      "{{name}} máa kọ́kọ́ kọ ọ́ sínú ìtàkùrọ̀sọ ìpè náà pé òun ń kọ àkíyèsí. Tí kò bá lè kọ ọ́, á jáde láìkọ àkíyèsí kankan.",
    enters:
      "Ó máa wọlé pẹ̀lú orúkọ tó sọ pé ó ń kọ àkíyèsí, ẹnì kan nínú ìpè náà sì gbọ́dọ̀ jẹ́ kó wọlé. Tó bá ti dúró lẹ́nu ọ̀nà fún ìṣẹ́jú {{minutes}}, á lọ.",
    server: "Google Meet lè kọ sáfà tó wà ní data center. O máa rí i níbí tó bá ṣẹlẹ̀.",
    source:
      "Ọ̀rọ̀ ìsàlẹ̀ Google fúnra rẹ̀ ni àkíyèsí náà ti ń wá, nítorí náà orúkọ tàbí nọ́ńbà kan lè má tọ́. Kò sí ohùn tàbí fídíò tó ń wọ ìpamọ́.",
    kept: "Ọ̀rọ̀ inú ìpè náà máa wà nípamọ́ fún ọjọ́ {{days}}, fún ìwọ nìkan, lẹ́yìn náà á parẹ́. Olùpèsè AI tí {{name}} ń lò máa kà á lẹ́ẹ̀kan láti kọ àkíyèsí náà.",
  },
  list: {
    title: "Àwọn ìpè rẹ",
    footer:
      "Ìwọ nìkan lo ń rí wọn. Àkíyèsí náà máa wà títí o fi máa pa wọ́n rẹ́ tàbí títí Bot náà á fi kúrò pátápátá.",
    empty: "Kò tíì sí ìpè.",
  },
  stage: {
    starting: "Ń wọ inú ìpè náà",
    waiting: "Ń dúró kí wọ́n jẹ́ kó wọlé",
    joined: "Ń sọ fún àwọn tó wà nínú ìpè náà",
    noting: "Ń kọ àkíyèsí",
    notingFor_other: "Ó ti ń kọ àkíyèsí fún ìṣẹ́jú {{count}}",
    writing: "Ń ṣe àkójọ àkíyèsí náà",
    done: "Àkíyèsí náà ti ṣe tán",
    failed: "Àkíyèsí náà kò ṣeé kọ",
    empty: "Kò sí ẹni tó sọ̀rọ̀, nítorí náà kò sí àkíyèsí",
    ended: "Ó ti parí",
  },
  hint: {
    waiting: "Jẹ́ kó wọlé láti inú ìpè náà. Orúkọ rẹ̀ níbẹ̀ sọ pé ó ń kọ àkíyèsí.",
    captions: "Ọ̀rọ̀ ìsàlẹ̀ Google kò tàn, nítorí náà kò tíì sí ohun tó wọ àkọsílẹ̀.",
    language: "Ọ̀rọ̀ ìsàlẹ̀ Google ṣì wà ní èdè mìíràn tó yàtọ̀ sí èyí tí o yàn.",
  },
  reason: {
    nobody: "Kò sí ẹni tó jẹ́ kí {{name}} wọlé láàárín ìṣẹ́jú {{minutes}}, nítorí náà ó lọ.",
    refused:
      "Google Meet tàbí ẹni tó ni ìpè náà kò gba {{name}}. Èyí lè ṣẹlẹ̀ tí kọ̀ǹpútà rẹ̀ bá jẹ́ sáfà tó wà ní data center.",
    notice: "{{name}} kò lè kọ̀wé sínú ìtàkùrọ̀sọ ìpè náà, nítorí náà ó jáde láìkọ àkíyèsí kankan.",
    over: "Gbogbo èèyàn ti kúrò nínú ìpè náà.",
    left: "{{name}} jáde kí ìpè náà tó parí.",
    removed: "Ẹnì kan yọ {{name}} kúrò nínú ìpè náà.",
    long: "{{name}} jáde lẹ́yìn wákàtí {{hours}}, ìyẹn àkókò tó pọ̀ jù tó ń lò nínú ìpè kan.",
    unfit: "Àfikún Google Meet ti yí padà, {{name}} kò sì lè sọ mọ́ pé òun wà níbẹ̀. Kò wọlé.",
    failed: "Ìsopọ̀ pẹ̀lú ìpè náà ti já.",
  },
  trouble: {
    held: "{{name}} dúró ná, tàbí ìṣúná rẹ̀ fún oṣù yìí ti tán. Ọ̀rọ̀ náà ṣì wà nípamọ́, nítorí náà o lè tún gbìyànjú.",
    signedOut:
      "Olùpèsè AI tí {{name}} ń lò kò ní àlàyé ìwọlé fún èyí. Ọ̀rọ̀ náà ṣì wà nípamọ́, nítorí náà o lè tún gbìyànjú.",
    model: "Olùpèsè AI tí {{name}} ń lò kò mú ìdáhùn tó wúlò wá. Tún gbìyànjú.",
    interrupted: "Kọ̀ǹpútà {{name}} kò dáhùn. Tún gbìyànjú.",
  },
  leave: "Jáde báyìí",
  leaveFailed:
    "{{name}} kò gbọ́ iṣẹ́ tí o rán sí i. Yọ ọ́ kúrò nínú ìpè náà fúnra rẹ tó bá ṣì wà níbẹ̀.",
  open: "Ṣí àkíyèsí náà",
  close: "Pa dé",
  again: "Kọ àkíyèsí náà",
  againFailed: "Kíkọ kò ṣeé bẹ̀rẹ̀. Tún gbìyànjú.",
  loadOne: "Ìpè yìí kò ṣeé ṣí.",
  gone: "Ìpè yìí kò sí níbí mọ́.",
  summary: "Àkópọ̀",
  decisions: "Ìpinnu",
  tasks: {
    title: "Iṣẹ́",
    footer: "Gbogbo ẹni tó ń ṣiṣẹ́ lórí pátákó ló ń rí káàdì tó wà níbẹ̀. Ó ń sọ ẹni tó gba iṣẹ́ náà.",
    nobody: "Kò sí orúkọ ẹnikẹ́ni",
    outside: "{{who}}, kò sí ní ibi iṣẹ́ yìí",
    add: "Fi káàdì kún un",
    added: "Ó wà lórí pátákó",
    all_other: "Fi káàdì {{count}} kún un",
    failed: "Káàdì náà kò ṣeé fi kún un. Tún gbìyànjú.",
  },
  card: {
    who: "{{name}} ló gba iṣẹ́ yìí",
    when: "Ìgbà: {{when}}",
    from: "Láti inú àkíyèsí ìpè kan: {{title}}",
  },
  words: {
    title: "Ohun tí wọ́n sọ",
    footer:
      "Ó wà nípamọ́ títí di {{date}} fún ìwọ nìkan. Ẹ̀dà ìpamọ́ tó wà ṣáájú ìgbà náà ṣì máa ní wọn nínú.",
    forget: "Pa ọ̀rọ̀ náà rẹ́",
    ask: "Ṣé o fẹ́ pa ohun tí wọ́n sọ rẹ́?",
    body: "Àkíyèsí náà máa wà níbẹ̀. Kò ní ṣeé tún kọ lẹ́yìn èyí.",
    failed: "Ọ̀rọ̀ náà kò ṣeé pa rẹ́.",
  },
  delete: {
    action: "Pa ìpè yìí rẹ́",
    ask: "Ṣé o fẹ́ pa ìpè yìí rẹ́?",
    body: "Àkíyèsí àti ọ̀rọ̀ rẹ̀ máa lọ pátápátá. Káàdì tí o fi kún un máa wà níbẹ̀.",
    failed: "Ìpè náà kò ṣeé pa rẹ́.",
    done: "Ìpè ti parẹ́",
  },
};
