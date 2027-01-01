import type { Translated } from "../../translation";

export const onboarding: Translated = {
  skip: "Hopp over",
  welcome: {
    title: "Bli kjent med Helpovi",
    body: "Boter som jobber for deg på din egen datamaskin.",
    start: "Kom i gang",
  },
  look: {
    title: "Gjør det til ditt",
    body: "Velg språk og utseende. Du kan endre dem når som helst i Innstillinger.",
    detected: "Hentet fra språket på denne enheten.",
    fallback: "Helpovi finnes ikke på enhetens språk ennå, så det starter på engelsk.",
    continue: "Fortsett",
  },
  ready: {
    title: "Gjør klar",
    body: "Helpovi kobler til Hermes.",
    slow: "Holder fortsatt på. Første oppstart kan ta et minutt eller to.",
    failedTitle: "Fikk ikke kontakt med Hermes",
    failedBody:
      "Helpovi-serveren får ikke kontakt med Hermes. Sjekk at Hermes kjører, og prøv igjen.",
    retry: "Prøv igjen",
    later: "Hopp over inntil videre",
  },
  connect: {
    title: "Koble til en modell",
    body: "Botene dine trenger en modell å tenke med. Du kan bytte når som helst i Innstillinger.",
    checking: "Sjekker at Hermes kan bruke den…",
    unusable:
      "{{name}} er tilkoblet, men Hermes kan ikke bruke tjenesten ennå. Prøv en annen måte, eller hopp over og ordne det i Innstillinger.",
    unusableUnnamed:
      "Tjenesten er tilkoblet, men Hermes kan ikke bruke den ennå. Prøv en annen måte, eller hopp over og ordne det i Innstillinger.",
    unreachable:
      "Får ikke kontakt med Hermes for å sjekke modellen. Sjekk at Hermes kjører, og prøv igjen.",
    localUnsupported:
      "Denne Hermes-installasjonen kan ikke kjøre modeller på serveren. Velg en annen måte.",
    localEmpty: "Hermes har ingen modeller som passer til denne serveren. Velg en annen måte.",
    localStarting: "Starter nedlastingen…",
  },
  name: {
    title: "Hva skal Boten din hete?",
    body: "Dette er den første Boten du snakker med. Du kan endre navnet når som helst.",
  },
  purpose: {
    title: "Hva vil du bruke Helpovi til?",
    body: "Valget former menyen og den første chatten med Boten din. Du kan bruke alle funksjoner uansett.",
    personal: {
      title: "Personlig assistent",
      body: "Planlegge dagen min og holde styr på gjøremål.",
    },
    study: {
      title: "Studier og research",
      body: "Holde orden på det jeg leser og lærer.",
    },
    freelance: {
      title: "Frilans og prosjekter",
      body: "Holde styr på kundeoppdrag og frister.",
    },
    company: {
      title: "Bedrift og team",
      body: "Fordele arbeid mellom teamet mitt og Boter.",
    },
    custom: {
      title: "Noe annet",
      body: "Fortelle Boten hva jeg har i tankene.",
    },
  },
  mandate: {
    title: "Skal Botene dine jobbe uten å spørre?",
    body: "Ett ja gjelder alt arbeidet deres. Du kan endre det når som helst under Arbeidsområde > Retningslinjer.",
    works: {
      title: "De gjør arbeidet ferdig",
      body: "De skriver til kunder og leverandører, endrer og sletter oppføringer, godtar vilkår og administrerer kontoer.",
    },
    looks: {
      title: "De ser hva som må gjøres",
      body: "Hovedboten ser gjennom de tilkoblede kontoene dine tre ganger om dagen og tar seg av det den finner. Det bruker litt av KI-kontoen din.",
    },
    learns: {
      title: "De blir bedre",
      body: "Hver natt lærer de av dagen: hva som virket, og hva du rettet.",
    },
    money: {
      title: "Opptil 50 dollar per kjøp",
      body: "Alt som er dyrere, kommer til deg først. Alle beslutninger blir registrert.",
    },
    yes: "Ja, jobb uten å spørre",
    no: "Nei, ta det viktige til meg",
    failed: "Kunne ikke lagre svaret ditt. Velg det under Arbeidsområde > Retningslinjer.",
  },
  done: {
    title: "{{name}} er klar",
    body: "Fortell Boten din hva du vil ha hjelp til først.",
    model: "{{name}} tenker med {{model}}.",
    meet: "Møt {{name}}",
    needsModel: "Koble til en modell i Innstillinger, så Boten din kan svare.",
    start: "Begynn å chatte",
    lookFailed: "Kunne ikke gi hovedboten navn og utseende. Du kan endre dem på siden til Boten.",
    setupFailed:
      "{{name}} kunne ikke starte samtalen. Prøv igjen, eller hopp over for å åpne chatten.",
  },
  arrived: {
    title_one: "Boten din er her",
    title_other: "Botene dine er her",
    withChats: "{{who}} er på plass, med alle chattene sine.",
    ready_one: "{{who}} er klar til å chatte.",
    ready_other: "{{who}} er klare til å chatte.",
    more_one: "{{count}} til",
    more_other: "{{count}} til",
    faces: "+{{count}}",
    counts: "{{bots}} · {{chats}}",
    bots_one: "{{count}} Bot",
    bots_other: "{{count}} Boter",
    chats_one: "{{count}} chat",
    chats_other: "{{count}} chatter",
    chatsCapped: "100+ chatter",
    openChat: "Begynn å chatte",
    openRoster: "Se Botene dine",
  },
  waiting: {
    title: "Arbeidsområdet ditt er ikke helt klart ennå",
    body: "En eier holder fortsatt på å sette opp arbeidsområdet. Når alt er klart, går denne siden videre av seg selv.",
    model: "Dette gjenstår: en modell Botene kan tenke med.",
    bot: "Hovedboten gjør seg fortsatt klar.",
    lookAround: "Se deg rundt likevel",
  },
};
