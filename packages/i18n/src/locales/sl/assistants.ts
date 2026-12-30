import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "Asistenti UI",
  intro:
    "Asistent UI, ki ga uporabljate drugje, na primer ChatGPT ali Claude, lahko v Helpoviju dela namesto vas. Tukaj lahko naredi vse, kar lahko vi.",
  loadFailed: "Asistentov ni bilo mogoče naložiti.",
  address: {
    title: "Naslov za asistente",
    row: "Naslov tega Helpovija",
    copy: "Kopiraj naslov",
    copied: "Kopirano",
    footer:
      "Dajte ga le asistentu, ki ga sami uporabljate. Preden asistent kar koli naredi, vas vpraša tukaj.",
    localOnly:
      "Ta naslov deluje le za aplikacijo asistenta na tem računalniku. ChatGPT in drugi asistenti na spletu potrebujejo naslov https, po katerem pridejo do tega Helpovija od zunaj.",
    setUp: "Nastavi oddaljeni dostop",
    askOwner: "To nastavi lastnik v Nastavitve > Oddaljeni dostop.",
  },
  steps: {
    title: "Kako se povezati",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "V nastavitvah ChatGPT dodajte lasten priključek, imenovan tudi strežnik MCP. Prilepite zgornji naslov in za prijavo izberite OAuth. ChatGPT nato odpre ta Helpovi, kjer se prijavite in izberete »Dovoli«.",
    othersTitle: "Claude, Cursor, Codex in drugi",
    others:
      "Dodajte oddaljeni strežnik MCP z zgornjim naslovom. Asistent odpre ta Helpovi in vas vpraša na enak način.",
  },
  connected: {
    title: "Povezani asistenti",
    empty: "Še nobenega. Asistent se pojavi tukaj, ko mu dovolite.",
    lastUsed: "Zadnja uporaba: {{time}}",
    neverUsed: "Še ni bilo uporabe",
    where: "{{host}} · {{used}}",
    disconnect: "Prekini povezavo",
    disconnectFailed: "Povezave ni bilo mogoče prekiniti. Poskusite znova.",
    footer: "Asistent s prekinjeno povezavo takoj neha delati. Lahko vas znova prosi.",
  },
  consent: {
    title: "Povežite asistenta",
    signInFirst:
      "Najprej se prijavite. Nato se odločite, ali sme asistent tukaj delati v vašem imenu.",
    body: "{{assistant}} želi delati v Helpoviju z računom: {{name}}.",
    unnamed: "Asistent",
    can: "Tukaj bo lahko naredil vse, kar lahko vi: se pogovarjal z vašimi Boti, dajal in spremljal naloge, bral datoteke in spreminjal nastavitve.",
    returns: "Po izbiri se vrnete na {{host}}. Dovolite le, če ste to tam sami začeli.",
    returnsToApp:
      "Po izbiri se vrnete v aplikacijo na tem računalniku. Dovolite le, če ste to v tej aplikaciji sami začeli.",
    undo: "Povezavo lahko kadar koli prekinete v Nastavitve > Asistenti UI.",
    allow: "Dovoli",
    deny: "Zavrni",
    working: "Povezovanje…",
    left: "Končano. Lahko se vrnete k svojemu asistentu.",
    nothing:
      "Tukaj ni ničesar za odobritev. Začnite v svojem asistentu. To stran odpre, ko vas potrebuje.",
    stale: "Ta zahteva ne deluje več. Začnite znova v svojem asistentu.",
    failed: "Strežnik ni dosegljiv. Poskusite znova.",
  },
};
