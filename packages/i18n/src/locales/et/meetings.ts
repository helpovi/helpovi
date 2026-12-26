import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Märkmed ettevõttele {{company}}",
  notice:
    "Tere, olen ettevõtte {{company}} tehisarust assistent ja teen selles kõnes märkmeid inimese jaoks, kes mind palus. Loen Google’i subtiitreid ega salvesta heli ega videot. Kui te märkmete tegemist ei soovi, eemaldage mind kõnest.",
  title: "Koosolekumärkmed",
  untitled: "Google Meeti kõne",
  intro:
    "Saada {{name}} Google Meeti kõnesse, mille alustad või kuhu sind kutsuti. Pärast on siin kokkuvõte, otsused ja ülesanded.",
  loadError: "Sinu koosolekuid ei õnnestunud laadida.",
  setUp: {
    title: "Valmista {{name}} kõnedeks ette",
    body: "{{name}} vajab Google Meeti lisandmoodulit Hermes Agentile ja oma brauserit. Allalaadimine võtab mõne minuti ega maksa midagi.",
    action: "Seadista",
    working: "Kõnedeks valmistumine. See võtab mõne minuti ja saad sellelt lehelt lahkuda.",
    failed:
      "Seadistamine ei lõppenud. Kontrolli, kas serveril on ühendus ja vaba ruum, ja proovi uuesti.",
    failedStart: "Seadistamist ei õnnestunud alustada.",
    owner: "Selle peab enne seadistama omanik. See võtab sellel lehel ühe vajutuse.",
  },
  unfit: {
    title: "{{name}} ei saa siin kõnedega liituda",
    body: "Selle arvuti või seal oleva Google Meeti lisandmooduli versioon ei tööta sellega. Novogenti uuendus võib selle tagasi tuua.",
  },
  away: "Boti {{name}} arvuti praegu ei vasta, seega ta ei saa kõnega liituda.",
  noRight:
    "Saad siin oma märkmeid lugeda. Botile {{name}} kõnesse saatmiseks on vaja õigust talle tööd anda.",
  start: {
    title: "Tee kõnes märkmeid",
    link: "Google Meeti link",
    linkHint: "Korraga üks kõne, näiteks meet.google.com/abc-defg-hij",
    language: "Kõnes räägitav keel",
    action: "Tee märkmeid",
    failed: "Botti {{name}} ei õnnestunud kõnesse saata. Proovi uuesti.",
    refused: {
      link: "See pole Google Meeti kõne link. Kopeeri see kutsest või kõnest endast.",
      busy: "Üks Bot on siin juba kellegi kõnes. Märkmeid tehakse korraga ainult ühes kõnes.",
      held: "{{name}} on pausil või selle kuu eelarve on ära kasutatud.",
      notReady: "{{name}} pole veel kõnedeks valmis. Vaata seda lehte hetke pärast uuesti.",
    },
  },
  upcoming: {
    title: "Sinu kalendrist",
    footer: "Järgmise 24 tunni kõned. Vali üks ja vajuta siis „Tee märkmeid“.",
    none: "Järgmise 24 tunni jooksul pole Google Meeti kõnet.",
    failed: "Sinu kalendrit ei õnnestunud lugeda.",
    connect: "Ühenda oma Google’i kalender",
    connectNote: "Siis valid kõne siit, mitte ei kleebi selle linki.",
  },
  facts: {
    title: "Enne alustamist",
    notice:
      "{{name}} kirjutab enne kõne vestlusesse, et teeb märkmeid. Kui ta ei saa, lahkub ja märkmeid ei tee.",
    enters:
      "Ta liitub nime all, mis ütleb, et ta teeb märkmeid, ja keegi kõnes peab ta sisse laskma. Pärast {{minutes}} minutit ukse taga ta lahkub.",
    server:
      "Google Meet võib andmekeskuses oleva serveri tagasi saata. Kui nii juhtub, näed seda siin.",
    source:
      "Märkmed tulevad Google’i enda subtiitritest, seega võib mõni nimi või arv olla vale. Heli ega videot ei salvestata.",
    kept: "Kõne sõnu hoitakse {{days}} päeva ainult sinu jaoks ja siis kustutatakse. Boti {{name}} tehisaruteenus loeb need märkmete kirjutamiseks ühe korra läbi.",
  },
  list: {
    title: "Sinu kõned",
    footer:
      "Neid näed ainult sina. Märkmed jäävad alles, kuni need kustutad või Bot jäädavalt kustutatakse.",
    empty: "Kõnesid veel pole.",
  },
  stage: {
    starting: "Kõnega liitumine",
    waiting: "Ootab sisselaskmist",
    joined: "Kõnes osalejatele teatamine",
    noting: "Teeb märkmeid",
    notingFor_one: "Teeb märkmeid {{count}} minut",
    notingFor_other: "Teeb märkmeid {{count}} minutit",
    writing: "Märkmete kirjutamine",
    done: "Märkmed on valmis",
    failed: "Märkmeid ei kirjutatud",
    empty: "Keegi ei rääkinud, seega märkmeid pole",
    ended: "Lõppenud",
  },
  hint: {
    waiting: "Lase ta kõnest sisse. Tema nimi ütleb seal, et ta teeb märkmeid.",
    captions: "Google’i subtiitrid ei lülitunud sisse, seega pole veel midagi kirja pandud.",
    language: "Google’i subtiitrid jäävad muus keeles kui sinu valitud.",
  },
  reason: {
    nobody: "Keegi ei lasknud Botti {{name}} {{minutes}} minuti jooksul sisse, seega ta lahkus.",
    refused:
      "Google Meet või võõrustaja saatis Boti {{name}} tagasi. See võib juhtuda, kui tema arvuti on server andmekeskuses.",
    notice: "{{name}} ei saanud kõne vestlusesse kirjutada, seega lahkus ja märkmeid ei teinud.",
    over: "Kõik lahkusid kõnest.",
    left: "{{name}} lahkus enne kõne lõppu.",
    removed: "Keegi eemaldas Boti {{name}} kõnest.",
    long: "{{name}} lahkus {{hours}} tunni pärast, mis on pikim aeg, mille ta kõnes püsib.",
    unfit:
      "Google Meeti lisandmoodul muutus ja {{name}} ei saa enam endast teada anda. Ta ei liitunud.",
    failed: "Ühendus kõnega katkes.",
  },
  trouble: {
    held: "{{name}} on pausil või selle kuu eelarve on ära kasutatud. Sõnad on alles, nii et saad uuesti proovida.",
    signedOut:
      "Boti {{name}} tehisaruteenuses pole selleks sisse logitud. Sõnad on alles, nii et saad uuesti proovida.",
    model: "Boti {{name}} tehisaruteenus ei andnud kasutatavat vastust. Proovi uuesti.",
    interrupted: "Boti {{name}} arvuti ei vastanud. Proovi uuesti.",
  },
  leave: "Lahku kohe",
  leaveFailed: "{{name}} ei saanud teadet. Kui ta jääb kõnesse, eemalda ta ise.",
  open: "Ava märkmed",
  close: "Sulge",
  again: "Kirjuta märkmed",
  againFailed: "Kirjutamist ei õnnestunud alustada. Proovi uuesti.",
  loadOne: "Seda kõnet ei õnnestunud laadida.",
  gone: "Seda kõnet siin enam pole.",
  summary: "Kokkuvõte",
  decisions: "Otsused",
  tasks: {
    title: "Ülesanded",
    footer:
      "Tahvlil olevat kaarti näevad kõik, kes seal töötavad. Sellel on kirjas, kes ülesande võttis.",
    nobody: "Kedagi ei nimetatud",
    outside: "{{who}}, pole selles tööruumis",
    add: "Lisa kaart",
    added: "Tahvlil",
    all_one: "Lisa {{count}} kaart",
    all_other: "Lisa {{count}} kaarti",
    failed: "Kaarti ei õnnestunud lisada. Proovi uuesti.",
  },
  card: {
    who: "Võttis enda peale: {{name}}",
    when: "Millal: {{when}}",
    from: "Kõne märkmetest: {{title}}",
  },
  words: {
    title: "Mida öeldi",
    footer:
      "Hoitakse ainult sinu jaoks kuni: {{date}}. Enne seda tehtud varukoopiates on need ikka alles.",
    forget: "Kustuta sõnad",
    ask: "Kas kustutada öeldu?",
    body: "Märkmed jäävad. Pärast seda neid uuesti kirjutada ei saa.",
    failed: "Sõnu ei õnnestunud kustutada.",
  },
  delete: {
    action: "Kustuta see kõne",
    ask: "Kas kustutada see kõne?",
    body: "Selle märkmed ja sõnad kustutatakse jäädavalt. Lisatud kaardid jäävad.",
    failed: "Kõnet ei õnnestunud kustutada.",
    done: "Kõne kustutatud",
  },
};
