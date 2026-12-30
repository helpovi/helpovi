import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "Gervigreindaraðstoðarmenn",
  intro:
    "Gervigreindaraðstoðarmaður sem þú notar annars staðar, til dæmis ChatGPT eða Claude, getur unnið fyrir þig í Helpovi. Hann getur gert allt sem þú getur gert hér.",
  loadFailed: "Ekki tókst að sækja aðstoðarmennina.",
  address: {
    title: "Veffang fyrir aðstoðarmenn",
    row: "Veffang þessa Helpovi",
    copy: "Afrita veffangið",
    copied: "Afritað",
    footer:
      "Láttu aðstoðarmann sem þú notar fá það. Hann spyr þig hér áður en hann getur gert nokkuð.",
    localOnly:
      "Þetta veffang virkar aðeins fyrir aðstoðarforrit í þessari tölvu. ChatGPT og aðrir aðstoðarmenn á netinu þurfa https-veffang sem nær í þetta Helpovi utan frá.",
    setUp: "Setja upp fjaraðgang",
    askOwner: "Eigandi setur það upp undir Stillingar > Fjaraðgangur.",
  },
  steps: {
    title: "Svona tengirðu",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "Bættu við sérsniðinni tengingu, einnig kallaðri MCP-þjóni, í stillingum ChatGPT. Límdu veffangið hér að ofan og veldu OAuth sem innskráningu. Þá opnar ChatGPT þetta Helpovi, þar sem þú skráir þig inn og velur „Leyfa“.",
    othersTitle: "Claude, Cursor, Codex og fleiri",
    others:
      "Bættu við ytri MCP-þjóni með veffanginu hér að ofan. Aðstoðarmaðurinn opnar þetta Helpovi og spyr þig á sama hátt.",
  },
  connected: {
    title: "Tengdir aðstoðarmenn",
    empty: "Engir enn. Aðstoðarmaður birtist hér þegar þú hefur leyft hann.",
    lastUsed: "Síðast notað: {{time}}",
    neverUsed: "Ekki notað enn",
    where: "{{host}} · {{used}}",
    disconnect: "Aftengja",
    disconnectFailed: "Ekki tókst að aftengja. Reyndu aftur.",
    footer: "Aftengdur aðstoðarmaður stöðvast strax. Hann getur spurt þig aftur.",
  },
  consent: {
    title: "Tengja aðstoðarmann",
    signInFirst:
      "Skráðu þig fyrst inn. Ákveddu svo hvort aðstoðarmaðurinn megi vinna hér í þínu nafni.",
    body: "{{assistant}} biður um að fá að vinna í Helpovi sem {{name}}.",
    unnamed: "Aðstoðarmaður",
    can: "Hann mun geta gert allt sem þú getur gert hér: spjallað við Bottana þína, falið þeim verkefni og fylgst með þeim, lesið skrár og breytt stillingum.",
    returns:
      "Þegar þú hefur valið ferðu aftur á {{host}}. Leyfðu þetta aðeins ef þú hófst þetta þar.",
    returnsToApp:
      "Þegar þú hefur valið ferðu aftur í forrit í þessari tölvu. Leyfðu þetta aðeins ef þú hófst þetta í því forriti.",
    undo: "Þú getur aftengt hann hvenær sem er undir Stillingar > Gervigreindaraðstoðarmenn.",
    allow: "Leyfa",
    deny: "Hafna",
    working: "Tengist…",
    left: "Lokið. Þú getur farið aftur í aðstoðarmanninn þinn.",
    nothing:
      "Hér er ekkert að samþykkja. Byrjaðu í aðstoðarmanninum þínum. Hann opnar þessa síðu þegar hann þarf á þér að halda.",
    stale: "Þessi beiðni gildir ekki lengur. Byrjaðu aftur í aðstoðarmanninum þínum.",
    failed: "Ekkert samband við netþjóninn. Reyndu aftur.",
  },
};
