import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Ritar fyrir {{company}}",
  notice:
    "Halló, ég er gervigreindaraðstoð fyrirtækisins {{company}} og skrifa niður minnispunkta í þessu símtali fyrir manneskjuna sem bað mig um það. Ég les skjátexta Google og tek hvorki upp hljóð né mynd. Ef þið viljið enga minnispunkta skuluð þið fjarlægja mig úr símtalinu.",
  title: "Fundarpunktar",
  untitled: "Google Meet símtal",
  intro:
    "Sendu {{name}} í Google Meet símtal sem þú byrjar eða er boðið í. Eftir á finnur þú samantekt, ákvarðanir og verkefni hér.",
  loadError: "Ekki tókst að sækja fundina þína.",
  setUp: {
    title: "Gera {{name}} tilbúinn fyrir símtöl",
    body: "{{name}} þarf Google Meet viðbótina fyrir Hermes Agent og eigin vafra. Niðurhalið tekur nokkrar mínútur og kostar ekkert.",
    action: "Setja upp",
    working: "Undirbýr símtöl. Þetta tekur nokkrar mínútur og þú mátt fara af þessari síðu.",
    failed:
      "Uppsetningin kláraðist ekki. Athugaðu að netþjónninn sé tengdur og hafi laust pláss og reyndu aftur.",
    failedStart: "Ekki tókst að ræsa uppsetninguna.",
    owner: "Eigandi þarf að setja þetta upp fyrst. Það tekur einn smell á þessari síðu.",
  },
  unfit: {
    title: "{{name}} getur ekki tekið þátt í símtölum hér",
    body: "Tölvan sem er notuð eða útgáfa Google Meet viðbótarinnar á henni virkar ekki með þessu. Uppfærsla á Novogent gæti lagað það.",
  },
  away: "Tölva Bottans {{name}} svarar ekki núna, svo Bottinn kemst ekki í símtal.",
  noRight:
    "Þú getur lesið punktana þína hér. Til að senda {{name}} í símtal þarftu heimild til að fela Bottanum vinnu.",
  start: {
    title: "Fá punkta úr símtali",
    link: "Google Meet tengill",
    linkHint: "Eitt símtal í einu, til dæmis meet.google.com/abc-defg-hij",
    language: "Tungumál í símtalinu",
    action: "Skrifa punkta",
    failed: "Ekki tókst að senda {{name}} í símtalið. Reyndu aftur.",
    refused: {
      link: "Þetta er ekki tengill á Google Meet símtal. Afritaðu hann úr boðinu eða úr símtalinu sjálfu.",
      busy: "Botti er þegar í símtali fyrir einhvern hér. Aðeins er hægt að skrifa punkta í einu símtali í einu.",
      held: "{{name}} er í hléi eða fjárheimild mánaðarins er uppurin.",
      notReady:
        "{{name}} er ekki enn tilbúinn fyrir símtöl. Skoðaðu þessa síðu aftur eftir augnablik.",
    },
  },
  upcoming: {
    title: "Úr dagatalinu þínu",
    footer: "Símtöl næsta sólarhringinn. Veldu eitt og ýttu svo á „Skrifa punkta“.",
    none: "Ekkert Google Meet símtal næsta sólarhringinn.",
    failed: "Ekki tókst að lesa dagatalið þitt.",
    connect: "Tengja Google-dagatalið þitt",
    connectNote: "Þá velur þú símtal hér í stað þess að líma tengil þess.",
  },
  facts: {
    title: "Áður en þú byrjar",
    notice:
      "{{name}} skrifar fyrst í spjall símtalsins að punktar séu skrifaðir. Ef það tekst ekki fer Bottinn og skrifar enga punkta.",
    enters:
      "Bottinn tekur þátt undir nafni sem segir að hann skrifi punkta og einhver í símtalinu þarf að hleypa honum inn. Eftir {{minutes}} mínútna bið við dyrnar fer hann.",
    server: "Google Meet gæti vísað frá netþjóni í gagnaveri. Þú sérð það hér ef það gerist.",
    source:
      "Punktarnir koma úr skjátextum Google, svo nafn eða tala gæti verið röng. Hvorki hljóð né mynd er tekin upp.",
    kept: "Orð símtalsins eru geymd í {{days}} daga, aðeins fyrir þig. Svo er þeim eytt. Gervigreindarþjónusta Bottans {{name}} les þau einu sinni til að skrifa punktana.",
  },
  list: {
    title: "Símtölin þín",
    footer:
      "Aðeins þú sérð þau. Punktarnir eru geymdir þar til þú eyðir þeim eða Bottanum er eytt fyrir fullt og allt.",
    empty: "Ekkert símtal enn.",
  },
  stage: {
    starting: "Tengist símtalinu",
    waiting: "Bíður eftir að vera hleypt inn",
    joined: "Lætur fólkið í símtalinu vita",
    noting: "Skrifar punkta",
    notingFor_one: "Hefur skrifað punkta í {{count}} mínútu",
    notingFor_other: "Hefur skrifað punkta í {{count}} mínútur",
    writing: "Skrifar samantektina",
    done: "Punktarnir eru tilbúnir",
    failed: "Ekki tókst að skrifa punktana",
    empty: "Enginn talaði, svo það eru engir punktar",
    ended: "Lokið",
  },
  hint: {
    waiting:
      "Hleyptu Bottanum inn úr símtalinu. Nafnið sem hann ber þar segir að hann skrifi punkta.",
    captions: "Skjátextar Google fóru ekki í gang, svo ekkert er skrifað niður enn.",
    language: "Skjátextar Google eru á öðru tungumáli en þú valdir.",
  },
  reason: {
    nobody: "Enginn hleypti {{name}} inn innan {{minutes}} mínútna, svo Bottinn fór.",
    refused:
      "Google Meet eða gestgjafinn vísaði {{name}} frá. Þetta getur gerst þegar tölvan er netþjónn í gagnaveri.",
    notice: "{{name}} gat ekki skrifað í spjall símtalsins og fór því án þess að skrifa punkta.",
    over: "Allir fóru úr símtalinu.",
    left: "{{name}} fór áður en símtalinu lauk.",
    removed: "Einhver fjarlægði {{name}} úr símtalinu.",
    long: "{{name}} fór eftir {{hours}} klukkustundir sem er hámarkstíminn í einu símtali.",
    unfit:
      "Google Meet viðbótin hefur breyst og {{name}} getur ekki lengur kynnt sig. Bottinn tók ekki þátt.",
    failed: "Sambandið við símtalið rofnaði.",
  },
  trouble: {
    held: "{{name}} er í hléi eða fjárheimild mánaðarins er uppurin. Orðin eru geymd, svo þú getur reynt aftur.",
    signedOut:
      "Gervigreindarþjónusta Bottans {{name}} hefur enga innskráningu fyrir þetta. Orðin eru geymd, svo þú getur reynt aftur.",
    model: "Gervigreindarþjónusta Bottans {{name}} gaf ekkert nothæft svar. Reyndu aftur.",
    interrupted: "Tölva Bottans {{name}} svaraði ekki. Reyndu aftur.",
  },
  leave: "Fara núna",
  leaveFailed:
    "{{name}} fékk ekki skilaboðin. Fjarlægðu Bottann handvirkt úr símtalinu ef hann er þar áfram.",
  open: "Opna punktana",
  close: "Loka",
  again: "Skrifa punktana",
  againFailed: "Ekki tókst að byrja að skrifa. Reyndu aftur.",
  loadOne: "Ekki tókst að sækja þetta símtal.",
  gone: "Þetta símtal er ekki lengur hér.",
  summary: "Samantekt",
  decisions: "Ákvarðanir",
  tasks: {
    title: "Verkefni",
    footer:
      "Allir sem vinna á töflunni sjá kort á henni. Á kortinu stendur hver tók verkefnið að sér.",
    nobody: "Enginn var nefndur",
    outside: "{{who}}, ekki á þessu vinnusvæði",
    add: "Bæta við korti",
    added: "Á töflunni",
    all_one: "Bæta við {{count}} korti",
    all_other: "Bæta við {{count}} kortum",
    failed: "Ekki tókst að bæta kortinu við. Reyndu aftur.",
  },
  card: {
    who: "Í umsjón: {{name}}",
    when: "Hvenær: {{when}}",
    from: "Úr punktum símtals: {{title}}",
  },
  words: {
    title: "Það sem var sagt",
    footer:
      "Geymt til {{date}}, aðeins fyrir þig. Öryggisafrit sem var tekið fyrir þann tíma geymir þetta áfram.",
    forget: "Eyða orðunum",
    ask: "Eyða því sem var sagt?",
    body: "Punktarnir verða áfram. Ekki er hægt að skrifa þá aftur eftir þetta.",
    failed: "Ekki tókst að eyða orðunum.",
  },
  delete: {
    action: "Eyða þessu símtali",
    ask: "Eyða þessu símtali?",
    body: "Punktarnir og orðin eyðast fyrir fullt og allt. Kortin sem þú bættir við verða áfram.",
    failed: "Ekki tókst að eyða símtalinu.",
    done: "Símtali eytt",
  },
};
