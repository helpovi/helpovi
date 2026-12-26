import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Piezīmes ({{company}})",
  notice:
    "Sveiki! Es esmu uzņēmuma {{company}} MI asistents un šajā zvanā veicu piezīmes cilvēkam, kurš to man lūdza. Es lasu Google subtitrus un neierakstu ne skaņu, ne video. Ja nevēlaties, lai tiktu veiktas piezīmes, izņemiet mani no zvana.",
  title: "Sapulču piezīmes",
  untitled: "Google Meet zvans",
  intro:
    "Nosūtiet Botu {{name}} uz Google Meet zvanu, ko sākat vai kurā esat uzaicināti. Pēc tam šeit būs kopsavilkums, lēmumi un uzdevumi.",
  loadError: "Neizdevās ielādēt jūsu sapulces.",
  setUp: {
    title: "Sagatavot Botu {{name}} zvaniem",
    body: "Botam {{name}} vajag Hermes Agent Google Meet spraudni un savu pārlūku. Lejupielāde aizņem dažas minūtes un neko nemaksā.",
    action: "Iestatīt",
    working: "Sagatavojas zvaniem. Tas aizņem dažas minūtes, un šo lapu varat atstāt.",
    failed:
      "Iestatīšana netika pabeigta. Pārbaudiet, vai serverim ir savienojums un brīva vieta, un mēģiniet vēlreiz.",
    failedStart: "Neizdevās sākt iestatīšanu.",
    owner: "Vispirms to jāiestata īpašniekam. Tas ir viens spiediens šajā lapā.",
  },
  unfit: {
    title: "{{name}} šeit nevar pievienoties zvaniem",
    body: "Tā dators vai Google Meet spraudņa versija tajā ar to nedarbojas. Novogent atjauninājums to var atgriezt.",
  },
  away: "Dators, kurā strādā {{name}}, pašlaik neatbild, tāpēc Bots nevar pievienoties zvanam.",
  noRight:
    "Šeit varat lasīt savas piezīmes. Lai sūtītu Botu {{name}} uz zvanu, vajag tiesības uzticēt tam darbu.",
  start: {
    title: "Veikt piezīmes zvanā",
    link: "Google Meet saite",
    linkHint: "Pa vienam zvanam, piemēram, meet.google.com/abc-defg-hij",
    language: "Valoda, kurā runā zvanā",
    action: "Veikt piezīmes",
    failed: "Neizdevās nosūtīt Botu {{name}} uz zvanu. Mēģiniet vēlreiz.",
    refused: {
      link: "Tā nav Google Meet zvana saite. Nokopējiet to no uzaicinājuma vai no paša zvana.",
      busy: "Kāds Bots šeit jau ir zvanā. Piezīmes var veikt tikai vienā zvanā reizē.",
      held: "{{name}} ir pauzē vai arī mēneša budžets ir iztērēts.",
      notReady: "{{name}} vēl nevar pievienoties zvaniem. Pēc brīža apskatiet šo lapu vēlreiz.",
    },
  },
  upcoming: {
    title: "No jūsu kalendāra",
    footer: "Zvani nākamajās 24 stundās. Izvēlieties vienu un nospiediet „Veikt piezīmes”.",
    none: "Nākamajās 24 stundās Google Meet zvanu nav.",
    failed: "Neizdevās nolasīt jūsu kalendāru.",
    connect: "Savienot Google kalendāru",
    connectNote: "Tad zvanu varēsiet izvēlēties šeit, neielīmējot saiti.",
  },
  facts: {
    title: "Pirms sākšanas",
    notice:
      "{{name}} vispirms zvana čatā uzraksta, ka veic piezīmes. Ja tas neizdodas, Bots aiziet un piezīmes neveic.",
    enters:
      "Bots pievienojas ar vārdu, kas pasaka, ka tas veic piezīmes, un kādam zvanā tas jāielaiž. Pēc {{minutes}} minūtēm pie durvīm tas aiziet.",
    server: "Google Meet var neielaist serveri no datu centra. Ja tā notiks, to redzēsiet šeit.",
    source:
      "Piezīmes rodas no Google subtitriem, tāpēc vārds vai skaitlis var būt nepareizs. Skaņa un video netiek ierakstīti.",
    kept: "Zvana vārdus glabā {{days}} dienas, tikai jums, un pēc tam izdzēš. Bota {{name}} MI pakalpojums tos izlasa vienu reizi, lai uzrakstītu piezīmes.",
  },
  list: {
    title: "Jūsu zvani",
    footer:
      "Tos redzat tikai jūs. Piezīmes paliek, līdz tās izdzēšat vai Bots tiek neatgriezeniski izdzēsts.",
    empty: "Zvanu vēl nav.",
  },
  stage: {
    starting: "Pievienojas zvanam",
    waiting: "Gaida, kad ielaidīs",
    joined: "Informē zvana dalībniekus",
    noting: "Veic piezīmes",
    notingFor_zero: "Veic piezīmes {{count}} minūtes",
    notingFor_one: "Veic piezīmes {{count}} minūti",
    notingFor_other: "Veic piezīmes {{count}} minūtes",
    writing: "Raksta piezīmes",
    done: "Piezīmes gatavas",
    failed: "Piezīmes netika uzrakstītas",
    empty: "Neviens nerunāja, tāpēc piezīmju nav",
    ended: "Beidzies",
  },
  hint: {
    waiting: "Ielaidiet to no zvana. Tā vārds tur pasaka, ka tas veic piezīmes.",
    captions: "Google subtitri neieslēdzās, tāpēc vēl nekas netiek pierakstīts.",
    language: "Google subtitri paliek citā valodā, nevis izvēlētajā.",
  },
  reason: {
    nobody: "Neviens neielaida Botu {{name}} {{minutes}} minūšu laikā, tāpēc tas aizgāja.",
    refused:
      "Google Meet vai rīkotājs neielaida Botu {{name}}. Tā var notikt, ja tā dators ir serveris datu centrā.",
    notice: "{{name}} nevarēja rakstīt zvana čatā, tāpēc aizgāja un piezīmes neveica.",
    over: "Visi pameta zvanu.",
    left: "{{name}} aizgāja pirms zvana beigām.",
    removed: "Kāds izņēma Botu {{name}} no zvana.",
    long: "{{name}} aizgāja, sasniedzot garāko laiku zvanā: {{hours}} h.",
    unfit:
      "Google Meet spraudnis ir mainījies, un {{name}} vairs nevar par sevi paziņot. Bots nepievienojās.",
    failed: "Savienojums ar zvanu pārtrūka.",
  },
  trouble: {
    held: "{{name}} ir pauzē vai arī mēneša budžets ir iztērēts. Vārdi ir saglabāti, tāpēc varat mēģināt vēlreiz.",
    signedOut:
      "Bota {{name}} MI pakalpojumā tam nav pierakstīšanās. Vārdi ir saglabāti, tāpēc varat mēģināt vēlreiz.",
    model: "Bota {{name}} MI pakalpojums nedeva izmantojamu atbildi. Mēģiniet vēlreiz.",
    interrupted: "Dators, kurā strādā {{name}}, neatbildēja. Mēģiniet vēlreiz.",
  },
  leave: "Aiziet tagad",
  leaveFailed: "{{name}} nesaņēma ziņu. Ja tas paliek zvanā, izņemiet to paši.",
  open: "Atvērt piezīmes",
  close: "Aizvērt",
  again: "Uzrakstīt piezīmes",
  againFailed: "Neizdevās sākt rakstīt. Mēģiniet vēlreiz.",
  loadOne: "Neizdevās ielādēt šo zvanu.",
  gone: "Šī zvana šeit vairs nav.",
  summary: "Kopsavilkums",
  decisions: "Lēmumi",
  tasks: {
    title: "Uzdevumi",
    footer: "Kartīti uz dēļa redz visi, kas tur strādā. Tajā rakstīts, kurš uzdevumu uzņēmās.",
    nobody: "Neviens netika nosaukts",
    outside: "{{who}}, nav šajā darbvietā",
    add: "Pievienot kartīti",
    added: "Uz dēļa",
    all_zero: "Pievienot {{count}} kartīšu",
    all_one: "Pievienot {{count}} kartīti",
    all_other: "Pievienot {{count}} kartītes",
    failed: "Neizdevās pievienot kartīti. Mēģiniet vēlreiz.",
  },
  card: {
    who: "Uzņēmās {{name}}",
    when: "Kad: {{when}}",
    from: "No zvana piezīmēm: {{title}}",
  },
  words: {
    title: "Kas tika teikts",
    footer:
      "Glabā līdz {{date}}, tikai jums. Pirms tam izveidota rezerves kopija tos joprojām satur.",
    forget: "Dzēst teikto",
    ask: "Vai dzēst teikto?",
    body: "Piezīmes paliek. Pēc tam tās vairs nevarēs uzrakstīt no jauna.",
    failed: "Neizdevās dzēst teikto.",
  },
  delete: {
    action: "Dzēst šo zvanu",
    ask: "Vai dzēst šo zvanu?",
    body: "Piezīmes un vārdi pazūd neatgriezeniski. Pievienotās kartītes paliek.",
    failed: "Neizdevās dzēst zvanu.",
    done: "Zvans izdzēsts",
  },
};
