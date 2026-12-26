import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Ljudi",
  intro: "Ko ima nalog, koje Botove koja osoba koristi i šta još sme.",
  introInviter: "Pozivnice koje ste napravili. Svaka jednoj osobi omogućava da napravi nalog.",
  forbidden: "Ovo može da otvori samo vlasnik ili neko kome vlasnik dozvoli da poziva ljude.",
  loadError: "Ljudi nisu učitani.",
  list: "Nalozi",
  closed: "Zatvoreni nalozi",
  closedSince: "Zatvoren: {{date}}",
  you: "{{name}} (vi)",
  everything: "Vlasnik · svi Botovi i sve dozvole",
  role: {
    label: "Uloga",
    owner: "Vlasnik",
    member: "Član",
    ownerHint:
      "Radi sve u radnom prostoru i radi sa svim Botovima. Tuđa privatna ćaskanja ostaju mu zatvorena.",
    memberHint: "Koristi Botove koje mu date i radi ono što uključite ispod.",
    last: "Radnom prostoru treba jedan vlasnik, zato prvo nekog drugog učinite vlasnikom.",
    made: "{{name}} sada ima ulogu vlasnika.",
    removed: "{{name}} sada ima ulogu člana.",
    failed: "Promena nije uspela. Pokušajte ponovo.",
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
      "Njegovi Botovi izvršavaju komande u kontejneru, ali koraci u pregledaču rade na samom serveru. Uključite ovo samo za ljude kojima možete da poverite server.",
    files: "Otvara, menja i briše svaki fajl sa kojim rade Botovi.",
    budget: "Vidi troškove i menja budžete radnog prostora i Botova koje koristi.",
    invite: "Novoj osobi ne može da da više nego što sam ima.",
  },
  switch: {
    makeBots: "{{name}} sme da pravi Botove",
    files: "{{name}} sme da koristi radni folder",
    budget: "{{name}} sme da menja budžete",
    invite: "{{name}} sme da poziva ljude",
  },
  changedMeanwhile: "Neko je ovo u međuvremenu promenio. Pogledajte ponovo, pa promenite.",
  saveFailed: "Nije sačuvano. Pokušajte ponovo.",
  close: {
    title: "Zatvori nalog",
    hint: "Osoba se svuda odjavljuje i ne može da se prijavi. Njena ćaskanja i Botovi ostaju za kad ponovo otvorite nalog.",
    own: "Sopstveni nalog ne možete da zatvorite. To može drugi vlasnik.",
    reopen: "Otvori nalog ponovo",
    reopenHint: "Prijavljuje se kao i pre i dobija nazad svoje Botove i ćaskanja.",
    done: "Nalog je zatvoren: {{name}}.",
    undo: "Opozovi",
    reopened: "Nalog je ponovo otvoren: {{name}}.",
    failed: "Nalog nije izmenjen. Pokušajte ponovo.",
  },
};
