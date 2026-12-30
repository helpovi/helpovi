import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "AI asistenti",
  intro:
    "AI asistent, kterého používáte jinde, například ChatGPT nebo Claude, může v Helpovi pracovat za vás. Zvládne všechno, co tu zvládnete vy.",
  loadFailed: "Asistenty se nepodařilo načíst.",
  address: {
    title: "Adresa pro asistenty",
    row: "Adresa tohoto Helpovi",
    copy: "Kopírovat adresu",
    copied: "Zkopírováno",
    footer:
      "Dejte ji jen asistentovi, kterého sami používáte. Než asistent cokoli udělá, zeptá se vás tady.",
    localOnly:
      "Tato adresa funguje jen pro aplikaci asistenta na tomto počítači. ChatGPT a další asistenti na internetu potřebují adresu https, přes kterou se k tomuto Helpovi dostanou zvenčí.",
    setUp: "Nastavit vzdálený přístup",
    askOwner: "Vlastník to nastaví v Nastavení > Vzdálený přístup.",
  },
  steps: {
    title: "Jak se připojit",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "V nastavení ChatGPT přidejte vlastní konektor, kterému se říká i server MCP. Vložte adresu uvedenou výše a jako způsob přihlášení vyberte OAuth. ChatGPT pak otevře tento Helpovi, kde se přihlásíte a vyberete „Povolit“.",
    othersTitle: "Claude, Cursor, Codex a další",
    others:
      "Přidejte vzdálený server MCP s adresou uvedenou výše. Asistent otevře tento Helpovi a zeptá se vás stejně.",
  },
  connected: {
    title: "Připojení asistenti",
    empty: "Zatím žádný. Asistent se tu objeví, jakmile ho povolíte.",
    lastUsed: "Naposledy použito: {{time}}",
    neverUsed: "Zatím nepoužito",
    where: "{{host}} · {{used}}",
    disconnect: "Odpojit",
    disconnectFailed: "Odpojení se nepodařilo. Zkuste to znovu.",
    footer: "Odpojený asistent hned přestane pracovat. Může vás požádat znovu.",
  },
  consent: {
    title: "Připojit asistenta",
    signInFirst:
      "Nejdřív se přihlaste. Pak rozhodněte, jestli tu asistent smí pracovat vaším jménem.",
    body: "{{assistant}} chce v Helpovi pracovat pod účtem: {{name}}.",
    unnamed: "Asistent",
    can: "Zvládne všechno, co tu můžete vy: mluvit s vašimi Boty, zadávat a sledovat úkoly, číst soubory a měnit nastavení.",
    returns:
      "Po výběru se vrátíte na {{host}}. Povolte to, jen pokud jde o váš vlastní požadavek odtamtud.",
    returnsToApp:
      "Po výběru se vrátíte do aplikace na tomto počítači. Povolte to, jen pokud jde o váš vlastní požadavek z této aplikace.",
    undo: "Odpojit ho můžete kdykoli v Nastavení > AI asistenti.",
    allow: "Povolit",
    deny: "Odmítnout",
    working: "Připojování…",
    left: "Hotovo. Můžete se vrátit ke svému asistentovi.",
    nothing:
      "Tady není co schvalovat. Začněte ve svém asistentovi. Tuto stránku otevře, až vás bude potřebovat.",
    stale: "Tento požadavek už neplatí. Začněte ve svém asistentovi znovu.",
    failed: "Server neodpovídá. Zkuste to znovu.",
  },
};
