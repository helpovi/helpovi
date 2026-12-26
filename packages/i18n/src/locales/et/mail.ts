import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "E-posti aadress",
  open: "Boti {{name}} e-posti aadress",
  none: "Veel pole",
  intro:
    "Edasta kiri aadressile, mis kuulub Botile {{name}}, kirjuta selle kohale, mida soovid, ja vastus tuleb samas kirjalõimes ainult sulle. Töö leiad ka siit rakendusest.",
  loadError: "E-posti aadressi ei õnnestunud laadida.",
  notSetUp: {
    title: "Botil {{name}} pole veel e-posti aadressi",
    body: "Omanik saab selle seadistada postkastiga, mis sul juba on.",
  },
  address: {
    copy: "Kopeeri aadress",
    copied: "Kopeeritud",
    contact: "Salvesta kontaktiks",
    looked: "Kontrollitud: {{when}}",
    soon: "Postkasti kontrollitakse minuti jooksul.",
    behind: "Postkast: {{mailbox}}",
  },
  mine: {
    counts: "Aadressidelt {{addresses}} saadetud kirjad alustavad tööd.",
    none: "Ükski sinu kiri ei alusta veel tööd. Kinnita enne aadress, millelt kirjutad.",
    open: "Sinu e-posti aadressid",
  },
  trouble: {
    signIn: "Postkast ei võta enam selle parooli vastu. Kirjad ootavad seal, kuni sisestad uue.",
    unreachable: "Postkasti ei saa praegu kätte. Kirjad ootavad seal.",
    channel:
      "See Bot vastab nüüd kirjadele kui sõnumirakendus. Lülita seal e-post välja või eemalda see aadress.",
    missing: "Postkasti sisselogimine on kadunud. Seadista aadress uuesti.",
  },
  setUp: {
    title: "Kasuta postkasti, mis sul on",
    change: "Muuda postkasti",
    note: "Võta selline, mis kuulub sellele Botile, näiteks uus talle avatud postkast. {{name}} loeb ainult oma aadressile saadetud uusi kirju ja jätab muu rahule.",
    mailbox: "Postkast",
    mailboxHint: "Aadress, millega sellesse sisse logid",
    invalid: "Kirjuta täielik aadress, näiteks ada@company.com.",
    password: "Selle parool",
    passwordHint:
      "Gmail, iCloud, Yahoo ja enamik kaheastmelise sisselogimisega teenuseid tahavad siia rakenduse parooli. Selle saad teha postkasti turvaseadetes.",
    imap: "Sissetulevate kirjade server (IMAP)",
    smtp: "Väljaminevate kirjade server (SMTP)",
    serverHint: "Sinu e-posti teenus nimetab mõlemad oma abilehtedel.",
    other: "Inimesed kirjutavad teisele aadressile",
    otherHint:
      "Ainult siis, kui selle aadressi kirjad jõuavad sellesse postkasti, näiteks oma domeeni edastusaadress. Muidu jäta tühjaks.",
    submit: "Seadista",
    working: "Postkasti sisselogimine. See võib võtta minuti.",
    done: "Botil {{name}} on nüüd e-posti aadress.",
    failed: "Seadistamine ei õnnestunud. Proovi uuesti.",
  },
  refused: {
    signIn: "Postkast ei võtnud seda aadressi ja parooli vastu.",
    unreachable: "E-posti server ei vastanud. Kontrolli kahe serveri nimesid.",
    channel:
      "Üks Bot vastab selle postkasti kirjadele juba kui sõnumirakendus. Lülita seal enne e-post välja.",
    missing: "Sisselogimist ei õnnestunud salvestada. Proovi uuesti.",
    receiver:
      "See postkast ei näita veel, kes kirja tegelikult saatis, nii et võltsija võiks Botile tööd anda. Saada sellele vähemalt kolm kirja kahest eri e-posti teenusest ja proovi uuesti. Kui nii jääb, võta mõne muu teenuse postkast.",
    taken: "Selle posti saab juba teine Bot. Vali teine aadress.",
  },
  turnOff: {
    action: "Eemalda aadress",
    title: "Kas eemaldada aadress?",
    body: "{{name}} ei loe enam kirju ega vasta neile ja postkasti parool eemaldatakse siit. Kirjad jäävad postkasti alles.",
    confirm: "Eemalda",
    done: "Aadress eemaldatud.",
    failed: "Eemaldamine ei õnnestunud. Proovi uuesti.",
  },
  others: {
    title: "Kirjad teistelt",
    note: "See kiri ei alustanud midagi ja keegi ei saanud vastust. Seda loetletakse 30 päeva.",
    empty: "Muid kirju ei saabunud.",
    loadError: "Muid kirju ei õnnestunud laadida.",
    noSubject: "Teema puudub",
    reason: {
      unknown: "Keegi siin pole seda aadressi kinnitanud",
      automated: "Saatis masin, näiteks automaatvastus kontorist eemaloleku kohta",
      unproven: "Saatjat ei õnnestunud kontrollida",
      rights: "See inimene ei tohi Botile tööd anda",
      large: "Suurem kui {{size}} MB",
      many_one: "Sellelt inimeselt üle {{count}} kirja tunnis",
      many_other: "Sellelt inimeselt üle {{count}} kirja tunnis",
    },
    add: "Lisa saatja",
    addTitle: "Kelle aadress see on?",
    addNote:
      "Aadressile {{address}} saadetakse kiri lingiga. Kui see inimene avab selle siin sisse logituna, alustavad sealt tulevad kirjad tööd. Selle kirjaga ei tööta keegi, seega palu tal see uuesti saata.",
    person: "Inimene",
    choose: "Vali inimene",
    send: "Saada link",
    sent: "Link on teel aadressile {{address}}.",
    delete: "Kustuta",
    deleteLabel: "Kustuta kiri „{{subject}}“",
    deleted: "Teisaldatud postkasti prügikasti.",
    onlyHere: "Sellest loendist eemaldatud. Kiri ise on veel postkastis.",
    deleteFailed: "Kustutamine ei õnnestunud. Proovi uuesti.",
  },
  my: {
    title: "Sinu e-posti aadressid",
    row: "Kiri, mille saadad Botile ühelt neist, alustab tööd",
    intro:
      "E-posti aadressiga Bot töötab selle kallal, mida talle edastad. Ta loeb kirja sinu omaks ainult siis, kui see tuleb siin kinnitatud aadressilt. Selle sõnad jäävad siis sinu vestlusesse ning saatjat ja teemat hoitakse 90 päeva, et järgmine kiri samas lõimes sinna edasi läheks.",
    loadError: "Sinu aadresse ei õnnestunud laadida.",
    empty: "Sa pole veel ühtegi aadressi kinnitanud.",
    confirmed: "Kinnitatud",
    waiting: "Ootab, et avaksid lingi",
    remove: "Eemalda",
    removeLabel: "Eemalda {{address}}",
    removed: "Aadress {{address}} ei alusta enam tööd.",
    removeFailed: "Eemaldamine ei õnnestunud. Proovi uuesti.",
    label: "Lisa aadress",
    hint: "Saad kirja lingiga, mis kehtib ööpäeva.",
    add: "Saada link",
    sent: "Link on teel aadressile {{address}}.",
    again: "Saada uuesti",
    confirmTitle: "Kinnita oma aadress",
    confirmBody:
      "Kirjad aadressilt, kuhu see link saadeti, alustavad sinu nimel tööd. Kinnita ainult siis, kui küsisid seda linki või omanik saatis selle sinu eest.",
    confirm: "Kinnita",
    done: "Aadressilt {{address}} tulevad kirjad alustavad nüüd tööd.",
    expired:
      "See link on liiga vana, juba kasutatud või saadetud kellegi teise kontole. Küsi allpool uus.",
    confirmFailed: "Kinnitamine ei õnnestunud. Proovi uuesti.",
  },
  link: {
    noMailbox:
      "Ühelgi Botil, kellele saad kirjutada, pole veel e-posti aadressi, seega pole millegagi linki saata.",
    tooMany:
      "Praegu on aadresse või linke liiga palju. Proovi tunni pärast uuesti või eemalda mõni.",
    taken: "See aadress on juba mõne konto jaoks kinnitatud.",
    unsent: "Kirja ei õnnestunud saata. Kontrolli aadressi ja proovi uuesti.",
    failed: "Linki ei õnnestunud saata. Proovi uuesti.",
  },
  notice: {
    list: "Sinu nimel saabunud kirjad",
    title: {
      unproven: "Sinu nimel saabus kiri, mida ei õnnestunud kontrollida",
      unknown: "Sinu nimel saabunud kiri ei alustanud midagi",
      automated: "Sinu nimel saabunud automaatkiri ei alustanud midagi",
      rights: "Sa ei saa Botile {{name}} e-kirjaga tööd anda",
      large: "Sinu kiri oli Boti {{name}} jaoks liiga suur",
      many: "Saatsid Botile {{name}} tunni jooksul palju kirju",
      read: "{{name}} ei saanud sinu kirja lugeda",
      work: "{{name}} ei lõpetanud sinu kirjast tulnud tööd",
      unsent: "Boti {{name}} vastus sinu kirjale ei pruukinud kohale jõuda",
    },
    body: {
      unproven:
        "Midagi ei alanud ja keegi ei saanud vastust. Kui saatsid selle sina, pane väljale „Saaja“ Boti {{name}} aadress ja saada uuesti. Kui see juba seal oli, ei tõendanud sinu e-posti teenus, et see olid sina, seega kirjuta mõnelt teiselt oma aadressilt. Kui sina seda ei saatnud, kasutas keegi sinu aadressi.",
      unknown: "Saada see uuesti aadressilt, mille oled kinnitanud.",
      automated:
        "Midagi pole vaja teha, välja arvatud juhul, kui kirjutasid selle ise. Siis saada see uuesti uue kirjana.",
      rights: "Küsi omanikult õigust sellele Botile tööd anda ja saada siis uuesti.",
      large:
        "Vastu võetakse kuni {{size}} MB kirju. Saada väiksemate failidega või lisa need vestluses.",
      many_one: "See ületas piiri {{count}} tunnis ja sellega ei töötatud. Saada hiljem uuesti.",
      many_other: "See ületas piiri {{count}} tunnis ja sellega ei töötatud. Saada hiljem uuesti.",
      read: "Kirja pole enam postkastis või ei õnnestunud saatjat uuesti kontrollida. Saada see veel kord.",
      work: "Ava vestlus, et näha, kui kaugele see jõudis, või saada kiri uuesti.",
      unsent: "Teist korda seda ei saadetud. Saad selle vestlusest lugeda.",
    },
    line: "„{{subject}}“ aadressile {{address}}, {{when}}",
    seen: "Valmis",
    seenFailed: "Seda ei õnnestunud ära panna. Proovi uuesti.",
  },
  chat: {
    line: "E-kiri saatjalt {{name}}: {{subject}}",
    noSubject: "E-kiri saatjalt {{name}}",
    files: "Kaasas: {{files}}",
  },
  letter: {
    answer: "{{name}} vastas sellele Novogentis. Kogu vestlus: {{url}}",
    confirmSubject: "Kinnita oma Novogenti e-posti aadress",
    confirm:
      "Tere,\n\nkui kinnitad aadressi {{address}}, saad sellelt kirju edastada, saaja {{name}}, ja vastuse saad siia.\n\nAva see link, olles oma Novogenti kontosse sisse logitud. See kehtib ööpäeva:\n{{url}}\n\nKui sa ei tea, millega on tegu, ära tee midagi.",
  },
};
