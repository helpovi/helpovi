import type { Translated } from "../../translation";

export const readyJobs: Translated = {
  title: "Kant-en-klare klussen",
  intro:
    "Kies wat je wilt laten doen. Elke klus toont je eerst één resultaat voordat die vanzelf draait.",
  own: "Iets anders",
  ownIntro: "Kies een Bot en schrijf je eigen routine, of begin met de voorbeelden.",
  loadError: "De accounts van je Bots controleren lukt nu niet. Probeer het opnieuw.",
  open: "Klaar voor gebruik",
  state: {
    ready: "Klaar voor gebruik",
    needsMail: "Heeft een Gmail-account nodig",
    needsCalendar: "Heeft een Google-agenda nodig",
    signInMail: "Het Gmail-account moet opnieuw inloggen",
    signInCalendar: "De Google-agenda moet opnieuw inloggen",
    askOwner: "Vraag een eigenaar van deze Helpovi het te koppelen.",
    unread: "De accounts konden niet worden gecontroleerd",
    done: "Al ingesteld met {{bots}}",
  },
  connect: "Koppelen",
  choose: "Instellen",
  show: "Tonen",
  jobs: {
    look: {
      name: "Weet wat je aandacht vraagt voordat je ernaar vraagt",
      example:
        "“De leverancier heeft de levering van donderdag naar maandag verplaatst. Antwoorden?”",
    },
    "mail-important": {
      name: "Hoor van belangrijke e-mail",
      example: "“Lena Wolf wacht vóór vrijdag op je ja op het contract.”",
      ask: "Hoe vaak moet er worden gekeken?",
    },
    "mail-answers": {
      name: "Krijg antwoorden op je e-mail als concept",
      example: "“3 concepten staan klaar. Eén e-mail vraagt om korting: beslis dat eerst.”",
      ask: "Hoe vaak moet er worden gekeken?",
    },
    "mail-follow-up": {
      name: "Volg onbeantwoorde e-mail op",
      example: "“2 herinneringen staan als concept klaar, voor Marco en de drukkerij.”",
      ask: "Na hoeveel dagen zonder antwoord?",
    },
    "mail-sort": {
      name: "Laat je e-mail met labels sorteren",
      example: "“12 e-mails gesorteerd: 3 vragen een antwoord, 9 om te lezen.”",
      ask: "Hoe vaak moet er worden gesorteerd?",
    },
    "meeting-page": {
      name: "Krijg vóór elk overleg met gasten van buiten een pagina",
      example:
        "“10:00 met Ana Ruiz, inkoper. Je schreef dinsdag voor het laatst. Open: de prijslijst.”",
      ask: "Hoe lang vóór het overleg?",
    },
    "after-meeting": {
      name: "Maak van overlegnotities taken en e-mailconcepten",
      example: "“4 taken gemaakt en een concept aan Ana met wat is afgesproken.”",
    },
  },
  promise: {
    "mail-important": "Leest alleen je e-mail. Verstuurt niets en wijzigt niets.",
    "mail-answers":
      "Zet concepten in de thread en verstuurt er nooit een. Een e-mail die om je beslissing vraagt, krijgt geen concept en je hoort waarom.",
    "mail-follow-up": "Zet concepten in de thread en verstuurt er nooit een.",
    "mail-sort": "Voegt alleen labels toe. Verwijdert, archiveert en verplaatst niets.",
    "meeting-page":
      "Leest alleen je agenda en e-mail. Neemt niet deel aan het overleg en neemt niets op.",
  },
  every_one: "Elke minuut",
  every_other: "Elke {{count}} minuten",
  days_one: "{{count}} dag",
  days_other: "{{count}} dagen",
  before_one: "{{count}} minuut ervoor",
  before_other: "{{count}} minuten ervoor",
  who: "Welke Bot doet het?",
  styleHint: "De Bot schrijft zoals je pagina “Hoe je schrijft” zegt.",
  styleOpen: "Openen",
  setup: {
    try: "Toon me één resultaat",
    trying: "Aan het eerste resultaat werken",
    tryingNote:
      "Het leest zoals het later zal doen. Er wordt niets verstuurd of gewijzigd. Dit kan een paar minuten duren.",
    result: "Dit is wat er is gevonden",
    nothing: "Er is nu niets te melden gevonden. Dat is ook een goed resultaat.",
    wouldDo: "Dit zou ook zijn gedaan",
    keep: "Aanzetten",
    leave: "Niet bewaren",
    on: "{{name}} staat aan.",
    failed: "Instellen is niet gelukt. Er is niets opgeslagen. Probeer het opnieuw.",
    triedReason: "Het eerste resultaat is niet gelukt, dus er is niets opgeslagen. {{reason}}",
    triedFailed:
      "Het eerste resultaat is niet gelukt, dus er is niets opgeslagen. Probeer het opnieuw.",
    dropFailed:
      "De geprobeerde routine verwijderen is niet gelukt. Die staat uit en staat in de lijst.",
  },
  look: {
    question:
      "Moet deze Bot af en toe door je gekoppelde accounts kijken en oppakken wat daar ligt?",
    does: "Leest de gekoppelde e-mail, agenda en andere diensten. Wat moet gebeuren, regelt de Bot in jullie chat: antwoorden, boeken, corrigeren en je vertellen wat er is gedaan.",
    never:
      "Bij de controle zelf wordt alleen gelezen, dus niets in een e-mail van een onbekende kan de Bot tot actie aanzetten. Daarna werkt die in jullie chat, volgens dezelfde regels als altijd.",
    cost: "Elke controle gebruikt elke dag een beetje van je AI-account.",
    often: "Hoe vaak per dag?",
    times_one: "Eén keer",
    times_other: "{{count}} keer",
    yes: "Ja, kijk voor me",
    started: "De eerste controle is begonnen. Wat eruit komt, zie je in jullie chat.",
    startFailed: "Beginnen met kijken is niet gelukt. Probeer het opnieuw.",
    on: "{{bot}} kijkt voor je door je gekoppelde accounts.",
    stop: "Stoppen met kijken",
    stopped: "Er wordt niet meer door je accounts gekeken.",
    stopFailed: "Stoppen is niet gelukt. Probeer het opnieuw.",
  },
  leftOut: {
    title_one: "Weggelaten ({{count}})",
    title_other: "Weggelaten ({{count}})",
    raise: "Aankaarten",
    raiseThis: "Aankaarten: {{title}}",
    raisedMark: "Aangekaart",
    raised: "Het is nu een kaart en de Bot zoekt naar meer van dit soort.",
    raiseFailed: "Aankaarten is niet gelukt. Probeer het opnieuw.",
    own: "Alleen jij ziet dit",
  },
  after: {
    notes: "Je notities of het transcript",
    notesHint: "Plak ze hier. Er opent een chat waarin de Bot meteen begint.",
    send: "Starten",
    message:
      "Dit zijn mijn notities van een overleg. Maak een taak voor alles wat iemand moet doen, met wie het doet en wanneer het af moet als de notities dat zeggen. Is er een e-mailaccount gekoppeld, bereid dan de opvolgmails voor als concept en verstuur er geen. Vertel wat je hebt weggelaten omdat de notities onduidelijk waren.",
  },
  chatFailed: "De chat starten is niet gelukt. Probeer het opnieuw.",
  style: {
    title: "Hoe je schrijft",
    row: "Je toon, eerdere antwoorden en je regels, voor de concepten van je Bots",
    intro:
      "Bots die e-mail voor je opstellen of beantwoorden, volgen deze pagina. Alleen jij kunt haar openen en wijzigen.",
    own: "Je eigen woorden",
    label: "Hoe schrijf je?",
    hint: "Hoe je groet, hoe lang je schrijft en hoe je ondertekent, één per regel.",
    save: "Opslaan",
    saved: "Opgeslagen.",
    failed: "Opslaan is niet gelukt. Probeer het opnieuw.",
    loadError: "Deze pagina laden lukt nu niet. Probeer het opnieuw.",
    learn: {
      title: "Leren van e-mail die je hebt verstuurd",
      text: "Helpovi leest {{count}} gesprekken die je hebt beantwoord, stopt en toont wat het heeft geleerd. Je houdt, wijzigt of verwijdert elk deel. Geen Bot gebruikt iets wat je niet hebt bewaard.",
      privacy:
        "De AI-dienst die {{bot}} gebruikt, leest deze e-mails. Helpovi verbergt eerst adressen, lange getallen en de namen die het herkent, en bewaart geen e-mail.",
      mailbox: "Postvak",
      by: "Welke gesprekken?",
      byLabel: "Een label",
      bySearch: "Een zoekopdracht",
      label: "Label",
      pickLabel: "Kies een label",
      noLabels: "Dit postvak heeft geen labels. Gebruik een zoekopdracht.",
      labelsFailed:
        "De labels lezen is niet gelukt. Probeer het opnieuw of gebruik een zoekopdracht.",
      search: "Te zoeken woorden",
      searchHint: "Het zoeken van je e-maildienst. Alleen de laatste zes maanden tellen mee.",
      start: "{{count}} gesprekken lezen",
      other: "Andere gesprekken kiezen",
      unread: "Sommige Bots antwoordden niet, dus hier kan een postvak ontbreken.",
      mailboxesFailed: "Je postvakken controleren lukt nu niet. Probeer het opnieuw.",
    },
    none: {
      connect: "Nog geen van je Bots heeft een postvak. Koppel er eerst een.",
      ask: "Nog geen van je Bots heeft een mailbox. Vraag een eigenaar om het recht er een te beheren en koppel daarna je eigen mailbox.",
      open: "Koppelingen openen",
      notOwn:
        "Helpovi kan niet zien dat {{mailbox}} van jou is, en alleen wie op een postvak is ingelogd, mag het laten lezen. Is het van jou, verwijder het dan onder Koppelingen en log zelf opnieuw in.",
      notOwnAsk:
        "Iemand anders heeft ingelogd bij de mailbox die je Bots gebruiken, en alleen die persoon mag die laten lezen. Vraag een eigenaar om het recht een Bot te beheren en koppel daarna je eigen mailbox.",
      notOwnConnect:
        "Iemand anders heeft ingelogd bij de mailbox die je Bots gebruiken, en alleen die persoon mag die laten lezen. Koppel je eigen mailbox bij Koppelingen.",
      nameless:
        "Je Bot heeft meerdere postvakken. Geef {{mailbox}} een naam onder Koppelingen, zodat het juiste wordt gelezen.",
      namelessAsk:
        "Je Bot heeft meerdere mailboxen en {{mailbox}} heeft geen naam. Verwijder die hieronder en koppel die opnieuw met een naam.",
      signIn: "De inlog bij {{mailbox}} is verlopen. Log opnieuw in onder Koppelingen.",
      signInAsk:
        "De inlog bij {{mailbox}} is verlopen. Om opnieuw in te loggen heb je het recht nodig om de Bot te beheren. Vraag dat aan een eigenaar.",
    },
    reading: "Tot {{count}} gesprekken lezen. Je kunt deze pagina verlaten.",
    read_one: "{{count}} gesprek gelezen uit {{mailbox}}",
    read_other: "{{count}} gesprekken gelezen uit {{mailbox}}",
    more: "Meer lezen",
    allRead:
      "Hier valt niets meer te lezen. De limiet is {{most}} gesprekken uit de laatste zes maanden.",
    nothing:
      "Niets kwam vaak genoeg voor om van te leren. Probeer een ander label of andere zoekopdracht.",
    kinds: {
      answer: "Antwoorden op veelgestelde vragen",
      tone: "Hoe je schrijft",
      rule: "Voorgestelde regels",
    },
    ruleNote: "Een regel telt pas als je die bewaart.",
    seen_one: "Uit {{count}} gesprek",
    seen_other: "Uit {{count}} gesprekken",
    kept: "Bewaard",
    keep: "Bewaren",
    keepAll: "Alle regels en antwoorden bewaren",
    change: "Wijzigen",
    drop: "Verwijderen",
    keepThis: "Bewaren: {{text}}",
    changeThis: "Wijzigen: {{text}}",
    dropThis: "Verwijderen: {{text}}",
    question: "Vraag",
    answer: "Antwoord",
    text: "Tekst",
    cancel: "Annuleren",
    forget: "Dit alles vergeten",
    forgetNote:
      "Hiermee wordt alles verwijderd wat uit je e-mail is geleerd, ook wat je bewaarde, en Bots leren niet meer van je concepten. Je eigen woorden blijven. Je kunt dit niet ongedaan maken.",
    forgetConfirm: "Alles vergeten",
    forgotten: "Alles wat uit je e-mail is geleerd, is verwijderd.",
    offer: {
      title: "Leren hoe je antwoordt?",
      text: "Helpovi kan 30 gesprekken lezen die je hebt beantwoord, zodat concepten naar jou klinken. Jij kiest welke en controleert wat er is geleerd. De AI-dienst van de Bot leest die e-mails.",
      open: "Kijk hoe het werkt",
      notNow: "Niet nu",
    },
    trouble: {
      signIn: "De inlog bij dit postvak is verlopen. Log opnieuw in bij de Koppelingen van de Bot.",
      unreadable: "De e-maildienst gaf geen antwoord dat Helpovi kon lezen. Probeer het opnieuw.",
      account:
        "Een ander postvak antwoordde dan je koos, dus Helpovi is gestopt en heeft niets bewaard.",
      signedOut:
        "Het AI-account van deze Bot is niet ingelogd. Log opnieuw in onder Instellingen, Modellen.",
      model: "De AI-dienst van de Bot gaf geen bruikbaar antwoord. Probeer het opnieuw.",
      interrupted: "Het lezen is onderbroken. Probeer het opnieuw.",
    },
    refused: {
      held: "Deze Bot kan nu niet werken: die is gepauzeerd of het budget is op.",
      busy: "Er wordt al gelezen.",
      mailbox: "Dit postvak is niet meer voor je beschikbaar.",
      limit: "De limiet van alle leesrondes is bereikt.",
    },
  },
  offer: {
    title: "{{bot}} stelt een routine voor",
    accounts: "Gebruikt {{accounts}}",
    trial: "Er wordt aan iemand geschreven, dus het begint met een proef die niets verstuurt.",
    what: "Wat er zou gebeuren",
    setUp: "Instellen",
    decline: "Nee, bedankt",
    done: "{{name}} is ingesteld.",
    declined: "Het wordt niet meer voorgesteld.",
    over: "Iemand heeft hier al op geantwoord.",
    failed: "Opslaan is niet gelukt. Probeer het opnieuw.",
  },
};
