import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Noti għal {{company}}",
  notice:
    "Hello, jien assistent tal-AI ta’ {{company}} u qed nieħu n-noti f’din it-telefonata għall-persuna li talbitni. Naqra l-captions ta’ Google u ma nirrekordja la awdjo u lanqas vidjow. Jekk ma tridux li jittieħdu noti, neħħuni mit-telefonata.",
  title: "Noti tal-laqgħat",
  untitled: "Telefonata fuq Google Meet",
  intro:
    "Ibgħat lil {{name}} f’telefonata fuq Google Meet li tibda int jew li stednuk għaliha. Wara ssib hawn is-sommarju, id-deċiżjonijiet u l-kompiti.",
  loadError: "Il-laqgħat tiegħek ma llowdjawx.",
  setUp: {
    title: "Ħejji lil {{name}} għat-telefonati",
    body: "Il-Bot {{name}} għandu bżonn l-add-on ta’ Google Meet għal Hermes Agent u browser tiegħu. It-tniżżil idum ftit minuti u ma jiswa xejn.",
    action: "Issettjah",
    working:
      "Qed jitħejja għat-telefonati. Dan idum ftit minuti, u tista’ titlaq minn din il-paġna.",
    failed:
      "L-issettjar ma tlestiex. Ara li s-server għandu konnessjoni u spazju vojt, imbagħad erġa’ pprova.",
    failedStart: "L-issettjar ma bediex.",
    owner: "L-ewwel irid jissettja dan wieħed mis-sidien. Biżżejjed agħfsa waħda f’din il-paġna.",
  },
  unfit: {
    title: "Il-Bot {{name}} ma jistax jidħol f’telefonati hawn",
    body: "Il-kompjuter tiegħu, jew il-verżjoni tal-add-on ta’ Google Meet li hemm fuqu, ma jaħdmux ma’ dan. Aġġornament ta’ Novogent jista’ jirranġah.",
  },
  away: "Il-kompjuter ta’ {{name}} bħalissa mhux qed jirrispondi, għalhekk il-Bot ma jistax jidħol f’telefonata.",
  noRight:
    "In-noti tiegħek tista’ taqrahom hawn. Biex tibgħat lil {{name}} f’telefonata, għandek bżonn id-dritt li tagħtih xogħol.",
  start: {
    title: "Ħu n-noti f’telefonata",
    link: "Link ta’ Google Meet",
    linkHint: "Telefonata waħda kull darba, bħal meet.google.com/abc-defg-hij",
    language: "Lingwa mitkellma fit-telefonata",
    action: "Ħu n-noti",
    failed: "Il-Bot {{name}} ma ntbagħatx fit-telefonata. Erġa’ pprova.",
    refused: {
      link: "Dan mhux link ta’ telefonata fuq Google Meet. Ikkopjah mill-istedina jew mit-telefonata nnifisha.",
      busy: "Hemm Bot li diġà qiegħed f’telefonata għal xi ħadd hawn. In-noti jittieħdu f’telefonata waħda kull darba.",
      held: "Il-Bot {{name}} ippawżat, jew il-baġit tiegħu għax-xahar intuża kollu.",
      notReady:
        "Il-Bot {{name}} għadu mhux lest għat-telefonati. Erġa’ ara din il-paġna ftit ieħor.",
    },
  },
  upcoming: {
    title: "Mill-kalendarju tiegħek",
    footer: "Telefonati fl-24 siegħa li ġejjin. Agħżel waħda, imbagħad agħfas “Ħu n-noti”.",
    none: "M’hemmx telefonati fuq Google Meet fl-24 siegħa li ġejjin.",
    failed: "Il-kalendarju tiegħek ma nqarax.",
    connect: "Ikkonnettja l-Google Calendar tiegħek",
    connectNote: "Imbagħad tagħżel telefonata hawn minflok tippejstja l-link tagħha.",
  },
  facts: {
    title: "Qabel ma tibda",
    notice:
      "L-ewwel il-Bot {{name}} jikteb fiċ-chat tat-telefonata li qed jieħu n-noti. Jekk ma jkunx jista’, joħroġ u ma jiħux.",
    enters:
      "Jidħol b’isem li jgħid li qed jieħu n-noti, u xi ħadd fit-telefonata jrid idaħħlu. Wara {{minutes}} minuta jistenna fil-bieb, jitlaq.",
    server: "Google Meet jista’ jirrifjuta server f’data centre. Jekk jiġri dan, tarah hawn.",
    source:
      "In-noti jiġu mill-captions ta’ Google stess, għalhekk isem jew numru jista’ jkun ħażin. Ma jiġi rrekordjat la awdjo u lanqas vidjow.",
    kept: "Il-kliem tat-telefonata jinżamm għal {{days}} ġurnata, għalik biss, u mbagħad jitħassar. Is-servizz tal-AI ta’ {{name}} jaqrah darba biex jikteb in-noti.",
  },
  list: {
    title: "It-telefonati tiegħek",
    footer: "Tarahom int biss. In-noti jibqgħu sakemm tħassarhom jew il-Bot jitħassar għal dejjem.",
    empty: "Għad m’hemmx telefonati.",
  },
  stage: {
    starting: "Dieħel fit-telefonata",
    waiting: "Qed jistenna li jdaħħluh",
    joined: "Qed jgħarraf lin-nies fit-telefonata",
    noting: "Qed jieħu n-noti",
    notingFor_one: "Ilu jieħu n-noti minuta",
    notingFor_two: "Ilu jieħu n-noti żewġ minuti",
    notingFor_few: "Ilu jieħu n-noti {{count}} minuti",
    notingFor_many: "Ilu jieħu n-noti {{count}}-il minuta",
    notingFor_other: "Ilu jieħu n-noti {{count}} minuta",
    writing: "Qed jikteb in-noti",
    done: "In-noti lesti",
    failed: "In-noti ma nkitbux",
    empty: "Ħadd ma tkellem, għalhekk m’hemmx noti",
    ended: "Intemmet",
  },
  hint: {
    waiting: "Daħħlu mit-telefonata. L-isem tiegħu hemm jgħid li qed jieħu n-noti.",
    captions: "Il-captions ta’ Google ma nxtegħlux, għalhekk għad m’hemm xejn miktub.",
    language: "Il-captions ta’ Google għadhom b’lingwa differenti minn dik li għażilt.",
  },
  reason: {
    nobody: "Ħadd ma daħħal lil {{name}} fi żmien {{minutes}} minuta, għalhekk telaq.",
    refused:
      "Google Meet jew min qed imexxi t-telefonata rrifjuta lil {{name}}. Dan jista’ jiġri meta l-kompjuter tiegħu jkun server f’data centre.",
    notice:
      "Il-Bot {{name}} ma setax jikteb fiċ-chat tat-telefonata, għalhekk ħareġ u ma ħax noti.",
    over: "Kulħadd ħareġ mit-telefonata.",
    left: "Il-Bot {{name}} ħareġ qabel ma ntemmet it-telefonata.",
    removed: "Xi ħadd neħħa lil {{name}} mit-telefonata.",
    long: "Il-Bot {{name}} ħareġ wara {{hours}} siegħa, l-itwal li jibqa’ f’telefonata.",
    unfit:
      "L-add-on ta’ Google Meet inbidel, u l-Bot {{name}} ma jistax iħabbar iktar li qiegħed hemm. Ma daħalx.",
    failed: "Il-konnessjoni mat-telefonata ntilfet.",
  },
  trouble: {
    held: "Il-Bot {{name}} ippawżat, jew il-baġit tiegħu għax-xahar intuża kollu. Il-kliem inżamm, għalhekk tista’ terġa’ tipprova.",
    signedOut:
      "Is-servizz tal-AI ta’ {{name}} m’għandux dħul għal dan. Il-kliem inżamm, għalhekk tista’ terġa’ tipprova.",
    model: "Is-servizz tal-AI ta’ {{name}} ma tax risposta tajba. Erġa’ pprova.",
    interrupted: "Il-kompjuter ta’ {{name}} ma rrispondiex. Erġa’ pprova.",
  },
  leave: "Oħroġ issa",
  leaveFailed: "Il-messaġġ ma wasalx għand {{name}}. Jekk jibqa’ fit-telefonata, neħħih int.",
  open: "Iftaħ in-noti",
  close: "Agħlaq",
  again: "Ikteb in-noti",
  againFailed: "In-noti ma bdewx jinkitbu. Erġa’ pprova.",
  loadOne: "Din it-telefonata ma llowdjatx.",
  gone: "Din it-telefonata m’għadhiex hawn.",
  summary: "Sommarju",
  decisions: "Deċiżjonijiet",
  tasks: {
    title: "Kompiti",
    footer: "Karta fuq it-tabellun jaraha kull min jaħdem hemm. Tgħid min ħa l-kompitu.",
    nobody: "Ma ssemma ħadd",
    outside: "{{who}}, mhux f’dan l-ispazju tax-xogħol",
    add: "Żid karta",
    added: "Fuq it-tabellun",
    all_one: "Żid karta",
    all_two: "Żid żewġ karti",
    all_few: "Żid {{count}} karti",
    all_many: "Żid {{count}}-il karta",
    all_other: "Żid {{count}} karta",
    failed: "Il-karta ma żdiditx. Erġa’ pprova.",
  },
  card: {
    who: "Meħud minn {{name}}",
    when: "Meta: {{when}}",
    from: "Min-noti ta’ telefonata: {{title}}",
  },
  words: {
    title: "X’intqal",
    footer: "Jinżamm sa {{date}}, għalik biss. Backup li sar qabel għad ikollu dan il-kliem.",
    forget: "Ħassar il-kliem",
    ask: "Trid tħassar dak li ntqal?",
    body: "In-noti jibqgħu. Wara dan ma jkunux jistgħu jerġgħu jinkitbu.",
    failed: "Il-kliem ma tħassarx.",
  },
  delete: {
    action: "Ħassar din it-telefonata",
    ask: "Trid tħassar din it-telefonata?",
    body: "In-noti u l-kliem tagħha jmorru għal dejjem. Il-karti li żidt jibqgħu.",
    failed: "It-telefonata ma tħassritx.",
    done: "It-telefonata tħassret",
  },
};
