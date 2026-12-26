import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Inloggad som {{name}}",
    workspaces: "Dina arbetsytor",
    remove: "Ta bort från telefonen",
    connected: "{{host}} är Novogent.",
    offline: "{{host}} svarade inte. Kontrollera uppkopplingen eller att servern är på.",
    serverTooOld: {
      title: "Arbetsytan behöver uppdateras",
      body: "{{host}} kör ett äldre Novogent än den här appen fungerar med. Ägaren kan uppdatera det på webben, under Inställningar, Server.",
    },
    appTooOld: {
      title: "Appen behöver uppdateras",
      reopen:
        "{{host}} kör ett nyare Novogent och har uppdateringen. Stäng appen och öppna den igen.",
      install:
        "{{host}} kör ett nyare Novogent än den här appen fungerar med. Installera den senaste appen och öppna den igen.",
    },
  },
  signIn: {
    title: "Logga in på {{host}}",
    waiting: "Logga in där och godkänn koden. Appen loggar in av sig själv.",
    wrongPassword: "E-postadressen eller lösenordet är fel.",
    tooMany: "För många försök. Vänta en minut och försök igen.",
    denied: "Inloggningen avvisades i webbläsaren.",
    expired: "Koden gick ut innan den godkändes. Försök igen.",
    failed: "Inloggningen fungerade inte. Kontrollera uppkopplingen och försök igen.",
  },
  pair: {
    scan: "Skanna en kod",
    where:
      "Öppna Inställningar, Inloggning och säkerhet på en dator där du är inloggad och visa en kod.",
    body: "Fortsätt bara om du just skannade en kod från ditt eget Novogent.",
    noCamera:
      "Appen får inte använda kameran. Tillåt det i telefonens inställningar eller ange adressen.",
    unreachable: "{{host}} svarade inte. Kontrollera att telefonen är uppkopplad och kan nå den.",
    used: "Koden har gått ut eller redan använts. Visa en ny och skanna den.",
    other:
      "Koden hör till ett annat konto på {{host}}. Logga ut där först för att byta konto på telefonen.",
    failed: "Inloggningen fungerade inte. Försök igen.",
  },
  lock: {
    title: "Applås",
    body: "Appen ber om ansikte, fingeravtryck eller lösenkod när du kommer tillbaka, och appväxlaren döljer innehållet.",
    bodyAndroid:
      "Appen ber om ansikte, fingeravtryck eller skärmlås när du kommer tillbaka. Appväxlaren döljer innehållet och skärmbilder av appen är avstängda.",
    noPasscode: "Ställ först in ett skärmlås i telefonens inställningar.",
    locked: "Novogent är låst",
    unlock: "Lås upp",
    ask: "Lås upp Novogent",
  },
  files: {
    from: "Varifrån?",
    library: "Foton och videor",
    camera: "Ta ett foto",
    documents: "Filer",
    paste: "Klistra in en bild",
    noPicture: "Det finns ingen bild i urklipp.",
    noCamera: "Appen får inte använda kameran. Tillåt det i telefonens inställningar.",
    notRead: "Det gick inte att läsa filen. Försök igen.",
    sending: "{{percent}} %",
    share: "Spara eller dela",
    shareNamed: "Spara eller dela {{name}}",
    openElsewhere: "Öppna i en annan app",
    noApp: "Ingen app på telefonen kan öppna {{name}}.",
    refused: "Du får inte öppna den här filen.",
    options: "Filtrera och sortera",
    seek: "Plats i {{name}}",
    zoom: "Nyp isär eller tryck två gånger för att titta närmare.",
  },
  push: {
    blocked:
      "Telefonen blockerar notiserna från Novogent. Tillåt dem i telefonens inställningar och slå sedan på det här.",
    noPush: "Telefonen kunde inte registrera sig för notiser hos Google Play. Försök igen senare.",
    general: "Du har nyheter. Öppna Novogent för att se dem.",
    sending: "Skickar ditt svar",
    failed: "Ditt svar togs inte emot. Öppna Novogent för att svara.",
    gone: "Det notisen gällde finns inte här längre.",
    channel: {
      requests: "Förfrågningar och beslut",
      messages: "Meddelanden",
      calls: "Missade samtal",
      routines: "Rutiner",
      company: "Arbete och budget",
    },
  },
  progress: {
    channel: "Botar som jobbar",
    stopping: "Stoppar",
    failed: "Gick inte att stoppa. Öppna Novogent",
  },
  board: {
    choose: "Välj",
  },
  chat: {
    select: "Markera text",
    selectHint: "Håll på ett ord och dra till det sista du vill ha med.",
    emojiHint: "Skriv valfri emoji med tangentbordet.",
  },
  groups: {
    link: {
      title: "Telefonen känner inte till den arbetsytan",
      body: "Länken hör till {{host}}. Lägg till den arbetsytan, logga in och öppna länken igen.",
    },
  },
  cards: {
    frameAsks: "Ska sidan få fortsätta?",
    frameOpens: "Öppna adressen?",
    frameSends: "Skicka det här till Boten?",
    frameYes: "Fortsätt",
  },
  company: {
    moveUnder: "Flytta under någon annan",
    moved: "{{name}} rapporterar nu till {{to}}.",
    movedToTop: "{{name}} rapporterar nu inte till någon.",
  },
  abilities: {
    toApp: "Går tillbaka till appen för att slutföra inloggningen på {{service}}.",
    openApp: "Öppna appen",
    shareCode: "Spara eller dela koden",
    codeName: "kod",
    shareFailed: "Det gick inte att dela koden. Försök igen.",
  },
  settings: {
    textSize: "Följer textstorleken i telefonens inställningar.",
    otherPerson: "Någon annan loggade in där. Logga in som dig själv.",
    passkeyInBrowser: "Öppnar arbetsytan i telefonens webbläsare.",
    pairAnother: "Logga in en annan telefon utan att skriva adress eller lösenord.",
    sendLink: "Skicka länken",
    openPhoneSettings: "Öppna telefonens inställningar",
    notifyAlways:
      "Novogent säger till när en Bot blir klar, behöver dig eller har nyheter från en rutin, även när appen är stängd.",
    notifyWhileOpen:
      "Novogent säger till när en Bot blir klar, behöver dig eller har nyheter från en rutin, så länge appen är öppen. När den är stängd kommer inget hit.",
    notifyUnsupported:
      "Telefonen saknar Google Play-tjänster som förmedlar notiser, så inga kommer hit.",
    menuHint: "Flytta en sida eller grupp med dess alternativknapp. Dolda sidor finns under Mer.",
    menuEmpty: "Inga sidor än. Flytta hit en med dess alternativknapp.",
    menuAllShown: "Alla sidor finns i menyn.",
    moveTo: "Flytta till {{name}}",
    colour: {
      title: "Välj en färg",
      use: "Använd färgen",
      hue: "Nyans",
      saturation: "Mättnad",
      brightness: "Ljusstyrka",
    },
  },
  voice: {
    micDenied:
      "Appen får inte använda mikrofonen. Tillåt det i telefonens inställningar. Du kan fortfarande skriva.",
    paused: "Något annat på telefonen tog ljudet. Samtalet är pausat.",
    resume: "Fortsätt samtalet",
    speed: "Uppspelningshastighet {{speed}}",
    tooLong: "Inspelningen är för lång för att spelas upp här. Öppna den från Filer.",
    gestures:
      "Tryck för att klicka, håll för högerklick och dra för att markera. Två fingrar skrollar och en nypning zoomar.",
    whole: "Visa hela skärmen",
  },
  apps: {
    saves: "Spara filen?",
    noMicrophone:
      "Appen får inte använda mikrofonen. Tillåt det i telefonens inställningar och försök igen.",
  },
  server: {
    workspaceThere:
      "Arbetsytan öppnas bara på serverns egen dator. Ställ in fjärråtkomst i inställningarna där för att öppna den här.",
    copyCode: "Kopiera koden",
    codeCopied: "Kopierat",
    sendThere: "Skicka till en annan enhet",
    leavingPhone: "Telefonen tappar arbetsytan på {{address}}. Öppna den sedan här på {{next}}.",
    leavingPhoneThere:
      "Telefonen tappar arbetsytan. Sedan öppnas den bara på serverns egen dator, på http://localhost:{{port}}.",
    elsewhere: "Novogent flyttar till en ny adress. Öppna det där om en stund.",
    onlyThere: "Novogent öppnas nu bara på serverns egen dator. Använd den här adressen där.",
    notThereYet:
      "Inget svarar än på den nya adressen från den här telefonen. Försök igen om en stund.",
  },
  notFound: {
    title: "Sidan finns inte",
    home: "Till början",
  },
};
