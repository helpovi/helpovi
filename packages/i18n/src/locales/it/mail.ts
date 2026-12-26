import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "Indirizzo email",
  open: "Indirizzo email di {{name}}",
  none: "Ancora nessuno",
  intro:
    "Inoltra un’email a {{name}}, scrivi sopra cosa vuoi e la risposta torna nello stesso thread, solo a te. Trovi il lavoro anche qui nell’app.",
  loadError: "Impossibile caricare l’indirizzo email.",
  notSetUp: {
    title: "{{name}} non ha ancora un indirizzo email",
    body: "Un proprietario può configurarne uno con una casella email che hai già.",
  },
  address: {
    copy: "Copia l’indirizzo",
    copied: "Copiato",
    contact: "Salva come contatto",
    looked: "Ultimo controllo: {{when}}",
    soon: "La casella viene controllata entro un minuto.",
    behind: "Casella: {{mailbox}}",
  },
  mine: {
    counts: "Le email che invii da {{addresses}} fanno partire il lavoro.",
    none: "Nessuna delle tue email fa ancora partire un lavoro. Conferma prima l’indirizzo da cui scrivi.",
    open: "I tuoi indirizzi email",
  },
  trouble: {
    signIn:
      "La casella non accetta più la sua password. Le email aspettano lì finché non ne inserisci una nuova.",
    unreachable: "La casella al momento non è raggiungibile. Le email aspettano lì.",
    channel:
      "Questo Bot ora risponde alle email come app di messaggistica. Disattiva lì Email, oppure togli questo indirizzo.",
    missing: "L’accesso alla casella non c’è più. Configura di nuovo l’indirizzo.",
  },
  setUp: {
    title: "Usa una casella che hai",
    change: "Cambia la casella",
    note: "Scegline una che appartiene a questo Bot, per esempio una nuova casella aperta apposta. {{name}} legge solo le nuove email inviate al suo indirizzo e lascia stare il resto.",
    mailbox: "Casella email",
    mailboxHint: "L’indirizzo con cui vi accedi",
    invalid: "Scrivi un indirizzo completo, per esempio ada@company.com.",
    password: "La sua password",
    passwordHint:
      "Gmail, iCloud, Yahoo e la maggior parte dei servizi con accesso in due passaggi qui vogliono una password per le app. La crei nelle impostazioni di sicurezza della casella.",
    imap: "Server email in arrivo (IMAP)",
    smtp: "Server email in uscita (SMTP)",
    serverHint: "Il tuo servizio email indica entrambi nelle pagine di assistenza.",
    other: "Le persone scrivono a un altro indirizzo",
    otherHint:
      "Solo quando le email per quell’indirizzo arrivano in questa casella, come un indirizzo di inoltro del tuo dominio. Altrimenti lascia vuoto.",
    submit: "Configura",
    working: "Accesso alla casella in corso. Può richiedere un minuto.",
    done: "Ora {{name}} ha un indirizzo email.",
    failed: "Impossibile configurarlo. Riprova.",
  },
  refused: {
    signIn: "La casella non ha accettato questo indirizzo e questa password.",
    unreachable: "Il server email non ha risposto. Controlla i nomi dei due server.",
    channel:
      "Un Bot risponde già a questa casella come app di messaggistica. Disattiva prima lì Email.",
    missing: "Impossibile salvare l’accesso. Riprova.",
    receiver:
      "Questa casella non mostra ancora chi ha davvero inviato un’email, quindi un falsario potrebbe dare lavoro al Bot. Inviale almeno tre email da due servizi email diversi e riprova. Se resta così, usa una casella di un altro servizio.",
    taken: "Queste email le riceve già un altro Bot. Scegli un altro indirizzo.",
  },
  turnOff: {
    action: "Togli l’indirizzo",
    title: "Togliere l’indirizzo?",
    body: "{{name}} non legge più le email e non risponde, e la password della casella viene rimossa qui. La casella conserva le sue email.",
    confirm: "Togli",
    done: "Indirizzo tolto.",
    failed: "Impossibile toglierlo. Riprova.",
  },
  others: {
    title: "Email di altri",
    note: "Queste email non hanno fatto partire nulla e nessuno ha ricevuto risposta. Restano elencate per 30 giorni.",
    empty: "Non sono arrivate altre email.",
    loadError: "Impossibile caricare le altre email.",
    noSubject: "Nessun oggetto",
    reason: {
      unknown: "Nessuno qui ha confermato questo indirizzo",
      automated: "Inviata da una macchina, per esempio una risposta di assenza",
      unproven: "Impossibile verificare il mittente",
      rights: "Questa persona non può assegnare lavoro al Bot",
      large: "Più grande di {{size}} MB",
      many: "Più di {{count}} email da questa persona in un’ora",
    },
    add: "Aggiungi il mittente",
    addTitle: "Di chi è l’indirizzo?",
    addNote:
      "{{address}} riceve un’email con un link. Quando questa persona lo apre qui, con l’accesso effettuato, le email da quell’indirizzo fanno partire il lavoro. Questa email non viene lavorata, quindi chiedi di inviarla di nuovo.",
    person: "Persona",
    choose: "Scegli una persona",
    send: "Invia il link",
    sent: "Il link sta arrivando a {{address}}.",
    delete: "Elimina",
    deleteLabel: "Elimina l’email “{{subject}}”",
    deleted: "Spostata nel cestino della casella.",
    onlyHere: "Tolta da questo elenco. L’email è ancora nella casella.",
    deleteFailed: "Impossibile eliminarla. Riprova.",
  },
  my: {
    title: "I tuoi indirizzi email",
    row: "Le email che invii a un Bot da uno di questi fanno partire il lavoro",
    intro:
      "Un Bot con un indirizzo email lavora su ciò che gli inoltri. Considera tua un’email solo se arriva da un indirizzo che hai confermato qui. Le sue parole restano poi nella tua chat, e mittente e oggetto vengono conservati per 90 giorni, così la tua prossima email nello stesso thread prosegue lì.",
    loadError: "Impossibile caricare i tuoi indirizzi.",
    empty: "Non hai ancora confermato nessun indirizzo.",
    confirmed: "Confermato",
    waiting: "In attesa che tu apra il link",
    remove: "Rimuovi",
    removeLabel: "Rimuovi {{address}}",
    removed: "{{address}} non fa più partire il lavoro.",
    removeFailed: "Impossibile rimuoverlo. Riprova.",
    label: "Aggiungi un indirizzo",
    hint: "Ricevi un’email con un link valido per un giorno.",
    add: "Invia il link",
    sent: "Il link sta arrivando a {{address}}.",
    again: "Invia di nuovo",
    confirmTitle: "Conferma il tuo indirizzo",
    confirmBody:
      "Le email dall’indirizzo a cui è stato inviato questo link faranno partire il lavoro a tuo nome. Confermalo solo se hai chiesto tu il link o se te l’ha inviato un proprietario.",
    confirm: "Conferma",
    done: "Le email da {{address}} ora fanno partire il lavoro.",
    expired:
      "Il link è troppo vecchio, è già stato usato o è stato inviato all’account di un’altra persona. Chiedine uno nuovo qui sotto.",
    confirmFailed: "Impossibile confermarlo. Riprova.",
  },
  link: {
    noMailbox:
      "Nessun Bot a cui puoi scrivere ha ancora un indirizzo email, quindi nulla può inviare il link.",
    tooMany: "Per ora sono troppi indirizzi o link. Riprova tra un’ora o rimuovine uno.",
    taken: "Questo indirizzo è già confermato per un account.",
    unsent: "Email non inviata. Controlla l’indirizzo e riprova.",
    failed: "Impossibile inviare il link. Riprova.",
  },
  notice: {
    list: "Email a tuo nome",
    title: {
      unproven: "È arrivata un’email a tuo nome e non è stato possibile verificarla",
      unknown: "Un’email a tuo nome non ha fatto partire nulla",
      automated: "Un’email automatica a tuo nome non ha fatto partire nulla",
      rights: "Non puoi assegnare lavoro a {{name}} via email",
      large: "La tua email era troppo grande per {{name}}",
      many: "Hai inviato a {{name}} molte email in un’ora",
      read: "{{name}} non ha potuto leggere la tua email",
      work: "{{name}} non ha finito il lavoro dalla tua email",
      unsent: "La risposta di {{name}} alla tua email potrebbe non essere arrivata",
    },
    body: {
      unproven:
        "Non è partito nulla e nessuno ha ricevuto risposta. Se l’hai inviata tu, metti l’indirizzo di {{name}} in A e inviala di nuovo. Se c’era già, il tuo servizio email non ha dato prova che fossi tu, quindi scrivi da un altro tuo indirizzo. Se non l’hai inviata tu, qualcuno ha usato il tuo indirizzo.",
      unknown: "Inviala di nuovo da un indirizzo che hai confermato.",
      automated:
        "Non devi fare nulla, a meno che non l’abbia scritta tu. In quel caso inviala di nuovo come nuova email.",
      rights:
        "Chiedi a un proprietario il permesso di assegnare lavoro a questo Bot, poi invia di nuovo.",
      large:
        "Sono accettate email fino a {{size}} MB. Inviala con file più piccoli o aggiungili nella chat.",
      many: "Questa ha superato il limite di {{count}} all’ora e non è stata lavorata. Inviala di nuovo più tardi.",
      read: "Non è più nella casella, oppure non è stato possibile verificare di nuovo il mittente. Inviala ancora una volta.",
      work: "Apri la chat per vedere fin dove è arrivato, oppure invia di nuovo l’email.",
      unsent: "Non è stata inviata una seconda volta. Puoi leggerla nella chat.",
    },
    line: "“{{subject}}” a {{address}}, {{when}}",
    seen: "Fatto",
    seenFailed: "Impossibile metterla via. Riprova.",
  },
  chat: {
    line: "Email, mittente {{name}}: {{subject}}",
    noSubject: "Email, mittente: {{name}}",
    files: "Con essa: {{files}}",
  },
  letter: {
    answer: "{{name}} ha risposto in Novogent. L’intera conversazione: {{url}}",
    confirmSubject: "Conferma il tuo indirizzo email per Novogent",
    confirm:
      "Ciao,\n\nse confermi {{address}}, puoi inoltrare email a {{name}} da quell’indirizzo e ricevere qui la risposta.\n\nApri questo link, con l’accesso al tuo account Novogent. Vale per un giorno:\n{{url}}\n\nSe non sai di cosa si tratta, non fare nulla.",
  },
};
