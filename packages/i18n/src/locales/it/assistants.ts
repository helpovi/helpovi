import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "Assistenti IA",
  intro:
    "Un assistente IA che usi altrove, come ChatGPT o Claude, può lavorare in Helpovi per te. Può fare tutto ciò che puoi fare tu qui.",
  loadFailed: "Impossibile caricare gli assistenti.",
  address: {
    title: "Indirizzo per gli assistenti",
    row: "Indirizzo di questo Helpovi",
    copy: "Copia indirizzo",
    copied: "Copiato",
    footer:
      "Dallo a un assistente che usi di persona. Prima di fare qualsiasi cosa, l’assistente te lo chiede qui.",
    localOnly:
      "Questo indirizzo funziona solo con un’app di assistente su questo computer. ChatGPT e gli altri assistenti su internet hanno bisogno di un indirizzo https che raggiunga questo Helpovi dall’esterno.",
    setUp: "Configura l’accesso remoto",
    askOwner: "Lo configura un proprietario in Impostazioni > Accesso remoto.",
  },
  steps: {
    title: "Come collegarsi",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "Nelle impostazioni di ChatGPT aggiungi un connettore personalizzato, chiamato anche server MCP. Incolla l’indirizzo qui sopra e scegli OAuth come metodo di accesso. ChatGPT apre questo Helpovi: accedi e scegli Consenti.",
    othersTitle: "Claude, Cursor, Codex e altri",
    others:
      "Aggiungi un server MCP remoto con l’indirizzo qui sopra. L’assistente apre questo Helpovi e ti fa la stessa richiesta.",
  },
  connected: {
    title: "Assistenti collegati",
    empty: "Ancora nessuno. Un assistente compare qui dopo che lo hai autorizzato.",
    lastUsed: "Ultimo uso: {{time}}",
    neverUsed: "Non ancora usato",
    where: "{{host}} · {{used}}",
    disconnect: "Scollega",
    disconnectFailed: "Impossibile scollegarlo. Riprova.",
    footer: "Un assistente scollegato si ferma subito. Può chiedertelo di nuovo.",
  },
  consent: {
    title: "Collega un assistente",
    signInFirst: "Prima accedi. Poi decidi se l’assistente può lavorare qui a tuo nome.",
    body: "{{assistant}} chiede di lavorare in Helpovi a nome di {{name}}.",
    unnamed: "Un assistente",
    can: "Potrà fare tutto ciò che puoi fare tu qui: parlare con i tuoi Bot, assegnare e seguire attività, leggere file e cambiare le impostazioni.",
    returns:
      "Dopo la scelta torni a {{host}}. Consenti solo se hai avviato tu questa richiesta lì.",
    returnsToApp:
      "Dopo la scelta torni a un’app su questo computer. Consenti solo se hai avviato tu questa richiesta in quell’app.",
    undo: "Puoi scollegarlo quando vuoi in Impostazioni > Assistenti IA.",
    allow: "Consenti",
    deny: "Rifiuta",
    working: "Connessione…",
    left: "Fatto. Puoi tornare al tuo assistente.",
    nothing:
      "Qui non c’è nulla da approvare. Inizia dal tuo assistente: apre questa pagina quando ha bisogno di te.",
    stale: "Questa richiesta non è più valida. Ricomincia dal tuo assistente.",
    failed: "Impossibile raggiungere il server. Riprova.",
  },
};
