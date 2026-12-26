import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "E-pasta adrese",
  open: "Bota {{name}} e-pasta adrese",
  none: "Vēl nav",
  intro:
    "Pārsūtiet Botam {{name}} e-pasta ziņu, virs tās uzrakstiet, ko vēlaties, un atbilde pienāks tajā pašā pavedienā tikai jums. Darbu atradīsiet arī šeit lietotnē.",
  loadError: "Neizdevās ielādēt e-pasta adresi.",
  notSetUp: {
    title: "Botam {{name}} vēl nav e-pasta adreses",
    body: "Īpašnieks var to iestatīt ar pastkasti, kas jums jau ir.",
  },
  address: {
    copy: "Kopēt adresi",
    copied: "Nokopēts",
    contact: "Saglabāt kontaktos",
    looked: "Pārbaudīts {{when}}",
    soon: "Pastkasti pārbauda minūtes laikā.",
    behind: "Pastkaste: {{mailbox}}",
  },
  mine: {
    counts: "Darbu sāk e-pasts, ko sūtāt no šīm adresēm: {{addresses}}.",
    none: "Pagaidām neviena jūsu e-pasta ziņa nesāk darbu. Vispirms apstipriniet adresi, no kuras rakstāt.",
    open: "Jūsu e-pasta adreses",
  },
  trouble: {
    signIn: "Pastkaste vairs nepieņem paroli. Vēstules tur gaida, līdz ievadāt jaunu.",
    unreachable: "Pastkasti pašlaik nevar sasniegt. Vēstules tur gaida.",
    channel:
      "Šis Bots tagad atbild uz e-pastu kā saziņas lietotnē. Izslēdziet tur „E-pasts” vai noņemiet šo adresi.",
    missing: "Pastkastes pierakstīšanās dati ir pazuduši. Iestatiet adresi no jauna.",
  },
  setUp: {
    title: "Izmantot savu pastkasti",
    change: "Mainīt pastkasti",
    note: "Ņemiet pastkasti, kas pieder šim Botam, piemēram, jaunu, ko atvērāt tam. {{name}} lasa tikai jaunas vēstules, kas sūtītas uz tā adresi, un pārējās neaiztiek.",
    mailbox: "Pastkaste",
    mailboxHint: "Adrese, ar ko tajā pierakstāties",
    invalid: "Ierakstiet visu adresi, piemēram, ada@company.com.",
    password: "Parole",
    passwordHint:
      "Gmail, iCloud, Yahoo un vairums pakalpojumu ar divpakāpju pierakstīšanos šeit prasa lietotnes paroli. To izveido pastkastes drošības iestatījumos.",
    imap: "Ienākošā pasta serveris (IMAP)",
    smtp: "Izejošā pasta serveris (SMTP)",
    serverHint: "Jūsu e-pasta pakalpojums abus norāda savās palīdzības lapās.",
    other: "Cilvēki raksta uz citu adresi",
    otherHint:
      "Tikai tad, ja vēstules uz to adresi nonāk šajā pastkastē, piemēram, pārsūtīšanas adrese jūsu domēnā. Citādi atstājiet tukšu.",
    submit: "Iestatīt",
    working: "Pierakstās pastkastē. Tas var aizņemt minūti.",
    done: "Botam {{name}} tagad ir e-pasta adrese.",
    failed: "Neizdevās iestatīt. Mēģiniet vēlreiz.",
  },
  refused: {
    signIn: "Pastkaste nepieņēma šo adresi un paroli.",
    unreachable: "Pasta serveris neatbildēja. Pārbaudiet abu serveru nosaukumus.",
    channel:
      "Uz šo pastkasti jau atbild Bots kā saziņas lietotnē. Vispirms izslēdziet tur „E-pasts”.",
    missing: "Neizdevās saglabāt pierakstīšanās datus. Mēģiniet vēlreiz.",
    receiver:
      "Šī pastkaste vēl neparāda, kurš patiesībā sūtīja vēstuli, tāpēc viltotājs varētu dot Botam darbu. Nosūtiet uz to vismaz trīs vēstules no diviem dažādiem e-pasta pakalpojumiem un mēģiniet vēlreiz. Ja tā paliek, ņemiet cita pakalpojuma pastkasti.",
    taken: "Šīs vēstules jau saņem cits Bots. Izvēlieties citu adresi.",
  },
  turnOff: {
    action: "Noņemt adresi",
    title: "Vai noņemt adresi?",
    body: "{{name}} vairs nelasīs e-pastu un neatbildēs uz to, un pastkastes parole šeit tiek izdzēsta. Vēstules paliek pastkastē.",
    confirm: "Noņemt",
    done: "Adrese noņemta.",
    failed: "Neizdevās noņemt. Mēģiniet vēlreiz.",
  },
  others: {
    title: "Citu vēstules",
    note: "Šīs vēstules neko nesāka, un neviens nesaņēma atbildi. Tās ir sarakstā 30 dienas.",
    empty: "Citu vēstuļu nav.",
    loadError: "Neizdevās ielādēt pārējās vēstules.",
    noSubject: "Bez temata",
    reason: {
      unknown: "Šo adresi šeit neviens nav apstiprinājis",
      automated: "Sūtījusi mašīna, piemēram, automātiska prombūtnes atbilde",
      unproven: "Sūtītāju neizdevās pārbaudīt",
      rights: "Šis cilvēks nedrīkst dot Botam darbu",
      large: "Lielāka par {{size}} MB",
      many_zero: "No šī cilvēka stundā vairāk nekā {{count}} vēstuļu",
      many_one: "No šī cilvēka stundā vairāk nekā {{count}} vēstule",
      many_other: "No šī cilvēka stundā vairāk nekā {{count}} vēstules",
    },
    add: "Pievienot sūtītāju",
    addTitle: "Kā adrese tā ir?",
    addNote:
      "Uz {{address}} nosūta vēstuli ar saiti. Kad šis cilvēks to atvērs šeit, pierakstījies savā kontā, vēstules no turienes sāks darbu. Šo vēstuli neapstrādā, tāpēc palūdziet to nosūtīt vēlreiz.",
    person: "Cilvēks",
    choose: "Izvēlieties cilvēku",
    send: "Nosūtīt saiti",
    sent: "Saite ir ceļā uz {{address}}.",
    delete: "Dzēst",
    deleteLabel: "Dzēst vēstuli „{{subject}}”",
    deleted: "Pārvietota uz pastkastes miskasti.",
    onlyHere: "Noņemta no šī saraksta. Pati vēstule joprojām ir pastkastē.",
    deleteFailed: "Neizdevās izdzēst. Mēģiniet vēlreiz.",
  },
  my: {
    title: "Jūsu e-pasta adreses",
    row: "Vēstules, ko no šīm sūtāt Botam, sāk darbu",
    intro:
      "Bots ar e-pasta adresi strādā pie tā, ko tam pārsūtāt. Par jūsu vēstuli tas uzskata tikai to, kas pienāk no šeit apstiprinātas adreses. Tās vārdi paliek jūsu čatā, bet sūtītāju un tematu glabā 90 dienas, lai nākamā vēstule tajā pašā pavedienā turpinātos tur.",
    loadError: "Neizdevās ielādēt jūsu adreses.",
    empty: "Vēl neesat apstiprinājuši nevienu adresi.",
    confirmed: "Apstiprināta",
    waiting: "Gaida, kad atvērsiet saiti",
    remove: "Noņemt",
    removeLabel: "Noņemt adresi {{address}}",
    removed: "{{address}} vairs nesāk darbu.",
    removeFailed: "Neizdevās noņemt. Mēģiniet vēlreiz.",
    label: "Pievienot adresi",
    hint: "Saņemsiet vēstuli ar saiti, kas der vienu dienu.",
    add: "Nosūtīt saiti",
    sent: "Saite ir ceļā uz {{address}}.",
    again: "Sūtīt vēlreiz",
    confirmTitle: "Apstipriniet savu adresi",
    confirmBody:
      "Vēstules no adreses, uz kuru nosūtīta šī saite, sāks darbu jūsu vārdā. Apstipriniet tikai tad, ja saiti lūdzāt vai īpašnieks to nosūtīja jūsu labā.",
    confirm: "Apstiprināt",
    done: "Vēstules no {{address}} tagad sāk darbu.",
    expired:
      "Šī saite ir par vecu, jau izmantota vai nosūtīta cita cilvēka kontam. Palūdziet jaunu zemāk.",
    confirmFailed: "Neizdevās apstiprināt. Mēģiniet vēlreiz.",
  },
  link: {
    noMailbox:
      "Nevienam Botam, kuram varat rakstīt, vēl nav e-pasta adreses, tāpēc saiti nevar nosūtīt.",
    tooMany: "Pašlaik par daudz adrešu vai saišu. Mēģiniet pēc stundas vai kādu noņemiet.",
    taken: "Šī adrese jau ir apstiprināta kādam kontam.",
    unsent: "Neizdevās nosūtīt vēstuli. Pārbaudiet adresi un mēģiniet vēlreiz.",
    failed: "Neizdevās nosūtīt saiti. Mēģiniet vēlreiz.",
  },
  notice: {
    list: "Vēstules jūsu vārdā",
    title: {
      unproven: "Pienāca vēstule jūsu vārdā, ko neizdevās pārbaudīt",
      unknown: "Vēstule jūsu vārdā neko nesāka",
      automated: "Automātiska vēstule jūsu vārdā neko nesāka",
      rights: "Jūs nevarat dot Botam {{name}} darbu pa e-pastu",
      large: "Jūsu vēstule Botam {{name}} bija par lielu",
      many: "Jūs stundas laikā nosūtījāt Botam {{name}} daudz vēstuļu",
      read: "{{name}} nevarēja izlasīt jūsu vēstuli",
      work: "{{name}} nepabeidza darbu no jūsu vēstules",
      unsent: "Atbilde uz jūsu vēstuli, ko sūtīja {{name}}, iespējams, nepienāca",
    },
    body: {
      unproven:
        "Nekas netika sākts, un neviens nesaņēma atbildi. Ja to sūtījāt jūs, laukā „Kam” ierakstiet Bota {{name}} adresi un sūtiet vēlreiz. Ja tā tur jau bija, jūsu e-pasta pakalpojums nedeva pierādījumu, ka tas esat jūs, tāpēc rakstiet no citas savas adreses. Ja nesūtījāt jūs, kāds izmantoja jūsu adresi.",
      unknown: "Sūtiet vēlreiz no apstiprinātas adreses.",
      automated:
        "Nekas nav jādara, ja vien to nerakstījāt paši. Tad sūtiet vēlreiz kā jaunu vēstuli.",
      rights: "Palūdziet īpašniekam tiesības dot šim Botam darbu un sūtiet vēlreiz.",
      large:
        "Pieņem vēstules līdz {{size}} MB. Sūtiet ar mazākiem failiem vai pievienojiet tos čatā.",
      many_zero:
        "Šī pārsniedza {{count}} vēstuļu stundā un netika apstrādāta. Sūtiet vēlāk vēlreiz.",
      many_one:
        "Šī pārsniedza {{count}} vēstuli stundā un netika apstrādāta. Sūtiet vēlāk vēlreiz.",
      many_other:
        "Šī pārsniedza {{count}} vēstules stundā un netika apstrādāta. Sūtiet vēlāk vēlreiz.",
      read: "Tās vairs nav pastkastē, vai arī sūtītāju neizdevās pārbaudīt vēlreiz. Sūtiet vēl reizi.",
      work: "Atveriet čatu, lai redzētu, cik tālu darbs ticis, vai sūtiet vēstuli vēlreiz.",
      unsent: "Tā netika sūtīta otrreiz. To var izlasīt čatā.",
    },
    line: "„{{subject}}” uz {{address}}, {{when}}",
    seen: "Gatavs",
    seenFailed: "Neizdevās novākt. Mēģiniet vēlreiz.",
  },
  chat: {
    line: "E-pasts, sūtītājs {{name}}: {{subject}}",
    noSubject: "E-pasts, sūtītājs {{name}}",
    files: "Līdzi: {{files}}",
  },
  letter: {
    answer: "{{name}} atbildēja uz to Novogent. Visa saruna: {{url}}",
    confirmSubject: "Apstipriniet savu e-pasta adresi lietotnē Novogent",
    confirm:
      "Sveiki!\n\nJa apstiprināsiet adresi {{address}}, varēsiet no tās pārsūtīt vēstules Botam {{name}} un saņemt atbildi šeit.\n\nAtveriet šo saiti, pierakstījušies savā Novogent kontā. Tā der vienu dienu:\n{{url}}\n\nJa nezināt, par ko ir runa, nedariet neko.",
  },
};
