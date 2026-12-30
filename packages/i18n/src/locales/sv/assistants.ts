import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "AI-assistenter",
  intro:
    "En AI-assistent som du använder någon annanstans, till exempel ChatGPT eller Claude, kan jobba åt dig i Helpovi. Den kan göra allt du kan göra här.",
  loadFailed: "Det gick inte att ladda assistenterna.",
  address: {
    title: "Adress för assistenter",
    row: "Adressen till Helpovi",
    copy: "Kopiera adressen",
    copied: "Kopierat",
    footer:
      "Ge den till en assistent som du själv använder. Assistenten frågar dig här innan den kan göra något.",
    localOnly:
      "Adressen fungerar bara för en assistentapp på den här datorn. ChatGPT och andra assistenter på internet behöver en https-adress som når Helpovi utifrån.",
    setUp: "Ställ in fjärråtkomst",
    askOwner: "En ägare ställer in det under Inställningar > Fjärråtkomst.",
  },
  steps: {
    title: "Så ansluter du",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "Lägg till en egen koppling, även kallad MCP-server, i inställningarna i ChatGPT. Klistra in adressen ovan och välj OAuth som inloggning. ChatGPT öppnar sedan Helpovi, där du loggar in och väljer Tillåt.",
    othersTitle: "Claude, Cursor, Codex och andra",
    others:
      "Lägg till en fjärransluten MCP-server med adressen ovan. Assistenten öppnar Helpovi och frågar dig på samma sätt.",
  },
  connected: {
    title: "Anslutna assistenter",
    empty: "Inga än. En assistent visas här när du har tillåtit den.",
    lastUsed: "Senast använd: {{time}}",
    neverUsed: "Inte använd än",
    where: "{{host}} · {{used}}",
    disconnect: "Koppla från",
    disconnectFailed: "Det gick inte att koppla från. Försök igen.",
    footer: "En frånkopplad assistent slutar direkt. Den kan fråga dig igen.",
  },
  consent: {
    title: "Anslut en assistent",
    signInFirst: "Logga in först. Bestäm sedan om assistenten får jobba här i ditt namn.",
    body: "{{assistant}} vill jobba i Helpovi som {{name}}.",
    unnamed: "En assistent",
    can: "Den kommer att kunna göra allt du kan göra här: prata med dina Botar, ge och följa uppgifter, läsa filer och ändra inställningar.",
    returns:
      "När du har valt går du tillbaka till {{host}}. Tillåt det bara om du själv startade det där.",
    returnsToApp:
      "När du har valt går du tillbaka till en app på den här datorn. Tillåt det bara om du själv startade det i den appen.",
    undo: "Du kan när som helst koppla från den under Inställningar > AI-assistenter.",
    allow: "Tillåt",
    deny: "Avvisa",
    working: "Ansluter…",
    left: "Klart. Du kan gå tillbaka till din assistent.",
    nothing:
      "Det finns inget att godkänna här. Börja i din assistent. Den öppnar den här sidan när den behöver dig.",
    stale: "Den här begäran fungerar inte längre. Börja om i din assistent.",
    failed: "Det går inte att nå servern. Försök igen.",
  },
};
