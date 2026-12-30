import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "Dirbtinio intelekto asistentai",
  intro:
    "Dirbtinio intelekto asistentas, kurį naudojate kitur, pavyzdžiui, „ChatGPT“ ar „Claude“, gali dirbti „Helpovi“ už jus. Jis gali daryti viską, ką čia galite jūs.",
  loadFailed: "Nepavyko įkelti asistentų.",
  address: {
    title: "Adresas asistentams",
    row: "Šio „Helpovi“ adresas",
    copy: "Kopijuoti adresą",
    copied: "Nukopijuota",
    footer:
      "Duokite jį tik asistentui, kurį naudojate patys. Prieš ką nors darydamas asistentas čia paprašo jūsų leidimo.",
    localOnly:
      "Šis adresas veikia tik asistento programėlei šiame kompiuteryje. „ChatGPT“ ir kitiems interneto asistentams reikia https adreso, kuriuo šį „Helpovi“ galima pasiekti iš išorės.",
    setUp: "Nustatyti nuotolinę prieigą",
    askOwner: "Ją nustato savininkas skiltyje Nustatymai > Nuotolinė prieiga.",
  },
  steps: {
    title: "Kaip prijungti",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "„ChatGPT“ nustatymuose pridėkite pasirinktinę jungtį, dar vadinamą MCP serveriu. Įklijuokite viršuje esantį adresą ir prisijungimo būdu pasirinkite OAuth. Tada „ChatGPT“ atidarys šį „Helpovi“, kuriame prisijungsite ir pasirinksite „Leisti“.",
    othersTitle: "Claude, Cursor, Codex ir kiti",
    others:
      "Pridėkite nuotolinį MCP serverį su viršuje esančiu adresu. Asistentas atidarys šį „Helpovi“ ir taip pat paprašys jūsų leidimo.",
  },
  connected: {
    title: "Prijungti asistentai",
    empty: "Kol kas nėra. Asistentas čia atsiranda, kai jam leidžiate.",
    lastUsed: "Naudota: {{time}}",
    neverUsed: "Dar nenaudota",
    where: "{{host}} · {{used}}",
    disconnect: "Atjungti",
    disconnectFailed: "Nepavyko atjungti. Bandykite dar kartą.",
    footer: "Atjungtas asistentas iškart sustoja. Jis gali vėl paprašyti leidimo.",
  },
  consent: {
    title: "Prijungti asistentą",
    signInFirst:
      "Pirmiausia prisijunkite. Tada nuspręskite, ar asistentas gali čia dirbti jūsų vardu.",
    body: "{{assistant}} prašo leidimo dirbti „Helpovi“ kaip {{name}}.",
    unnamed: "Asistentas",
    can: "Jis galės daryti viską, ką čia galite jūs: kalbėtis su jūsų Botais, skirti ir sekti užduotis, skaityti failus ir keisti nustatymus.",
    returns: "Pasirinkę grįšite į {{host}}. Leiskite tik tuo atveju, jei tai ten pradėjote patys.",
    returnsToApp:
      "Pasirinkę grįšite į programėlę šiame kompiuteryje. Leiskite tik tuo atveju, jei tai toje programėlėje pradėjote patys.",
    undo: "Jį galite bet kada atjungti skiltyje Nustatymai > Dirbtinio intelekto asistentai.",
    allow: "Leisti",
    deny: "Atmesti",
    working: "Prijungiama…",
    left: "Atlikta. Galite grįžti į savo asistentą.",
    nothing:
      "Čia nėra ko tvirtinti. Pradėkite savo asistente. Jis atidarys šį puslapį, kai jam jūsų prireiks.",
    stale: "Ši užklausa nebegalioja. Pradėkite iš naujo savo asistente.",
    failed: "Nepavyko pasiekti serverio. Bandykite dar kartą.",
  },
};
