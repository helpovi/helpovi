import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Logget ind som {{name}}",
    workspaces: "Dine arbejdsområder",
    remove: "Fjern fra denne telefon",
    connected: "{{host}} er Novogent.",
    offline: "{{host}} svarede ikke. Tjek din forbindelse, eller om serveren er tændt.",
    serverTooOld: {
      title: "Arbejdsområdet skal opdateres",
      body: "{{host}} kører en ældre Novogent, end appen virker med. Ejeren kan opdatere det på nettet under Indstillinger, Server.",
    },
    appTooOld: {
      title: "Appen skal opdateres",
      reopen: "{{host}} kører en nyere Novogent og har opdateringen. Luk appen, og åbn den igen.",
      install:
        "{{host}} kører en nyere Novogent, end appen virker med. Installer den nyeste app, og åbn den så igen.",
    },
  },
  signIn: {
    title: "Log ind på {{host}}",
    waiting: "Log ind dér, og godkend koden. Appen logger selv ind.",
    wrongPassword: "Mailadressen eller adgangskoden er forkert.",
    tooMany: "For mange forsøg. Vent et minut, og prøv igen.",
    denied: "Login blev afvist i browseren.",
    expired: "Koden udløb, før den blev godkendt. Prøv igen.",
    failed: "Login virkede ikke. Tjek forbindelsen, og prøv igen.",
  },
  pair: {
    scan: "Scan en kode",
    where:
      "Åbn på en computer, hvor du er logget ind, Indstillinger, Login og sikkerhed, og vis en kode.",
    body: "Fortsæt kun, hvis du lige har scannet en kode fra din egen Novogent.",
    noCamera:
      "Appen må ikke bruge kameraet. Tillad det i telefonens indstillinger, eller skriv adressen.",
    unreachable: "{{host}} svarede ikke. Tjek, at telefonen er online og kan nå adressen.",
    used: "Koden er udløbet eller allerede brugt. Vis en ny, og scan den.",
    other:
      "Koden hører til en anden konto på {{host}}. Vil du skifte konto på telefonen, så log ud dér først.",
    failed: "Login virkede ikke. Prøv igen.",
  },
  lock: {
    title: "Applås",
    body: "Appen beder om dit ansigt, fingeraftryk eller din kode, når du vender tilbage til den, og appskifteren skjuler indholdet.",
    bodyAndroid:
      "Appen beder om dit ansigt, fingeraftryk eller din skærmlås, når du vender tilbage til den. Appskifteren skjuler indholdet, og der kan ikke tages skærmbilleder af appen.",
    noPasscode: "Indstil først en skærmlås i telefonens indstillinger.",
    locked: "Novogent er låst",
    unlock: "Lås op",
    ask: "Lås Novogent op",
  },
  files: {
    from: "Hvorfra?",
    library: "Billeder og videoer",
    camera: "Tag et billede",
    documents: "Filer",
    paste: "Indsæt et billede",
    noPicture: "Der er intet billede på udklipsholderen.",
    noCamera: "Appen må ikke bruge kameraet. Tillad det i telefonens indstillinger.",
    notRead: "Filen kunne ikke læses. Prøv igen.",
    sending: "{{percent}} %",
    share: "Gem eller del",
    shareNamed: "Gem eller del {{name}}",
    openElsewhere: "Åbn i en anden app",
    noApp: "Ingen app på telefonen åbner {{name}}.",
    refused: "Du må ikke åbne denne fil.",
    options: "Filtrer og sorter",
    seek: "Position i {{name}}",
    zoom: "Knib, eller tryk to gange, for at se nærmere.",
  },
  push: {
    blocked:
      "Telefonen blokerer Novogents notifikationer. Tillad dem i telefonens indstillinger, og slå så dette til.",
    noPush: "Telefonen kunne ikke tilmelde sig notifikationer hos Google Play. Prøv igen senere.",
    general: "Der er nyt. Åbn Novogent for at se det.",
    sending: "Sender dit svar",
    failed: "Dit svar blev ikke modtaget. Åbn Novogent for at svare.",
    gone: "Det, notifikationen handlede om, er her ikke længere.",
    channel: {
      requests: "Anmodninger og beslutninger",
      messages: "Beskeder",
      calls: "Ubesvarede opkald",
      routines: "Rutiner",
      company: "Arbejde og budget",
    },
  },
  progress: {
    channel: "Bots i arbejde",
    stopping: "Stopper",
    failed: "Kunne ikke stoppe. Åbn Novogent",
  },
  board: {
    choose: "Vælg",
  },
  chat: {
    select: "Marker tekst",
    selectHint: "Hold på et ord, og træk til det sidste, du vil have.",
    emojiHint: "Skriv en emoji fra dit tastatur.",
  },
  groups: {
    link: {
      title: "Telefonen kender ikke det arbejdsområde",
      body: "Linket hører til {{host}}. Tilføj det arbejdsområde, log ind, og åbn så linket igen.",
    },
  },
  cards: {
    frameAsks: "Skal siden fortsætte?",
    frameOpens: "Vil du åbne denne adresse?",
    frameSends: "Vil du sende dette til Botten?",
    frameYes: "Fortsæt",
  },
  company: {
    moveUnder: "Flyt under en anden",
    moved: "{{name}} refererer nu til {{to}}.",
    movedToTop: "{{name}} refererer nu ikke til nogen.",
  },
  abilities: {
    toApp: "Går tilbage til appen for at afslutte login hos {{service}}.",
    openApp: "Åbn appen",
    shareCode: "Gem eller del koden",
    codeName: "kode",
    shareFailed: "Koden kunne ikke deles. Prøv igen.",
  },
  settings: {
    textSize: "Følger tekststørrelsen i telefonens indstillinger.",
    otherPerson: "En anden loggede ind dér. Log ind som dig selv.",
    passkeyInBrowser: "Åbner arbejdsområdet i telefonens browser.",
    pairAnother: "Log ind på en anden telefon uden at skrive en adresse eller adgangskode.",
    sendLink: "Send linket",
    openPhoneSettings: "Åbn telefonens indstillinger",
    notifyAlways:
      "Novogent giver dig besked, når en Bot er færdig, har brug for dig eller har nyt fra en rutine, også når appen er lukket.",
    notifyWhileOpen:
      "Novogent giver dig besked, når en Bot er færdig, har brug for dig eller har nyt fra en rutine, mens appen er åben. Når den er lukket, kommer der intet her.",
    notifyUnsupported:
      "Telefonen har ingen Google Play-tjenester, som bærer notifikationer, så der kommer ingen her.",
    menuHint:
      "Flyt en side eller en gruppe med dens knap til valgmuligheder. Skjulte sider bliver under Mere.",
    menuEmpty: "Ingen sider endnu. Flyt en hertil med dens knap til valgmuligheder.",
    menuAllShown: "Alle sider er i menuen.",
    moveTo: "Flyt til {{name}}",
    colour: {
      title: "Vælg en farve",
      use: "Brug denne farve",
      hue: "Farvetone",
      saturation: "Mætning",
      brightness: "Lysstyrke",
    },
  },
  voice: {
    micDenied:
      "Appen må ikke bruge mikrofonen. Tillad det i telefonens indstillinger. Du kan stadig skrive.",
    paused: "Noget andet på telefonen tog lyden. Opkaldet er på hold.",
    resume: "Fortsæt opkaldet",
    speed: "Afspilningshastighed {{speed}}",
    tooLong: "Optagelsen er for lang til at afspille her. Åbn den fra Filer.",
    gestures:
      "Tryk for at klikke, hold for højreklik, og træk for at markere. To fingre ruller, og et knib zoomer.",
    whole: "Vis hele skærmen",
  },
  apps: {
    saves: "Vil du gemme denne fil?",
    noMicrophone:
      "Appen må ikke bruge mikrofonen. Tillad det i telefonens indstillinger, og prøv igen.",
  },
  server: {
    workspaceThere:
      "Arbejdsområdet åbner kun på serverens egen computer. Sæt fjernadgang op i indstillingerne dér for at åbne det her.",
    copyCode: "Kopiér koden",
    codeCopied: "Kopieret",
    sendThere: "Send den til en anden enhed",
    leavingPhone:
      "Telefonen mister arbejdsområdet på {{address}}. Bagefter skal du åbne det her på {{next}}.",
    leavingPhoneThere:
      "Telefonen mister arbejdsområdet. Bagefter åbner det kun på serverens egen computer, på http://localhost:{{port}}.",
    elsewhere: "Novogent flytter til en ny adresse. Åbn det dér om lidt.",
    onlyThere: "Novogent åbner nu kun på serverens egen computer. Brug denne adresse dér.",
    notThereYet: "Intet svarer endnu på den nye adresse fra telefonen. Prøv igen om lidt.",
  },
  notFound: {
    title: "Siden findes ikke",
    home: "Gå til start",
  },
};
