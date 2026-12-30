import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "AI-assistenter",
  intro:
    "En AI-assistent, du bruger andre steder, for eksempel ChatGPT eller Claude, kan arbejde for dig i Helpovi. Den kan alt det, du kan her.",
  loadFailed: "Assistenterne kunne ikke hentes.",
  address: {
    title: "Adresse til assistenter",
    row: "Denne Helpovis adresse",
    copy: "Kopiér adressen",
    copied: "Kopieret",
    footer:
      "Giv den til en assistent, du selv bruger. Assistenten spørger dig her, før den kan gøre noget.",
    localOnly:
      "Adressen virker kun for en assistentapp på denne computer. ChatGPT og andre assistenter på internettet skal bruge en https-adresse, der når denne Helpovi udefra.",
    setUp: "Sæt fjernadgang op",
    askOwner: "En ejer sætter det op under Indstillinger > Fjernadgang.",
  },
  steps: {
    title: "Sådan forbinder du",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "Tilføj en brugerdefineret forbindelse, også kaldet en MCP-server, i indstillingerne i ChatGPT. Sæt adressen ovenfor ind, og vælg OAuth som login. ChatGPT åbner så denne Helpovi, hvor du logger ind og vælger Tillad.",
    othersTitle: "Claude, Cursor, Codex og andre",
    others:
      "Tilføj en ekstern MCP-server med adressen ovenfor. Assistenten åbner denne Helpovi og spørger dig på samme måde.",
  },
  connected: {
    title: "Forbundne assistenter",
    empty: "Ingen endnu. En assistent vises her, når du har tilladt den.",
    lastUsed: "Senest brugt: {{time}}",
    neverUsed: "Ikke brugt endnu",
    where: "{{host}} · {{used}}",
    disconnect: "Afbryd forbindelsen",
    disconnectFailed: "Forbindelsen kunne ikke afbrydes. Prøv igen.",
    footer: "En assistent uden forbindelse stopper med det samme. Den kan spørge dig igen.",
  },
  consent: {
    title: "Forbind en assistent",
    signInFirst: "Log ind først. Beslut derefter, om assistenten må arbejde her i dit navn.",
    body: "{{assistant}} beder om at arbejde i Helpovi som {{name}}.",
    unnamed: "En assistent",
    can: "Den får mulighed for alt det, du kan her: tale med dine Bots, give og følge opgaver, læse filer og ændre indstillinger.",
    returns:
      "Når du har valgt, kommer du tilbage til {{host}}. Tillad det kun, hvis du selv har startet det dér.",
    returnsToApp:
      "Når du har valgt, kommer du tilbage til en app på denne computer. Tillad det kun, hvis du selv har startet det i den app.",
    undo: "Du kan altid afbryde forbindelsen under Indstillinger > AI-assistenter.",
    allow: "Tillad",
    deny: "Afvis",
    working: "Opretter forbindelse…",
    left: "Færdig. Du kan gå tilbage til din assistent.",
    nothing:
      "Der er intet at godkende her. Start i din assistent. Den åbner siden, når den har brug for dig.",
    stale: "Anmodningen virker ikke længere. Start forfra i din assistent.",
    failed: "Der er ingen forbindelse til serveren. Prøv igen.",
  },
};
