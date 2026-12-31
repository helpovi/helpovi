import type { Translated } from "../../translation";

export const onboarding: Translated = {
  skip: "Preskoči",
  welcome: {
    title: "Upoznajte Helpovi",
    body: "Botovi koji rade za vas, na vašem računaru.",
    start: "Počni",
  },
  look: {
    title: "Prilagodite Helpovi sebi",
    body: "Odaberite jezik i izgled. Možete ih promijeniti bilo kad u postavkama.",
    detected: "Prema jeziku ovog uređaja.",
    fallback: "Helpovi još ne govori jezik ovog uređaja, pa počinje na engleskom.",
    continue: "Nastavi",
  },
  ready: {
    title: "Priprema",
    body: "Helpovi se povezuje s Hermesom.",
    slow: "Još traje. Prvo pokretanje može potrajati minutu-dvije.",
    failedTitle: "Hermes nije dostupan",
    failedBody:
      "Helpovi server ne može doći do Hermesa. Provjerite radi li Hermes pa pokušajte ponovo.",
    retry: "Pokušaj ponovo",
    later: "Preskoči za sada",
  },
  connect: {
    title: "Povežite model",
    body: "Vašim Botovima treba model s kojim razmišljaju. Možete ga promijeniti bilo kad u postavkama.",
    checking: "Provjera može li ga Hermes koristiti…",
    unusable:
      "Usluga {{name}} je povezana, ali je Hermes još ne može koristiti. Pokušajte na drugi način ili preskočite i riješite to u postavkama.",
    unusableUnnamed:
      "Usluga je povezana, ali je Hermes još ne može koristiti. Pokušajte na drugi način ili preskočite i riješite to u postavkama.",
    unreachable:
      "Model se ne može provjeriti jer Hermes nije dostupan. Provjerite radi li pa pokušajte ponovo.",
    localUnsupported:
      "Ovaj Hermes ne može pokretati modele na ovom serveru. Odaberite drugi način.",
    localEmpty: "Hermes nema modela koji stane na ovaj server. Odaberite drugi način.",
    localStarting: "Pokretanje preuzimanja…",
  },
  name: {
    title: "Kako će se zvati vaš Bot?",
    body: "Prvo ćete razgovarati s ovim Botom. Ime možete promijeniti bilo kad.",
  },
  purpose: {
    title: "Za šta želite koristiti Helpovi?",
    body: "Od vašeg izbora zavise meni i prvi razgovor s Botom. Sve funkcije su vam na raspolaganju.",
    personal: {
      title: "Lični asistent",
      body: "Planiranje dana i praćenje obaveza.",
    },
    study: {
      title: "Učenje i istraživanje",
      body: "Organizacija literature i praćenje naučenog.",
    },
    freelance: {
      title: "Samostalni rad i projekti",
      body: "Poslovi za klijente i rokovi.",
    },
    company: {
      title: "Firma i tim",
      body: "Podjela posla između ljudi iz tima i Botova.",
    },
    custom: {
      title: "Nešto drugo",
      body: "Reći ću Botu šta imam na umu.",
    },
  },
  mandate: {
    title: "Trebaju li vaši Botovi raditi bez pitanja?",
    body: "Jedno odobrenje važi za sav njihov posao. Možete ga promijeniti kad god želite na stranici Radni prostor > Ovlaštenja Botova.",
    works: {
      title: "Završe posao",
      body: "Pišu kupcima i dobavljačima, mijenjaju i brišu zapise, prihvataju uslove i upravljaju računima.",
    },
    looks: {
      title: "Vide šta treba uraditi",
      body: "Glavni Bot tri puta dnevno pregleda vaše povezane račune i pobrine se za ono što nađe. Pritom troši malo vašeg AI računa.",
    },
    learns: {
      title: "Postaju bolji",
      body: "Svake noći uče iz proteklog dana: šta je uspjelo i šta ste ispravili.",
    },
    money: {
      title: "Do 50 USD po kupovini",
      body: "Sve skuplje prvo dolazi vama. Svaka odluka ostaje zabilježena.",
    },
    yes: "Da, radite bez pitanja",
    no: "Ne, važne stvari donesite meni",
    failed: "Odgovor nije sačuvan. Odaberite ga na stranici Radni prostor > Ovlaštenja Botova.",
  },
  done: {
    title: "Bot {{name}} je spreman",
    body: "Recite Botu u čemu vam prvo treba pomoć.",
    model: "{{name}} koristi model {{model}}.",
    meet: "Upoznaj Bota {{name}}",
    needsModel: "Povežite model u postavkama da vam Bot može odgovarati.",
    start: "Započni razgovor",
    lookFailed:
      "Glavni Bot nije dobio svoje ime i izgled. Možete ih promijeniti na njegovoj stranici.",
    setupFailed:
      "{{name}} ne može započeti razgovor. Pokušajte ponovo ili preskočite ovaj korak da sami otvorite razgovor.",
  },
  arrived: {
    title_one: "Vaš Bot je tu",
    title_few: "Vaši Botovi su tu",
    title_other: "Vaši Botovi su tu",
    withChats: "Preneseno sa svim razgovorima: {{who}}.",
    ready_one: "{{who}} čeka vašu prvu poruku.",
    ready_few: "{{who}} čekaju vašu prvu poruku.",
    ready_other: "{{who}} čekaju vašu prvu poruku.",
    more_one: "još {{count}} Bot",
    more_few: "još {{count}} Bota",
    more_other: "još {{count}} Botova",
    faces: "+{{count}}",
    counts: "{{bots}} · {{chats}}",
    bots_one: "{{count}} Bot",
    bots_few: "{{count}} Bota",
    bots_other: "{{count}} Botova",
    chats_one: "{{count}} razgovor",
    chats_few: "{{count}} razgovora",
    chats_other: "{{count}} razgovora",
    chatsCapped: "100+ razgovora",
    openChat: "Započni razgovor",
    openRoster: "Prikaži Botove",
  },
  waiting: {
    title: "Vaš radni prostor se još postavlja",
    body: "Osoba koja je postavila Helpovi još nije završila. Kad završi, ova stranica će sama nastaviti.",
    model: "Još nedostaje: model s kojim Botovi razmišljaju.",
    bot: "Glavni Bot se još priprema.",
    lookAround: "Ipak razgledaj",
  },
};
