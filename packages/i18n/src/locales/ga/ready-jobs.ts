import type { Translated } from "../../translation";

export const readyJobs: Translated = {
  title: "Poist réamhdhéanta",
  intro:
    "Roghnaigh cad atá uait a bheith déanta. Taispeánann gach post toradh amháin duit sula ritheann sé uaidh féin.",
  own: "Rud éigin eile",
  ownIntro: "Roghnaigh Bot agus scríobh do ghnáthamh féin, nó tosaigh óna shamplaí.",
  loadError: "Ní féidir cuntais do chuid Botanna a sheiceáil faoi láthair. Bain triail eile as.",
  open: "Réidh",
  state: {
    ready: "Réidh",
    needsMail: "Cuntas Gmail ag teastáil",
    needsCalendar: "Féilire Google ag teastáil",
    signInMail: "Logáil isteach nua ag teastáil don chuntas Gmail",
    signInCalendar: "Logáil isteach nua ag teastáil don fhéilire Google",
    askOwner: "Iarr ar úinéir den Helpovi seo é a cheangal.",
    unread: "Níorbh fhéidir na cuntais a sheiceáil",
    done: "Socraithe cheana: {{bots}}",
  },
  connect: "Ceangail",
  choose: "Socraigh",
  show: "Taispeáin",
  jobs: {
    look: {
      name: "Bíodh a fhios agat cad atá ag fanacht leat sula bhfiafraíonn tú",
      example: "“Bhog an soláthraí seachadadh Déardaoin go dtí an Luan. An bhfreagróidh mé?”",
    },
    "mail-important": {
      name: "Faigh scéala faoi ríomhphost tábhachtach",
      example: "“Tá Lena Wolf ag fanacht le do chead don chonradh faoin Aoine.”",
      ask: "Cé chomh minic is ceart dó féachaint?",
    },
    "mail-answers": {
      name: "Faigh freagraí ar do ríomhphost mar dhréachtaí",
      example:
        "“Tá 3 dhréacht réidh. Tá ríomhphost amháin ag iarraidh lascaine: déan cinneadh faoi sin ar dtús.”",
      ask: "Cé chomh minic is ceart dó féachaint?",
    },
    "mail-follow-up": {
      name: "Lean suas ríomhphost nár fhreagair aon duine",
      example: "“Tá 2 mheabhrúchán réidh mar dhréachtaí, do Marco agus don siopa priontála.”",
      ask: "Tar éis cé mhéad lá gan freagra?",
    },
    "mail-sort": {
      name: "Faigh do ríomhphost sórtáilte le lipéid",
      example: "“12 ríomhphost sórtáilte: 3 cinn le freagairt, 9 gcinn le léamh.”",
      ask: "Cé chomh minic is ceart dó sórtáil?",
    },
    "meeting-page": {
      name: "Faigh leathanach roimh gach cruinniú le haíonna ón taobh amuigh",
      example:
        "“10:00 le Ana Ruiz, ceannaitheoir. Scríobh tú go deireanach Dé Máirt. Oscailte: an liosta praghsanna.”",
      ask: "Cá fhad roimh an gcruinniú?",
    },
    "after-meeting": {
      name: "Déan tascanna agus dréachtaí ríomhphoist de nótaí cruinnithe",
      example: "“Cruthaíodh 4 thasc, agus dréacht chuig Ana leis an méid a d’aontaigh sibh.”",
    },
  },
  promise: {
    "mail-important":
      "Ní dhéanann sé ach do ríomhphost a léamh. Ní sheolann ná ní athraíonn sé aon rud.",
    "mail-answers":
      "Cuireann sé dréachtaí sa snáithe agus ní sheolann sé ceann riamh. Ní fhaigheann ríomhphost a dteastaíonn do chinneadh uaidh dréacht, agus insítear duit cén fáth.",
    "mail-follow-up": "Cuireann sé dréachtaí sa snáithe agus ní sheolann sé ceann riamh.",
    "mail-sort":
      "Ní dhéanann sé ach lipéid a chur leis. Ní scriosann, ní bhogann agus ní chuireann sé aon rud sa chartlann.",
    "meeting-page":
      "Ní dhéanann sé ach d’fhéilire agus do ríomhphost a léamh. Ní théann sé isteach sa chruinniú agus ní thaifeadann sé é.",
  },
  every_one: "Gach nóiméad",
  every_two: "Gach {{count}} nóiméad",
  every_few: "Gach {{count}} nóiméad",
  every_many: "Gach {{count}} nóiméad",
  every_other: "Gach {{count}} nóiméad",
  days_one: "Lá amháin",
  days_two: "{{count}} lá",
  days_few: "{{count}} lá",
  days_many: "{{count}} lá",
  days_other: "{{count}} lá",
  before_one: "Nóiméad amháin roimhe",
  before_two: "{{count}} nóiméad roimhe",
  before_few: "{{count}} nóiméad roimhe",
  before_many: "{{count}} nóiméad roimhe",
  before_other: "{{count}} nóiméad roimhe",
  who: "Cén Bot a dhéanfaidh é?",
  styleHint: "Scríobhann an Bot mar a deir do leathanach “An chaoi a scríobhann tú”.",
  styleOpen: "Oscail é",
  setup: {
    try: "Taispeáin toradh amháin dom",
    trying: "Ag obair ar an gcéad toradh",
    tryingNote:
      "Léann sé mar a léifidh sé níos déanaí. Ní sheoltar ná ní athraítear aon rud. D’fhéadfadh sé seo cúpla nóiméad a thógáil.",
    result: "Seo a d’aimsigh sé",
    nothing: "Níor aimsigh sé aon scéal nua faoi láthair. Is toradh maith é sin freisin.",
    wouldDo: "Dhéanfadh sé é seo freisin",
    keep: "Cuir ar siúl é",
    leave: "Ná coinnigh é",
    on: "Tá {{name}} ar siúl.",
    failed: "Níorbh fhéidir é a shocrú. Níor sábháladh aon rud. Bain triail eile as.",
    triedReason: "Níor éirigh leis an gcéad toradh, mar sin níor sábháladh aon rud. {{reason}}",
    triedFailed:
      "Níor éirigh leis an gcéad toradh, mar sin níor sábháladh aon rud. Bain triail eile as.",
    dropFailed:
      "Níorbh fhéidir an gnáthamh a thriail tú a scriosadh. Tá sé múchta agus ar an liosta fós.",
  },
  look: {
    question:
      "An mbreathnóidh an Bot seo ar do chuntais cheangailte anois is arís agus an dtabharfaidh sé aire don mhéid a aimsíonn sé?",
    does: "Léann sé an ríomhphost, an féilire agus na seirbhísí eile atá ceangailte. An méid atá le déanamh, socraíonn sé é i do chomhrá: freagraíonn sé, cuireann sé coinní in áirithe, ceartaíonn sé agus insíonn sé duit cad a rinne sé.",
    never:
      "Le linn na súilfhéachana ní dhéanann sé ach léamh, mar sin ní féidir le haon rud i ríomhphost stráinséara é a chur ag gníomhú. Oibríonn sé i do chomhrá ina dhiaidh sin, de réir na rialacha céanna is a bhíonn i gcónaí.",
    cost: "Úsáideann gach féachaint beagán de do chuntas AI, gach lá.",
    often: "Cé mhéad uair sa lá?",
    times_one: "Uair amháin",
    times_two: "{{count}} uair",
    times_few: "{{count}} huaire",
    times_many: "{{count}} n-uaire",
    times_other: "{{count}} uair",
    yes: "Féach dom",
    started: "Tá an chéad súilfhéachaint tosaithe. Feicfidh tú an toradh i do chomhrá.",
    startFailed: "Níorbh fhéidir an fhéachaint a thosú. Bain triail eile as.",
    on: "Féachann {{bot}} trí do chuntais cheangailte duit.",
    stop: "Stop den fhéachaint",
    stopped: "Ní fhéachann sé trí do chuntais a thuilleadh.",
    stopFailed: "Níorbh fhéidir é a stopadh. Bain triail eile as.",
  },
  leftOut: {
    title_one: "Fágtha ar lár ({{count}})",
    title_two: "Fágtha ar lár ({{count}})",
    title_few: "Fágtha ar lár ({{count}})",
    title_many: "Fágtha ar lár ({{count}})",
    title_other: "Fágtha ar lár ({{count}})",
    raise: "Tarraing anuas é",
    raiseThis: "Tarraing anuas é: {{title}}",
    raisedMark: "Tarraingthe anuas",
    raised: "Tá sé ina chárta anois, agus lorgóidh an Bot tuilleadh dá leithéid.",
    raiseFailed: "Níorbh fhéidir é a tharraingt anuas. Bain triail eile as.",
    own: "Ní fheiceann aon duine é seo ach tusa",
  },
  after: {
    notes: "Do nótaí nó an tras-scríbhinn",
    notesHint: "Greamaigh anseo iad. Osclaítear comhrá ina dtosaíonn an Bot láithreach.",
    send: "Tosaigh",
    message:
      "Seo mo nótaí ó chruinniú. Cruthaigh tasc do gach rud atá le déanamh ag duine éigin, le hainm an duine agus an spriocdháta má tá siad sna nótaí. Má tá cuntas ríomhphoist ceangailte, ullmhaigh na ríomhphoist leantacha mar dhréachtaí agus ná seol aon cheann. Inis dom cad a d’fhág tú ar lár mar nach raibh na nótaí soiléir.",
  },
  chatFailed: "Níorbh fhéidir an comhrá a thosú. Bain triail eile as.",
  style: {
    title: "An chaoi a scríobhann tú",
    row: "Do thuin, freagraí a thug tú roimhe seo agus do rialacha, do dhréachtaí do chuid Botanna",
    intro:
      "Leanann Botanna a dhréachtaíonn nó a fhreagraíonn ríomhphost duit an leathanach seo. Ní féidir ach leatsa é a oscailt agus a athrú.",
    own: "D’fhocail féin",
    label: "Conas a scríobhann tú?",
    hint: "Conas a bheannaíonn tú, cé chomh fada is a scríobhann tú agus conas a shíníonn tú, líne amháin an ceann.",
    save: "Sábháil",
    saved: "Sábháilte.",
    failed: "Níorbh fhéidir é sin a shábháil. Bain triail eile as.",
    loadError: "Ní féidir an leathanach seo a lódáil faoi láthair. Bain triail eile as.",
    learn: {
      title: "Foghlaim ó ríomhphoist a sheol tú",
      text_one:
        "Léann Helpovi comhrá amháin a d’fhreagair tú, stopann sé agus taispeánann sé duit cad a d’fhoghlaim sé. Coinníonn, athraíonn nó scriosann tú gach cuid. Ní úsáideann aon Bhot rud nár choinnigh tú.",
      text_two:
        "Léann Helpovi {{count}} chomhrá a d’fhreagair tú, stopann sé agus taispeánann sé duit cad a d’fhoghlaim sé. Coinníonn, athraíonn nó scriosann tú gach cuid. Ní úsáideann aon Bhot rud nár choinnigh tú.",
      text_few:
        "Léann Helpovi {{count}} chomhrá a d’fhreagair tú, stopann sé agus taispeánann sé duit cad a d’fhoghlaim sé. Coinníonn, athraíonn nó scriosann tú gach cuid. Ní úsáideann aon Bhot rud nár choinnigh tú.",
      text_many:
        "Léann Helpovi {{count}} gcomhrá a d’fhreagair tú, stopann sé agus taispeánann sé duit cad a d’fhoghlaim sé. Coinníonn, athraíonn nó scriosann tú gach cuid. Ní úsáideann aon Bhot rud nár choinnigh tú.",
      text_other:
        "Léann Helpovi {{count}} comhrá a d’fhreagair tú, stopann sé agus taispeánann sé duit cad a d’fhoghlaim sé. Coinníonn, athraíonn nó scriosann tú gach cuid. Ní úsáideann aon Bhot rud nár choinnigh tú.",
      privacy:
        "Léann an tseirbhís AI a úsáideann {{bot}} na ríomhphoist seo. Folaíonn Helpovi seoltaí, uimhreacha fada agus na hainmneacha a aithníonn sé ar dtús, agus ní choinníonn sé aon ríomhphost.",
      mailbox: "Bosca poist",
      by: "Cé na comhráite?",
      byLabel: "Lipéad",
      bySearch: "Cuardach",
      label: "Lipéad",
      pickLabel: "Roghnaigh lipéad",
      noLabels: "Níl aon lipéad sa bhosca poist seo. Úsáid cuardach.",
      labelsFailed: "Níorbh fhéidir na lipéid a léamh. Bain triail eile as nó úsáid cuardach.",
      search: "Focail le cuardach",
      searchHint: "Cuardach do sheirbhíse ríomhphoist. Ní chomhairtear ach na sé mhí is déanaí.",
      start_one: "Léigh comhrá amháin",
      start_two: "Léigh {{count}} chomhrá",
      start_few: "Léigh {{count}} chomhrá",
      start_many: "Léigh {{count}} gcomhrá",
      start_other: "Léigh {{count}} comhrá",
      other: "Roghnaigh comhráite eile",
      unread:
        "Níor fhreagair roinnt Botanna, mar sin d’fhéadfadh bosca poist a bheith ar iarraidh anseo.",
      mailboxesFailed: "Ní féidir do bhoscaí poist a sheiceáil faoi láthair. Bain triail eile as.",
    },
    none: {
      connect: "Níl bosca poist ag aon Bhot de do chuid fós. Ceangail ceann ar dtús.",
      ask: "Níl bosca poist ag aon Bhot de do chuid fós. Iarr ar úinéir an ceart chun ceann acu a bhainistiú, agus ansin ceangail do cheann féin.",
      open: "Oscail na ceangail",
      notOwn:
        "Níl Helpovi in ann a dhéanamh amach gur leatsa {{mailbox}}, agus ní féidir ach leis an duine a logáil isteach i mbosca poist cead a thabhairt é a léamh. Más leatsa é, bain é faoi Ceangail agus logáil isteach arís tú féin.",
      notOwnAsk:
        "Logáil duine eile isteach sa bhosca poist a úsáideann do chuid Botanna, agus ní féidir ach leis an duine sin cead a thabhairt é a léamh. Iarr ar úinéir an ceart chun Bot a bhainistiú, agus ansin ceangail do cheann féin.",
      notOwnConnect:
        "Logáil duine eile isteach sa bhosca poist a úsáideann do chuid Botanna, agus ní féidir ach leis an duine sin cead a thabhairt é a léamh. Ceangail do cheann féin faoi Ceangail.",
      nameless:
        "Tá roinnt boscaí poist ag do Bhot. Tabhair ainm don bhosca poist {{mailbox}} faoi Ceangail, ionas go léifear an ceann ceart.",
      namelessAsk:
        "Tá roinnt boscaí poist ag do Bhot, agus níl ainm ar {{mailbox}}. Bain é thíos, agus ansin ceangail arís é le hainm.",
      signIn:
        "Tá deireadh leis an logáil isteach sa bhosca poist {{mailbox}}. Logáil isteach arís faoi Ceangail.",
      signInAsk:
        "Tá an logáil isteach ar {{mailbox}} thart. Chun logáil isteach arís, ní mór duit an ceart an Bot a bhainistiú. Iarr ar úinéir é.",
    },
    reading_one: "Comhrá amháin á léamh. Is féidir leat an leathanach seo a fhágáil.",
    reading_two: "Suas le {{count}} chomhrá á léamh. Is féidir leat an leathanach seo a fhágáil.",
    reading_few: "Suas le {{count}} chomhrá á léamh. Is féidir leat an leathanach seo a fhágáil.",
    reading_many: "Suas le {{count}} gcomhrá á léamh. Is féidir leat an leathanach seo a fhágáil.",
    reading_other: "Suas le {{count}} comhrá á léamh. Is féidir leat an leathanach seo a fhágáil.",
    read_one: "Léadh comhrá amháin as {{mailbox}}",
    read_two: "Léadh {{count}} chomhrá as {{mailbox}}",
    read_few: "Léadh {{count}} chomhrá as {{mailbox}}",
    read_many: "Léadh {{count}} gcomhrá as {{mailbox}}",
    read_other: "Léadh {{count}} comhrá as {{mailbox}}",
    more: "Léigh tuilleadh",
    allRead:
      "Níl aon rud eile le léamh anseo. Is é {{most}} comhrá ó na sé mhí is déanaí an teorainn.",
    nothing:
      "Níor tháinig aon rud aníos minic go leor le foghlaim uaidh. Triail lipéad nó cuardach eile.",
    kinds: {
      answer: "Freagraí ar cheisteanna coitianta",
      tone: "An chaoi a scríobhann tú",
      rule: "Rialacha a mholann sé",
    },
    ruleNote: "Níl riail i bhfeidhm go dtí go gcoinníonn tú í.",
    seen_one: "Ó chomhrá amháin",
    seen_two: "Ó {{count}} chomhrá",
    seen_few: "Ó {{count}} chomhrá",
    seen_many: "Ó {{count}} gcomhrá",
    seen_other: "Ó {{count}} comhrá",
    kept: "Coinnithe",
    keep: "Coinnigh",
    keepAll: "Coinnigh gach líne agus freagra",
    change: "Athraigh",
    drop: "Scrios",
    keepThis: "Coinnigh: {{text}}",
    changeThis: "Athraigh: {{text}}",
    dropThis: "Scrios: {{text}}",
    question: "Ceist",
    answer: "Freagra",
    text: "Téacs",
    cancel: "Cealaigh",
    forget: "Déan dearmad air seo ar fad",
    forgetNote:
      "Scriosann sé seo gach rud a foghlaimíodh ó do ríomhphost, an méid a choinnigh tú san áireamh, agus stopann Botanna ag foghlaim ó do dhréachtaí. Fanann d’fhocail féin. Ní féidir é seo a chur ar ceal.",
    forgetConfirm: "Déan dearmad ar gach rud",
    forgotten: "Scriosadh gach rud a foghlaimíodh ó do ríomhphost.",
    offer: {
      title: "An chaoi a bhfreagraíonn tú a fhoghlaim?",
      text: "Tá Helpovi in ann 30 comhrá a d’fhreagair tú a léamh, ionas go mbeidh do ghuth féin ar dhréachtaí. Roghnaíonn tú cé acu agus seiceálann tú cad a d’fhoghlaim sé. Léann seirbhís AI an Bhot na ríomhphoist sin.",
      open: "Féach conas a oibríonn sé",
      notNow: "Ní anois",
    },
    trouble: {
      signIn:
        "Tá deireadh leis an logáil isteach sa bhosca poist seo. Logáil isteach arís faoi Ceangail an Bhot.",
      unreadable:
        "Níor thug an tseirbhís ríomhphoist freagra ab fhéidir le Helpovi a léamh. Bain triail eile as.",
      account:
        "D’fhreagair bosca poist eile seachas an ceann a roghnaigh tú, mar sin stop Helpovi agus níor choinnigh sé aon rud.",
      signedOut:
        "Níl cuntas AI an Bhot seo logáilte isteach. Logáil isteach arís faoi Socruithe > Samhlacha.",
      model: "Níor thug seirbhís AI an Bhot freagra inúsáidte. Bain triail eile as.",
      interrupted: "Cuireadh isteach ar an léamh. Bain triail eile as.",
    },
    refused: {
      held: "Níl an Bot seo in ann obair faoi láthair: tá sé ar sos nó tá a bhuiséad caite.",
      busy: "Tá léamh ag rith cheana.",
      mailbox: "Níl an bosca poist seo ar fáil duit a thuilleadh.",
      limit: "Tá teorainn na léamh go léir sroichte.",
    },
  },
  offer: {
    title: "Molann {{bot}} gnáthamh",
    accounts: "Úsáideann sé {{accounts}}",
    trial: "Scríobhann sé chuig duine éigin, mar sin tosaíonn sé le triail nach seolann aon rud.",
    what: "Cad a dhéanfadh sé",
    setUp: "Socraigh é",
    decline: "Níl sé uaim",
    done: "Tá {{name}} socraithe.",
    declined: "Ní mholfar arís é.",
    over: "D’fhreagair duine éigin é seo cheana.",
    failed: "Níorbh fhéidir é sin a shábháil. Bain triail eile as.",
  },
};
