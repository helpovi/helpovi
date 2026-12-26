import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "Anwani ya barua pepe",
  open: "Anwani ya barua pepe ya {{name}}",
  none: "Bado hakuna",
  intro:
    "Mtumie {{name}} barua pepe uliyopokea, andika juu yake unachotaka, na jibu litarudi kwenye mfululizo uleule wa barua, kwako wewe tu. Kazi hiyo utaikuta pia hapa kwenye programu.",
  loadError: "Imeshindwa kupakia anwani ya barua pepe.",
  notSetUp: {
    title: "{{name}} bado hana anwani ya barua pepe",
    body: "Mmiliki anaweza kuandaa moja kwa kutumia kisanduku cha barua ambacho tayari mnacho.",
  },
  address: {
    copy: "Nakili anwani",
    copied: "Imenakiliwa",
    contact: "Hifadhi kwenye anwani zako",
    looked: "Kimeangaliwa {{when}}",
    soon: "Kisanduku cha barua kitaangaliwa ndani ya dakika moja.",
    behind: "Kisanduku cha barua: {{mailbox}}",
  },
  mine: {
    counts: "Barua pepe unazotuma kutoka {{addresses}} huanzisha kazi.",
    none: "Bado hakuna barua pepe yako inayoanzisha kazi. Kwanza thibitisha anwani unayotumia kuandika.",
    open: "Anwani zako za barua pepe",
  },
  trouble: {
    signIn:
      "Kisanduku cha barua hakikubali tena nenosiri lake. Barua pepe zinasubiri humo hadi uweke jipya.",
    unreachable: "Imeshindwa kufikia kisanduku cha barua kwa sasa. Barua pepe zinasubiri humo.",
    channel:
      "Bot huyu sasa hujibu barua pepe kama programu ya ujumbe. Zima Barua pepe huko, au ondoa anwani hii.",
    missing: "Maelezo ya kuingia ya kisanduku cha barua hayapo tena. Andaa anwani upya.",
  },
  setUp: {
    title: "Tumia kisanduku cha barua ulicho nacho",
    change: "Badilisha kisanduku cha barua",
    note: "Chukua kilicho cha Bot huyu, kama kisanduku kipya ulichomfungulia. {{name}} husoma tu barua pepe mpya zinazotumwa kwa anwani yake na kuacha nyingine zote.",
    mailbox: "Kisanduku cha barua",
    mailboxHint: "Anwani unayotumia kuingia humo",
    invalid: "Andika anwani nzima, kama ada@company.com.",
    password: "Nenosiri lake",
    passwordHint:
      "Gmail, iCloud, Yahoo na huduma nyingi zenye uthibitishaji wa hatua mbili huhitaji nenosiri la programu hapa. Unalitengeneza kwenye mipangilio ya usalama ya kisanduku cha barua.",
    imap: "Seva ya barua zinazoingia (IMAP)",
    smtp: "Seva ya barua zinazotoka (SMTP)",
    serverHint: "Huduma yako ya barua pepe hutaja zote mbili kwenye kurasa zake za msaada.",
    other: "Watu huandikia anwani nyingine",
    otherHint:
      "Ikiwa tu barua za anwani hiyo hufika kwenye kisanduku hiki, kama anwani ya kikoa chako inayopeleka barua hapa. Vinginevyo acha wazi.",
    submit: "Andaa",
    working: "Inaingia kwenye kisanduku cha barua. Hii inaweza kuchukua dakika moja.",
    done: "Sasa {{name}} ana anwani ya barua pepe.",
    failed: "Imeshindwa kuandaa. Jaribu tena.",
  },
  refused: {
    signIn: "Kisanduku cha barua hakikukubali anwani na nenosiri hili.",
    unreachable: "Seva ya barua pepe haikujibu. Angalia majina ya seva zote mbili.",
    channel:
      "Tayari kuna Bot anayejibu kisanduku hiki kama programu ya ujumbe. Zima Barua pepe huko kwanza.",
    missing: "Imeshindwa kuhifadhi maelezo ya kuingia. Jaribu tena.",
    receiver:
      "Kisanduku hiki bado hakionyeshi nani hasa alituma barua pepe, kwa hiyo mghushi anaweza kumpa Bot kazi. Kitumie angalau barua pepe tatu kutoka huduma mbili tofauti za barua pepe, kisha ujaribu tena. Kikibaki hivi, chukua kisanduku cha huduma nyingine.",
    taken: "Tayari kuna Bot mwingine anayepata barua pepe hizi. Chagua anwani nyingine.",
  },
  turnOff: {
    action: "Ondoa anwani",
    title: "Ungependa kuondoa anwani?",
    body: "{{name}} hatasoma wala kujibu barua pepe tena, na nenosiri la kisanduku cha barua litaondolewa hapa. Kisanduku kitabaki na barua zake.",
    confirm: "Ondoa",
    done: "Anwani imeondolewa.",
    failed: "Imeshindwa kuiondoa. Jaribu tena.",
  },
  others: {
    title: "Barua pepe kutoka kwa wengine",
    note: "Barua pepe hizi hazikuanzisha chochote na hakuna aliyepata jibu. Huorodheshwa kwa siku 30.",
    empty: "Hakuna barua pepe nyingine iliyoingia.",
    loadError: "Imeshindwa kupakia barua pepe nyingine.",
    noSubject: "Haina mada",
    reason: {
      unknown: "Hakuna mtu hapa aliyethibitisha anwani hii",
      automated: "Imetumwa na mashine, kama jibu la kiotomatiki la mtu asiyekuwepo kazini",
      unproven: "Mtumaji hakuweza kuthibitishwa",
      rights: "Mtu huyu haruhusiwi kumpa Bot kazi",
      large: "Inazidi MB {{size}}",
      many: "Zaidi ya barua pepe {{count}} kutoka kwa mtu huyu ndani ya saa moja",
    },
    add: "Ongeza mtumaji",
    addTitle: "Anwani hii ni ya nani?",
    addNote:
      "{{address}} itapata barua pepe yenye kiungo. Mtu huyu akikifungua hapa, akiwa ameingia, barua pepe kutoka huko zitaanzisha kazi. Barua pepe hii haitafanyiwa kazi, kwa hiyo mwombe aitume tena.",
    person: "Mtu",
    choose: "Chagua mtu",
    send: "Tuma kiungo",
    sent: "Kiungo kiko njiani kwenda {{address}}.",
    delete: "Futa",
    deleteLabel: "Futa barua pepe “{{subject}}”",
    deleted: "Imehamishiwa kwenye tupio la kisanduku cha barua.",
    onlyHere:
      "Imeondolewa kwenye orodha hii. Barua pepe yenyewe bado iko kwenye kisanduku cha barua.",
    deleteFailed: "Imeshindwa kuifuta. Jaribu tena.",
  },
  my: {
    title: "Anwani zako za barua pepe",
    row: "Barua pepe unayomtumia Bot kutoka mojawapo ya hizi huanzisha kazi",
    intro:
      "Bot mwenye anwani ya barua pepe hufanyia kazi unachomtumia. Huichukulia barua pepe kuwa yako tu ikiwa imetoka kwenye anwani uliyothibitisha hapa. Maneno yake hubaki kwenye gumzo lako, na mtumaji na mada yake huhifadhiwa kwa siku 90 ili barua yako inayofuata kwenye mfululizo uleule iendelee hapo.",
    loadError: "Imeshindwa kupakia anwani zako.",
    empty: "Bado hujathibitisha anwani.",
    confirmed: "Imethibitishwa",
    waiting: "Inasubiri ufungue kiungo",
    remove: "Ondoa",
    removeLabel: "Ondoa {{address}}",
    removed: "{{address}} haianzishi kazi tena.",
    removeFailed: "Imeshindwa kuiondoa. Jaribu tena.",
    label: "Ongeza anwani",
    hint: "Utapata barua pepe yenye kiungo kinachofanya kazi kwa siku moja.",
    add: "Tuma kiungo",
    sent: "Kiungo kiko njiani kwenda {{address}}.",
    again: "Tuma tena",
    confirmTitle: "Thibitisha anwani yako",
    confirmBody:
      "Barua pepe kutoka anwani iliyotumiwa kiungo hiki zitaanzisha kazi kwa jina lako. Thibitisha tu ikiwa uliomba kiungo hiki au mmiliki alikutumia.",
    confirm: "Thibitisha",
    done: "Barua pepe kutoka {{address}} sasa huanzisha kazi.",
    expired:
      "Kiungo hiki ni cha zamani mno, kimeshatumika, au kilitumwa kwa akaunti ya mtu mwingine. Omba kipya hapa chini.",
    confirmFailed: "Imeshindwa kuthibitisha. Jaribu tena.",
  },
  link: {
    noMailbox:
      "Hakuna Bot unayeweza kumwandikia aliye na anwani ya barua pepe bado, kwa hiyo hakuna kinachoweza kutuma kiungo.",
    tooMany:
      "Anwani au viungo ni vingi mno kwa sasa. Jaribu tena baada ya saa moja, au ondoa kimoja.",
    taken: "Anwani hii tayari imethibitishwa kwa akaunti fulani.",
    unsent: "Imeshindwa kutuma barua pepe. Angalia anwani, kisha ujaribu tena.",
    failed: "Imeshindwa kutuma kiungo. Jaribu tena.",
  },
  notice: {
    list: "Barua pepe kwa jina lako",
    title: {
      unproven: "Barua pepe kwa jina lako imeingia na haikuweza kuthibitishwa",
      unknown: "Barua pepe kwa jina lako haikuanzisha chochote",
      automated: "Barua pepe ya kiotomatiki kwa jina lako haikuanzisha chochote",
      rights: "Huwezi kumpa {{name}} kazi kwa barua pepe",
      large: "Barua pepe yako ilikuwa kubwa mno kwa {{name}}",
      many: "Umemtumia {{name}} barua pepe nyingi ndani ya saa moja",
      read: "{{name}} ameshindwa kusoma barua pepe yako",
      work: "{{name}} hakumaliza kazi iliyotoka kwenye barua pepe yako",
      unsent: "Huenda jibu la {{name}} kwa barua pepe yako halikufika",
    },
    body: {
      unproven:
        "Hakuna kilichoanzishwa na hakuna aliyepata jibu. Kama ni wewe uliyeituma, weka anwani ya {{name}} kwenye sehemu ya mpokeaji na uitume tena. Kama tayari ilikuwepo, huduma yako ya barua pepe haikutoa uthibitisho kwamba ni wewe, kwa hiyo andika kutoka anwani yako nyingine. Kama si wewe uliyeituma, kuna mtu aliyetumia anwani yako.",
      unknown: "Itume tena kutoka anwani uliyothibitisha.",
      automated:
        "Hakuna cha kufanya, isipokuwa kama uliiandika mwenyewe. Hapo itume tena kama barua pepe mpya.",
      rights: "Mwombe mmiliki haki ya kumpa Bot huyu kazi, kisha uitume tena.",
      large:
        "Barua pepe hadi MB {{size}} hupokelewa. Itume na faili ndogo zaidi, au ziongeze kwenye gumzo.",
      many: "Hii ilizidi {{count}} kwa saa na haikufanyiwa kazi. Itume tena baadaye.",
      read: "Haipo tena kwenye kisanduku cha barua, au mtumaji wake hakuweza kuthibitishwa tena. Itume mara nyingine.",
      work: "Fungua gumzo uone ilifika wapi, au tuma barua pepe tena.",
      unsent: "Halikutumwa mara ya pili. Unaweza kulisoma kwenye gumzo.",
    },
    line: "“{{subject}}” kwa {{address}}, {{when}}",
    seen: "Nimemaliza",
    seenFailed: "Imeshindwa kuiondoa. Jaribu tena.",
  },
  chat: {
    line: "Barua pepe kutoka kwa {{name}}: {{subject}}",
    noSubject: "Barua pepe kutoka kwa {{name}}",
    files: "Pamoja nayo: {{files}}",
  },
  letter: {
    answer: "{{name}} amejibu hii kwenye Novogent. Mazungumzo yote: {{url}}",
    confirmSubject: "Thibitisha anwani yako ya barua pepe kwa Novogent",
    confirm:
      "Hujambo,\n\nukithibitisha {{address}}, unaweza kumtumia {{name}} barua pepe kutoka anwani hiyo na kupata jibu hapa.\n\nFungua kiungo hiki ukiwa umeingia kwenye akaunti yako mwenyewe ya Novogent. Kinafanya kazi kwa siku moja:\n{{url}}\n\nKama hujui hii inahusu nini, usifanye chochote.",
  },
};
