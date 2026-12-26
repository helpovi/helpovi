import type { Translated } from "../../translation";

export const desktopSignIn: Translated = {
  withBrowser: "Kirjaudu selaimella",
  withBrowserHint: "Selaimessa voit käyttää pääsyavaintasi.",
  starting: "Avataan selainta…",
  waitingTitle: "Jatka selaimessa",
  waitingBody:
    "Kirjaudu siellä sisään ja hyväksy tämä koodi. Tämä ikkuna kirjautuu sisään itsestään.",
  code: "Koodi",
  openAgain: "Avaa selain uudelleen",
  cancel: "Peruuta",
  denied: "Kirjautuminen hylättiin selaimessa.",
  expired: "Koodi vanhentui, ennen kuin se hyväksyttiin.",
  failed: "Kirjautumista ei voitu aloittaa. Tarkista yhteys ja yritä uudelleen.",
  tryAgain: "Yritä uudelleen",
  approval: {
    title: "Kirjaudu sovellukseen",
    signInFirst: "Kirjaudu ensin sisään täällä. Hyväksy sitten koodi, jonka sovellus näyttää.",
    body: "Novogent-sovellus haluaa kirjautua sisään nimellä {{name}}. Hyväksy vain, jos sovelluksesi näyttää juuri nyt saman koodin.",
    approve: "Hyväksy",
    deny: "Hylkää",
    working: "Tallennetaan…",
    approved: "Sovellus on kirjautunut sisään. Voit sulkea tämän sivun.",
    denied: "Hylätty. Sovellusta ei kirjattu sisään.",
    invalid: "Tämä koodi ei toimi. Aloita alusta sovelluksessa.",
    expired: "Koodi on vanhentunut. Aloita alusta sovelluksessa.",
    used: "Koodi on jo käytetty. Aloita tarvittaessa alusta sovelluksessa.",
    enterCode: "Koodi sovelluksesta",
    continue: "Jatka",
    loadFailed: "Koodia ei voitu tarkistaa. Yritä uudelleen.",
  },
};
