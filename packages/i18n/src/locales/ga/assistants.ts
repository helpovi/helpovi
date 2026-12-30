import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "Cúntóirí AI",
  intro:
    "Is féidir le cúntóir AI a úsáideann tú in áit eile, ar nós ChatGPT nó Claude, obair a dhéanamh duit in Helpovi. Is féidir leis gach rud is féidir leatsa anseo a dhéanamh.",
  loadFailed: "Níorbh fhéidir na cúntóirí a lódáil.",
  address: {
    title: "Seoladh do chúntóirí",
    row: "Seoladh an Helpovi seo",
    copy: "Cóipeáil an seoladh",
    copied: "Cóipeáilte",
    footer:
      "Tabhair é do chúntóir a úsáideann tú féin. Iarrann an cúntóir cead ort anseo sular féidir leis aon rud a dhéanamh.",
    localOnly:
      "Ní oibríonn an seoladh seo ach le haip chúntóra ar an ríomhaire seo. Teastaíonn seoladh https a shroicheann an Helpovi seo ón taobh amuigh ó ChatGPT agus ó chúntóirí eile ar an idirlíon.",
    setUp: "Socraigh cianrochtain",
    askOwner: "Socraíonn úinéir é sin sna Socruithe, Cianrochtain.",
  },
  steps: {
    title: "Conas ceangal",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "I socruithe ChatGPT, cuir nascóir saincheaptha leis, ar a dtugtar freastalaí MCP freisin. Greamaigh an seoladh thuas agus roghnaigh OAuth mar mhodh logála isteach. Ansin osclaíonn ChatGPT an Helpovi seo, áit a logálann tú isteach agus a roghnaíonn tú Ceadaigh.",
    othersTitle: "Claude, Cursor, Codex agus eile",
    others:
      "Cuir cianfhreastalaí MCP leis an seoladh thuas leis. Osclaíonn an cúntóir an Helpovi seo agus iarrann sé cead ort ar an mbealach céanna.",
  },
  connected: {
    title: "Cúntóirí ceangailte",
    empty: "Níl aon cheann ann fós. Feicfear cúntóir anseo nuair a cheadaíonn tú é.",
    lastUsed: "Úsáid dheireanach: {{time}}",
    neverUsed: "Níor úsáideadh fós é",
    where: "{{host}} · {{used}}",
    disconnect: "Dícheangail",
    disconnectFailed: "Níorbh fhéidir é a dhícheangal. Bain triail eile as.",
    footer: "Stopann cúntóir dícheangailte láithreach. Is féidir leis cead a iarraidh ort arís.",
  },
  consent: {
    title: "Ceangail cúntóir",
    signInFirst:
      "Logáil isteach ar dtús. Ansin socraigh an bhfuil cead ag an gcúntóir oibriú anseo i d’ainm.",
    body: "Tá {{assistant}} ag iarraidh oibriú in Helpovi mar {{name}}.",
    unnamed: "Cúntóir",
    can: "Beidh sé in ann gach rud is féidir leatsa anseo a dhéanamh: labhairt le do chuid Botanna, tascanna a thabhairt agus a leanúint, comhaid a léamh agus socruithe a athrú.",
    returns:
      "Tar éis duit rogha a dhéanamh, téann tú ar ais go {{host}}. Ná ceadaigh é mura tusa a thosaigh é seo ansin.",
    returnsToApp:
      "Tar éis duit rogha a dhéanamh, téann tú ar ais go haip ar an ríomhaire seo. Ná ceadaigh é mura tusa a thosaigh é seo san aip sin.",
    undo: "Is féidir leat é a dhícheangal am ar bith sna Socruithe, Cúntóirí AI.",
    allow: "Ceadaigh",
    deny: "Diúltaigh",
    working: "Á cheangal…",
    left: "Déanta. Is féidir leat dul ar ais chuig do chúntóir.",
    nothing:
      "Níl aon rud le faomhadh anseo. Tosaigh i do chúntóir. Osclóidh sé an leathanach seo nuair a theastóidh tú uaidh.",
    stale: "Ní oibríonn an iarraidh seo a thuilleadh. Tosaigh arís i do chúntóir.",
    failed: "Níorbh fhéidir an freastalaí a shroicheadh. Bain triail eile as.",
  },
};
