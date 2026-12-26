import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Prijavljeni ste kao {{name}}",
    workspaces: "Vaši radni prostori",
    remove: "Ukloni sa ovog telefona",
    connected: "Na adresi {{host}} je Novogent.",
    offline: "{{host}} ne odgovara. Proverite vezu ili da li je server uključen.",
    serverTooOld: {
      title: "Ovom radnom prostoru treba ažuriranje",
      body: "Na adresi {{host}} radi stariji Novogent od onog sa kojim ova aplikacija radi. Vlasnik može da ga ažurira na vebu, u odeljku „Podešavanja“, „Server“.",
    },
    appTooOld: {
      title: "Ovoj aplikaciji treba ažuriranje",
      reopen:
        "Na adresi {{host}} radi noviji Novogent i ima ažuriranje. Zatvorite aplikaciju i otvorite je ponovo.",
      install:
        "Na adresi {{host}} radi noviji Novogent od onog sa kojim ova aplikacija radi. Instalirajte najnoviju aplikaciju, pa je ponovo otvorite.",
    },
  },
  signIn: {
    title: "Prijavite se: {{host}}",
    waiting: "Tamo se prijavite i odobrite ovaj kôd. Aplikacija se prijavljuje sama.",
    wrongPassword: "Imejl ili lozinka nisu tačni.",
    tooMany: "Previše pokušaja. Sačekajte minut i pokušajte ponovo.",
    denied: "Prijava je odbijena u pregledaču.",
    expired: "Kôd je istekao pre odobrenja. Pokušajte ponovo.",
    failed: "Prijava nije uspela. Proverite vezu i pokušajte ponovo.",
  },
  pair: {
    scan: "Skeniraj kôd",
    where:
      "Na računaru na kom ste prijavljeni otvorite „Podešavanja“, „Prijava i bezbednost“ i prikažite kôd.",
    body: "Nastavite samo ako ste upravo skenirali kôd iz sopstvenog Novogenta.",
    noCamera:
      "Aplikacija ne sme da koristi kameru. Dozvolite je u podešavanjima telefona ili unesite adresu.",
    unreachable:
      "{{host}} ne odgovara. Proverite da li je telefon na mreži i da li može da dopre do te adrese.",
    used: "Ovaj kôd je istekao ili je već iskorišćen. Prikažite nov i skenirajte ga.",
    other:
      "Ovaj kôd je za drugi nalog na adresi {{host}}. Da promenite nalog na ovom telefonu, prvo se tamo odjavite.",
    failed: "Prijava nije uspela. Pokušajte ponovo.",
  },
  lock: {
    title: "Zaključavanje aplikacije",
    body: "Aplikacija traži lice, otisak prsta ili kôd uređaja kad joj se vratite, a prebacivač aplikacija skriva šta je na njoj.",
    bodyAndroid:
      "Aplikacija traži lice, otisak prsta ili zaključavanje ekrana kad joj se vratite. Prebacivač aplikacija skriva šta je na njoj, a snimci ekrana aplikacije su isključeni.",
    noPasscode: "Prvo podesite zaključavanje ekrana u podešavanjima telefona.",
    locked: "Novogent je zaključan",
    unlock: "Otključaj",
    ask: "Otključajte Novogent",
  },
  files: {
    from: "Odakle?",
    library: "Fotografije i video snimci",
    camera: "Snimi fotografiju",
    documents: "Fajlovi",
    paste: "Nalepi sliku",
    noPicture: "Na klipbordu nema slike.",
    noCamera: "Aplikacija ne sme da koristi kameru. Dozvolite je u podešavanjima telefona.",
    notRead: "Fajl nije pročitan. Pokušajte ponovo.",
    sending: "{{percent}}%",
    share: "Sačuvaj ili podeli",
    shareNamed: "Sačuvaj ili podeli: {{name}}",
    openElsewhere: "Otvori u drugoj aplikaciji",
    noApp: "Nijedna aplikacija na ovom telefonu ne otvara {{name}}.",
    refused: "Ne smete da otvorite ovaj fajl.",
    options: "Filtriraj i poređaj",
    seek: "Pozicija: {{name}}",
    zoom: "Raširite prste ili dodirnite dvaput da pogledate izbliza.",
  },
  push: {
    blocked:
      "Vaš telefon blokira Novogentova obaveštenja. Dozvolite ih u podešavanjima telefona, pa uključite ovo.",
    noPush:
      "Telefon nije mogao da se prijavi za obaveštenja preko Google Play-a. Pokušajte ponovo kasnije.",
    general: "Imate novosti. Otvorite Novogent da ih vidite.",
    sending: "Šalje se vaš odgovor",
    failed: "Vaš odgovor nije primljen. Otvorite Novogent da odgovorite.",
    gone: "Onoga na šta se odnosilo ovo obaveštenje više nema.",
    channel: {
      requests: "Zahtevi i odluke",
      messages: "Poruke",
      calls: "Propušteni pozivi",
      routines: "Rutine",
      company: "Posao i budžet",
    },
  },
  progress: {
    channel: "Botovi na poslu",
    stopping: "Zaustavlja se",
    failed: "Nije zaustavljeno. Otvorite Novogent",
  },
  board: {
    choose: "Izaberi",
  },
  chat: {
    select: "Izaberi tekst",
    selectHint: "Zadržite reč i prevucite do poslednje koju želite.",
    emojiHint: "Ukucajte bilo koji emodži sa tastature.",
  },
  groups: {
    link: {
      title: "Ovaj telefon ne zna taj radni prostor",
      body: "Link pripada adresi {{host}}. Dodajte taj radni prostor i prijavite se u njega, pa ponovo otvorite link.",
    },
  },
  cards: {
    frameAsks: "Dozvoliti ovoj stranici da nastavi?",
    frameOpens: "Otvoriti ovu adresu?",
    frameSends: "Poslati ovo Botu?",
    frameYes: "Nastavi",
  },
  company: {
    moveUnder: "Premesti pod nekog drugog",
    moved: "{{name}} sada odgovara: {{to}}.",
    movedToTop: "{{name}} sada ne odgovara nikome.",
  },
  abilities: {
    toApp: "Vraćanje u aplikaciju radi dovršetka prijave: {{service}}.",
    openApp: "Otvori aplikaciju",
    shareCode: "Sačuvaj ili podeli kôd",
    codeName: "kôd",
    shareFailed: "Kôd nije podeljen. Pokušajte ponovo.",
  },
  settings: {
    textSize: "Prati veličinu teksta iz podešavanja telefona.",
    otherPerson: "Tamo se prijavio neko drugi. Prijavite se kao vi.",
    passkeyInBrowser: "Otvara ovaj radni prostor u pregledaču telefona.",
    pairAnother: "Prijavite drugi telefon bez kucanja adrese ili lozinke.",
    sendLink: "Pošalji link",
    openPhoneSettings: "Otvori podešavanja telefona",
    notifyAlways:
      "Novogent vam javlja kad Bot završi, kad ste mu potrebni ili kad ima novosti iz rutine, čak i kad je zatvoren.",
    notifyWhileOpen:
      "Novogent vam javlja kad Bot završi, kad ste mu potrebni ili kad ima novosti iz rutine, dok je aplikacija otvorena. Kad se zatvori, ovde ništa ne stiže.",
    notifyUnsupported:
      "Ovaj telefon nema Google Play usluge, koje prenose obaveštenja, pa ovde ništa ne stiže.",
    menuHint:
      "Premestite stranicu ili grupu dugmetom za opcije. Skrivene stranice ostaju pod „Još“.",
    menuEmpty: "Još nema stranica. Premestite jednu ovde dugmetom za opcije.",
    menuAllShown: "Sve stranice su u meniju.",
    moveTo: "Premesti u grupu {{name}}",
    colour: {
      title: "Izaberite boju",
      use: "Upotrebi ovu boju",
      hue: "Nijansa",
      saturation: "Zasićenost",
      brightness: "Svetlina",
    },
  },
  voice: {
    micDenied:
      "Aplikacija ne sme da koristi mikrofon. Dozvolite ga u podešavanjima telefona. I dalje možete da kucate.",
    paused: "Nešto drugo na telefonu preuzelo je zvuk. Poziv je na čekanju.",
    resume: "Nastavi poziv",
    speed: "Brzina reprodukcije {{speed}}",
    tooLong: "Ovaj snimak je predug za reprodukciju ovde. Otvorite ga iz fajlova.",
    gestures:
      "Dodirnite za klik, zadržite za desni klik i prevucite za izbor. Sa dva prsta se pomera, a širenjem i skupljanjem zumira.",
    whole: "Prikaži ceo ekran",
  },
  apps: {
    saves: "Sačuvati ovaj fajl?",
    noMicrophone:
      "Aplikacija ne sme da koristi mikrofon. Dozvolite ga u podešavanjima telefona, pa pokušajte ponovo.",
  },
  server: {
    workspaceThere:
      "Ovaj radni prostor otvara se samo na računaru servera. Tamo u podešavanjima uključite daljinski pristup da biste ga otvorili ovde.",
    copyCode: "Kopiraj kôd",
    codeCopied: "Kopirano",
    sendThere: "Pošalji na drugi uređaj",
    leavingPhone:
      "Ovaj telefon će izgubiti radni prostor na adresi {{address}}. Posle toga ga ovde otvorite na {{next}}.",
    leavingPhoneThere:
      "Ovaj telefon će izgubiti radni prostor. Posle toga se otvara samo na računaru servera, na http://localhost:{{port}}.",
    elsewhere: "Novogent prelazi na novu adresu. Otvorite ga tamo za koji trenutak.",
    onlyThere: "Novogent se sada otvara samo na računaru servera. Tamo upotrebite ovu adresu.",
    notThereYet:
      "Na novoj adresi ovom telefonu još ništa ne odgovara. Pokušajte ponovo za koji trenutak.",
  },
  notFound: {
    title: "Ova stranica ne postoji",
    home: "Idi na početak",
  },
};
