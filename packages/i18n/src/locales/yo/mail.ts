import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "Àdírẹ́sì ímeèlì",
  open: "Àdírẹ́sì ímeèlì {{name}}",
  none: "Kò tíì sí",
  intro:
    "Fi ímeèlì kan ránṣẹ́ sí {{name}}, kọ ohun tí o fẹ́ sí òkè rẹ̀, ìdáhùn á sì padà wá nínú ìfọ̀rọ̀wérọ̀ ímeèlì kan náà, sọ́dọ̀ rẹ nìkan. O tún máa rí iṣẹ́ náà níbí nínú áàpù.",
  loadError: "Àdírẹ́sì ímeèlì náà kò ṣeé ṣí.",
  notSetUp: {
    title: "{{name}} kò tíì ní àdírẹ́sì ímeèlì",
    body: "Olùdarí kan lè ṣètò rẹ̀ pẹ̀lú àpótí ímeèlì tí ẹ ti ní.",
  },
  address: {
    copy: "Ṣàdàkọ àdírẹ́sì náà",
    copied: "Ti ṣàdàkọ",
    contact: "Fi pamọ́ sí àwọn olùbásọ̀rọ̀",
    looked: "Ó yẹ̀ ẹ́ wò {{when}}",
    soon: "Àpótí ímeèlì náà máa gba àyẹ̀wò láàárín ìṣẹ́jú kan.",
    behind: "Àpótí ímeèlì: {{mailbox}}",
  },
  mine: {
    counts: "Ímeèlì tí o bá fi ránṣẹ́ láti {{addresses}} máa ń bẹ̀rẹ̀ iṣẹ́.",
    none: "Ímeèlì rẹ kò tíì ń bẹ̀rẹ̀ iṣẹ́. Kọ́kọ́ jẹ́rìí sí àdírẹ́sì tí o fi ń kọ̀wé.",
    open: "Àdírẹ́sì ímeèlì rẹ",
  },
  trouble: {
    signIn:
      "Àpótí ímeèlì náà kò gba ọ̀rọ̀ aṣínà rẹ̀ mọ́. Ímeèlì máa dúró níbẹ̀ títí o fi máa kọ tuntun.",
    unreachable: "Àpótí ímeèlì náà kò ṣeé kàn sí báyìí. Ímeèlì ń dúró níbẹ̀.",
    channel:
      "Bot yìí ti ń dáhùn ímeèlì báyìí bí áàpù ìfọ̀rọ̀ránṣẹ́. Pa Ímeèlì níbẹ̀, tàbí yọ àdírẹ́sì yìí kúrò.",
    missing: "Àlàyé ìwọlé àpótí ímeèlì náà kò sí mọ́. Tún ṣètò àdírẹ́sì náà.",
  },
  setUp: {
    title: "Lo àpótí ímeèlì tí o ti ní",
    change: "Yí àpótí ímeèlì padà",
    note: "Lo èyí tó jẹ́ ti Bot yìí, bí àpótí ímeèlì tuntun tí o ṣí fún un. Ímeèlì tuntun tó wá sí àdírẹ́sì {{name}} nìkan ló máa ń kà, kì í fọwọ́ kan èyí tó kù.",
    mailbox: "Àpótí ímeèlì",
    mailboxHint: "Àdírẹ́sì tí o fi ń wọlé sínú rẹ̀",
    invalid: "Kọ àdírẹ́sì náà pé, bíi ada@company.com.",
    password: "Ọ̀rọ̀ aṣínà rẹ̀",
    passwordHint:
      "Gmail, iCloud, Yahoo àti ọ̀pọ̀ olùpèsè tó ní ìwọlé ìgbésẹ̀ 2 ń béèrè ọ̀rọ̀ aṣínà áàpù níbí. O lè ṣe é nínú ààtò ààbò àpótí ímeèlì náà.",
    imap: "Sáfà fún ímeèlì tó ń wọlé (IMAP)",
    smtp: "Sáfà fún ímeèlì tó ń jáde (SMTP)",
    serverHint: "Olùpèsè ímeèlì rẹ kọ orúkọ méjèèjì sórí ojú ìwé ìrànlọ́wọ́ rẹ̀.",
    other: "Àdírẹ́sì mìíràn ni àwọn èèyàn ń kọ̀wé sí",
    otherHint:
      "Kìkì tí ímeèlì àdírẹ́sì yẹn bá ń wọ inú àpótí ímeèlì yìí, bí àdírẹ́sì ìdarí tó wà lórí domain tìrẹ. Bí kò bá rí bẹ́ẹ̀, fi í sílẹ̀ lófìfo.",
    submit: "Ṣètò rẹ̀",
    working: "Ń wọlé sínú àpótí ímeèlì náà. Èyí lè tó ìṣẹ́jú kan.",
    done: "{{name}} ti ní àdírẹ́sì ímeèlì báyìí.",
    failed: "Kò ṣeé ṣètò. Tún gbìyànjú.",
  },
  refused: {
    signIn: "Àpótí ímeèlì náà kò gba àdírẹ́sì àti ọ̀rọ̀ aṣínà yìí.",
    unreachable: "Sáfà ímeèlì náà kò dáhùn. Yẹ orúkọ sáfà méjèèjì wò.",
    channel: "Bot kan ti ń dáhùn àpótí ímeèlì yìí bí áàpù ìfọ̀rọ̀ránṣẹ́. Kọ́kọ́ pa Ímeèlì níbẹ̀.",
    missing: "Àlàyé ìwọlé náà kò ṣeé fi pamọ́. Tún gbìyànjú.",
    receiver:
      "Àpótí ímeèlì yìí kò tíì fi ẹni tó fi ímeèlì ránṣẹ́ ní tòótọ́ hàn, nítorí náà ayédèrú èèyàn lè fún Bot ní iṣẹ́. Fi ímeèlì 3, ó kéré tán, ránṣẹ́ sí i láti ọ̀dọ̀ olùpèsè ímeèlì 2 tó yàtọ̀, kí o sì tún gbìyànjú. Tó bá ṣì rí bẹ́ẹ̀, lo àpótí ímeèlì ti olùpèsè mìíràn.",
    taken: "Bot mìíràn ti ń gba ímeèlì yìí. Yan àdírẹ́sì mìíràn.",
  },
  turnOff: {
    action: "Yọ àdírẹ́sì náà kúrò",
    title: "Ṣé o fẹ́ yọ àdírẹ́sì náà kúrò?",
    body: "{{name}} kò ní ka ímeèlì tàbí dáhùn rẹ̀ mọ́, ọ̀rọ̀ aṣínà àpótí ímeèlì náà á sì kúrò níbí. Ímeèlì inú àpótí náà máa wà níbẹ̀.",
    confirm: "Yọ ọ́ kúrò",
    done: "Àdírẹ́sì náà ti kúrò.",
    failed: "Kò ṣeé yọ kúrò. Tún gbìyànjú.",
  },
  others: {
    title: "Ímeèlì láti ọ̀dọ̀ àwọn ẹlòmíràn",
    note: "Ímeèlì yìí kò bẹ̀rẹ̀ nǹkan kan, ẹnikẹ́ni kò sì rí ìdáhùn gbà. Ó máa wà nínú àtòjọ fún ọjọ́ 30.",
    empty: "Kò sí ímeèlì mìíràn tó wọlé.",
    loadError: "Ímeèlì yòókù kò ṣeé ṣí.",
    noSubject: "Kò ní àkọlé",
    reason: {
      unknown: "Kò sí ẹni tó jẹ́rìí sí àdírẹ́sì yìí níbí",
      automated: "Ẹ̀rọ ló fi í ránṣẹ́, bí èsì pé ẹnì kan kò sí níbi iṣẹ́",
      unproven: "A kò lè jẹ́rìí sí ẹni tó fi í ránṣẹ́",
      rights: "Ẹni yìí kò ní ìyọ̀ǹda láti fún Bot náà ní iṣẹ́",
      large: "Ó tóbi ju {{size}} MB lọ",
      many: "Ímeèlì láti ọ̀dọ̀ ẹni yìí ju {{count}} lọ ní wákàtí kan",
    },
    add: "Fi ẹni tó fi í ránṣẹ́ kún un",
    addTitle: "Àdírẹ́sì ta ni?",
    addNote:
      "{{address}} máa gba ímeèlì kan tó ní líǹkì. Tí ẹni náà bá ṣí i níbí nígbà tó ti wọlé, ímeèlì láti ibẹ̀ á máa bẹ̀rẹ̀ iṣẹ́. Kò sí ẹni tó máa ṣiṣẹ́ lórí ímeèlì yìí, nítorí náà ní kó tún fi í ránṣẹ́.",
    person: "Èèyàn",
    choose: "Yan ẹnì kan",
    send: "Fi líǹkì náà ránṣẹ́",
    sent: "Líǹkì náà ti ń lọ sí {{address}}.",
    delete: "Pa rẹ́",
    deleteLabel: "Pa ímeèlì “{{subject}}” rẹ́",
    deleted: "Ó ti lọ sínú ìdọ̀tí àpótí ímeèlì náà.",
    onlyHere: "Ó ti kúrò nínú àtòjọ yìí. Ímeèlì náà fúnra rẹ̀ ṣì wà nínú àpótí ímeèlì.",
    deleteFailed: "Kò ṣeé pa rẹ́. Tún gbìyànjú.",
  },
  my: {
    title: "Àdírẹ́sì ímeèlì rẹ",
    row: "Ímeèlì tí o bá fi ránṣẹ́ sí Bot kan láti ọ̀kan nínú ìwọ̀nyí máa ń bẹ̀rẹ̀ iṣẹ́",
    intro:
      "Bot tó ní àdírẹ́sì ímeèlì máa ń ṣiṣẹ́ lórí ohun tí o bá fi ránṣẹ́ sí i. Ó máa gbà pé ìwọ lo ni ímeèlì kan kìkì tó bá wá láti àdírẹ́sì tí o jẹ́rìí sí níbí. Ọ̀rọ̀ inú rẹ̀ á wà nínú ìtàkùrọ̀sọ rẹ, orúkọ ẹni tó fi í ránṣẹ́ àti àkọlé rẹ̀ á sì wà nípamọ́ fún ọjọ́ 90, kí ímeèlì rẹ tó kàn nínú ìfọ̀rọ̀wérọ̀ kan náà lè tẹ̀síwájú níbẹ̀.",
    loadError: "Àwọn àdírẹ́sì rẹ kò ṣeé ṣí.",
    empty: "O kò tíì jẹ́rìí sí àdírẹ́sì kankan.",
    confirmed: "O ti jẹ́rìí sí i",
    waiting: "Ń dúró kí o ṣí líǹkì náà",
    remove: "Yọ ọ́ kúrò",
    removeLabel: "Yọ {{address}} kúrò",
    removed: "{{address}} kò ní bẹ̀rẹ̀ iṣẹ́ mọ́.",
    removeFailed: "Kò ṣeé yọ kúrò. Tún gbìyànjú.",
    label: "Fi àdírẹ́sì kún un",
    hint: "O máa gba ímeèlì kan tó ní líǹkì tó ń ṣiṣẹ́ fún ọjọ́ kan.",
    add: "Fi líǹkì náà ránṣẹ́",
    sent: "Líǹkì náà ti ń lọ sí {{address}}.",
    again: "Tún fi ránṣẹ́",
    confirmTitle: "Jẹ́rìí sí àdírẹ́sì rẹ",
    confirmBody:
      "Ímeèlì láti àdírẹ́sì tí líǹkì yìí lọ sí máa bẹ̀rẹ̀ iṣẹ́ lórúkọ rẹ. Jẹ́rìí sí i kìkì tí ìwọ bá béèrè líǹkì yìí tàbí tí olùdarí kan bá fi í ránṣẹ́ nítorí rẹ.",
    confirm: "Jẹ́rìí sí i",
    done: "Ímeèlì láti {{address}} ti ń bẹ̀rẹ̀ iṣẹ́ báyìí.",
    expired:
      "Líǹkì yìí ti pẹ́ jù, ẹnì kan ti lò ó, tàbí àkáǹtì ẹlòmíràn ló lọ sí. Béèrè tuntun nísàlẹ̀.",
    confirmFailed: "Kò ṣeé jẹ́rìí sí. Tún gbìyànjú.",
  },
  link: {
    noMailbox:
      "Kò tíì sí Bot tí o lè kọ̀wé sí tó ní àdírẹ́sì ímeèlì, nítorí náà kò sí ohun tó lè fi líǹkì náà ránṣẹ́.",
    tooMany:
      "Àdírẹ́sì tàbí líǹkì ti pọ̀ jù báyìí. Tún gbìyànjú ní wákàtí kan sí i, tàbí yọ ọ̀kan kúrò.",
    taken: "Àkáǹtì kan ti jẹ́rìí sí àdírẹ́sì yìí tẹ́lẹ̀.",
    unsent: "Ímeèlì náà kò ṣeé fi ránṣẹ́. Yẹ àdírẹ́sì náà wò kí o sì tún gbìyànjú.",
    failed: "Líǹkì náà kò ṣeé fi ránṣẹ́. Tún gbìyànjú.",
  },
  notice: {
    list: "Ímeèlì lórúkọ rẹ",
    title: {
      unproven: "Ímeèlì kan wọlé lórúkọ rẹ, a kò sì lè jẹ́rìí sí i",
      unknown: "Ímeèlì kan lórúkọ rẹ kò bẹ̀rẹ̀ nǹkan kan",
      automated: "Ímeèlì aládàáṣiṣẹ́ kan lórúkọ rẹ kò bẹ̀rẹ̀ nǹkan kan",
      rights: "O kò lè fi ímeèlì fún {{name}} ní iṣẹ́",
      large: "Ímeèlì rẹ tóbi jù fún {{name}}",
      many: "O fi ímeèlì púpọ̀ ránṣẹ́ sí {{name}} ní wákàtí kan",
      read: "{{name}} kò lè ka ímeèlì rẹ",
      work: "{{name}} kò parí iṣẹ́ inú ímeèlì rẹ",
      unsent: "Ìdáhùn {{name}} sí ímeèlì rẹ lè má tíì dé",
    },
    body: {
      unproven:
        "Kò sí ohun tó bẹ̀rẹ̀, ẹnikẹ́ni kò sì rí ìdáhùn gbà. Tó bá jẹ́ ìwọ lo fi í ránṣẹ́, fi àdírẹ́sì {{name}} sí àyè ẹni tó ń lọ sọ́dọ̀, kí o sì tún fi í ránṣẹ́. Tó bá ti wà níbẹ̀ tẹ́lẹ̀, olùpèsè ímeèlì rẹ kò fi ẹ̀rí hàn pé ìwọ ni, nítorí náà kọ̀wé láti àdírẹ́sì rẹ mìíràn. Tí kì í bá ṣe ìwọ lo fi í ránṣẹ́, ẹnì kan ló lo àdírẹ́sì rẹ.",
      unknown: "Tún fi í ránṣẹ́ láti àdírẹ́sì tí o ti jẹ́rìí sí.",
      automated:
        "Kò sí ohun tí o máa ṣe, àyàfi tí ìwọ fúnra rẹ bá kọ ọ́. Nígbà náà, tún fi í ránṣẹ́ bí ímeèlì tuntun.",
      rights: "Béèrè lọ́wọ́ olùdarí kan fún ẹ̀tọ́ láti fún Bot yìí ní iṣẹ́, kí o sì tún fi í ránṣẹ́.",
      large:
        "Ímeèlì tó tó {{size}} MB ló ń wọlé, ó pọ̀ jù. Fi í ránṣẹ́ pẹ̀lú fáìlì tó kéré sí i, tàbí fi wọ́n kún ìtàkùrọ̀sọ.",
      many: "Èyí ti ju {{count}} tó wà fún wákàtí kan lọ, kò sì sí ẹni tó ṣiṣẹ́ lórí rẹ̀. Tún fi í ránṣẹ́ tó bá yá.",
      read: "Kò sí nínú àpótí ímeèlì mọ́, tàbí a kò lè tún jẹ́rìí sí ẹni tó fi í ránṣẹ́. Fi í ránṣẹ́ lẹ́ẹ̀kan sí i.",
      work: "Ṣí ìtàkùrọ̀sọ náà láti wo ibi tó dé, tàbí tún fi ímeèlì náà ránṣẹ́.",
      unsent: "Kò lọ lẹ́ẹ̀kejì. O lè kà á nínú ìtàkùrọ̀sọ náà.",
    },
    line: "“{{subject}}” sí {{address}}, {{when}}",
    seen: "Parí",
    seenFailed: "Kò ṣeé gbé kúrò. Tún gbìyànjú.",
  },
  chat: {
    line: "Ímeèlì láti ọ̀dọ̀ {{name}}: {{subject}}",
    noSubject: "Ímeèlì láti ọ̀dọ̀ {{name}}",
    files: "Pẹ̀lú rẹ̀: {{files}}",
  },
  letter: {
    answer: "{{name}} dáhùn èyí nínú Novogent. Gbogbo ìtàkùrọ̀sọ náà: {{url}}",
    confirmSubject: "Jẹ́rìí sí àdírẹ́sì ímeèlì rẹ fún Novogent",
    confirm:
      "Ẹ ǹlẹ́ o,\n\ntí o bá jẹ́rìí sí {{address}}, o lè máa fi ímeèlì ránṣẹ́ sí {{name}} láti ibẹ̀, kí o sì rí ìdáhùn gbà níbí.\n\nṢí líǹkì yìí nígbà tí o ti wọlé sínú àkáǹtì Novogent tìrẹ. Ó ń ṣiṣẹ́ fún ọjọ́ kan:\n{{url}}\n\nTí o kò bá mọ ohun tí èyí dá lé, má ṣe nǹkan kan.",
  },
};
