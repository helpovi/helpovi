import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "AI asistenti",
  intro:
    "AI asistent koji koristite drugde, na primer ChatGPT ili Claude, može da radi u Helpoviju umesto vas. Može sve što i vi možete ovde.",
  loadFailed: "Asistenti nisu mogli da se učitaju.",
  address: {
    title: "Adresa za asistente",
    row: "Adresa ovog Helpovija",
    copy: "Kopiraj adresu",
    copied: "Kopirano",
    footer:
      "Dajte je samo asistentu koji sami koristite. Pre nego što bilo šta uradi, asistent pita vas ovde.",
    localOnly:
      "Ova adresa radi samo za aplikaciju asistenta na ovom računaru. ChatGPT i drugi asistenti na internetu traže HTTPS adresu koja do ovog Helpovija dopire spolja.",
    setUp: "Podesi daljinski pristup",
    askOwner: "Podešava ga vlasnik u „Podešavanja“, „Daljinski pristup“.",
  },
  steps: {
    title: "Kako se povezuje",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "U podešavanjima za ChatGPT dodajte prilagođeni konektor, zvan i MCP server. Nalepite adresu iznad i izaberite prijavu preko OAuth. ChatGPT zatim otvara ovaj Helpovi, gde se prijavite i izaberete „Dozvoli“.",
    othersTitle: "Claude, Cursor, Codex i drugi",
    others:
      "Dodajte udaljeni MCP server sa adresom iznad. Asistent otvara ovaj Helpovi i pita vas na isti način.",
  },
  connected: {
    title: "Povezani asistenti",
    empty: "Još nijedan. Asistent se pojavi ovde čim mu dozvolite.",
    lastUsed: "Korišćen: {{time}}",
    neverUsed: "Još nije korišćen",
    where: "{{host}} · {{used}}",
    disconnect: "Prekini vezu",
    disconnectFailed: "Veza nije mogla da se prekine. Pokušajte ponovo.",
    footer: "Asistent kome ste prekinuli vezu odmah staje. Može ponovo da vas pita.",
  },
  consent: {
    title: "Poveži asistenta",
    signInFirst: "Prvo se prijavite. Zatim odlučite da li asistent sme da radi ovde u vaše ime.",
    body: "{{assistant}} traži da radi u Helpoviju u vaše ime ({{name}}).",
    unnamed: "Asistent",
    can: "Moći će sve što i vi možete ovde: da razgovara sa vašim Botovima, daje i prati zadatke, čita datoteke i menja podešavanja.",
    returns: "Posle izbora vraćate se na {{host}}. Dozvolite samo ako ste ovo sami pokrenuli tamo.",
    returnsToApp:
      "Posle izbora vraćate se u aplikaciju na ovom računaru. Dozvolite samo ako ste ovo sami pokrenuli u toj aplikaciji.",
    undo: "Vezu možete da prekinete bilo kada u „Podešavanja“, „AI asistenti“.",
    allow: "Dozvoli",
    deny: "Odbij",
    working: "Povezuje se…",
    left: "Gotovo. Možete da se vratite svom asistentu.",
    nothing:
      "Ovde nema šta da se odobri. Počnite u svom asistentu. On otvara ovu stranicu kad mu zatrebate.",
    stale: "Ovaj zahtev više ne važi. Počnite ponovo u svom asistentu.",
    failed: "Server nije dostupan. Pokušajte ponovo.",
  },
};
