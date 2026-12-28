import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Zapisničar ({{company}})",
  notice:
    "Zdravo, ja sam AI pomoćnik firme {{company}} i u ovom pozivu vodim bilješke za osobu koja me je to zamolila. Čitam Googleove titlove i ne snimam zvuk ni video. Ako ne želite bilješke, uklonite me iz poziva.",
  title: "Bilješke sa sastanaka",
  untitled: "Poziv u Google Meetu",
  intro:
    "Pošaljite Bota {{name}} u Google Meet poziv koji vi započnete ili na koji ste pozvani. Poslije ovdje imate sažetak, odluke i zadatke.",
  loadError: "Vaši sastanci nisu učitani.",
  setUp: {
    title: "Pripremite Bota {{name}} za pozive",
    body: "Botu {{name}} treba Google Meet dodatak za Hermes Agent i vlastiti preglednik. Preuzimanje traje nekoliko minuta i besplatno je.",
    action: "Postavi",
    working: "Priprema za pozive. To traje nekoliko minuta, a ovu stranicu možete napustiti.",
    failed:
      "Postavljanje nije završeno. Provjerite ima li server vezu i slobodan prostor, pa pokušajte ponovo.",
    failedStart: "Postavljanje nije pokrenuto.",
    owner: "Ovo prvo mora postaviti vlasnik. Dovoljan je jedan pritisak na ovoj stranici.",
  },
  unfit: {
    title: "{{name}} ovdje ne može ulaziti u pozive",
    body: "Njegov računar, ili verzija Google Meet dodatka na njemu, ne radi s ovim. Ažuriranje Helpovija to možda popravi.",
  },
  away: "Računar Bota {{name}} trenutno ne odgovara, pa ne može ući u poziv.",
  noRight:
    "Ovdje možete čitati svoje bilješke. Da biste Bota {{name}} poslali u poziv, treba vam pravo da mu dajete posao.",
  start: {
    title: "Vodi bilješke u pozivu",
    link: "Google Meet link",
    linkHint: "Jedan po jedan poziv, naprimjer meet.google.com/abc-defg-hij",
    language: "Jezik kojim se govori u pozivu",
    action: "Vodi bilješke",
    failed: "Bot {{name}} nije poslan u poziv. Pokušajte ponovo.",
    refused: {
      link: "Ovo nije link Google Meet poziva. Kopirajte ga iz pozivnice ili iz samog poziva.",
      busy: "Jedan Bot je već u pozivu za nekoga ovdje. Bilješke se vode samo za jedan po jedan poziv.",
      held: "Bot {{name}} je pauziran ili mu je potrošen mjesečni budžet.",
      notReady:
        "{{name}} još nije spreman za pozive. Pogledajte ovu stranicu ponovo za koji trenutak.",
    },
  },
  upcoming: {
    title: "Iz vašeg kalendara",
    footer: "Pozivi u naredna 24 sata. Odaberite jedan, pa pritisnite „Vodi bilješke”.",
    none: "U naredna 24 sata nema Google Meet poziva.",
    failed: "Vaš kalendar se nije mogao pročitati.",
    connect: "Poveži svoj Google kalendar",
    connectNote: "Tada ovdje birate poziv umjesto da lijepite njegov link.",
  },
  facts: {
    title: "Prije nego što počnete",
    notice:
      "{{name}} prvo u razgovoru poziva napiše da vodi bilješke. Ako ne može, izlazi i ne vodi ih.",
    enters:
      "Ulazi pod imenom koje kaže da vodi bilješke i neko u pozivu mora ga pustiti. Nakon {{minutes}} minuta čekanja na ulazu odlazi.",
    server:
      "Google Meet može odbiti server u podatkovnom centru. Ako se to desi, vidjet ćete ovdje.",
    source:
      "Bilješke nastaju iz Googleovih titlova, pa ime ili broj mogu biti pogrešni. Zvuk i video se ne snimaju.",
    kept: "Riječi iz poziva čuvaju se {{days}} dana, samo za vas, a zatim se brišu. AI usluga Bota {{name}} pročita ih jednom da napiše bilješke.",
  },
  list: {
    title: "Vaši pozivi",
    footer:
      "Vidite ih samo vi. Bilješke ostaju dok ih ne izbrišete ili dok se Bot trajno ne izbriše.",
    empty: "Još nema poziva.",
  },
  stage: {
    starting: "Ulazi u poziv",
    waiting: "Čeka da ga puste",
    joined: "Obavještava ljude u pozivu",
    noting: "Vodi bilješke",
    notingFor_one: "Vodi bilješke {{count}} minutu",
    notingFor_few: "Vodi bilješke {{count}} minute",
    notingFor_other: "Vodi bilješke {{count}} minuta",
    writing: "Pisanje bilješki",
    done: "Bilješke su spremne",
    failed: "Bilješke nisu napisane",
    empty: "Niko nije govorio, pa nema bilješki",
    ended: "Završeno",
  },
  hint: {
    waiting: "Pustite ga iz poziva. Njegovo ime tamo kaže da vodi bilješke.",
    captions: "Googleovi titlovi se nisu uključili, pa se još ništa ne zapisuje.",
    language: "Googleovi titlovi ostaju na drugom jeziku, a ne na onom koji ste odabrali.",
  },
  reason: {
    nobody: "Niko nije pustio Bota {{name}} {{minutes}} minuta, pa je otišao.",
    refused:
      "Google Meet ili domaćin odbio je Bota {{name}}. To se može desiti kad mu je računar server u podatkovnom centru.",
    notice: "Bot {{name}} nije mogao pisati u razgovoru poziva, pa je otišao bez bilješki.",
    over: "Svi su napustili poziv.",
    left: "Bot {{name}} je otišao prije kraja poziva.",
    removed: "Neko je uklonio Bota {{name}} iz poziva.",
    long: "{{name}} u pozivu ostaje najviše {{hours}} sati, pa je otišao.",
    unfit:
      "Google Meet dodatak se promijenio i Bot {{name}} se više ne može predstaviti. Nije ušao.",
    failed: "Veza s pozivom je prekinuta.",
  },
  trouble: {
    held: "Bot {{name}} je pauziran ili mu je potrošen mjesečni budžet. Riječi su sačuvane, pa možete pokušati ponovo.",
    signedOut:
      "AI usluga Bota {{name}} nema prijavu za ovo. Riječi su sačuvane, pa možete pokušati ponovo.",
    model: "AI usluga Bota {{name}} nije dala upotrebljiv odgovor. Pokušajte ponovo.",
    interrupted: "Računar Bota {{name}} nije odgovorio. Pokušajte ponovo.",
  },
  leave: "Izađi sada",
  leaveFailed: "Bot {{name}} nije dobio poruku. Ako ostane, sami ga uklonite iz poziva.",
  open: "Otvori bilješke",
  close: "Zatvori",
  again: "Napiši bilješke",
  againFailed: "Pisanje nije pokrenuto. Pokušajte ponovo.",
  loadOne: "Ovaj poziv nije učitan.",
  gone: "Ovog poziva više nema.",
  summary: "Sažetak",
  decisions: "Odluke",
  tasks: {
    title: "Zadaci",
    footer: "Karticu na ploči vide svi koji tamo rade. Na njoj piše ko je preuzeo zadatak.",
    nobody: "Niko nije imenovan",
    outside: "{{who}}, nije u ovom radnom prostoru",
    add: "Dodaj karticu",
    added: "Na ploči",
    all_one: "Dodaj {{count}} karticu",
    all_few: "Dodaj {{count}} kartice",
    all_other: "Dodaj {{count}} kartica",
    failed: "Kartica nije dodana. Pokušajte ponovo.",
  },
  card: {
    who: "Preuzima: {{name}}",
    when: "Kada: {{when}}",
    from: "Iz bilješki s poziva: {{title}}",
  },
  words: {
    title: "Šta je rečeno",
    footer:
      "Čuva se samo za vas do {{date}}. Sigurnosna kopija napravljena prije toga i dalje ih sadrži.",
    forget: "Izbriši riječi",
    ask: "Izbrisati ono što je rečeno?",
    body: "Bilješke ostaju. Poslije ovoga ne mogu se ponovo napisati.",
    failed: "Riječi nisu izbrisane.",
  },
  delete: {
    action: "Izbriši ovaj poziv",
    ask: "Izbrisati ovaj poziv?",
    body: "Njegove bilješke i riječi trajno se brišu. Kartice koje ste dodali ostaju.",
    failed: "Poziv nije izbrisan.",
    done: "Poziv je izbrisan",
  },
};
