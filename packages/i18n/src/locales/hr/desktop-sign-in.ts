import type { Translated } from "../../translation";

export const desktopSignIn: Translated = {
  withBrowser: "Prijavi se u pregledniku",
  withBrowserHint: "U pregledniku se možete prijaviti pristupnim ključem.",
  starting: "Otvaranje preglednika…",
  waitingTitle: "Nastavite u pregledniku",
  waitingBody:
    "Prijavite se ondje i odobrite ovaj kod. U ovom ćete prozoru biti prijavljeni automatski.",
  code: "Kod",
  openAgain: "Ponovno otvori preglednik",
  cancel: "Odustani",
  denied: "Prijava je odbijena u pregledniku.",
  expired: "Kod je istekao prije nego što je odobren.",
  failed: "Prijava se nije pokrenula. Provjerite vezu pa pokušajte ponovno.",
  tryAgain: "Pokušaj ponovno",
  approval: {
    title: "Prijava u aplikaciju",
    signInFirst: "Najprije se prijavite ovdje. Zatim odobrite kod koji prikazuje aplikacija.",
    body: "Aplikacija Novogent traži prijavu za račun: {{name}}. Odobrite samo ako vaša aplikacija upravo sada prikazuje isti ovaj kod.",
    approve: "Odobri",
    deny: "Odbij",
    working: "Spremanje…",
    approved: "Prijavljeni ste u aplikaciju. Ovu stranicu možete zatvoriti.",
    denied: "Odbijeno. U aplikaciji ostajete odjavljeni.",
    invalid: "Ovaj kod ne vrijedi. Počnite ispočetka u aplikaciji.",
    expired: "Kod je istekao. Počnite ispočetka u aplikaciji.",
    used: "Ovaj je kod već iskorišten. Ako treba, počnite ispočetka u aplikaciji.",
    enterCode: "Kod iz aplikacije",
    continue: "Nastavi",
    loadFailed: "Kod nije provjeren. Pokušajte ponovno.",
  },
};
