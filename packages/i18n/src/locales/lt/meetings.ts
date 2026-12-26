import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Užrašai ({{company}})",
  notice:
    "Sveiki, aš esu {{company}} DI asistentas ir šiame skambutyje užsirašinėju žmogui, kuris manęs to paprašė. Skaitau „Google“ subtitrus, garso ir vaizdo neįrašinėju. Jei nenorite, kad būtų užsirašoma, pašalinkite mane iš skambučio.",
  title: "Susitikimų užrašai",
  untitled: "„Google Meet“ skambutis",
  intro:
    "Nusiųskite Botą {{name}} į „Google Meet“ skambutį, kurį pradedate arba į kurį esate pakviesti. Po to čia rasite santrauką, sprendimus ir užduotis.",
  loadError: "Nepavyko įkelti jūsų susitikimų.",
  setUp: {
    title: "Paruošti Botą {{name}} skambučiams",
    body: "Botui {{name}} reikia „Google Meet“ priedo, skirto „Hermes Agent“, ir atskiros naršyklės. Atsisiuntimas trunka kelias minutes ir nieko nekainuoja.",
    action: "Įdiegti",
    working: "Ruošiamasi skambučiams. Tai trunka kelias minutes, ir galite išeiti iš šio puslapio.",
    failed:
      "Diegimas nebaigtas. Patikrinkite serverio ryšį ir laisvą vietą, tada bandykite dar kartą.",
    failedStart: "Nepavyko pradėti diegimo.",
    owner: "Pirma tai turi įdiegti savininkas. Šiame puslapyje pakanka vieno paspaudimo.",
  },
  unfit: {
    title: "Botas {{name}} čia negali jungtis į skambučius",
    body: "Jo kompiuteris arba jame esanti „Google Meet“ priedo versija tam netinka. „Novogent“ atnaujinimas gali tai sugrąžinti.",
  },
  away: "Boto {{name}} kompiuteris šiuo metu neatsako, todėl jis negali prisijungti prie skambučio.",
  noRight:
    "Savo užrašus čia galite skaityti. Norint siųsti Botą {{name}} į skambutį, reikia teisės skirti jam darbo.",
  start: {
    title: "Užsirašinėti skambutyje",
    link: "„Google Meet“ nuoroda",
    linkHint: "Po vieną skambutį, pvz., meet.google.com/abc-defg-hij",
    language: "Skambučio kalba",
    action: "Užsirašinėti",
    failed: "Nepavyko nusiųsti Boto {{name}} į skambutį. Bandykite dar kartą.",
    refused: {
      link: "Tai ne „Google Meet“ skambučio nuoroda. Nukopijuokite ją iš kvietimo arba iš paties skambučio.",
      busy: "Kažkuris Botas jau dalyvauja skambutyje, į kurį jį kažkas čia nusiuntė. Vienu metu užsirašoma tik viename skambutyje.",
      held: "Botas {{name}} pristabdytas arba šio mėnesio biudžetas išnaudotas.",
      notReady:
        "Botas {{name}} dar neparuoštas skambučiams. Netrukus pažiūrėkite į šį puslapį dar kartą.",
    },
  },
  upcoming: {
    title: "Iš jūsų kalendoriaus",
    footer:
      "Skambučiai per artimiausias 24 valandas. Pasirinkite vieną ir paspauskite „Užsirašinėti“.",
    none: "Per artimiausias 24 valandas „Google Meet“ skambučių nėra.",
    failed: "Nepavyko perskaityti jūsų kalendoriaus.",
    connect: "Prijungti „Google“ kalendorių",
    connectNote: "Tada skambutį pasirinksite čia, o ne įklijuosite nuorodą.",
  },
  facts: {
    title: "Prieš pradedant",
    notice:
      "{{name}} pirmiausia parašo skambučio pokalbyje, kad užsirašinėja. Jei negali, išeina ir nieko neužsirašo.",
    enters:
      "Jis jungiasi vardu, iš kurio matyti, kad užsirašinėja, ir kas nors skambutyje turi jį įleisti. Palaukęs prie durų {{minutes}} min., išeina.",
    server:
      "„Google Meet“ gali neįleisti duomenų centre esančio serverio. Jei taip nutiks, matysite čia.",
    source:
      "Užrašai daromi iš pačios „Google“ subtitrų, todėl vardas ar skaičius gali būti klaidingas. Garsas ir vaizdas neįrašomi.",
    kept: "Skambutyje pasakyti žodžiai saugomi {{days}} dienų tik jums, tada ištrinami. Boto {{name}} DI paslauga perskaito juos vieną kartą, kad parašytų užrašus.",
  },
  list: {
    title: "Jūsų skambučiai",
    footer:
      "Juos matote tik jūs. Užrašai lieka, kol juos ištrinate arba kol Botas ištrinamas visam laikui.",
    empty: "Skambučių dar nėra.",
  },
  stage: {
    starting: "Jungiasi į skambutį",
    waiting: "Laukia, kol įleis",
    joined: "Praneša skambučio dalyviams",
    noting: "Užsirašinėja",
    notingFor_one: "Užsirašinėja {{count}} minutę",
    notingFor_few: "Užsirašinėja {{count}} minutes",
    notingFor_many: "Užsirašinėja {{count}} minutės",
    notingFor_other: "Užsirašinėja {{count}} minučių",
    writing: "Rašomi užrašai",
    done: "Užrašai paruošti",
    failed: "Užrašai neparašyti",
    empty: "Niekas nekalbėjo, todėl užrašų nėra",
    ended: "Baigta",
  },
  hint: {
    waiting: "Įleiskite jį iš skambučio. Jo vardas ten sako, kad jis užsirašinėja.",
    captions: "„Google“ subtitrai neįsijungė, todėl kol kas niekas neužrašoma.",
    language: "„Google“ subtitrai lieka kita kalba, nei pasirinkote.",
  },
  reason: {
    nobody: "Per {{minutes}} min. niekas neįleido Boto {{name}}, todėl jis išėjo.",
    refused:
      "„Google Meet“ arba rengėjas neįsileido Boto {{name}}. Taip gali nutikti, kai jo kompiuteris yra serveris duomenų centre.",
    notice: "{{name}} negalėjo parašyti skambučio pokalbyje, todėl išėjo nieko neužsirašęs.",
    over: "Visi paliko skambutį.",
    left: "{{name}} išėjo, skambučiui dar nesibaigus.",
    removed: "Kažkas pašalino Botą {{name}} iš skambučio.",
    long: "{{name}} išėjo po {{hours}} val. Ilgiau skambutyje jis nebūna.",
    unfit:
      "„Google Meet“ priedas pasikeitė, ir {{name}} nebegali apie save pranešti. Į skambutį jis neprisijungė.",
    failed: "Ryšys su skambučiu nutrūko.",
  },
  trouble: {
    held: "Botas {{name}} pristabdytas arba šio mėnesio biudžetas išnaudotas. Žodžiai išsaugoti, todėl galite bandyti dar kartą.",
    signedOut:
      "Boto {{name}} DI paslauga tam neprisijungusi. Žodžiai išsaugoti, todėl galite bandyti dar kartą.",
    model: "Boto {{name}} DI paslauga nepateikė tinkamo atsakymo. Bandykite dar kartą.",
    interrupted: "Boto {{name}} kompiuteris neatsakė. Bandykite dar kartą.",
  },
  leave: "Išeiti dabar",
  leaveFailed: "{{name}} negavo nurodymo. Jei jis lieka, pašalinkite jį iš skambučio patys.",
  open: "Atidaryti užrašus",
  close: "Uždaryti",
  again: "Parašyti užrašus",
  againFailed: "Nepavyko pradėti rašyti. Bandykite dar kartą.",
  loadOne: "Nepavyko įkelti šio skambučio.",
  gone: "Šio skambučio čia nebėra.",
  summary: "Santrauka",
  decisions: "Sprendimai",
  tasks: {
    title: "Užduotys",
    footer: "Kortelę lentoje mato visi, kas ten dirba. Joje parašyta, kas ėmėsi užduoties.",
    nobody: "Niekas nebuvo įvardytas",
    outside: "{{who}}, ne šioje darbo erdvėje",
    add: "Pridėti kortelę",
    added: "Lentoje",
    all_one: "Pridėti {{count}} kortelę",
    all_few: "Pridėti {{count}} korteles",
    all_many: "Pridėti {{count}} kortelės",
    all_other: "Pridėti {{count}} kortelių",
    failed: "Nepavyko pridėti kortelės. Bandykite dar kartą.",
  },
  card: {
    who: "Ėmėsi: {{name}}",
    when: "Kada: {{when}}",
    from: "Iš skambučio užrašų: {{title}}",
  },
  words: {
    title: "Kas buvo pasakyta",
    footer: "Saugoma iki {{date}} tik jums. Anksčiau sukurtoje atsarginėje kopijoje tai išlieka.",
    forget: "Ištrinti žodžius",
    ask: "Ištrinti, kas buvo pasakyta?",
    body: "Užrašai lieka. Po to jų iš naujo parašyti nebebus galima.",
    failed: "Nepavyko ištrinti žodžių.",
  },
  delete: {
    action: "Ištrinti šį skambutį",
    ask: "Ištrinti šį skambutį?",
    body: "Jo užrašai ir žodžiai dingsta visam laikui. Jūsų pridėtos kortelės lieka.",
    failed: "Nepavyko ištrinti skambučio.",
    done: "Skambutis ištrintas",
  },
};
