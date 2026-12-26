import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Ljudi",
  intro: "Ko ima račun, koje Botove svaka osoba koristi i šta još smije.",
  introInviter:
    "Linkovi za pozivnice koje ste napravili. Svaki omogućava jednoj osobi da napravi račun.",
  forbidden: "Ovo može otvoriti samo vlasnik ili neko kome vlasnik dozvoli da poziva ljude.",
  loadError: "Ljudi nisu učitani.",
  list: "Računi",
  closed: "Zatvoreni računi",
  closedSince: "Zatvoreno: {{date}}",
  you: "{{name}} (vi)",
  everything: "Vlasnik · svi Botovi i sve dozvole",
  role: {
    label: "Uloga",
    owner: "Vlasnik",
    member: "Član",
    ownerHint:
      "Radi sve u radnom prostoru i sa svim Botovima. Privatni razgovori drugih ostaju mu zatvoreni.",
    memberHint: "Koristi Botove koje mu date i radi ono što uključite ispod.",
    last: "Radnom prostoru treba vlasnik, pa prvo nekog drugog napravite vlasnikom.",
    made: "{{name}} je sada vlasnik.",
    removed: "{{name}} je sada član.",
    failed: "Promjena nije uspjela. Pokušajte ponovo.",
  },
  permissions: {
    title: "U radnom prostoru",
    makeBots: "Pravljenje Botova",
    files: "Radni folder",
    budget: "Budžet",
    invite: "Pozivanje ljudi",
  },
  hints: {
    makeBots:
      "Botovi te osobe izvršavaju komande u kontejneru, ali koraci u pregledniku izvršavaju se na samom serveru. Uključite ovo samo ljudima kojima povjeravate server.",
    files: "Otvara, mijenja i briše sve fajlove s kojima Botovi rade.",
    budget: "Vidi troškove i mijenja budžete radnog prostora i Botova koje koristi.",
    invite: "Novoj osobi ne može dati više nego što sama ima.",
  },
  switch: {
    makeBots: "{{name}} smije praviti Botove",
    files: "{{name}} smije koristiti radni folder",
    budget: "{{name}} smije mijenjati budžete",
    invite: "{{name}} smije pozivati ljude",
  },
  changedMeanwhile: "Neko je ovo u međuvremenu promijenio. Pogledajte ponovo, pa promijenite.",
  saveFailed: "Čuvanje nije uspjelo. Pokušajte ponovo.",
  close: {
    title: "Zatvori račun",
    hint: "Odjavljuje se svugdje i ne može se prijaviti. Razgovori i Botovi ostaju dok račun ponovo ne otvorite.",
    own: "Ne možete zatvoriti vlastiti račun. To može drugi vlasnik.",
    reopen: "Ponovo otvori račun",
    reopenHint: "Prijavljuje se kao i prije i dobija nazad svoje Botove i razgovore.",
    done: "Račun korisnika {{name}} je zatvoren.",
    undo: "Opozovi",
    reopened: "Račun korisnika {{name}} opet je otvoren.",
    failed: "Promjena računa nije uspjela. Pokušajte ponovo.",
  },
};
