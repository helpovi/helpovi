import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Madokezo kwa ajili ya {{company}}",
  notice:
    "Hujambo, mimi ni msaidizi wa akili bandia wa {{company}} na ninaandika madokezo kwenye mkutano huu kwa ajili ya mtu aliyeniomba. Ninasoma manukuu ya Google na sirekodi sauti wala video. Kama hutaki madokezo yaandikwe, niondoe kwenye mkutano.",
  title: "Madokezo ya mkutano",
  untitled: "Mkutano wa Google Meet",
  intro:
    "Mtume {{name}} kwenye mkutano wa Google Meet unaouanzisha au uliolikwa. Baadaye utakuta hapa muhtasari, maamuzi na kazi.",
  loadError: "Imeshindwa kupakia mikutano yako.",
  setUp: {
    title: "Mwandae {{name}} kwa mikutano",
    body: "{{name}} anahitaji programu ya nyongeza ya Google Meet ya Hermes Agent na kivinjari chake mwenyewe. Upakuaji huchukua dakika chache na haugharimu chochote.",
    action: "Andaa",
    working:
      "Anaandaliwa kwa mikutano. Hii huchukua dakika chache, na unaweza kuondoka kwenye ukurasa huu.",
    failed: "Maandalizi hayakukamilika. Hakikisha seva ina intaneti na nafasi, kisha ujaribu tena.",
    failedStart: "Imeshindwa kuanza maandalizi.",
    owner: "Mmiliki lazima aandae hii kwanza. Ni kubonyeza mara moja tu kwenye ukurasa huu.",
  },
  unfit: {
    title: "{{name}} hawezi kujiunga na mikutano hapa",
    body: "Kompyuta yake, au toleo la programu ya nyongeza ya Google Meet iliyo humo, haifanyi kazi na hii. Sasisho la Novogent linaweza kuirudisha.",
  },
  away: "Kompyuta ya {{name}} haijibu sasa hivi, kwa hiyo hawezi kujiunga na mkutano.",
  noRight:
    "Unaweza kusoma madokezo yako hapa. Ili kumtuma {{name}} kwenye mkutano, unahitaji haki ya kumpa kazi.",
  start: {
    title: "Andikiwa madokezo ya mkutano",
    link: "Kiungo cha Google Meet",
    linkHint: "Mkutano mmoja kwa wakati, kama meet.google.com/abc-defg-hij",
    language: "Lugha inayozungumzwa kwenye mkutano",
    action: "Andika madokezo",
    failed: "Imeshindwa kumtuma {{name}} kwenye mkutano. Jaribu tena.",
    refused: {
      link: "Hiki si kiungo cha mkutano wa Google Meet. Kinakili kutoka kwenye mwaliko au kwenye mkutano wenyewe.",
      busy: "Tayari kuna Bot kwenye mkutano kwa ajili ya mtu mwingine hapa. Ni mkutano mmoja tu kwa wakati unaoandikiwa madokezo.",
      held: "{{name}} amesitishwa, au bajeti yake ya mwezi imekwisha.",
      notReady:
        "{{name}} bado hayuko tayari kwa mikutano. Angalia ukurasa huu tena baada ya muda mfupi.",
    },
  },
  upcoming: {
    title: "Kutoka kwenye kalenda yako",
    footer: "Mikutano ya saa 24 zijazo. Chagua mmoja, kisha ubonyeze “Andika madokezo”.",
    none: "Hakuna mkutano wa Google Meet katika saa 24 zijazo.",
    failed: "Imeshindwa kusoma kalenda yako.",
    connect: "Unganisha Google Calendar yako",
    connectNote: "Kisha utachagua mkutano hapa badala ya kubandika kiungo chake.",
  },
  facts: {
    title: "Kabla ya kuanza",
    notice:
      "{{name}} huandika kwanza kwenye gumzo la mkutano kwamba anaandika madokezo. Akishindwa, huondoka bila kuandika yoyote.",
    enters:
      "Hujiunga kwa jina linalosema kwamba anaandika madokezo, na mtu aliye kwenye mkutano lazima amruhusu kuingia. Akisubiri mlangoni kwa dakika {{minutes}} huondoka.",
    server:
      "Google Meet inaweza kukataa seva iliyo kwenye kituo cha data. Hilo likitokea utaliona hapa.",
    source:
      "Madokezo hutoka kwenye manukuu ya Google yenyewe, kwa hiyo jina au namba inaweza kuwa si sahihi. Hakuna sauti wala video inayorekodiwa.",
    kept: "Maneno ya mkutano huhifadhiwa kwa siku {{days}}, kwa ajili yako tu, kisha hufutwa. Huduma ya akili bandia ya {{name}} huyasoma mara moja ili kuandika madokezo.",
  },
  list: {
    title: "Mikutano yako",
    footer: "Ni wewe tu unayeiona. Madokezo hubaki hadi uyafute au Bot afutwe kabisa.",
    empty: "Bado hakuna mkutano.",
  },
  stage: {
    starting: "Anajiunga na mkutano",
    waiting: "Anasubiri kuruhusiwa kuingia",
    joined: "Anawaarifu walio kwenye mkutano",
    noting: "Anaandika madokezo",
    notingFor_one: "Ameandika madokezo kwa dakika {{count}}",
    notingFor_other: "Ameandika madokezo kwa dakika {{count}}",
    writing: "Anatayarisha madokezo",
    done: "Madokezo yako tayari",
    failed: "Madokezo hayakuandikwa",
    empty: "Hakuna aliyezungumza, kwa hiyo hakuna madokezo",
    ended: "Umeisha",
  },
  hint: {
    waiting:
      "Mruhusu kuingia kutoka kwenye mkutano. Jina lake humo linasema kwamba anaandika madokezo.",
    captions: "Manukuu ya Google hayakuwaka, kwa hiyo bado hakuna kilichoandikwa.",
    language: "Manukuu ya Google yanabaki kwa lugha tofauti na uliyochagua.",
  },
  reason: {
    nobody: "Hakuna aliyemruhusu {{name}} kuingia ndani ya dakika {{minutes}}, kwa hiyo aliondoka.",
    refused:
      "Google Meet au mwenyeji alimkataa {{name}}. Hili linaweza kutokea kompyuta yake ikiwa ni seva iliyo kwenye kituo cha data.",
    notice:
      "{{name}} alishindwa kuandika kwenye gumzo la mkutano, kwa hiyo aliondoka bila kuandika madokezo.",
    over: "Kila mtu aliondoka kwenye mkutano.",
    left: "{{name}} aliondoka kabla mkutano haujaisha.",
    removed: "Mtu fulani alimwondoa {{name}} kwenye mkutano.",
    long: "{{name}} aliondoka baada ya saa {{hours}}, muda mrefu zaidi anaokaa kwenye mkutano.",
    unfit:
      "Programu ya nyongeza ya Google Meet imebadilika, na {{name}} hawezi tena kujitambulisha. Hakujiunga.",
    failed: "Muunganisho na mkutano ulipotea.",
  },
  trouble: {
    held: "{{name}} amesitishwa, au bajeti yake ya mwezi imekwisha. Maneno yamehifadhiwa, kwa hiyo unaweza kujaribu tena.",
    signedOut:
      "Hujaingia kwenye huduma ya akili bandia ya {{name}} kwa ajili ya hili. Maneno yamehifadhiwa, kwa hiyo unaweza kujaribu tena.",
    model: "Huduma ya akili bandia ya {{name}} haikutoa jibu linaloweza kutumika. Jaribu tena.",
    interrupted: "Kompyuta ya {{name}} haikujibu. Jaribu tena.",
  },
  leave: "Ondoka sasa",
  leaveFailed: "{{name}} hakupata ujumbe. Mwondoe kwenye mkutano mwenyewe akibaki.",
  open: "Fungua madokezo",
  close: "Funga",
  again: "Andika madokezo",
  againFailed: "Imeshindwa kuanza kuandika. Jaribu tena.",
  loadOne: "Imeshindwa kupakia mkutano huu.",
  gone: "Mkutano huu haupo tena hapa.",
  summary: "Muhtasari",
  decisions: "Maamuzi",
  tasks: {
    title: "Kazi",
    footer: "Kadi kwenye ubao huonekana na kila anayefanya kazi hapo. Husema nani aliichukua kazi.",
    nobody: "Hakuna aliyetajwa",
    outside: "{{who}}, hayupo kwenye eneo hili la kazi",
    add: "Ongeza kadi",
    added: "Iko kwenye ubao",
    all_one: "Ongeza kadi {{count}}",
    all_other: "Ongeza kadi {{count}}",
    failed: "Imeshindwa kuongeza kadi. Jaribu tena.",
  },
  card: {
    who: "Imechukuliwa na {{name}}",
    when: "Wakati: {{when}}",
    from: "Kutoka kwenye madokezo ya mkutano: {{title}}",
  },
  words: {
    title: "Kilichosemwa",
    footer:
      "Yamehifadhiwa hadi {{date}} kwa ajili yako tu. Nakala rudufu iliyotengenezwa kabla ya hapo bado itakuwa nayo.",
    forget: "Futa maneno",
    ask: "Ungependa kufuta kilichosemwa?",
    body: "Madokezo yatabaki. Hayawezi kuandikwa upya baada ya hapa.",
    failed: "Imeshindwa kufuta maneno.",
  },
  delete: {
    action: "Futa mkutano huu",
    ask: "Ungependa kufuta mkutano huu?",
    body: "Madokezo na maneno yake yatafutwa kabisa. Kadi ulizoongeza zitabaki.",
    failed: "Imeshindwa kufuta mkutano.",
    done: "Mkutano umefutwa",
  },
};
