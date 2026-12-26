import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Konts: {{name}}",
    workspaces: "Jūsu darbvietas",
    remove: "Noņemt no šī tālruņa",
    connected: "{{host}} ir Novogent.",
    offline: "{{host}} neatbildēja. Pārbaudiet savienojumu vai to, vai serveris ir ieslēgts.",
    serverTooOld: {
      title: "Šī darbvieta jāatjaunina",
      body: "Serverī {{host}} darbojas vecāks Novogent nekā tas, ar ko strādā šī lietotne. Īpašnieks to var atjaunināt tīmeklī, sadaļā Iestatījumi > Serveris.",
    },
    appTooOld: {
      title: "Šī lietotne jāatjaunina",
      reopen:
        "Serverī {{host}} darbojas jaunāks Novogent, un tam ir atjauninājums. Aizveriet lietotni un atveriet to vēlreiz.",
      install:
        "Serverī {{host}} darbojas jaunāks Novogent nekā tas, ar ko strādā šī lietotne. Instalējiet jaunāko lietotni un atveriet to vēlreiz.",
    },
  },
  signIn: {
    title: "Pierakstīties serverī {{host}}",
    waiting: "Pierakstieties tur un apstipriniet šo kodu. Lietotne pierakstās pati.",
    wrongPassword: "E-pasts vai parole nav pareiza.",
    tooMany: "Par daudz mēģinājumu. Pagaidiet minūti un mēģiniet vēlreiz.",
    denied: "Pierakstīšanās pārlūkā tika noraidīta.",
    expired: "Koda derīgums beidzās, pirms to apstiprināja. Mēģiniet vēlreiz.",
    failed: "Pierakstīties neizdevās. Pārbaudiet savienojumu un mēģiniet vēlreiz.",
  },
  pair: {
    scan: "Skenēt kodu",
    where:
      "Datorā, kurā esat pierakstījušies, atveriet Iestatījumi > Pierakstīšanās un drošība un parādiet kodu.",
    body: "Turpiniet tikai tad, ja tikko skenējāt kodu no sava Novogent.",
    noCamera:
      "Lietotne nedrīkst izmantot kameru. Atļaujiet to tālruņa iestatījumos vai ievadiet adresi.",
    unreachable: "{{host}} neatbildēja. Pārbaudiet, vai tālrunis ir tiešsaistē un var to sasniegt.",
    used: "Šī koda derīgums beidzies vai tas jau izmantots. Parādiet jaunu un skenējiet to.",
    other:
      "Šis kods ir citam kontam serverī {{host}}. Lai šajā tālrunī mainītu kontu, vispirms tur izrakstieties.",
    failed: "Pierakstīties neizdevās. Mēģiniet vēlreiz.",
  },
  lock: {
    title: "Lietotnes slēdzene",
    body: "Kad atgriežaties, lietotne prasa seju, pirksta nospiedumu vai piekļuves kodu, un lietotņu pārslēdzējā tās saturs ir paslēpts.",
    bodyAndroid:
      "Kad atgriežaties, lietotne prasa seju, pirksta nospiedumu vai ekrāna slēdzeni. Lietotņu pārslēdzējā tās saturs ir paslēpts, un ekrānuzņēmumi ir izslēgti.",
    noPasscode: "Vispirms tālruņa iestatījumos iestatiet ekrāna slēdzeni.",
    locked: "Novogent ir aizslēgts",
    unlock: "Atslēgt",
    ask: "Atslēgt Novogent",
  },
  files: {
    from: "No kurienes?",
    library: "Fotoattēli un video",
    camera: "Uzņemt fotoattēlu",
    documents: "Faili",
    paste: "Ielīmēt attēlu",
    noPicture: "Starpliktuvē nav attēla.",
    noCamera: "Lietotne nedrīkst izmantot kameru. Atļaujiet to tālruņa iestatījumos.",
    notRead: "Šo failu neizdevās nolasīt. Mēģiniet vēlreiz.",
    sending: "{{percent}}%",
    share: "Saglabāt vai kopīgot",
    shareNamed: "Saglabāt vai kopīgot: {{name}}",
    openElsewhere: "Atvērt citā lietotnē",
    noApp: "Šajā tālrunī nav lietotnes, kas atver failu {{name}}.",
    refused: "Jūs nedrīkstat atvērt šo failu.",
    options: "Filtrēt un kārtot",
    seek: "Vieta failā {{name}}",
    zoom: "Savelciet ar diviem pirkstiem vai pieskarieties divreiz, lai apskatītu tuvāk.",
  },
  push: {
    blocked:
      "Tālrunis bloķē Novogent paziņojumus. Atļaujiet tos tālruņa iestatījumos un tad ieslēdziet šo.",
    noPush:
      "Šis tālrunis nevarēja reģistrēties paziņojumiem pakalpojumā Google Play. Mēģiniet vēlāk.",
    general: "Jums ir jaunumi. Atveriet Novogent, lai tos redzētu.",
    sending: "Sūta jūsu atbildi",
    failed: "Atbilde netika pieņemta. Atveriet Novogent, lai atbildētu.",
    gone: "Tā, par ko bija šis paziņojums, šeit vairs nav.",
    channel: {
      requests: "Lūgumi un lēmumi",
      messages: "Ziņas",
      calls: "Neatbildētie zvani",
      routines: "Rutīnas",
      company: "Darbs un budžets",
    },
  },
  progress: {
    channel: "Boti darbā",
    stopping: "Aptur",
    failed: "Neizdevās apturēt. Atveriet Novogent",
  },
  board: {
    choose: "Izvēlēties",
  },
  chat: {
    select: "Atlasīt tekstu",
    selectHint: "Turiet nospiestu vārdu un velciet līdz pēdējam, kas vajadzīgs.",
    emojiHint: "Ierakstiet jebkuru emocijzīmi no tastatūras.",
  },
  groups: {
    link: {
      title: "Šis tālrunis nepazīst šo darbvietu",
      body: "Saite pieder serverim {{host}}. Pievienojiet šo darbvietu, pierakstieties tajā un atveriet saiti vēlreiz.",
    },
  },
  cards: {
    frameAsks: "Vai ļaut šai lapai turpināt?",
    frameOpens: "Vai atvērt šo adresi?",
    frameSends: "Vai nosūtīt to Botam?",
    frameYes: "Turpināt",
  },
  company: {
    moveUnder: "Pārcelt zem cita",
    moved: "{{name}} vadītājs tagad ir {{to}}.",
    movedToTop: "{{name}} tagad nevienam nav pakļauts.",
  },
  abilities: {
    toApp: "Atgriežas lietotnē, lai pabeigtu pierakstīšanos pakalpojumā {{service}}.",
    openApp: "Atvērt lietotni",
    shareCode: "Saglabāt vai kopīgot kodu",
    codeName: "kods",
    shareFailed: "Kodu neizdevās kopīgot. Mēģiniet vēlreiz.",
  },
  settings: {
    textSize: "Seko teksta lielumam tālruņa iestatījumos.",
    otherPerson: "Tur pierakstījās kāds cits. Pierakstieties savā vārdā.",
    passkeyInBrowser: "Atver šo darbvietu tālruņa pārlūkā.",
    pairAnother: "Pierakstiet citu tālruni, neievadot adresi vai paroli.",
    sendLink: "Nosūtīt saiti",
    openPhoneSettings: "Atvērt tālruņa iestatījumus",
    notifyAlways:
      "Novogent paziņo, kad Bots pabeidz, gaida jūs vai tam ir jaunumi no rutīnas, arī tad, ja lietotne aizvērta.",
    notifyWhileOpen:
      "Novogent paziņo, kad Bots pabeidz, gaida jūs vai tam ir jaunumi no rutīnas, kamēr lietotne atvērta. Kad tā aizvērta, šeit nekas nepienāk.",
    notifyUnsupported:
      "Šajā tālrunī nav Google Play pakalpojumu, kas piegādā paziņojumus, tāpēc šeit nekas nepienāk.",
    menuHint:
      "Lapu vai grupu pārvietojiet ar tās iespēju pogu. Paslēptās lapas paliek sadaļā „Vairāk”.",
    menuEmpty: "Lapu vēl nav. Pārvietojiet kādu šurp ar tās iespēju pogu.",
    menuAllShown: "Visas lapas ir izvēlnē.",
    moveTo: "Pārvietot uz grupu {{name}}",
    colour: {
      title: "Izvēlēties krāsu",
      use: "Izmantot šo krāsu",
      hue: "Tonis",
      saturation: "Piesātinājums",
      brightness: "Spilgtums",
    },
  },
  voice: {
    micDenied:
      "Lietotne nedrīkst izmantot mikrofonu. Atļaujiet to tālruņa iestatījumos. Joprojām varat rakstīt.",
    paused: "Cita lieta tālrunī paņēma skaņu. Zvans gaida.",
    resume: "Turpināt zvanu",
    speed: "Atskaņošanas ātrums {{speed}}",
    tooLong: "Šis ieraksts ir par garu, lai to atskaņotu šeit. Atveriet to sadaļā „Faili”.",
    gestures:
      "Pieskarieties, lai noklikšķinātu, turiet nospiestu labajam klikšķim un velciet, lai atlasītu. Divi pirksti ritina, savilkšana tālummaina.",
    whole: "Rādīt visu ekrānu",
  },
  apps: {
    saves: "Vai saglabāt šo failu?",
    noMicrophone:
      "Lietotne nedrīkst izmantot mikrofonu. Atļaujiet to tālruņa iestatījumos un mēģiniet vēlreiz.",
  },
  server: {
    workspaceThere:
      "Šī darbvieta atveras tikai servera datorā. Lai to atvērtu šeit, tur iestatījumos iestatiet attālo piekļuvi.",
    copyCode: "Kopēt kodu",
    codeCopied: "Nokopēts",
    sendThere: "Nosūtīt uz citu ierīci",
    leavingPhone:
      "Šis tālrunis zaudēs darbvietu adresē {{address}}. Pēc tam atveriet to šeit adresē {{next}}.",
    leavingPhoneThere:
      "Šis tālrunis zaudēs darbvietu. Pēc tam tā atvērsies tikai servera datorā, adresē http://localhost:{{port}}.",
    elsewhere: "Novogent pārceļas uz jaunu adresi. Pēc brīža atveriet to tur.",
    onlyThere: "Novogent tagad atveras tikai servera datorā. Izmantojiet tur šo adresi.",
    notThereYet: "Jaunajā adresē no šī tālruņa vēl neviens neatbild. Mēģiniet pēc brīža vēlreiz.",
  },
  notFound: {
    title: "Šādas lapas nav",
    home: "Uz sākumu",
  },
};
