import type { Translated } from "../../translation";

export const onboarding: Translated = {
  skip: "Izlaist",
  welcome: {
    title: "Iepazīstiet Helpovi",
    body: "Boti, kas jums palīdz un darbojas jūsu datorā.",
    start: "Sākt",
  },
  look: {
    title: "Iekārtojieties",
    body: "Izvēlieties valodu un izskatu. Tos vienmēr var mainīt iestatījumos.",
    detected: "Pēc šīs ierīces valodas.",
    fallback: "Šīs ierīces valodā Helpovi vēl nav pieejams, tāpēc sākumā būs angļu valoda.",
    continue: "Turpināt",
  },
  ready: {
    title: "Sagatavošanās",
    body: "Helpovi savienojas ar Hermes.",
    slow: "Vēl nedaudz. Pirmā palaišana var ilgt minūti vai divas.",
    failedTitle: "Hermes neatbild",
    failedBody:
      "Helpovi serveris nevar sasniegt Hermes. Pārbaudiet, vai Hermes darbojas, un mēģiniet vēlreiz.",
    retry: "Mēģināt vēlreiz",
    later: "Pagaidām izlaist",
  },
  connect: {
    title: "Savienojiet modeli",
    body: "Lai Boti varētu domāt, tiem vajadzīgs modelis. To vienmēr var mainīt iestatījumos.",
    checking: "Pārbauda, vai Hermes var to izmantot…",
    unusable:
      "{{name}} ir savienots, bet Hermes to vēl nevar izmantot. Mēģiniet citu veidu vai izlaidiet šo soli un sakārtojiet to vēlāk iestatījumos.",
    unusableUnnamed:
      "Pakalpojums ir savienots, bet Hermes to vēl nevar izmantot. Mēģiniet citu veidu vai izlaidiet šo soli un sakārtojiet to vēlāk iestatījumos.",
    unreachable:
      "Modeli nevar pārbaudīt, jo Hermes neatbild. Pārbaudiet, vai tas darbojas, un mēģiniet vēlreiz.",
    localUnsupported: "Šis Hermes nevar palaist modeļus šajā serverī. Izvēlieties citu veidu.",
    localEmpty: "Hermes nav modeļu, kas ietilptu šajā serverī. Izvēlieties citu veidu.",
    localStarting: "Sāk lejupielādi…",
  },
  name: {
    title: "Kā sauksiet savu Botu?",
    body: "Šis ir pirmais Bots, ar ko sarunāsieties. Tā vārdu vienmēr var mainīt.",
  },
  purpose: {
    title: "Kam izmantosiet Helpovi?",
    body: "No tā atkarīga izvēlne un pirmā saruna ar Botu. Visas iespējas būs pieejamas jebkurā gadījumā.",
    personal: {
      title: "Personīgais palīgs",
      body: "Plānot dienu un sekot līdzi darāmajam.",
    },
    study: {
      title: "Mācības un pētniecība",
      body: "Sakārtot lasāmvielu un sekot, ko iemācos.",
    },
    freelance: {
      title: "Pašnodarbinātība un projekti",
      body: "Pārvaldīt klientu darbus un termiņus.",
    },
    company: {
      title: "Uzņēmums un komanda",
      body: "Sadalīt darbu starp komandu un Botiem.",
    },
    custom: {
      title: "Kas cits",
      body: "Pastāstīt Botam, kas man padomā.",
    },
  },
  mandate: {
    title: "Vai ļaut Botiem strādāt bez jautāšanas?",
    body: "Viens „jā” aptver visu Botu darbu. To var mainīt jebkurā brīdī sadaļā Darbvieta > Darbības politika.",
    works: {
      title: "Boti pabeidz darbu",
      body: "Tie raksta klientiem un piegādātājiem, maina un dzēš ierakstus, pieņem noteikumus un pārvalda kontus.",
    },
    looks: {
      title: "Boti redz, kas darāms",
      body: "Galvenais Bots trīs reizes dienā pārskata jūsu savienotos kontus un parūpējas par to, ko atrod. Tas nedaudz izmanto jūsu MI kontu.",
    },
    learns: {
      title: "Boti kļūst labāki",
      body: "Katru nakti tie mācās no dienas: kas izdevās un ko jūs izlabojāt.",
    },
    money: {
      title: "Līdz 50 USD par pirkumu",
      body: "Dārgāki pirkumi vispirms nonāk pie jums. Katrs lēmums paliek ierakstīts.",
    },
    yes: "Jā, strādāt bez jautāšanas",
    no: "Nē, svarīgo atnest man",
    failed: "Jūsu atbildi neizdevās saglabāt. Izvēlieties to sadaļā Darbvieta > Darbības politika.",
  },
  done: {
    title: "Bots {{name}} ir gatavs",
    body: "Pastāstiet Botam, ar ko palīdzēt vispirms.",
    model: "{{name}} izmanto modeli {{model}}.",
    meet: "Iepazīties ar Botu {{name}}",
    needsModel: "Lai Bots varētu atbildēt, iestatījumos savienojiet modeli.",
    start: "Sākt sarunu",
    lookFailed: "Neizdevās piešķirt galvenajam Botam vārdu un izskatu. Tos var mainīt Bota lapā.",
    setupFailed:
      "Botam {{name}} neizdevās sākt sarunu. Mēģiniet vēlreiz vai izlaidiet šo soli, lai atvērtu čatu.",
  },
  arrived: {
    title_zero: "Klāt ir {{count}} Botu",
    title_one: "Klāt ir {{count}} Bots",
    title_other: "Klāt ir {{count}} Boti",
    withChats: "{{who}} ir šeit kopā ar visiem čatiem.",
    ready_zero: "{{who}} jau var ar jums sarunāties.",
    ready_one: "{{who}} jau var ar jums sarunāties.",
    ready_other: "{{who}} jau var ar jums sarunāties.",
    more_zero: "vēl {{count}} Botu",
    more_one: "vēl {{count}} Bots",
    more_other: "vēl {{count}} Boti",
    faces: "+{{count}}",
    counts: "{{bots}} · {{chats}}",
    bots_zero: "{{count}} Botu",
    bots_one: "{{count}} Bots",
    bots_other: "{{count}} Boti",
    chats_zero: "{{count}} čatu",
    chats_one: "{{count}} čats",
    chats_other: "{{count}} čati",
    chatsCapped: "100+ čatu",
    openChat: "Sākt sarunu",
    openRoster: "Skatīt Botus",
  },
  waiting: {
    title: "Darbvietu vēl iestata",
    body: "Cilvēks, kurš instalēja Helpovi, vēl nav pabeidzis. Kad viss būs gatavs, šī lapa turpinās pati.",
    model: "Vēl jāsavieno modelis, ko Boti izmantos.",
    bot: "Galvenais Bots vēl gatavojas.",
    lookAround: "Tomēr apskatīties",
  },
};
