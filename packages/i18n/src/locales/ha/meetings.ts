import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Bayanan kula don {{company}}",
  notice:
    "Sannu, ni mataimakin AI ne na {{company}}, ina ɗaukar bayanan kula a wannan taron don mutumin da ya tambaye ni. Ina karanta rubutun magana na Google, ba na naɗar sauti ko bidiyo. Idan ba ku so a ɗauki bayanan kula, ku cire ni daga taron.",
  title: "Bayanan kula na taro",
  untitled: "Taron Google Meet",
  intro:
    "Ku aika {{name}} zuwa taron Google Meet da kuka fara ko aka gayyace ku. Bayan haka za ku sami taƙaitawa, shawarwarin da aka yanke da ayyuka a nan.",
  loadError: "An kasa loda tarukanku.",
  setUp: {
    title: "Shirya {{name}} don taruka",
    body: "{{name}} na buƙatar add-on na Google Meet don Hermes Agent da burauza ta kansa. Saukewar na ɗaukar ’yan mintuna kuma ba ta cin kuɗi.",
    action: "Kafa shi",
    working:
      "Ana shiryawa don taruka. Wannan na ɗaukar ’yan mintuna, kuma kuna iya barin wannan shafin.",
    failed:
      "Kafawar ba ta ƙare ba. Ku tabbatar server na da intanet da sarari, sannan ku sake gwadawa.",
    failedStart: "An kasa fara kafawar.",
    owner: "Dole mai mallaka ya fara kafa wannan. Dannawa ɗaya ce a wannan shafin.",
  },
  unfit: {
    title: "Bot {{name}} ba zai iya shiga taruka a nan ba",
    body: "Kwamfutarsa, ko sigar add-on na Google Meet da ke ciki, ba ta aiki da wannan. Sabuntawar Novogent na iya dawo da shi.",
  },
  away: "Kwamfutar {{name}} ba ta amsawa yanzu, don haka ba zai iya shiga taro ba.",
  noRight:
    "Kuna iya karanta bayanan kularku a nan. Don aika {{name}} zuwa taro, kuna buƙatar izinin ba shi aiki.",
  start: {
    title: "Ɗaukar bayanan kula a taro",
    link: "Link na Google Meet",
    linkHint: "Taro ɗaya a lokaci ɗaya, kamar meet.google.com/abc-defg-hij",
    language: "Harshen da ake magana da shi a taron",
    action: "Ɗauki bayanan kula",
    failed: "An kasa aika {{name}} zuwa taron. Ku sake gwadawa.",
    refused: {
      link: "Wannan ba link na taron Google Meet ba ne. Ku kwafa shi daga gayyatar ko daga taron kansa.",
      busy: "Wani Bot na cikin taro tuni don wani a nan. Taro ɗaya ne kawai ake ɗaukar bayanan kula a lokaci ɗaya.",
      held: "An dakatar da {{name}}, ko kasafin kuɗinsa na wata ya ƙare.",
      notReady:
        "Bot {{name}} bai shirya don taruka ba tukuna. Ku sake duba wannan shafin nan da ɗan lokaci.",
    },
  },
  upcoming: {
    title: "Daga kalandarku",
    footer: "Tarukan awa 24 masu zuwa. Ku zaɓi ɗaya, sannan ku danna “Ɗauki bayanan kula”.",
    none: "Babu taron Google Meet a awa 24 masu zuwa.",
    failed: "An kasa karanta kalandarku.",
    connect: "Haɗa Google Calendar ɗinku",
    connectNote: "Sai ku riƙa zaɓar taro a nan maimakon manna link ɗinsa.",
  },
  facts: {
    title: "Kafin ku fara",
    notice:
      "Bot {{name}} zai fara rubutawa a hirar taron cewa yana ɗaukar bayanan kula. Idan ba zai iya ba, zai fita ba tare da ɗaukar komai ba.",
    enters:
      "Zai shiga da sunan da ke faɗin cewa yana ɗaukar bayanan kula, kuma dole wani a taron ya bar shi ya shiga. Bayan minti {{minutes}} a bakin ƙofa zai tafi.",
    server:
      "Google Meet na iya ƙin server da ke data center. Za ku gan shi a nan idan hakan ya faru.",
    source:
      "Bayanan kula na fitowa daga rubutun magana na Google, don haka suna ko lamba na iya zama ba daidai ba. Ba a naɗar sauti ko bidiyo.",
    kept: "Ana riƙe kalmomin taron har kwana {{days}}, ku kaɗai kuke ganinsu, sannan a goge su. Sabis ɗin AI na {{name}} na karanta su sau ɗaya don rubuta bayanan kula.",
  },
  list: {
    title: "Tarukanku",
    footer:
      "Ku kaɗai kuke ganinsu. Bayanan kula za su tsaya sai kun goge su ko an goge Bot ɗin har abada.",
    empty: "Babu taro tukuna.",
  },
  stage: {
    starting: "Ana shiga taron",
    waiting: "Ana jiran a bar shi ya shiga",
    joined: "Ana gaya wa mutanen da ke taron",
    noting: "Ana ɗaukar bayanan kula",
    notingFor_one: "Ana ɗaukar bayanan kula tun minti {{count}}",
    notingFor_other: "Ana ɗaukar bayanan kula tun minti {{count}}",
    writing: "Ana rubuta bayanan kula",
    done: "Bayanan kula sun shirya",
    failed: "Ba a rubuta bayanan kula ba",
    empty: "Babu wanda ya yi magana, don haka babu bayanan kula",
    ended: "Ya ƙare",
  },
  hint: {
    waiting:
      "Ku bar shi ya shiga daga taron. Sunansa a can na faɗin cewa yana ɗaukar bayanan kula.",
    captions: "Rubutun magana na Google bai kunna ba, don haka ba a rubuta komai ba tukuna.",
    language: "Rubutun magana na Google na fitowa da wani harshe, ba wanda kuka zaɓa ba.",
  },
  reason: {
    nobody: "Babu wanda ya bar Bot {{name}} ya shiga cikin minti {{minutes}}, don haka ya tafi.",
    refused:
      "Google Meet ko mai masaukin taron ya ƙi {{name}}. Hakan na iya faruwa idan kwamfutarsa server ce a data center.",
    notice:
      "Bot {{name}} ya kasa rubutu a hirar taron, don haka ya fita ba tare da ɗaukar bayanan kula ba.",
    over: "Kowa ya bar taron.",
    left: "Bot {{name}} ya fita kafin taron ya ƙare.",
    removed: "Wani ya cire {{name}} daga taron.",
    long: "Bot {{name}} ya fita bayan awa {{hours}}, mafi tsawon da yake zama a taro.",
    unfit:
      "Add-on na Google Meet ya canza, kuma Bot {{name}} ba zai iya gabatar da kansa ba yanzu. Bai shiga ba.",
    failed: "Haɗin taron ya katse.",
  },
  trouble: {
    held: "An dakatar da {{name}}, ko kasafin kuɗinsa na wata ya ƙare. An riƙe kalmomin, don haka kuna iya sake gwadawa.",
    signedOut:
      "Ba a shiga sabis ɗin AI na {{name}} don wannan ba. An riƙe kalmomin, don haka kuna iya sake gwadawa.",
    model: "Sabis ɗin AI na {{name}} bai ba da amsa mai amfani ba. Ku sake gwadawa.",
    interrupted: "Kwamfutar {{name}} ba ta amsa ba. Ku sake gwadawa.",
  },
  leave: "Fita yanzu",
  leaveFailed: "Bot {{name}} bai sami saƙon ba. Ku cire shi daga taron da kanku idan ya tsaya.",
  open: "Buɗe bayanan kula",
  close: "Rufe",
  again: "Rubuta bayanan kula",
  againFailed: "An kasa fara rubutu. Ku sake gwadawa.",
  loadOne: "An kasa loda wannan taron.",
  gone: "Wannan taron ba ya nan yanzu.",
  summary: "Taƙaitawa",
  decisions: "Shawarwarin da aka yanke",
  tasks: {
    title: "Ayyuka",
    footer:
      "Duk wanda ke aiki a kan allo na ganin katin da ke can. Yana faɗin wanda ya ɗauki aikin.",
    nobody: "Ba a ambaci kowa ba",
    outside: "{{who}}, ba a wannan wurin aiki ba",
    add: "Ƙara kati",
    added: "Yana kan allo",
    all_one: "Ƙara kati {{count}}",
    all_other: "Ƙara katuna {{count}}",
    failed: "An kasa ƙara katin. Ku sake gwadawa.",
  },
  card: {
    who: "Mai aikin: {{name}}",
    when: "Lokaci: {{when}}",
    from: "Daga bayanan kula na taro: {{title}}",
  },
  words: {
    title: "Abin da aka faɗa",
    footer:
      "Ana riƙe su har {{date}} ku kaɗai. Kwafin ajiya da aka yi kafin lokacin na ɗauke da su har yanzu.",
    forget: "Goge kalmomin",
    ask: "A goge abin da aka faɗa?",
    body: "Bayanan kula za su tsaya. Ba za a iya sake rubuta su ba bayan wannan.",
    failed: "An kasa goge kalmomin.",
  },
  delete: {
    action: "Goge wannan taron",
    ask: "A goge wannan taron?",
    body: "Bayanan kularsa da kalmominsa za su tafi har abada. Katunan da kuka ƙara za su tsaya.",
    failed: "An kasa goge taron.",
    done: "An goge taron",
  },
};
