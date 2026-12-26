import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "E-postadresse",
  open: "E-postadressen til {{name}}",
  none: "Ingen ennå",
  intro:
    "Videresend en e-post til {{name}} og skriv over den hva du vil, så kommer svaret tilbake i samme e-posttråd, bare til deg. Arbeidet finner du også her i appen.",
  loadError: "Kunne ikke laste inn e-postadressen.",
  notSetUp: {
    title: "{{name}} har ingen e-postadresse ennå",
    body: "En eier kan sette opp en med en postkasse dere allerede har.",
  },
  address: {
    copy: "Kopier adressen",
    copied: "Kopiert",
    contact: "Lagre som kontakt",
    looked: "Sjekket {{when}}",
    soon: "Postkassen sjekkes innen et minutt.",
    behind: "Postkasse: {{mailbox}}",
  },
  mine: {
    counts: "E-post du sender fra {{addresses}}, starter arbeid.",
    none: "Ingen e-post fra deg starter arbeid ennå. Bekreft først adressen du skriver fra.",
    open: "E-postadressene dine",
  },
  trouble: {
    signIn:
      "Postkassen godtar ikke passordet lenger. E-post blir liggende der til du skriver inn et nytt.",
    unreachable: "Postkassen kan ikke nås akkurat nå. E-post blir liggende der.",
    channel:
      "Denne Boten svarer nå på e-post som meldingsapp. Slå av e-post der, eller ta bort denne adressen.",
    missing: "Innloggingen til postkassen er borte. Sett opp adressen på nytt.",
  },
  setUp: {
    title: "Bruk en postkasse du har",
    change: "Bytt postkasse",
    note: "Velg en som hører til denne Boten, for eksempel en ny postkasse du har opprettet for den. {{name}} leser bare ny e-post sendt til adressen sin og lar resten være.",
    mailbox: "Postkasse",
    mailboxHint: "Adressen du logger inn på den med",
    invalid: "Skriv en hel adresse, for eksempel ada@company.com.",
    password: "Passordet",
    passwordHint:
      "Gmail, iCloud, Yahoo og de fleste tjenester med totrinnsinnlogging vil ha et apppassord her. Du lager ett i sikkerhetsinnstillingene til postkassen.",
    imap: "Server for innkommende e-post (IMAP)",
    smtp: "Server for utgående e-post (SMTP)",
    serverHint: "E-posttjenesten din oppgir begge på hjelpesidene sine.",
    other: "Folk skriver til en annen adresse",
    otherHint:
      "Bare når e-post til den adressen kommer inn i denne postkassen, for eksempel en videresendingsadresse på ditt eget domene. La feltet ellers stå tomt.",
    submit: "Sett opp",
    working: "Logger inn på postkassen. Det kan ta et minutt.",
    done: "{{name}} har en e-postadresse nå.",
    failed: "Kunne ikke sette den opp. Prøv igjen.",
  },
  refused: {
    signIn: "Postkassen godtok ikke denne adressen og dette passordet.",
    unreachable: "E-postserveren svarte ikke. Sjekk navnene på de to serverne.",
    channel: "En Bot svarer allerede på denne postkassen som meldingsapp. Slå av e-post der først.",
    missing: "Innloggingen kunne ikke lagres. Prøv igjen.",
    receiver:
      "Denne postkassen viser ikke ennå hvem som faktisk har sendt en e-post, så en forfalsker kunne gi Boten arbeid. Send minst tre e-poster til den fra to ulike e-posttjenester, og prøv igjen. Hvis det fortsetter slik, bruk en postkasse fra en annen tjeneste.",
    taken: "En annen Bot får allerede denne e-posten. Velg en annen adresse.",
  },
  turnOff: {
    action: "Ta bort adressen",
    title: "Vil du ta bort adressen?",
    body: "{{name}} leser og svarer ikke lenger på e-post, og passordet til postkassen fjernes her. Postkassen beholder e-posten sin.",
    confirm: "Ta den bort",
    done: "Adressen er tatt bort.",
    failed: "Kunne ikke ta den bort. Prøv igjen.",
  },
  others: {
    title: "E-post fra andre",
    note: "Denne e-posten startet ingenting, og ingen fikk svar. Den står her i 30 dager.",
    empty: "Det kom ingen annen e-post.",
    loadError: "Kunne ikke laste inn den andre e-posten.",
    noSubject: "Uten emne",
    reason: {
      unknown: "Ingen her har bekreftet denne adressen",
      automated: "Sendt automatisk, for eksempel et fraværssvar",
      unproven: "Avsenderen kunne ikke bekreftes",
      rights: "Denne personen får ikke gi Boten arbeid",
      large: "Større enn {{size}} MB",
      many_one: "Mer enn {{count}} e-post fra denne personen på en time",
      many_other: "Mer enn {{count}} e-poster fra denne personen på en time",
    },
    add: "Legg til avsenderen",
    addTitle: "Hvem sin adresse er det?",
    addNote:
      "{{address}} får en e-post med en lenke. Når denne personen åpner den her, innlogget, starter e-post derfra arbeid. Denne e-posten blir det ikke jobbet med, så be personen sende den på nytt.",
    person: "Person",
    choose: "Velg en person",
    send: "Send lenken",
    sent: "Lenken er på vei til {{address}}.",
    delete: "Slett",
    deleteLabel: "Slett e-posten «{{subject}}»",
    deleted: "Flyttet til papirkurven i postkassen.",
    onlyHere: "Tatt av denne listen. Selve e-posten ligger fortsatt i postkassen.",
    deleteFailed: "Kunne ikke slette den. Prøv igjen.",
  },
  my: {
    title: "E-postadressene dine",
    row: "E-post du sender til en Bot fra en av disse, starter arbeid",
    intro:
      "En Bot med e-postadresse jobber med det du videresender til den. Den regner en e-post som din bare når den kommer fra en adresse du har bekreftet her. Ordene i den blir da i chatten din, og avsender og emne oppbevares i 90 dager, så den neste e-posten din i samme tråd fortsetter der.",
    loadError: "Kunne ikke laste inn adressene dine.",
    empty: "Du har ikke bekreftet noen adresse ennå.",
    confirmed: "Bekreftet",
    waiting: "Venter på at du åpner lenken",
    remove: "Fjern",
    removeLabel: "Fjern {{address}}",
    removed: "{{address}} starter ikke lenger arbeid.",
    removeFailed: "Kunne ikke fjerne den. Prøv igjen.",
    label: "Legg til en adresse",
    hint: "Du får en e-post med en lenke som virker i et døgn.",
    add: "Send lenken",
    sent: "Lenken er på vei til {{address}}.",
    again: "Send på nytt",
    confirmTitle: "Bekreft adressen din",
    confirmBody:
      "E-post fra adressen denne lenken ble sendt til, kommer til å starte arbeid i ditt navn. Bekreft den bare hvis du har bedt om denne lenken, eller en eier har sendt den til deg.",
    confirm: "Bekreft",
    done: "E-post fra {{address}} starter nå arbeid.",
    expired:
      "Denne lenken er for gammel, allerede brukt eller sendt til kontoen til noen andre. Be om en ny nedenfor.",
    confirmFailed: "Kunne ikke bekrefte den. Prøv igjen.",
  },
  link: {
    noMailbox:
      "Ingen Bot du kan skrive til har en e-postadresse ennå, så ingenting kan sende lenken.",
    tooMany:
      "Det er for mange adresser eller lenker for nå. Prøv igjen om en time, eller fjern en.",
    taken: "Denne adressen er allerede bekreftet for en konto.",
    unsent: "E-posten kunne ikke sendes. Sjekk adressen og prøv igjen.",
    failed: "Kunne ikke sende lenken. Prøv igjen.",
  },
  notice: {
    list: "E-post i ditt navn",
    title: {
      unproven: "Det kom en e-post i ditt navn som ikke kunne bekreftes",
      unknown: "En e-post i ditt navn startet ingenting",
      automated: "En automatisk e-post i ditt navn startet ingenting",
      rights: "Du kan ikke gi {{name}} arbeid på e-post",
      large: "E-posten din var for stor for {{name}}",
      many: "Du sendte {{name}} mange e-poster på en time",
      read: "{{name}} kunne ikke lese e-posten din",
      work: "{{name}} gjorde ikke ferdig arbeidet fra e-posten din",
      unsent: "Svaret fra {{name}} på e-posten din har kanskje ikke kommet fram",
    },
    body: {
      unproven:
        "Ingenting startet, og ingen fikk svar. Hvis du sendte den, sett adressen til {{name}} under Til og send den på nytt. Sto den der allerede, ga e-posttjenesten din ikke noe bevis på at det var deg, så skriv fra en annen av adressene dine. Hvis du ikke sendte den, har noen brukt adressen din.",
      unknown: "Send den på nytt fra en adresse du har bekreftet.",
      automated:
        "Du trenger ikke gjøre noe, med mindre du skrev den selv. Da sender du den på nytt som en ny e-post.",
      rights: "Be en eier om rett til å gi denne Boten arbeid, og send den så på nytt.",
      large:
        "E-post på inntil {{size}} MB tas imot. Send den med mindre filer, eller legg dem til i chatten.",
      many_one:
        "Denne var over grensen på {{count}} i timen, og det ble ikke jobbet med den. Send den på nytt senere.",
      many_other:
        "Denne var over grensen på {{count}} i timen, og det ble ikke jobbet med den. Send den på nytt senere.",
      read: "Den er ikke lenger i postkassen, eller avsenderen kunne ikke bekreftes på nytt. Send den en gang til.",
      work: "Åpne chatten for å se hvor langt det kom, eller send e-posten på nytt.",
      unsent: "Det ble ikke sendt en gang til. Du kan lese det i chatten.",
    },
    line: "«{{subject}}» til {{address}}, {{when}}",
    seen: "Ferdig",
    seenFailed: "Kunne ikke legge den bort. Prøv igjen.",
  },
  chat: {
    line: "E-post fra {{name}}: {{subject}}",
    noSubject: "E-post fra {{name}}",
    files: "Fulgte med: {{files}}",
  },
  letter: {
    answer: "{{name}} svarte på dette i Novogent. Hele samtalen: {{url}}",
    confirmSubject: "Bekreft e-postadressen din for Novogent",
    confirm:
      "Hei,\n\nhvis du bekrefter {{address}}, kan du videresende e-post til {{name}} fra den og få svaret her.\n\nÅpne denne lenken mens du er logget inn på din egen Novogent-konto. Den virker i et døgn:\n{{url}}\n\nHvis du ikke vet hva dette gjelder, trenger du ikke gjøre noe.",
  },
};
