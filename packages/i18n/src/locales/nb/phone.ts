import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Logget inn som {{name}}",
    workspaces: "Arbeidsområdene dine",
    remove: "Fjern fra denne telefonen",
    connected: "{{host}} er Novogent.",
    offline: "{{host}} svarte ikke. Sjekk nettforbindelsen din, eller om serveren er på.",
    serverTooOld: {
      title: "Dette arbeidsområdet trenger en oppdatering",
      body: "{{host}} kjører en eldre Novogent enn denne appen virker med. Eieren kan oppdatere den på nettet, under Innstillinger, Server.",
    },
    appTooOld: {
      title: "Denne appen trenger en oppdatering",
      reopen:
        "{{host}} kjører en nyere Novogent og har oppdateringen. Lukk appen og åpne den igjen.",
      install:
        "{{host}} kjører en nyere Novogent enn denne appen virker med. Installer den nyeste appen, og åpne den igjen.",
    },
  },
  signIn: {
    title: "Logg inn på {{host}}",
    waiting: "Logg inn der og godkjenn denne koden. Appen logger inn av seg selv.",
    wrongPassword: "E-postadressen eller passordet er feil.",
    tooMany: "For mange forsøk. Vent et minutt og prøv igjen.",
    denied: "Innloggingen ble avslått i nettleseren.",
    expired: "Koden utløp før den ble godkjent. Prøv igjen.",
    failed: "Innloggingen virket ikke. Sjekk nettforbindelsen og prøv igjen.",
  },
  pair: {
    scan: "Skann en kode",
    where:
      "På en datamaskin der du er logget inn, åpne Innstillinger, Innlogging og sikkerhet, og vis en kode.",
    body: "Fortsett bare hvis du nettopp har skannet en kode fra din egen Novogent.",
    noCamera:
      "Appen har ikke lov til å bruke kameraet. Tillat det i innstillingene på telefonen, eller skriv inn adressen.",
    unreachable: "{{host}} svarte ikke. Sjekk at telefonen er på nett og kan nå den.",
    used: "Denne koden er utløpt eller allerede brukt. Vis en ny og skann den.",
    other:
      "Denne koden er for en annen konto på {{host}}. For å bytte konto på denne telefonen, logg ut der først.",
    failed: "Innloggingen virket ikke. Prøv igjen.",
  },
  lock: {
    title: "Applås",
    body: "Appen ber om ansikt, fingeravtrykk eller kode når du kommer tilbake til den, og appvelgeren skjuler det som vises.",
    bodyAndroid:
      "Appen ber om ansikt, fingeravtrykk eller skjermlås når du kommer tilbake til den. Appvelgeren skjuler det som vises, og skjermbilder av appen er slått av.",
    noPasscode: "Sett opp en skjermlås i innstillingene på telefonen først.",
    locked: "Novogent er låst",
    unlock: "Lås opp",
    ask: "Lås opp Novogent",
  },
  files: {
    from: "Hvor fra?",
    library: "Bilder og videoer",
    camera: "Ta et bilde",
    documents: "Filer",
    paste: "Lim inn et bilde",
    noPicture: "Det er ikke noe bilde på utklippstavlen.",
    noCamera: "Appen har ikke lov til å bruke kameraet. Tillat det i innstillingene på telefonen.",
    notRead: "Filen kunne ikke leses. Prøv igjen.",
    sending: "{{percent}} %",
    share: "Lagre eller del",
    shareNamed: "Lagre eller del {{name}}",
    openElsewhere: "Åpne i en annen app",
    noApp: "Ingen app på denne telefonen åpner {{name}}.",
    refused: "Du har ikke lov til å åpne denne filen.",
    options: "Filtrer og sorter",
    seek: "Posisjon i {{name}}",
    zoom: "Klyp eller trykk to ganger for å se nærmere.",
  },
  push: {
    blocked:
      "Telefonen blokkerer varslene fra Novogent. Tillat dem i innstillingene på telefonen, og slå så på dette.",
    noPush: "Telefonen kunne ikke melde seg på varsler hos Google Play. Prøv igjen senere.",
    general: "Du har nyheter. Åpne Novogent for å se dem.",
    sending: "Sender svaret ditt",
    failed: "Svaret ditt ble ikke tatt imot. Åpne Novogent for å svare.",
    gone: "Det dette varselet gjaldt, finnes ikke her lenger.",
    channel: {
      requests: "Forespørsler og beslutninger",
      messages: "Meldinger",
      calls: "Tapte anrop",
      routines: "Rutiner",
      company: "Arbeid og budsjett",
    },
  },
  progress: {
    channel: "Boter i arbeid",
    stopping: "Stopper",
    failed: "Kunne ikke stoppe. Åpne Novogent",
  },
  board: {
    choose: "Velg",
  },
  chat: {
    select: "Merk tekst",
    selectHint: "Hold på et ord og dra til det siste du vil ha.",
    emojiHint: "Skriv hvilken som helst emoji fra tastaturet.",
  },
  groups: {
    link: {
      title: "Denne telefonen kjenner ikke det arbeidsområdet",
      body: "Lenken hører til {{host}}. Legg til det arbeidsområdet og logg inn på det, og åpne så lenken igjen.",
    },
  },
  cards: {
    frameAsks: "Vil du la denne siden fortsette?",
    frameOpens: "Vil du åpne denne adressen?",
    frameSends: "Vil du sende dette til Boten?",
    frameYes: "Fortsett",
  },
  company: {
    moveUnder: "Flytt under noen andre",
    moved: "{{name}} rapporterer til {{to}} nå.",
    movedToTop: "{{name}} rapporterer ikke til noen nå.",
  },
  abilities: {
    toApp: "Går tilbake til appen for å fullføre innloggingen på {{service}}.",
    openApp: "Åpne appen",
    shareCode: "Lagre eller del koden",
    codeName: "kode",
    shareFailed: "Koden kunne ikke deles. Prøv igjen.",
  },
  settings: {
    textSize: "Følger tekststørrelsen i innstillingene på telefonen.",
    otherPerson: "Noen andre logget inn der. Logg inn som deg selv.",
    passkeyInBrowser: "Åpner dette arbeidsområdet i nettleseren på telefonen.",
    pairAnother: "Logg inn en annen telefon uten å skrive adresse eller passord.",
    sendLink: "Send lenken",
    openPhoneSettings: "Åpne innstillingene på telefonen",
    notifyAlways:
      "Novogent sier fra når en Bot er ferdig, trenger deg eller har nytt fra en rutine, også når appen er lukket.",
    notifyWhileOpen:
      "Novogent sier fra når en Bot er ferdig, trenger deg eller har nytt fra en rutine, mens appen er åpen. Når den er lukket, kommer ingenting hit.",
    notifyUnsupported:
      "Denne telefonen har ikke Google Play-tjenester, som leverer varsler, så ingen kommer hit.",
    menuHint: "Flytt en side eller en gruppe med valgknappen. Skjulte sider blir under Mer.",
    menuEmpty: "Ingen sider ennå. Flytt en hit med valgknappen.",
    menuAllShown: "Alle sidene er i menyen.",
    moveTo: "Flytt til {{name}}",
    colour: {
      title: "Velg en farge",
      use: "Bruk denne fargen",
      hue: "Fargetone",
      saturation: "Metning",
      brightness: "Lysstyrke",
    },
  },
  voice: {
    micDenied:
      "Appen har ikke lov til å bruke mikrofonen. Tillat det i innstillingene på telefonen. Du kan fortsatt skrive.",
    paused: "Noe annet på telefonen tok over lyden. Anropet er satt på vent.",
    resume: "Fortsett anropet",
    speed: "Avspillingshastighet {{speed}}",
    tooLong: "Opptaket er for langt til å spilles av her. Åpne det fra Filer.",
    gestures:
      "Trykk for å klikke, hold for å høyreklikke og dra for å merke. To fingre ruller, og klyp for å zoome.",
    whole: "Vis hele skjermen",
  },
  apps: {
    saves: "Vil du lagre denne filen?",
    noMicrophone:
      "Appen har ikke lov til å bruke mikrofonen. Tillat det i innstillingene på telefonen, og prøv igjen.",
  },
  server: {
    workspaceThere:
      "Dette arbeidsområdet åpnes bare på datamaskinen til serveren. Sett opp fjerntilgang i innstillingene der for å åpne det her.",
    copyCode: "Kopier koden",
    codeCopied: "Kopiert",
    sendThere: "Send den til en annen enhet",
    leavingPhone:
      "Denne telefonen mister arbeidsområdet på {{address}}. Etterpå åpner du det her på {{next}}.",
    leavingPhoneThere:
      "Denne telefonen mister arbeidsområdet. Etterpå åpnes det bare på datamaskinen til serveren, på http://localhost:{{port}}.",
    elsewhere: "Novogent flytter til en ny adresse. Åpne den der om et øyeblikk.",
    onlyThere: "Novogent åpnes nå bare på datamaskinen til serveren. Bruk denne adressen der.",
    notThereYet:
      "Ingenting svarer på den nye adressen fra denne telefonen ennå. Prøv igjen om et øyeblikk.",
  },
  notFound: {
    title: "Denne siden finnes ikke",
    home: "Gå til startsiden",
  },
};
