import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "Adresa e-pošte",
  open: "Adresa e-pošte Bota {{name}}",
  none: "Još nema",
  intro:
    "Proslijedite e-poruku Botu {{name}}, iznad napišite što želite, a odgovor stiže u istoj niti e-pošte, samo vama. Posao vidite i ovdje u aplikaciji.",
  loadError: "Adresa e-pošte nije učitana.",
  notSetUp: {
    title: "{{name}} još nema adresu e-pošte",
    body: "Vlasnik je može postaviti s poštanskim sandučićem koji već imate.",
  },
  address: {
    copy: "Kopiraj adresu",
    copied: "Kopirano",
    contact: "Spremi kao kontakt",
    looked: "Posljednja provjera: {{when}}",
    soon: "Sandučić se provjerava unutar minute.",
    behind: "Sandučić: {{mailbox}}",
  },
  mine: {
    counts: "E-pošta koju šaljete s ovih adresa pokreće posao: {{addresses}}",
    none: "Vaša e-pošta još ne pokreće posao. Najprije potvrdite adresu s koje pišete.",
    open: "Vaše adrese e-pošte",
  },
  trouble: {
    signIn: "Sandučić više ne prihvaća svoju lozinku. E-pošta ondje čeka dok ne upišete novu.",
    unreachable: "Sandučić trenutačno nije dostupan. E-pošta ondje čeka.",
    channel:
      "Ovaj Bot sada odgovara na e-poštu kao aplikacija za poruke. Ondje isključite e-poštu ili uklonite ovu adresu.",
    missing: "Podataka za prijavu u sandučić više nema. Ponovno postavite adresu.",
  },
  setUp: {
    title: "Upotrijebi sandučić koji imate",
    change: "Promijeni sandučić",
    note: "Uzmite onaj koji pripada ovom Botu, na primjer novi sandučić koji ste za njega otvorili. {{name}} čita samo novu e-poštu poslanu na svoju adresu, a ostalo ne dira.",
    mailbox: "Poštanski sandučić",
    mailboxHint: "Adresa kojom se u njega prijavljujete",
    invalid: "Upišite cijelu adresu, npr. ada@tvrtka.com.",
    password: "Lozinka sandučića",
    passwordHint:
      "Gmail, iCloud, Yahoo i većina usluga s prijavom u dva koraka ovdje traže lozinku za aplikacije. Izrađujete je u sigurnosnim postavkama sandučića.",
    imap: "Poslužitelj za dolaznu poštu (IMAP)",
    smtp: "Poslužitelj za odlaznu poštu (SMTP)",
    serverHint: "Vaša usluga e-pošte navodi oba na svojim stranicama pomoći.",
    other: "Ljudi pišu na drugu adresu",
    otherHint:
      "Samo ako pošta za tu adresu stiže u ovaj sandučić, primjerice adresa za prosljeđivanje na vašoj domeni. Inače ostavite prazno.",
    submit: "Postavi",
    working: "Prijava u sandučić. To može potrajati minutu.",
    done: "{{name}} sada ima adresu e-pošte.",
    failed: "Nije postavljeno. Pokušajte ponovno.",
  },
  refused: {
    signIn: "Sandučić nije prihvatio ovu adresu i lozinku.",
    unreachable: "Poslužitelj e-pošte nije odgovorio. Provjerite nazive dvaju poslužitelja.",
    channel:
      "Bot već odgovara na ovaj sandučić kao aplikacija za poruke. Najprije ondje isključite e-poštu.",
    missing: "Podaci za prijavu nisu spremljeni. Pokušajte ponovno.",
    receiver:
      "Ovaj sandučić još ne pokazuje tko je doista poslao e-poruku, pa bi krivotvoritelj mogao Botu dati posao. Pošaljite mu barem tri e-poruke s dviju različitih usluga e-pošte pa pokušajte ponovno. Ako tako ostane, uzmite sandučić druge usluge.",
    taken: "Drugi Bot već prima ovu poštu. Odaberite drugu adresu.",
  },
  turnOff: {
    action: "Ukloni adresu",
    title: "Ukloniti adresu?",
    body: "{{name}} više ne čita poštu i ne odgovara na nju, a lozinka sandučića ovdje se uklanja. Pošta ostaje u sandučiću.",
    confirm: "Ukloni",
    done: "Adresa je uklonjena.",
    failed: "Adresa nije uklonjena. Pokušajte ponovno.",
  },
  others: {
    title: "Pošta od drugih",
    note: "Ova pošta nije ništa pokrenula i nitko nije dobio odgovor. Na popisu ostaje 30 dana.",
    empty: "Nije stigla druga pošta.",
    loadError: "Druga pošta nije učitana.",
    noSubject: "Bez predmeta",
    reason: {
      unknown: "Ovu adresu ovdje nitko nije potvrdio",
      automated: "Poslao ju je stroj, na primjer automatski odgovor o odsutnosti",
      unproven: "Pošiljatelj se nije mogao provjeriti",
      rights: "Ova osoba ne smije davati posao Botu",
      large: "Veće od {{size}} MB",
      many_one: "Više od {{count}} e-poruke od ove osobe u jednom satu",
      many_few: "Više od {{count}} e-poruke od ove osobe u jednom satu",
      many_other: "Više od {{count}} e-poruka od ove osobe u jednom satu",
    },
    add: "Dodaj pošiljatelja",
    addTitle: "Čija je to adresa?",
    addNote:
      "Na adresu {{address}} stiže e-poruka s poveznicom. Čim je ta osoba ovdje otvori prijavljena, pošta s te adrese pokreće posao. Ova se e-poruka ne obrađuje, pa zamolite da je ponovno pošalje.",
    person: "Osoba",
    choose: "Odaberite osobu",
    send: "Pošalji poveznicu",
    sent: "Poveznica je na putu na {{address}}.",
    delete: "Izbriši",
    deleteLabel: "Izbriši e-poruku „{{subject}}”",
    deleted: "Premješteno u smeće sandučića.",
    onlyHere: "Uklonjeno s ovog popisa. Sama e-poruka i dalje je u sandučiću.",
    deleteFailed: "Nije izbrisano. Pokušajte ponovno.",
  },
  my: {
    title: "Vaše adrese e-pošte",
    row: "E-pošta koju pošaljete Botu s neke od ovih adresa pokreće posao",
    intro:
      "Bot s adresom e-pošte radi na onome što mu proslijedite. E-poruku smatra vašom samo ako stigne s adrese koju ste ovdje potvrdili. Njezin tekst tada ostaje u vašem razgovoru, a pošiljatelj i predmet čuvaju se 90 dana kako bi se sljedeća poruka u istoj niti nastavila ondje.",
    loadError: "Vaše adrese nisu učitane.",
    empty: "Još niste potvrdili nijednu adresu.",
    confirmed: "Potvrđeno",
    waiting: "Čeka da otvorite poveznicu",
    remove: "Ukloni",
    removeLabel: "Ukloni adresu {{address}}",
    removed: "Adresa {{address}} više ne pokreće posao.",
    removeFailed: "Nije uklonjeno. Pokušajte ponovno.",
    label: "Dodaj adresu",
    hint: "E-poštom dobivate poveznicu koja vrijedi jedan dan.",
    add: "Pošalji poveznicu",
    sent: "Poveznica je na putu na {{address}}.",
    again: "Pošalji ponovno",
    confirmTitle: "Potvrdite svoju adresu",
    confirmBody:
      "Pošta s adrese na koju je poslana ova poveznica pokretat će posao u vaše ime. Potvrdite samo ako ste zatražili ovu poveznicu ili vam ju je poslao vlasnik.",
    confirm: "Potvrdi",
    done: "Pošta s adrese {{address}} sada pokreće posao.",
    expired:
      "Ova je poveznica prestara, već iskorištena ili poslana tuđem računu. Niže zatražite novu.",
    confirmFailed: "Nije potvrđeno. Pokušajte ponovno.",
  },
  link: {
    noMailbox:
      "Nijedan Bot kojem možete pisati još nema adresu e-pošte, pa se poveznica nema odakle poslati.",
    tooMany:
      "Zasad imate previše adresa ili poveznica. Pokušajte ponovno za sat vremena ili uklonite neku.",
    taken: "Ova je adresa već potvrđena za neki račun.",
    unsent: "E-poruka nije poslana. Provjerite adresu i pokušajte ponovno.",
    failed: "Poveznica nije poslana. Pokušajte ponovno.",
  },
  notice: {
    list: "Pošta u vaše ime",
    title: {
      unproven: "Stigla je e-poruka u vaše ime koja se nije mogla provjeriti",
      unknown: "E-poruka u vaše ime nije ništa pokrenula",
      automated: "Automatska e-poruka u vaše ime nije ništa pokrenula",
      rights: "Botu {{name}} ne možete davati posao e-poštom",
      large: "Vaša je e-poruka bila prevelika za Bota {{name}}",
      many: "Poslali ste Botu {{name}} mnogo e-poruka u jednom satu",
      read: "Bot {{name}} nije mogao pročitati vašu e-poruku",
      work: "Bot {{name}} nije dovršio posao iz vaše e-poruke",
      unsent: "Odgovor Bota {{name}} na vašu e-poruku možda nije stigao",
    },
    body: {
      unproven:
        "Ništa nije pokrenuto i nitko nije dobio odgovor. Ako ste je vi poslali, u polje „Prima” upišite adresu Bota {{name}} i pošaljite ponovno. Ako je već bila ondje, vaša usluga e-pošte nije dokazala da ste to vi, pa pišite s druge svoje adrese. Ako je niste poslali, netko je iskoristio vašu adresu.",
      unknown: "Pošaljite je ponovno s adrese koju ste potvrdili.",
      automated:
        "Ne morate ništa učiniti, osim ako ste je sami napisali. Tada je ponovno pošaljite kao novu e-poruku.",
      rights: "Zamolite vlasnika za pravo davanja posla ovom Botu, a zatim ponovno pošaljite.",
      large:
        "Prima se pošta do {{size}} MB. Pošaljite s manjim datotekama ili ih dodajte u razgovoru.",
      many_one:
        "Ova je prešla ograničenje od {{count}} e-poruke na sat i nije obrađena. Pošaljite je ponovno poslije.",
      many_few:
        "Ova je prešla ograničenje od {{count}} e-poruke na sat i nije obrađena. Pošaljite je ponovno poslije.",
      many_other:
        "Ova je prešla ograničenje od {{count}} e-poruka na sat i nije obrađena. Pošaljite je ponovno poslije.",
      read: "Više nije u sandučiću ili se pošiljatelj nije mogao ponovno provjeriti. Pošaljite je još jednom.",
      work: "Otvorite razgovor da vidite dokle je stigao ili ponovno pošaljite e-poruku.",
      unsent: "Nije poslana drugi put. Možete je pročitati u razgovoru.",
    },
    line: "„{{subject}}” na {{address}}, {{when}}",
    seen: "Gotovo",
    seenFailed: "Nije uklonjeno. Pokušajte ponovno.",
  },
  chat: {
    line: "E-poruka od {{name}}: {{subject}}",
    noSubject: "E-poruka od {{name}}",
    files: "Uz nju: {{files}}",
  },
  letter: {
    answer: "Bot {{name}} odgovorio je na ovo u Novogentu. Cijeli razgovor: {{url}}",
    confirmSubject: "Potvrdite svoju adresu e-pošte za Novogent",
    confirm:
      "Pozdrav,\n\nako potvrdite adresu {{address}}, s nje možete prosljeđivati poštu Botu {{name}} i ovdje dobiti odgovor.\n\nOtvorite ovu poveznicu dok ste prijavljeni u vlastiti Novogent račun. Vrijedi jedan dan:\n{{url}}\n\nAko ne znate o čemu je riječ, ne činite ništa.",
  },
};
