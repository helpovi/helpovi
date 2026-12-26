import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "Adresă de e-mail",
  open: "Adresa de e-mail a Botului {{name}}",
  none: "Niciuna încă",
  intro:
    "Redirecționează un e-mail către {{name}}, scrie deasupra ce vrei, iar răspunsul vine înapoi în același fir de e-mail, doar la tine. Găsești munca și aici, în aplicație.",
  loadError: "Nu s-a putut încărca adresa de e-mail.",
  notSetUp: {
    title: "{{name}} nu are încă o adresă de e-mail",
    body: "Un proprietar poate configura una cu o căsuță poștală pe care o ai deja.",
  },
  address: {
    copy: "Copiază adresa",
    copied: "Copiat",
    contact: "Salvează în contacte",
    looked: "Ultima verificare: {{when}}",
    soon: "Căsuța poștală este verificată în cel mult un minut.",
    behind: "Căsuța poștală: {{mailbox}}",
  },
  mine: {
    counts: "E-mailurile trimise de la {{addresses}} pornesc o muncă.",
    none: "Niciun e-mail de-al tău nu pornește încă o muncă. Confirmă mai întâi adresa de la care scrii.",
    open: "Adresele tale de e-mail",
  },
  trouble: {
    signIn:
      "Căsuța poștală nu mai acceptă parola. E-mailurile așteaptă acolo până introduci una nouă.",
    unreachable: "Căsuța poștală nu poate fi contactată momentan. E-mailurile așteaptă acolo.",
    channel:
      "Acest Bot răspunde acum la e-mailuri ca o aplicație de mesagerie. Dezactivează acolo E-mail sau elimină această adresă.",
    missing: "Datele de conectare la căsuța poștală au dispărut. Configurează din nou adresa.",
  },
  setUp: {
    title: "Folosește o căsuță poștală pe care o ai",
    change: "Schimbă căsuța poștală",
    note: "Ia una care ține de acest Bot, de exemplu o căsuță nouă deschisă pentru el. {{name}} citește doar e-mailurile noi trimise la adresa ei și le lasă pe celelalte.",
    mailbox: "Căsuța poștală",
    mailboxHint: "Adresa cu care te conectezi la ea",
    invalid: "Scrie o adresă completă, de exemplu ada@company.com.",
    password: "Parola ei",
    passwordHint:
      "Gmail, iCloud, Yahoo și majoritatea serviciilor cu conectare în doi pași vor aici o parolă de aplicație. O creezi în setările de securitate ale căsuței.",
    imap: "Server pentru e-mailurile primite (IMAP)",
    smtp: "Server pentru e-mailurile trimise (SMTP)",
    serverHint: "Serviciul tău de e-mail le numește pe amândouă în paginile de ajutor.",
    other: "Oamenii scriu la altă adresă",
    otherHint:
      "Doar când e-mailurile pentru acea adresă ajung în această căsuță, de exemplu o adresă de redirecționare a domeniului tău. Altfel lasă gol.",
    submit: "Configurează",
    working: "Se face conectarea la căsuța poștală. Poate dura un minut.",
    done: "{{name}} are acum o adresă de e-mail.",
    failed: "Nu s-a putut configura. Încearcă din nou.",
  },
  refused: {
    signIn: "Căsuța poștală nu a acceptat adresa și parola.",
    unreachable: "Serverul de e-mail nu a răspuns. Verifică numele celor două servere.",
    channel:
      "Un Bot răspunde deja la această căsuță ca o aplicație de mesagerie. Dezactivează mai întâi E-mail acolo.",
    missing: "Datele de conectare nu s-au putut salva. Încearcă din nou.",
    receiver:
      "Această căsuță nu arată încă cine a trimis cu adevărat un e-mail, deci un falsificator ar putea da de lucru Botului. Trimite-i cel puțin trei e-mailuri din două servicii de e-mail diferite, apoi încearcă din nou. Dacă rămâne așa, ia o căsuță de la alt serviciu.",
    taken: "Alt Bot primește deja aceste e-mailuri. Alege altă adresă.",
  },
  turnOff: {
    action: "Elimină adresa",
    title: "Elimini adresa?",
    body: "{{name}} nu mai citește și nu mai răspunde la e-mailuri, iar parola căsuței se șterge de aici. Căsuța își păstrează e-mailurile.",
    confirm: "Elimină",
    done: "Adresa a fost eliminată.",
    failed: "Nu s-a putut elimina. Încearcă din nou.",
  },
  others: {
    title: "E-mailuri de la alții",
    note: "Acest e-mail nu a pornit nimic și nimeni nu a primit răspuns. Apare în listă timp de 30 de zile.",
    empty: "Nu a mai venit niciun alt e-mail.",
    loadError: "Nu s-au putut încărca celelalte e-mailuri.",
    noSubject: "Fără subiect",
    reason: {
      unknown: "Nimeni de aici nu a confirmat această adresă",
      automated: "Trimis de o mașină, de exemplu un răspuns automat de absență",
      unproven: "Expeditorul nu a putut fi verificat",
      rights: "Persoana nu poate da de lucru Botului",
      large: "Mai mare de {{size}} MB",
      many_one: "Peste {{count}} e-mail de la această persoană într-o oră",
      many_few: "Peste {{count}} e-mailuri de la această persoană într-o oră",
      many_other: "Peste {{count}} de e-mailuri de la această persoană într-o oră",
    },
    add: "Adaugă expeditorul",
    addTitle: "A cui este adresa?",
    addNote:
      "{{address}} primește un e-mail cu un link. După ce persoana îl deschide aici, conectată, e-mailurile de acolo pornesc o muncă. La acest e-mail nu se lucrează, deci cere-i să îl trimită din nou.",
    person: "Persoană",
    choose: "Alege o persoană",
    send: "Trimite linkul",
    sent: "Linkul este pe drum spre {{address}}.",
    delete: "Șterge",
    deleteLabel: "Șterge e-mailul „{{subject}}”",
    deleted: "Mutat în coșul căsuței poștale.",
    onlyHere: "Scos din această listă. E-mailul este încă în căsuța poștală.",
    deleteFailed: "Nu s-a putut șterge. Încearcă din nou.",
  },
  my: {
    title: "Adresele tale de e-mail",
    row: "E-mailurile trimise unui Bot de la una dintre acestea pornesc o muncă",
    intro:
      "Un Bot cu adresă de e-mail lucrează la ce îi redirecționezi. Consideră un e-mail al tău doar când vine de la o adresă confirmată aici. Cuvintele rămân atunci în conversația ta, iar expeditorul și subiectul se păstrează 90 de zile, ca următorul tău e-mail din același fir să continue acolo.",
    loadError: "Nu s-au putut încărca adresele tale.",
    empty: "Nu ai confirmat încă nicio adresă.",
    confirmed: "Confirmată",
    waiting: "Se așteaptă să deschizi linkul",
    remove: "Elimină",
    removeLabel: "Elimină {{address}}",
    removed: "{{address}} nu mai pornește nicio muncă.",
    removeFailed: "Nu s-a putut elimina. Încearcă din nou.",
    label: "Adaugă o adresă",
    hint: "Primești un e-mail cu un link care este valabil o zi.",
    add: "Trimite linkul",
    sent: "Linkul este pe drum spre {{address}}.",
    again: "Trimite din nou",
    confirmTitle: "Confirmă-ți adresa",
    confirmBody:
      "E-mailurile de la adresa la care a fost trimis linkul vor porni o muncă în numele tău. Confirmă doar dacă ai cerut linkul sau un proprietar ți l-a trimis.",
    confirm: "Confirmă",
    done: "E-mailurile de la {{address}} pornesc acum o muncă.",
    expired:
      "Linkul este prea vechi, a fost deja folosit sau a fost trimis pentru contul altcuiva. Cere unul nou mai jos.",
    confirmFailed: "Nu s-a putut confirma. Încearcă din nou.",
  },
  link: {
    noMailbox:
      "Niciun Bot căruia îi poți scrie nu are încă o adresă de e-mail, deci nu poate fi trimis linkul.",
    tooMany:
      "Deocamdată sunt prea multe adrese sau linkuri. Încearcă din nou peste o oră sau elimină una.",
    taken: "Adresa este deja confirmată pentru un cont.",
    unsent: "Nu s-a putut trimite e-mailul. Verifică adresa și încearcă din nou.",
    failed: "Nu s-a putut trimite linkul. Încearcă din nou.",
  },
  notice: {
    list: "E-mailuri în numele tău",
    title: {
      unproven: "A venit un e-mail în numele tău care nu a putut fi verificat",
      unknown: "Un e-mail în numele tău nu a pornit nimic",
      automated: "Un e-mail automat în numele tău nu a pornit nimic",
      rights: "Nu poți da de lucru Botului {{name}} prin e-mail",
      large: "E-mailul tău era prea mare pentru {{name}}",
      many: "Ai trimis Botului {{name}} multe e-mailuri într-o oră",
      read: "{{name}} nu a putut citi e-mailul tău",
      work: "{{name}} nu a terminat munca din e-mailul tău",
      unsent: "Răspunsul Botului {{name}} la e-mailul tău s-ar putea să nu fi ajuns",
    },
    body: {
      unproven:
        "Nu a pornit nimic și nimeni nu a primit răspuns. Dacă l-ai trimis tu, pune adresa Botului {{name}} la Către și trimite-l din nou. Dacă era deja acolo, serviciul tău de e-mail nu a dovedit că ești tu, deci scrie de la altă adresă a ta. Dacă nu l-ai trimis tu, cineva ți-a folosit adresa.",
      unknown: "Trimite din nou de la o adresă confirmată.",
      automated:
        "Nu este nimic de făcut, dacă nu l-ai scris tu. Atunci trimite-l din nou ca e-mail nou.",
      rights: "Cere unui proprietar dreptul de a da de lucru acestui Bot, apoi trimite din nou.",
      large:
        "Se primesc e-mailuri de până la {{size}} MB. Trimite-l cu fișiere mai mici sau adaugă-le în conversație.",
      many_one:
        "Acesta a depășit limita de {{count}} e-mail pe oră și nu s-a lucrat la el. Trimite-l din nou mai târziu.",
      many_few:
        "Acesta a depășit limita de {{count}} e-mailuri pe oră și nu s-a lucrat la el. Trimite-l din nou mai târziu.",
      many_other:
        "Acesta a depășit limita de {{count}} de e-mailuri pe oră și nu s-a lucrat la el. Trimite-l din nou mai târziu.",
      read: "Nu mai este în căsuța poștală sau expeditorul nu a putut fi verificat din nou. Trimite-l încă o dată.",
      work: "Deschide conversația ca să vezi cât s-a făcut sau trimite e-mailul din nou.",
      unsent: "Nu a fost trimis a doua oară. Îl poți citi în conversație.",
    },
    line: "„{{subject}}” către {{address}}, {{when}}",
    seen: "Gata",
    seenFailed: "Nu s-a putut pune deoparte. Încearcă din nou.",
  },
  chat: {
    line: "E-mail de la {{name}}: {{subject}}",
    noSubject: "E-mail de la {{name}}",
    files: "Cu el: {{files}}",
  },
  letter: {
    answer: "{{name}} a răspuns la asta în Novogent. Toată conversația: {{url}}",
    confirmSubject: "Confirmă adresa de e-mail pentru Novogent",
    confirm:
      "Salut,\n\ndacă confirmi {{address}}, poți redirecționa de la ea e-mailuri către {{name}} și primești răspunsul acolo.\n\nDeschide acest link, conectat la propriul cont Novogent. Este valabil o zi:\n{{url}}\n\nDacă nu știi despre ce este vorba, nu face nimic.",
  },
};
