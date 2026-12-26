import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "Indirizz tal-email",
  open: "L-indirizz tal-email ta’ {{name}}",
  none: "Għad m’hemm xejn",
  intro:
    "Għaddi email lil {{name}}, ikteb fuqha x’trid, u r-risposta tiġi lura fl-istess konversazzjoni tal-email, lilek biss. Ix-xogħol issibu wkoll hawn fl-app.",
  loadError: "L-indirizz tal-email ma llowdjax.",
  notSetUp: {
    title: "Il-Bot {{name}} għad m’għandux indirizz tal-email",
    body: "Wieħed mis-sidien jista’ jissettja wieħed b’kaxxa tal-email li diġà għandek.",
  },
  address: {
    copy: "Ikkopja l-indirizz",
    copied: "Ikkupjat",
    contact: "Issejvja bħala kuntatt",
    looked: "Iċċekkjata: {{when}}",
    soon: "Il-kaxxa tal-email tiġi ċċekkjata fi żmien minuta.",
    behind: "Kaxxa tal-email: {{mailbox}}",
  },
  mine: {
    counts: "L-emails li tibgħat minn {{addresses}} jibdew ix-xogħol.",
    none: "L-ebda email tiegħek għadha ma tibda xogħol. L-ewwel ikkonferma l-indirizz li tikteb minnu.",
    open: "L-indirizzi tal-email tiegħek",
  },
  trouble: {
    signIn:
      "Il-kaxxa tal-email m’għadhiex taċċetta l-password tagħha. L-emails jistennew hemm sakemm iddaħħal waħda ġdida.",
    unreachable: "Bħalissa l-kaxxa tal-email mhix qed tirrispondi. L-emails jistennew hemm.",
    channel:
      "Issa dan il-Bot jirrispondi l-emails bħala app tal-messaġġi. Itfi Email hemmhekk, jew neħħi dan l-indirizz.",
    missing: "Id-dettalji tal-login tal-kaxxa m’għadhomx hemm. Erġa’ ssettja l-indirizz.",
  },
  setUp: {
    title: "Uża kaxxa tal-email li għandek",
    change: "Ibdel il-kaxxa tal-email",
    note: "Uża waħda li tkun ta’ dan il-Bot, bħal kaxxa ġdida li ftaħt għalih. Il-Bot {{name}} jaqra biss emails ġodda mibgħuta lill-indirizz tiegħu u l-bqija jħallihom.",
    mailbox: "Kaxxa tal-email",
    mailboxHint: "L-indirizz li tidħol bih fiha",
    invalid: "Ikteb indirizz sħiħ, bħal ada@company.com.",
    password: "Il-password tagħha",
    passwordHint:
      "Gmail, iCloud, Yahoo u ħafna servizzi b’dħul f’żewġ passi jridu app password hawn. Toħloqha fis-settings tas-sigurtà tal-kaxxa.",
    imap: "Server għall-emails deħlin (IMAP)",
    smtp: "Server għall-emails ħerġin (SMTP)",
    serverHint: "Is-servizz tal-email tiegħek isemmihom it-tnejn fil-paġni tal-għajnuna tiegħu.",
    other: "In-nies jiktbu lil indirizz ieħor",
    otherHint:
      "Biss meta l-emails għal dak l-indirizz jaslu f’din il-kaxxa, bħal indirizz tad-dominju tiegħek li jgħaddi l-emails hawn. Inkella ħallih vojt.",
    submit: "Issettjah",
    working: "Qed jidħol fil-kaxxa tal-email. Dan jista’ jdum minuta.",
    done: "Il-Bot {{name}} issa għandu indirizz tal-email.",
    failed: "L-indirizz ma ġiex issettjat. Erġa’ pprova.",
  },
  refused: {
    signIn: "Il-kaxxa tal-email ma aċċettatx dan l-indirizz u l-password.",
    unreachable: "Is-server tal-email ma rrispondiex. Iċċekkja l-ismijiet taż-żewġ servers.",
    channel:
      "Hemm Bot li diġà jirrispondi din il-kaxxa bħala app tal-messaġġi. L-ewwel itfi Email hemmhekk.",
    missing: "Id-dettalji tal-login ma ġewx issejvjati. Erġa’ pprova.",
    receiver:
      "Din il-kaxxa għadha ma turix min verament bagħat email, għalhekk falsifikatur jista’ jagħti xogħol lill-Bot. Ibagħtilha mill-inqas tliet emails minn żewġ servizzi tal-email differenti, imbagħad erġa’ pprova. Jekk tibqa’ hekk, uża kaxxa ta’ servizz ieħor.",
    taken: "Bot ieħor diġà jirċievi dawn l-emails. Agħżel indirizz ieħor.",
  },
  turnOff: {
    action: "Neħħi l-indirizz",
    title: "Trid tneħħi l-indirizz?",
    body: "Il-Bot {{name}} ma jibqax jaqra jew jirrispondi emails, u l-password tal-kaxxa titneħħa minn hawn. Il-kaxxa żżomm l-emails tagħha.",
    confirm: "Neħħi",
    done: "L-indirizz tneħħa.",
    failed: "L-indirizz ma tneħħiex. Erġa’ pprova.",
  },
  others: {
    title: "Emails minn oħrajn",
    note: "Dawn l-emails ma bdew xejn u ħadd ma rċieva risposta. Jibqgħu fil-lista għal 30 ġurnata.",
    empty: "Ma waslet l-ebda email oħra.",
    loadError: "L-emails l-oħra ma llowdjawx.",
    noSubject: "Mingħajr suġġett",
    reason: {
      unknown: "Ħadd hawn ma kkonferma dan l-indirizz",
      automated: "Mibgħuta minn magna, bħal risposta awtomatika ta’ min ikun imsiefer",
      unproven: "Ma setax jiġi vverifikat min bagħatha",
      rights: "Din il-persuna ma tistax tagħti xogħol lill-Bot",
      large: "Ikbar minn {{size}} MB",
      many_one: "Iktar minn email waħda minn din il-persuna f’siegħa",
      many_two: "Iktar minn żewġ emails minn din il-persuna f’siegħa",
      many_few: "Iktar minn {{count}} emails minn din il-persuna f’siegħa",
      many_many: "Iktar minn {{count}}-il email minn din il-persuna f’siegħa",
      many_other: "Iktar minn {{count}} email minn din il-persuna f’siegħa",
    },
    add: "Żid lil min bagħatha",
    addTitle: "Ta’ min hu dan l-indirizz?",
    addNote:
      "{{address}} jirċievi email b’link. Meta din il-persuna tiftħu hawn bil-kont tagħha, l-emails minn hemm jibdew ix-xogħol. Fuq din l-email ma jsirx xogħol, għalhekk itlobha terġa’ tibgħatha.",
    person: "Persuna",
    choose: "Agħżel persuna",
    send: "Ibgħat il-link",
    sent: "Il-link telaq lil {{address}}.",
    delete: "Ħassar",
    deleteLabel: "Ħassar l-email “{{subject}}”",
    deleted: "Marret fil-bin tal-kaxxa.",
    onlyHere: "Tneħħiet minn din il-lista. L-email innifisha għadha fil-kaxxa.",
    deleteFailed: "Ma tħassritx. Erġa’ pprova.",
  },
  my: {
    title: "L-indirizzi tal-email tiegħek",
    row: "Email li tibgħat lil Bot minn wieħed minn dawn tibda x-xogħol",
    intro:
      "Bot b’indirizz tal-email jaħdem fuq dak li tgħaddilu. Iqis email bħala tiegħek biss meta tasal minn indirizz li kkonfermajt hawn. Il-kliem tagħha jibqa’ fiċ-chat tiegħek, u min bagħatha u s-suġġett jinżammu għal 90 ġurnata biex l-email li jmiss fl-istess konversazzjoni tkompli hemm.",
    loadError: "L-indirizzi tiegħek ma llowdjawx.",
    empty: "Għadek ma kkonfermajt l-ebda indirizz.",
    confirmed: "Ikkonfermat",
    waiting: "Qed jistenniek tiftaħ il-link",
    remove: "Neħħi",
    removeLabel: "Neħħi {{address}}",
    removed: "{{address}} ma jibdiex xogħol iktar.",
    removeFailed: "Ma tneħħiex. Erġa’ pprova.",
    label: "Żid indirizz",
    hint: "Tirċievi email b’link li jaħdem għal ġurnata.",
    add: "Ibgħat il-link",
    sent: "Il-link telaq lil {{address}}.",
    again: "Erġa’ ibgħat",
    confirmTitle: "Ikkonferma l-indirizz tiegħek",
    confirmBody:
      "L-emails mill-indirizz li ntbagħatlu dan il-link jibdew xogħol f’ismek. Ikkonfermah biss jekk tlabt dan il-link int jew bagħtulek wieħed mis-sidien.",
    confirm: "Ikkonferma",
    done: "L-emails minn {{address}} issa jibdew ix-xogħol.",
    expired:
      "Dan il-link antik wisq, diġà ntuża jew intbagħat lill-kont ta’ xi ħadd ieħor. Itlob wieħed ġdid hawn taħt.",
    confirmFailed: "Ma ġiex ikkonfermat. Erġa’ pprova.",
  },
  link: {
    noMailbox:
      "L-ebda Bot li tista’ tiktiblu għad m’għandu indirizz tal-email, għalhekk m’hemmx min jibgħat il-link.",
    tooMany:
      "Dawn huma wisq indirizzi jew links għalissa. Erġa’ pprova wara siegħa, jew neħħi wieħed.",
    taken: "Dan l-indirizz diġà kkonfermat għal kont.",
    unsent: "L-email ma ntbagħtitx. Iċċekkja l-indirizz u erġa’ pprova.",
    failed: "Il-link ma ntbagħatx. Erġa’ pprova.",
  },
  notice: {
    list: "Emails f’ismek",
    title: {
      unproven: "Waslet email f’ismek li ma setgħetx tiġi vverifikata",
      unknown: "Email f’ismek ma bdiet xejn",
      automated: "Email awtomatika f’ismek ma bdiet xejn",
      rights: "Ma tistax tagħti xogħol lil {{name}} bl-email",
      large: "L-email tiegħek kienet kbira wisq għal {{name}}",
      many: "Bgħatt ħafna emails lil {{name}} f’siegħa",
      read: "Il-Bot {{name}} ma rnexxilux jaqra l-email tiegħek",
      work: "Il-Bot {{name}} ma lestiex ix-xogħol mill-email tiegħek",
      unsent: "Ir-risposta ta’ {{name}} għall-email tiegħek jista’ jkun li ma waslitx",
    },
    body: {
      unproven:
        "Ma beda xejn u ħadd ma rċieva risposta. Jekk bgħattha int, poġġi l-indirizz ta’ {{name}} taħt To u erġa’ ibgħatha. Jekk diġà kien hemm, is-servizz tal-email tiegħek ma tax prova li kont int, għalhekk ikteb minn indirizz ieħor tiegħek. Jekk ma bgħatthiex int, xi ħadd uża l-indirizz tiegħek.",
      unknown: "Erġa’ ibgħatha minn indirizz li kkonfermajt.",
      automated:
        "M’hemm xejn x’tagħmel, sakemm ma ktibthiex int. F’dak il-każ erġa’ ibgħatha bħala email ġdida.",
      rights:
        "Itlob lil wieħed mis-sidien id-dritt li tagħti xogħol lil dan il-Bot, imbagħad erġa’ ibgħatha.",
      large: "Jintlaqgħu emails sa {{size}} MB. Ibgħatha b’fajls iżgħar, jew żidhom fiċ-chat.",
      many_one:
        "Din qabżet il-limitu ta’ email waħda fis-siegħa u ma sarx xogħol fuqha. Erġa’ ibgħatha iktar tard.",
      many_two:
        "Din qabżet il-limitu ta’ żewġ emails fis-siegħa u ma sarx xogħol fuqha. Erġa’ ibgħatha iktar tard.",
      many_few:
        "Din qabżet il-limitu ta’ {{count}} emails fis-siegħa u ma sarx xogħol fuqha. Erġa’ ibgħatha iktar tard.",
      many_many:
        "Din qabżet il-limitu ta’ {{count}}-il email fis-siegħa u ma sarx xogħol fuqha. Erġa’ ibgħatha iktar tard.",
      many_other:
        "Din qabżet il-limitu ta’ {{count}} email fis-siegħa u ma sarx xogħol fuqha. Erġa’ ibgħatha iktar tard.",
      read: "M’għadhiex fil-kaxxa tal-email, jew ma setax jerġa’ jiġi vverifikat min bagħatha. Ibgħatha darb’oħra.",
      work: "Iftaħ iċ-chat biex tara s’fejn wasal, jew erġa’ ibgħat l-email.",
      unsent: "Ma ntbagħtitx darb’oħra. Tista’ taqraha fiċ-chat.",
    },
    line: "“{{subject}}” lil {{address}}, {{when}}",
    seen: "Lest",
    seenFailed: "Dan ma tneħħiex. Erġa’ pprova.",
  },
  chat: {
    line: "Email minn {{name}}: {{subject}}",
    noSubject: "Email minn {{name}}",
    files: "Magħha: {{files}}",
  },
  letter: {
    answer: "Il-Bot {{name}} wieġeb dan f’Novogent. Il-konversazzjoni kollha: {{url}}",
    confirmSubject: "Ikkonferma l-indirizz tal-email tiegħek għal Novogent",
    confirm:
      "Hello,\n\njekk tikkonferma {{address}}, tkun tista’ tgħaddi emails lil {{name}} minnu u tirċievi r-risposta hawn.\n\nIftaħ dan il-link wara li tidħol fil-kont tiegħek ta’ Novogent. Jaħdem għal ġurnata:\n{{url}}\n\nJekk ma tafx dwar xiex inhu dan, tagħmel xejn.",
  },
};
