import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Prijavljeni ste kot {{name}}",
    workspaces: "Vaši delovni prostori",
    remove: "Odstrani s tega telefona",
    connected: "{{host}} je Novogent.",
    offline: "{{host}} se ni odzval. Preverite povezavo ali ali je strežnik vklopljen.",
    serverTooOld: {
      title: "Ta delovni prostor je treba posodobiti",
      body: "Na {{host}} teče starejši Novogent, kot ga podpira ta aplikacija. Lastnik ga lahko posodobi v spletu, v Nastavitve > Strežnik.",
    },
    appTooOld: {
      title: "To aplikacijo je treba posodobiti",
      reopen:
        "Na {{host}} teče novejši Novogent, ki ima posodobitev. Zaprite aplikacijo in jo znova odprite.",
      install:
        "Na {{host}} teče novejši Novogent, kot ga podpira ta aplikacija. Namestite najnovejšo aplikacijo in jo znova odprite.",
    },
  },
  signIn: {
    title: "Prijava v {{host}}",
    waiting: "Prijavite se tam in odobrite to kodo. Aplikacija se prijavi sama.",
    wrongPassword: "E-pošta ali geslo je napačno.",
    tooMany: "Preveč poskusov. Počakajte minuto in poskusite znova.",
    denied: "Prijava je bila v brskalniku zavrnjena.",
    expired: "Koda je potekla, preden je bila odobrena. Poskusite znova.",
    failed: "Prijava ni uspela. Preverite povezavo in poskusite znova.",
  },
  pair: {
    scan: "Skeniraj kodo",
    where:
      "Na računalniku, kjer ste prijavljeni, odprite Nastavitve > Prijava in varnost ter pokažite kodo.",
    body: "Nadaljujte samo, če ste pravkar skenirali kodo iz svojega Novogenta.",
    noCamera:
      "Aplikacija ne sme uporabljati kamere. Dovolite to v nastavitvah telefona ali vnesite naslov.",
    unreachable: "{{host}} se ni odzval. Preverite, ali je telefon na spletu in ga doseže.",
    used: "Ta koda je potekla ali je že bila uporabljena. Pokažite novo in jo skenirajte.",
    other:
      "Ta koda je za drug račun na {{host}}. Če želite v tem telefonu zamenjati račun, se tam najprej odjavite.",
    failed: "Prijava ni uspela. Poskusite znova.",
  },
  lock: {
    title: "Zaklep aplikacije",
    body: "Ko se vrnete v aplikacijo, ta zahteva obraz, prstni odtis ali kodo, preklopnik aplikacij pa skrije njeno vsebino.",
    bodyAndroid:
      "Ko se vrnete v aplikacijo, ta zahteva obraz, prstni odtis ali zaklep zaslona. Preklopnik aplikacij skrije njeno vsebino, posnetki zaslona aplikacije pa so izklopljeni.",
    noPasscode: "Najprej v nastavitvah telefona nastavite zaklep zaslona.",
    locked: "Novogent je zaklenjen",
    unlock: "Odkleni",
    ask: "Odklenite Novogent",
  },
  files: {
    from: "Od kod?",
    library: "Fotografije in videi",
    camera: "Posnemi fotografijo",
    documents: "Datoteke",
    paste: "Prilepi sliko",
    noPicture: "V odložišču ni slike.",
    noCamera: "Aplikacija ne sme uporabljati kamere. Dovolite to v nastavitvah telefona.",
    notRead: "Te datoteke ni bilo mogoče prebrati. Poskusite znova.",
    sending: "{{percent}} %",
    share: "Shrani ali deli",
    shareNamed: "Shrani ali deli: {{name}}",
    openElsewhere: "Odpri v drugi aplikaciji",
    noApp: "Nobena aplikacija v tem telefonu ne odpre datoteke {{name}}.",
    refused: "Te datoteke ne smete odpreti.",
    options: "Filtriraj in razvrsti",
    seek: "Mesto v {{name}}",
    zoom: "Za bližji pogled razširite prsta ali tapnite dvakrat.",
  },
  push: {
    blocked:
      "Telefon blokira obvestila Novogenta. Dovolite jih v nastavitvah telefona, nato to vklopite.",
    noPush: "Ta telefon se pri Google Play ni mogel prijaviti na obvestila. Poskusite pozneje.",
    general: "Imate novice. Odprite Novogent in jih poglejte.",
    sending: "Pošiljanje vašega odgovora",
    failed: "Vaš odgovor ni bil sprejet. Odprite Novogent in odgovorite.",
    gone: "Tega, na kar se je nanašalo to obvestilo, ni več tukaj.",
    channel: {
      requests: "Prošnje in odločitve",
      messages: "Sporočila",
      calls: "Zgrešeni klici",
      routines: "Rutine",
      company: "Delo in proračun",
    },
  },
  progress: {
    channel: "Boti pri delu",
    stopping: "Ustavljanje",
    failed: "Ni bilo mogoče ustaviti. Odprite Novogent",
  },
  board: {
    choose: "Izberi",
  },
  chat: {
    select: "Izberi besedilo",
    selectHint: "Pridržite besedo in povlecite do zadnje, ki jo želite.",
    emojiHint: "Vtipkajte kateri koli emodži s tipkovnice.",
  },
  groups: {
    link: {
      title: "Ta telefon ne pozna tega delovnega prostora",
      body: "Povezava pripada {{host}}. Dodajte ta delovni prostor, se prijavite vanj in povezavo znova odprite.",
    },
  },
  cards: {
    frameAsks: "Naj ta stran nadaljuje?",
    frameOpens: "Želite odpreti ta naslov?",
    frameSends: "Želite to poslati Botu?",
    frameYes: "Nadaljuj",
  },
  company: {
    moveUnder: "Premakni pod drugega",
    moved: "{{name}} zdaj poroča: {{to}}.",
    movedToTop: "{{name}} zdaj ne poroča nikomur.",
  },
  abilities: {
    toApp: "Vračanje v aplikacijo za dokončanje prijave v {{service}}.",
    openApp: "Odpri aplikacijo",
    shareCode: "Shrani ali deli kodo",
    codeName: "koda",
    shareFailed: "Kode ni bilo mogoče deliti. Poskusite znova.",
  },
  settings: {
    textSize: "Sledi velikosti besedila v nastavitvah telefona.",
    otherPerson: "Tam se je prijavil nekdo drug. Prijavite se s svojim računom.",
    passkeyInBrowser: "Ta delovni prostor odpre v brskalniku telefona.",
    pairAnother: "Prijavite drug telefon, ne da bi vtipkali naslov ali geslo.",
    sendLink: "Pošlji povezavo",
    openPhoneSettings: "Odpri nastavitve telefona",
    notifyAlways:
      "Novogent vas obvesti, ko Bot konča, vas potrebuje ali ima novice iz rutine, tudi ko je zaprt.",
    notifyWhileOpen:
      "Novogent vas obvesti, ko Bot konča, vas potrebuje ali ima novice iz rutine, medtem ko je aplikacija odprta. Ko je zaprta, sem ne prispe nič.",
    notifyUnsupported:
      "Ta telefon nima storitev Google Play, ki prenašajo obvestila, zato sem nobeno ne prispe.",
    menuHint:
      "Stran ali skupino premaknete z gumbom za možnosti. Skrite strani ostanejo pod »Več«.",
    menuEmpty: "Ni še strani. Eno premaknite sem z njenim gumbom za možnosti.",
    menuAllShown: "Vse strani so v meniju.",
    moveTo: "Premakni v: {{name}}",
    colour: {
      title: "Izberite barvo",
      use: "Uporabi to barvo",
      hue: "Odtenek",
      saturation: "Nasičenost",
      brightness: "Svetlost",
    },
  },
  voice: {
    micDenied:
      "Aplikacija ne sme uporabljati mikrofona. Dovolite to v nastavitvah telefona. Še vedno lahko tipkate.",
    paused: "Zvok je prevzelo nekaj drugega v telefonu. Klic čaka.",
    resume: "Nadaljuj klic",
    speed: "Hitrost predvajanja {{speed}}",
    tooLong: "Ta posnetek je predolg za predvajanje tukaj. Odprite ga iz »Datoteke«.",
    gestures:
      "Tapnite za klik, pridržite za desni klik in povlecite za izbiranje. Z dvema prstoma drsite, s ščipom povečate.",
    whole: "Pokaži celoten zaslon",
  },
  apps: {
    saves: "Želite shraniti to datoteko?",
    noMicrophone:
      "Aplikacija ne sme uporabljati mikrofona. Dovolite to v nastavitvah telefona in poskusite znova.",
  },
  server: {
    workspaceThere:
      "Ta delovni prostor se odpre samo na računalniku strežnika. Tam v nastavitvah nastavite oddaljeni dostop, da ga odprete tukaj.",
    copyCode: "Kopiraj kodo",
    codeCopied: "Kopirano",
    sendThere: "Pošlji v drugo napravo",
    leavingPhone:
      "Ta telefon bo izgubil delovni prostor na {{address}}. Potem ga tukaj odprite na {{next}}.",
    leavingPhoneThere:
      "Ta telefon bo izgubil delovni prostor. Potem se odpre samo na računalniku strežnika, na http://localhost:{{port}}.",
    elsewhere: "Novogent se seli na nov naslov. Čez trenutek ga odprite tam.",
    onlyThere: "Novogent se zdaj odpre samo na računalniku strežnika. Tam uporabite ta naslov.",
    notThereYet:
      "Na novem naslovu se temu telefonu še nič ne odzove. Poskusite znova čez trenutek.",
  },
  notFound: {
    title: "Ta stran ne obstaja",
    home: "Pojdi na začetek",
  },
};
