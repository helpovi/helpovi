import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "El. pašto adresas",
  open: "Boto {{name}} el. pašto adresas",
  none: "Dar nėra",
  intro:
    "Persiųskite laišką Botui {{name}}, viršuje parašykite, ko norite, ir atsakymas grįš į tą pačią giją tik jums. Darbą rasite ir programėlėje.",
  loadError: "Nepavyko įkelti el. pašto adreso.",
  notSetUp: {
    title: "Botas {{name}} dar neturi el. pašto adreso",
    body: "Savininkas gali jį nustatyti su jūsų turima pašto dėžute.",
  },
  address: {
    copy: "Kopijuoti adresą",
    copied: "Nukopijuota",
    contact: "Išsaugoti kontaktuose",
    looked: "Tikrinta {{when}}",
    soon: "Pašto dėžutė patikrinama per minutę.",
    behind: "Pašto dėžutė: {{mailbox}}",
  },
  mine: {
    counts: "Darbą pradeda laiškai, kuriuos siunčiate iš šių adresų: {{addresses}}",
    none: "Nė vienas jūsų laiškas dar nepradeda darbo. Pirma patvirtinkite adresą, iš kurio rašote.",
    open: "Jūsų el. pašto adresai",
  },
  trouble: {
    signIn: "Pašto dėžutė nebepriima slaptažodžio. Laiškai laukia ten, kol įvesite naują.",
    unreachable: "Šiuo metu pašto dėžutės pasiekti nepavyksta. Laiškai laukia ten.",
    channel:
      "Šis Botas dabar atsako į el. paštą kaip žinučių programėlėje. Išjunkite ten „El. paštas“ arba pašalinkite šį adresą.",
    missing: "Prisijungimo prie pašto dėžutės duomenų nebėra. Nustatykite adresą iš naujo.",
  },
  setUp: {
    title: "Naudoti turimą pašto dėžutę",
    change: "Pakeisti pašto dėžutę",
    note: "Paimkite tokią, kuri priklauso šiam Botui, pvz., naują, atidarytą jam. {{name}} skaito tik naujus jo adresu atėjusius laiškus, o kitų neliečia.",
    mailbox: "Pašto dėžutė",
    mailboxHint: "Adresas, kuriuo prie jos jungiatės",
    invalid: "Įrašykite visą adresą, pvz., ada@imone.lt.",
    password: "Jos slaptažodis",
    passwordHint:
      "„Gmail“, „iCloud“, „Yahoo“ ir daugelis paslaugų su dviejų žingsnių prisijungimu čia reikalauja programėlės slaptažodžio. Jį susikuriate pašto dėžutės saugumo nustatymuose.",
    imap: "Gaunamo pašto serveris (IMAP)",
    smtp: "Siunčiamo pašto serveris (SMTP)",
    serverHint: "Jūsų pašto paslauga abu nurodo pagalbos puslapiuose.",
    other: "Žmonės rašo kitu adresu",
    otherHint:
      "Tik kai tam adresui skirtas paštas ateina į šią dėžutę, pvz., persiuntimo adresas jūsų domene. Kitaip palikite tuščią.",
    submit: "Nustatyti",
    working: "Jungiamasi prie pašto dėžutės. Tai gali trukti minutę.",
    done: "Botas {{name}} dabar turi el. pašto adresą.",
    failed: "Nustatyti nepavyko. Bandykite dar kartą.",
  },
  refused: {
    signIn: "Pašto dėžutė nepriėmė šio adreso ir slaptažodžio.",
    unreachable: "Pašto serveris neatsakė. Patikrinkite abiejų serverių pavadinimus.",
    channel:
      "Kažkuris Botas jau atsako į šią dėžutę kaip žinučių programėlėje. Pirma ten išjunkite „El. paštas“.",
    missing: "Nepavyko išsaugoti prisijungimo duomenų. Bandykite dar kartą.",
    receiver:
      "Ši dėžutė dar nerodo, kas iš tikrųjų išsiuntė laišką, todėl sukčius galėtų duoti Botui darbą. Nusiųskite jai bent tris laiškus iš dviejų skirtingų pašto paslaugų ir bandykite dar kartą. Jei taip ir lieka, paimkite kitos paslaugos dėžutę.",
    taken: "Šį paštą jau gauna kitas Botas. Pasirinkite kitą adresą.",
  },
  turnOff: {
    action: "Pašalinti adresą",
    title: "Pašalinti adresą?",
    body: "{{name}} nebeskaitys ir neatsakys į laiškus, o pašto dėžutės slaptažodis iš čia pašalinamas. Laiškai lieka dėžutėje.",
    confirm: "Pašalinti",
    done: "Adresas pašalintas.",
    failed: "Pašalinti nepavyko. Bandykite dar kartą.",
  },
  others: {
    title: "Kitų laiškai",
    note: "Šis paštas nieko nepradėjo ir niekas negavo atsakymo. Jis rodomas 30 dienų.",
    empty: "Kitų laiškų neatėjo.",
    loadError: "Nepavyko įkelti kitų laiškų.",
    noSubject: "Be temos",
    reason: {
      unknown: "Šio adreso čia niekas nepatvirtino",
      automated: "Išsiuntė mašina, pvz., atsakymas apie atostogas",
      unproven: "Siuntėjo patikrinti nepavyko",
      rights: "Šis žmogus negali skirti Botui darbo",
      large: "Didesnis nei {{size}} MB",
      many_one: "Iš šio žmogaus per valandą atėjo daugiau nei {{count}} laiškas",
      many_few: "Iš šio žmogaus per valandą atėjo daugiau nei {{count}} laiškai",
      many_many: "Iš šio žmogaus per valandą atėjo daugiau nei {{count}} laiško",
      many_other: "Iš šio žmogaus per valandą atėjo daugiau nei {{count}} laiškų",
    },
    add: "Pridėti siuntėją",
    addTitle: "Kieno tai adresas?",
    addNote:
      "Adresu {{address}} išsiunčiamas laiškas su nuoroda. Kai tas žmogus, prisijungęs, ją čia atidaro, iš ten siunčiami laiškai pradeda darbą. Šis laiškas neapdorojamas, todėl paprašykite jo atsiųsti dar kartą.",
    person: "Žmogus",
    choose: "Pasirinkite žmogų",
    send: "Siųsti nuorodą",
    sent: "Nuoroda išsiųsta adresu {{address}}.",
    delete: "Ištrinti",
    deleteLabel: "Ištrinti laišką „{{subject}}“",
    deleted: "Perkelta į dėžutės šiukšlinę.",
    onlyHere: "Pašalinta iš šio sąrašo. Pats laiškas tebėra dėžutėje.",
    deleteFailed: "Ištrinti nepavyko. Bandykite dar kartą.",
  },
  my: {
    title: "Jūsų el. pašto adresai",
    row: "Laiškai, siunčiami Botui iš vieno iš šių adresų, pradeda darbą",
    intro:
      "Botas, turintis el. pašto adresą, dirba su tuo, ką jam persiunčiate. Laišką jūsų jis laiko tik tada, kai šis ateina iš čia patvirtinto adreso. Tada jo žodžiai lieka jūsų pokalbyje, o siuntėjas ir tema saugomi 90 dienų, kad kitas tos pačios gijos laiškas patektų ten pat.",
    loadError: "Nepavyko įkelti jūsų adresų.",
    empty: "Dar nepatvirtinote jokio adreso.",
    confirmed: "Patvirtintas",
    waiting: "Laukiama, kol atidarysite nuorodą",
    remove: "Pašalinti",
    removeLabel: "Pašalinti adresą {{address}}",
    removed: "Adresas {{address}} nebepradeda darbo.",
    removeFailed: "Pašalinti nepavyko. Bandykite dar kartą.",
    label: "Pridėti adresą",
    hint: "Gausite laišką su parą galiojančia nuoroda.",
    add: "Siųsti nuorodą",
    sent: "Nuoroda išsiųsta adresu {{address}}.",
    again: "Siųsti dar kartą",
    confirmTitle: "Patvirtinkite savo adresą",
    confirmBody:
      "Laiškai iš adreso, kuriuo išsiųsta ši nuoroda, jūsų vardu pradės darbą. Patvirtinkite tik tada, jei šios nuorodos prašėte arba ją jums atsiuntė savininkas.",
    confirm: "Patvirtinti",
    done: "Laiškai iš {{address}} dabar pradeda darbą.",
    expired:
      "Ši nuoroda per sena, jau panaudota arba išsiųsta kito žmogaus paskyrai. Žemiau paprašykite naujos.",
    confirmFailed: "Patvirtinti nepavyko. Bandykite dar kartą.",
  },
  link: {
    noMailbox:
      "Nė vienas Botas, kuriam galite rašyti, dar neturi el. pašto adreso, todėl nuorodos išsiųsti nėra kam.",
    tooMany: "Kol kas per daug adresų ar nuorodų. Pabandykite po valandos arba vieną pašalinkite.",
    taken: "Šis adresas jau patvirtintas kitai paskyrai.",
    unsent: "Nepavyko išsiųsti laiško. Patikrinkite adresą ir bandykite dar kartą.",
    failed: "Nepavyko išsiųsti nuorodos. Bandykite dar kartą.",
  },
  notice: {
    list: "Laiškai jūsų vardu",
    title: {
      unproven: "Atėjo laiškas jūsų vardu, ir jo patikrinti nepavyko",
      unknown: "Laiškas jūsų vardu nieko nepradėjo",
      automated: "Automatinis laiškas jūsų vardu nieko nepradėjo",
      rights: "Botui {{name}} negalite skirti darbo el. paštu",
      large: "Jūsų laiškas Botui {{name}} buvo per didelis",
      many: "Per valandą nusiuntėte daug laiškų Botui {{name}}",
      read: "Botas {{name}} negalėjo perskaityti jūsų laiško",
      work: "Botas {{name}} nebaigė darbo iš jūsų laiško",
      unsent: "Boto {{name}} atsakymas į jūsų laišką galėjo nepasiekti",
    },
    body: {
      unproven:
        "Niekas neprasidėjo ir niekas negavo atsakymo. Jei siuntėte jūs, lauke „Kam“ įrašykite Boto {{name}} adresą ir siųskite dar kartą. Jei jis ten jau buvo, jūsų pašto paslauga neįrodė, kad tai jūs, todėl rašykite iš kito savo adreso. Jei nesiuntėte jūs, kažkas naudojosi jūsų adresu.",
      unknown: "Siųskite dar kartą iš patvirtinto adreso.",
      automated: "Nieko daryti nereikia, nebent parašėte patys. Tada išsiųskite kaip naują laišką.",
      rights: "Paprašykite savininko teisės skirti šiam Botui darbą ir siųskite dar kartą.",
      large:
        "Priimami laiškai iki {{size}} MB. Siųskite su mažesniais failais arba pridėkite juos pokalbyje.",
      many_one:
        "Šis viršijo {{count}} laiško per valandą ribą ir nebuvo apdorotas. Siųskite dar kartą vėliau.",
      many_few:
        "Šis viršijo {{count}} laiškų per valandą ribą ir nebuvo apdorotas. Siųskite dar kartą vėliau.",
      many_many:
        "Šis viršijo {{count}} laiško per valandą ribą ir nebuvo apdorotas. Siųskite dar kartą vėliau.",
      many_other:
        "Šis viršijo {{count}} laiškų per valandą ribą ir nebuvo apdorotas. Siųskite dar kartą vėliau.",
      read: "Laiško dėžutėje nebėra arba siuntėjo nepavyko patikrinti iš naujo. Atsiųskite dar kartą.",
      work: "Atidarykite pokalbį ir pažiūrėkite, kiek nueita, arba atsiųskite laišką dar kartą.",
      unsent: "Antrą kartą nesiųsta. Galite perskaityti pokalbyje.",
    },
    line: "„{{subject}}“ adresu {{address}}, {{when}}",
    seen: "Atlikta",
    seenFailed: "Nepavyko pašalinti. Bandykite dar kartą.",
  },
  chat: {
    line: "Laiškas, kurį atsiuntė {{name}}: {{subject}}",
    noSubject: "Laiškas, kurį atsiuntė {{name}}",
    files: "Kartu: {{files}}",
  },
  letter: {
    answer: "Į tai {{name}} atsakė „Novogent“. Visas pokalbis: {{url}}",
    confirmSubject: "Patvirtinkite savo el. pašto adresą „Novogent“",
    confirm:
      "Sveiki,\n\nPatvirtinę adresą {{address}} galėsite iš jo persiųsti laiškus Botui {{name}} ir atsakymą gauti čia.\n\nAtidarykite šią nuorodą prisijungę prie savo „Novogent“ paskyros. Ji galioja parą:\n{{url}}\n\nJei nežinote, apie ką kalbama, nieko nedarykite.",
  },
};
