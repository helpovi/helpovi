import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Zapisnikar ({{company}})",
  notice:
    "Pozdravljeni, sem pomočnik z umetno inteligenco podjetja {{company}} in v tem klicu delam zapiske za osebo, ki me je prosila. Berem Googlove podnapise in ne snemam zvoka ali slike. Če zapiskov ne želite, me odstranite iz klica.",
  title: "Zapiski sestankov",
  untitled: "Klic Google Meet",
  intro:
    "Pošljite Bota {{name}} v klic Google Meet, ki ga začnete ali ste vanj povabljeni. Potem so tukaj povzetek, odločitve in naloge.",
  loadError: "Vaših sestankov ni bilo mogoče naložiti.",
  setUp: {
    title: "Pripravite Bota {{name}} na klice",
    body: "{{name}} potrebuje dodatek Google Meet za Hermes Agent in svoj brskalnik. Prenos traja nekaj minut in nič ne stane.",
    action: "Nastavi",
    working: "Priprava na klice. To traja nekaj minut, to stran pa lahko zapustite.",
    failed:
      "Nastavitev se ni dokončala. Preverite, ali ima strežnik povezavo in prostor, ter poskusite znova.",
    failedStart: "Nastavitve ni bilo mogoče začeti.",
    owner: "To mora najprej nastaviti lastnik. Potreben je en pritisk na tej strani.",
  },
  unfit: {
    title: "{{name}} se tukaj ne more pridružiti klicem",
    body: "Njegov računalnik ali različica dodatka Google Meet na njem s tem ne deluje. Posodobitev Novogenta to morda povrne.",
  },
  away: "Računalnik Bota {{name}} se trenutno ne odziva, zato se ne more pridružiti klicu.",
  noRight:
    "Tukaj lahko berete svoje zapiske. Da bi Bota {{name}} poslali v klic, potrebujete pravico, da mu dajete delo.",
  start: {
    title: "Zapiski v klicu",
    link: "Povezava Google Meet",
    linkHint: "En klic naenkrat, na primer meet.google.com/abc-defg-hij",
    language: "Jezik, ki se govori v klicu",
    action: "Delaj zapiske",
    failed: "Bota {{name}} ni bilo mogoče poslati v klic. Poskusite znova.",
    refused: {
      link: "To ni povezava do klica Google Meet. Kopirajte jo iz vabila ali iz samega klica.",
      busy: "Bot je tukaj že v klicu za nekoga. Zapiski se delajo le v enem klicu naenkrat.",
      held: "Bot {{name}} je začasno ustavljen ali pa je porabil mesečni proračun.",
      notReady: "Bot {{name}} še ni pripravljen na klice. Čez trenutek znova poglejte to stran.",
    },
  },
  upcoming: {
    title: "Iz vašega koledarja",
    footer: "Klici v naslednjih 24 urah. Izberite enega in pritisnite »Delaj zapiske«.",
    none: "V naslednjih 24 urah ni klica Google Meet.",
    failed: "Vašega koledarja ni bilo mogoče prebrati.",
    connect: "Povežite svoj Google Koledar",
    connectNote: "Potem klic izberete tukaj, namesto da prilepite povezavo.",
  },
  facts: {
    title: "Preden začnete",
    notice:
      "{{name}} najprej v klepet klica napiše, da dela zapiske. Če tega ne more, odide in ne naredi nobenih.",
    enters:
      "Pridruži se z imenom, ki pove, da dela zapiske, in nekdo v klicu ga mora spustiti noter. Po {{minutes}} minutah pred vrati odide.",
    server: "Google Meet lahko zavrne strežnik v podatkovnem centru. Če se to zgodi, vidite tukaj.",
    source:
      "Zapiski nastanejo iz Googlovih podnapisov, zato je ime ali številka lahko napačna. Zvok in slika se ne snemata.",
    kept: "Besede iz klica se hranijo toliko dni: {{days}}, samo za vas, nato se izbrišejo. Storitev umetne inteligence Bota {{name}} jih enkrat prebere, da napiše zapiske.",
  },
  list: {
    title: "Vaši klici",
    footer:
      "Vidite jih samo vi. Zapiski ostanejo, dokler jih ne izbrišete ali dokler Bot ni trajno izbrisan.",
    empty: "Ni še klicev.",
  },
  stage: {
    starting: "Pridruževanje klicu",
    waiting: "Čaka, da ga spustijo noter",
    joined: "Obveščanje ljudi v klicu",
    noting: "Dela zapiske",
    notingFor_one: "Dela zapiske že {{count}} minuto",
    notingFor_two: "Dela zapiske že {{count}} minuti",
    notingFor_few: "Dela zapiske že {{count}} minute",
    notingFor_other: "Dela zapiske že {{count}} minut",
    writing: "Pisanje zapiskov",
    done: "Zapiski so pripravljeni",
    failed: "Zapiski niso bili napisani",
    empty: "Nihče ni govoril, zato zapiskov ni",
    ended: "Končano",
  },
  hint: {
    waiting: "Spustite ga noter iz klica. Njegovo ime tam pove, da dela zapiske.",
    captions: "Googlovi podnapisi se niso vklopili, zato še ni nič zapisano.",
    language: "Googlovi podnapisi ostajajo v drugem jeziku, kot ste ga izbrali.",
  },
  reason: {
    nobody: "Nihče ni spustil Bota {{name}} noter v {{minutes}} minutah, zato je odšel.",
    refused:
      "Google Meet ali gostitelj je zavrnil Bota {{name}}. To se lahko zgodi, če je njegov računalnik strežnik v podatkovnem centru.",
    notice: "Bot {{name}} ni mogel pisati v klepet klica, zato je odšel in ni naredil zapiskov.",
    over: "Vsi so zapustili klic.",
    left: "Bot {{name}} je odšel, preden se je klic končal.",
    removed: "Nekdo je odstranil Bota {{name}} iz klica.",
    long: "Bot {{name}} je odšel po {{hours}} urah, kar je najdlje, da ostane v klicu.",
    unfit:
      "Dodatek Google Meet se je spremenil in Bot {{name}} se ne more več predstaviti. Ni se pridružil.",
    failed: "Povezava s klicem se je prekinila.",
  },
  trouble: {
    held: "Bot {{name}} je začasno ustavljen ali pa je porabil mesečni proračun. Besede so shranjene, zato lahko poskusite znova.",
    signedOut:
      "Storitev umetne inteligence Bota {{name}} za to nima prijave. Besede so shranjene, zato lahko poskusite znova.",
    model:
      "Storitev umetne inteligence Bota {{name}} ni dala uporabnega odgovora. Poskusite znova.",
    interrupted: "Računalnik Bota {{name}} se ni odzval. Poskusite znova.",
  },
  leave: "Zapusti zdaj",
  leaveFailed: "{{name}} ni dobil sporočila. Če ostane, ga sami odstranite iz klica.",
  open: "Odpri zapiske",
  close: "Zapri",
  again: "Napiši zapiske",
  againFailed: "Pisanja ni bilo mogoče začeti. Poskusite znova.",
  loadOne: "Tega klica ni bilo mogoče naložiti.",
  gone: "Tega klica ni več tukaj.",
  summary: "Povzetek",
  decisions: "Odločitve",
  tasks: {
    title: "Naloge",
    footer: "Kartico na tabli vidijo vsi, ki tam delajo. Na njej piše, kdo je nalogo prevzel.",
    nobody: "Nihče ni bil imenovan",
    outside: "{{who}}, ni v tem delovnem prostoru",
    add: "Dodaj kartico",
    added: "Na tabli",
    all_one: "Dodaj {{count}} kartico",
    all_two: "Dodaj {{count}} kartici",
    all_few: "Dodaj {{count}} kartice",
    all_other: "Dodaj {{count}} kartic",
    failed: "Kartice ni bilo mogoče dodati. Poskusite znova.",
  },
  card: {
    who: "Prevzeto: {{name}}",
    when: "Kdaj: {{when}}",
    from: "Iz zapiskov klica: {{title}}",
  },
  words: {
    title: "Kaj je bilo povedano",
    footer: "Hranjeno samo za vas do: {{date}}. V prej ustvarjeni varnostni kopiji so še vedno.",
    forget: "Izbriši povedano",
    ask: "Želite izbrisati povedano?",
    body: "Zapiski ostanejo. Po tem jih ni mogoče znova napisati.",
    failed: "Besed ni bilo mogoče izbrisati.",
  },
  delete: {
    action: "Izbriši ta klic",
    ask: "Želite izbrisati ta klic?",
    body: "Zapiski in besede se trajno izbrišejo. Kartice, ki ste jih dodali, ostanejo.",
    failed: "Klica ni bilo mogoče izbrisati.",
    done: "Klic je izbrisan",
  },
};
