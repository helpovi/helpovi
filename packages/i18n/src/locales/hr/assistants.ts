import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "AI asistenti",
  intro:
    "AI asistent koji koristite drugdje, npr. ChatGPT ili Claude, može raditi u Helpoviju umjesto vas. Može sve što i vi ovdje možete.",
  loadFailed: "Asistenti nisu učitani.",
  address: {
    title: "Adresa za asistente",
    row: "Adresa ovog Helpovija",
    copy: "Kopiraj adresu",
    copied: "Kopirano",
    footer:
      "Dajte je samo asistentu koji sami koristite. Prije nego što išta učini, asistent vas pita ovdje.",
    localOnly:
      "Ova adresa radi samo za aplikaciju asistenta na ovom računalu. ChatGPT i drugi asistenti na internetu trebaju https adresu kojom do ovog Helpovija dolaze izvana.",
    setUp: "Postavi udaljeni pristup",
    askOwner: "To postavlja vlasnik na stranici Postavke > Udaljeni pristup.",
  },
  steps: {
    title: "Kako se povezati",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "U postavkama ChatGPT-ja dodajte vlastiti priključak, koji se zove i MCP poslužitelj. Zalijepite gornju adresu i za prijavu odaberite OAuth. ChatGPT zatim otvara ovaj Helpovi, gdje se prijavite i odaberete „Dopusti”.",
    othersTitle: "Claude, Cursor, Codex i drugi",
    others:
      "Dodajte udaljeni MCP poslužitelj s gornjom adresom. Asistent otvara ovaj Helpovi i pita vas na isti način.",
  },
  connected: {
    title: "Povezani asistenti",
    empty: "Još nema nijednog. Asistent se pojavljuje ovdje kad mu dopustite.",
    lastUsed: "Posljednje korištenje: {{time}}",
    neverUsed: "Još nije korišten",
    where: "{{host}} · {{used}}",
    disconnect: "Prekini vezu",
    disconnectFailed: "Veza nije prekinuta. Pokušajte ponovno.",
    footer: "Asistent kojem prekinete vezu odmah staje. Može vas ponovno pitati.",
  },
  consent: {
    title: "Poveži asistenta",
    signInFirst: "Najprije se prijavite. Zatim odlučite smije li asistent ovdje raditi u vaše ime.",
    body: "{{assistant}} traži rad u Helpoviju pod računom: {{name}}.",
    unnamed: "Asistent",
    can: "Moći će sve što i vi ovdje možete: razgovarati s vašim Botovima, davati i pratiti zadatke, čitati datoteke i mijenjati postavke.",
    returns:
      "Nakon odabira vraćate se na {{host}}. Dopustite samo ako ste to ondje sami pokrenuli.",
    returnsToApp:
      "Nakon odabira vraćate se u aplikaciju na ovom računalu. Dopustite samo ako ste to u toj aplikaciji sami pokrenuli.",
    undo: "Vezu možete prekinuti kad god želite na stranici Postavke > AI asistenti.",
    allow: "Dopusti",
    deny: "Odbij",
    working: "Povezivanje…",
    left: "Gotovo. Možete se vratiti svom asistentu.",
    nothing:
      "Ovdje nema ničega za odobriti. Krenite iz svog asistenta. On otvara ovu stranicu kad vas treba.",
    stale: "Ovaj zahtjev više ne vrijedi. Krenite ponovno iz svog asistenta.",
    failed: "Poslužitelj nije dostupan. Pokušajte ponovno.",
  },
};
