import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Prisijungta kaip {{name}}",
    workspaces: "Jūsų darbo erdvės",
    remove: "Pašalinti iš šio telefono",
    connected: "Adresu {{host}} yra „Novogent“.",
    offline: "{{host}} neatsakė. Patikrinkite ryšį arba ar serveris įjungtas.",
    serverTooOld: {
      title: "Šią darbo erdvę reikia atnaujinti",
      body: "{{host}} veikia senesnis „Novogent“, nei dera su šia programėle. Savininkas gali jį atnaujinti žiniatinklyje: Nustatymai, Serveris.",
    },
    appTooOld: {
      title: "Šią programėlę reikia atnaujinti",
      reopen:
        "{{host}} veikia naujesnis „Novogent“, ir jame yra atnaujinimas. Uždarykite programėlę ir atidarykite iš naujo.",
      install:
        "{{host}} veikia naujesnis „Novogent“, nei dera su šia programėle. Įdiekite naujausią programėlę ir atidarykite ją iš naujo.",
    },
  },
  signIn: {
    title: "Prisijunkite prie {{host}}",
    waiting: "Prisijunkite ten ir patvirtinkite šį kodą. Programėlė prisijungs pati.",
    wrongPassword: "Neteisingas el. paštas arba slaptažodis.",
    tooMany: "Per daug bandymų. Palaukite minutę ir bandykite dar kartą.",
    denied: "Prisijungimas naršyklėje atmestas.",
    expired: "Kodo galiojimas baigėsi, kol jis nebuvo patvirtintas. Bandykite dar kartą.",
    failed: "Prisijungti nepavyko. Patikrinkite ryšį ir bandykite dar kartą.",
  },
  pair: {
    scan: "Nuskaityti kodą",
    where:
      "Kompiuteryje, kuriame esate prisijungę, atidarykite Nustatymai, Prisijungimas ir saugumas, ir parodykite kodą.",
    body: "Tęskite tik tada, jei ką tik nuskaitėte kodą iš savo „Novogent“.",
    noCamera:
      "Programėlei neleidžiama naudoti kameros. Leiskite telefono nustatymuose arba įveskite adresą.",
    unreachable:
      "{{host}} neatsakė. Patikrinkite, ar telefonas prisijungęs prie interneto ir gali jį pasiekti.",
    used: "Šio kodo galiojimas baigėsi arba jis jau panaudotas. Parodykite naują ir nuskaitykite.",
    other:
      "Šis kodas skirtas kitai paskyrai adresu {{host}}. Norėdami šiame telefone pakeisti paskyrą, pirma ten atsijunkite.",
    failed: "Prisijungti nepavyko. Bandykite dar kartą.",
  },
  lock: {
    title: "Programėlės užraktas",
    body: "Grįžus į programėlę, ji paprašo veido, piršto atspaudo ar kodo, o programų perjungiklyje jos turinys paslėptas.",
    bodyAndroid:
      "Grįžus į programėlę, ji paprašo veido, piršto atspaudo ar ekrano užrakto. Programų perjungiklyje turinys paslėptas, o programėlės ekrano kopijos išjungtos.",
    noPasscode: "Pirma telefono nustatymuose nustatykite ekrano užraktą.",
    locked: "„Novogent“ užrakintas",
    unlock: "Atrakinti",
    ask: "Atrakinkite „Novogent“",
  },
  files: {
    from: "Iš kur?",
    library: "Nuotraukos ir vaizdo įrašai",
    camera: "Fotografuoti",
    documents: "Failai",
    paste: "Įklijuoti paveikslėlį",
    noPicture: "Iškarpinėje paveikslėlio nėra.",
    noCamera: "Programėlei neleidžiama naudoti kameros. Leiskite telefono nustatymuose.",
    notRead: "Šio failo perskaityti nepavyko. Bandykite dar kartą.",
    sending: "{{percent}} %",
    share: "Išsaugoti ar bendrinti",
    shareNamed: "Išsaugoti ar bendrinti: {{name}}",
    openElsewhere: "Atidaryti kitoje programėlėje",
    noApp: "Šiame telefone nėra programėlės, atidarančios {{name}}.",
    refused: "Šio failo atidaryti negalite.",
    options: "Filtruoti ir rikiuoti",
    seek: "Vieta įraše {{name}}",
    zoom: "Norėdami pažiūrėti arčiau, išskėskite du pirštus arba bakstelėkite du kartus.",
  },
  push: {
    blocked:
      "Jūsų telefonas blokuoja „Novogent“ pranešimus. Leiskite juos telefono nustatymuose ir tada įjunkite čia.",
    noPush:
      "Šiam telefonui nepavyko užsiregistruoti pranešimams per „Google Play“. Bandykite vėliau.",
    general: "Turite naujienų. Atidarykite „Novogent“ ir pažiūrėkite.",
    sending: "Siunčiamas jūsų atsakymas",
    failed: "Jūsų atsakymas nepriimtas. Atidarykite „Novogent“ ir atsakykite.",
    gone: "To, apie ką buvo šis pranešimas, čia nebėra.",
    channel: {
      requests: "Prašymai ir sprendimai",
      messages: "Žinutės",
      calls: "Praleisti skambučiai",
      routines: "Rutinos",
      company: "Darbai ir biudžetas",
    },
  },
  progress: {
    channel: "Dirbantys Botai",
    stopping: "Stabdoma",
    failed: "Sustabdyti nepavyko. Atidarykite „Novogent“",
  },
  board: {
    choose: "Pasirinkti",
  },
  chat: {
    select: "Pažymėti tekstą",
    selectHint: "Palaikykite žodį ir vilkite iki paskutinio norimo.",
    emojiHint: "Įveskite bet kurį jaustuką iš savo klaviatūros.",
  },
  groups: {
    link: {
      title: "Šis telefonas tos darbo erdvės nepažįsta",
      body: "Nuoroda priklauso {{host}}. Pridėkite tą darbo erdvę, prisijunkite ir vėl atidarykite nuorodą.",
    },
  },
  cards: {
    frameAsks: "Leisti šiam puslapiui tęsti?",
    frameOpens: "Atidaryti šį adresą?",
    frameSends: "Siųsti tai Botui?",
    frameYes: "Tęsti",
  },
  company: {
    moveUnder: "Perkelti kitam pavaldume",
    moved: "{{name}} dabar atsiskaito: {{to}}.",
    movedToTop: "{{name}} dabar niekam neatsiskaito.",
  },
  abilities: {
    toApp: "Grįžtama į programėlę, kad būtų baigta prisijungti prie {{service}}.",
    openApp: "Atidaryti programėlę",
    shareCode: "Išsaugoti ar bendrinti kodą",
    codeName: "kodas",
    shareFailed: "Kodo bendrinti nepavyko. Bandykite dar kartą.",
  },
  settings: {
    textSize: "Atitinka teksto dydį telefono nustatymuose.",
    otherPerson: "Ten prisijungė kitas žmogus. Prisijunkite savo vardu.",
    passkeyInBrowser: "Atidaro šią darbo erdvę telefono naršyklėje.",
    pairAnother: "Prijunkite kitą telefoną nevesdami adreso ar slaptažodžio.",
    sendLink: "Siųsti nuorodą",
    openPhoneSettings: "Atidaryti telefono nustatymus",
    notifyAlways:
      "„Novogent“ praneša, kai Botas baigia, kai jam jūsų reikia arba kai rutina turi naujienų, net kai programėlė uždaryta.",
    notifyWhileOpen:
      "„Novogent“ praneša, kai Botas baigia, kai jam jūsų reikia arba kai rutina turi naujienų, kol programėlė atidaryta. Ją uždarius, čia niekas neateina.",
    notifyUnsupported:
      "Šiame telefone nėra „Google Play“ paslaugų, kurios pristato pranešimus, todėl čia jie neateina.",
    menuHint:
      "Puslapį ar grupę perkelkite jo parinkčių mygtuku. Paslėpti puslapiai lieka skiltyje „Daugiau“.",
    menuEmpty: "Puslapių dar nėra. Perkelkite čia vieną jo parinkčių mygtuku.",
    menuAllShown: "Visi puslapiai yra meniu.",
    moveTo: "Perkelti į grupę {{name}}",
    colour: {
      title: "Pasirinkite spalvą",
      use: "Naudoti šią spalvą",
      hue: "Atspalvis",
      saturation: "Sodrumas",
      brightness: "Ryškumas",
    },
  },
  voice: {
    micDenied:
      "Programėlei neleidžiama naudoti mikrofono. Leiskite telefono nustatymuose. Rašyti vis tiek galite.",
    paused: "Garsą perėmė kažkas kita jūsų telefone. Skambutis sulaikytas.",
    resume: "Tęsti skambutį",
    speed: "Atkūrimo greitis {{speed}}",
    tooLong: "Šis įrašas per ilgas, kad būtų leidžiamas čia. Atidarykite jį iš skilties „Failai“.",
    gestures:
      "Bakstelėkite, kad spustelėtumėte, palaikykite dešiniajam paspaudimui ir vilkite, kad pažymėtumėte. Du pirštai slenka, o suglaudimas ar išskėtimas keičia mastelį.",
    whole: "Rodyti visą ekraną",
  },
  apps: {
    saves: "Išsaugoti šį failą?",
    noMicrophone:
      "Programėlei neleidžiama naudoti mikrofono. Leiskite telefono nustatymuose ir bandykite dar kartą.",
  },
  server: {
    workspaceThere:
      "Ši darbo erdvė atsidaro tik pačiame serverio kompiuteryje. Norėdami atidaryti čia, ten nustatymuose nustatykite nuotolinę prieigą.",
    copyCode: "Kopijuoti kodą",
    codeCopied: "Nukopijuota",
    sendThere: "Siųsti į kitą įrenginį",
    leavingPhone:
      "Šis telefonas neteks darbo erdvės adresu {{address}}. Po to čia atidarykite ją adresu {{next}}.",
    leavingPhoneThere:
      "Šis telefonas neteks darbo erdvės. Po to ji atsidarys tik pačiame serverio kompiuteryje, adresu http://localhost:{{port}}.",
    elsewhere: "„Novogent“ keliasi į naują adresą. Netrukus atidarykite ten.",
    onlyThere:
      "„Novogent“ dabar atsidaro tik pačiame serverio kompiuteryje. Ten naudokite šį adresą.",
    notThereYet: "Nauju adresu iš šio telefono dar niekas neatsako. Netrukus bandykite dar kartą.",
  },
  notFound: {
    title: "Tokio puslapio nėra",
    home: "Eiti į pradžią",
  },
};
