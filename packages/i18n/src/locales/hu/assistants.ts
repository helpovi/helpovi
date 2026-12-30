import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "AI-asszisztensek",
  intro:
    "A máshol használt AI-asszisztensed, például a ChatGPT vagy a Claude, dolgozhat helyetted a Helpoviban. Mindent megtehet, amit te itt megtehetsz.",
  loadFailed: "Nem sikerült betölteni az asszisztenseket.",
  address: {
    title: "Cím az asszisztenseknek",
    row: "Ennek a Helpovinak a címe",
    copy: "Cím másolása",
    copied: "Másolva",
    footer:
      "Olyan asszisztensnek add meg, amelyet te magad használsz. Mielőtt bármit tehetne, itt engedélyt kér tőled.",
    localOnly:
      "Ez a cím csak az ezen a számítógépen futó asszisztensalkalmazásnak működik. A ChatGPT és a többi internetes asszisztens olyan https-címet igényel, amely kívülről eléri ezt a Helpovit.",
    setUp: "Távoli elérés beállítása",
    askOwner: "Ezt egy tulajdonos állíthatja be itt: Beállítások > Távoli elérés.",
  },
  steps: {
    title: "Így csatlakoztathatod",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "A ChatGPT beállításaiban adj hozzá egy egyéni összekötőt, más néven MCP-szervert. Illeszd be a fenti címet, és bejelentkezési módnak válaszd az OAuth lehetőséget. A ChatGPT ekkor megnyitja ezt a Helpovit, ahol bejelentkezel, és az „Engedélyezem” gombot választod.",
    othersTitle: "Claude, Cursor, Codex és mások",
    others:
      "Adj hozzá egy távoli MCP-szervert a fenti címmel. Az asszisztens megnyitja ezt a Helpovit, és ugyanígy engedélyt kér tőled.",
  },
  connected: {
    title: "Csatlakoztatott asszisztensek",
    empty: "Még nincs. Az asszisztens itt jelenik meg, miután engedélyezted.",
    lastUsed: "Utoljára használva: {{time}}",
    neverUsed: "Még nincs használva",
    where: "{{host}} · {{used}}",
    disconnect: "Leválasztás",
    disconnectFailed: "Nem sikerült leválasztani. Próbáld újra.",
    footer: "A leválasztott asszisztens azonnal leáll. Újra kérhet engedélyt.",
  },
  consent: {
    title: "Asszisztens csatlakoztatása",
    signInFirst:
      "Először jelentkezz be. Utána döntsd el, hogy az asszisztens dolgozhat-e itt a nevedben.",
    body: "{{assistant}} azt kéri, hogy {{name}} nevében dolgozhasson a Helpoviban.",
    unnamed: "Egy asszisztens",
    can: "Mindent megtehet majd, amit te itt megtehetsz: beszélhet a Botjaiddal, feladatokat adhat és követhet, fájlokat olvashat és beállításokat módosíthat.",
    returns:
      "A választás után visszakerülsz ide: {{host}}. Csak akkor engedélyezd, ha te magad indítottad el ott.",
    returnsToApp:
      "A választás után visszakerülsz egy ezen a számítógépen futó alkalmazásba. Csak akkor engedélyezd, ha te magad indítottad el abban az alkalmazásban.",
    undo: "Bármikor leválaszthatod itt: Beállítások > AI-asszisztensek.",
    allow: "Engedélyezem",
    deny: "Elutasítom",
    working: "Csatlakozás…",
    left: "Kész. Visszatérhetsz az asszisztensedhez.",
    nothing:
      "Itt nincs mit jóváhagyni. Kezdd az asszisztensedben: megnyitja ezt az oldalt, amikor szüksége van rád.",
    stale: "Ez a kérés már nem érvényes. Kezdd újra az asszisztensedben.",
    failed: "Nem sikerült elérni a szervert. Próbáld újra.",
  },
};
