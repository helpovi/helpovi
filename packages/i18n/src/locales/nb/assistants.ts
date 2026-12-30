import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "KI-assistenter",
  intro:
    "En KI-assistent du bruker andre steder, som ChatGPT eller Claude, kan jobbe for deg i Helpovi. Den kan gjøre alt du kan gjøre her.",
  loadFailed: "Kunne ikke laste inn assistentene.",
  address: {
    title: "Adresse for assistenter",
    row: "Adressen til denne Helpovi",
    copy: "Kopier adressen",
    copied: "Kopiert",
    footer:
      "Gi den til en assistent du bruker selv. Assistenten spør deg her før den kan gjøre noe.",
    localOnly:
      "Adressen virker bare for en assistentapp på denne datamaskinen. ChatGPT og andre assistenter på internett trenger en https-adresse som når denne Helpovi utenfra.",
    setUp: "Sett opp fjerntilgang",
    askOwner: "En eier setter det opp under Innstillinger > Fjerntilgang.",
  },
  steps: {
    title: "Slik kobler du til",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "Legg til en egendefinert tilkobling, også kalt MCP-server, i innstillingene i ChatGPT. Lim inn adressen over og velg OAuth som innlogging. ChatGPT åpner deretter denne Helpovi, der du logger inn og velger «Tillat».",
    othersTitle: "Claude, Cursor, Codex og andre",
    others:
      "Legg til en ekstern MCP-server med adressen over. Assistenten åpner denne Helpovi og spør deg på samme måte.",
  },
  connected: {
    title: "Tilkoblede assistenter",
    empty: "Ingen ennå. En assistent vises her når du har tillatt den.",
    lastUsed: "Sist brukt: {{time}}",
    neverUsed: "Ikke brukt ennå",
    where: "{{host}} · {{used}}",
    disconnect: "Koble fra",
    disconnectFailed: "Kunne ikke koble fra. Prøv igjen.",
    footer: "En frakoblet assistent stopper med en gang. Den kan spørre deg igjen.",
  },
  consent: {
    title: "Koble til en assistent",
    signInFirst: "Logg inn først. Bestem så om assistenten får jobbe her i ditt navn.",
    body: "{{assistant}} ber om å jobbe i Helpovi som {{name}}.",
    unnamed: "En assistent",
    can: "Den vil kunne gjøre alt du kan gjøre her: chatte med Botene dine, gi og følge oppgaver, lese filer og endre innstillinger.",
    returns:
      "Når du har valgt, går du tilbake til {{host}}. Tillat det bare hvis du startet dette der selv.",
    returnsToApp:
      "Når du har valgt, går du tilbake til en app på denne datamaskinen. Tillat det bare hvis du startet dette i den appen selv.",
    undo: "Du kan koble den fra når som helst under Innstillinger > KI-assistenter.",
    allow: "Tillat",
    deny: "Avslå",
    working: "Kobler til…",
    left: "Ferdig. Du kan gå tilbake til assistenten din.",
    nothing:
      "Det er ingenting å godkjenne her. Start i assistenten din. Den åpner denne siden når den trenger deg.",
    stale: "Forespørselen virker ikke lenger. Start på nytt i assistenten din.",
    failed: "Får ikke kontakt med serveren. Prøv igjen.",
  },
};
