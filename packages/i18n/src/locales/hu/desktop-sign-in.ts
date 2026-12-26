import type { Translated } from "../../translation";

export const desktopSignIn: Translated = {
  withBrowser: "Bejelentkezés a böngészőben",
  withBrowserHint: "A böngészőben az azonosítókulcsodat is használhatod.",
  starting: "Böngésző megnyitása…",
  waitingTitle: "Folytasd a böngészőben",
  waitingBody:
    "Jelentkezz be ott, és hagyd jóvá ezt a kódot. Ezután ebben az ablakban is be leszel jelentkezve.",
  code: "Kód",
  openAgain: "Böngésző megnyitása újra",
  cancel: "Mégse",
  denied: "A bejelentkezést elutasították a böngészőben.",
  expired: "A kód lejárt, mielőtt jóváhagytad volna.",
  failed: "A bejelentkezés nem indult el. Ellenőrizd a kapcsolatot, és próbáld újra.",
  tryAgain: "Újra",
  approval: {
    title: "Bejelentkezés az alkalmazásba",
    signInFirst: "Előbb itt jelentkezz be. Utána hagyd jóvá az alkalmazásban látható kódot.",
    body: "A Novogent alkalmazás be szeretne jelentkezni ezzel a fiókkal: {{name}}. Csak akkor hagyd jóvá, ha az alkalmazásod most pontosan ezt a kódot mutatja.",
    approve: "Jóváhagyás",
    deny: "Elutasítás",
    working: "Mentés…",
    approved: "Az alkalmazás be van jelentkezve. Ezt az oldalt bezárhatod.",
    denied: "Elutasítva. Az alkalmazás nincs bejelentkezve.",
    invalid: "Ez a kód nem működik. Kezdd újra az alkalmazásban.",
    expired: "Ez a kód lejárt. Kezdd újra az alkalmazásban.",
    used: "Ezt a kódot már felhasználták. Ha kell, kezdd újra az alkalmazásban.",
    enterCode: "Az alkalmazásban látható kód",
    continue: "Folytatás",
    loadFailed: "Nem sikerült ellenőrizni a kódot. Próbáld újra.",
  },
};
