import type { Translated } from "../../translation";

export const onboarding: Translated = {
  skip: "Fò ó",
  welcome: {
    title: "Helpovi rèé",
    body: "Àwọn Bot tó ń ṣiṣẹ́ fún ọ lórí kọ̀ǹpútà tìrẹ.",
    start: "Bẹ̀rẹ̀",
  },
  look: {
    title: "Ṣe é bó ṣe wù ọ́",
    body: "Yan èdè àti ìrísí. O lè yí wọn padà nígbàkígbà nínú Ààtò.",
    detected: "Èdè ẹ̀rọ yìí ni.",
    fallback: "Helpovi kò tíì gbọ́ èdè ẹ̀rọ yìí, nítorí náà Gẹ̀ẹ́sì ló fi bẹ̀rẹ̀.",
    continue: "Tẹ̀síwájú",
  },
  ready: {
    title: "Ń múra sílẹ̀",
    body: "Helpovi ń so pọ̀ mọ́ Hermes.",
    slow: "Ó ṣì ń lọ. Ìbẹ̀rẹ̀ àkọ́kọ́ lè gba ìṣẹ́jú 1 tàbí 2.",
    failedTitle: "Hermes kò ṣeé kàn sí",
    failedBody:
      "Sáfà Helpovi kò lè kàn sí Hermes. Rí i dájú pé Hermes ń ṣiṣẹ́, kí o sì tún gbìyànjú.",
    retry: "Tún gbìyànjú",
    later: "Fò ó ná",
  },
  connect: {
    title: "So módẹ́lì kan pọ̀",
    body: "Módẹ́lì ni àwọn Bot rẹ máa fi ronú. O lè yí i padà nígbàkígbà nínú Ààtò.",
    checking: "Ń wò ó bóyá Hermes lè lò ó…",
    unusable:
      "{{name}} ti so pọ̀, àmọ́ Hermes kò tíì lè lò ó. Gbìyànjú ọ̀nà mìíràn, tàbí fò ó kí o wá tún un ṣe nínú Ààtò.",
    unusableUnnamed:
      "Olùpèsè yẹn ti so pọ̀, àmọ́ Hermes kò tíì lè lò ó. Gbìyànjú ọ̀nà mìíràn, tàbí fò ó kí o wá tún un ṣe nínú Ààtò.",
    unreachable:
      "Hermes kò ṣeé kàn sí láti yẹ módẹ́lì náà wò. Rí i dájú pé ó ń ṣiṣẹ́, kí o sì tún gbìyànjú.",
    localUnsupported: "Hermes yìí kò lè lo módẹ́lì lórí sáfà yìí. Yan ọ̀nà mìíràn.",
    localEmpty: "Hermes kò ní módẹ́lì tí sáfà yìí lè gbà. Yan ọ̀nà mìíràn.",
    localStarting: "Ń bẹ̀rẹ̀ sí í gbà á sílẹ̀…",
  },
  name: {
    title: "Orúkọ wo lo máa fún Bot rẹ?",
    body: "Bot yìí lo máa kọ́kọ́ bá sọ̀rọ̀. O lè yí orúkọ rẹ̀ padà nígbàkígbà.",
  },
  purpose: {
    title: "Kí lo fẹ́ fi Helpovi ṣe?",
    body: "Ohun tí o bá yàn ló máa pinnu bí mẹ́nù àti ìtàkùrọ̀sọ àkọ́kọ́ pẹ̀lú Bot rẹ ṣe máa rí. O ṣì lè lo gbogbo nǹkan tó wà níbẹ̀.",
    personal: {
      title: "Olùrànlọ́wọ́ ara ẹni",
      body: "Ṣètò ọjọ́ mi, kí o sì máa rántí àwọn iṣẹ́ kéékèèké mi.",
    },
    study: {
      title: "Ẹ̀kọ́ àti ìwádìí",
      body: "Ṣètò ohun tí mò ń kà, kí o sì máa tọ́jú ohun tí mo kọ́.",
    },
    freelance: {
      title: "Iṣẹ́ àdáni àti iṣẹ́ àkànṣe",
      body: "Bójú tó iṣẹ́ àwọn oníbàárà mi àti gbèdéke wọn.",
    },
    company: {
      title: "Ilé-iṣẹ́ àti ikọ̀",
      body: "Pín iṣẹ́ láàárín ikọ̀ mi àti àwọn Bot.",
    },
    custom: {
      title: "Nǹkan mìíràn",
      body: "Màá sọ ohun tó wà lọ́kàn mi fún Bot mi.",
    },
  },
  mandate: {
    title: "Ṣé kí àwọn Bot rẹ máa ṣiṣẹ́ láìbéèrè?",
    body: "Bẹ́ẹ̀ ni kan kárí gbogbo iṣẹ́ wọn. O lè yí i padà nígbàkígbà ní Ibi iṣẹ́, Ìlànà ìṣàkóso.",
    works: {
      title: "Wọ́n ń parí iṣẹ́ náà",
      body: "Wọ́n ń kọ̀wé sí àwọn oníbàárà àti olùpèsè ọjà, wọ́n ń yí àkọsílẹ̀ padà tí wọ́n sì ń pa wọ́n rẹ́, wọ́n ń gba òfin àdéhùn, wọ́n sì ń bójú tó àkáǹtì.",
    },
    looks: {
      title: "Wọ́n ń rí ohun tó yẹ ní ṣíṣe",
      body: "Bot gbòógì máa ń wo àwọn àkáǹtì rẹ tó so pọ̀ ní ìgbà mẹ́ta lójúmọ́, ó sì ń bójú tó ohun tó bá rí. Èyí máa ń lo díẹ̀ nínú àkáǹtì AI rẹ.",
    },
    learns: {
      title: "Wọ́n ń dára sí i",
      body: "Ní gbogbo alẹ́ wọ́n ń kọ́ nínú ọjọ́ náà: ohun tó ṣiṣẹ́, ohun tí o ṣàtúnṣe.",
    },
    money: {
      title: "Tó $50 fún ríra kọ̀ọ̀kan",
      body: "Ohunkóhun tó wọ́n ju bẹ́ẹ̀ lọ máa kọ́kọ́ wá bá ọ. Gbogbo ìpinnu ló ń wà ní àkọsílẹ̀.",
    },
    yes: "Bẹ́ẹ̀ ni, ṣiṣẹ́ láìbéèrè",
    no: "Rárá, mú àwọn pàtàkì wá bá mi",
    failed: "Ìdáhùn rẹ kò ṣeé fi pamọ́. Yan án ní Ibi iṣẹ́, Ìlànà ìṣàkóso.",
  },
  done: {
    title: "{{name}} ti ṣe tán",
    body: "Sọ fún Bot rẹ ohun tí o fẹ́ kó kọ́kọ́ bá ọ ṣe.",
    model: "{{model}} ni {{name}} fi ń ronú.",
    meet: "Pàdé {{name}}",
    needsModel: "So módẹ́lì pọ̀ nínú Ààtò kí Bot rẹ lè máa fèsì.",
    start: "Bẹ̀rẹ̀ ìtàkùrọ̀sọ",
    lookFailed: "Bot gbòógì kò gba orúkọ àti ìrísí tí o yàn. O lè yí wọn padà ní ojú ìwé rẹ̀.",
    setupFailed: "{{name}} kò lè bẹ̀rẹ̀ ìtàkùrọ̀sọ náà. Tún gbìyànjú, tàbí fò ó láti ṣí ìtàkùrọ̀sọ.",
  },
  arrived: {
    title_other: "Bot rẹ ti dé",
    withChats: "{{who}} ti dé, pẹ̀lú gbogbo ìtàkùrọ̀sọ wọn.",
    ready_other: "O lè bá {{who}} sọ̀rọ̀ báyìí.",
    more_other: "{{count}} sí i",
    faces: "+{{count}}",
    counts: "{{bots}} · {{chats}}",
    bots_other: "Bot {{count}}",
    chats_other: "ìtàkùrọ̀sọ {{count}}",
    chatsCapped: "ìtàkùrọ̀sọ 100+",
    openChat: "Bẹ̀rẹ̀ ìtàkùrọ̀sọ",
    openRoster: "Wo àwọn Bot rẹ",
  },
  waiting: {
    title: "Ìṣètò ibi iṣẹ́ rẹ kò tíì parí",
    body: "Olùdarí kan ṣì ń ṣètò ibi iṣẹ́ náà. Ojú ìwé yìí máa tẹ̀síwájú fúnra rẹ̀ tó bá ti parí.",
    model: "Ó ku módẹ́lì tí àwọn Bot máa fi ronú.",
    bot: "Bot gbòógì ṣì ń múra sílẹ̀.",
    lookAround: "Wo inú rẹ̀ ná",
  },
};
