import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "Adresa e emailit",
  open: "Adresa e emailit e Botit {{name}}",
  none: "Ende asnjë",
  intro:
    "Përcille një email te {{name}}, shkruaj sipër çfarë do, dhe përgjigjja vjen në të njëjtin zinxhir emailesh, vetëm te ti. Punën e gjen edhe këtu në aplikacion.",
  loadError: "Adresa e emailit nuk u ngarkua.",
  notSetUp: {
    title: "{{name}} nuk ka ende adresë emaili",
    body: "Një pronar mund ta konfigurojë me një kuti postare që e ke tashmë.",
  },
  address: {
    copy: "Kopjo adresën",
    copied: "U kopjua",
    contact: "Ruaje si kontakt",
    looked: "Kontrolluar {{when}}",
    soon: "Kutia postare kontrollohet brenda një minute.",
    behind: "Kutia postare: {{mailbox}}",
  },
  mine: {
    counts: "Punën e nisin emailet që dërgon nga {{addresses}}.",
    none: "Asnjë email yti nuk nis ende punë. Më parë konfirmo adresën nga e cila shkruan.",
    open: "Adresat e tua të emailit",
  },
  trouble: {
    signIn:
      "Kutia postare nuk e pranon më fjalëkalimin. Emailet presin aty derisa të shkruash një të ri.",
    unreachable: "Kutia postare nuk përgjigjet tani. Emailet presin aty.",
    channel:
      "Ky Bot tani u përgjigjet emaileve si aplikacion mesazhesh. Çaktivizo Email atje ose hiqe këtë adresë.",
    missing: "Të dhënat e hyrjes së kutisë postare nuk janë më. Konfiguroje përsëri adresën.",
  },
  setUp: {
    title: "Përdor një kuti postare që ke",
    change: "Ndrysho kutinë postare",
    note: "Merr një që i përket këtij Boti, për shembull një kuti të re që hape për të. {{name}} lexon vetëm emailet e reja të dërguara në adresën e vet dhe të tjerat nuk i prek.",
    mailbox: "Kutia postare",
    mailboxHint: "Adresa me të cilën hyn në të",
    invalid: "Shkruaj një adresë të plotë, për shembull ada@company.com.",
    password: "Fjalëkalimi i saj",
    passwordHint:
      "Gmail, iCloud, Yahoo dhe shumica e shërbimeve me hyrje në dy hapa duan këtu një fjalëkalim aplikacioni. E krijon te cilësimet e sigurisë së kutisë postare.",
    imap: "Serveri për emailet hyrëse (IMAP)",
    smtp: "Serveri për emailet dalëse (SMTP)",
    serverHint: "Shërbimi yt i emailit i tregon të dy në faqet e veta të ndihmës.",
    other: "Njerëzit shkruajnë në një adresë tjetër",
    otherHint:
      "Vetëm kur emailet për atë adresë vijnë në këtë kuti, si një adresë përcjelljeje e domenit tënd. Përndryshe lëre bosh.",
    submit: "Konfiguroje",
    working: "Po hyhet në kutinë postare. Kjo mund të zgjasë një minutë.",
    done: "{{name}} ka tani një adresë emaili.",
    failed: "Nuk u konfigurua. Provo përsëri.",
  },
  refused: {
    signIn: "Kutia postare nuk e pranoi këtë adresë dhe fjalëkalim.",
    unreachable: "Serveri i emailit nuk u përgjigj. Kontrollo emrat e dy serverëve.",
    channel:
      "Në këtë kuti postare përgjigjet tashmë një Bot si aplikacion mesazhesh. Më parë çaktivizo Email atje.",
    missing: "Të dhënat e hyrjes nuk u ruajtën. Provo përsëri.",
    receiver:
      "Kjo kuti postare nuk tregon ende kush e dërgoi vërtet një email, prandaj një mashtrues mund t’i jepte punë Botit. Dërgoji të paktën tre emaile nga dy shërbime të ndryshme emaili, pastaj provo përsëri. Nëse mbetet kështu, merr një kuti postare të një shërbimi tjetër.",
    taken: "Këto emaile i merr tashmë një Bot tjetër. Zgjidh një adresë tjetër.",
  },
  turnOff: {
    action: "Hiq adresën",
    title: "Të hiqet adresa?",
    body: "{{name}} nuk i lexon më emailet dhe nuk përgjigjet më, dhe fjalëkalimi i kutisë postare hiqet nga këtu. Kutia i mban emailet e veta.",
    confirm: "Hiqe",
    done: "Adresa u hoq.",
    failed: "Nuk u hoq. Provo përsëri.",
  },
  others: {
    title: "Emaile nga të tjerët",
    note: "Këto emaile nuk nisën asgjë dhe askush nuk mori përgjigje. Renditen për 30 ditë.",
    empty: "Nuk ka ardhur asnjë email tjetër.",
    loadError: "Emailet e tjera nuk u ngarkuan.",
    noSubject: "Pa subjekt",
    reason: {
      unknown: "Këtë adresë nuk e ka konfirmuar askush këtu",
      automated: "Dërguar automatikisht, si një përgjigje mungese",
      unproven: "Dërguesi nuk u verifikua dot",
      rights: "Ky person nuk ka leje t’i japë punë Botit",
      large: "Më i madh se {{size}} MB",
      many: "Më shumë se {{count}} emaile nga ky person brenda një ore",
    },
    add: "Shto dërguesin",
    addTitle: "E kujt është adresa?",
    addNote:
      "{{address}} merr një email me një link. Sapo ky person ta hapë këtu, me llogarinë e vet, emailet prej andej nisin punë. Për këtë email nuk punohet, prandaj kërkoji ta dërgojë përsëri.",
    person: "Personi",
    choose: "Zgjidh një person",
    send: "Dërgo linkun",
    sent: "Linku është nisur drejt {{address}}.",
    delete: "Fshi",
    deleteLabel: "Fshi emailin “{{subject}}”",
    deleted: "U zhvendos te koshi i kutisë postare.",
    onlyHere: "U hoq nga kjo listë. Vetë emaili është ende në kutinë postare.",
    deleteFailed: "Nuk u fshi. Provo përsëri.",
  },
  my: {
    title: "Adresat e tua të emailit",
    row: "Emailet që i dërgon një Boti nga njëra prej tyre nisin punë",
    intro:
      "Një Bot me adresë emaili punon për atë që i përcjell. E merr një email si tëndin vetëm kur vjen nga një adresë që e ke konfirmuar këtu. Fjalët e tij mbeten pastaj në bisedën tënde, dhe dërguesi e subjekti ruhen për 90 ditë, që emaili yt tjetër në të njëjtin zinxhir të vazhdojë aty.",
    loadError: "Adresat e tua nuk u ngarkuan.",
    empty: "Nuk ke konfirmuar ende asnjë adresë.",
    confirmed: "E konfirmuar",
    waiting: "Pret që ta hapësh linkun",
    remove: "Hiq",
    removeLabel: "Hiq {{address}}",
    removed: "{{address}} nuk nis më punë.",
    removeFailed: "Nuk u hoq. Provo përsëri.",
    label: "Shto një adresë",
    hint: "Të vjen një email me një link që vlen një ditë.",
    add: "Dërgo linkun",
    sent: "Linku është nisur drejt {{address}}.",
    again: "Dërgo përsëri",
    confirmTitle: "Konfirmo adresën",
    confirmBody:
      "Emailet nga adresa ku u dërgua ky link do të nisin punë në emrin tënd. Konfirmoje vetëm nëse e kërkove ti këtë link ose e dërgoi një pronar për ty.",
    confirm: "Konfirmo",
    done: "Emailet nga {{address}} tani nisin punë.",
    expired:
      "Ky link është tepër i vjetër, është përdorur tashmë ose iu dërgua llogarisë së dikujt tjetër. Kërko një të ri më poshtë.",
    confirmFailed: "Nuk u konfirmua. Provo përsëri.",
  },
  link: {
    noMailbox:
      "Asnjë Bot të cilit mund t’i shkruash nuk ka ende adresë emaili, prandaj linkun nuk e dërgon dot askush.",
    tooMany: "Janë tepër adresa a linke tani për tani. Provo përsëri pas një ore ose hiq njërën.",
    taken: "Kjo adresë është konfirmuar tashmë për një llogari.",
    unsent: "Emaili nuk u dërgua. Kontrollo adresën dhe provo përsëri.",
    failed: "Linku nuk u dërgua. Provo përsëri.",
  },
  notice: {
    list: "Emaile në emrin tënd",
    title: {
      unproven: "Erdhi një email në emrin tënd që nuk u verifikua dot",
      unknown: "Një email në emrin tënd nuk nisi asgjë",
      automated: "Një email automatik në emrin tënd nuk nisi asgjë",
      rights: "Botit {{name}} nuk i jep dot punë me email",
      large: "Emaili yt ishte tepër i madh për {{name}}",
      many: "I dërgove Botit {{name}} shumë emaile brenda një ore",
      read: "{{name}} nuk e lexoi dot emailin tënd",
      work: "{{name}} nuk e mbaroi punën nga emaili yt",
      unsent: "Përgjigjja nga {{name}} për emailin tënd mund të mos ketë mbërritur",
    },
    body: {
      unproven:
        "Nuk nisi asgjë dhe askush nuk mori përgjigje. Nëse e dërgove ti, vendose adresën e Botit {{name}} te fusha Për dhe dërgoje përsëri. Nëse ishte tashmë aty, shërbimi yt i emailit nuk dha provë që ishe ti, prandaj shkruaj nga një adresë tjetër e jotja. Nëse nuk e dërgove ti, dikush e ka përdorur adresën tënde.",
      unknown: "Dërgoje përsëri nga një adresë që e ke konfirmuar.",
      automated:
        "Nuk ka asgjë për të bërë, përveç nëse e shkrove vetë. Atëherë dërgoje përsëri si email të ri.",
      rights: "Kërkoji një pronari lejen për t’i dhënë punë këtij Boti, pastaj dërgoje përsëri.",
      large:
        "Pranohen emaile deri në {{size}} MB. Dërgoje me skedarë më të vegjël ose shtoji në bisedë.",
      many: "Ky ishte mbi kufirin prej {{count}} në orë dhe nuk u punua për të. Dërgoje përsëri më vonë.",
      read: "Nuk është më në kutinë postare, ose dërguesi nuk u verifikua dot përsëri. Dërgoje edhe një herë.",
      work: "Hap bisedën për të parë deri ku arriti, ose dërgoje përsëri emailin.",
      unsent: "Nuk u dërgua për herë të dytë. Mund ta lexosh në bisedë.",
    },
    line: "“{{subject}}” te {{address}}, {{when}}",
    seen: "U krye",
    seenFailed: "Nuk u hoq. Provo përsëri.",
  },
  chat: {
    line: "Email nga {{name}}: {{subject}}",
    noSubject: "Email nga {{name}}",
    files: "Bashkë me të: {{files}}",
  },
  letter: {
    answer: "{{name}} iu përgjigj kësaj në Novogent. E gjithë biseda: {{url}}",
    confirmSubject: "Konfirmo adresën tënde të emailit për Novogent",
    confirm:
      "Përshëndetje,\n\nnëse e konfirmon {{address}}, mund t’i përcjellësh emaile Botit {{name}} prej saj dhe ta marrësh përgjigjen këtu.\n\nHape këtë link me llogarinë tënde në Novogent. Vlen një ditë:\n{{url}}\n\nNëse nuk e di për çfarë bëhet fjalë, mos bëj asgjë.",
  },
};
