import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "Riprova",
  copyFailed: "Impossibile copiare. Selezionalo e copialo tu.",
  loadFailed: "Una parte della pagina non si è caricata.",
  refreshFailed: "Impossibile ricaricare. Quello che vedi potrebbe non essere aggiornato.",
  ownerOnly: "Solo un proprietario può aprire questa parte. Chiedi a uno di loro se ti serve.",
  loading: "Caricamento…",
  refreshing: "La pagina si sta ricaricando…",
  back: "Indietro",
  previousPicture: "Immagine precedente",
  nextPicture: "Immagine successiva",
  pictureOf: "{{at}} di {{count}}",
  close: "Chiudi",
  fullScreen: "Schermo intero",
  print: "Stampa o salva come PDF",
  search: "Cerca",
  noMatch: "Nessun risultato per “{{query}}”",
  serverDays: "Qui i giorni seguono l’orologio del server ({{zone}}).",
  colour: {
    system: "Apri il selettore dei colori",
    label: "Colore personalizzato, in formato hex o rgb",
    placeholder: "Personalizzato, per esempio #0ea5e9",
    invalid: "Scrivi un colore come #0ea5e9 o rgb(14, 165, 233).",
  },
  time: {
    hour: "Ora",
    minute: "Minuto",
    half: "AM o PM",
  },
  date: {
    previousMonth: "Mese precedente",
    nextMonth: "Mese successivo",
  },
};
