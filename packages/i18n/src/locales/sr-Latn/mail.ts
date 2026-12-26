import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "Imejl adresa",
  open: "Imejl adresa Bota {{name}}",
  none: "Još je nema",
  intro:
    "Prosledite imejl na adresu Bota {{name}}, iznad napišite šta želite, i odgovor stiže u istoj imejl prepisci, samo vama. Posao nalazite i ovde u aplikaciji.",
  loadError: "Imejl adresa nije učitana.",
  notSetUp: {
    title: "{{name}} još nema imejl adresu",
    body: "Vlasnik može da je podesi sa poštanskim sandučetom koje već imate.",
  },
  address: {
    copy: "Kopiraj adresu",
    copied: "Kopirano",
    contact: "Sačuvaj kao kontakt",
    looked: "Poslednja provera: {{when}}",
    soon: "Sanduče se proverava u roku od jednog minuta.",
    behind: "Poštansko sanduče: {{mailbox}}",
  },
  mine: {
    counts: "Posao pokreće pošta koju šaljete sa ovih adresa: {{addresses}}",
    none: "Nijedna vaša pošta još ne pokreće posao. Prvo potvrdite adresu sa koje pišete.",
    open: "Vaše imejl adrese",
  },
  trouble: {
    signIn: "Sanduče više ne prihvata svoju lozinku. Pošta tamo čeka dok ne unesete novu.",
    unreachable: "Sanduče trenutno nije dostupno. Pošta tamo čeka.",
    channel:
      "Ovaj Bot sada odgovara na poštu kao aplikacija za poruke. Isključite tamo Imejl ili uklonite ovu adresu.",
    missing: "Prijave za sanduče više nema. Ponovo podesite adresu.",
  },
  setUp: {
    title: "Koristite sanduče koje imate",
    change: "Promeni sanduče",
    note: "Uzmite sanduče koje pripada ovom Botu, na primer novo koje ste otvorili za njega. {{name}} čita samo novu poštu poslatu na njegovu adresu, a ostalu ne dira.",
    mailbox: "Poštansko sanduče",
    mailboxHint: "Adresa kojom se prijavljujete na njega",
    invalid: "Napišite celu adresu, npr. ada@firma.com.",
    password: "Njegova lozinka",
    passwordHint:
      "Gmail, iCloud, Yahoo i većina usluga sa prijavom u dva koraka ovde traže lozinku za aplikacije. Pravite je u bezbednosnim podešavanjima sandučeta.",
    imap: "Server za dolaznu poštu (IMAP)",
    smtp: "Server za odlaznu poštu (SMTP)",
    serverHint: "Vaša imejl usluga navodi oba na svojim stranicama pomoći.",
    other: "Ljudi pišu na drugu adresu",
    otherHint:
      "Samo ako pošta za tu adresu stiže u ovo sanduče, na primer adresa za prosleđivanje na vašem domenu. Inače ostavite prazno.",
    submit: "Podesi",
    working: "Prijava na sanduče je u toku. To može da potraje minut.",
    done: "{{name}} sada ima imejl adresu.",
    failed: "Podešavanje nije uspelo. Pokušajte ponovo.",
  },
  refused: {
    signIn: "Sanduče nije prihvatilo ovu adresu i lozinku.",
    unreachable: "Server pošte nije odgovorio. Proverite imena oba servera.",
    channel:
      "Jedan Bot već odgovara na ovo sanduče kao aplikacija za poruke. Prvo tamo isključite Imejl.",
    missing: "Prijava nije sačuvana. Pokušajte ponovo.",
    receiver:
      "Ovo sanduče još ne pokazuje ko je zaista poslao imejl, pa bi prevarant mogao da da posao Botu. Pošaljite na njega bar tri imejla sa dve različite imejl usluge, pa pokušajte ponovo. Ako ostane ovako, uzmite sanduče druge usluge.",
    taken: "Ovu poštu već dobija drugi Bot. Izaberite drugu adresu.",
  },
  turnOff: {
    action: "Ukloni adresu",
    title: "Ukloniti adresu?",
    body: "{{name}} više ne čita i ne odgovara na poštu, a lozinka sandučeta se ovde briše. Pošta ostaje u sandučetu.",
    confirm: "Ukloni",
    done: "Adresa je uklonjena.",
    failed: "Uklanjanje nije uspelo. Pokušajte ponovo.",
  },
  others: {
    title: "Pošta od drugih",
    note: "Ova pošta nije pokrenula ništa i niko nije dobio odgovor. Na listi ostaje 30 dana.",
    empty: "Nije stigla druga pošta.",
    loadError: "Ostala pošta nije učitana.",
    noSubject: "Bez naslova",
    reason: {
      unknown: "Ovu adresu ovde niko nije potvrdio",
      automated: "Poslala mašina, na primer automatski odgovor o odsustvu",
      unproven: "Pošiljalac nije mogao da se proveri",
      rights: "Ova osoba ne sme da daje posao Botu",
      large: "Veće od {{size}} MB",
      many_one: "Više od {{count}} imejla od ove osobe za sat vremena",
      many_few: "Više od {{count}} imejla od ove osobe za sat vremena",
      many_other: "Više od {{count}} imejlova od ove osobe za sat vremena",
    },
    add: "Dodaj pošiljaoca",
    addTitle: "Čija je ovo adresa?",
    addNote:
      "Na {{address}} stiže poruka sa linkom. Kad ga ta osoba ovde otvori, prijavljena, pošta sa te adrese pokreće posao. Ovaj imejl se ne obrađuje, pa je zamolite da ga pošalje ponovo.",
    person: "Osoba",
    choose: "Izaberite osobu",
    send: "Pošalji link",
    sent: "Link je na putu ka adresi {{address}}.",
    delete: "Izbriši",
    deleteLabel: "Izbriši imejl „{{subject}}“",
    deleted: "Premešten u otpad sandučeta.",
    onlyHere: "Sklonjen sa ove liste. Sam imejl je i dalje u sandučetu.",
    deleteFailed: "Brisanje nije uspelo. Pokušajte ponovo.",
  },
  my: {
    title: "Vaše imejl adrese",
    row: "Pošta koju Botu šaljete sa neke od ovih adresa pokreće posao",
    intro:
      "Bot sa imejl adresom radi na onome što mu prosledite. Imejl smatra vašim samo kad stigne sa adrese koju ste ovde potvrdili. Njegov tekst zatim ostaje u vašem ćaskanju, a pošiljalac i naslov čuvaju se 90 dana, da bi vaš sledeći imejl u istoj prepisci nastavio tamo.",
    loadError: "Vaše adrese nisu učitane.",
    empty: "Još niste potvrdili nijednu adresu.",
    confirmed: "Potvrđena",
    waiting: "Čeka da otvorite link",
    remove: "Ukloni",
    removeLabel: "Ukloni adresu {{address}}",
    removed: "{{address}} više ne pokreće posao.",
    removeFailed: "Uklanjanje nije uspelo. Pokušajte ponovo.",
    label: "Dodaj adresu",
    hint: "Dobijate imejl sa linkom koji važi jedan dan.",
    add: "Pošalji link",
    sent: "Link je na putu ka adresi {{address}}.",
    again: "Pošalji ponovo",
    confirmTitle: "Potvrdite svoju adresu",
    confirmBody:
      "Pošta sa adrese na koju je ovaj link poslat pokretaće posao u vaše ime. Potvrdite samo ako ste sami tražili link ili ga je vlasnik poslao za vas.",
    confirm: "Potvrdi",
    done: "Pošta sa adrese {{address}} sada pokreće posao.",
    expired: "Ovaj link je zastareo, već iskorišćen ili poslat na tuđi nalog. Ispod zatražite nov.",
    confirmFailed: "Potvrda nije uspela. Pokušajte ponovo.",
  },
  link: {
    noMailbox:
      "Nijedan Bot kome možete da pišete još nema imejl adresu, pa nema odakle da se pošalje link.",
    tooMany:
      "Za sada ima previše adresa ili linkova. Pokušajte ponovo za sat vremena ili uklonite neku.",
    taken: "Ova adresa je već potvrđena za neki nalog.",
    unsent: "Imejl nije poslat. Proverite adresu i pokušajte ponovo.",
    failed: "Link nije poslat. Pokušajte ponovo.",
  },
  notice: {
    list: "Pošta u vaše ime",
    title: {
      unproven: "Stigao je imejl u vaše ime i nije mogao da se proveri",
      unknown: "Imejl u vaše ime nije pokrenuo ništa",
      automated: "Automatski imejl u vaše ime nije pokrenuo ništa",
      rights: "Ne možete da dajete posao Botu {{name}} preko pošte",
      large: "Vaš imejl je bio prevelik za Bota {{name}}",
      many: "Poslali ste Botu {{name}} mnogo imejlova za sat vremena",
      read: "Bot {{name}} nije mogao da pročita vaš imejl",
      work: "Bot {{name}} nije završio posao iz vašeg imejla",
      unsent: "Odgovor Bota {{name}} na vaš imejl možda nije stigao",
    },
    body: {
      unproven:
        "Ništa nije pokrenuto i niko nije dobio odgovor. Ako ste ga vi poslali, u polje „Za“ unesite adresu Bota {{name}} i pošaljite ponovo. Ako je već bila tamo, vaša imejl usluga nije dokazala da ste to vi, zato pišite sa druge svoje adrese. Ako ga niste poslali vi, neko je upotrebio vašu adresu.",
      unknown: "Pošaljite ga ponovo sa adrese koju ste potvrdili.",
      automated:
        "Ne treba ništa da radite, osim ako ste ga sami napisali. Tada ga pošaljite ponovo kao nov imejl.",
      rights: "Zamolite vlasnika za pravo da ovom Botu dajete posao, pa pošaljite ponovo.",
      large:
        "Primaju se imejlovi do {{size}} MB. Pošaljite ga sa manjim fajlovima ili ih dodajte u ćaskanju.",
      many_one:
        "Ovaj je prešao granicu od {{count}} na sat i nije obrađen. Pošaljite ga ponovo kasnije.",
      many_few:
        "Ovaj je prešao granicu od {{count}} na sat i nije obrađen. Pošaljite ga ponovo kasnije.",
      many_other:
        "Ovaj je prešao granicu od {{count}} na sat i nije obrađen. Pošaljite ga ponovo kasnije.",
      read: "Više nije u sandučetu ili pošiljalac nije mogao ponovo da se proveri. Pošaljite ga još jednom.",
      work: "Otvorite ćaskanje da vidite dokle se stiglo ili ponovo pošaljite imejl.",
      unsent: "Nije poslat drugi put. Možete da ga pročitate u ćaskanju.",
    },
    line: "„{{subject}}“ na {{address}}, {{when}}",
    seen: "Gotovo",
    seenFailed: "Nije sklonjeno. Pokušajte ponovo.",
  },
  chat: {
    line: "Imejl od: {{name}}, {{subject}}",
    noSubject: "Imejl od: {{name}}",
    files: "Uz to: {{files}}",
  },
  letter: {
    answer: "{{name}} ovo odgovara u Novogentu. Ceo razgovor: {{url}}",
    confirmSubject: "Potvrdite svoju imejl adresu za Novogent",
    confirm:
      "Zdravo,\n\nako potvrdite adresu {{address}}, sa nje možete da prosleđujete poštu Botu {{name}} i ovde dobijate odgovor.\n\nOtvorite ovaj link prijavljeni na svoj Novogent nalog. Važi jedan dan:\n{{url}}\n\nAko ne znate o čemu je reč, ne radite ništa.",
  },
};
