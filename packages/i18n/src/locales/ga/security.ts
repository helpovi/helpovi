import type { Translated } from "../../translation";

export const security: Translated = {
  title: "Logáil isteach agus slándáil",
  loadFailed: "Níorbh fhéidir é seo a lódáil. Bain triail eile as.",
  confirm: {
    title: "Deimhnigh gur tusa atá ann",
    body: "Ar mhaithe le slándáil, logáil isteach arís sula leanann tú ar aghaidh.",
    passkey: "Deimhnigh le paseochair",
    password: "Pasfhocal",
    submit: "Deimhnigh le pasfhocal",
    working: "Á sheiceáil…",
  },
  passkeys: {
    title: "Paseochracha",
    footer:
      "Le paseochair, logálann tú isteach le do mhéarlorg, le d’aghaidh nó le PIN an ghléis. Oibríonn sí ag príomhsheoladh an spáis oibre seo.",
    unnamed: "Paseochair",
    added: "Curtha leis: {{date}}",
    empty: "Níl aon phaseochair ann fós",
    add: "Cuir paseochair leis",
    adding: "Ag fanacht le do phaseochair…",
    remove: "Bain",
    lastWayIn:
      "Cuir pasfhocal nó paseochair eile leis sula mbaineann tú an t-aon phaseochair atá agat.",
    notHere: "Ní oibríonn paseochracha san fhuinneog seo nó ag an seoladh seo.",
  },
  password: {
    title: "Pasfhocal",
    footer: "Úsáid do phasfhocal san áit nach n-oibríonn paseochracha, mar shampla san aip deisce.",
    isSet: "Socraithe",
    none: "Gan socrú",
    setUp: "Socraigh pasfhocal cúltaca",
    change: "Athraigh an pasfhocal",
    current: "An pasfhocal reatha",
    new: "Pasfhocal nua",
    save: "Sábháil an pasfhocal",
    saving: "Á shábháil…",
    saved: "Sábháladh an pasfhocal.",
    changed:
      "Athraíodh an pasfhocal. Logáladh do chuid gléasanna eile amach agus dícheanglaíodh do chuid cúntóirí AI.",
    cancel: "Cealaigh",
  },
  authenticator: {
    title: "Aip fíordheimhnithe",
    footer:
      "Tar éis do phasfhocail, iarrann Helpovi an cód a thaispeánann aip ar do ghuthán. Ní theastaíonn cód le paseochair.",
    on: "Ar siúl",
    off: "Múchta",
    needsPassword: "Socraigh pasfhocal ar dtús. Ní theastaíonn cód le paseochair.",
    turnOn: "Cuir ar siúl",
    turnOff: "Múch",
    newCodes: "Cruthaigh cóid chúltaca nua",
    password: "Do phasfhocal",
    continue: "Lean ar aghaidh",
    cancel: "Cealaigh",
    codesTitle: "Sábháil do chóid chúltaca",
    codesBody:
      "Má chailleann tú do ghuthán, logálann gach ceann díobh seo isteach thú uair amháin. Coinnigh in áit eile iad seachas ar do ghuthán. Ní thaispeánfar arís iad.",
    codesReplace: "Ní oibríonn na seanchóid chúltaca a thuilleadh.",
    copy: "Cóipeáil",
    copied: "Cóipeáilte",
    download: "Íoslódáil",
    share: "Sábháil nó comhroinn",
    saved: "Shábháil mé iad",
    fileName: "helpovi-coid-chultaca",
    appTitle: "Cuir Helpovi le d’aip",
    appBody:
      "Scan é seo leis an aip fíordheimhnithe, ansin scríobh na sé dhigit a thaispeánann sí.",
    appHere:
      "Cuir Helpovi leis an aip fíordheimhnithe ar an nguthán seo, ansin scríobh na sé dhigit a thaispeánann sí.",
    openApp: "Oscail san aip",
    noApp:
      "Ní ghlacann aon aip ar an nguthán seo leis an eochair. Cóipeáil í agus cuir leis de láimh í.",
    key: "Nó scríobh an eochair seo",
    copyKey: "Cóipeáil an eochair",
    qr: "Cód socraithe d’aip fíordheimhnithe",
    doneOn: "Tá an aip fíordheimhnithe ar siúl.",
    doneOff: "Tá an aip fíordheimhnithe múchta. Is leor do phasfhocal chun logáil isteach.",
    doneCodes: "Tá do chóid chúltaca nua réidh.",
  },
  pairing: {
    title: "Aip ghutháin",
    body: "Logáil do ghuthán isteach gan seoladh ná pasfhocal a scríobh.",
    show: "Taispeáin cód",
    scan: "Scan an cód seo le do ghuthán. Oibríonn sé uair amháin, ar feadh cúig nóiméad, agus logálann sé an guthán isteach mar thú féin, mar sin ná taispeáin d’aon duine eile é.",
    done: "Tá do ghuthán logáilte isteach.",
    unreachable:
      "Ní féidir le guthán teacht ar an Helpovi seo fós, mar ní fhreagraíonn sé ach ar a ríomhaire féin. Tá an t-úinéir in ann é sin a athrú faoi Socruithe > Cianrochtain.",
    failed:
      "Níorbh fhéidir an cód a chruthú. Féach an bhfuil ceangal agat agus bain triail eile as.",
  },
  devices: {
    phoneApp: "Aip ghutháin Helpovi",
    title: "Gléasanna",
    footer:
      "Má logálann tú gléas amach, ní bheidh rochtain aige go dtí go logálfar isteach arís air. Má logálann tú gach gléas eile amach, dícheanglófar do chuid cúntóirí AI freisin.",
    thisDevice: "An gléas seo",
    lastActive: "Úsáid dheireanach: {{time}}",
    desktop: "Aip deisce Helpovi",
    unknown: "Gléas anaithnid",
    signOut: "Logáil amach",
    signOutOthers: "Logáil gach gléas eile amach",
  },
};
