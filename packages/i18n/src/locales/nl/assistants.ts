import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "AI-assistenten",
  intro:
    "Een AI-assistent die je ergens anders gebruikt, zoals ChatGPT of Claude, kan in Helpovi voor je werken. Die kan alles doen wat jij hier kunt doen.",
  loadFailed: "De assistenten laden is niet gelukt.",
  address: {
    title: "Adres voor assistenten",
    row: "Adres van deze Helpovi",
    copy: "Adres kopiëren",
    copied: "Gekopieerd",
    footer:
      "Geef het aan een assistent die je zelf gebruikt. Die vraagt het je hier voordat hij iets kan doen.",
    localOnly:
      "Dit adres werkt alleen voor een assistent-app op deze computer. ChatGPT en andere assistenten op internet hebben een https-adres nodig dat deze Helpovi van buitenaf bereikt.",
    setUp: "Toegang op afstand instellen",
    askOwner: "Een eigenaar stelt dat in via Instellingen > Toegang op afstand.",
  },
  steps: {
    title: "Zo koppel je",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "Voeg in de instellingen van ChatGPT een eigen connector toe, ook wel MCP-server genoemd. Plak het adres hierboven en kies OAuth als manier van inloggen. ChatGPT opent dan deze Helpovi, waar je inlogt en Toestaan kiest.",
    othersTitle: "Claude, Cursor, Codex en andere",
    others:
      "Voeg een externe MCP-server toe met het adres hierboven. De assistent opent deze Helpovi en vraagt het je op dezelfde manier.",
  },
  connected: {
    title: "Gekoppelde assistenten",
    empty: "Nog geen. Een assistent verschijnt hier zodra je die toestaat.",
    lastUsed: "Laatst gebruikt: {{time}}",
    neverUsed: "Nog niet gebruikt",
    where: "{{host}} · {{used}}",
    disconnect: "Ontkoppelen",
    disconnectFailed: "Ontkoppelen is niet gelukt. Probeer het opnieuw.",
    footer: "Een ontkoppelde assistent stopt meteen. Die kan het je opnieuw vragen.",
  },
  consent: {
    title: "Een assistent koppelen",
    signInFirst: "Log eerst in. Beslis daarna of de assistent hier namens jou mag werken.",
    body: "{{assistant}} wil in Helpovi werken als {{name}}.",
    unnamed: "Een assistent",
    can: "Die kan alles doen wat jij hier kunt doen: met je Bots praten, taken geven en volgen, bestanden lezen en instellingen wijzigen.",
    returns:
      "Na je keuze ga je terug naar {{host}}. Sta het alleen toe als je dit daar zelf bent begonnen.",
    returnsToApp:
      "Na je keuze ga je terug naar een app op deze computer. Sta het alleen toe als je dit in die app zelf bent begonnen.",
    undo: "Je kunt de assistent altijd ontkoppelen via Instellingen > AI-assistenten.",
    allow: "Toestaan",
    deny: "Afwijzen",
    working: "Koppelen…",
    left: "Klaar. Je kunt terug naar je assistent.",
    nothing:
      "Hier valt niets goed te keuren. Begin in je assistent. Die opent deze pagina als hij je nodig heeft.",
    stale: "Dit verzoek werkt niet meer. Begin opnieuw in je assistent.",
    failed: "De server is niet bereikbaar. Probeer het opnieuw.",
  },
};
