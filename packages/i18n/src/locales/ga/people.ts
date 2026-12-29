import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Daoine",
  intro:
    "Cé aige a bhfuil cuntas, cé na Botanna a úsáideann gach duine agus cad eile atá ceadaithe dó.",
  introInviter:
    "Na naisc chuiridh a rinne tú. Ligeann gach ceann do dhuine amháin cuntas a chruthú.",
  forbidden:
    "Ní féidir ach le húinéir, nó le duine a dtugann úinéir cead dó cuireadh a thabhairt do dhaoine, é seo a oscailt.",
  loadError: "Níorbh fhéidir na daoine a lódáil.",
  list: "Cuntais",
  closed: "Cuntais dhúnta",
  closedSince: "Dúnta ar an {{date}}",
  you: "{{name}} (tusa)",
  everything: "Úinéir · gach Bot agus gach cead",
  role: {
    label: "Ról",
    owner: "Úinéir",
    member: "Ball",
    ownerHint:
      "Gach rud sa spás oibre a dhéanamh agus obair le gach Bot. Is féidir comhráite gach duine a léamh freisin, ach ní féidir scríobh iontu.",
    memberHint:
      "Úsáideann ball na Botanna a thugann tú dó agus déanann sé an méid a chuireann tú ar siúl thíos.",
    last: "Teastaíonn úinéir amháin ón spás oibre, mar sin déan úinéir de dhuine eile ar dtús.",
    made: "Úinéir anois: {{name}}.",
    removed: "Ball anois: {{name}}.",
    failed: "Níorbh fhéidir é sin a athrú. Bain triail eile as.",
  },
  chats: {
    title: "Comhráite gach duine",
    hint: "Léigh a scríobhann daoine leis na Botanna agus i ngrúpaí",
    botRow: "Comhráite le daoine",
    personRow: "Léigh a gcomhráite",
    intro:
      "Gach a scríobhann daoine leis na Botanna agus i ngrúpaí. Is féidir le húinéir é a léamh anseo, ach gan scríobh.",
    search: "Cuardaigh de réir ainm nó teidil",
    person: "Duine",
    everyone: "Gach duine",
    bot: "Bot",
    everyBot: "Gach Bot",
    nobody: "Gan aon duine taifeadta",
    kind: {
      main: "Príomhchomhrá",
      topic: "Ábhar",
      shared: "Ábhar comhroinnte",
      group: "Grúpa",
    },
    archived: "Sa chartlann",
    empty: "Níor scríobh aon duine aon rud go fóill.",
    noMatch: "Níl aon chomhrá ag teacht leis. Bain triail as ainm eile nó roghnaigh gach duine.",
    failed:
      "Níorbh fhéidir gach comhrá a lódáil. Ar iarraidh: {{names}}. Seiceáil ríomhaire an Bhot agus bain triail eile as.",
    groupsFailed: "Grúpaí",
    more: "Taispeáin tuilleadh",
    messages: "Teachtaireachtaí",
    readFailed:
      "Níorbh fhéidir an comhrá seo a lódáil. Féach an bhfuil ríomhaire an Bhot ar siúl, ansin bain triail eile as.",
    gone: "Níl sé anseo a thuilleadh",
    goneBody: "Scriosadh an comhrá seo.",
    refused: "Ní léann ach úinéir comhráite daoine eile.",
    with: "Scríofa ag {{names}}",
    withNobody: "Níl aon duine taifeadta don chomhrá seo",
    onlyRead: "Ní féidir leat ach léamh anseo.",
    routine: "Gnáthamh",
  },
  permissions: {
    title: "Sa spás oibre",
    makeBots: "Botanna a chruthú",
    files: "Fillteán oibre",
    budget: "Buiséad",
    invite: "Cuireadh a thabhairt do dhaoine",
  },
  hints: {
    makeBots:
      "Ritheann a gcuid Botanna orduithe i gcoimeádán, ach ritheann céimeanna sa bhrabhsálaí ar an bhfreastalaí féin. Ná cuir é seo ar siúl ach do dhaoine a bhfuil muinín agat astu leis an bhfreastalaí.",
    files: "Gach comhad a n-oibríonn na Botanna leis a oscailt, a athrú agus a scriosadh.",
    budget:
      "Na costais a fheiceáil, agus buiséid an spáis oibre agus na mBotanna a úsáideann siad a athrú.",
    invite: "Gan níos mó a thabhairt do dhuine nua ná mar atá acu féin.",
  },
  switch: {
    makeBots: "Tá cead ag {{name}} Botanna a chruthú",
    files: "Tá cead ag {{name}} an fillteán oibre a úsáid",
    budget: "Tá cead ag {{name}} buiséid a athrú",
    invite: "Tá cead ag {{name}} cuireadh a thabhairt do dhaoine",
  },
  changedMeanwhile:
    "D’athraigh duine éigin é seo idir an dá linn. Féach air arís, ansin athraigh é.",
  saveFailed: "Níorbh fhéidir é sin a shábháil. Bain triail eile as.",
  close: {
    title: "Dún an cuntas",
    hint: "Logáiltear an duine amach gach áit agus ní bheidh logáil isteach ar fáil dó. Fanann na comhráite agus na Botanna go dtí go n-osclaíonn tú arís é.",
    own: "Ní féidir leat do chuntas féin a dhúnadh. Tá úinéir eile in ann é a dhéanamh.",
    reopen: "Oscail an cuntas arís",
    reopenHint:
      "Logálann an duine isteach mar a rinne roimhe agus faigheann sé a Bhotanna agus a chomhráite ar ais.",
    done: "Tá an cuntas atá ag {{name}} dúnta.",
    undo: "Cuir ar ceal",
    reopened: "Tá an cuntas atá ag {{name}} oscailte arís.",
    failed: "Níorbh fhéidir an cuntas a athrú. Bain triail eile as.",
  },
};
