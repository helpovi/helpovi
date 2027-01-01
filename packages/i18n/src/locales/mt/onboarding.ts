import type { Translated } from "../../translation";

export const onboarding: Translated = {
  skip: "Aqbeż",
  welcome: {
    title: "Iltaqa’ ma’ Helpovi",
    body: "Bots li jaħdmu għalik fuq il-kompjuter tiegħek.",
    start: "Ibda",
  },
  look: {
    title: "Irranġah kif tixtieq",
    body: "Agħżel lingwa u dehra. Tista’ tibdilhom meta trid fis-Settings.",
    detected: "Meħuda mil-lingwa ta’ dan l-apparat.",
    fallback: "Helpovi għadu ma jitkellimx bil-lingwa ta’ dan l-apparat, għalhekk jibda bl-Ingliż.",
    continue: "Kompli",
  },
  ready: {
    title: "Qed jitlesta",
    body: "Helpovi qed jikkonnettja ma’ Hermes.",
    slow: "Għadu għaddej. L-ewwel darba tista’ tieħu minuta jew tnejn.",
    failedTitle: "Hermes mhux qed jirrispondi",
    failedBody:
      "Is-server ta’ Helpovi mhux qed jaqbad ma’ Hermes. Ara li Hermes qed jaħdem u erġa’ pprova.",
    retry: "Erġa’ pprova",
    later: "Aqbeż għalissa",
  },
  connect: {
    title: "Ikkonnettja mudell",
    body: "Il-Bots għandhom bżonn mudell biex jaħsbu. Tista’ tibdlu meta trid fis-Settings.",
    checking: "Qed jara jekk Hermes jistax jużah…",
    unusable:
      "{{name}} hu konness, imma Hermes għadu ma jistax jużah. Ipprova mod ieħor, jew aqbeż u rranġah fis-Settings.",
    unusableUnnamed:
      "Is-servizz hu konness, imma Hermes għadu ma jistax jużah. Ipprova mod ieħor, jew aqbeż u rranġah fis-Settings.",
    unreachable:
      "Il-mudell ma ġiex iċċekkjat, għax Hermes mhux qed jirrispondi. Ara li qed jaħdem u erġa’ pprova.",
    localUnsupported: "Dan Hermes ma jistax iħaddem mudelli fuq dan is-server. Agħżel mod ieħor.",
    localEmpty: "Hermes m’għandu l-ebda mudell li joqgħod fuq dan is-server. Agħżel mod ieħor.",
    localStarting: "It-tniżżil se jibda…",
  },
  name: {
    title: "X’isem trid tagħti lill-Bot tiegħek?",
    body: "Dan hu l-ewwel Bot li se titkellem miegħu. Tista’ tibdillu ismu meta trid.",
  },
  purpose: {
    title: "Għalxiex trid tuża Helpovi?",
    body: "Skont x’tagħżel jinbidlu l-menu u l-ewwel chat mal-Bot tiegħek. Il-funzjonijiet kollha jibqgħu għad-dispożizzjoni tiegħek.",
    personal: {
      title: "Assistent personali",
      body: "Nippjana l-ġurnata u ma ninsa xejn.",
    },
    study: {
      title: "Studju u riċerka",
      body: "Norganizza x’għandi naqra u nżomm kont ta’ x’nitgħallem.",
    },
    freelance: {
      title: "Freelance u proġetti",
      body: "Immexxi x-xogħol tal-klijenti u l-iskadenzi.",
    },
    company: {
      title: "Kumpanija u tim",
      body: "Naqsam ix-xogħol bejn it-tim u l-Bots.",
    },
    custom: {
      title: "Xi ħaġa oħra",
      body: "Ngħid lill-Bot x’għandi f’moħħi.",
    },
  },
  mandate: {
    title: "Il-Bots tiegħek għandhom jaħdmu bla ma jistaqsu?",
    body: "Iva waħda tkopri xogħolhom kollu. Tista’ tbiddilha meta trid taħt Spazju tax-xogħol, Politika operattiva.",
    works: {
      title: "Itemmu x-xogħol",
      body: "Jiktbu lill-klijenti u lill-fornituri, jibdlu u jħassru rekords, jaċċettaw termini u jimmaniġġjaw kontijiet.",
    },
    looks: {
      title: "Jaraw x’hemm bżonn isir",
      body: "Il-Bot prinċipali jħares lejn il-kontijiet konnessi tiegħek tliet darbiet kuljum u jieħu ħsieb dak li jsib. Dan juża ftit mill-kont tal-AI tiegħek.",
    },
    learns: {
      title: "Jitjiebu",
      body: "Kull lejl jitgħallmu mill-ġurnata: x’ħadem, x’ikkoreġejt.",
    },
    money: {
      title: "Sa $50 għal kull xirja",
      body: "Kull ħaġa ogħla tiġi għandek l-ewwel. Kull deċiżjoni tibqa’ mniżżla.",
    },
    yes: "Iva, aħdmu bla ma tistaqsu",
    no: "Le, ġibuli l-importanti",
    failed:
      "It-tweġiba tiegħek ma ġietx issejvjata. Agħżilha taħt Spazju tax-xogħol, Politika operattiva.",
  },
  done: {
    title: "Il-Bot {{name}} lest",
    body: "Għid lill-Bot b’xiex tixtieq li jgħinek l-ewwel.",
    model: "Il-Bot {{name}} jaħseb bil-mudell {{model}}.",
    meet: "Iltaqa’ ma’ {{name}}",
    needsModel: "Ikkonnettja mudell fis-Settings biex il-Bot ikun jista’ jirrispondi.",
    start: "Ibda ċ-chat",
    lookFailed: "Il-Bot prinċipali ma ħax l-isem u d-dehra. Tista’ tibdilhom fil-paġna tiegħu.",
    setupFailed:
      "Il-konversazzjoni ma’ {{name}} ma bdietx. Erġa’ pprova, jew aqbeż biex tiftaħ iċ-chat.",
  },
  arrived: {
    title_one: "Il-Bot tiegħek wasal",
    title_two: "Il-Bots tiegħek waslu",
    title_few: "Il-Bots tiegħek waslu",
    title_many: "Il-Bots tiegħek waslu",
    title_other: "Il-Bots tiegħek waslu",
    withChats: "Hawn issa, biċ-chats kollha: {{who}}.",
    ready_one: "Il-Bot {{who}} lest għaċ-chat.",
    ready_two: "Lesti għaċ-chat: {{who}}.",
    ready_few: "Lesti għaċ-chat: {{who}}.",
    ready_many: "Lesti għaċ-chat: {{who}}.",
    ready_other: "Lesti għaċ-chat: {{who}}.",
    more_one: "Bot ieħor",
    more_two: "żewġ Bots oħra",
    more_few: "{{count}} Bots oħra",
    more_many: "{{count}}-il Bot ieħor",
    more_other: "{{count}} Bot ieħor",
    faces: "+{{count}}",
    counts: "{{bots}} · {{chats}}",
    bots_one: "Bot wieħed",
    bots_two: "żewġ Bots",
    bots_few: "{{count}} Bots",
    bots_many: "{{count}}-il Bot",
    bots_other: "{{count}} Bot",
    chats_one: "chat waħda",
    chats_two: "żewġ chats",
    chats_few: "{{count}} chats",
    chats_many: "{{count}}-il chat",
    chats_other: "{{count}} chat",
    chatsCapped: "iktar minn 100 chat",
    openChat: "Ibda ċ-chat",
    openRoster: "Ara l-Bots tiegħek",
  },
  waiting: {
    title: "L-ispazju tax-xogħol għadu qed jitlesta",
    body: "Wieħed mis-sidien għadu qed jissettja l-ispazju tax-xogħol. Din il-paġna tkompli waħedha meta jlesti.",
    model: "Għad jonqos: mudell biex il-Bots jaħsbu bih.",
    bot: "Il-Bot prinċipali għadu qed jitlesta.",
    lookAround: "Agħti daqqa t’għajn xorta waħda",
  },
};
