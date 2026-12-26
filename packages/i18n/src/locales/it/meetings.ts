import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Note per {{company}}",
  notice:
    "Ciao, sono un assistente IA di {{company}} e prendo appunti in questa chiamata per la persona che me l’ha chiesto. Leggo i sottotitoli di Google e non registro audio né video. Per non far prendere appunti, rimuovimi dalla chiamata.",
  title: "Note delle riunioni",
  untitled: "Chiamata Google Meet",
  intro:
    "Manda {{name}} a una chiamata Google Meet che avvii o a cui hai un invito. Dopo trovi qui un riepilogo, le decisioni e le attività.",
  loadError: "Impossibile caricare le tue riunioni.",
  setUp: {
    title: "Prepara {{name}} per le chiamate",
    body: "{{name}} ha bisogno del componente aggiuntivo Google Meet per Hermes Agent e di un browser proprio. Il download richiede alcuni minuti e non costa nulla.",
    action: "Configura",
    working: "Preparazione per le chiamate. Richiede alcuni minuti, e puoi lasciare questa pagina.",
    failed:
      "La configurazione non è terminata. Controlla che il server abbia connessione e spazio libero e riprova.",
    failedStart: "Impossibile avviare la configurazione.",
    owner: "Prima deve configurarlo un proprietario. Basta un clic in questa pagina.",
  },
  unfit: {
    title: "{{name}} non può partecipare alle chiamate da qui",
    body: "Il suo computer, o la versione del componente aggiuntivo Google Meet che contiene, non è compatibile. Un aggiornamento di Novogent potrebbe risolverlo.",
  },
  away: "Il computer di {{name}} al momento non risponde, quindi non può partecipare a una chiamata.",
  noRight:
    "Qui puoi leggere le tue note. Per mandare {{name}} a una chiamata serve il permesso di assegnargli lavoro.",
  start: {
    title: "Prendi appunti in una chiamata",
    link: "Link di Google Meet",
    linkHint: "Una chiamata alla volta, per esempio meet.google.com/abc-defg-hij",
    language: "Lingua parlata nella chiamata",
    action: "Prendi appunti",
    failed: "Impossibile mandare {{name}} alla chiamata. Riprova.",
    refused: {
      link: "Non è il link di una chiamata Google Meet. Copialo dall’invito o dalla chiamata.",
      busy: "Un Bot è già in una chiamata per una persona qui. Si prendono appunti in una sola chiamata alla volta.",
      held: "{{name}} è in pausa, oppure il suo budget del mese è esaurito.",
      notReady: "{{name}} non è ancora pronto per le chiamate. Riguarda questa pagina tra poco.",
    },
  },
  upcoming: {
    title: "Dal tuo calendario",
    footer: "Chiamate nelle prossime 24 ore. Scegline una, poi premi Prendi appunti.",
    none: "Nessuna chiamata Google Meet nelle prossime 24 ore.",
    failed: "Impossibile leggere il tuo calendario.",
    connect: "Collega Google Calendar",
    connectNote: "Così scegli qui una chiamata invece di incollarne il link.",
  },
  facts: {
    title: "Prima di iniziare",
    notice:
      "Prima di tutto {{name}} scrive nella chat della chiamata che prende appunti. Se non può, esce e non ne prende.",
    enters:
      "Entra con un nome che dice che prende appunti, e qualcuno nella chiamata deve ammetterlo. Dopo {{minutes}} minuti alla porta se ne va.",
    server: "Google Meet potrebbe rifiutare un server in un data center. Se succede, lo vedi qui.",
    source:
      "Le note vengono dai sottotitoli di Google, quindi un nome o un numero possono essere sbagliati. Non viene registrato audio né video.",
    kept: "Le parole della chiamata sono conservate per {{days}} giorni, solo per te, poi vengono eliminate. Il servizio IA di {{name}} le legge una volta per scrivere le note.",
  },
  list: {
    title: "Le tue chiamate",
    footer:
      "Le vedi solo tu. Le note restano finché non le elimini o il Bot viene eliminato per sempre.",
    empty: "Ancora nessuna chiamata.",
  },
  stage: {
    starting: "Ingresso nella chiamata",
    waiting: "In attesa di essere ammesso",
    joined: "Avviso alle persone in chiamata",
    noting: "Sta prendendo appunti",
    notingFor_one: "Appunti da un minuto",
    notingFor_many: "Appunti da {{count}} di minuti",
    notingFor_other: "Appunti da {{count}} minuti",
    writing: "Scrittura delle note",
    done: "Le note sono pronte",
    failed: "Note non scritte",
    empty: "Nessuno ha parlato, quindi non ci sono note",
    ended: "Terminata",
  },
  hint: {
    waiting: "Ammettilo dalla chiamata. Il nome che ha lì dice che prende appunti.",
    captions:
      "I sottotitoli di Google non si sono attivati, quindi non viene ancora annotato nulla.",
    language: "I sottotitoli di Google restano in una lingua diversa da quella che hai scelto.",
  },
  reason: {
    nobody: "Nessuno ha ammesso {{name}} entro {{minutes}} minuti, quindi se n’è andato.",
    refused:
      "Google Meet o l’organizzatore hanno rifiutato {{name}}. Può succedere quando il suo computer è un server in un data center.",
    notice:
      "{{name}} non ha potuto scrivere nella chat della chiamata, quindi è uscito senza prendere appunti.",
    over: "Tutti hanno lasciato la chiamata.",
    left: "{{name}} ha lasciato la chiamata prima della fine.",
    removed: "Qualcuno ha rimosso {{name}} dalla chiamata.",
    long: "{{name}} ha lasciato la chiamata dopo {{hours}} ore, il massimo che vi resta.",
    unfit:
      "Il componente aggiuntivo Google Meet è cambiato e {{name}} non può più annunciarsi. Non è entrato.",
    failed: "La connessione alla chiamata si è persa.",
  },
  trouble: {
    held: "{{name}} è in pausa, oppure il suo budget del mese è esaurito. Le parole sono conservate, quindi puoi riprovare.",
    signedOut:
      "Il servizio IA di {{name}} non ha un accesso per questo. Le parole sono conservate, quindi puoi riprovare.",
    model: "Il servizio IA di {{name}} non ha dato una risposta utilizzabile. Riprova.",
    interrupted: "Il computer di {{name}} non ha risposto. Riprova.",
  },
  leave: "Esci ora",
  leaveFailed: "{{name}} non ha ricevuto il messaggio. Se resta, rimuovilo tu dalla chiamata.",
  open: "Apri le note",
  close: "Chiudi",
  again: "Scrivi le note",
  againFailed: "Impossibile iniziare a scrivere. Riprova.",
  loadOne: "Impossibile caricare questa chiamata.",
  gone: "Questa chiamata non c’è più.",
  summary: "Riepilogo",
  decisions: "Decisioni",
  tasks: {
    title: "Attività",
    footer:
      "Una scheda sulla bacheca la vede chiunque lavori lì. Dice chi ha preso in carico l’attività.",
    nobody: "Nessuno è stato nominato",
    outside: "{{who}}, non in questo spazio di lavoro",
    add: "Aggiungi una scheda",
    added: "Sulla bacheca",
    all_one: "Aggiungi una scheda",
    all_many: "Aggiungi {{count}} di schede",
    all_other: "Aggiungi {{count}} schede",
    failed: "Impossibile aggiungere la scheda. Riprova.",
  },
  card: {
    who: "Presa in carico da {{name}}",
    when: "Quando: {{when}}",
    from: "Dalle note di una chiamata: {{title}}",
  },
  words: {
    title: "Cosa è stato detto",
    footer:
      "Conservato fino al {{date}}, solo per te. Un backup fatto prima di allora lo contiene ancora.",
    forget: "Elimina le parole",
    ask: "Eliminare ciò che è stato detto?",
    body: "Le note restano. Dopo non si possono riscrivere.",
    failed: "Impossibile eliminare le parole.",
  },
  delete: {
    action: "Elimina questa chiamata",
    ask: "Eliminare questa chiamata?",
    body: "Le sue note e parole vengono eliminate per sempre. Le schede che hai aggiunto restano.",
    failed: "Impossibile eliminare la chiamata.",
    done: "Chiamata eliminata",
  },
};
