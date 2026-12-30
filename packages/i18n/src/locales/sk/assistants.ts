import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "AI asistenti",
  intro:
    "AI asistent, ktorého používate inde, napríklad ChatGPT alebo Claude, môže v Helpovi pracovať za vás. Dokáže všetko, čo tu dokážete vy.",
  loadFailed: "Nepodarilo sa načítať asistentov.",
  address: {
    title: "Adresa pre asistentov",
    row: "Adresa tohto Helpovi",
    copy: "Kopírovať adresu",
    copied: "Skopírované",
    footer:
      "Dajte ju len asistentovi, ktorého sami používate. Skôr než asistent čokoľvek urobí, spýta sa vás tu.",
    localOnly:
      "Táto adresa funguje len pre aplikáciu asistenta na tomto počítači. ChatGPT a ďalší asistenti na internete potrebujú adresu https, cez ktorú sa k tomuto Helpovi dostanú zvonka.",
    setUp: "Nastaviť vzdialený prístup",
    askOwner: "Vlastník to nastaví v Nastavenia > Vzdialený prístup.",
  },
  steps: {
    title: "Ako sa pripojiť",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "V nastaveniach ChatGPT pridajte vlastný konektor, ktorému sa hovorí aj server MCP. Vložte adresu uvedenú vyššie a ako spôsob prihlásenia vyberte OAuth. ChatGPT potom otvorí tento Helpovi, kde sa prihlásite a vyberiete „Povoliť“.",
    othersTitle: "Claude, Cursor, Codex a ďalší",
    others:
      "Pridajte vzdialený server MCP s adresou uvedenou vyššie. Asistent otvorí tento Helpovi a spýta sa vás rovnako.",
  },
  connected: {
    title: "Pripojení asistenti",
    empty: "Zatiaľ žiadny. Asistent sa tu objaví, keď ho povolíte.",
    lastUsed: "Naposledy použité: {{time}}",
    neverUsed: "Zatiaľ nepoužité",
    where: "{{host}} · {{used}}",
    disconnect: "Odpojiť",
    disconnectFailed: "Nepodarilo sa ho odpojiť. Skúste to znova.",
    footer: "Odpojený asistent hneď prestane pracovať. Môže vás požiadať znova.",
  },
  consent: {
    title: "Pripojiť asistenta",
    signInFirst:
      "Najprv sa prihláste. Potom rozhodnite, či tu asistent smie pracovať vo vašom mene.",
    body: "{{assistant}} chce v Helpovi pracovať pod účtom: {{name}}.",
    unnamed: "Asistent",
    can: "Bude môcť všetko, čo tu môžete vy: rozprávať sa s vašimi Botmi, zadávať a sledovať úlohy, čítať súbory a meniť nastavenia.",
    returns: "Po výbere sa vrátite na {{host}}. Povoľte to, len ak ste to tam sami začali.",
    returnsToApp:
      "Po výbere sa vrátite do aplikácie na tomto počítači. Povoľte to, len ak ste to v tej aplikácii sami začali.",
    undo: "Odpojiť ho môžete kedykoľvek v Nastavenia > AI asistenti.",
    allow: "Povoliť",
    deny: "Odmietnuť",
    working: "Pripája sa…",
    left: "Hotovo. Môžete sa vrátiť k svojmu asistentovi.",
    nothing:
      "Tu nie je čo schvaľovať. Začnite vo svojom asistentovi. Túto stránku otvorí, keď vás bude potrebovať.",
    stale: "Táto žiadosť už neplatí. Začnite vo svojom asistentovi znova.",
    failed: "Nedá sa spojiť so serverom. Skúste to znova.",
  },
};
