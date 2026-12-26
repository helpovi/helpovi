import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "E-mail adresa",
  open: "E-mail adresa Bota {{name}}",
  none: "Još nema",
  intro:
    "Proslijedite e-mail Botu {{name}}, napišite iznad šta želite, a odgovor se vraća u istoj e-mail prepisci, samo vama. Posao nalazite i ovdje u aplikaciji.",
  loadError: "E-mail adresa nije učitana.",
  notSetUp: {
    title: "{{name}} još nema e-mail adresu",
    body: "Vlasnik je može postaviti pomoću poštanskog sandučeta koje već imate.",
  },
  address: {
    copy: "Kopiraj adresu",
    copied: "Kopirano",
    contact: "Sačuvaj u kontakte",
    looked: "Posljednja provjera: {{when}}",
    soon: "Sanduče se provjerava u roku od minute.",
    behind: "Sanduče: {{mailbox}}",
  },
  mine: {
    counts: "E-mail koji šaljete s ovih adresa pokreće posao: {{addresses}}",
    none: "Vaš e-mail još ne pokreće posao. Prvo potvrdite adresu s koje pišete.",
    open: "Vaše e-mail adrese",
  },
  trouble: {
    signIn: "Sanduče više ne prihvata lozinku. Pošta tamo čeka dok ne unesete novu.",
    unreachable: "Sanduče trenutno nije dostupno. Pošta tamo čeka.",
    channel:
      "Ovaj Bot sada na e-mail odgovara kao na aplikaciju za poruke. Tamo isključite e-mail ili uklonite ovu adresu.",
    missing: "Podaci za prijavu u sanduče više ne postoje. Ponovo postavite adresu.",
  },
  setUp: {
    title: "Koristi sanduče koje imate",
    change: "Promijeni sanduče",
    note: "Uzmite ono koje pripada ovom Botu, naprimjer novo sanduče otvoreno za njega. {{name}} čita samo novu poštu poslanu na svoju adresu, a ostalu ne dira.",
    mailbox: "Poštansko sanduče",
    mailboxHint: "Adresa kojom se u njega prijavljujete",
    invalid: "Napišite cijelu adresu, npr. ada@firma.com.",
    password: "Lozinka sandučeta",
    passwordHint:
      "Gmail, iCloud, Yahoo i većina usluga s prijavom u dva koraka ovdje traže lozinku za aplikaciju. Pravite je u sigurnosnim postavkama sandučeta.",
    imap: "Server za dolaznu poštu (IMAP)",
    smtp: "Server za odlaznu poštu (SMTP)",
    serverHint: "Vaša usluga e-maila oba navodi na svojim stranicama za pomoć.",
    other: "Ljudi pišu na drugu adresu",
    otherHint:
      "Samo kad pošta za tu adresu stiže u ovo sanduče, naprimjer adresa za prosljeđivanje na vašoj domeni. Inače ostavite prazno.",
    submit: "Postavi",
    working: "Prijava u sanduče. To može potrajati minutu.",
    done: "{{name}} sada ima e-mail adresu.",
    failed: "Postavljanje nije uspjelo. Pokušajte ponovo.",
  },
  refused: {
    signIn: "Sanduče nije prihvatilo ovu adresu i lozinku.",
    unreachable: "Server pošte nije odgovorio. Provjerite nazive oba servera.",
    channel:
      "Jedan Bot već odgovara na ovo sanduče kao na aplikaciju za poruke. Tamo prvo isključite e-mail.",
    missing: "Podaci za prijavu nisu sačuvani. Pokušajte ponovo.",
    receiver:
      "Ovo sanduče još ne pokazuje ko je stvarno poslao e-mail, pa bi falsifikator mogao davati Botu posao. Pošaljite mu barem tri e-maila s dvije različite usluge e-maila, pa pokušajte ponovo. Ako ostane ovako, uzmite sanduče druge usluge.",
    taken: "Drugi Bot već dobija ovu poštu. Odaberite drugu adresu.",
  },
  turnOff: {
    action: "Ukloni adresu",
    title: "Ukloniti adresu?",
    body: "{{name}} više ne čita niti odgovara na poštu, a lozinka sandučeta ovdje se uklanja. Pošta ostaje u sandučetu.",
    confirm: "Ukloni",
    done: "Adresa je uklonjena.",
    failed: "Uklanjanje nije uspjelo. Pokušajte ponovo.",
  },
  others: {
    title: "Pošta od drugih",
    note: "Ova pošta nije ništa pokrenula i niko nije dobio odgovor. Ostaje na listi 30 dana.",
    empty: "Nije stigla druga pošta.",
    loadError: "Ostala pošta nije učitana.",
    noSubject: "Bez naslova",
    reason: {
      unknown: "Ovu adresu niko ovdje nije potvrdio",
      automated: "Poslala mašina, naprimjer automatski odgovor o odsustvu",
      unproven: "Pošiljalac se nije mogao provjeriti",
      rights: "Ova osoba ne smije davati Botu posao",
      large: "Veće od {{size}} MB",
      many_one: "Više od {{count}} e-maila od ove osobe za sat vremena",
      many_few: "Više od {{count}} e-maila od ove osobe za sat vremena",
      many_other: "Više od {{count}} e-mailova od ove osobe za sat vremena",
    },
    add: "Dodaj pošiljaoca",
    addTitle: "Čija je adresa?",
    addNote:
      "Na {{address}} stiže e-mail s linkom. Kad ga ta osoba ovdje otvori, prijavljena, pošta s te adrese pokreće posao. Ovaj e-mail se ne obrađuje, pa zamolite da ga pošalje ponovo.",
    person: "Osoba",
    choose: "Odaberi osobu",
    send: "Pošalji link",
    sent: "Link je na putu na adresu {{address}}.",
    delete: "Izbriši",
    deleteLabel: "Izbriši e-mail „{{subject}}”",
    deleted: "Premješteno u korpu sandučeta.",
    onlyHere: "Uklonjeno s ove liste. Sam e-mail je i dalje u sandučetu.",
    deleteFailed: "Brisanje nije uspjelo. Pokušajte ponovo.",
  },
  my: {
    title: "Vaše e-mail adrese",
    row: "E-mail koji Botu pošaljete s neke od njih pokreće posao",
    intro:
      "Bot s e-mail adresom radi na onome što mu proslijedite. E-mail smatra vašim samo kad dođe s adrese koju ste ovdje potvrdili. Njegov sadržaj ostaje u vašem razgovoru, a pošiljalac i naslov čuvaju se 90 dana, pa vaš sljedeći e-mail u istoj prepisci ide tamo.",
    loadError: "Vaše adrese nisu učitane.",
    empty: "Još niste potvrdili nijednu adresu.",
    confirmed: "Potvrđeno",
    waiting: "Čeka da otvorite link",
    remove: "Ukloni",
    removeLabel: "Ukloni {{address}}",
    removed: "Adresa {{address}} više ne pokreće posao.",
    removeFailed: "Uklanjanje nije uspjelo. Pokušajte ponovo.",
    label: "Dodaj adresu",
    hint: "Dobijate e-mail s linkom koji vrijedi jedan dan.",
    add: "Pošalji link",
    sent: "Link je na putu na adresu {{address}}.",
    again: "Pošalji ponovo",
    confirmTitle: "Potvrdite svoju adresu",
    confirmBody:
      "E-mail s adrese na koju je poslan ovaj link pokretat će posao u vaše ime. Potvrdite samo ako ste link tražili vi ili ga je vlasnik poslao za vas.",
    confirm: "Potvrdi",
    done: "E-mail s adrese {{address}} sada pokreće posao.",
    expired:
      "Ovaj link je prestar, već je iskorišten ili je poslan na tuđi račun. Ispod zatražite nov.",
    confirmFailed: "Potvrda nije uspjela. Pokušajte ponovo.",
  },
  link: {
    noMailbox: "Nijedan Bot kojem možete pisati još nema e-mail adresu, pa nema ko poslati link.",
    tooMany:
      "Zasad je previše adresa ili linkova. Pokušajte ponovo za sat vremena ili uklonite neku.",
    taken: "Ova adresa je već potvrđena za jedan račun.",
    unsent: "E-mail nije poslan. Provjerite adresu i pokušajte ponovo.",
    failed: "Link nije poslan. Pokušajte ponovo.",
  },
  notice: {
    list: "E-mail u vaše ime",
    title: {
      unproven: "Stigao je e-mail u vaše ime i nije se mogao provjeriti",
      unknown: "E-mail u vaše ime nije ništa pokrenuo",
      automated: "Automatski e-mail u vaše ime nije ništa pokrenuo",
      rights: "Botu {{name}} ne možete davati posao e-mailom",
      large: "Vaš e-mail bio je prevelik za Bota {{name}}",
      many: "Botu {{name}} poslali ste mnogo e-mailova u sat vremena",
      read: "Bot {{name}} nije mogao pročitati vaš e-mail",
      work: "Bot {{name}} nije završio posao iz vašeg e-maila",
      unsent: "Odgovor Bota {{name}} na vaš e-mail možda nije stigao",
    },
    body: {
      unproven:
        "Ništa nije pokrenuto i niko nije dobio odgovor. Ako ste ga poslali vi, stavite adresu Bota {{name}} u polje „Za” i pošaljite ponovo. Ako je već bila tamo, vaša usluga e-maila nije dala dokaz da ste to bili vi, pa pišite s druge svoje adrese. Ako ga niste poslali, neko je iskoristio vašu adresu.",
      unknown: "Pošaljite ga ponovo s adrese koju ste potvrdili.",
      automated:
        "Ne treba ništa raditi, osim ako ste ga napisali sami. Tada ga pošaljite ponovo kao nov e-mail.",
      rights: "Zamolite vlasnika za pravo da ovom Botu dajete posao, pa pošaljite ponovo.",
      large:
        "Prima se e-mail do {{size}} MB. Pošaljite ga s manjim fajlovima ili ih dodajte u razgovoru.",
      many_one:
        "Ovaj je prešao ograničenje od {{count}} u sat vremena i nije obrađen. Pošaljite ga ponovo kasnije.",
      many_few:
        "Ovaj je prešao ograničenje od {{count}} u sat vremena i nije obrađen. Pošaljite ga ponovo kasnije.",
      many_other:
        "Ovaj je prešao ograničenje od {{count}} u sat vremena i nije obrađen. Pošaljite ga ponovo kasnije.",
      read: "Više nije u sandučetu ili se pošiljalac nije mogao ponovo provjeriti. Pošaljite ga još jednom.",
      work: "Otvorite razgovor da vidite dokle se stiglo ili ponovo pošaljite e-mail.",
      unsent: "Nije poslan drugi put. Možete ga pročitati u razgovoru.",
    },
    line: "„{{subject}}” na {{address}}, {{when}}",
    seen: "Gotovo",
    seenFailed: "Uklanjanje nije uspjelo. Pokušajte ponovo.",
  },
  chat: {
    line: "E-mail od: {{name}}, naslov: {{subject}}",
    noSubject: "E-mail od: {{name}}",
    files: "Uz njega: {{files}}",
  },
  letter: {
    answer: "Bot {{name}} je na ovo odgovorio u Novogentu. Cijeli razgovor: {{url}}",
    confirmSubject: "Potvrdite svoju e-mail adresu za Novogent",
    confirm:
      "Zdravo,\n\nako potvrdite adresu {{address}}, s nje možete prosljeđivati e-mail Botu {{name}} i ovdje dobiti odgovor.\n\nOtvorite ovaj link prijavljeni na svoj račun u Novogentu. Vrijedi jedan dan:\n{{url}}\n\nAko ne znate o čemu je riječ, ne radite ništa.",
  },
};
