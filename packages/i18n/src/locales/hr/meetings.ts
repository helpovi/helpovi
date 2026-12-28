import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Bilježnik ({{company}})",
  notice:
    "Pozdrav, ja sam AI asistent tvrtke {{company}} i u ovom pozivu vodim bilješke za osobu koja je to zatražila. Čitam Googleove titlove i ne snimam zvuk ni video. Ako ne želite da se vode bilješke, uklonite me iz poziva.",
  title: "Bilješke sastanaka",
  untitled: "Google Meet poziv",
  intro:
    "Pošaljite {{name}} na Google Meet poziv koji pokrećete ili na koji ste pozvani. Poslije ovdje imate sažetak, odluke i zadatke.",
  loadError: "Vaši sastanci nisu učitani.",
  setUp: {
    title: "Pripremi {{name}} za pozive",
    body: "Da bi {{name}} mogao sudjelovati, treba mu dodatak Google Meet za Hermes Agent i vlastiti preglednik. Preuzimanje traje nekoliko minuta i ništa ne stoji.",
    action: "Postavi",
    working: "Priprema za pozive. Traje nekoliko minuta i možete napustiti ovu stranicu.",
    failed:
      "Postavljanje nije dovršeno. Provjerite ima li poslužitelj vezu i slobodnog prostora pa pokušajte ponovno.",
    failedStart: "Postavljanje nije pokrenuto.",
    owner: "Ovo najprije mora postaviti vlasnik. Dovoljan je jedan pritisak na ovoj stranici.",
  },
  unfit: {
    title: "{{name}} se ovdje ne može pridružiti pozivima",
    body: "Njegovo računalo, ili verzija dodatka Google Meet na njemu, ne radi s ovim. Ažuriranje Helpovija to bi moglo riješiti.",
  },
  away: "Računalo Bota {{name}} trenutačno ne odgovara, pa se ne može pridružiti pozivu.",
  noRight:
    "Ovdje možete čitati svoje bilješke. Da biste {{name}} poslali na poziv, trebate pravo davati mu posao.",
  start: {
    title: "Vodi bilješke u pozivu",
    link: "Poveznica na Google Meet",
    linkHint: "Jedan po jedan poziv, npr. meet.google.com/abc-defg-hij",
    language: "Jezik koji se govori u pozivu",
    action: "Vodi bilješke",
    failed: "{{name}} nije poslan na poziv. Pokušajte ponovno.",
    refused: {
      link: "Ovo nije poveznica na Google Meet poziv. Kopirajte je iz pozivnice ili iz samog poziva.",
      busy: "Neki Bot već je za nekoga ovdje u pozivu. Bilješke se vode u samo jednom pozivu istodobno.",
      held: "{{name}} je pauziran ili je potrošio mjesečni proračun.",
      notReady:
        "{{name}} još nije spreman za pozive. Za koji trenutak ponovno pogledajte ovu stranicu.",
    },
  },
  upcoming: {
    title: "Iz vašeg kalendara",
    footer: "Pozivi u sljedeća 24 h. Odaberite jedan, a zatim pritisnite „Vodi bilješke”.",
    none: "U sljedeća 24 h nema Google Meet poziva.",
    failed: "Vaš kalendar nije pročitan.",
    connect: "Povežite svoj Google kalendar",
    connectNote: "Tada poziv birate ovdje umjesto da lijepite poveznicu.",
  },
  facts: {
    title: "Prije nego što počnete",
    notice:
      "{{name}} najprije u razgovoru poziva napiše da vodi bilješke. Ako ne može, odlazi i ne vodi ih.",
    enters:
      "Pridružuje se pod imenom koje kaže da vodi bilješke, a netko ga u pozivu mora pustiti unutra. Nakon čekanja na ulazu dugog {{minutes}} min odlazi.",
    server:
      "Google Meet može odbiti poslužitelj u podatkovnom centru. Ako se to dogodi, vidjet ćete ovdje.",
    source:
      "Bilješke dolaze iz Googleovih titlova, pa ime ili broj mogu biti pogrešni. Zvuk ni video ne snimaju se.",
    kept: "Riječi iz poziva čuvaju se {{days}} dana samo za vas, a zatim se brišu. AI usluga koju koristi {{name}} pročita ih jednom kako bi napisala bilješke.",
  },
  list: {
    title: "Vaši pozivi",
    footer:
      "Vidite ih samo vi. Bilješke ostaju dok ih ne izbrišete ili dok se Bot trajno ne izbriše.",
    empty: "Još nema poziva.",
  },
  stage: {
    starting: "Pridruživanje pozivu",
    waiting: "Čeka da ga puste unutra",
    joined: "Obavještava sudionike",
    noting: "Vodi bilješke",
    notingFor_one: "Vodi bilješke {{count}} minutu",
    notingFor_few: "Vodi bilješke {{count}} minute",
    notingFor_other: "Vodi bilješke {{count}} minuta",
    writing: "Pisanje bilješki",
    done: "Bilješke su spremne",
    failed: "Bilješke nisu napisane",
    empty: "Nitko nije govorio, pa nema bilješki",
    ended: "Završeno",
  },
  hint: {
    waiting: "Pustite ga unutra iz poziva. Ime ondje kaže da vodi bilješke.",
    captions: "Googleovi titlovi nisu se uključili, pa se još ništa ne zapisuje.",
    language: "Googleovi titlovi ostali su na drugom jeziku od onog koji ste odabrali.",
  },
  reason: {
    nobody: "Nitko ga nije pustio unutra u roku od {{minutes}} min, pa je {{name}} otišao.",
    refused:
      "Google Meet ili domaćin poziva odbio je Bota {{name}}. To se može dogoditi kad je njegovo računalo poslužitelj u podatkovnom centru.",
    notice: "{{name}} nije mogao pisati u razgovoru poziva, pa je otišao i nije vodio bilješke.",
    over: "Svi su napustili poziv.",
    left: "{{name}} je otišao prije završetka poziva.",
    removed: "Netko je uklonio Bota {{name}} iz poziva.",
    long: "{{name}} je otišao nakon {{hours}} h, koliko najdulje ostaje u pozivu.",
    unfit:
      "Dodatak Google Meet promijenio se i {{name}} se više ne može sam najaviti. Nije se pridružio.",
    failed: "Veza s pozivom se prekinula.",
  },
  trouble: {
    held: "{{name}} je pauziran ili je potrošio mjesečni proračun. Riječi su sačuvane, pa možete pokušati ponovno.",
    signedOut:
      "AI usluga koju koristi {{name}} nema prijavu za ovo. Riječi su sačuvane, pa možete pokušati ponovno.",
    model: "AI usluga koju koristi {{name}} nije dala upotrebljiv odgovor. Pokušajte ponovno.",
    interrupted: "Računalo Bota {{name}} nije odgovorilo. Pokušajte ponovno.",
  },
  leave: "Napusti sada",
  leaveFailed: "{{name}} nije primio poruku. Ako ostane, sami ga uklonite iz poziva.",
  open: "Otvori bilješke",
  close: "Zatvori",
  again: "Napiši bilješke",
  againFailed: "Pisanje nije pokrenuto. Pokušajte ponovno.",
  loadOne: "Ovaj poziv nije učitan.",
  gone: "Ovog poziva ovdje više nema.",
  summary: "Sažetak",
  decisions: "Odluke",
  tasks: {
    title: "Zadaci",
    footer: "Karticu na ploči vide svi koji ondje rade. Na njoj piše tko je preuzeo zadatak.",
    nobody: "Nitko nije imenovan",
    outside: "{{who}}, nije u ovom radnom prostoru",
    add: "Dodaj karticu",
    added: "Na ploči",
    all_one: "Dodaj {{count}} karticu",
    all_few: "Dodaj {{count}} kartice",
    all_other: "Dodaj {{count}} kartica",
    failed: "Kartica nije dodana. Pokušajte ponovno.",
  },
  card: {
    who: "Preuzima: {{name}}",
    when: "Kada: {{when}}",
    from: "Iz bilješki poziva: {{title}}",
  },
  words: {
    title: "Što je rečeno",
    footer:
      "Čuva se do {{date}} samo za vas. Sigurnosna kopija izrađena prije toga i dalje to sadržava.",
    forget: "Izbriši rečeno",
    ask: "Izbrisati ono što je rečeno?",
    body: "Bilješke ostaju. Nakon toga ne mogu se ponovno napisati.",
    failed: "Riječi nisu izbrisane.",
  },
  delete: {
    action: "Izbriši ovaj poziv",
    ask: "Izbrisati ovaj poziv?",
    body: "Njegove bilješke i riječi trajno nestaju. Kartice koje ste dodali ostaju.",
    failed: "Poziv nije izbrisan.",
    done: "Poziv je izbrisan",
  },
};
