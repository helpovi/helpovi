import type { Translated } from "../../translation";

export const security: Translated = {
  title: "Prijava i sigurnost",
  loadFailed: "Učitavanje nije uspjelo. Pokušajte ponovno.",
  confirm: {
    title: "Potvrdite da ste to vi",
    body: "Radi sigurnosti se prije nastavka ponovno prijavite.",
    passkey: "Potvrdi pristupnim ključem",
    password: "Lozinka",
    submit: "Potvrdi lozinkom",
    working: "Provjera…",
  },
  passkeys: {
    title: "Pristupni ključevi",
    footer:
      "S pristupnim ključem prijavljujete se otiskom prsta, licem ili PIN-om uređaja. Radi na glavnoj adresi ovog radnog prostora.",
    unnamed: "Pristupni ključ",
    added: "Dodano: {{date}}",
    empty: "Još nema pristupnih ključeva",
    add: "Dodaj pristupni ključ",
    adding: "Čeka se pristupni ključ…",
    remove: "Ukloni",
    lastWayIn:
      "Prije nego što uklonite jedini pristupni ključ, dodajte lozinku ili drugi pristupni ključ.",
    notHere: "Pristupni ključevi ne rade u ovom prozoru ili na ovoj adresi.",
  },
  password: {
    title: "Lozinka",
    footer:
      "Koristite lozinku ondje gdje pristupni ključevi ne rade, npr. u aplikaciji za računalo.",
    isSet: "Postavljena",
    none: "Nema",
    setUp: "Postavi pričuvnu lozinku",
    change: "Promijeni lozinku",
    current: "Sadašnja lozinka",
    new: "Nova lozinka",
    save: "Spremi lozinku",
    saving: "Spremanje…",
    saved: "Lozinka je spremljena.",
    changed:
      "Lozinka je promijenjena. Na ostalim ste uređajima odjavljeni, a veza s vašim AI asistentima je prekinuta.",
    cancel: "Odustani",
  },
  authenticator: {
    title: "Aplikacija za autentifikaciju",
    footer:
      "Nakon lozinke Helpovi traži kod koji prikazuje aplikacija na vašem mobitelu. Za pristupni ključ kod nije potreban.",
    on: "Uključeno",
    off: "Isključeno",
    needsPassword: "Najprije postavite lozinku. Za pristupni ključ kod nije potreban.",
    turnOn: "Uključi",
    turnOff: "Isključi",
    newCodes: "Izradi nove pričuvne kodove",
    password: "Vaša lozinka",
    continue: "Nastavi",
    cancel: "Odustani",
    codesTitle: "Spremite svoje pričuvne kodove",
    codesBody:
      "Ako izgubite mobitel, svaki vas od ovih kodova jednom prijavljuje. Čuvajte ih negdje drugdje, a ne na mobitelu. Više se ne prikazuju.",
    codesReplace: "Stari pričuvni kodovi više ne vrijede.",
    copy: "Kopiraj",
    copied: "Kopirano",
    download: "Preuzmi",
    share: "Spremi ili podijeli",
    saved: "Spremljeni su",
    fileName: "helpovi-pricuvni-kodovi",
    appTitle: "Dodajte Helpovi u svoju aplikaciju",
    appBody:
      "Skenirajte ovo aplikacijom za autentifikaciju, a zatim upišite šest znamenki koje prikazuje.",
    appHere:
      "Dodajte Helpovi u aplikaciju za autentifikaciju na ovom mobitelu, a zatim upišite šest znamenki koje prikazuje.",
    openApp: "Otvori u aplikaciji",
    noApp: "Nijedna aplikacija na ovom mobitelu ne prima ključ. Kopirajte ga i dodajte ručno.",
    key: "Ili upišite ovaj ključ",
    copyKey: "Kopiraj ključ",
    qr: "Kod za postavljanje aplikacije za autentifikaciju",
    doneOn: "Aplikacija za autentifikaciju je uključena.",
    doneOff: "Aplikacija za autentifikaciju je isključena. Za prijavu je dovoljna lozinka.",
    doneCodes: "Vaši novi pričuvni kodovi su spremni.",
  },
  pairing: {
    title: "Aplikacija na mobitelu",
    body: "Prijavite mobitel bez upisivanja adrese ili lozinke.",
    show: "Prikaži kod",
    scan: "Skenirajte ovaj kod mobitelom. Vrijedi jednom, pet minuta, i prijavljuje mobitel u vaše ime, stoga ga nikome ne pokazujte.",
    done: "Mobitel je prijavljen.",
    unreachable:
      "Mobitel još ne može doći do ovog Helpovija jer odgovara samo na vlastitom računalu. Vlasnik to može promijeniti u Postavke > Udaljeni pristup.",
    failed: "Kod nije izrađen. Provjerite vezu i pokušajte ponovno.",
  },
  devices: {
    phoneApp: "Helpovijeva aplikacija na mobitelu",
    title: "Uređaji",
    footer:
      "Kad odjavite uređaj, prijava na njemu prestaje vrijediti. Na njemu se možete ponovno prijaviti. Odjavom svih ostalih uređaja prekida se i veza s vašim AI asistentima.",
    thisDevice: "Ovaj uređaj",
    lastActive: "Posljednja aktivnost: {{time}}",
    desktop: "Aplikacija Helpovi za računalo",
    unknown: "Nepoznat uređaj",
    signOut: "Odjavi",
    signOutOthers: "Odjavi sve ostale uređaje",
  },
};
