import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Nótaí: {{company}}",
  notice:
    "Dia daoibh, is cúntóir AI de chuid {{company}} mé agus glacaim nótaí sa ghlao seo don duine a d’iarr orm é. Léim fotheidil Google agus ní thaifeadaim fuaim ná físeán. Mura mian libh go nglacfaí nótaí, bainigí den ghlao mé.",
  title: "Nótaí cruinnithe",
  untitled: "Glao Google Meet",
  intro:
    "Seol {{name}} chuig glao Google Meet a thosaíonn tú nó a bhfuair tú cuireadh chuige. Ina dhiaidh sin beidh achoimre, na cinntí agus na tascanna agat anseo.",
  loadError: "Níorbh fhéidir do chruinnithe a lódáil.",
  setUp: {
    title: "Ullmhaigh {{name}} do ghlaonna",
    body: "Teastaíonn breiseán Google Meet do Hermes Agent agus brabhsálaí dá chuid féin ón mBot {{name}}. Tógann an íoslódáil cúpla nóiméad agus ní chosnaíonn sí aon rud.",
    action: "Socraigh é",
    working:
      "Á ullmhú do ghlaonna. Tógann sé seo cúpla nóiméad, agus is féidir leat an leathanach seo a fhágáil.",
    failed:
      "Níor críochnaíodh an socrú. Féach an bhfuil ceangal agus spás saor ag an bhfreastalaí, ansin bain triail eile as.",
    failedStart: "Níorbh fhéidir an socrú a thosú.",
    owner:
      "Caithfidh úinéir é seo a shocrú ar dtús. Ní theastaíonn ach brú amháin ar an leathanach seo.",
  },
  unfit: {
    title: "Níl {{name}} in ann dul isteach i nglaonna anseo",
    body: "Ní oibríonn a ríomhaire, nó an leagan de bhreiseán Google Meet atá air, leis seo. B’fhéidir go dtabharfaidh nuashonrú ar Novogent ar ais é.",
  },
  away: "Níl ríomhaire an Bhot {{name}} ag freagairt faoi láthair, mar sin ní féidir leis dul isteach i nglao.",
  noRight:
    "Is féidir leat do nótaí a léamh anseo. Chun {{name}} a sheoladh chuig glao, teastaíonn an ceart obair a thabhairt dó.",
  start: {
    title: "Glac nótaí i nglao",
    link: "Nasc Google Meet",
    linkHint: "Glao amháin ag an am, meet.google.com/abc-defg-hij mar shampla",
    language: "An teanga a labhraítear sa ghlao",
    action: "Glac nótaí",
    failed: "Níorbh fhéidir {{name}} a sheoladh chuig an nglao. Bain triail eile as.",
    refused: {
      link: "Ní nasc glao Google Meet é seo. Cóipeáil é ón gcuireadh nó ón nglao féin.",
      busy: "Tá Bot i nglao do dhuine anseo cheana. Ní ghlactar nótaí ach i nglao amháin ag an am.",
      held: "Tá {{name}} ar sos, nó tá a bhuiséad don mhí caite.",
      notReady:
        "Níl {{name}} réidh do ghlaonna fós. Féach ar an leathanach seo arís i gceann nóiméid.",
    },
  },
  upcoming: {
    title: "Ó d’fhéilire",
    footer: "Glaonna sna 24 uair an chloig atá romhat. Roghnaigh ceann, ansin brúigh “Glac nótaí”.",
    none: "Níl aon ghlao Google Meet ann sna 24 uair an chloig atá romhat.",
    failed: "Níorbh fhéidir d’fhéilire a léamh.",
    connect: "Ceangail do Google Calendar",
    connectNote: "Ansin roghnaíonn tú glao anseo in áit a nasc a ghreamú.",
  },
  facts: {
    title: "Sula dtosaíonn tú",
    notice:
      "Scríobhann {{name}} ar dtús i gcomhrá an ghlao go bhfuil sé ag glacadh nótaí. Mura féidir leis é sin a dhéanamh, imíonn sé agus ní ghlacann sé aon nótaí.",
    enters:
      "Téann sé isteach faoi ainm a deir go nglacann sé nótaí, agus caithfidh duine sa ghlao é a ligean isteach. Tar éis {{minutes}} nóiméad ag an doras imíonn sé.",
    server:
      "D’fhéadfadh Google Meet diúltú d’fhreastalaí in ionad sonraí. Feicfidh tú anseo é má tharlaíonn sé sin.",
    source:
      "Tagann na nótaí ó fhotheidil Google féin, mar sin d’fhéadfadh ainm nó uimhir a bheith mícheart. Ní thaifeadtar fuaim ná físeán.",
    kept: "Coinnítear focail an ghlao ar feadh {{days}} lá, duitse amháin, agus scriostar ansin iad. Léann an tseirbhís AI a úsáideann {{name}} uair amháin iad chun na nótaí a scríobh.",
  },
  list: {
    title: "Do ghlaonna",
    footer:
      "Ní fheiceann aon duine iad ach tusa. Fanann na nótaí go dtí go scriosann tú iad nó go scriostar an Bot go deo.",
    empty: "Níl aon ghlao ann fós.",
  },
  stage: {
    starting: "Ag dul isteach sa ghlao",
    waiting: "Ag fanacht le ligean isteach",
    joined: "Ag insint do na daoine sa ghlao",
    noting: "Ag glacadh nótaí",
    notingFor_one: "Ag glacadh nótaí le nóiméad",
    notingFor_two: "Ag glacadh nótaí le {{count}} nóiméad",
    notingFor_few: "Ag glacadh nótaí le {{count}} nóiméad",
    notingFor_many: "Ag glacadh nótaí le {{count}} nóiméad",
    notingFor_other: "Ag glacadh nótaí le {{count}} nóiméad",
    writing: "Ag scríobh na nótaí",
    done: "Tá na nótaí réidh",
    failed: "Níor scríobhadh na nótaí",
    empty: "Níor labhair aon duine, mar sin níl aon nótaí ann",
    ended: "Críochnaithe",
  },
  hint: {
    waiting: "Lig isteach ón nglao é. Deir a ainm ansin go nglacann sé nótaí.",
    captions: "Níor tháinig fotheidil Google ar siúl, mar sin níl aon rud á scríobh síos fós.",
    language: "Tá fotheidil Google fós i dteanga eile seachas an ceann a roghnaigh tú.",
  },
  reason: {
    nobody:
      "Níor lig aon duine {{name}} isteach laistigh de {{minutes}} nóiméad, mar sin d’imigh sé.",
    refused:
      "Dhiúltaigh Google Meet nó an t-óstach don Bhot {{name}}. D’fhéadfadh sé seo tarlú nuair is freastalaí in ionad sonraí é a ríomhaire.",
    notice:
      "Níorbh fhéidir leis an mBot {{name}} scríobh i gcomhrá an ghlao, mar sin d’imigh sé agus níor ghlac sé aon nótaí.",
    over: "D’fhág gach duine an glao.",
    left: "D’imigh {{name}} sular chríochnaigh an glao.",
    removed: "Bhain duine éigin {{name}} den ghlao.",
    long: "D’imigh {{name}} tar éis {{hours}} uair an chloig, an t-am is faide a fhanann sé i nglao.",
    unfit:
      "D’athraigh breiseán Google Meet, agus níl {{name}} in ann é féin a chur in aithne a thuilleadh. Ní dheachaigh sé isteach.",
    failed: "Briseadh an ceangal leis an nglao.",
  },
  trouble: {
    held: "Tá {{name}} ar sos, nó tá a bhuiséad don mhí caite. Coinníodh na focail, mar sin is féidir leat triail eile a bhaint as.",
    signedOut:
      "Níl an tseirbhís AI a úsáideann {{name}} logáilte isteach chuige seo. Coinníodh na focail, mar sin is féidir leat triail eile a bhaint as.",
    model: "Níor thug an tseirbhís AI a úsáideann {{name}} freagra inúsáidte. Bain triail eile as.",
    interrupted: "Níor fhreagair ríomhaire an Bhot {{name}}. Bain triail eile as.",
  },
  leave: "Fág anois",
  leaveFailed: "Ní bhfuair {{name}} an teachtaireacht. Bain den ghlao tú féin é má fhanann sé.",
  open: "Oscail na nótaí",
  close: "Dún",
  again: "Scríobh na nótaí",
  againFailed: "Níorbh fhéidir tosú ag scríobh. Bain triail eile as.",
  loadOne: "Níorbh fhéidir an glao seo a lódáil.",
  gone: "Níl an glao seo anseo a thuilleadh.",
  summary: "Achoimre",
  decisions: "Cinntí",
  tasks: {
    title: "Tascanna",
    footer:
      "Feiceann gach duine a oibríonn ansin cárta ar an gclár. Deir sé cé a ghlac an tasc air féin.",
    nobody: "Níor ainmníodh aon duine",
    outside: "{{who}}, gan a bheith sa spás oibre seo",
    add: "Cuir cárta leis",
    added: "Ar an gclár",
    all_one: "Cuir cárta amháin leis",
    all_two: "Cuir {{count}} chárta leis",
    all_few: "Cuir {{count}} chárta leis",
    all_many: "Cuir {{count}} gcárta leis",
    all_other: "Cuir {{count}} cárta leis",
    failed: "Níorbh fhéidir an cárta a chur leis. Bain triail eile as.",
  },
  card: {
    who: "Le déanamh ag {{name}}",
    when: "Cathain: {{when}}",
    from: "Ó nótaí glao: {{title}}",
  },
  words: {
    title: "Cad a dúradh",
    footer:
      "Coinnítear iad go dtí an {{date}}, duitse amháin. Tá siad fós i gcúltaca a rinneadh roimhe sin.",
    forget: "Scrios na focail",
    ask: "An méid a dúradh a scriosadh?",
    body: "Fanann na nótaí. Ní féidir iad a scríobh arís ina dhiaidh seo.",
    failed: "Níorbh fhéidir na focail a scriosadh.",
  },
  delete: {
    action: "Scrios an glao seo",
    ask: "An glao seo a scriosadh?",
    body: "Imíonn a nótaí agus a fhocail go deo. Fanann cártaí a chuir tú leis.",
    failed: "Níorbh fhéidir an glao a scriosadh.",
    done: "Scriosadh an glao",
  },
};
