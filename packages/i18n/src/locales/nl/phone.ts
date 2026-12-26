import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Ingelogd als {{name}}",
    workspaces: "Je werkruimtes",
    remove: "Van deze telefoon verwijderen",
    connected: "{{host}} is Novogent.",
    offline: "{{host}} antwoordde niet. Controleer je verbinding, of de server aan staat.",
    serverTooOld: {
      title: "Deze werkruimte heeft een update nodig",
      body: "{{host}} draait een oudere Novogent dan waarmee deze app werkt. De eigenaar kan die bijwerken op het web, in Instellingen, Server.",
    },
    appTooOld: {
      title: "Deze app heeft een update nodig",
      reopen:
        "{{host}} draait een nieuwere Novogent en heeft de update. Sluit de app en open die opnieuw.",
      install:
        "{{host}} draait een nieuwere Novogent dan waarmee deze app werkt. Installeer de nieuwste app en open die opnieuw.",
    },
  },
  signIn: {
    title: "Inloggen bij {{host}}",
    waiting: "Log daar in en keur deze code goed. De app logt vanzelf in.",
    wrongPassword: "Het e-mailadres of wachtwoord klopt niet.",
    tooMany: "Te veel pogingen. Wacht een minuut en probeer het opnieuw.",
    denied: "Het inloggen is in de browser geweigerd.",
    expired: "De code is verlopen voordat die werd goedgekeurd. Probeer het opnieuw.",
    failed: "Het inloggen is niet gelukt. Controleer de verbinding en probeer het opnieuw.",
  },
  pair: {
    scan: "Code scannen",
    where:
      "Open op een computer waarop je bent ingelogd Instellingen, Inloggen en beveiliging, en toon een code.",
    body: "Ga alleen door als je zojuist een code van je eigen Novogent hebt gescand.",
    noCamera:
      "De app mag de camera niet gebruiken. Sta dit toe in de instellingen van je telefoon, of voer het adres in.",
    unreachable:
      "{{host}} antwoordde niet. Controleer of je telefoon online is en er verbinding mee kan maken.",
    used: "Deze code is verlopen of al gebruikt. Toon een nieuwe en scan die.",
    other:
      "Deze code is voor een ander account bij {{host}}. Wil je op deze telefoon van account wisselen, log daar dan eerst uit.",
    failed: "Het inloggen is niet gelukt. Probeer het opnieuw.",
  },
  lock: {
    title: "Appvergrendeling",
    body: "De app vraagt om je gezicht, vingerafdruk of toegangscode als je terugkomt, en de app-wisselaar verbergt wat erin staat.",
    bodyAndroid:
      "De app vraagt om je gezicht, vingerafdruk of schermvergrendeling als je terugkomt. De app-wisselaar verbergt wat erin staat en schermafbeeldingen van de app staan uit.",
    noPasscode: "Stel eerst een schermvergrendeling in bij de instellingen van je telefoon.",
    locked: "Novogent is vergrendeld",
    unlock: "Ontgrendelen",
    ask: "Novogent ontgrendelen",
  },
  files: {
    from: "Waar vandaan?",
    library: "Foto’s en video’s",
    camera: "Foto maken",
    documents: "Bestanden",
    paste: "Afbeelding plakken",
    noPicture: "Er staat geen afbeelding op het klembord.",
    noCamera:
      "De app mag de camera niet gebruiken. Sta dit toe in de instellingen van je telefoon.",
    notRead: "Dat bestand kon niet worden gelezen. Probeer het opnieuw.",
    sending: "{{percent}}%",
    share: "Opslaan of delen",
    shareNamed: "{{name}} opslaan of delen",
    openElsewhere: "Openen in een andere app",
    noApp: "Geen app op deze telefoon opent {{name}}.",
    refused: "Je mag dit bestand niet openen.",
    options: "Filteren en sorteren",
    seek: "Positie in {{name}}",
    zoom: "Knijp of tik twee keer om dichterbij te kijken.",
  },
  push: {
    blocked:
      "Je telefoon blokkeert de meldingen van Novogent. Sta ze toe in de instellingen van je telefoon en zet dit dan aan.",
    noPush:
      "Deze telefoon kon niet voor meldingen bij Google Play worden geregistreerd. Probeer het later opnieuw.",
    general: "Je hebt nieuws. Open Novogent om het te zien.",
    sending: "Je antwoord versturen",
    failed: "Je antwoord is niet aangenomen. Open Novogent om te antwoorden.",
    gone: "Waar deze melding over ging, is er niet meer.",
    channel: {
      requests: "Verzoeken en beslissingen",
      messages: "Berichten",
      calls: "Gemiste oproepen",
      routines: "Routines",
      company: "Werk en budget",
    },
  },
  progress: {
    channel: "Bots aan het werk",
    stopping: "Stoppen",
    failed: "Stoppen is niet gelukt. Open Novogent",
  },
  board: {
    choose: "Kiezen",
  },
  chat: {
    select: "Tekst markeren",
    selectHint: "Houd een woord ingedrukt en sleep tot het laatste dat je wilt.",
    emojiHint: "Typ een emoji op je toetsenbord.",
  },
  groups: {
    link: {
      title: "Deze telefoon kent die werkruimte niet",
      body: "De link hoort bij {{host}}. Voeg die werkruimte toe, log in en open de link opnieuw.",
    },
  },
  cards: {
    frameAsks: "Deze pagina laten doorgaan?",
    frameOpens: "Dit adres openen?",
    frameSends: "Dit naar de Bot sturen?",
    frameYes: "Doorgaan",
  },
  company: {
    moveUnder: "Onder iemand anders plaatsen",
    moved: "{{name}} valt nu onder {{to}}.",
    movedToTop: "{{name}} valt nu onder niemand.",
  },
  abilities: {
    toApp: "Terug naar de app om het inloggen bij {{service}} af te ronden.",
    openApp: "App openen",
    shareCode: "Code opslaan of delen",
    codeName: "code",
    shareFailed: "De code kon niet worden gedeeld. Probeer het opnieuw.",
  },
  settings: {
    textSize: "Volgt de tekstgrootte in de instellingen van je telefoon.",
    otherPerson: "Daar is iemand anders ingelogd. Log in als jezelf.",
    passkeyInBrowser: "Opent deze werkruimte in de browser van je telefoon.",
    pairAnother: "Log een andere telefoon in zonder adres of wachtwoord te typen.",
    sendLink: "De link versturen",
    openPhoneSettings: "Instellingen van de telefoon openen",
    notifyAlways:
      "Novogent laat het je weten als een Bot klaar is, je nodig heeft of nieuws uit een routine heeft, ook als de app dicht is.",
    notifyWhileOpen:
      "Novogent laat het je weten als een Bot klaar is, je nodig heeft of nieuws uit een routine heeft, zolang de app open is. Is die dicht, dan komt hier niets aan.",
    notifyUnsupported:
      "Deze telefoon heeft geen Google Play-services, die meldingen bezorgen, dus er komen hier geen meldingen aan.",
    menuHint: "Verplaats een pagina of groep met de optieknop. Verborgen pagina’s blijven in Meer.",
    menuEmpty: "Nog geen pagina’s. Verplaats er een hierheen met de optieknop.",
    menuAllShown: "Alle pagina’s staan in het menu.",
    moveTo: "Naar {{name}} verplaatsen",
    colour: {
      title: "Kies een kleur",
      use: "Deze kleur gebruiken",
      hue: "Tint",
      saturation: "Verzadiging",
      brightness: "Helderheid",
    },
  },
  voice: {
    micDenied:
      "De app mag de microfoon niet gebruiken. Sta dit toe in de instellingen van je telefoon. Typen kan nog wel.",
    paused: "Iets anders op je telefoon nam het geluid over. De oproep staat in de wacht.",
    resume: "Doorgaan met de oproep",
    speed: "Afspeelsnelheid {{speed}}",
    tooLong: "Deze opname is te lang om hier af te spelen. Open die vanuit Bestanden.",
    gestures:
      "Tik om te klikken, houd vast voor rechtsklikken en sleep om te markeren. Twee vingers scrollen en knijpen zoomt.",
    whole: "Hele scherm tonen",
  },
  apps: {
    saves: "Dit bestand opslaan?",
    noMicrophone:
      "De app mag de microfoon niet gebruiken. Sta dit toe in de instellingen van je telefoon en probeer het opnieuw.",
  },
  server: {
    workspaceThere:
      "Deze werkruimte opent alleen op de computer van de server zelf. Stel daar in de instellingen toegang op afstand in om haar hier te openen.",
    copyCode: "Code kopiëren",
    codeCopied: "Gekopieerd",
    sendThere: "Naar een ander apparaat sturen",
    leavingPhone:
      "Deze telefoon verliest de werkruimte op {{address}}. Open haar daarna hier op {{next}}.",
    leavingPhoneThere:
      "Deze telefoon verliest de werkruimte. Daarna opent ze alleen op de computer van de server zelf, op http://localhost:{{port}}.",
    elsewhere: "Novogent verhuist naar een nieuw adres. Open het daar zo.",
    onlyThere:
      "Novogent opent nu alleen op de computer van de server zelf. Gebruik daar dit adres.",
    notThereYet:
      "Op het nieuwe adres antwoordt vanaf deze telefoon nog niets. Probeer het zo opnieuw.",
  },
  notFound: {
    title: "Deze pagina bestaat niet",
    home: "Naar het begin",
  },
};
