import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "Asistenți AI",
  intro:
    "Un asistent AI pe care îl folosești în altă parte, cum ar fi ChatGPT sau Claude, poate lucra în Helpovi în locul tău. Poate face tot ce poți face tu aici.",
  loadFailed: "Nu s-au putut încărca asistenții.",
  address: {
    title: "Adresa pentru asistenți",
    row: "Adresa acestui Helpovi",
    copy: "Copiază adresa",
    copied: "Copiat",
    footer:
      "Dă-o unui asistent pe care îl folosești chiar tu. Asistentul te întreabă aici înainte să poată face ceva.",
    localOnly:
      "Această adresă funcționează doar cu o aplicație de asistent de pe acest computer. ChatGPT și alți asistenți de pe internet au nevoie de o adresă https care ajunge la acest Helpovi din exterior.",
    setUp: "Configurează accesul la distanță",
    askOwner: "Un proprietar îl configurează în Setări > Acces la distanță.",
  },
  steps: {
    title: "Cum te conectezi",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "În setările ChatGPT, adaugă un conector personalizat, numit și server MCP. Lipește adresa de mai sus și alege OAuth ca metodă de conectare. ChatGPT deschide apoi acest Helpovi: conectează-te și alege Permite.",
    othersTitle: "Claude, Cursor, Codex și alții",
    others:
      "Adaugă un server MCP la distanță cu adresa de mai sus. Asistentul deschide acest Helpovi și te întreabă la fel.",
  },
  connected: {
    title: "Asistenți conectați",
    empty: "Încă niciunul. Un asistent apare aici după ce îi dai voie.",
    lastUsed: "Ultima utilizare: {{time}}",
    neverUsed: "Încă nefolosit",
    where: "{{host}} · {{used}}",
    disconnect: "Deconectează",
    disconnectFailed: "Nu s-a putut deconecta. Încearcă din nou.",
    footer: "Un asistent deconectat se oprește imediat. Îți poate cere din nou acces.",
  },
  consent: {
    title: "Conectează un asistent",
    signInFirst:
      "Mai întâi conectează-te. Apoi decide dacă asistentul poate lucra aici în numele tău.",
    body: "{{assistant}} cere să lucreze în Helpovi în locul persoanei {{name}}.",
    unnamed: "Un asistent",
    can: "Va putea face tot ce poți face tu aici: să vorbească cu Boții tăi, să dea și să urmărească sarcini, să citească fișiere și să schimbe setări.",
    returns:
      "După ce alegi, te întorci la {{host}}. Permite doar dacă ai pornit tu această cerere acolo.",
    returnsToApp:
      "După ce alegi, te întorci la o aplicație de pe acest computer. Permite doar dacă ai pornit tu această cerere în acea aplicație.",
    undo: "Îl poți deconecta oricând în Setări > Asistenți AI.",
    allow: "Permite",
    deny: "Refuză",
    working: "Se conectează…",
    left: "Gata. Te poți întoarce la asistentul tău.",
    nothing:
      "Aici nu este nimic de aprobat. Începe din asistentul tău: el deschide această pagină când are nevoie de tine.",
    stale: "Această cerere nu mai este valabilă. Începe din nou din asistentul tău.",
    failed: "Nu s-a putut ajunge la server. Încearcă din nou.",
  },
};
