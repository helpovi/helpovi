import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Shënime për {{company}}",
  notice:
    "Përshëndetje, jam një asistent AI i {{company}} dhe mbaj shënime në këtë thirrje për personin që ma kërkoi. Lexoj titrat e Google dhe nuk regjistroj zë a video. Nëse nuk doni të mbahen shënime, më hiqni nga thirrja.",
  title: "Shënimet e takimeve",
  untitled: "Thirrje në Google Meet",
  intro:
    "Dërgoje Botin {{name}} në një thirrje në Google Meet që e nis ti ose ku ke ftesë. Pastaj i ke këtu përmbledhjen, vendimet dhe detyrat.",
  loadError: "Takimet e tua nuk u ngarkuan.",
  setUp: {
    title: "Përgatite Botin {{name}} për thirrje",
    body: "{{name}} ka nevojë për shtesën e Google Meet për Hermes Agent dhe për një shfletues të vetin. Shkarkimi zgjat disa minuta dhe nuk kushton asgjë.",
    action: "Konfiguroje",
    working: "Po bëhet gati për thirrje. Kjo zgjat disa minuta, dhe mund të dalësh nga kjo faqe.",
    failed:
      "Konfigurimi nuk mbaroi. Kontrollo nëse serveri ka lidhje dhe hapësirë të lirë në disk, pastaj provo përsëri.",
    failedStart: "Konfigurimi nuk nisi.",
    owner: "Këtë duhet ta konfigurojë më parë një pronar. Mjafton një shtypje në këtë faqe.",
  },
  unfit: {
    title: "{{name}} nuk hyn dot në thirrje këtu",
    body: "Kompjuteri i tij, ose versioni i shtesës së Google Meet aty, nuk punon me këtë. Mund ta rikthejë një përditësim i Novogent.",
  },
  away: "Kompjuteri i Botit {{name}} nuk përgjigjet tani, prandaj ai nuk hyn dot në një thirrje.",
  noRight:
    "Këtu mund t’i lexosh shënimet e tua. Për ta dërguar Botin {{name}} në një thirrje, të duhet leja për t’i dhënë punë.",
  start: {
    title: "Mbaj shënime në një thirrje",
    link: "Linku i Google Meet",
    linkHint: "Një thirrje në të njëjtën kohë, për shembull meet.google.com/abc-defg-hij",
    language: "Gjuha që flitet në thirrje",
    action: "Mbaj shënime",
    failed: "{{name}} nuk u dërgua në thirrje. Provo përsëri.",
    refused: {
      link: "Ky nuk është linku i një thirrjeje në Google Meet. Kopjoje nga ftesa ose nga vetë thirrja.",
      busy: "Një Bot është tashmë në një thirrje për dikë këtu. Shënime mbahen vetëm në një thirrje në të njëjtën kohë.",
      held: "{{name}} është në pauzë ose e ka mbaruar buxhetin e muajit.",
      notReady: "{{name}} nuk është ende gati për thirrje. Shiko përsëri këtë faqe pas pak.",
    },
  },
  upcoming: {
    title: "Nga kalendari yt",
    footer: "Thirrjet në 24 orët e ardhshme. Zgjidh një, pastaj shtyp Mbaj shënime.",
    none: "Asnjë thirrje në Google Meet në 24 orët e ardhshme.",
    failed: "Kalendari yt nuk u lexua.",
    connect: "Lidh Google Calendar",
    connectNote: "Pastaj e zgjedh thirrjen këtu, në vend që të ngjisësh linkun e saj.",
  },
  facts: {
    title: "Para se të nisësh",
    notice:
      "{{name}} shkruan më parë në bisedën e thirrjes që mban shënime. Nëse nuk shkruan dot, del dhe nuk mban asnjë.",
    enters:
      "Hyn me një emër që thotë se mban shënime, dhe dikush në thirrje duhet ta lejojë të hyjë. Pas {{minutes}} minutash te dera, ikën.",
    server:
      "Google Meet mund ta refuzojë një server në një qendër të dhënash. Nëse ndodh, e sheh këtu.",
    source:
      "Shënimet vijnë nga titrat e vetë Google, prandaj një emër a një numër mund të jetë i gabuar. Nuk regjistrohet zë a video.",
    kept: "Fjalët e thirrjes ruhen për {{days}} ditë, vetëm për ty, dhe pastaj fshihen. Shërbimi AI i Botit {{name}} i lexon një herë për të shkruar shënimet.",
  },
  list: {
    title: "Thirrjet e tua",
    footer:
      "I sheh vetëm ti. Shënimet mbeten derisa t’i fshish ose derisa Boti të fshihet përgjithmonë.",
    empty: "Ende asnjë thirrje.",
  },
  stage: {
    starting: "Po hyn në thirrje",
    waiting: "Pret ta lejojnë të hyjë",
    joined: "Po njofton njerëzit në thirrje",
    noting: "Po mban shënime",
    notingFor_one: "Po mban shënime prej {{count}} minute",
    notingFor_other: "Po mban shënime prej {{count}} minutash",
    writing: "Po shkruan shënimet",
    done: "Shënimet janë gati",
    failed: "Shënimet nuk u shkruan",
    empty: "Nuk foli askush, prandaj nuk ka shënime",
    ended: "Mbaroi",
  },
  hint: {
    waiting: "Lejoje të hyjë nga thirrja. Emri i tij atje thotë që mban shënime.",
    captions: "Titrat e Google nuk u aktivizuan, prandaj ende nuk shkruhet asgjë.",
    language: "Titrat e Google mbeten në një gjuhë tjetër nga ajo që zgjodhe.",
  },
  reason: {
    nobody: "Askush nuk e lejoi Botin {{name}} të hyjë brenda {{minutes}} minutash, prandaj iku.",
    refused:
      "Google Meet ose organizatori e refuzoi Botin {{name}}. Kjo mund të ndodhë kur kompjuteri i tij është server në një qendër të dhënash.",
    notice: "{{name}} nuk shkroi dot në bisedën e thirrjes, prandaj iku dhe nuk mbajti shënime.",
    over: "Të gjithë dolën nga thirrja.",
    left: "{{name}} doli para se të mbaronte thirrja.",
    removed: "Dikush e hoqi Botin {{name}} nga thirrja.",
    long: "{{name}} doli pas {{hours}} orësh, koha më e gjatë që qëndron në një thirrje.",
    unfit:
      "Shtesa e Google Meet ka ndryshuar dhe {{name}} nuk e njofton dot më praninë e vet. Nuk hyri.",
    failed: "Lidhja me thirrjen u ndërpre.",
  },
  trouble: {
    held: "{{name}} është në pauzë ose e ka mbaruar buxhetin e muajit. Fjalët janë ruajtur, prandaj mund të provosh përsëri.",
    signedOut:
      "Shërbimi AI i Botit {{name}} nuk ka hyrje për këtë. Fjalët janë ruajtur, prandaj mund të provosh përsëri.",
    model: "Shërbimi AI i Botit {{name}} nuk dha një përgjigje të përdorshme. Provo përsëri.",
    interrupted: "Kompjuteri i Botit {{name}} nuk u përgjigj. Provo përsëri.",
  },
  leave: "Dil tani",
  leaveFailed: "Mesazhi nuk mbërriti te {{name}}. Hiqe vetë nga thirrja nëse mbetet.",
  open: "Hap shënimet",
  close: "Mbyll",
  again: "Shkruaj shënimet",
  againFailed: "Shkrimi nuk nisi. Provo përsëri.",
  loadOne: "Kjo thirrje nuk u ngarkua.",
  gone: "Kjo thirrje nuk është më këtu.",
  summary: "Përmbledhja",
  decisions: "Vendimet",
  tasks: {
    title: "Detyrat",
    footer:
      "Një kartë në tabelë e shohin të gjithë që punojnë aty. Tregon kush e mori përsipër detyrën.",
    nobody: "Nuk u përmend askush",
    outside: "{{who}}, jo në këtë hapësirë pune",
    add: "Shto një kartë",
    added: "Në tabelë",
    all_one: "Shto {{count}} kartë",
    all_other: "Shto {{count}} karta",
    failed: "Karta nuk u shtua. Provo përsëri.",
  },
  card: {
    who: "E mori përsipër {{name}}",
    when: "Kur: {{when}}",
    from: "Nga shënimet e një thirrjeje: {{title}}",
  },
  words: {
    title: "Çfarë u tha",
    footer:
      "Ruhet deri më {{date}}, vetëm për ty. Një kopje rezervë e bërë para asaj date i ka ende.",
    forget: "Fshi fjalët",
    ask: "Të fshihet çfarë u tha?",
    body: "Shënimet mbeten. Pas kësaj nuk shkruhen dot përsëri.",
    failed: "Fjalët nuk u fshinë.",
  },
  delete: {
    action: "Fshi këtë thirrje",
    ask: "Të fshihet kjo thirrje?",
    body: "Shënimet dhe fjalët e saj fshihen përgjithmonë. Kartat që shtove mbeten.",
    failed: "Thirrja nuk u fshi.",
    done: "Thirrja u fshi",
  },
};
