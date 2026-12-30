import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "Tehisaruassistendid",
  intro:
    "Mujal kasutatav tehisaruassistent, näiteks ChatGPT või Claude, saab Helpovis sinu eest töötada. Ta saab teha kõike, mida sina siin teha saad.",
  loadFailed: "Assistente ei õnnestunud laadida.",
  address: {
    title: "Aadress assistentidele",
    row: "Selle Helpovi aadress",
    copy: "Kopeeri aadress",
    copied: "Kopeeritud",
    footer:
      "Anna see assistendile, mida ise kasutad. Enne kui assistent midagi teha saab, küsib ta siin sinult luba.",
    localOnly:
      "See aadress töötab ainult selles arvutis oleva assistendirakenduse jaoks. ChatGPT ja teised internetis olevad assistendid vajavad https-aadressi, mis jõuab selle Helpovini väljastpoolt.",
    setUp: "Seadista kaugjuurdepääs",
    askOwner: "Omanik saab selle seadistada: Seaded > Kaugjuurdepääs.",
  },
  steps: {
    title: "Kuidas ühendada",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "Lisa ChatGPT seadetes kohandatud konnektor, mida nimetatakse ka MCP-serveriks. Kleebi ülalolev aadress ja vali sisselogimisviisiks OAuth. Seejärel avab ChatGPT selle Helpovi, kus logid sisse ja valid „Luba“.",
    othersTitle: "Claude, Cursor, Codex ja teised",
    others:
      "Lisa kaug-MCP-server ülaloleva aadressiga. Assistent avab selle Helpovi ja küsib sinult luba samamoodi.",
  },
  connected: {
    title: "Ühendatud assistendid",
    empty: "Veel pole. Assistent ilmub siia, kui oled talle loa andnud.",
    lastUsed: "Kasutatud: {{time}}",
    neverUsed: "Pole veel kasutatud",
    where: "{{host}} · {{used}}",
    disconnect: "Katkesta ühendus",
    disconnectFailed: "Ühendust ei õnnestunud katkestada. Proovi uuesti.",
    footer: "Katkestatud ühendusega assistent peatub kohe. Ta saab sinult uuesti luba küsida.",
  },
  consent: {
    title: "Assistendi ühendamine",
    signInFirst:
      "Logi kõigepealt sisse. Siis otsusta, kas assistent tohib siin sinu nimel töötada.",
    body: "{{assistant}} küsib luba töötada Helpovis kasutaja {{name}} nimel.",
    unnamed: "Assistent",
    can: "Ta saab teha kõike, mida sina siin teha saad: vestelda sinu Bottidega, anda ja jälgida ülesandeid, lugeda faile ja muuta seadeid.",
    returns:
      "Pärast valikut jõuad tagasi siia: {{host}}. Luba ainult siis, kui alustasid seda seal ise.",
    returnsToApp:
      "Pärast valikut jõuad tagasi selles arvutis olevasse rakendusse. Luba ainult siis, kui alustasid seda selles rakenduses ise.",
    undo: "Saad ühenduse igal ajal katkestada: Seaded > Tehisaruassistendid.",
    allow: "Luba",
    deny: "Lükka tagasi",
    working: "Ühendamine…",
    left: "Valmis. Võid assistendi juurde tagasi minna.",
    nothing:
      "Siin pole midagi heaks kiita. Alusta oma assistendis. See avab selle lehe, kui ta sind vajab.",
    stale: "See päring enam ei kehti. Alusta oma assistendis uuesti.",
    failed: "Serveriga ei saadud ühendust. Proovi uuesti.",
  },
};
