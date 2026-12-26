import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "E-poštni naslov",
  open: "E-poštni naslov Bota {{name}}",
  none: "Še ga ni",
  intro:
    "Posredujte e-sporočilo Botu {{name}}, zgoraj napišite, kaj želite, in odgovor se vrne v isti e-poštni niz, samo vam. Delo najdete tudi tukaj v aplikaciji.",
  loadError: "E-poštnega naslova ni bilo mogoče naložiti.",
  notSetUp: {
    title: "{{name}} še nima e-poštnega naslova",
    body: "Lastnik ga lahko nastavi z nabiralnikom, ki ga že imate.",
  },
  address: {
    copy: "Kopiraj naslov",
    copied: "Kopirano",
    contact: "Shrani med stike",
    looked: "Preverjeno: {{when}}",
    soon: "Nabiralnik se preveri v eni minuti.",
    behind: "Nabiralnik: {{mailbox}}",
  },
  mine: {
    counts: "Pošta, ki jo pošljete z naslovov {{addresses}}, sproži delo.",
    none: "Nobena vaša pošta še ne sproži dela. Najprej potrdite naslov, s katerega pišete.",
    open: "Vaši e-poštni naslovi",
  },
  trouble: {
    signIn: "Nabiralnik ne sprejema več gesla. Pošta čaka tam, dokler ne vnesete novega.",
    unreachable: "Nabiralnik trenutno ni dosegljiv. Pošta čaka tam.",
    channel:
      "Ta Bot zdaj na pošto odgovarja kot na aplikacijo za sporočanje. Tam izklopite e-pošto ali odstranite ta naslov.",
    missing: "Prijave v nabiralnik ni več. Naslov znova nastavite.",
  },
  setUp: {
    title: "Uporabi nabiralnik, ki ga imate",
    change: "Spremeni nabiralnik",
    note: "Vzemite takšnega, ki pripada temu Botu, na primer nov nabiralnik, ki ste ga odprli zanj. {{name}} bere samo novo pošto na svoj naslov, drugo pusti pri miru.",
    mailbox: "Nabiralnik",
    mailboxHint: "Naslov, s katerim se prijavite vanj",
    invalid: "Napišite celoten naslov, na primer ada@company.com.",
    password: "Njegovo geslo",
    passwordHint:
      "Gmail, iCloud, Yahoo in večina storitev s prijavo v dveh korakih tukaj želi geslo za aplikacije. Ustvarite ga v varnostnih nastavitvah nabiralnika.",
    imap: "Strežnik za dohodno pošto (IMAP)",
    smtp: "Strežnik za odhodno pošto (SMTP)",
    serverHint: "Obe imeni najdete na straneh za pomoč vaše e-poštne storitve.",
    other: "Ljudje pišejo na drug naslov",
    otherHint:
      "Samo če pošta za ta naslov prispe v ta nabiralnik, na primer s posredovalnega naslova vaše domene. Sicer pustite prazno.",
    submit: "Nastavi",
    working: "Prijavljanje v nabiralnik. To lahko traja minuto.",
    done: "{{name}} ima zdaj e-poštni naslov.",
    failed: "Tega ni bilo mogoče nastaviti. Poskusite znova.",
  },
  refused: {
    signIn: "Nabiralnik tega naslova in gesla ni sprejel.",
    unreachable: "Poštni strežnik se ni odzval. Preverite imeni obeh strežnikov.",
    channel:
      "Na ta nabiralnik že odgovarja Bot kot na aplikacijo za sporočanje. Najprej tam izklopite e-pošto.",
    missing: "Podatkov za prijavo ni bilo mogoče shraniti. Poskusite znova.",
    receiver:
      "Ta nabiralnik še ne pokaže, kdo je sporočilo v resnici poslal, zato bi lahko ponarejevalec dal Botu delo. Pošljite mu vsaj tri sporočila z dveh različnih e-poštnih storitev in poskusite znova. Če ostane tako, vzemite nabiralnik druge storitve.",
    taken: "To pošto že prejema drug Bot. Izberite drug naslov.",
  },
  turnOff: {
    action: "Odstrani naslov",
    title: "Želite odstraniti naslov?",
    body: "Bot {{name}} ne bo več bral pošte in odgovarjal nanjo, geslo nabiralnika pa se tukaj odstrani. Nabiralnik svojo pošto obdrži.",
    confirm: "Odstrani",
    done: "Naslov je odstranjen.",
    failed: "Naslova ni bilo mogoče odstraniti. Poskusite znova.",
  },
  others: {
    title: "Pošta drugih",
    note: "Ta pošta ni sprožila ničesar in nihče ni dobil odgovora. Navedena je 30 dni.",
    empty: "Druge pošte ni bilo.",
    loadError: "Druge pošte ni bilo mogoče naložiti.",
    noSubject: "Brez zadeve",
    reason: {
      unknown: "Tega naslova tukaj ni potrdil nihče",
      automated: "Poslal ga je stroj, na primer samodejni odgovor o odsotnosti",
      unproven: "Pošiljatelja ni bilo mogoče preveriti",
      rights: "Ta oseba Botu ne sme dajati dela",
      large: "Večje od {{size}} MB",
      many: "Preveč sporočil te osebe v eni uri, omejitev: {{count}}",
    },
    add: "Dodaj pošiljatelja",
    addTitle: "Čigav je ta naslov?",
    addNote:
      "Na {{address}} prispe e-sporočilo s povezavo. Ko jo ta oseba tukaj odpre prijavljena, pošta s tega naslova sproži delo. To sporočilo se ne obdela, zato naj ga pošlje znova.",
    person: "Oseba",
    choose: "Izberite osebo",
    send: "Pošlji povezavo",
    sent: "Povezava je na poti na {{address}}.",
    delete: "Izbriši",
    deleteLabel: "Izbriši sporočilo »{{subject}}«",
    deleted: "Premaknjeno v koš nabiralnika.",
    onlyHere: "Odstranjeno s tega seznama. Samo sporočilo je še v nabiralniku.",
    deleteFailed: "Tega ni bilo mogoče izbrisati. Poskusite znova.",
  },
  my: {
    title: "Vaši e-poštni naslovi",
    row: "Pošta, ki jo pošljete Botu z enega od teh naslovov, sproži delo",
    intro:
      "Bot z e-poštnim naslovom dela na tem, kar mu posredujete. Sporočilo šteje za vaše le, če pride z naslova, ki ste ga potrdili tukaj. Njegova vsebina nato ostane v vašem klepetu, pošiljatelj in zadeva pa se hranita 90 dni, da se vaše naslednje sporočilo v istem nizu nadaljuje tam.",
    loadError: "Vaših naslovov ni bilo mogoče naložiti.",
    empty: "Potrdili še niste nobenega naslova.",
    confirmed: "Potrjeno",
    waiting: "Čaka, da odprete povezavo",
    remove: "Odstrani",
    removeLabel: "Odstrani {{address}}",
    removed: "Naslov {{address}} ne sproži več dela.",
    removeFailed: "Tega ni bilo mogoče odstraniti. Poskusite znova.",
    label: "Dodaj naslov",
    hint: "Prejmete e-sporočilo s povezavo, ki velja en dan.",
    add: "Pošlji povezavo",
    sent: "Povezava je na poti na {{address}}.",
    again: "Pošlji znova",
    confirmTitle: "Potrdite svoj naslov",
    confirmBody:
      "Pošta z naslova, na katerega je bila poslana ta povezava, bo sprožila delo v vašem imenu. Potrdite samo, če ste za povezavo prosili sami ali vam jo je poslal lastnik.",
    confirm: "Potrdi",
    done: "Pošta z naslova {{address}} zdaj sproži delo.",
    expired:
      "Ta povezava je prestara, že uporabljena ali poslana na račun nekoga drugega. Spodaj zahtevajte novo.",
    confirmFailed: "Tega ni bilo mogoče potrditi. Poskusite znova.",
  },
  link: {
    noMailbox:
      "Noben Bot, ki mu lahko pišete, še nima e-poštnega naslova, zato povezave nima kdo poslati.",
    tooMany:
      "Za zdaj je naslovov ali povezav preveč. Poskusite znova čez eno uro ali katerega odstranite.",
    taken: "Ta naslov je že potrjen za en račun.",
    unsent: "Sporočila ni bilo mogoče poslati. Preverite naslov in poskusite znova.",
    failed: "Povezave ni bilo mogoče poslati. Poskusite znova.",
  },
  notice: {
    list: "Pošta v vašem imenu",
    title: {
      unproven: "Prispelo je sporočilo v vašem imenu, ki ga ni bilo mogoče preveriti",
      unknown: "Sporočilo v vašem imenu ni sprožilo ničesar",
      automated: "Samodejno sporočilo v vašem imenu ni sprožilo ničesar",
      rights: "Botu {{name}} ne morete dajati dela po pošti",
      large: "Vaše sporočilo je bilo preveliko za Bota {{name}}",
      many: "Botu {{name}} ste v eni uri poslali veliko sporočil",
      read: "{{name}} vašega sporočila ni mogel prebrati",
      work: "{{name}} dela iz vašega sporočila ni dokončal",
      unsent: "Odgovor Bota {{name}} na vaše sporočilo morda ni prispel",
    },
    body: {
      unproven:
        "Nič se ni začelo in nihče ni dobil odgovora. Če ste ga poslali vi, vpišite naslov Bota {{name}} v polje »Za« in ga pošljite znova. Če je tam že bil, vaša e-poštna storitev ni dala dokaza, da ste to vi, zato pišite z drugega svojega naslova. Če ga niste poslali, je nekdo uporabil vaš naslov.",
      unknown: "Pošljite znova z naslova, ki ste ga potrdili.",
      automated:
        "Ni treba storiti ničesar, razen če ste ga napisali sami. V tem primeru ga pošljite znova kot novo sporočilo.",
      rights: "Prosite lastnika za pravico, da temu Botu dajete delo, nato pošljite znova.",
      large:
        "Sprejme se pošta do {{size}} MB. Pošljite z manjšimi datotekami ali jih dodajte v klepetu.",
      many: "To sporočilo je preseglo omejitev na uro ({{count}}) in ni bilo obdelano. Pošljite ga znova pozneje.",
      read: "Sporočila ni več v nabiralniku ali pa pošiljatelja ni bilo mogoče znova preveriti. Pošljite ga še enkrat.",
      work: "Odprite klepet in poglejte, do kod je prišel, ali pošljite sporočilo znova.",
      unsent: "Drugič ni bil poslan. Preberete ga lahko v klepetu.",
    },
    line: "»{{subject}}« na {{address}}, {{when}}",
    seen: "Končano",
    seenFailed: "Tega ni bilo mogoče pospraviti. Poskusite znova.",
  },
  chat: {
    line: "Pošta, {{name}}: {{subject}}",
    noSubject: "Pošta: {{name}}",
    files: "Zraven: {{files}}",
  },
  letter: {
    answer: "Bot {{name}} je na to odgovoril v Novogentu. Celoten pogovor: {{url}}",
    confirmSubject: "Potrdite svoj e-poštni naslov za Novogent",
    confirm:
      "Pozdravljeni,\n\nče potrdite naslov {{address}}, lahko z njega posredujete pošto Botu {{name}} in odgovor dobite tukaj.\n\nOdprite to povezavo, prijavljeni v svoj račun Novogent. Velja en dan:\n{{url}}\n\nČe ne veste, za kaj gre, ne storite ničesar.",
  },
};
