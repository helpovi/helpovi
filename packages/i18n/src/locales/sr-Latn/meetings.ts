import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Zapisničar ({{company}})",
  notice:
    "Zdravo, ja sam AI asistent (firma {{company}}) i vodim beleške u ovom pozivu za osobu koja me je to zamolila. Čitam Google titlove i ne snimam zvuk ni video. Ako ne želite beleške, uklonite me iz poziva.",
  title: "Beleške sa sastanaka",
  untitled: "Google Meet poziv",
  intro:
    "Pošaljite Bota {{name}} na Google Meet poziv koji vi pokrenete ili na koji ste pozvani. Posle toga ovde imate sažetak, odluke i zadatke.",
  loadError: "Vaši sastanci nisu učitani.",
  setUp: {
    title: "Pripremite Bota {{name}} za pozive",
    body: "Botu {{name}} trebaju Google Meet dodatak za Hermes Agent i sopstveni pregledač. Preuzimanje traje nekoliko minuta i ne košta ništa.",
    action: "Podesi",
    working:
      "Priprema za pozive je u toku. Traje nekoliko minuta i možete da napustite ovu stranicu.",
    failed:
      "Podešavanje nije završeno. Proverite da li server ima vezu i slobodan prostor, pa pokušajte ponovo.",
    failedStart: "Podešavanje nije pokrenuto.",
    owner: "Vlasnik prvo mora ovo da podesi. Dovoljan je jedan pritisak na ovoj stranici.",
  },
  unfit: {
    title: "{{name}} ovde ne može da se pridruži pozivima",
    body: "Njegov računar ili verzija Google Meet dodatka na njemu ne radi sa ovim. Ažuriranje Helpovija možda to reši.",
  },
  away: "Računar Bota {{name}} trenutno ne odgovara, pa ne može da se pridruži pozivu.",
  noRight:
    "Ovde možete da čitate svoje beleške. Da biste Bota {{name}} poslali na poziv, treba vam pravo da mu dajete posao.",
  start: {
    title: "Vodi beleške u pozivu",
    link: "Google Meet link",
    linkHint: "Jedan poziv u isto vreme, npr. meet.google.com/abc-defg-hij",
    language: "Jezik koji se govori u pozivu",
    action: "Vodi beleške",
    failed: "Bot {{name}} nije poslat na poziv. Pokušajte ponovo.",
    refused: {
      link: "Ovo nije link Google Meet poziva. Kopirajte ga iz pozivnice ili iz samog poziva.",
      busy: "Neki Bot je već na pozivu za nekoga ovde. Beleške se vode samo za jedan poziv u isto vreme.",
      held: "Bot {{name}} je pauziran ili mu je potrošen budžet za ovaj mesec.",
      notReady:
        "Bot {{name}} još nije spreman za pozive. Pogledajte ponovo ovu stranicu za koji trenutak.",
    },
  },
  upcoming: {
    title: "Iz vašeg kalendara",
    footer: "Pozivi u naredna 24 sata. Izaberite jedan, pa pritisnite „Vodi beleške“.",
    none: "U naredna 24 sata nema Google Meet poziva.",
    failed: "Vaš kalendar nije pročitan.",
    connect: "Povežite svoj Google kalendar",
    connectNote: "Tada poziv birate ovde umesto da lepite link.",
  },
  facts: {
    title: "Pre nego što počnete",
    notice:
      "{{name}} prvo u ćaskanju poziva napiše da vodi beleške. Ako ne može, izlazi i ne vodi ih.",
    enters:
      "Pridružuje se pod imenom koje kaže da vodi beleške, a neko u pozivu mora da ga pusti unutra. Posle {{minutes}} minuta čekanja odlazi.",
    server: "Google Meet može da odbije server iz data centra. Ako se to desi, videćete ovde.",
    source:
      "Beleške nastaju iz Google titlova, pa ime ili broj mogu da budu pogrešni. Zvuk i video se ne snimaju.",
    kept: "Reči iz poziva čuvaju se {{days}} dana samo za vas, a onda se brišu. AI usluga koju koristi {{name}} čita ih jednom da napiše beleške.",
  },
  list: {
    title: "Vaši pozivi",
    footer:
      "Vidite ih samo vi. Beleške ostaju dok ih ne izbrišete ili dok Bot ne bude trajno izbrisan.",
    empty: "Još nema poziva.",
  },
  stage: {
    starting: "Pridružuje se pozivu",
    waiting: "Čeka da ga puste",
    joined: "Javlja se ljudima u pozivu",
    noting: "Vodi beleške",
    notingFor_one: "Vodi beleške {{count}} minut",
    notingFor_few: "Vodi beleške {{count}} minuta",
    notingFor_other: "Vodi beleške {{count}} minuta",
    writing: "Pišu se beleške",
    done: "Beleške su spremne",
    failed: "Beleške nisu napisane",
    empty: "Niko nije govorio, pa nema beležaka",
    ended: "Završeno",
  },
  hint: {
    waiting: "Pustite ga iz poziva. Njegovo ime tamo kaže da vodi beleške.",
    captions: "Google titlovi se nisu uključili, pa se još ništa ne zapisuje.",
    language: "Google titlovi ostaju na drugom jeziku, a ne na onom koji ste izabrali.",
  },
  reason: {
    nobody: "Niko nije pustio Bota {{name}} unutra za {{minutes}} minuta, pa je otišao.",
    refused:
      "Google Meet ili domaćin nije pustio Bota {{name}}. To se dešava kad je njegov računar server u data centru.",
    notice: "Bot {{name}} nije mogao da piše u ćaskanju poziva, pa je otišao bez beležaka.",
    over: "Svi su napustili poziv.",
    left: "{{name}} odlazi pre kraja poziva.",
    removed: "Neko je uklonio Bota {{name}} iz poziva.",
    long: "{{name}} odlazi posle {{hours}} sati, najduže koliko ostaje u pozivu.",
    unfit:
      "Google Meet dodatak se promenio i Bot {{name}} više ne može da se najavi. Nije se pridružio.",
    failed: "Veza sa pozivom je prekinuta.",
  },
  trouble: {
    held: "Bot {{name}} je pauziran ili mu je potrošen budžet za ovaj mesec. Reči su sačuvane, pa možete da pokušate ponovo.",
    signedOut:
      "AI usluga koju koristi {{name}} nema prijavu za ovo. Reči su sačuvane, pa možete da pokušate ponovo.",
    model: "AI usluga koju koristi {{name}} nije dala upotrebljiv odgovor. Pokušajte ponovo.",
    interrupted: "Računar Bota {{name}} nije odgovorio. Pokušajte ponovo.",
  },
  leave: "Izađi sada",
  leaveFailed: "Bot {{name}} nije dobio poruku. Ako ostane, sami ga uklonite iz poziva.",
  open: "Otvori beleške",
  close: "Zatvori",
  again: "Napiši beleške",
  againFailed: "Pisanje nije pokrenuto. Pokušajte ponovo.",
  loadOne: "Ovaj poziv nije učitan.",
  gone: "Ovog poziva više nema.",
  summary: "Sažetak",
  decisions: "Odluke",
  tasks: {
    title: "Zadaci",
    footer: "Karticu na tabli vide svi koji tamo rade. Na njoj piše ko je preuzeo zadatak.",
    nobody: "Niko nije imenovan",
    outside: "{{who}}, nije u ovom radnom prostoru",
    add: "Dodaj karticu",
    added: "Na tabli",
    all_one: "Dodaj {{count}} karticu",
    all_few: "Dodaj {{count}} kartice",
    all_other: "Dodaj {{count}} kartica",
    failed: "Kartica nije dodata. Pokušajte ponovo.",
  },
  card: {
    who: "Preuzima: {{name}}",
    when: "Kada: {{when}}",
    from: "Iz beležaka poziva: {{title}}",
  },
  words: {
    title: "Šta je rečeno",
    footer:
      "Čuva se samo za vas do: {{date}} Rezervna kopija napravljena pre toga i dalje ih sadrži.",
    forget: "Izbriši reči",
    ask: "Izbrisati ono što je rečeno?",
    body: "Beleške ostaju. Posle ovoga ne mogu ponovo da se napišu.",
    failed: "Reči nisu izbrisane.",
  },
  delete: {
    action: "Izbriši ovaj poziv",
    ask: "Izbrisati ovaj poziv?",
    body: "Njegove beleške i reči brišu se zauvek. Kartice koje ste dodali ostaju.",
    failed: "Poziv nije izbrisan.",
    done: "Poziv je izbrisan",
  },
};
