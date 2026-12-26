import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Osobe",
  intro: "Tko ima račun, koje Botove svaka osoba koristi i što još smije.",
  introInviter: "Pozivnice koje ste izradili. Svaka omogućuje jednoj osobi da izradi račun.",
  forbidden: "Ovo može otvoriti samo vlasnik ili netko komu vlasnik dopusti pozivati ljude.",
  loadError: "Osobe nisu učitane.",
  list: "Računi",
  closed: "Zatvoreni računi",
  closedSince: "Zatvoren {{date}}",
  you: "{{name}} (vi)",
  everything: "Vlasnik · svaki Bot i sva prava",
  role: {
    label: "Uloga",
    owner: "Vlasnik",
    member: "Član",
    ownerHint:
      "Radi sve u radnom prostoru i sa svakim Botom. Tuđi privatni razgovori i njemu ostaju zatvoreni.",
    memberHint: "Koristi Botove koje mu date i radi ono što niže uključite.",
    last: "Radni prostor treba vlasnika, pa najprije dajte tu ulogu nekome drugom.",
    made: "{{name}} sada ima ulogu vlasnika.",
    removed: "{{name}} sada ima ulogu člana.",
    failed: "Nije promijenjeno. Pokušajte ponovno.",
  },
  permissions: {
    title: "U radnom prostoru",
    makeBots: "Izrada Botova",
    files: "Radna mapa",
    budget: "Proračun",
    invite: "Pozivanje ljudi",
  },
  hints: {
    makeBots:
      "Njihovi Botovi izvršavaju naredbe u spremniku, ali koraci u pregledniku izvode se na samom poslužitelju. Uključite samo za ljude kojima povjeravate poslužitelj.",
    files: "Otvaranje, mijenjanje i brisanje svake datoteke s kojom Botovi rade.",
    budget: "Pregled troškova i mijenjanje proračuna radnog prostora i Botova koje koriste.",
    invite: "Nova osoba ne može dobiti više nego što ima onaj tko je poziva.",
  },
  switch: {
    makeBots: "{{name}} smije izrađivati Botove",
    files: "{{name}} smije koristiti radnu mapu",
    budget: "{{name}} smije mijenjati proračune",
    invite: "{{name}} smije pozivati ljude",
  },
  changedMeanwhile: "U međuvremenu je netko ovo promijenio. Ponovno pogledajte pa promijenite.",
  saveFailed: "Nije spremljeno. Pokušajte ponovno.",
  close: {
    title: "Zatvori račun",
    hint: "Posvuda se odjavljuje i ne može se prijaviti. Razgovori i Botovi čekaju dok račun opet ne otvorite.",
    own: "Vlastiti račun ne možete zatvoriti. To može drugi vlasnik.",
    reopen: "Ponovno otvori račun",
    reopenHint: "Prijavljuje se kao prije i dobiva natrag svoje Botove i razgovore.",
    done: "Račun je zatvoren: {{name}}.",
    undo: "Poništi",
    reopened: "Račun je ponovno otvoren: {{name}}.",
    failed: "Račun nije promijenjen. Pokušajte ponovno.",
  },
};
