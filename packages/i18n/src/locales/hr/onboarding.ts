import type { Translated } from "../../translation";

export const onboarding: Translated = {
  skip: "Preskoči",
  welcome: {
    title: "Upoznajte Helpovi",
    body: "Botovi koji rade za vas, na vašem računalu.",
    start: "Započni",
  },
  look: {
    title: "Prilagodite ga sebi",
    body: "Odaberite jezik i izgled. Uvijek ih možete promijeniti u postavkama.",
    detected: "Odabran je jezik ovog uređaja.",
    fallback: "Helpovi još ne govori jezik ovog uređaja pa počinje na engleskom.",
    continue: "Nastavi",
  },
  ready: {
    title: "Priprema",
    body: "Helpovi se povezuje s Hermesom.",
    slow: "Još traje. Prvo pokretanje može potrajati minutu-dvije.",
    failedTitle: "Hermes nije dostupan",
    failedBody:
      "Poslužitelj Helpovija ne može se povezati s Hermesom. Provjerite radi li Hermes pa pokušajte ponovno.",
    retry: "Pokušaj ponovno",
    later: "Zasad preskoči",
  },
  connect: {
    title: "Povežite model",
    body: "Vašim Botovima za razmišljanje treba model. Uvijek ga možete promijeniti u postavkama.",
    checking: "Provjera može li ga Hermes koristiti…",
    unusable:
      "Usluga {{name}} je povezana, ali je Hermes još ne može koristiti. Pokušajte na drugi način ili preskočite i sredite to u postavkama.",
    unusableUnnamed:
      "Usluga je povezana, ali je Hermes još ne može koristiti. Pokušajte na drugi način ili preskočite i sredite to u postavkama.",
    unreachable:
      "Model se ne može provjeriti jer Hermes nije dostupan. Provjerite radi li pa pokušajte ponovno.",
    localUnsupported:
      "Ovaj Hermes ne može pokretati modele na ovom poslužitelju. Odaberite drugi način.",
    localEmpty: "Hermes nema nijedan model prikladan za ovaj poslužitelj. Odaberite drugi način.",
    localStarting: "Pokretanje preuzimanja…",
  },
  name: {
    title: "Kako će se zvati vaš Bot?",
    body: "Ovo je Bot s kojim ćete prvo razgovarati. Ime uvijek možete promijeniti.",
  },
  purpose: {
    title: "Za što želite koristiti Helpovi?",
    body: "O odabiru ovise izbornik i prvi razgovor s Botom. Sve su vam mogućnosti i dalje dostupne.",
    personal: {
      title: "Osobni asistent",
      body: "Planiranje dana i praćenje obveza.",
    },
    study: {
      title: "Učenje i istraživanje",
      body: "Sređivanje literature i praćenje naučenog.",
    },
    freelance: {
      title: "Samostalni rad i projekti",
      body: "Vođenje poslova za klijente i rokova.",
    },
    company: {
      title: "Tvrtka i tim",
      body: "Podjela posla među ljudima u timu i Botovima.",
    },
    custom: {
      title: "Nešto drugo",
      body: "Reći ću Botu što imam na umu.",
    },
  },
  mandate: {
    title: "Trebaju li vaši Botovi raditi bez pitanja?",
    body: "Jedno odobrenje vrijedi za sav njihov posao. Možete ga promijeniti kad god želite na stranici Radni prostor > Ovlasti Botova.",
    works: {
      title: "Dovrše posao",
      body: "Pišu kupcima i dobavljačima, mijenjaju i brišu zapise, prihvaćaju uvjete i upravljaju računima.",
    },
    looks: {
      title: "Vide što treba napraviti",
      body: "Glavni Bot triput dnevno pregleda vaše povezane račune i pobrine se za ono što nađe. Pritom troši malo vašeg AI računa.",
    },
    learns: {
      title: "Postaju bolji",
      body: "Svake noći uče iz protekloga dana: što je upalilo i što ste ispravili.",
    },
    money: {
      title: "Do 50 USD po kupnji",
      body: "Sve skuplje najprije dolazi vama. Svaka odluka ostaje zabilježena.",
    },
    yes: "Da, radite bez pitanja",
    no: "Ne, važne stvari donesite meni",
    failed: "Odgovor nije spremljen. Odaberite ga na stranici Radni prostor > Ovlasti Botova.",
  },
  done: {
    title: "Bot {{name}} je spreman",
    body: "Recite Botu s čime vam prvo treba pomoć.",
    model: "{{name}} koristi model {{model}}.",
    meet: "Upoznaj Bota {{name}}",
    needsModel: "Povežite model u postavkama da vam Bot može odgovarati.",
    start: "Započni razgovor",
    lookFailed:
      "Glavni Bot nije dobio svoje ime i izgled. Možete ih promijeniti na njegovoj stranici.",
    setupFailed:
      "{{name}} ne može započeti razgovor. Pokušajte ponovno ili preskočite i otvorite razgovor.",
  },
  arrived: {
    title_one: "Sve je stiglo",
    title_few: "Vaši su Botovi stigli",
    title_other: "Vaši su Botovi stigli",
    withChats: "Preneseno sa svim razgovorima: {{who}}.",
    ready_one: "Spremno za razgovor: {{who}}.",
    ready_few: "Spremno za razgovor: {{who}}.",
    ready_other: "Spremno za razgovor: {{who}}.",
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
    chatsCapped: "Više od 100 razgovora",
    openChat: "Započni razgovor",
    openRoster: "Prikaži Botove",
  },
  waiting: {
    title: "Vaš se radni prostor još postavlja",
    body: "Osoba koja je postavila Helpovi još nije završila. Kad završi, automatski ćete nastaviti dalje.",
    model: "Još nedostaje model koji će Botovi koristiti za razmišljanje.",
    bot: "Glavni Bot se još priprema.",
    lookAround: "Svejedno razgledaj",
  },
};
