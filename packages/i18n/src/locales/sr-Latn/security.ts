import type { Translated } from "../../translation";

export const security: Translated = {
  title: "Prijava i bezbednost",
  loadFailed: "Ovo nije učitano. Pokušajte ponovo.",
  confirm: {
    title: "Potvrdite da ste to vi",
    body: "Radi bezbednosti se ponovo prijavite pre nego što nastavite.",
    passkey: "Potvrdi pristupnim ključem",
    password: "Lozinka",
    submit: "Potvrdi lozinkom",
    working: "Proverava se…",
  },
  passkeys: {
    title: "Pristupni ključevi",
    footer:
      "Pristupnim ključem se prijavljujete pomoću otiska prsta, lica ili PIN-a uređaja. Radi na glavnoj adresi ovog radnog prostora.",
    unnamed: "Pristupni ključ",
    added: "Dodat: {{date}}",
    empty: "Još nema pristupnih ključeva",
    add: "Dodaj pristupni ključ",
    adding: "Čeka se vaš pristupni ključ…",
    remove: "Ukloni",
    lastWayIn:
      "Pre nego što uklonite jedini pristupni ključ, dodajte lozinku ili još jedan pristupni ključ.",
    notHere: "Pristupni ključevi ne rade u ovom prozoru ili na ovoj adresi.",
  },
  password: {
    title: "Lozinka",
    footer:
      "Koristite lozinku tamo gde pristupni ključevi ne rade, na primer u aplikaciji za računar.",
    isSet: "Postavljena",
    none: "Nema",
    setUp: "Postavi rezervnu lozinku",
    change: "Promeni lozinku",
    current: "Trenutna lozinka",
    new: "Nova lozinka",
    save: "Sačuvaj lozinku",
    saving: "Čuva se…",
    saved: "Lozinka je sačuvana.",
    changed:
      "Lozinka je promenjena. Odjavljeni ste sa ostalih uređaja, a veza sa vašim AI asistentima je prekinuta.",
    cancel: "Otkaži",
  },
  authenticator: {
    title: "Aplikacija za potvrdu identiteta",
    footer:
      "Posle lozinke Helpovi traži kôd koji prikazuje aplikacija na telefonu. Za pristupni ključ kôd nije potreban.",
    on: "Uključeno",
    off: "Isključeno",
    needsPassword: "Prvo postavite lozinku. Za pristupni ključ kôd nije potreban.",
    turnOn: "Uključi",
    turnOff: "Isključi",
    newCodes: "Napravi nove rezervne kodove",
    password: "Vaša lozinka",
    continue: "Nastavi",
    cancel: "Otkaži",
    codesTitle: "Sačuvajte rezervne kodove",
    codesBody:
      "Ako izgubite telefon, svaki od ovih kodova jednom vas prijavljuje. Čuvajte ih negde van telefona. Neće biti ponovo prikazani.",
    codesReplace: "Stari rezervni kodovi više ne važe.",
    copy: "Kopiraj",
    copied: "Kopirano",
    download: "Preuzmi",
    share: "Sačuvaj ili podeli",
    saved: "Sačuvano",
    fileName: "helpovi-rezervni-kodovi",
    appTitle: "Dodajte Helpovi u aplikaciju",
    appBody:
      "Skenirajte ovo aplikacijom za potvrdu identiteta, pa unesite šest cifara koje prikazuje.",
    appHere:
      "Dodajte Helpovi u aplikaciju za potvrdu identiteta na ovom telefonu, pa unesite šest cifara koje prikazuje.",
    openApp: "Otvori u aplikaciji",
    noApp: "Nijedna aplikacija na ovom telefonu ne prihvata ključ. Kopirajte ga i dodajte ručno.",
    key: "Ili unesite ovaj ključ",
    copyKey: "Kopiraj ključ",
    qr: "Kôd za podešavanje aplikacije za potvrdu identiteta",
    doneOn: "Aplikacija za potvrdu identiteta je uključena.",
    doneOff: "Aplikacija za potvrdu identiteta je isključena. Prijavljujete se samo lozinkom.",
    doneCodes: "Novi rezervni kodovi su spremni.",
  },
  pairing: {
    title: "Aplikacija za telefon",
    body: "Prijavite telefon bez kucanja adrese ili lozinke.",
    show: "Prikaži kôd",
    scan: "Skenirajte ovaj kôd telefonom. Važi jednom, pet minuta, i prijavljuje telefon kao vas, zato ga nikome ne pokazujte.",
    done: "Telefon je prijavljen.",
    unreachable:
      "Telefon još ne može da dopre do ovog Helpovija, jer odgovara samo na svom računaru. Vlasnik to može da promeni u „Podešavanja“, „Daljinski pristup“.",
    failed: "Kôd nije napravljen. Proverite vezu i pokušajte ponovo.",
  },
  devices: {
    phoneApp: "Aplikacija Helpovi za telefon",
    title: "Uređaji",
    footer:
      "Kad odjavite uređaj, prijava na njemu prestaje da važi. Na njemu možete ponovo da se prijavite. Odjavom svih ostalih uređaja prekida se i veza sa vašim AI asistentima.",
    thisDevice: "Ovaj uređaj",
    lastActive: "Poslednja aktivnost: {{time}}",
    desktop: "Aplikacija Helpovi za računar",
    unknown: "Nepoznat uređaj",
    signOut: "Odjavi",
    signOutOthers: "Odjavi sve ostale uređaje",
  },
};
