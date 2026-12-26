import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Prijavljeni ste kao {{name}}",
    workspaces: "Vaši radni prostori",
    remove: "Ukloni s ovog mobitela",
    connected: "Na adresi {{host}} nalazi se Novogent.",
    offline: "{{host}} ne odgovara. Provjerite vezu ili je li poslužitelj uključen.",
    serverTooOld: {
      title: "Ovaj radni prostor treba ažurirati",
      body: "Na adresi {{host}} radi stariji Novogent nego što ova aplikacija podržava. Vlasnik ga može ažurirati na webu, u Postavke > Poslužitelj.",
    },
    appTooOld: {
      title: "Ovu aplikaciju treba ažurirati",
      reopen:
        "Na adresi {{host}} radi noviji Novogent i ima ažuriranje. Zatvorite aplikaciju i ponovno je otvorite.",
      install:
        "Na adresi {{host}} radi noviji Novogent nego što ova aplikacija podržava. Instalirajte najnoviju aplikaciju pa je ponovno otvorite.",
    },
  },
  signIn: {
    title: "Prijava na {{host}}",
    waiting: "Prijavite se ondje i odobrite ovaj kod. Aplikacija se prijavljuje sama.",
    wrongPassword: "Adresa e-pošte ili lozinka nije točna.",
    tooMany: "Previše pokušaja. Pričekajte minutu i pokušajte ponovno.",
    denied: "Prijava je odbijena u pregledniku.",
    expired: "Kod je istekao prije odobrenja. Pokušajte ponovno.",
    failed: "Prijava nije uspjela. Provjerite vezu i pokušajte ponovno.",
  },
  pair: {
    scan: "Skeniraj kod",
    where:
      "Na računalu na kojem ste prijavljeni otvorite Postavke > Sigurnost i prijava pa prikažite kod.",
    body: "Nastavite samo ako ste upravo skenirali kod iz vlastitog Novogenta.",
    noCamera:
      "Aplikacija ne smije koristiti kameru. Dopustite to u postavkama mobitela ili upišite adresu.",
    unreachable: "{{host}} ne odgovara. Provjerite je li mobitel na mreži i može li do te adrese.",
    used: "Ovaj je kod istekao ili je već iskorišten. Prikažite novi i skenirajte ga.",
    other:
      "Ovaj je kod za drugi račun na adresi {{host}}. Da biste promijenili račun na ovom mobitelu, najprije se ondje odjavite.",
    failed: "Prijava nije uspjela. Pokušajte ponovno.",
  },
  lock: {
    title: "Zaključavanje aplikacije",
    body: "Aplikacija traži lice, otisak prsta ili šifru kad joj se vratite, a izmjenjivač aplikacija skriva njezin sadržaj.",
    bodyAndroid:
      "Aplikacija traži lice, otisak prsta ili zaključavanje zaslona kad joj se vratite. Izmjenjivač aplikacija skriva njezin sadržaj, a snimke zaslona aplikacije su isključene.",
    noPasscode: "Najprije u postavkama mobitela postavite zaključavanje zaslona.",
    locked: "Novogent je zaključan",
    unlock: "Otključaj",
    ask: "Otključajte Novogent",
  },
  files: {
    from: "Odakle?",
    library: "Fotografije i videozapisi",
    camera: "Snimi fotografiju",
    documents: "Datoteke",
    paste: "Zalijepi sliku",
    noPicture: "U međuspremniku nema slike.",
    noCamera: "Aplikacija ne smije koristiti kameru. Dopustite to u postavkama mobitela.",
    notRead: "Datoteka se nije mogla pročitati. Pokušajte ponovno.",
    sending: "{{percent}} %",
    share: "Spremi ili podijeli",
    shareNamed: "Spremi ili podijeli: {{name}}",
    openElsewhere: "Otvori u drugoj aplikaciji",
    noApp: "Nijedna aplikacija na ovom mobitelu ne otvara datoteku {{name}}.",
    refused: "Ne smijete otvoriti ovu datoteku.",
    options: "Filtriraj i poredaj",
    seek: "Položaj u datoteci {{name}}",
    zoom: "Raširite dva prsta ili dvaput dodirnite da biste pogledali izbliza.",
  },
  push: {
    blocked:
      "Vaš mobitel blokira Novogentove obavijesti. Dopustite ih u postavkama mobitela pa uključite ovo.",
    noPush:
      "Ovaj se mobitel nije mogao prijaviti za obavijesti preko usluge Google Play. Pokušajte ponovno poslije.",
    general: "Imate novosti. Otvorite Novogent da ih vidite.",
    sending: "Slanje vašeg odgovora",
    failed: "Odgovor nije prihvaćen. Otvorite Novogent da odgovorite.",
    gone: "Ono na što se obavijest odnosila više nije ovdje.",
    channel: {
      requests: "Zahtjevi i odluke",
      messages: "Poruke",
      calls: "Propušteni pozivi",
      routines: "Rutine",
      company: "Posao i proračun",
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
    selectHint: "Držite riječ i povucite do posljednje koju želite.",
    emojiHint: "Upišite bilo koji emoji s tipkovnice.",
  },
  groups: {
    link: {
      title: "Ovaj mobitel ne poznaje taj radni prostor",
      body: "Poveznica pripada adresi {{host}}. Dodajte taj radni prostor i prijavite se u njega, a zatim ponovno otvorite poveznicu.",
    },
  },
  cards: {
    frameAsks: "Neka ova stranica nastavi?",
    frameOpens: "Otvoriti ovu adresu?",
    frameSends: "Poslati ovo Botu?",
    frameYes: "Nastavi",
  },
  company: {
    moveUnder: "Premjesti pod nekoga drugog",
    moved: "{{name}} sada odgovara: {{to}}.",
    movedToTop: "{{name}} sada nikome ne odgovara.",
  },
  abilities: {
    toApp: "Povratak u aplikaciju radi dovršetka prijave za uslugu {{service}}.",
    openApp: "Otvori aplikaciju",
    shareCode: "Spremi ili podijeli kod",
    codeName: "kod",
    shareFailed: "Kod se nije mogao podijeliti. Pokušajte ponovno.",
  },
  settings: {
    textSize: "Slijedi veličinu teksta iz postavki mobitela.",
    otherPerson: "Ondje se prijavio netko drugi. Prijavite se svojim računom.",
    passkeyInBrowser: "Otvara ovaj radni prostor u pregledniku mobitela.",
    pairAnother: "Prijavite drugi mobitel bez upisivanja adrese ili lozinke.",
    sendLink: "Pošalji poveznicu",
    openPhoneSettings: "Otvori postavke mobitela",
    notifyAlways:
      "Novogent vam javlja kad Bot završi, treba vas ili ima novosti iz rutine, čak i kad je zatvoren.",
    notifyWhileOpen:
      "Novogent vam javlja kad Bot završi, treba vas ili ima novosti iz rutine dok je aplikacija otvorena. Kad se zatvori, ovamo ništa ne stiže.",
    notifyUnsupported:
      "Ovaj mobitel nema usluge Google Play koje prenose obavijesti, pa ovamo ništa ne stiže.",
    menuHint:
      "Premjestite stranicu ili grupu njezinim gumbom za opcije. Skrivene stranice ostaju pod „Više”.",
    menuEmpty: "Još nema stranica. Premjestite ih ovamo gumbom za opcije.",
    menuAllShown: "Sve su stranice u izborniku.",
    moveTo: "Premjesti u grupu {{name}}",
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
      "Aplikacija ne smije koristiti mikrofon. Dopustite to u postavkama mobitela. I dalje možete tipkati.",
    paused: "Nešto drugo na mobitelu preuzelo je zvuk. Poziv je na čekanju.",
    resume: "Nastavi poziv",
    speed: "Brzina reprodukcije {{speed}}",
    tooLong: "Ova je snimka preduga za reprodukciju ovdje. Otvorite je iz datoteka.",
    gestures:
      "Dodirnite za klik, držite za desni klik i povucite za odabir. Dva prsta pomiču sadržaj, a razmicanje prstiju zumira.",
    whole: "Prikaži cijeli zaslon",
  },
  apps: {
    saves: "Spremiti ovu datoteku?",
    noMicrophone:
      "Aplikacija ne smije koristiti mikrofon. Dopustite to u postavkama mobitela pa pokušajte ponovno.",
  },
  server: {
    workspaceThere:
      "Ovaj se radni prostor otvara samo na računalu poslužitelja. Da biste ga otvorili ovdje, ondje u postavkama postavite udaljeni pristup.",
    copyCode: "Kopiraj kod",
    codeCopied: "Kopirano",
    sendThere: "Pošalji na drugi uređaj",
    leavingPhone:
      "Ovaj će mobitel izgubiti radni prostor na adresi {{address}}. Poslije ga ovdje otvorite na adresi {{next}}.",
    leavingPhoneThere:
      "Ovaj će mobitel izgubiti radni prostor. Poslije se otvara samo na računalu poslužitelja, na adresi http://localhost:{{port}}.",
    elsewhere: "Novogent se seli na novu adresu. Za koji trenutak otvorite ga ondje.",
    onlyThere: "Novogent se sada otvara samo na računalu poslužitelja. Ondje koristite ovu adresu.",
    notThereYet:
      "Na novoj adresi s ovog mobitela još ništa ne odgovara. Pokušajte ponovno za koji trenutak.",
  },
  notFound: {
    title: "Ova stranica ne postoji",
    home: "Idi na početak",
  },
};
