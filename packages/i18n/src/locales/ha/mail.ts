import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "Adireshin imel",
  open: "Adireshin imel na {{name}}",
  none: "Babu tukuna",
  intro:
    "Ku tura imel zuwa ga {{name}}, ku faɗi abin da kuke so a samansa, amsar za ta dawo a jerin imel ɗin, zuwa gare ku kaɗai. Za ku sami aikin a nan cikin manhajar ma.",
  loadError: "An kasa loda adireshin imel.",
  notSetUp: {
    title: "Bot {{name}} ba shi da adireshin imel tukuna",
    body: "Mai mallaka zai iya kafa ɗaya da akwatin imel da kuke da shi tuni.",
  },
  address: {
    copy: "Kwafa adireshin",
    copied: "An kwafa",
    contact: "Ajiye a lambobin sadarwa",
    looked: "An duba {{when}}",
    soon: "Za a duba akwatin imel cikin minti ɗaya.",
    behind: "Akwatin imel: {{mailbox}}",
  },
  mine: {
    counts: "Imel ɗin da kuka aika daga {{addresses}} na fara aiki.",
    none: "Babu imel ɗinku da ke fara aiki tukuna. Ku fara tabbatar da adireshin da kuke rubutawa daga gare shi.",
    open: "Adiresoshin imel ɗinku",
  },
  trouble: {
    signIn:
      "Akwatin imel ba ya karɓar kalmar sirrinsa yanzu. Imel zai jira a can sai kun shigar da sabuwa.",
    unreachable: "Yanzu ba za a iya isa ga akwatin imel ba. Imel na jira a can.",
    channel:
      "Wannan Bot yanzu na amsa imel a matsayin manhajar saƙo. Ku kashe Imel a can, ko ku cire wannan adireshin.",
    missing: "Bayanan shiga na akwatin imel sun ɓace. Ku sake kafa adireshin.",
  },
  setUp: {
    title: "Yi amfani da akwatin imel da kuke da shi",
    change: "Canza akwatin imel",
    note: "Ku ɗauki wanda yake na wannan Bot, kamar sabon akwatin imel da kuka buɗe masa. {{name}} na karanta sabon imel da aka aika zuwa adireshinsa kawai, yana barin sauran yadda suke.",
    mailbox: "Akwatin imel",
    mailboxHint: "Adireshin da kuke shiga da shi",
    invalid: "Ku rubuta cikakken adireshi, kamar ada@company.com.",
    password: "Kalmar sirrinsa",
    passwordHint:
      "Gmail, iCloud, Yahoo da yawancin sabis masu shiga da matakai biyu na son app password a nan. Kuna ƙirƙirar ta a saitunan tsaro na akwatin imel.",
    imap: "Server na imel mai shigowa (IMAP)",
    smtp: "Server na imel mai fita (SMTP)",
    serverHint: "Sabis ɗin imel ɗinku na rubuta sunayen duka biyun a shafukan taimakonsa.",
    other: "Mutane na rubutawa zuwa wani adireshi",
    otherHint:
      "Sai idan imel na wannan adireshin na zuwa wannan akwatin, kamar adireshin tura imel na domain ɗinku. In ba haka ba, ku bar shi babu komai.",
    submit: "Kafa shi",
    working: "Ana shiga akwatin imel. Wannan na iya ɗaukar minti ɗaya.",
    done: "{{name}} na da adireshin imel yanzu.",
    failed: "An kasa kafa shi. Ku sake gwadawa.",
  },
  refused: {
    signIn: "Akwatin imel bai karɓi wannan adireshin da kalmar sirri ba.",
    unreachable: "Server na imel bai amsa ba. Ku duba sunayen servers biyun.",
    channel:
      "Wani Bot na amsa wannan akwatin imel tuni a matsayin manhajar saƙo. Ku fara kashe Imel a can.",
    missing: "An kasa ajiye bayanan shiga. Ku sake gwadawa.",
    receiver:
      "Wannan akwatin imel bai nuna ainihin wanda ya aiko imel ba tukuna, don haka mai yaudara zai iya ba Bot aiki. Ku aika masa aƙalla imel uku daga sabis na imel biyu mabambanta, sannan ku sake gwadawa. Idan bai canza ba, ku ɗauki akwatin imel na wani sabis.",
    taken: "Wani Bot na samun wannan imel ɗin tuni. Ku zaɓi wani adireshi.",
  },
  turnOff: {
    action: "Cire adireshin",
    title: "A cire adireshin?",
    body: "Bot {{name}} ba zai ƙara karanta ko amsa imel ba, kuma za a cire kalmar sirrin akwatin imel daga nan. Akwatin na riƙe da imel ɗinsa.",
    confirm: "Cire shi",
    done: "An cire adireshin.",
    failed: "An kasa cire shi. Ku sake gwadawa.",
  },
  others: {
    title: "Imel daga wasu",
    note: "Wannan imel ɗin bai fara komai ba kuma babu wanda ya sami amsa. Za a jera shi har kwana 30.",
    empty: "Babu wani imel da ya shigo.",
    loadError: "An kasa loda sauran imel.",
    noSubject: "Babu jigo",
    reason: {
      unknown: "Babu wanda ya tabbatar da wannan adireshin a nan",
      automated: "Na’ura ce ta aika, kamar amsar “ba na ofis”",
      unproven: "An kasa tantance mai aikawa",
      rights: "Wannan mutumin ba shi da izinin ba Bot aiki",
      large: "Ya fi {{size}} MB",
      many: "Fiye da imel {{count}} daga wannan mutumin a cikin awa ɗaya",
    },
    add: "Ƙara mai aikawa",
    addTitle: "Adireshin wane ne?",
    addNote:
      "{{address}} zai sami imel mai link. Da zarar wannan mutumin ya buɗe shi a nan, bayan ya shiga, imel daga can zai fara aiki. Ba za a yi aiki a kan wannan imel ɗin ba, don haka ku nemi ya sake aikawa.",
    person: "Mutum",
    choose: "Zaɓi mutum",
    send: "Aika link",
    sent: "Link ɗin na kan hanyar zuwa {{address}}.",
    delete: "Goge",
    deleteLabel: "Goge imel “{{subject}}”",
    deleted: "An mayar da shi akwatin shara na akwatin imel.",
    onlyHere: "An cire daga wannan jerin. Imel ɗin kansa na nan a akwatin imel.",
    deleteFailed: "An kasa goge shi. Ku sake gwadawa.",
  },
  my: {
    title: "Adiresoshin imel ɗinku",
    row: "Imel ɗin da kuka aika wa Bot daga ɗaya daga cikin waɗannan na fara aiki",
    intro:
      "Bot mai adireshin imel na aiki a kan abin da kuka tura masa. Yana ɗaukar imel a matsayin naku ne kawai idan ya fito daga adireshin da kuka tabbatar a nan. Sannan kalmominsa na zama a hirarku, kuma ana riƙe mai aikawa da jigo har kwana 90 don imel ɗinku na gaba a jerin ya ci gaba a can.",
    loadError: "An kasa loda adiresoshinku.",
    empty: "Ba ku tabbatar da adireshi ba tukuna.",
    confirmed: "An tabbatar",
    waiting: "Ana jiran ku buɗe link ɗin",
    remove: "Cire",
    removeLabel: "Cire {{address}}",
    removed: "{{address}} ba zai ƙara fara aiki ba.",
    removeFailed: "An kasa cire shi. Ku sake gwadawa.",
    label: "Ƙara adireshi",
    hint: "Za ku sami imel mai link da ke aiki har kwana ɗaya.",
    add: "Aika link",
    sent: "Link ɗin na kan hanyar zuwa {{address}}.",
    again: "Sake aikawa",
    confirmTitle: "Ku tabbatar da adireshinku",
    confirmBody:
      "Imel daga adireshin da aka aika wa wannan link ɗin zai fara aiki da sunanku. Ku tabbatar da shi ne kawai idan ku kuka nemi link ɗin ko mai mallaka ya aika muku.",
    confirm: "Tabbatar",
    done: "Imel daga {{address}} na fara aiki yanzu.",
    expired:
      "Wannan link ɗin ya tsufa, an riga an yi amfani da shi, ko an aika shi ga asusun wani. Ku nemi sabo a ƙasa.",
    confirmFailed: "An kasa tabbatar da shi. Ku sake gwadawa.",
  },
  link: {
    noMailbox:
      "Babu Bot da za ku iya rubuta wa da ke da adireshin imel tukuna, don haka babu abin da zai aika link ɗin.",
    tooMany:
      "Adiresoshi ko links sun yi yawa a yanzu. Ku sake gwadawa nan da awa ɗaya, ko ku cire ɗaya.",
    taken: "An riga an tabbatar da wannan adireshin ga wani asusu.",
    unsent: "An kasa aika imel ɗin. Ku duba adireshin ku sake gwadawa.",
    failed: "An kasa aika link ɗin. Ku sake gwadawa.",
  },
  notice: {
    list: "Imel da sunanku",
    title: {
      unproven: "Wani imel da sunanku ya shigo, kuma an kasa tantance shi",
      unknown: "Wani imel da sunanku bai fara komai ba",
      automated: "Wani imel na kai tsaye da sunanku bai fara komai ba",
      rights: "Ba za ku iya ba {{name}} aiki ta imel ba",
      large: "Imel ɗinku ya yi wa {{name}} girma",
      many: "Kun aika wa {{name}} imel da yawa cikin awa ɗaya",
      read: "Bot {{name}} ya kasa karanta imel ɗinku",
      work: "Bot {{name}} bai gama aikin imel ɗinku ba",
      unsent: "Mai yiwuwa amsar {{name}} ga imel ɗinku ba ta iso ba",
    },
    body: {
      unproven:
        "Ba abin da ya fara, kuma babu wanda ya sami amsa. Idan ku kuka aika, ku saka adireshin {{name}} a “Zuwa” ku sake aikawa. Idan yana can tuni, sabis ɗin imel ɗinku bai ba da shaidar cewa ku ne ba, don haka ku rubuta daga wani adireshinku. Idan ba ku kuka aika ba, wani ya yi amfani da adireshinku.",
      unknown: "Ku sake aika shi daga adireshin da kuka tabbatar.",
      automated:
        "Babu abin da za ku yi, sai dai idan ku kuka rubuta shi. Idan haka ne, ku sake aika shi a matsayin sabon imel.",
      rights: "Ku nemi izinin ba wannan Bot aiki daga mai mallaka, sannan ku sake aikawa.",
      large: "Ana karɓar imel har {{size}} MB. Ku aika da ƙananan fayiloli, ko ku ƙara su a hirar.",
      many: "Wannan ya wuce imel {{count}} a awa ɗaya, don haka ba a yi aiki a kansa ba. Ku sake aikawa daga baya.",
      read: "Ba ya cikin akwatin imel yanzu, ko an kasa sake tantance mai aikawa. Ku sake aikawa sau ɗaya.",
      work: "Ku buɗe hirar don ganin inda aka kai, ko ku sake aika imel ɗin.",
      unsent: "Ba a aika ta karo na biyu ba. Kuna iya karanta ta a hirar.",
    },
    line: "“{{subject}}” zuwa ga {{address}}, {{when}}",
    seen: "Gama",
    seenFailed: "An kasa cire shi. Ku sake gwadawa.",
  },
  chat: {
    line: "Imel daga {{name}}: {{subject}}",
    noSubject: "Imel daga {{name}}",
    files: "Tare da shi: {{files}}",
  },
  letter: {
    answer: "Amsar {{name}} daga Novogent ce. Duk tattaunawar: {{url}}",
    confirmSubject: "Ku tabbatar da adireshin imel ɗinku don Novogent",
    confirm:
      "Sannu,\n\nidan kuka tabbatar da {{address}}, za ku iya tura imel zuwa ga {{name}} daga gare shi, ku sami amsar a nan.\n\nKu buɗe wannan link ɗin bayan kun shiga asusunku na Novogent. Yana aiki har kwana ɗaya:\n{{url}}\n\nIdan ba ku san batun wannan ba, kada ku yi komai.",
  },
};
