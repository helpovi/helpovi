import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "E-mailadres",
  open: "E-mailadres van {{name}}",
  none: "Nog geen",
  intro:
    "Stuur een e-mail door aan {{name}}, schrijf erboven wat je wilt, en het antwoord komt terug in dezelfde e-mailthread, alleen aan jou. Het werk staat ook hier in de app.",
  loadError: "Het e-mailadres laden is niet gelukt.",
  notSetUp: {
    title: "{{name}} heeft nog geen e-mailadres",
    body: "Een eigenaar kan er een instellen met een postvak dat je al hebt.",
  },
  address: {
    copy: "Adres kopiëren",
    copied: "Gekopieerd",
    contact: "Opslaan als contact",
    looked: "Gecontroleerd: {{when}}",
    soon: "Het postvak wordt binnen een minuut gecontroleerd.",
    behind: "Postvak: {{mailbox}}",
  },
  mine: {
    counts: "E-mail die je vanaf {{addresses}} stuurt, start werk.",
    none: "Nog geen e-mail van jou start werk. Bevestig eerst het adres waarvandaan je schrijft.",
    open: "Je e-mailadressen",
  },
  trouble: {
    signIn:
      "Het postvak accepteert het wachtwoord niet meer. E-mail wacht daar tot je een nieuw invoert.",
    unreachable: "Het postvak is nu niet bereikbaar. E-mail wacht daar.",
    channel:
      "Deze Bot beantwoordt e-mail nu als berichtenapp. Zet Email daar uit, of haal dit adres weg.",
    missing: "De inlog van het postvak is weg. Stel het adres opnieuw in.",
  },
  setUp: {
    title: "Gebruik een postvak dat je hebt",
    change: "Postvak wijzigen",
    note: "Neem er een die bij deze Bot hoort, zoals een nieuw postvak dat je ervoor hebt geopend. {{name}} leest alleen nieuwe e-mail die aan het adres is gestuurd en laat de rest met rust.",
    mailbox: "Postvak",
    mailboxHint: "Het adres waarmee je erin inlogt",
    invalid: "Schrijf een volledig adres, zoals ada@company.com.",
    password: "Het wachtwoord ervan",
    passwordHint:
      "Gmail, iCloud, Yahoo en de meeste diensten met inloggen in twee stappen willen hier een app-wachtwoord. Dat maak je in de beveiligingsinstellingen van het postvak.",
    imap: "Server voor inkomende e-mail (IMAP)",
    smtp: "Server voor uitgaande e-mail (SMTP)",
    serverHint: "Je e-maildienst noemt beide op zijn helppagina’s.",
    other: "Mensen schrijven naar een ander adres",
    otherHint:
      "Alleen als e-mail voor dat adres in dit postvak binnenkomt, zoals een doorstuuradres van je eigen domein. Laat het anders leeg.",
    submit: "Instellen",
    working: "Inloggen op het postvak. Dit kan een minuut duren.",
    done: "{{name}} heeft nu een e-mailadres.",
    failed: "Instellen is niet gelukt. Probeer het opnieuw.",
  },
  refused: {
    signIn: "Het postvak accepteerde dit adres en wachtwoord niet.",
    unreachable: "De mailserver antwoordde niet. Controleer de namen van de twee servers.",
    channel: "Een Bot beantwoordt dit postvak al als berichtenapp. Zet daar eerst Email uit.",
    missing: "De inlog kon niet worden opgeslagen. Probeer het opnieuw.",
    receiver:
      "Dit postvak laat nog niet zien wie een e-mail echt heeft gestuurd, dus een vervalser zou de Bot werk kunnen geven. Stuur er minstens drie e-mails heen vanaf twee verschillende e-maildiensten en probeer het opnieuw. Blijft het zo, neem dan een postvak van een andere dienst.",
    taken: "Een andere Bot krijgt deze e-mail al. Kies een ander adres.",
  },
  turnOff: {
    action: "Het adres weghalen",
    title: "Het adres weghalen?",
    body: "{{name}} leest en beantwoordt geen e-mail meer, en het wachtwoord van het postvak wordt hier verwijderd. Het postvak houdt de e-mail.",
    confirm: "Weghalen",
    done: "Het adres is weggehaald.",
    failed: "Weghalen is niet gelukt. Probeer het opnieuw.",
  },
  others: {
    title: "E-mail van anderen",
    note: "Deze e-mail heeft niets gestart en niemand kreeg antwoord. Ze staan 30 dagen in de lijst.",
    empty: "Er is geen andere e-mail binnengekomen.",
    loadError: "De andere e-mail laden is niet gelukt.",
    noSubject: "Geen onderwerp",
    reason: {
      unknown: "Niemand hier heeft dit adres bevestigd",
      automated: "Automatisch verstuurd, zoals een afwezigheidsbericht",
      unproven: "De afzender kon niet worden geverifieerd",
      rights: "Die persoon mag de Bot geen werk geven",
      large: "Groter dan {{size}} MB",
      many: "Meer dan {{count}} e-mails van deze persoon in een uur",
    },
    add: "De afzender toevoegen",
    addTitle: "Van wie is dit adres?",
    addNote:
      "{{address}} krijgt een e-mail met een link. Zodra die persoon die hier ingelogd opent, start e-mail vanaf dat adres werk. Deze e-mail wordt niet verwerkt, dus vraag om hem opnieuw te sturen.",
    person: "Persoon",
    choose: "Kies een persoon",
    send: "De link versturen",
    sent: "De link is onderweg naar {{address}}.",
    delete: "Verwijderen",
    deleteLabel: "De e-mail “{{subject}}” verwijderen",
    deleted: "Naar de prullenbak van het postvak verplaatst.",
    onlyHere: "Van deze lijst gehaald. De e-mail zelf staat nog in het postvak.",
    deleteFailed: "Verwijderen is niet gelukt. Probeer het opnieuw.",
  },
  my: {
    title: "Je e-mailadressen",
    row: "E-mail die je vanaf een van deze naar een Bot stuurt, start werk",
    intro:
      "Een Bot met een e-mailadres werkt aan wat je ernaar doorstuurt. Die ziet een e-mail alleen als van jou als hij komt vanaf een adres dat je hier hebt bevestigd. De tekst blijft dan in je chat, en afzender en onderwerp worden 90 dagen bewaard zodat je volgende e-mail in dezelfde thread daar verdergaat.",
    loadError: "Je adressen laden is niet gelukt.",
    empty: "Je hebt nog geen adres bevestigd.",
    confirmed: "Bevestigd",
    waiting: "Wacht tot je de link opent",
    remove: "Verwijderen",
    removeLabel: "{{address}} verwijderen",
    removed: "{{address}} start geen werk meer.",
    removeFailed: "Verwijderen is niet gelukt. Probeer het opnieuw.",
    label: "Een adres toevoegen",
    hint: "Je krijgt een e-mail met een link die een dag werkt.",
    add: "De link versturen",
    sent: "De link is onderweg naar {{address}}.",
    again: "Opnieuw versturen",
    confirmTitle: "Bevestig je adres",
    confirmBody:
      "E-mail vanaf het adres waarheen deze link is gestuurd, start werk op jouw naam. Bevestig alleen als je om deze link hebt gevraagd of een eigenaar hem voor je heeft gestuurd.",
    confirm: "Bevestigen",
    done: "E-mail vanaf {{address}} start nu werk.",
    expired:
      "Deze link is te oud, al gebruikt of naar het account van iemand anders gestuurd. Vraag hieronder een nieuwe.",
    confirmFailed: "Bevestigen is niet gelukt. Probeer het opnieuw.",
  },
  link: {
    noMailbox:
      "Nog geen Bot waaraan je kunt schrijven heeft een e-mailadres, dus niets kan de link versturen.",
    tooMany:
      "Dat zijn voorlopig te veel adressen of links. Probeer het over een uur opnieuw of verwijder er een.",
    taken: "Dit adres is al voor een account bevestigd.",
    unsent: "De e-mail kon niet worden verstuurd. Controleer het adres en probeer het opnieuw.",
    failed: "De link versturen is niet gelukt. Probeer het opnieuw.",
  },
  notice: {
    list: "E-mail op jouw naam",
    title: {
      unproven: "Er kwam een e-mail op jouw naam binnen die niet kon worden geverifieerd",
      unknown: "Een e-mail op jouw naam heeft niets gestart",
      automated: "Een automatische e-mail op jouw naam heeft niets gestart",
      rights: "Je kunt {{name}} geen werk per e-mail geven",
      large: "Je e-mail was te groot voor {{name}}",
      many: "Je hebt {{name}} veel e-mails in een uur gestuurd",
      read: "{{name}} kon je e-mail niet lezen",
      work: "{{name}} heeft het werk uit je e-mail niet afgemaakt",
      unsent: "Het antwoord van {{name}} op je e-mail is misschien niet aangekomen",
    },
    body: {
      unproven:
        "Er is niets gestart en niemand kreeg antwoord. Heb jij de e-mail gestuurd, zet dan het adres van {{name}} bij Aan en stuur hem opnieuw. Stond het daar al, dan gaf je e-maildienst geen bewijs dat jij het was, dus schrijf vanaf een ander adres van jou. Heb je hem niet gestuurd, dan heeft iemand je adres gebruikt.",
      unknown: "Stuur hem opnieuw vanaf een adres dat je hebt bevestigd.",
      automated:
        "Er hoeft niets te gebeuren, tenzij je het zelf schreef. Stuur het dan opnieuw als nieuwe e-mail.",
      rights:
        "Vraag een eigenaar om het recht om deze Bot werk te geven en stuur de e-mail opnieuw.",
      large:
        "E-mail tot {{size}} MB wordt aangenomen. Stuur hem met kleinere bestanden of voeg die toe in de chat.",
      many: "Deze kwam boven de {{count}} per uur en is niet verwerkt. Stuur hem later opnieuw.",
      read: "De e-mail staat niet meer in het postvak, of de afzender kon niet opnieuw worden geverifieerd. Stuur hem nog een keer.",
      work: "Open de chat om te zien hoe ver het kwam, of stuur de e-mail opnieuw.",
      unsent: "Het antwoord is niet nog een keer verstuurd. Je kunt het in de chat lezen.",
    },
    line: "“{{subject}}” aan {{address}}, {{when}}",
    seen: "Klaar",
    seenFailed: "Wegleggen is niet gelukt. Probeer het opnieuw.",
  },
  chat: {
    line: "E-mail van {{name}}: {{subject}}",
    noSubject: "E-mail van {{name}}",
    files: "Meegestuurd: {{files}}",
  },
  letter: {
    answer: "{{name}} heeft dit in Novogent beantwoord. Het hele gesprek: {{url}}",
    confirmSubject: "Bevestig je e-mailadres voor Novogent",
    confirm:
      "Hallo,\n\nals je {{address}} bevestigt, kun je vanaf dat adres e-mail doorsturen aan {{name}} en hier het antwoord krijgen.\n\nOpen deze link terwijl je bent ingelogd op je eigen Novogent-account. Hij werkt een dag:\n{{url}}\n\nWeet je niet waar dit over gaat, doe dan niets.",
  },
};
