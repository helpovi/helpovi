import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Prijavljeni kao {{name}}",
    workspaces: "Vaši radni prostori",
    remove: "Ukloni s ovog telefona",
    connected: "Na adresi {{host}} je Novogent.",
    offline: "Nema odgovora s adrese {{host}}. Provjerite svoju vezu ili je li server uključen.",
    serverTooOld: {
      title: "Ovaj radni prostor treba ažurirati",
      body: "Na adresi {{host}} radi stariji Novogent od onog s kojim radi ova aplikacija. Vlasnik ga može ažurirati na webu, u „Postavke”, „Server”.",
    },
    appTooOld: {
      title: "Ovu aplikaciju treba ažurirati",
      reopen:
        "Na adresi {{host}} radi noviji Novogent i ima ažuriranje. Zatvorite aplikaciju i ponovo je otvorite.",
      install:
        "Na adresi {{host}} radi noviji Novogent od onog s kojim radi ova aplikacija. Instalirajte najnoviju aplikaciju, pa je ponovo otvorite.",
    },
  },
  signIn: {
    title: "Prijava na {{host}}",
    waiting: "Prijavite se tamo i odobrite ovaj kod. Aplikacija se prijavljuje sama.",
    wrongPassword: "E-mail ili lozinka nisu tačni.",
    tooMany: "Previše pokušaja. Sačekajte minutu i pokušajte ponovo.",
    denied: "Prijava je odbijena u pregledniku.",
    expired: "Kod je istekao prije odobrenja. Pokušajte ponovo.",
    failed: "Prijava nije uspjela. Provjerite vezu i pokušajte ponovo.",
  },
  pair: {
    scan: "Skeniraj kod",
    where:
      "Na računaru na kojem ste prijavljeni otvorite „Postavke”, „Prijava i sigurnost” i prikažite kod.",
    body: "Nastavite samo ako ste upravo skenirali kod iz vlastitog Novogenta.",
    noCamera:
      "Aplikacija ne smije koristiti kameru. Dozvolite to u postavkama telefona ili unesite adresu.",
    unreachable:
      "Nema odgovora s adrese {{host}}. Provjerite je li telefon na internetu i može li doći do nje.",
    used: "Ovaj kod je istekao ili je već iskorišten. Prikažite nov i skenirajte ga.",
    other:
      "Ovaj kod je za drugi račun na adresi {{host}}. Da biste promijenili račun na ovom telefonu, prvo se tamo odjavite.",
    failed: "Prijava nije uspjela. Pokušajte ponovo.",
  },
  lock: {
    title: "Zaključavanje aplikacije",
    body: "Kad se vratite u aplikaciju, traži lice, otisak prsta ili šifru, a u prikazu otvorenih aplikacija njen sadržaj je sakriven.",
    bodyAndroid:
      "Kad se vratite u aplikaciju, traži lice, otisak prsta ili zaključavanje ekrana. U prikazu otvorenih aplikacija sadržaj je sakriven, a snimci ekrana aplikacije su isključeni.",
    noPasscode: "Prvo postavite zaključavanje ekrana u postavkama telefona.",
    locked: "Novogent je zaključan",
    unlock: "Otključaj",
    ask: "Otključaj Novogent",
  },
  files: {
    from: "Odakle?",
    library: "Fotografije i videozapisi",
    camera: "Fotografiši",
    documents: "Fajlovi",
    paste: "Zalijepi sliku",
    noPicture: "U međuspremniku nema slike.",
    noCamera: "Aplikacija ne smije koristiti kameru. Dozvolite to u postavkama telefona.",
    notRead: "Taj fajl se nije mogao pročitati. Pokušajte ponovo.",
    sending: "{{percent}}%",
    share: "Sačuvaj ili podijeli",
    shareNamed: "Sačuvaj ili podijeli {{name}}",
    openElsewhere: "Otvori u drugoj aplikaciji",
    noApp: "Nijedna aplikacija na ovom telefonu ne otvara {{name}}.",
    refused: "Ovaj fajl ne smijete otvoriti.",
    options: "Filtriraj i sortiraj",
    seek: "Mjesto u: {{name}}",
    zoom: "Raširite dva prsta ili dvaput dodirnite da pogledate izbliza.",
  },
  push: {
    blocked:
      "Telefon blokira obavještenja Novogenta. Dozvolite ih u postavkama telefona, pa uključite ovo.",
    noPush:
      "Ovaj telefon nije se mogao prijaviti za obavještenja preko Google Playa. Pokušajte ponovo kasnije.",
    general: "Imate novosti. Otvorite Novogent da ih vidite.",
    sending: "Vaš odgovor se šalje",
    failed: "Vaš odgovor nije primljen. Otvorite Novogent da odgovorite.",
    gone: "Ono o čemu je bilo ovo obavještenje više nije ovdje.",
    channel: {
      requests: "Zahtjevi i odluke",
      messages: "Poruke",
      calls: "Propušteni pozivi",
      routines: "Rutine",
      company: "Posao i budžet",
    },
  },
  progress: {
    channel: "Botovi na poslu",
    stopping: "Zaustavljanje",
    failed: "Nije zaustavljeno. Otvorite Novogent",
  },
  board: {
    choose: "Odaberi",
  },
  chat: {
    select: "Odaberi tekst",
    selectHint: "Zadržite riječ i prevucite do posljednje koju želite.",
    emojiHint: "Upišite bilo koji emoji s tastature.",
  },
  groups: {
    link: {
      title: "Ovaj telefon ne poznaje taj radni prostor",
      body: "Link pripada adresi {{host}}. Dodajte taj radni prostor i prijavite se u njega, pa ponovo otvorite link.",
    },
  },
  cards: {
    frameAsks: "Pustiti ovu stranicu da nastavi?",
    frameOpens: "Otvoriti ovu adresu?",
    frameSends: "Poslati ovo Botu?",
    frameYes: "Nastavi",
  },
  company: {
    moveUnder: "Premjesti pod nekog drugog",
    moved: "{{name}} sada odgovara: {{to}}.",
    movedToTop: "{{name}} sada nikome ne odgovara.",
  },
  abilities: {
    toApp: "Povratak u aplikaciju da dovršite prijavu na {{service}}.",
    openApp: "Otvori aplikaciju",
    shareCode: "Sačuvaj ili podijeli kod",
    codeName: "kod",
    shareFailed: "Kod nije podijeljen. Pokušajte ponovo.",
  },
  settings: {
    textSize: "Prati veličinu teksta iz postavki vašeg telefona.",
    otherPerson: "Tamo se prijavio neko drugi. Prijavite se kao vi.",
    passkeyInBrowser: "Otvara ovaj radni prostor u pregledniku vašeg telefona.",
    pairAnother: "Prijavite drugi telefon bez unosa adrese ili lozinke.",
    sendLink: "Pošalji link",
    openPhoneSettings: "Otvori postavke telefona",
    notifyAlways:
      "Novogent javlja kad Bot završi, kad vas treba ili ima novosti iz rutine, i kad je zatvoren.",
    notifyWhileOpen:
      "Novogent javlja kad Bot završi, kad vas treba ili ima novosti iz rutine, dok je aplikacija otvorena. Kad se zatvori, ovdje ništa ne stiže.",
    notifyUnsupported:
      "Ovaj telefon nema Google Play usluge, koje prenose obavještenja, pa ovdje ne stiže nijedno.",
    menuHint:
      "Premjestite stranicu ili grupu pomoću dugmeta s opcijama. Skrivene stranice ostaju pod „Više”.",
    menuEmpty: "Još nema stranica. Premjestite neku ovdje pomoću dugmeta s opcijama.",
    menuAllShown: "Sve stranice su u meniju.",
    moveTo: "Premjesti u: {{name}}",
    colour: {
      title: "Odaberite boju",
      use: "Koristi ovu boju",
      hue: "Nijansa",
      saturation: "Zasićenost",
      brightness: "Svjetlina",
    },
  },
  voice: {
    micDenied:
      "Aplikacija ne smije koristiti mikrofon. Dozvolite to u postavkama telefona. I dalje možete tipkati.",
    paused: "Nešto drugo na vašem telefonu preuzelo je zvuk. Poziv je na čekanju.",
    resume: "Nastavi poziv",
    speed: "Brzina reprodukcije {{speed}}",
    tooLong: "Ovaj snimak je predug da bi se ovdje reproducirao. Otvorite ga iz Fajlova.",
    gestures:
      "Dodirnite za klik, zadržite za desni klik, a prevucite da odaberete. Dva prsta pomjeraju prikaz, a skupljanje i širenje zumira.",
    whole: "Prikaži cijeli ekran",
  },
  apps: {
    saves: "Sačuvati ovaj fajl?",
    noMicrophone:
      "Aplikacija ne smije koristiti mikrofon. Dozvolite to u postavkama telefona, pa pokušajte ponovo.",
  },
  server: {
    workspaceThere:
      "Ovaj radni prostor otvara se samo na računaru servera. Tamo u njegovim postavkama postavite udaljeni pristup da biste ga otvorili ovdje.",
    copyCode: "Kopiraj kod",
    codeCopied: "Kopirano",
    sendThere: "Pošalji na drugi uređaj",
    leavingPhone:
      "Ovaj telefon izgubit će radni prostor na adresi {{address}}. Poslije ga ovdje otvorite na adresi {{next}}.",
    leavingPhoneThere:
      "Ovaj telefon izgubit će radni prostor. Poslije se otvara samo na računaru servera, na adresi http://localhost:{{port}}.",
    elsewhere: "Novogent prelazi na novu adresu. Otvorite ga tamo za koji trenutak.",
    onlyThere: "Novogent se sada otvara samo na računaru servera. Tamo koristite ovu adresu.",
    notThereYet:
      "Na novoj adresi još ništa ne odgovara s ovog telefona. Pokušajte ponovo za koji trenutak.",
  },
  notFound: {
    title: "Ova stranica ne postoji",
    home: "Idi na početak",
  },
};
