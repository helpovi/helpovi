import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "E-mailová adresa",
  open: "E-mailová adresa Bota {{name}}",
  none: "Zatiaľ žiadna",
  intro:
    "Prepošlite e-mail Botovi {{name}}, nad neho napíšte, čo chcete, a odpoveď príde v tom istom vlákne len vám. Prácu nájdete aj tu v aplikácii.",
  loadError: "Nepodarilo sa načítať e-mailovú adresu.",
  notSetUp: {
    title: "{{name}} zatiaľ nemá e-mailovú adresu",
    body: "Vlastník ju môže nastaviť pomocou poštovej schránky, ktorú už máte.",
  },
  address: {
    copy: "Kopírovať adresu",
    copied: "Skopírované",
    contact: "Uložiť ako kontakt",
    looked: "Skontrolované: {{when}}",
    soon: "Schránka sa skontroluje do minúty.",
    behind: "Poštová schránka: {{mailbox}}",
  },
  mine: {
    counts: "Pošta z týchto vašich adries spúšťa prácu: {{addresses}}",
    none: "Vaša pošta zatiaľ prácu nespúšťa. Najprv potvrďte adresu, z ktorej píšete.",
    open: "Vaše e-mailové adresy",
  },
  trouble: {
    signIn: "Schránka už neprijíma svoje heslo. Pošta tam čaká, kým nezadáte nové.",
    unreachable: "Schránka sa teraz nedá dosiahnuť. Pošta tam čaká.",
    channel:
      "Tento Bot teraz odpovedá na poštu ako komunikačná aplikácia. Vypnite tam E-mail alebo túto adresu odoberte.",
    missing: "Prihlasovacie údaje schránky sú preč. Nastavte adresu znova.",
  },
  setUp: {
    title: "Použiť schránku, ktorú máte",
    change: "Zmeniť schránku",
    note: "Vezmite takú, ktorá patrí tomuto Botovi, napríklad novú, ktorú ste mu založili. {{name}} číta len novú poštu poslanú na jeho adresu a ostatnú nechá tak.",
    mailbox: "Poštová schránka",
    mailboxHint: "Adresa, ktorou sa do nej prihlasujete",
    invalid: "Napíšte celú adresu, napríklad ada@firma.sk.",
    password: "Jej heslo",
    passwordHint:
      "Gmail, iCloud, Yahoo a väčšina služieb s dvojstupňovým prihlásením tu chcú heslo pre aplikácie. Vytvoríte ho v bezpečnostných nastaveniach schránky.",
    imap: "Server pre prichádzajúcu poštu (IMAP)",
    smtp: "Server pre odchádzajúcu poštu (SMTP)",
    serverHint: "Vaša poštová služba uvádza oba na svojich stránkach pomocníka.",
    other: "Ľudia píšu na inú adresu",
    otherHint:
      "Len ak pošta pre tú adresu prichádza do tejto schránky, napríklad presmerovacia adresa na vašej doméne. Inak nechajte prázdne.",
    submit: "Nastaviť",
    working: "Prihlasuje sa do schránky. Môže to trvať minútu.",
    done: "{{name}} má teraz e-mailovú adresu.",
    failed: "Nepodarilo sa nastaviť. Skúste to znova.",
  },
  refused: {
    signIn: "Schránka túto adresu a heslo neprijala.",
    unreachable: "Poštový server neodpovedal. Skontrolujte názvy oboch serverov.",
    channel:
      "Na túto schránku už odpovedá Bot ako komunikačná aplikácia. Najprv tam vypnite E-mail.",
    missing: "Prihlasovacie údaje sa nepodarilo uložiť. Skúste to znova.",
    receiver:
      "Táto schránka zatiaľ neukazuje, kto e-mail naozaj poslal, takže by podvodník mohol Botovi zadať prácu. Pošlite do nej aspoň tri e-maily z dvoch rôznych poštových služieb a skúste to znova. Ak to takto zostane, vezmite schránku inej služby.",
    taken: "Túto poštu už dostáva iný Bot. Vyberte inú adresu.",
  },
  turnOff: {
    action: "Odobrať adresu",
    title: "Odobrať adresu?",
    body: "{{name}} už nebude čítať poštu ani odpovedať a heslo schránky sa tu odstráni. Pošta v schránke zostáva.",
    confirm: "Odobrať",
    done: "Adresa je odobratá.",
    failed: "Adresu sa nepodarilo odobrať. Skúste to znova.",
  },
  others: {
    title: "Pošta od iných",
    note: "Táto pošta nič nespustila a nikto nedostal odpoveď. V zozname zostáva 30 dní.",
    empty: "Iná pošta neprišla.",
    loadError: "Nepodarilo sa načítať ostatnú poštu.",
    noSubject: "Bez predmetu",
    reason: {
      unknown: "Túto adresu tu nikto nepotvrdil",
      automated: "Odoslal ju stroj, napríklad automatická odpoveď o neprítomnosti",
      unproven: "Odosielateľa sa nepodarilo overiť",
      rights: "Táto osoba nesmie Botovi zadávať prácu",
      large: "Väčšia ako {{size}} MB",
      many_one: "Od tejto osoby viac ako {{count}} e-mail za hodinu",
      many_few: "Od tejto osoby viac ako {{count}} e-maily za hodinu",
      many_many: "Od tejto osoby viac ako {{count}} e-mailu za hodinu",
      many_other: "Od tejto osoby viac ako {{count}} e-mailov za hodinu",
    },
    add: "Pridať odosielateľa",
    addTitle: "Čia je to adresa?",
    addNote:
      "Na adresu {{address}} príde e-mail s odkazom. Keď ho táto osoba otvorí tu, prihlásená, pošta z nej bude spúšťať prácu. Tento e-mail sa nespracuje, preto ju požiadajte, aby ho poslala znova.",
    person: "Osoba",
    choose: "Vyberte osobu",
    send: "Poslať odkaz",
    sent: "Odkaz je na ceste na adresu {{address}}.",
    delete: "Odstrániť",
    deleteLabel: "Odstrániť e-mail „{{subject}}“",
    deleted: "Presunuté do koša schránky.",
    onlyHere: "Odobraté z tohto zoznamu. Samotný e-mail je stále v schránke.",
    deleteFailed: "Nepodarilo sa odstrániť. Skúste to znova.",
  },
  my: {
    title: "Vaše e-mailové adresy",
    row: "Pošta, ktorú Botovi pošlete z niektorej z nich, spúšťa prácu",
    intro:
      "Bot s e-mailovou adresou pracuje s tým, čo mu prepošlete. Za vašu považuje len poštu z adresy, ktorú ste potvrdili tu. Jej text potom zostáva vo vašom čete a odosielateľ a predmet sa uchovávajú 90 dní, aby ďalší e-mail v tom istom vlákne pokračoval tam.",
    loadError: "Nepodarilo sa načítať vaše adresy.",
    empty: "Zatiaľ ste nepotvrdili žiadnu adresu.",
    confirmed: "Potvrdená",
    waiting: "Čaká, kým otvoríte odkaz",
    remove: "Odobrať",
    removeLabel: "Odobrať adresu {{address}}",
    removed: "Z adresy {{address}} sa už práca nespúšťa.",
    removeFailed: "Nepodarilo sa odobrať. Skúste to znova.",
    label: "Pridať adresu",
    hint: "Príde vám e-mail s odkazom, ktorý platí deň.",
    add: "Poslať odkaz",
    sent: "Odkaz je na ceste na adresu {{address}}.",
    again: "Poslať znova",
    confirmTitle: "Potvrďte svoju adresu",
    confirmBody:
      "Pošta z adresy, na ktorú prišiel tento odkaz, bude spúšťať prácu vo vašom mene. Potvrďte ju, len ak ste o odkaz požiadali alebo ho pre vás poslal vlastník.",
    confirm: "Potvrdiť",
    done: "Z adresy {{address}} sa teraz spúšťa práca.",
    expired:
      "Tento odkaz je starý, už sa použil alebo bol poslaný na účet niekoho iného. Nižšie požiadajte o nový.",
    confirmFailed: "Nepodarilo sa potvrdiť. Skúste to znova.",
  },
  link: {
    noMailbox:
      "Žiaden Bot, ktorému môžete písať, zatiaľ nemá e-mailovú adresu, preto odkaz nemá čo poslať.",
    tooMany: "Adries alebo odkazov je zatiaľ priveľa. Skúste to o hodinu alebo niektorú odoberte.",
    taken: "Táto adresa je už potvrdená pre niektorý účet.",
    unsent: "E-mail sa nepodarilo odoslať. Skontrolujte adresu a skúste to znova.",
    failed: "Odkaz sa nepodarilo poslať. Skúste to znova.",
  },
  notice: {
    list: "Pošta vo vašom mene",
    title: {
      unproven: "Prišiel e-mail vo vašom mene, ktorý sa nepodarilo overiť",
      unknown: "E-mail vo vašom mene nič nespustil",
      automated: "Automatický e-mail vo vašom mene nič nespustil",
      rights: "Botovi {{name}} nemôžete zadávať prácu e-mailom",
      large: "Váš e-mail bol pre Bota {{name}} príliš veľký",
      many: "Za hodinu ste Botovi {{name}} poslali veľa e-mailov",
      read: "{{name}} nedokázal prečítať váš e-mail",
      work: "{{name}} nedokončil prácu z vášho e-mailu",
      unsent: "Odpoveď Bota {{name}} na váš e-mail možno neprišla",
    },
    body: {
      unproven:
        "Nič sa nezačalo a nikto nedostal odpoveď. Ak ste ho poslali vy, dajte adresu Bota {{name}} do poľa Komu a pošlite ho znova. Ak tam už bola, vaša poštová služba nepreukázala, že ste to vy, preto píšte z inej svojej adresy. Ak ste ho neposlali, niekto použil vašu adresu.",
      unknown: "Pošlite ho znova z adresy, ktorú ste potvrdili.",
      automated:
        "Netreba nič robiť, ak ste ho nenapísali sami. Ak áno, pošlite ho znova ako nový e-mail.",
      rights: "Požiadajte vlastníka o právo zadávať tomuto Botovi prácu a potom ho pošlite znova.",
      large:
        "Prijíma sa pošta do veľkosti {{size}} MB. Pošlite ju s menšími súbormi alebo ich pridajte v čete.",
      many_one:
        "Tento prekročil limit {{count}} e-mailu za hodinu a nespracoval sa. Pošlite ho neskôr znova.",
      many_few:
        "Tento prekročil limit {{count}} e-mailov za hodinu a nespracoval sa. Pošlite ho neskôr znova.",
      many_many:
        "Tento prekročil limit {{count}} e-mailu za hodinu a nespracoval sa. Pošlite ho neskôr znova.",
      many_other:
        "Tento prekročil limit {{count}} e-mailov za hodinu a nespracoval sa. Pošlite ho neskôr znova.",
      read: "Už nie je v schránke alebo sa odosielateľa nepodarilo znova overiť. Pošlite ho ešte raz.",
      work: "Otvorte čet a pozrite, kam sa to dostalo, alebo pošlite e-mail znova.",
      unsent: "Druhý raz sa neodoslala. Prečítate si ju v čete.",
    },
    line: "„{{subject}}“, komu: {{address}}, {{when}}",
    seen: "Hotovo",
    seenFailed: "Nepodarilo sa to odložiť. Skúste to znova.",
  },
  chat: {
    line: "E-mail od: {{name}}: {{subject}}",
    noSubject: "E-mail od: {{name}}",
    files: "Spolu s ním: {{files}}",
  },
  letter: {
    answer: "{{name}} na toto odpovedal v Novogente. Celá konverzácia: {{url}}",
    confirmSubject: "Potvrďte e-mailovú adresu pre Novogent",
    confirm:
      "Dobrý deň,\n\nak potvrdíte adresu {{address}}, môžete z nej preposielať e-maily Botovi {{name}} a odpoveď dostanete sem.\n\nOtvorte tento odkaz prihlásení do vlastného účtu Novogent. Platí jeden deň:\n{{url}}\n\nAk neviete, o čo ide, nerobte nič.",
  },
};
