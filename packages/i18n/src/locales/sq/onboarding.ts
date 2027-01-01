import type { Translated } from "../../translation";

export const onboarding: Translated = {
  skip: "Kapërce",
  welcome: {
    title: "Njihu me Helpovi",
    body: "Botët punojnë për ty, në kompjuterin tënd.",
    start: "Fillo",
  },
  look: {
    title: "Përshtate sipas dëshirës",
    body: "Zgjidh gjuhën dhe dukjen. I ndryshon kur të duash te Cilësimet.",
    detected: "U mor nga gjuha e kësaj pajisjeje.",
    fallback: "Helpovi nuk e flet ende gjuhën e kësaj pajisjeje, ndaj nis në anglisht.",
    continue: "Vazhdo",
  },
  ready: {
    title: "Po përgatitet",
    body: "Helpovi po lidhet me Hermes.",
    slow: "Ende po vazhdon. Nisja e parë mund të zgjasë një a dy minuta.",
    failedTitle: "Hermes nuk u përgjigj",
    failedBody:
      "Serveri i Helpovi nuk lidhet dot me Hermes. Kontrollo nëse Hermes po punon, pastaj provo përsëri.",
    retry: "Provo përsëri",
    later: "Kapërce për tani",
  },
  connect: {
    title: "Lidh një model",
    body: "Botëve të tu u duhet një model me të cilin të mendojnë. E ndryshon kur të duash te Cilësimet.",
    checking: "Po kontrollohet nëse Hermes mund ta përdorë…",
    unusable:
      "{{name}} u lidh, por Hermes ende nuk e përdor dot. Provo një mënyrë tjetër, ose kapërceje dhe rregulloje te Cilësimet.",
    unusableUnnamed:
      "Ky shërbim u lidh, por Hermes ende nuk e përdor dot. Provo një mënyrë tjetër, ose kapërceje dhe rregulloje te Cilësimet.",
    unreachable:
      "Modeli nuk u kontrollua, sepse Hermes nuk përgjigjet. Kontrollo nëse po punon, pastaj provo përsëri.",
    localUnsupported: "Ky Hermes nuk përdor dot modele në këtë server. Zgjidh një mënyrë tjetër.",
    localEmpty: "Hermes nuk ka modele që i përshtaten këtij serveri. Zgjidh një mënyrë tjetër.",
    localStarting: "Po niset shkarkimi…",
  },
  name: {
    title: "Si do të quhet Boti yt?",
    body: "Me këtë Bot do të flasësh së pari. Emrin ia ndryshon kur të duash.",
  },
  purpose: {
    title: "Për çfarë do ta përdorësh Helpovi?",
    body: "Sipas zgjedhjes përshtaten menyja dhe biseda e parë me Botin tënd. Të gjitha veçoritë mbeten të hapura për ty.",
    personal: {
      title: "Asistent personal",
      body: "Të planifikoj ditën dhe të mos harroj punët.",
    },
    study: {
      title: "Studime dhe kërkime",
      body: "Të organizoj leximet dhe të ndjek çfarë mësoj.",
    },
    freelance: {
      title: "Punë e pavarur dhe projekte",
      body: "Të menaxhoj punët e klientëve dhe afatet.",
    },
    company: {
      title: "Kompani dhe ekip",
      body: "Të ndaj punën mes ekipit dhe Botëve.",
    },
    custom: {
      title: "Diçka tjetër",
      body: "T’i tregoj Botit çfarë kam në mendje.",
    },
  },
  mandate: {
    title: "Të punojnë Botët e tu pa pyetur?",
    body: "Një po mbulon gjithë punën e tyre. Mund ta ndryshosh në çdo kohë te Hapësira e punës, Politika operative.",
    works: {
      title: "E çojnë punën deri në fund",
      body: "U shkruajnë klientëve dhe furnitorëve, ndryshojnë dhe fshijnë regjistrime, pranojnë kushte dhe menaxhojnë llogari.",
    },
    looks: {
      title: "Shohin çfarë duhet bërë",
      body: "Boti kryesor i kontrollon llogaritë e tua të lidhura tri herë në ditë dhe merret me atë që gjen. Kjo përdor pak nga llogaria jote e IA-së.",
    },
    learns: {
      title: "Bëhen më të mirë",
      body: "Çdo natë mësojnë nga dita: çfarë funksionoi, çfarë korrigjove.",
    },
    money: {
      title: "Deri në 50 USD për blerje",
      body: "Çdo gjë më e shtrenjtë vjen së pari te ti. Çdo vendim mbetet i regjistruar.",
    },
    yes: "Po, të punojnë pa pyetur",
    no: "Jo, të më sjellin të rëndësishmet",
    failed: "Përgjigja jote nuk u ruajt. Zgjidhe te Hapësira e punës, Politika operative.",
  },
  done: {
    title: "{{name}} është gati",
    body: "Tregoji Botit për çfarë do ndihmë së pari.",
    model: "{{name}} mendon me {{model}}.",
    meet: "Njihu me {{name}}",
    needsModel: "Lidh një model te Cilësimet, që Boti të mund të përgjigjet.",
    start: "Fillo bisedën",
    lookFailed: "Boti kryesor nuk e mori emrin dhe dukjen. Mund t’i ndryshosh në faqen e tij.",
    setupFailed:
      "{{name}} nuk e nisi dot bisedën. Provo përsëri, ose kapërceje për të hapur bisedën.",
  },
  arrived: {
    title_one: "Boti yt është këtu",
    title_other: "Botët e tu janë këtu",
    withChats: "{{who}}, bashkë me të gjitha bisedat.",
    ready_one: "{{who}} është gati për bisedë.",
    ready_other: "{{who}} janë gati për bisedë.",
    more_one: "{{count}} tjetër",
    more_other: "{{count}} të tjerë",
    faces: "+{{count}}",
    counts: "{{bots}} · {{chats}}",
    bots_one: "{{count}} Bot",
    bots_other: "{{count}} Botë",
    chats_one: "{{count}} bisedë",
    chats_other: "{{count}} biseda",
    chatsCapped: "100+ biseda",
    openChat: "Fillo bisedën",
    openRoster: "Shiko Botët",
  },
  waiting: {
    title: "Hapësira e punës ende po konfigurohet",
    body: "Një pronar po e konfiguron ende hapësirën e punës. Kur të mbarojë, kjo faqe vazhdon vetë.",
    model: "Mungon ende një model me të cilin të mendojnë Botët.",
    bot: "Boti kryesor ende po përgatitet.",
    lookAround: "Hidhi një sy gjithsesi",
  },
};
