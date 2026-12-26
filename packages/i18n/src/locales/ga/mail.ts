import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "Seoladh ríomhphoist",
  open: "Seoladh ríomhphoist an Bhot {{name}}",
  none: "Níl aon cheann ann fós",
  intro:
    "Cuir ríomhphost ar aghaidh chuig {{name}}, abair os a chionn cad atá uait, agus tiocfaidh an freagra ar ais sa snáithe céanna, chugatsa amháin. Tá an obair le feiceáil anseo san aip freisin.",
  loadError: "Níorbh fhéidir an seoladh ríomhphoist a lódáil.",
  notSetUp: {
    title: "Níl aon seoladh ríomhphoist ag {{name}} fós",
    body: "Tá úinéir in ann ceann a shocrú le bosca poist atá agat cheana.",
  },
  address: {
    copy: "Cóipeáil an seoladh",
    copied: "Cóipeáilte",
    contact: "Sábháil mar theagmhálaí",
    looked: "Seiceáilte: {{when}}",
    soon: "Seiceálfar an bosca poist laistigh de nóiméad.",
    behind: "Bosca poist: {{mailbox}}",
  },
  mine: {
    counts: "Tosaíonn ríomhphost a sheolann tú ó na seoltaí seo obair: {{addresses}}.",
    none: "Ní thosaíonn aon ríomhphost uait obair fós. Deimhnigh an seoladh óna scríobhann tú ar dtús.",
    open: "Do sheoltaí ríomhphoist",
  },
  trouble: {
    signIn:
      "Ní ghlacann an bosca poist lena phasfhocal a thuilleadh. Fanann ríomhphost ansin go dtí go scríobhann tú ceann nua.",
    unreachable: "Níl an bosca poist ag freagairt faoi láthair. Fanann ríomhphost ansin.",
    channel:
      "Freagraíonn an Bot seo ríomhphost mar aip teachtaireachtaí anois. Múch Ríomhphost ansin, nó bain an seoladh seo.",
    missing: "Tá sonraí logála isteach an bhosca poist imithe. Socraigh an seoladh arís.",
  },
  setUp: {
    title: "Úsáid bosca poist atá agat",
    change: "Athraigh an bosca poist",
    note: "Roghnaigh ceann a bhaineann leis an mBot seo, bosca poist nua a d’oscail tú dó mar shampla. Ní léann {{name}} ach ríomhphost nua a seoladh chuig a sheoladh, agus ní bhaineann sé leis an gcuid eile.",
    mailbox: "Bosca poist",
    mailboxHint: "An seoladh a úsáideann tú chun logáil isteach ann",
    invalid: "Scríobh seoladh iomlán, ada@company.com mar shampla.",
    password: "A phasfhocal",
    passwordHint:
      "Teastaíonn pasfhocal aipe anseo ó Gmail, iCloud, Yahoo agus ó fhormhór na seirbhísí a bhfuil logáil isteach dhá chéim acu. Cruthaíonn tú ceann i socruithe slándála an bhosca poist.",
    imap: "Freastalaí do ríomhphost isteach (IMAP)",
    smtp: "Freastalaí do ríomhphost amach (SMTP)",
    serverHint: "Tá ainm an dá cheann ar leathanaigh chabhrach do sheirbhíse ríomhphoist.",
    other: "Scríobhann daoine chuig seoladh eile",
    otherHint:
      "Ná húsáid é seo ach nuair a thagann ríomhphost don seoladh sin isteach sa bhosca poist seo, ó sheoladh atreoraithe ar d’fhearann féin mar shampla. Fág folamh é murach sin.",
    submit: "Socraigh é",
    working: "Ag logáil isteach sa bhosca poist. D’fhéadfadh sé seo nóiméad a thógáil.",
    done: "Tá seoladh ríomhphoist ag {{name}} anois.",
    failed: "Níorbh fhéidir é a shocrú. Bain triail eile as.",
  },
  refused: {
    signIn: "Níor ghlac an bosca poist leis an seoladh agus leis an bpasfhocal seo.",
    unreachable: "Níor fhreagair an freastalaí ríomhphoist. Seiceáil ainmneacha an dá fhreastalaí.",
    channel:
      "Freagraíonn Bot an bosca poist seo mar aip teachtaireachtaí cheana. Múch Ríomhphost ansin ar dtús.",
    missing: "Níorbh fhéidir na sonraí logála isteach a shábháil. Bain triail eile as.",
    receiver:
      "Ní thaispeánann an bosca poist seo fós cé a sheol ríomhphost i ndáiríre, mar sin d’fhéadfadh duine bréagach obair a thabhairt don Bhot. Seol trí ríomhphost ar a laghad chuige ó dhá sheirbhís ríomhphoist éagsúla, ansin bain triail eile as. Má fhanann sé mar seo, úsáid bosca poist ó sheirbhís eile.",
    taken: "Faigheann Bot eile an ríomhphost seo cheana. Roghnaigh seoladh eile.",
  },
  turnOff: {
    action: "Bain an seoladh",
    title: "An seoladh a bhaint?",
    body: "Ní léifidh ná ní fhreagróidh {{name}} ríomhphost a thuilleadh, agus bainfear pasfhocal an bhosca poist anseo. Coinníonn an bosca poist a chuid ríomhphost.",
    confirm: "Bain é",
    done: "Baineadh an seoladh.",
    failed: "Níorbh fhéidir é a bhaint. Bain triail eile as.",
  },
  others: {
    title: "Ríomhphost ó dhaoine eile",
    note: "Níor thosaigh na ríomhphoist seo aon rud agus ní bhfuair aon duine freagra. Fanann siad ar an liosta ar feadh 30 lá.",
    empty: "Níor tháinig aon ríomhphost eile isteach.",
    loadError: "Níorbh fhéidir na ríomhphoist eile a lódáil.",
    noSubject: "Gan ábhar",
    reason: {
      unknown: "Níor dheimhnigh aon duine anseo an seoladh seo",
      automated: "Seolta ag ríomhaire, freagra as láthair mar shampla",
      unproven: "Níorbh fhéidir an seoltóir a fhíorú",
      rights: "Níl cead ag an duine seo obair a thabhairt don Bhot",
      large: "Níos mó ná {{size}} MB",
      many_one: "Níos mó ná ríomhphost amháin ón duine seo in uair an chloig",
      many_two: "Níos mó ná {{count}} ríomhphost ón duine seo in uair an chloig",
      many_few: "Níos mó ná {{count}} ríomhphost ón duine seo in uair an chloig",
      many_many: "Níos mó ná {{count}} ríomhphost ón duine seo in uair an chloig",
      many_other: "Níos mó ná {{count}} ríomhphost ón duine seo in uair an chloig",
    },
    add: "Cuir an seoltóir leis",
    addTitle: "Cé leis an seoladh?",
    addNote:
      "Seolfar ríomhphost le nasc chuig {{address}}. Nuair a osclaíonn an duine sin anseo é, logáilte isteach, tosaíonn ríomhphost ón seoladh sin obair. Ní oibreofar ar an ríomhphost seo, mar sin iarr ar an duine é a sheoladh arís.",
    person: "Duine",
    choose: "Roghnaigh duine",
    send: "Seol an nasc",
    sent: "Tá an nasc ar a bhealach chuig {{address}}.",
    delete: "Scrios",
    deleteLabel: "Scrios an ríomhphost “{{subject}}”",
    deleted: "Bogadh go bosca bruscair an bhosca poist é.",
    onlyHere: "Bainte den liosta seo. Tá an ríomhphost féin sa bhosca poist fós.",
    deleteFailed: "Níorbh fhéidir é a scriosadh. Bain triail eile as.",
  },
  my: {
    title: "Do sheoltaí ríomhphoist",
    row: "Tosaíonn ríomhphost a sheolann tú chuig Bot ó cheann díobh seo obair",
    intro:
      "Oibríonn Bot a bhfuil seoladh ríomhphoist aige ar an méid a chuireann tú ar aghaidh chuige. Ní ghlacann sé leis gur uaitse ríomhphost ach nuair a thagann sé ó sheoladh a dheimhnigh tú anseo. Fanann a chuid focal i do chomhrá ansin, agus coinnítear an seoltóir agus an t-ábhar ar feadh 90 lá ionas go leanfaidh an chéad ríomhphost eile uait sa snáithe céanna ar aghaidh ansin.",
    loadError: "Níorbh fhéidir do sheoltaí a lódáil.",
    empty: "Níor dheimhnigh tú seoladh fós.",
    confirmed: "Deimhnithe",
    waiting: "Ag fanacht leat an nasc a oscailt",
    remove: "Bain",
    removeLabel: "Bain {{address}}",
    removed: "Ní thosaíonn {{address}} obair a thuilleadh.",
    removeFailed: "Níorbh fhéidir é a bhaint. Bain triail eile as.",
    label: "Cuir seoladh leis",
    hint: "Gheobhaidh tú ríomhphost le nasc a oibríonn ar feadh lae.",
    add: "Seol an nasc",
    sent: "Tá an nasc ar a bhealach chuig {{address}}.",
    again: "Seol arís",
    confirmTitle: "Deimhnigh do sheoladh",
    confirmBody:
      "Tosóidh ríomhphost ón seoladh ar seoladh an nasc seo chuige obair i d’ainm. Ná deimhnigh é ach má d’iarr tú an nasc seo nó má sheol úinéir duit é.",
    confirm: "Deimhnigh",
    done: "Tosaíonn ríomhphost ón seoladh {{address}} obair anois.",
    expired:
      "Tá an nasc seo róshean, úsáideadh cheana é, nó seoladh chuig cuntas duine eile é. Iarr ceann nua thíos.",
    confirmFailed: "Níorbh fhéidir é a dheimhniú. Bain triail eile as.",
  },
  link: {
    noMailbox:
      "Níl seoladh ríomhphoist fós ag aon Bhot ar féidir leat scríobh chuige, mar sin ní féidir an nasc a sheoladh.",
    tooMany:
      "Sin an iomarca seoltaí nó nasc faoi láthair. Bain triail eile as i gceann uair an chloig, nó bain ceann.",
    taken: "Tá an seoladh seo deimhnithe do chuntas cheana.",
    unsent:
      "Níorbh fhéidir an ríomhphost a sheoladh. Seiceáil an seoladh agus bain triail eile as.",
    failed: "Níorbh fhéidir an nasc a sheoladh. Bain triail eile as.",
  },
  notice: {
    list: "Ríomhphoist i d’ainm",
    title: {
      unproven: "Tháinig ríomhphost i d’ainm nárbh fhéidir a fhíorú",
      unknown: "Níor thosaigh ríomhphost i d’ainm aon rud",
      automated: "Níor thosaigh ríomhphost uathoibríoch i d’ainm aon rud",
      rights: "Ní féidir leat obair a thabhairt don Bhot {{name}} le ríomhphost",
      large: "Bhí do ríomhphost rómhór don Bhot {{name}}",
      many: "Sheol tú go leor ríomhphost chuig {{name}} in uair an chloig",
      read: "Níor éirigh leis an mBot {{name}} do ríomhphost a léamh",
      work: "Níor chríochnaigh {{name}} an obair ó do ríomhphost",
      unsent: "B’fhéidir nár shroich an freagra ón mBot {{name}} thú",
    },
    body: {
      unproven:
        "Níor thosaigh aon rud agus ní bhfuair aon duine freagra. Más tusa a sheol é, cuir seoladh an Bhot {{name}} faoi “Chuig” agus seol arís é. Má bhí sé ann cheana, níor thug do sheirbhís ríomhphoist aon chruthúnas gur tusa a bhí ann, mar sin scríobh ó sheoladh eile de do chuid. Murar sheol tú é, d’úsáid duine éigin do sheoladh.",
      unknown: "Seol arís é ó sheoladh a dheimhnigh tú.",
      automated:
        "Níl aon rud le déanamh, mura tusa féin a scríobh é. Más tú, seol arís é mar ríomhphost nua.",
      rights: "Iarr ar úinéir an ceart obair a thabhairt don Bhot seo, ansin seol arís é.",
      large:
        "Glactar le ríomhphost suas le {{size}} MB. Seol é le comhaid níos lú, nó cuir leis an gcomhrá iad.",
      many_one:
        "Bhí an ceann seo os cionn na teorann, ceann amháin san uair an chloig, agus níor oibríodh air. Seol arís é níos déanaí.",
      many_two:
        "Bhí an ceann seo os cionn na teorann, {{count}} cheann san uair an chloig, agus níor oibríodh air. Seol arís é níos déanaí.",
      many_few:
        "Bhí an ceann seo os cionn na teorann, {{count}} cinn san uair an chloig, agus níor oibríodh air. Seol arís é níos déanaí.",
      many_many:
        "Bhí an ceann seo os cionn na teorann, {{count}} gcinn san uair an chloig, agus níor oibríodh air. Seol arís é níos déanaí.",
      many_other:
        "Bhí an ceann seo os cionn na teorann, {{count}} ceann san uair an chloig, agus níor oibríodh air. Seol arís é níos déanaí.",
      read: "Níl sé sa bhosca poist a thuilleadh, nó níorbh fhéidir a sheoltóir a fhíorú arís. Seol uair amháin eile é.",
      work: "Oscail an comhrá chun a fheiceáil cá fhad a chuaigh sé, nó seol an ríomhphost arís.",
      unsent: "Níor seoladh an dara huair é. Is féidir leat é a léamh sa chomhrá.",
    },
    line: "“{{subject}}” chuig {{address}}, {{when}}",
    seen: "Déanta",
    seenFailed: "Níorbh fhéidir é a chur i leataobh. Bain triail eile as.",
  },
  chat: {
    line: "Ríomhphost a sheol {{name}}: {{subject}}",
    noSubject: "Ríomhphost a sheol {{name}}",
    files: "Leis: {{files}}",
  },
  letter: {
    answer: "D’fhreagair {{name}} é seo in Novogent. An comhrá iomlán: {{url}}",
    confirmSubject: "Deimhnigh do sheoladh ríomhphoist do Novogent",
    confirm:
      "Dia duit,\n\nmá dheimhníonn tú {{address}}, beidh tú in ann ríomhphost a chur ar aghaidh uaidh chuig {{name}} agus an freagra a fháil anseo.\n\nOscail an nasc seo, logáilte isteach i do chuntas Novogent féin. Oibríonn sé ar feadh lae:\n{{url}}\n\nMura bhfuil a fhios agat cad faoi atá sé seo, ná déan aon rud.",
  },
};
