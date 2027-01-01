import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "Mipangilio",
  loadError: "Imeshindwa kufikia seva kwa sasa. Hakikisha inafanya kazi, kisha ujaribu tena.",
  hermesOffline: "Imeshindwa kufikia Hermes kwa sasa. Hakikisha inafanya kazi, kisha ujaribu tena.",
  repair: {
    intro:
      "Urekebishaji hutafuta Hermes upya, husasisha huduma ya gateway yake na huangalia muunganisho. Data ya eneo lako la kazi haibadiliki.",
    start: "Rekebisha muunganisho",
    running: "Inarekebisha…",
    reason: "Ujumbe kutoka Hermes",
    done: "Imerekebishwa. Helpovi inaifikia Hermes tena.",
    restarting: "Imerekebishwa. Helpovi inaanza upya ili kuitumia…",
    notDone: "Helpovi bado haiwezi kufikia Hermes. Hatua za mwisho hapo juu zinaeleza sababu.",
    failed: "Urekebishaji ulisimama kabla ya kukamilika. Jaribu tena.",
    notInstalled: "Seva hii haitumii usakinishaji ambao Helpovi inaweza kurekebisha.",
  },
  readOnly: "Ni mmiliki pekee anayeweza kubadilisha hili.",
  mainBot: {
    fallback: "Bot wako mkuu",
  },
  sections: {
    label: "Sehemu za mipangilio",
    setup: "Maandalizi",
    account: "Akaunti",
    company: "Eneo la kazi",
    models: "Modeli",
    notifications: "Arifa",
    security: "Usalama",
    assistants: "Wasaidizi wa akili bandia",
    remoteAccess: "Ufikiaji wa mbali",
    backups: "Nakala rudufu",
    memory: "Kumbukumbu",
    server: "Seva",
    changes: "Historia ya mabadiliko",
    deleted: "Vilivyofutwa",
    about: "Kuhusu",
  },
  groups: {
    you: "Wewe",
    workspace: "Eneo la kazi na Bot",
    server: "Seva na ufikiaji",
  },
  search: {
    label: "Tafuta kwenye mipangilio",
    results: "Mipangilio iliyopatikana",
    found_one: "Mpangilio {{count}} umepatikana",
    found_other: "Mipangilio {{count}} imepatikana",
    none: "Hakuna mpangilio unaolingana. Jaribu neno lingine.",
    everywhere: "Tafuta kwenye Helpovi yote",
  },
  frame: {
    person: "{{name}}, {{title}}",
    line: "{{company}} · {{person}}",
  },
  index: {
    titleEmail: "{{title}} · {{email}}",
    services_one: "Huduma {{count}}",
    services_other: "Huduma {{count}}",
    quiet: "Utulivu {{start}}–{{end}}",
    devices_one: "Kifaa {{count}}",
    devices_other: "Vifaa {{count}}",
    version: "Toleo {{version}}",
    serverHealthy: "Inafanya kazi vizuri",
    serverDegraded: "Inahitaji kuangaliwa",
    serverUnreachable: "Imeshindwa kufikia Hermes",
  },
  account: {
    title: "Akaunti",
    intro: "Watu wa eneo hili la kazi huona jina na picha yako.",
  },
  company: {
    title: "Eneo la kazi",
    intro: "Kila mtu kwenye eneo hili la kazi huona jina, rangi na nembo ileile.",
    name: "Jina",
    nameHint:
      "Huonekana kando ya aikoni ya eneo la kazi, kwenye menyu na kwenye ukurasa wa Eneo la kazi.",
    nameFailed: "Jina halikuhifadhiwa. Jaribu tena.",
    saveName: "Hifadhi jina",
    timeZone: "Saa za eneo",
    timeZoneNote:
      "Taratibu mpya na ripoti za wiki hufuata saa hii. Taratibu ulizo nazo tayari zinabaki na saa zake.",
    timeZoneFailed: "Saa za eneo hazikuhifadhiwa. Jaribu tena.",
    contents: "Kwenye eneo hili la kazi",
    teams: "Timu",
    budget: "Bajeti",
    monthlyLimit: "Kikomo cha mwezi",
    noLimit: "Hakuna",
    spent: "Zilizotumika mwezi huu",
    spentShare: "{{spent}} · {{share}}%",
  },
  rows: {
    models: "Modeli",
    modelsNone: "Bado hakuna",
    bots: "Bot",
    people: "Watu",
    transfer: "Kuhamisha na kukabidhi",
    backupsOn: "Imewashwa",
    backupsOff: "Imezimwa",
  },
  chat: {
    title: "Gumzo",
    steps: "Onyesha hatua Bot akiwa kazini",
    stepsNote: "Ikizimwa, hatua ya karibuni pekee ndiyo huonekana. Iguse ili uone zote.",
    lookout: "Madokezo ya kando Bot akiwa kazini",
    lookoutNote:
      "Bot akikumalizia kazi ndefu, gumzo hupitiwa haraka na huenda ukaonyeshwa jambo moja ambalo ungejuta kulikosa. Hutumia modeli ya Bot mwenyewe.",
    suggest: "Pendekeza ujumbe wangu unaofuata",
    suggestNote:
      "Baada ya jibu, kisanduku tupu cha ujumbe huonyesha unachoweza kuuliza baadaye. Hutumwa tu unapoutuma. Kila pendekezo ni ombi moja fupi zaidi kwa modeli ya Bot mwenyewe, ambalo hugharimu kidogo.",
  },
  appearance: {
    title: "Mwonekano wa programu",
    theme: "Mandhari",
    system: "Ya mfumo",
    light: "Meupe",
    dark: "Meusi",
    sample: "A",
    textSize: "Ukubwa wa maandishi",
    small: "Maandishi madogo",
    default: "Maandishi ya ukubwa chaguomsingi",
    large: "Maandishi makubwa",
    larger: "Maandishi makubwa zaidi",
    largest: "Maandishi makubwa kabisa",
    note: "Huhifadhiwa kwenye akaunti yako, kwa hiyo kila kifaa unachoingia kinaonekana vilevile.",
    columnsNote: "Ukurasa tu ndio unaobaki kwenye skrini. Zirudishe kwa {{keys}}",
    companyColour: "Rangi ya eneo la kazi",
    companyColourNote:
      "Aikoni iliyo juu ya menyu hutumia rangi hii kwa kila mtu. Chagua rangi itakayokusaidia kutofautisha maeneo yako ya kazi.",
    companyColourFailed: "Rangi haikubadilika. Jaribu tena.",
    companyLogo: "Nembo ya eneo la kazi",
    companyLogoNote:
      "Kila mtu huona nembo hii upande wa kushoto wa skrini pana, kwenye kichupo cha kivinjari na kwenye orodha ya maeneo ya kazi ya programu ya kompyuta.",
    companyLogoFailed: "Nembo haikubadilika. Jaribu tena.",
  },
  picture: {
    choose: "Chagua picha",
    change: "Badilisha",
    remove: "Ondoa",
    unreadable: "Helpovi haiwezi kusoma faili hiyo kama picha. Chagua PNG, JPEG, WebP au SVG.",
  },
  profile: {
    title: "Wasifu",
    picture: "Picha yako",
    pictureNote: "Kila mtu kwenye eneo hili la kazi huiona kando ya jina lako.",
    pictureFailed: "Picha haikubadilika. Jaribu tena.",
    name: "Jina",
    nameHint: "Jina ambalo watu wa eneo hili la kazi huliona.",
    nameEmpty: "Andika jina.",
    nameFailed: "Jina halikubadilika. Jaribu tena.",
    save: "Hifadhi",
    email: "Barua pepe",
  },
  language: {
    title: "Lugha",
    beta: "{{name}} (beta)",
  },
  timeZone: {
    title: "Saa za eneo",
    note: "Saa zote huonyeshwa na huwekwa kwa kufuata saa hii.",
    device: "Otomatiki ({{zone}})",
    server: "Saa ya seva",
    company: "Saa ya eneo la kazi",
  },
  signOut: "Ondoka",
  signingOut: "Inaondoka…",
  signOutFailed: "Imeshindwa kuondoka. Angalia intaneti, kisha ujaribu tena.",
  backups: {
    title: "Nakala rudufu",
    intro:
      "Kwa ratiba yako, Helpovi huhifadhi nakala ya rekodi, akaunti, folda ya kazi na kumbukumbu za eneo la kazi. Pia huhifadhi nakala ya Bot, mazungumzo na taratibu za kila kompyuta iliyounganishwa.",
    unavailable:
      "Seva hii inafanya kazi bila folda ya usakinishaji, kwa hiyo haitengenezi nakala rudufu. Simamisha Helpovi na unakili folda yake ya data mwenyewe.",
    unavailableRestore:
      "Ili kurudi kwenye hali ya awali, simamisha Helpovi, rudisha folda ya data kutoka nakala yako mwenyewe, kisha uianzishe tena.",
    off: {
      title: "Hifadhi nakala ya eneo la kazi kwa ratiba",
      body: "Kila nakala rudufu husimbwa kwa ufunguo wa kurejesha data unaokaa nawe pekee. Bila ufunguo huo hakuna anayeweza kufungua nakala, hata Helpovi.",
      start: "Washa nakala rudufu",
      bodyKept:
        "Nakala rudufu zitaendelea kwa ufunguo wa kurejesha data uliohifadhi awali. Kama huna tena ufunguo huo, tengeneza mpya.",
      resume: "Washa kwa ufunguo uliohifadhiwa",
    },
    key: {
      title: "Ufunguo wako wa kurejesha data",
      body: "Uweke kwenye kidhibiti cha manenosiri, au uuchapishe na kuutunza mahali salama. Hufungua kila nakala rudufu itakayotengenezwa kuanzia sasa. Helpovi haiuhifadhi na haiwezi kuuonyesha tena.",
      replacing:
        "Nakala rudufu za awali zitaendelea kufunguka kwa ufunguo wa zamani pekee. Tunza ufunguo huo hadi nakala hizo zifutwe.",
      copy: "Nakili",
      copied: "Umenakiliwa",
      save: "Hifadhi kama faili",
      fileName: "helpovi-ufunguo-wa-kurejesha.txt",
      fileText:
        "# Ufunguo wa kurejesha data wa Helpovi\n# Hufungua nakala rudufu zilizotengenezwa nao: helpovi restore --key-file <faili hii>, au age -d -i <faili hii>.\n{{key}}\n",
      saved: "Nimehifadhi ufunguo wa kurejesha data",
      turnOn: "Washa nakala rudufu",
      useNew: "Tumia ufunguo mpya",
      cancel: "Ghairi",
      failed: "Imeshindwa kutengeneza ufunguo. Jaribu tena.",
      gone: "Ufunguo mwingine wa kurejesha data ulitengenezwa baada ya huu, kwa hiyo nakala rudufu hazitumii huu. Tengeneza ufunguo mpya na uuhifadhi.",
    },
    status: {
      title: "Hali",
      last: "Nakala ya mwisho",
      never: "Bado hakuna",
      next: "Nakala inayofuata",
      soon: "Baada ya dakika chache",
      running: "Inahifadhi nakala",
      now: "Hifadhi nakala sasa",
      failed: "Nakala rudufu ya mwisho ilishindwa",
    },
    steps: {
      hermes: "Inahifadhi nakala ya Bot",
      database: "Inahifadhi nakala ya rekodi za Helpovi",
      memory: "Inahifadhi nakala ya kumbukumbu",
      archive: "Inasimba nakala rudufu",
      folder: "Inainakili kwenye folda",
      s3: "Inaipakia kwenye hifadhi ya S3",
    },
    problems: {
      off: "Nakala rudufu bado hazina ufunguo wa kurejesha data.",
      notInstalled: "Seva hii haitengenezi nakala rudufu.",
      busy: "Kuna nakala rudufu nyingine inayotengenezwa au kurejeshwa. Jaribu tena ikimalizika.",
      changed:
        "Bot walikuwa kazini nakala rudufu ilipokuwa inatengenezwa, kwa hiyo hakuna nakala iliyohifadhiwa. Jaribu tena wakimaliza.",
      hermes:
        "Hermes imeshindwa kuhifadhi nakala yake. Hakikisha inafanya kazi, kisha ujaribu tena.",
      database: "Imeshindwa kusoma rekodi za Helpovi.",
      archive: "Imeshindwa kuandika nakala rudufu. Angalia nafasi iliyobaki kwenye diski ya seva.",
    },
    missingMachines:
      "Nakala rudufu ya mwisho haina data ya kompyuta moja au zaidi zilizooanishwa. Ziunganishe upya na uhifadhi nakala tena kabla ya kurejesha eneo la kazi.",
    missingMemory:
      "Hifadhidata ya kumbukumbu haimo kwenye nakala rudufu ya mwisho kwa sababu huduma ya kumbukumbu ilikuwa imesimama. Angalia Mipangilio > Kumbukumbu.",
    missingHermesFiles:
      "Hermes iliacha faili chache nje ya nakala rudufu ya mwisho. Nyingine zote zimo.",
    missingMemoryElsewhere:
      "Kumbukumbu zinafanya kazi kama huduma yake yenyewe ambayo Helpovi haiwezi kuihifadhia nakala kutoka hapa, kwa hiyo hifadhidata yake haimo kwenye nakala rudufu. Hifadhi nakala yake pale inapofanya kazi. Urejeshaji huiacha ilivyo.",
    sameVolume:
      "Helpovi inafanya kazi ndani ya container, na nakala rudufu hizi ziko kwenye volume ileile ya eneo la kazi. Volume hiyo ikipotea, nazo zinapotea. Andaa “Nakili kwenye hifadhi ya S3” hapa chini, au pakua nakala rudufu na uiweke mahali pengine.",
    leftOut: {
      title: "Visivyomo kwenye nakala rudufu",
      signIns:
        "Tovuti ambazo Bot wameingia kwenye kivinjari chao. Baada ya kurejesha, waingize tena.",
      downloads:
        "Vile ambavyo zana za Bot zinaweza kuvipakua tena, kama modeli za kwenye kompyuta, programu na kache. Matumizi ya kwanza baada ya kurejesha huchukua muda mrefu zaidi.",
      memory: "Hifadhidata ya huduma ya kumbukumbu ambayo Helpovi haiiendeshi yenyewe.",
    },
    folderFailed: "Nakala rudufu ya mwisho haikunakiliwa kwenye folda.",
    s3Failed: "Nakala rudufu ya mwisho haikupakiwa kwenye hifadhi ya S3.",
    kept: {
      title: "Kwenye seva",
      footer_one:
        "Ziko kwenye {{location}} katika seva. Kila mahali hubaki na nakala {{count}} ya karibuni zaidi.",
      footer_other:
        "Ziko kwenye {{location}} katika seva. Kila mahali hubaki na nakala {{count}} za karibuni zaidi.",
      incomplete: "Nakala isiyo kamili",
      memory: "pamoja na kumbukumbu",
      beforeRestore: "ilihifadhiwa kabla ya kurejesha",
      download: "Pakua nakala rudufu ya {{date}}",
      none: "Nakala rudufu ya kwanza itaonekana hapa ikikamilika.",
    },
    schedule: {
      title: "Wakati",
      shortcuts: "Machaguo ya haraka",
      nightly: "Kila usiku saa 04:00",
      sixHours: "Kila baada ya saa 6",
      hourly: "Kila saa",
      weekly: "Kila Jumapili saa 04:00",
      custom: "Ratiba yako",
      clock: "Kwa saa ya seva ({{zone}}).",
      label: "Ratiba ya cron",
      hint: "Dakika, saa, siku ya mwezi, mwezi na siku ya wiki, kwa saa ya seva ({{zone}}).",
      next: "Zinazofuata: {{runs}}.",
      invalid:
        "Ratiba hiyo haiwezi kutumika. Andika sehemu tano, kwa mfano 0 4 * * * kwa kila usiku saa 04:00.",
      save: "Hifadhi",
      footer:
        "Seva ikikosa nakala rudufu kwa sababu ilikuwa imezimwa, nakala hiyo hutengenezwa mara seva inapowaka. “Hifadhi nakala sasa” hutengeneza moja wakati wowote.",
    },
    keep: {
      title: "Nakala za kuhifadhi",
      label: "Idadi ya nakala kila mahali",
      roomLabel: "Kikomo cha nafasi kila mahali, kwa GB",
      roomHint:
        "Acha wazi kama hutaki kikomo. Nakala za zamani zaidi hufutwa kwanza, na ya karibuni zaidi hubaki hata ikizidi kikomo.",
      roomInvalid: "Andika namba kamili ya GB, au acha wazi.",
      hint: "Nakala mpya ikitengenezwa, ya zamani zaidi hufutwa.",
      invalid: "Andika namba kamili kuanzia 1 hadi {{max}}.",
      save: "Hifadhi",
    },
    folder: {
      title: "Nakili kwenye folda",
      footer:
        "Folda iliyo kwenye kompyuta ya seva, kama vile diski nyingine au folda inayopakiwa na programu ya kusawazisha faili. Kila nakala rudufu hunakiliwa huko pia.",
      label: "Folda",
      hint: "Njia kamili ya folda iliyopo, kwa mfano /mnt/backup/helpovi",
      none: "Hakuna",
      save: "Hifadhi",
      remove: "Acha kunakili",
      unwritable:
        "Helpovi haiwezi kuandika kwenye folda hii. Hakikisha ipo na kwamba seva ina ruhusa ya kuandika humo.",
    },
    s3: {
      title: "Nakili kwenye hifadhi ya S3",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2 au hifadhi yoyote yenye API ya S3. Kila nakala rudufu hupakiwa huko pia, ikiwa imesimbwa.",
      endpoint: "Endpoint",
      endpointHint:
        "Kwa mfano https://<account>.r2.cloudflarestorage.com au https://s3.eu-central-1.amazonaws.com",
      region: "Eneo",
      regionHint: "auto kwa Cloudflare R2",
      bucket: "Bucket",
      prefix: "Folda ndani ya bucket",
      prefixHint: "Si lazima. Huishia na /, kwa mfano helpovi/",
      accessKeyId: "ID ya ufunguo wa ufikiaji",
      secretAccessKey: "Ufunguo wa siri wa ufikiaji",
      secretKept: "Acha wazi ili kubaki na uliohifadhiwa",
      save: "Hakikisha na uhifadhi",
      remove: "Acha kupakia",
      refused:
        "Hifadhi ya S3 imekataa funguo hizi ({{code}}). Angalia bucket na ruhusa za ufunguo.",
      unreachable: "Imeshindwa kufikia hifadhi ya S3. Angalia endpoint.",
      needsSecret: "Weka ufunguo wa siri wa ufikiaji.",
    },
    recovery: {
      title: "Ufunguo wa kurejesha data",
      newKey: "Tengeneza ufunguo mpya",
      newKeyHint: "Ikiwa huenda mtu mwingine ameuona ufunguo wa sasa",
    },
    turnOff: "Zima nakala rudufu",
    turnedOff: "Nakala rudufu zimezimwa",
    undo: "Tendua",
    saved: "Mipangilio ya nakala rudufu imehifadhiwa",
    row: {
      failed: "Nakala rudufu ya mwisho imeshindwa",
      copyFailed: "Kunakili kwa mwisho kumeshindwa",
    },
    tell: {
      title: "Nakala rudufu hazitengenezwi",
      copyTitle: "Nakala rudufu hazinakiliwi",
      body: "{{why}} Helpovi itajaribu tena wakati unaofuata kwenye ratiba. Angalia kinachohitajika kwenye [Mipangilio > Nakala rudufu](/settings/backups).",
    },
    restore: {
      title: "Kurejesha",
      footer:
        "Helpovi huhifadhi kwanza nakala ya seva hii ili uweze kutendua urejeshaji. Kurejesha hubadilisha data ya eneo la kazi na huondoa kila mtu kwenye akaunti yake. Bot aliyeondolewa kwa mtu baada ya nakala kutengenezwa harudi kwake. Kwenye kompyuta mpya, mwanzoni wamiliki pekee ndio hubaki na Bot wao. Ukitendua chini ya “Mabadiliko ya karibuni ya muundo” kwenye Muundo wa timu, kila mtu hurudishiwa wake kwa pamoja.",
      pairing:
        "Kwenye kila kompyuta iliyooanishwa, fungua programu ya kompyuta ya Helpovi. Tumia faili ya kompyuta hiyo iliyo ndani ya nakala iliyorejeshwa, pamoja na msimbo mpya wa kuoanisha kutoka eneo la kazi.",
      start: "Rejesha nakala rudufu",
      startHint: "Kutoka kwenye seva, folda, hifadhi ya S3 au faili iliyo kwenye kifaa hiki",
      container:
        "Helpovi inafanya kazi ndani ya container hapa. Urejeshaji husimamisha container na kuweka nakala rudufu mahali pake inapoanza tena. Docker na Coolify huianzisha zenyewe, isipokuwa sera yake ya kuanza upya imezimwa. Hapo ianzishe mwenyewe.",
      noService: {
        title: "Seva hii haiwezi kujianzisha upya",
        body: "Helpovi husimama ili kurejesha nakala rudufu, na hapa hakuna huduma ya kuianzisha tena. Endesha helpovi restore pamoja na faili ya nakala rudufu kwenye kompyuta ya seva.",
      },
      last: "Urejeshaji wa mwisho",
      stages: {
        fetching: "Inapakua nakala rudufu kutoka hifadhi ya S3",
        opening: "Inafungua nakala rudufu",
        undoPoint: "Inahifadhi nakala ya data ya sasa, ili urejeshaji uweze kutenduliwa",
        stopping: "Inasimamisha Helpovi na Bot wake",
        hermes: "Inarejesha Bot",
        database: "Inarejesha rekodi za Helpovi",
        workspace: "Inarejesha folda ya kazi",
        memory: "Inarejesha kumbukumbu",
        starting: "Inaanzisha Helpovi tena",
      },
      restarting:
        "Helpovi imesimama wakati nakala rudufu inarejeshwa. Ukurasa huu utaendelea wenyewe Helpovi ikirudi.",
      done: "Seva hii imerejeshwa kutoka kwenye nakala rudufu ya {{date}}.",
      undo: "Ili kutendua, rejesha nakala rudufu iliyohifadhiwa kabla yake ({{backup}}) kwa ufunguo uleule wa kurejesha data.",
      changedUndo:
        "Sehemu ya nakala rudufu imesharejeshwa. Ili kurudi nyuma, rejesha nakala iliyohifadhiwa kabla yake ({{backup}}) kwa ufunguo uleule wa kurejesha data.",
      hermesNote: "Hermes iliacha baadhi ya faili nje.",
      hermesSays: "Ujumbe kutoka Hermes",
      workspaceAside: "Folda ya kazi iliyokuwa hapa sasa iko kwenye {{folder}} katika seva.",
      memoryFailed:
        "Imeshindwa kurejesha kumbukumbu. Angalia kinachohitajika kwenye Mipangilio > Kumbukumbu.",
      signIn:
        "Helpovi imerudi na akaunti zilizo kwenye nakala rudufu. Ingia kwa akaunti mojawapo kama ilivyokuwa wakati huo ili uone urejeshaji uliishaje.",
      signInAction: "Ingia",
      notBack:
        "Helpovi bado haijarudi. Pakia ukurasa huu upya baada ya dakika chache. Isiporudi, anzisha Helpovi, au container inamofanya kazi, kwenye kompyuta ya seva.",
      problems: {
        notInstalled: "Seva hii haina usakinishaji wa kurejesha.",
        noService:
          "Hakuna huduma ya kuanzisha seva hii tena baada ya kurejesha. Endesha helpovi restore kwenye kompyuta ya seva.",
        busy: "Kuna nakala rudufu inayotengenezwa au kurejeshwa. Jaribu tena ikimalizika.",
        updating: "Hermes inasasishwa. Rejesha baada ya sasisho kukamilika.",
        noFile: "Nakala rudufu haipo tena mahali ilipokuwa. Ichague tena.",
        fetch:
          "Imeshindwa kupakua nakala rudufu kutoka hifadhi ya S3. Angalia “Nakili kwenye hifadhi ya S3”, kisha ujaribu tena.",
        wrongKey: "Ufunguo huu wa kurejesha data haufungui nakala rudufu hii.",
        notABackup:
          "Helpovi imeshindwa kuthibitisha nakala rudufu hii. Chagua nyingine iliyo kamili.",
        otherVersion:
          "Nakala rudufu hii ilitengenezwa na toleo jipya zaidi la Helpovi au Hermes, kwa hiyo hakuna kilichobadilishwa. Sasisha Helpovi hapa kwanza, kisha uirejeshe.",
        otherAccess:
          "Akaunti au ruhusa za hapa zimebadilika tangu nakala rudufu hii, au ni ya eneo lingine la kazi, kwa hiyo hakuna kilichobadilishwa. Irejeshe kwenye Helpovi mpya na tupu kabla mtu yeyote hajafungua akaunti humo.",
        undoPoint:
          "Imeshindwa kuhifadhi kwanza nakala ya data ya sasa, kwa hiyo hakuna kilichorejeshwa.",
        hermesRefused:
          "Hermes imekataa nakala rudufu na haikurejesha chochote. Helpovi hii haijabadilika.",
        failed: "Urejeshaji ulisimama kabla ya kukamilika.",
        lost: "Urejeshaji umeisha bila kuonyesha matokeo yake.",
      },
      sheet: {
        title: "Rejesha nakala rudufu",
        description:
          "Nakala utakayochagua itachukua nafasi ya data ya eneo la kazi iliyo kwenye seva hii.",
        backup: "Nakala rudufu",
        choose: "Chagua nakala rudufu",
        loadFailed: "Imeshindwa kuorodhesha nakala rudufu kwa sasa.",
        none: "Bado hakuna nakala rudufu hapa. Pakia moja kutoka kwenye kifaa hiki.",
        incomplete:
          "Unahitaji nakala rudufu kamili ili kurejesha eneo la kazi. Chagua nakala nyingine au pakia faili.",
        unverified: "Haijathibitishwa",
        checkOnOpen:
          "Faili hii haijathibitishwa. Helpovi itaikagua kwa ufunguo wako wa kurejesha data kabla ya kubadilisha data yoyote.",
        places: {
          here: "Kwenye seva",
          folder: "Kwenye folda",
          s3: "Kwenye hifadhi ya S3",
        },
        unread: {
          folder:
            "Imeshindwa kusoma folda ya nakala rudufu, kwa hiyo nakala zake hazijaorodheshwa.",
          s3: "Imeshindwa kufikia hifadhi ya S3, kwa hiyo nakala zake hazijaorodheshwa.",
        },
        upload: "Pakia faili ya nakala rudufu",
        uploading: "Inapakia {{name}}: {{percent}}",
        uploaded: "Kutoka kwenye kifaa hiki: {{name}}",
        uploadFailed: "Upakiaji umesimama. Jaribu tena.",
        uploadNoRoom:
          "Diski ya seva haina nafasi ya nakala rudufu hii. Ongeza nafasi, kisha ujaribu tena.",
        cancelUpload: "Ghairi upakiaji",
        key: "Ufunguo wa kurejesha data",
        keyHint: "Ufunguo uliouhifadhi nakala rudufu zilipowashwa. Huanza na AGE-SECRET-KEY-PQ-1.",
        warning:
          "Helpovi itahifadhi nakala ya data ya sasa, itaibadilisha, kisha itaondoa kila mtu kwenye akaunti yake. Ikishaanza upya, ingia kwa akaunti iliyo kwenye nakala rudufu.",
        run: "Rejesha",
      },
    },
    moving: {
      title: "Kuhamia kompyuta nyingine",
      steps:
        "Tengeneza nakala rudufu kamili, kisha uzime seva ya zamani ili Bot wafanye kazi mahali pamoja tu. Sakinisha toleo lilelile la Helpovi kwenye kompyuta mpya. Kabla mtu yeyote hajafungua akaunti huko, endesha helpovi restore kwa faili ya nakala rudufu na ufunguo wako wa kurejesha data.",
    },
  },
  remoteAccess: {
    title: "Ufikiaji wa mbali",
    intro:
      "Jinsi simu na kompyuta nyingine zinavyoifikia Helpovi hii, ukiwa nyumbani, ofisini au popote.",
    now: "Sasa",
    alsoAt: "Hufunguka pia kwenye {{addresses}}.",
    reach: {
      checking: "Inaangalia kama inafunguka",
      open: "Inafunguka",
      silent: "Haifunguki",
      silentWith: {
        cloudflare:
          "Helpovi imejaribu kuanzisha tunnel upya. Angalia intaneti ya kompyuta hii na kikoa kwenye akaunti yako ya Cloudflare.",
        cloudflareToken:
          "Hakikisha kwenye dashibodi ya Cloudflare kuwa tunnel imeunganishwa na public hostname yake inaelekeza kwenye kompyuta hii.",
        tailscale: "Hakikisha Tailscale imeunganishwa kwenye kompyuta hii.",
        proxy: "Hakikisha proxy inafanya kazi na inapitisha anwani hii kwa Helpovi.",
        local: "Hufunguka kwenye kompyuta hii pekee.",
        lan: "Hufunguka kwenye vifaa vilivyo kwenye mtandao huu pekee.",
      },
      again: "Angalia tena",
    },
    choose: "Badilisha iwe",
    kinds: {
      local: "Kompyuta hii pekee",
      lan: "Mtandao wa ndani",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel kwa tokeni",
      tailscale: "Tailscale",
      proxy: "Kikoa chako na reverse proxy",
    },
    hints: {
      local: "Hufunguka kwenye kompyuta hii pekee, kwa {{address}}.",
      lan: "Vifaa vilivyo kwenye mtandao huohuo hufungua {{address}}. Funguo za siri na arifa zinahitaji HTTPS, kwa hiyo huko ingia kwa nenosiri lako.",
      lanNone: "Kompyuta hii haina anwani ya mtandao wa ndani.",
      cloudflare:
        "Inapendekezwa ili uifikie ukiwa popote: anwani ya https isiyobadilika kwenye kikoa chako, bila kufungua port yoyote. Inahitaji akaunti ya Cloudflare yenye kikoa hicho.",
      cloudflareToken:
        "Kwa tunnel unayounda kwenye dashibodi ya Cloudflare: bandika tokeni yake hapa.",
      tailscaleReady:
        "Vifaa vyako vilivyo kwenye tailnet hufungua https://{{name}} Tailscale ikiwa imewashwa.",
      tailscaleStopped: "Tailscale imesakinishwa kwenye kompyuta hii lakini haijaunganishwa.",
      tailscaleMissing: "Tailscale haijasakinishwa kwenye kompyuta hii.",
      proxy: "Caddy, nginx au reverse proxy nyingine unayoiendesha mbele ya kompyuta hii.",
    },
    hostname: "Anwani kwenye kikoa chako",
    hostnameHint:
      "Kwa mfano helpovi.example.com, bila https://. Kikoa lazima kiwe kwenye akaunti yako ya Cloudflare.",
    signedIn: "Kompyuta hii imeingia kwenye Cloudflare.",
    signInFirst:
      "Cloudflare itakutaka uingie kwanza: kiungo kitaonekana hapa, kisha utachagua kikoa na kuidhinisha.",
    tokenSteps:
      "Kwenye dashibodi ya Cloudflare, fungua Zero Trust, Networks, Tunnels, kisha uunde tunnel (Cloudflared). Ongeza public hostname ambayo service yake ni http://127.0.0.1:{{port}}, kisha unakili tokeni kutoka kwenye amri ya kusakinisha inayoonyeshwa hapo: ni maandishi marefu yaliyo baada ya --token.",
    tokenStepsSocket:
      "Kwenye dashibodi ya Cloudflare, fungua Zero Trust, Networks, Tunnels, kisha uunde tunnel (Cloudflared). Ongeza public hostname ambayo service yake ni unix:{{socket}}, kisha unakili tokeni kutoka kwenye amri ya kusakinisha inayoonyeshwa hapo: ni maandishi marefu yaliyo baada ya --token.",
    token: "Tokeni ya tunnel",
    tokenHint: "Hubaki kwenye kompyuta hii, na Helpovi pekee ndiyo inaweza kuisoma.",
    proxyUrl: "Anwani ambayo watu hufungua",
    proxyUrlHint: "Kwa mfano https://helpovi.example.com.",
    remoteProxy: "Proxy iko kwenye kompyuta nyingine",
    remoteProxyHint:
      "Hapo Helpovi hupokea miunganisho kutoka kwenye mtandao, si kutoka kompyuta hii pekee.",
    proxyAddress: "Anwani ya IP ya kompyuta ya proxy",
    proxyAddressHint:
      "Kwa mfano 192.168.1.10. Helpovi huwekea kila mgeni kikomo cha majaribio ya kuingia, na humtambua mgeni kupitia anwani hii pekee.",
    onlyThere:
      "Hii inaweza kubadilishwa kwenye kompyuta ambayo Helpovi inaendeshwa pekee, kwa sababu mabadiliko yanaweza kukata muunganisho wa kifaa hiki.",
    onlyThereHow:
      "Kwenye kompyuta hiyo, fungua {{address}}. Kwenye seva isiyo na skrini, endesha helpovi connect.",
    leaving:
      "Baada ya mabadiliko, simu na kompyuta nyingine haziwezi kufungua {{address}}. Badala yake zitafungua {{next}}.",
    leavingAll:
      "Baada ya mabadiliko, simu na kompyuta nyingine haziwezi kufungua {{address}}. Kisha Helpovi itafunguka kwenye kompyuta hii pekee.",
    passkeys:
      "Ufunguo wa siri hufanya kazi kwenye anwani ulipoundwa pekee. Kwenye anwani mpya, ingia mara moja kwa nenosiri lako, kisha uongeze ufunguo wa siri huko.",
    apply: "Tumia",
    applying: "Inaweka mabadiliko…",
    stop: "Simamisha",
    stopped: "Imesimamishwa. Hakuna kilichobadilika.",
    steps: {
      download: "Inapakua cloudflared",
      signIn: "Inakusubiri uingie kwenye Cloudflare",
      tunnel: "Inaandaa tunnel",
      route: "Inaelekeza anwani kwenye tunnel",
      serve: "Inawasha anwani ya tailnet",
    },
    starting: "Inaanza",
    signInTitle: "Ingia kwenye Cloudflare",
    signInBody:
      "Fungua ukurasa wa kuingia, chagua kikoa, kisha uidhinishe. Ukishaidhinisha, ukurasa huu utaendelea wenyewe. Kiungo hufanya kazi kwenye kifaa chochote.",
    signInOpen: "Fungua ukurasa wa Cloudflare",
    restarting: "Imehifadhiwa. Helpovi inaanza upya kwa anwani mpya…",
    back: "Ufikiaji wa mbali umebadilishwa. Helpovi sasa hufunguka kwenye {{address}}.",
    later: "Imehifadhiwa. Itaanza kutumika Helpovi ikianza tena.",
    timeout: "Helpovi bado haijarudi. Subiri kidogo, kisha upakie ukurasa huu upya.",
    proxySettings: "Weka mipangilio hii kwenye proxy yako. Imehifadhiwa pia kwenye {{folder}}.",
    done: "Nimemaliza",
    tryAgain: "Jaribu tena",
    replaceRecord: "Ielekeze hapa",
    notInstalled:
      "Helpovi hii inafanya kazi bila kisakinishi, kwa mfano ndani ya container, kwa hiyo anwani yake huwekwa mahali inapoendeshwa.",
    answersAt: "Hufunguka kwenye {{addresses}}.",
    problems: {
      busy: "Kuna mabadiliko mengine yanayoendelea. Jaribu tena yakimalizika.",
      notInstalled:
        "Helpovi hii inafanya kazi bila kisakinishi, kwa hiyo anwani yake huwekwa mahali inapoendeshwa.",
      hostname: "Andika anwani kama helpovi.example.com, bila https://.",
      token: "Hiyo haionekani kuwa tokeni ya tunnel.",
      proxyUrl: "Andika anwani kamili, kama https://helpovi.example.com.",
      proxyAddress: "Andika anwani ya IP, kama 192.168.1.10.",
      noLanAddress: "Kompyuta hii haina anwani ya mtandao wa ndani.",
      download:
        "Imeshindwa kupakua cloudflared. Angalia intaneti ya kompyuta hii, kisha ujaribu tena.",
      signIn:
        "Hukumaliza kuingia kwenye Cloudflare. Jaribu tena na uidhinishe kwenye ukurasa utakaofunguka.",
      tunnel: "Cloudflare haikuandaa tunnel. Jaribu tena baada ya muda mfupi.",
      recordExists:
        "{{host}} tayari inaelekezwa kwingine. Ungependa kuielekeza kwenye tunnel hii badala yake?",
      route:
        "Cloudflare haikuunda anwani. Hakikisha kikoa kiko kwenye akaunti ya Cloudflare uliyoingia.",
      tailscaleMissing:
        "Tailscale haijasakinishwa kwenye kompyuta hii. Isakinishe kutoka tailscale.com na uiunganishe, kisha ujaribu tena.",
      tailscaleStopped:
        "Tailscale imesakinishwa lakini haijaunganishwa. Iunganishe, kisha ujaribu tena.",
      addressUsed: "Eneo lingine la kazi linatumia anwani hii. Chagua hostname tofauti.",
      tailscaleServe:
        "Tailscale haikufungua anwani. Huenda ukahitaji kuwasha HTTPS ya tailnet kwenye admin console ya Tailscale.",
      failed: "Imeshindwa kubadilisha ufikiaji wa mbali. Jaribu tena.",
    },
  },
  keepAwake: {
    title: "Zuia kompyuta hii isilale",
    off: "Imezimwa",
    offHint: "Kompyuta hulala kwa ratiba yake, hata Bot wakiwa kazini.",
    working: "Bot wakiwa kazini",
    workingHint: "Kompyuta hailali ikiwa kuna Bot yeyote aliye kazini kwenye kompyuta hiyo.",
    always: "Wakati wote",
    alwaysHint: "Kompyuta hailali muda wote Helpovi inapofanya kazi.",
    holding: "Kwa sasa imezuiwa isilale.",
    resting: "Kwa sasa haijazuiwa kulala.",
    lid: "Ukifunga kifuniko cha laptop, bado kompyuta italala.",
    notHere:
      "Hapa Helpovi iko ndani ya container, kwa hiyo haiwezi kuzuia kompyuta isilale. Weka mpangilio wa kulala kwenye kompyuta inayoendesha container.",
    failed: "Imeshindwa kubadilisha. Jaribu tena.",
  },
  health: {
    title: "Hali ya mfumo",
    logs: "Rekodi za mfumo",
    logsLine: "Yale ambayo Hermes na seva hii ziliandika zikifanya kazi",
    hermesLogs: "Yale ambayo Hermes ilirekodi kwenye kompyuta hii",
    issues: "Matatizo ya mipangilio",
    issuesNone: "Kwenye kompyuta hii, Hermes haioni tatizo kwenye mipangilio ya Bot yeyote.",
    issuesCount_one: "Tatizo {{count}}",
    issuesCount_other: "Matatizo {{count}}",
    issuesFailed: "Imeshindwa kusoma matatizo ya mipangilio.",
    codex:
      "Kwa modeli za OpenAI, Codex ndiyo hujibu kwa niaba ya Bot huyu badala ya Hermes. Helpovi haikubali hali hiyo: huko Bot hawezi kutumia kumbukumbu zake wala zana za Helpovi.",
    codexLeave: "Tumia Hermes",
    codexLeaveFor: "Tumia Hermes kwa {{name}}",
    codexLeft: "Kuanzia jibu lijalo, {{name}} atatumia Hermes",
    codexFailed: "Imeshindwa kubadilisha. Jaribu tena.",
    error: "Hitilafu",
    warning: "Onyo",
    audit: "Ukaguzi wa usalama",
    auditRun: "Kagua sasa",
    auditRunning: "Inakagua vifurushi vya programu ambavyo Hermes hutumia…",
    auditNever: "Bado haijakaguliwa",
    auditClean_one:
      "Hakuna udhaifu wa usalama unaojulikana kwenye kifurushi {{count}} cha programu",
    auditClean_other:
      "Hakuna udhaifu wa usalama unaojulikana kwenye vifurushi {{count}} vya programu",
    auditFound_one: "Udhaifu {{count}} unaojulikana, vifurushi {{components}} vimekaguliwa",
    auditFound_other: "Udhaifu {{count}} unaojulikana, vifurushi {{components}} vimekaguliwa",
    auditAt: "Ilikaguliwa {{day}}, {{time}}",
    auditFailed: "Ukaguzi haukukamilika. Ujumbe kutoka Hermes:",
    auditStartFailed: "Imeshindwa kuanza ukaguzi. Jaribu tena.",
    auditPrivacy:
      "Kwenye kompyuta hii, Hermes hukagua vifurushi vya programu inavyotumia yenyewe, vya plugin zake na vya miunganisho ya Bot chaguomsingi. Hutuma majina na matoleo ya vifurushi pekee kwa OSV.dev, hifadhidata ya umma ya udhaifu wa usalama.",
    fixedIn: "Umerekebishwa kwenye {{versions}}",
    noFix: "Bado hakuna toleo lililorekebishwa",
    severity: {
      critical: "Hatari sana",
      high: "Kubwa",
      moderate: "Wastani",
      low: "Ndogo",
      unknown: "Haijapimwa",
    },
  },
  problems: {
    what: {
      value: "Mpangilio “{{setting}}” una thamani ambayo Hermes haiwezi kuitumia: {{now}}.",
      hidden: "Mpangilio “{{setting}}” una thamani ambayo Hermes haiwezi kuitumia.",
      timezone:
        "Saa za eneo za Bot huyu, “{{now}}”, hazipo, kwa hiyo saa yake na taratibu zake hutumia saa za seva.",
      list: "Mpangilio “{{setting}}” una orodha iliyoandikwa kama maandishi ya kawaida, kwa hiyo Hermes haiuzingatii: {{now}}",
      misplaced: "Mpangilio “{{setting}}” uko mahali ambapo Hermes haiusomi.",
      twice: "Mpangilio “{{setting}}” uko mara mbili, na Hermes husoma mmoja tu.",
      differs:
        "Mpangilio “{{setting}}” una thamani mbili tofauti: {{next}}, inayotumiwa na modeli ya Bot huyu, na {{now}}, ambayo Hermes haiisomi.",
      servers: "Orodha ya seva za modeli ambazo Bot huyu anaweza kutumia ina kosa.",
      backup:
        "Modeli mbadala ya Bot huyu haijawekwa vizuri, kwa hiyo huenda isiingilie modeli kuu ikishindwa.",
      unreadable: "Imeshindwa kusoma mipangilio ya Bot huyu, kwa hiyo huenda asijibu.",
      other: "Kuna kitu kisicho sahihi kwenye mipangilio ya Bot huyu.",
    },
    repair: {
      usual: "“Rekebisha” hurudisha thamani ya Hermes yenyewe: {{next}}.",
      cleared: "“Rekebisha” huondoa thamani hii, na Hermes huendelea bila thamani yoyote.",
      timezone: "“Rekebisha” huziondoa, na Bot hubaki na saa za eneo za seva.",
      list: "“Rekebisha” hugeuza maandishi kuwa orodha iliyomo, nayo hutumika kuanzia hapo: {{next}}",
      twice: "“Rekebisha” huondoa ule ambao Hermes haiusomi. Hakuna kingine kinachobadilika.",
    },
    fix: "Rekebisha",
    fixFor: "Rekebisha mpangilio huu wa {{name}}",
    fixed: "Mpangilio wa {{name}} umerekebishwa",
    stays: "Hermes bado inaona tatizo hili kwenye mipangilio ya {{name}}",
    fixFailed: "Imeshindwa kuurekebisha. Jaribu tena.",
    undoFailed: "Imeshindwa kurudisha thamani ya awali. Jaribu tena.",
    ask: "Mwachie Bot arekebishe",
    askFor: "Mwachie Bot arekebishe mpangilio huu wa {{name}}",
    mainOut:
      "Bot mkuu {{bot}} hawezi kuombwa sasa hivi. Rekebisha muunganisho wa seva na Hermes, kisha ujaribu tena.",
    details: "Maelezo",
    message:
      "Hermes imeona tatizo kwenye mipangilio ya {{name}}. Lirekebishe: angalia mpangilio kwanza, ubadilishe kwa kitendo cha mipangilio ili niweze kuutendua, kisha uhakikishe tatizo limeisha. Ikiwa huruhusiwi kuubadilisha, au thamani mbili zinatofautiana na huwezi kujua ipi ni sahihi, usibadilishe chochote na uniambie kwa maneno rahisi nifanye nini. Hivi ndivyo Hermes inavyosema:",
  },
  logs: {
    title: "Rekodi za mfumo",
    intro:
      "Mistari ya karibuni, mipya zaidi ikiwa mwishoni. Inaweza kuwa na kitu Bot alichosoma au kuandika, kwa hiyo ni wewe pekee unayeiona.",
    source: "Rekodi",
    bot: "Bot",
    level: "Kiwango",
    search: "Tafuta",
    searchHint: "Huonyesha mistari yenye maneno haya pekee.",
    refresh: "Pakia upya",
    sources: {
      errors: "Hitilafu",
      agent: "Kazi za Bot",
      gateway: "Gateway",
      mcp: "Miunganisho",
      update: "Masasisho ya Hermes",
      server: "Seva ya Helpovi",
    },
    levels: {
      all: "Zote",
      info: "Taarifa",
      warning: "Maonyo",
      error: "Hitilafu",
    },
    lines: "Mistari ya rekodi",
    empty: "Hakuna mstari unaolingana.",
    noServerLog:
      "Seva hii haijasakinishwa kama huduma hapa, kwa hiyo rekodi zake ziko mahali Helpovi ilipoanzishwa.",
    failed: "Imeshindwa kusoma rekodi.",
  },
  server: {
    title: "Seva",
    intro: "Jinsi Hermes inavyofanya kazi kwenye kompyuta hii.",
    status: "Hali",
    healthy: "Inafanya kazi vizuri",
    degraded: "Inahitaji kuangaliwa",
    hermes: "Hermes",
    plugin: "Plugin ya Helpovi",
    pluginOff: "Haijawashwa",
    pluginStopped:
      "Vipengele vya eneo la kazi havitaonekana hadi plugin iwashwe. Kwenye gumzo, mwombe {{name}} awashe plugin ya helpovi kwenye Hermes.",
    background: "Programu za ujumbe na taratibu",
    running: "Inafanya kazi",
    stopped: "Imesimama",
    backgroundStopped:
      "Taratibu na programu za ujumbe zitasubiri hadi ianze tena. Mwombe {{name}} kwenye gumzo aianzishe.",
    storage: "Hifadhi ya data",
    storageOk: "Iko sawa",
    storageDegraded: "Inahitaji kuangaliwa",
    unknown: "Haijulikani",
    apps: "Programu za ujumbe",
    appsCount: "{{connected}} kati ya {{configured}} zimeunganishwa",
    memory: "RAM",
    disk: "Diski",
    free: "Zimebaki {{free}} kati ya {{total}}",
    memoryElevated: "RAM inakaribia kujaa. Huenda Bot wakawa wa polepole.",
    memoryCritical: "RAM imekaribia kujaa kabisa. Huenda Hermes ikasimama hadi nafasi ipatikane.",
    diskElevated: "Nafasi kwenye diski inapungua.",
    diskCritical:
      "Diski imekaribia kujaa kabisa. Huenda kazi mpya zisihifadhiwe hadi nafasi ipatikane.",
    data: "Mahali Hermes huhifadhi data",
    dataLine:
      "Hapa ndipo Hermes huhifadhi magumzo, kumbukumbu, taratibu na ubao wa kazi wa kompyuta hii.",
    update: "Masasisho ya Hermes",
    checking: "Inaangalia…",
    upToDate: "Ni toleo la karibuni",
    updateAvailable: "Kuna toleo jipya la Hermes",
    behind_one: "Imebaki nyuma kwa badiliko {{count}}",
    behind_other: "Imebaki nyuma kwa mabadiliko {{count}}",
    updateUnknown: "Imeshindwa kuangalia masasisho kwa sasa.",
  },
  workspaces: {
    title: "Maeneo mengine ya kazi kwenye seva hii",
    refresh: "Pakia upya maeneo ya kazi",
    loadFailed: "Imeshindwa kupakia orodha ya maeneo ya kazi. Jaribu kuipakia upya.",
    empty: "Hili ndilo eneo pekee la kazi kwenye seva hii.",
    name: "Jina la eneo jipya la kazi",
    hint: "Kila eneo la kazi lina akaunti, Bot na faili zake.",
    invalid: "Andika jina lenye herufi 1 hadi 80.",
    create: "Unda eneo la kazi",
    making:
      "Hii inaweza kuchukua kama dakika moja, kisha litafunguka lenyewe. Ukiondoka kwenye ukurasa huu, maandalizi yanaendelea na unaweza kufungua eneo la kazi kutoka Mipangilio.",
    steps: {
      hermes: "Mahali pake ndani ya Hermes",
      plugin: "Muunganisho kati ya Hermes na Helpovi",
      start: "Hifadhidata yake na uanzishaji wa kwanza",
    },
    createFailed:
      "Imeshindwa kuthibitisha kama eneo jipya la kazi limeundwa. Angalia orodha kabla ya kujaribu tena.",
    open: "Fungua",
    openNamed: "Fungua {{name}}",
    openFailed: "Imeshindwa kufungua eneo hili la kazi. Jaribu tena.",
    unavailable: "Halipatikani. Pakia orodha upya ili kuangalia tena.",
  },
  machines: {
    title: "Kompyuta za Hermes",
    primary: "Seva hii",
    unnamed: "Kompyuta {{id}}",
    add: "Oanisha kompyuta nyingine",
    empty: "Bado hakuna kompyuta iliyooanishwa.",
    refresh: "Pakia upya kompyuta",
    loadFailed: "Imeshindwa kupakia kompyuta zilizounganishwa na eneo hili la kazi.",
    state: {
      online: "Imeunganishwa",
      pending: "Inasubiri ukaguzi",
      offline: "Nje ya mtandao",
      paused: "Imesitishwa",
      unpaired: "Inahitaji kuoanishwa",
    },
    pending:
      "Kazi zimesitishwa hadi Helpovi ikague kanuni, bajeti, plugin na ufikiaji wa faili wa eneo la kazi.",
    paused: "Unganisha upya ili kompyuta hii ifikie eneo la kazi tena.",
    unpaired: "Unda msimbo mpya wa kuoanisha ili kuunganisha kompyuta hii tena.",
    address: "Anwani ya kompyuta",
    version: "Toleo la Hermes",
    identity: "ID ya usakinishaji wa Hermes",
    seen: "Iliunganishwa mwisho",
    never: "Haijawahi",
    capabilities: "Vipengele vilivyoripotiwa",
    pluginFailed: "Imeshindwa kuangalia plugin ya Helpovi.",
    noModules: "Hakuna moduli",
    roster: "Orodha ya Bot",
    busyInput: "Kumwandikia Bot akiwa kazini",
    none: "Hakuna kilichoripotiwa",
    name: "Jina la kompyuta",
    invalid:
      "Jina liwe na herufi au alama 1 hadi 64. Unaweza kutumia herufi, namba, nafasi, nukta, mistari ya chini, vistariungio na mabano.",
    create: "Pata msimbo wa kuoanisha",
    pairHelp:
      "Fungua kisakinishi cha programu shirikishi kwenye kompyuta nyingine. Weka anwani ya HTTPS ya eneo lako la kazi na msimbo huu unaotumika mara moja.",
    expires: "Muda wa msimbo huu unaisha {{time}}, na msimbo hupotea ukifunga dirisha hili.",
    expired: "Muda wa msimbo umekwisha. Funga dirisha hili na uombe msimbo mpya.",
    pairFailed: "Imeshindwa kupata msimbo. Angalia orodha ya kompyuta kabla ya kujaribu tena.",
    rename: "Badilisha jina",
    save: "Hifadhi jina",
    test: "Jaribu muunganisho",
    testing: "Inajaribu muunganisho…",
    testOk: "Kompyuta imejibu.",
    testFailed:
      "Kompyuta haijajibu. Hakikisha programu shirikishi inafanya kazi, kisha ujaribu tena.",
    disconnect: "Sitisha muunganisho",
    reconnect: "Unganisha upya",
    rotate: "Badilisha ufunguo wa kuoanisha",
    recoveryId: "ID ya kompyuta ya kurejesha kutoka nakala rudufu",
    rotateWarning:
      "Ukiunda msimbo, ufunguo wa sasa utaacha kufanya kazi papo hapo. Kompyuta hii lazima ioanishwe tena kabla ya kuunganishwa upya.",
    revoke: "Ondoa ufikiaji",
    revokeWarning:
      "Kompyuta hii haitaweza tena kufikia eneo hili la kazi. Kitendo hiki hakiwezi kutenduliwa. Data iliyo kwenye kompyuta hiyo itabaki huko.",
    saving: "Inahifadhi mabadiliko…",
    failed:
      "Imeshindwa kuthibitisha mabadiliko. Pakia upya orodha ya kompyuta kabla ya kujaribu tena.",
  },
  maintenanceRisk:
    "Matengenezo yanaweza pia kukatiza kazi kwenye {{names}}. Unganisha upya kompyuta zilizo nje ya mtandao, na upange pamoja sasisho au urekebishaji kwenye kompyuta zinazotumia Hermes moja.",
  unknownMachine: "kompyuta isiyotambulika",
  updates: {
    title: "Masasisho ya Helpovi",
    notSetUp: "Toleo hili halina masasisho ya kiotomatiki. Haliangalii matoleo mapya lenyewe.",
    neverChecked: "Bado haijaangaliwa",
    checked: "Ni toleo la karibuni. Iliangaliwa mwisho {{time}}.",
    checkedWaiting: "Iliangaliwa mwisho {{time}}",
    check: "Angalia sasa",
    checking: "Inaangalia…",
    checkFailed: "Imeshindwa kuangalia masasisho. Jaribu tena.",
    loadFailed: "Imeshindwa kupakia masasisho ya Helpovi.",
    problem: {
      unreachable:
        "Mara ya mwisho kuangalia, hakuna jibu lililopatikana. Helpovi itajaribu tena baada ya takriban saa moja.",
      refused:
        "Mara ya mwisho kuangalia, kilipatikana kitu ambacho hakikusainiwa na watengenezaji wa Helpovi. Hakikutumika, na toleo hili linaendelea kufanya kazi.",
      tooNew:
        "Kuna toleo jipya ambalo toleo hili haliwezi kulisoma. Endesha helpovi update kwenye seva, au sakinisha programu ya kompyuta ya karibuni zaidi.",
      older:
        "Mara ya mwisho kuangalia, lilipatikana toleo la zamani kuliko lile lililoonekana awali. Halikutumika.",
    },
    quiet: {
      unreached:
        "Kwa wiki mbili sasa Helpovi haijafikia anwani yake ya masasisho, kwa hiyo huenda inakosa masasisho ya usalama. Angalia intaneti ya seva.",
      old: "Helpovi haijaona lolote jipya kwa miezi kadhaa. Ikiwa unajua kuna toleo jipya zaidi, huenda seva hii inashindwa kulifikia.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Sasisho la dharura la usalama",
      security: "Sasisho la usalama",
      ordinary: "Toleo jipya",
    },
    when: "Litajisakinisha lenyewe baada ya {{from}}, Bot wako wakimaliza wanachofanya. Mwisho kabisa: {{latest}}.",
    whenQuiet:
      "Litajisakinisha lenyewe baada ya {{from}}, wakati hakuna anayetumia Helpovi na Bot wako wamemaliza wanachofanya. Mwisho kabisa: {{latest}}.",
    postponed:
      "Limeahirishwa hadi {{from}}. Baada ya hapo litajisakinisha lenyewe. Mwisho kabisa: {{latest}}.",
    hold: {
      hermes:
        "Linahitaji Hermes {{hermes}} au toleo jipya zaidi. Sasisha kwanza Hermes hapa chini. Sasisho la Hermes haliwezi kutenduliwa, kwa hiyo Helpovi haiisasishi yenyewe.",
      shared:
        "Helpovi nyingine kwenye kompyuta hii inatumia Hermes hiyohiyo, kwa hiyo toleo hili halitajisakinisha lenyewe. Chagua wakati unaofaa, kisha ulisakinishe hapa.",
      off: "Usakinishaji wa kiotomatiki umezimwa, kwa hiyo linakusubiri.",
      takenBack:
        "Mtu fulani alirudi kwenye toleo lililotangulia, kwa hiyo hili halitajisakinisha lenyewe.",
      failed: "Usakinishaji umeshindikana mara kadhaa, kwa hiyo Helpovi haitajaribu tena yenyewe.",
    },
    way: {
      container:
        "Helpovi hii inaendeshwa kutoka kwenye image ya Docker. Kabla ya kuisasisha, tengeneza nakala rudufu na uipakue au uinakili kwenye hifadhi ya S3. Kisha usasishe image hiyo mahali unapoiendeshea.",
      noService:
        "Seva hii haina huduma ya chinichini, kwa hiyo haiwezi kujianzisha upya. Ili upate matoleo mapya, endesha helpovi update kwenye seva.",
      development:
        "Hii ni nakala ya wasanidi programu. Hupata matoleo mapya pamoja na msimbo wake.",
      workspace:
        "Eneo la kwanza la kazi kwenye seva hii hushughulikia masasisho ya maeneo yote. Fungua mipangilio yake ili uyaone.",
    },
    backUpFirst: "Nenda kwenye Nakala rudufu",
    notes: "Kinachobadilika",
    install: "Sakinisha sasa",
    postpone: "Ahirisha siku moja",
    installHint:
      "Helpovi haitapatikana kwa dakika moja au mbili wakati wa kusakinisha. Bot wako wataendelea na kazi zao.",
    failedAction: "Haikufanikiwa. Ukurasa sasa unaonyesha hali ilivyo.",
    running: {
      starting: "Inasakinisha Helpovi {{version}}. Inajiandaa…",
      downloading: "Inasakinisha Helpovi {{version}}. Inapakua…",
      checking: "Inasakinisha Helpovi {{version}}. Inakagua faili iliyopakuliwa…",
      installing:
        "Inasakinisha Helpovi {{version}}. Helpovi haitapatikana kwa dakika moja au mbili…",
    },
    lastDone: "Helpovi {{version}} ilisakinishwa {{time}}.",
    lastFailed: "Usakinishaji wa Helpovi {{version}} ulishindikana {{time}}. {{why}}",
    why: {
      busy: "Kulikuwa na nakala rudufu au mabadiliko mengine yanayoendelea. Helpovi itajaribu tena.",
      download: "Upakuaji haukukamilika.",
      refused: "Faili iliyopakuliwa haikuwa toleo lililosainiwa, kwa hiyo haikutumika.",
      hermes: "Hermes iliyopo ni ya toleo la zamani kuliko linalohitajika.",
      update: "Toleo la awali bado linafanya kazi.",
      interrupted: "Usakinishaji ulikatizwa, na toleo la awali bado linafanya kazi.",
    },
    automatic: "Sakinisha masasisho kiotomatiki",
    automaticHint:
      "Helpovi huandaa matoleo mapya chinichini na kuhamia toleo jipya wakati hakuna anayeitumia. Utapata ujumbe kabla na baada ya sasisho la usalama.",
    automaticFailed: "Imeshindwa kubadilisha mpangilio huu. Jaribu tena.",
    tell: {
      willTitle: "Helpovi {{version}} inarekebisha tatizo la usalama",
      willBody:
        "Itajisakinisha yenyewe baada ya {{from}}, Bot wako wakimaliza wanachofanya. Mwisho kabisa: {{latest}}. Unaweza kuiahirisha kwenye Mipangilio > Seva.\n\n{{notes}}",
      newTitle: "Helpovi {{version}} imetoka",
      newBody: "Isakinishe kwenye Mipangilio > Seva wakati unaokufaa.\n\n{{notes}}",
      needsTitle: "Helpovi {{version}} inarekebisha tatizo la usalama na inakusubiri",
      needs: {
        hermes:
          "Inahitaji Hermes {{hermes}} au toleo jipya zaidi. Sasisho la Hermes haliwezi kutenduliwa. Kwenye Mipangilio > Seva, sasisha kwanza Hermes, kisha usakinishe Helpovi.",
        shared:
          "Helpovi nyingine kwenye kompyuta hii inatumia Hermes hiyohiyo, kwa hiyo toleo hili halitajisakinisha lenyewe. Chagua wakati unaofaa, kisha ulisakinishe kwenye Mipangilio > Seva.",
        off: "Usakinishaji wa kiotomatiki umezimwa. Isakinishe kwenye Mipangilio > Seva.",
        container:
          "Helpovi hii inaendeshwa kutoka kwenye image ya Docker. Kwanza tengeneza nakala rudufu kwenye Mipangilio > Nakala rudufu na uipakue. Kisha usasishe image hiyo mahali unapoiendeshea.",
        noService: "Ili uisakinishe, endesha helpovi update kwenye seva.",
      },
      doneTitle: "Helpovi {{version}} imesakinishwa",
      doneBody: "Imechukua nafasi ya toleo la {{from}}. Kila kitu kinafanya kazi tena.",
      failedTitle: "Helpovi {{version}} haikusakinishwa",
      failedBody:
        "Toleo la {{from}} bado linafanya kazi, na Helpovi haitajaribu tena yenyewe. Angalia kilichotokea kwenye Mipangilio > Seva.",
      failedAgain:
        "Toleo la {{from}} bado linafanya kazi. Helpovi itajaribu tena yenyewe. Angalia kilichotokea kwenye Mipangilio > Seva.",
      quietTitle: "Huenda Helpovi inakosa masasisho",
      quietBody:
        "Seva hii haijapata taarifa mpya ya masasisho kwa muda mrefu. Angalia sababu kwenye Mipangilio > Seva.",
    },
  },
  hermesCheck: {
    works: "Imekaguliwa: ujumbe na utaratibu vinafanya kazi",
    chats: "Imekaguliwa: utaratibu unafanya kazi, ujumbe hapana",
    routines: "Imekaguliwa: ujumbe unafanya kazi, utaratibu hapana",
    chatsAndRoutines: "Imekaguliwa: ujumbe na utaratibu havifanyi kazi",
    waiting: "Ujumbe na utaratibu vitajaribiwa hivi karibuni",
    running: "Inajaribu ujumbe na utaratibu…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}, ilikaguliwa: {{when}}",
    messageSaid: "Ujumbe kutoka Hermes kuhusu ujumbe: {{reason}}",
    routineSaid: "Ujumbe kutoka Hermes kuhusu utaratibu: {{reason}}",
    next: "Kazi zinazozuiwa na hili zinasubiri. Unaweza kuangalia tena kwenye Kwa ajili yako.",
    cost: "Baada ya kila sasisho la Hermes, Bot wako mkuu hupokea ujumbe mmoja mfupi na kuendesha utaratibu mmoja ambao hautumi chochote. Kila kimoja hugharimu jibu moja dogo.",
  },
  hermesUpdate: {
    start: "Sasisha",
    startUntested: "Sasisha hata hivyo",
    untested: "Hermes {{version}} imetoka, bado haijajaribiwa na Helpovi hii",
    untestedAny: "Hermes mpya imetoka, bado haijajaribiwa na Helpovi hii",
    untestedHint:
      "Sasisho la Helpovi litaleta toleo lililojaribiwa. Ukisasisha Hermes sasa, baadhi ya sehemu za Helpovi huenda zikaacha kufanya kazi, na Helpovi haiwezi kuirudisha Hermes kwenye toleo la awali.",
    ahead: "Hermes {{version}} ni mpya kuliko matoleo yaliyojaribiwa na Helpovi hii",
    aheadFine:
      "Kila kitu ambacho Helpovi hukihitaji kwenye Hermes bado kipo. Mabadiliko ya namna Hermes inavyofanya kazi hayangeonekana hapa.",
    aheadUnknown:
      "Helpovi imeshindwa kuangalia kama kila kitu inachohitaji kwenye Hermes bado kipo.",
    aheadAffected:
      "Sehemu hizi huenda zisifanye kazi hadi Helpovi isasishwe: {{parts}}. Hermes haitoi tena kitu ambacho sehemu hizo hutumia.",
    part: {
      connection: "muunganisho na Hermes",
      plugin: "plugin ya Helpovi kwenye Hermes",
      chat: "gumzo",
      bots: "Bot",
      groups: "vikundi",
      models: "modeli na akaunti",
      connections: "miunganisho",
      passwords: "manenosiri na funguo",
      abilities: "uwezo",
      tasks: "kazi",
      routines: "taratibu",
      memory: "kumbukumbu",
      files: "faili",
      messaging: "programu za ujumbe",
      computer: "kompyuta ya Bot",
      voice: "sauti",
      apps: "programu",
      settings: "mipangilio ya seva",
    },
    starting: "Inaanza kusasisha…",
    waiting: "Inasubiri kazi za {{names}} zimalizike. Hadi hapo Hermes haibadilishi chochote.",
    waitingAnyone:
      "Inasubiri kazi zinazoendelea zimalizike. Hadi hapo Hermes haibadilishi chochote.",
    waitLeft_one:
      "Kazi ikiendelea kwa zaidi ya dakika {{count}}, sasisho litasimama bila kubadilisha chochote.",
    waitLeft_other:
      "Kazi ikiendelea kwa zaidi ya dakika {{count}}, sasisho litasimama bila kubadilisha chochote.",
    stopWork: "Simamisha kazi zao na usasishe sasa",
    cancel: "Ghairi sasisho",
    cancelling: "Inaghairi sasisho…",
    updating: "Inasasisha Hermes…",
    fitting: "Hermes imesasishwa. Helpovi inajiandaa kuitumia…",
    steps: "Hatua za Hermes",
    passed: "Chaguo hilo halipo tena.",
    restarting: "Hermes mpya imesakinishwa. Helpovi inaanza upya ili kuitumia…",
    restartingVersion: "Hermes {{version}} imesakinishwa. Helpovi inaanza upya ili kuitumia…",
    done: "Hermes mpya iko tayari, na Bot wako wanapatikana tena.",
    doneVersion: "Hermes {{version}} iko tayari, na Bot wako wanapatikana tena.",
    note: "Hermes imekuachia jambo moja la kufanya:",
    notReached:
      "Hermes imesasishwa, lakini Helpovi bado haiwezi kuifikia. Rekebisha muunganisho ili ipatikane tena.",
    failed: "Sasisho halikukamilika. Bot asipojibu, rekebisha muunganisho.",
    refused: "Hermes haikuanza kusasisha.",
    lost: "Helpovi imeshindwa kuendelea kufuatilia sasisho. Angalia tena baada ya muda mfupi, na urekebishe muunganisho Bot asipojibu.",
    cancelled: "Sasisho limeghairiwa. Hakuna kilichobadilika.",
    notInstalled:
      "Seva hii haitumii usakinishaji ambao Helpovi inaweza kusasisha, kwa hiyo Hermes husasishwa mahali iliposakinishwa.",
    elsewhere:
      "Hermes hii husasishwa pamoja na kinachoiendesha, kama vile image ya container yake, si kutoka hapa.",
    hermesSays: "Ujumbe kutoka Hermes",
  },
  whatsNew: {
    title: "Mambo mapya",
    heading: "Mapya kwenye Helpovi {{version}}",
    intro: "Helpovi imesasishwa. Haya ndiyo yaliyoongezwa.",
    row: "Mambo mapya",
    rowHint: "Yaliyoletwa na toleo hili la Helpovi",
    done: "Nimeelewa",
    open: "Fungua",
    notes: {
      restingFaces: {
        title: "Kazi kidogo kwa simu yako",
        body: "Uso wa Bot sasa hupumzika wakati hakuna kinachotokea, kwa hiyo programu ya simu hufanya kazi kidogo gumzo likiwa wazi.",
      },
      appLockTime: {
        title: "Chagua wakati programu ya simu inapojifunga",
        body: "Kufunga programu kukiwa kumewashwa, kutazama programu nyingine kwa muda mfupi hakukuulizi tena wewe ni nani. Unachagua muda unaoweza kuwa mbali.",
      },
      accessAtHome: {
        title: "Ni salama zaidi kubadilisha ufikiaji wa mbali",
        body: "Sasa hubadilishwa kwenye kompyuta ambayo Helpovi inaendeshwa pekee, ili mtu asikate simu yake mwenyewe kwa bahati mbaya.",
      },
      quietUpdates: {
        title: "Masasisho hujisakinisha yenyewe",
        body: "Matoleo mapya sasa husakinishwa wakati hakuna anayetumia Helpovi wala Bot aliye kazini, bila hatua za kufuata. Mmiliki anaweza kuzima hili.",
      },
      worksLocally: {
        title: "Hakuna kukatizwa kwenye kompyuta ya Helpovi yenyewe",
        body: "Programu ya kompyuta hapo haihitaji tena muunganisho wa nje. Kwenye kivinjari utapewa nafasi ya kufungua ukurasa huohuo bila muunganisho huo, kwa mbofyo mmoja.",
      },
      everyDevice: {
        title: "Arifa hufika kwenye vifaa vyako vyote",
        body: "Simu, vivinjari na programu yako ya kompyuta sasa hupata habari ileile kwa pamoja, na arifa isiyofika hutumwa tena.",
      },
      findSettings: {
        title: "Pata mpangilio wowote",
        body: "Mipangilio iko katika vikundi vitatu, na utafutaji ulio juu yake hufungua ule unaoutaka, mahali pake hasa.",
      },
      keptForms: {
        title: "Ulichoanza kuandika hubaki",
        body: "Funga kazi mpya, utaratibu au maoni kabla ya kumaliza, na utayakuta ukirudi, mradi programu iko wazi.",
      },
      openSource: {
        title: "Helpovi ni programu huria",
        body: "Leseni yake sasa ni Apache 2.0, kwa hiyo unaweza kuitumia, kuibadilisha na kuishiriki, hata kwa biashara yako.",
      },
      remoteBack: {
        title: "Ufikiaji wa mbali hurudi wenyewe",
        body: "Muunganisho unaofungua Helpovi kutoka mahali pengine ukisimama, huanza tena wenyewe. Kurekebisha pia huurudisha.",
      },
      assistantsDoAll: {
        title: "Msaidizi wako wa akili bandia anaweza kufanya yote unayoweza",
        body: "ChatGPT, Claude na wengine unaowaunganisha sasa wanajua jinsi kazi inavyofanywa hapa na wanaweza kufanya unachoweza kufanya, pamoja na faili na mipangilio.",
      },
      loginsFile: {
        title: "Ongeza maelezo mengi ya kuingia kwa mara moja",
        body: "Hamishia manenosiri yako nje kutoka kwenye kivinjari na uchague faili kwenye ukurasa wa Manenosiri wa Bot. Wewe ndiye unayechagua maelezo ya kuingia ambayo Bot atapata.",
      },
      fasterChat: {
        title: "Haraka zaidi kwenye gumzo",
        body: "Jibu swali la Bot kwa namba yake, rudisha jumbe zako za awali kwa mshale wa juu, na uandike “simama” ili kukatisha jibu.",
      },
      lastDay: {
        title: "Taratibu zinaweza kuisha zenyewe",
        body: "Upe utaratibu siku ya mwisho, nao utasimama baada ya siku hiyo.",
      },
      safeReturn: {
        title: "Nakala rudufu za awali zinafanya kazi, na kurudi nyuma ni salama zaidi",
        body: "Helpovi sasa hurejesha nakala rudufu zilizotengenezwa na toleo la awali, na kurudi kwenye toleo lililotangulia kunaweza kurejesha pia data yako iliyohifadhiwa.",
      },
      updateReady: {
        title: "Masasisho huandaliwa chinichini",
        body: "Kuanzia sasisho lijalo, Helpovi itapakua na kukagua toleo jipya kabla hujalisakinisha, kwa hiyo utasubiri muda mfupi zaidi.",
      },
      ownModel: {
        title: "Bot wako mkuu hubaki na modeli yake",
        body: "Ukichagua modeli ya Bot wako mkuu, atabaki nayo hata ukibadilisha modeli chaguomsingi ya Bot wengine.",
      },
      saferConnections: {
        title: "Udhaifu wa usalama umezibwa",
        body: "Mtu fulani kwenye intaneti angeweza kuifanya Helpovi iache kufanya kazi. Toleo hili linaziba udhaifu huo, na huhitaji kufanya chochote.",
      },
      oneYes: {
        title: "Ukubali mmoja kwa kazi zote",
        body: "Ukilipa eneo la kazi ruhusa kamili, Bot hutuma jumbe, hubadilisha rekodi na kununua ndani ya kikomo chako bila kuuliza tena. Unaitoa mara moja kwenye Sera ya uendeshaji.",
      },
      findsAndSettles: {
        title: "Bot mkuu hushughulikia anachokipata",
        body: "Akiwa na ruhusa kamili, hupitia akaunti zako zilizounganishwa mara tatu kwa siku, humaliza kinachohitaji kufanywa na kukueleza kwenye gumzo lako.",
      },
      untilDone: {
        title: "Bot huendelea hadi kazi ikamilike",
        body: "Kwenye kazi yenye hatua kadhaa, Bot huendelea mwenyewe hadi kila kitu kikamilike. Huhitaji tena kuandika “endelea”.",
      },
      wholeLists: {
        title: "Orodha ndefu kwa mkupuo mmoja",
        body: "Bot anaweza kujibu, kubadilisha au kuandika kitu kwa kila mstari wa orodha ndefu, na hashughulikii mstari wowote mara mbili.",
      },
      outsideAssistants: {
        title: "Tumia Helpovi kutoka ChatGPT au Claude",
        body: "Unganisha msaidizi wa akili bandia unayemtumia tayari. Anafanya kazi hapa kwa haki zako, na unaweza kumtenganisha wakati wowote.",
      },
      freshChat: {
        title: "Anza gumzo upya",
        body: "Andika /new ili uache jumbe za awali nyuma. Bado unaweza kuzisoma, na Bot anabaki na kumbukumbu, kanuni na ujuzi wake.",
      },
      workspaceComputers: {
        title: "Bot hufanya kazi kwenye kompyuta za eneo la kazi tu",
        body: "Wanazitumia kikamilifu kompyuta ambazo Helpovi inaendeshwa, na kamwe hawafanyi kazi kwenye simu au kompyuta yako mwenyewe. Unazitumia kuandika na kuona matokeo.",
      },
      mainBotEquips: {
        title: "Bot wako mkuu anawapa Bot wengine vifaa",
        body: "Huwapa zana na ruhusa ambazo kazi yao inahitaji bila kukuuliza, kisha hukuambia. Ili uamue mwenyewe, punguza kiwango cha Bot mkuu kwenye ukurasa wake.",
      },
      botPlugins: {
        title: "Tafuta plugin kwa Bot wako",
        body: "Vinjari zana mpya kwenye ukurasa mmoja na uwape Bot wote au wale tu unaowachagua.",
      },
      routineSkill: {
        title: "Taratibu hufuata hatua zilizoandikwa",
        body: "Bot anaweza kuandika jinsi kazi inayojirudia inavyofanywa na kukaguliwa. Kila mara ya kuiendesha huufuata, na matokeo hukaguliwa kulingana nao.",
      },
      workAsApp: {
        title: "Programu kwa kazi inayoendelea",
        body: "Kwa maagizo, bidhaa au wateja anaofuatilia kwa wiki nyingi, Bot anaweza kuunda programu inayotunza historia. Mwanzoni ni wewe tu unayeiona.",
      },
      betterWay: {
        title: "Bot hutambua wanapozunguka bila kusonga",
        body: "Katika kazi ndefu, Bot husimama na kujiuliza kama kuna njia bora.",
      },
      shorterRules: {
        title: "Kanuni zinabaki fupi",
        body: "Kumbukumbu ikiwa imewashwa, Bot wa kumbukumbu hufupisha kanuni za pamoja usiku. Historia ya mabadiliko hutunza kila maandishi ya awali.",
      },
      newName: {
        title: "Novogent sasa ni Helpovi",
        body: "Ni jina tu lililobadilika. Bot wako, magumzo, faili na mipangilio ni vilevile. Kwenye simu, sakinisha programu ya Helpovi na uingie tena.",
      },
      botsAfterRestart: {
        title: "Bot hurudi baada ya kuanzisha upya",
        body: "Kuanzisha upya au sasisho la mfumo wa kompyuta kungeweza kuwafanya Bot wote wasipatikane. Sasa Bot wako hubaki wameunganishwa.",
      },
      nextStep: {
        title: "Lengo lililobaki nyuma hupata hatua inayofuata",
        body: "Bot anayewajibika kwa lengo hutafuta kazi ya kulisogeza mbele, au anakuuliza. Unaweza kulichukua lengo wakati wowote.",
      },
      secondLook: {
        title: "Kazi muhimu hukaguliwa mara ya pili",
        body: "Bot mwingine hukagua takwimu ambazo watu huzitegemea na barua zinazotoka nje ya kampuni kabla kazi haijakamilika. Unaweza kuondoa ukaguzi huo kwenye kazi.",
      },
      leftToBot: {
        title: "Acha kujibu swali lilelile",
        body: "Baada ya ndiyo tano za moja kwa moja kwa aina moja ya swali, Kwa ajili yako inapendekeza kumwachia Bot kwa siku 90.",
      },
      undoInChat: {
        title: "Tendua badiliko la faili ndani ya gumzo",
        body: "Tendua sasa iko kando ya jibu lililobadilisha faili au ukurasa.",
      },
      asksLess: {
        title: "Angalia kama Bot wanakuuliza kidogo",
        body: "Wiki kwa wiki, angalia Bot aliuliza maswali mangapi na kazi zake ngapi zilirudishwa.",
      },
      phoneCatchesUp: {
        title: "Programu ya simu inafanya mengi zaidi",
        body: "Panga kadi, anzisha taratibu kwa matukio, dhibiti watu, barua pepe na kumbukumbu, na uandike maoni kwenye faili ukiwa kwenye simu yako.",
      },
      ownersRead: {
        title: "Wamiliki wanaweza kusoma kila gumzo",
        body: "Mmiliki anaweza kufungua wanachoandika watu kwa Bot na kwenye vikundi, na kusoma tu. Wanachama bado wanaona magumzo yao wenyewe na yale waliyoshirikiwa tu.",
      },
      quietTopics: {
        title: "Mada zilizo kimya hujiweka kwenye nyaraka",
        body: "Mada ambayo hakuna aliyeiandikia kwa siku 30 huhamia kwenye nyaraka. Zilizobandikwa juu na zenye kazi zilizo wazi hubaki. Andika kwenye mada iliyo kwenye nyaraka nayo itarudi.",
      },
      botMail: {
        title: "Mtumie Bot barua pepe",
        body: "Mmiliki huunganisha kisanduku cha barua na Bot kwenye ukurasa wa Bot. Kisha mtumie anachopaswa kufanyia kazi. Thibitisha mara moja anwani unazotumia kuandika.",
      },
      meetingNotes: {
        title: "Mwachie Bot aandike madokezo ya mkutano",
        body: "Mtume Bot kwenye mkutano wa Google Meet kutoka ukurasa wake. Baadaye utasoma muhtasari na maamuzi, na kuweka kazi kwenye ubao.",
      },
      fileVersions: {
        title: "Rudi kwenye toleo la awali la faili",
        body: "Bot akikabidhi faili tena, matoleo ya awali hubaki. Fungua faili ili kuyalinganisha au kurudisha moja.",
      },
      mailStyle: {
        title: "Bot wanaweza kuandika barua pepe kama wewe",
        body: "Chagua barua pepe ulizotuma, na Bot wako watajifunza unavyosalimu, unavyojibu na unavyomaliza. Wewe unaamua wabaki na yapi.",
      },
      nameThings: {
        title: "Taja mada, kazi au faili kwa @",
        body: "Andika @ kwenye gumzo la Bot na uchague unachomaanisha. Kisha Bot atasoma hicho hasa.",
      },
      decideAlone: {
        title: "Chagua Bot waamue peke yao kwa kiasi gani",
        body: "Weka “Kwa ushauri”, “Kawaida” au “Huru” kwa kampuni nzima, timu au Bot mmoja. Jumbe za Bot wa “Kwa ushauri” kwa watu wa nje hukusubiri kama rasimu.",
      },
      sendsOutside: {
        title: "Bot sasa huwatumia watu wa nje ujumbe",
        body: "Mtu wa kampuni akiwa nyuma ya kazi, ujumbe wa Bot hutumwa na kuandikwa kwenye Maamuzi. Kazi iliyoanzishwa na ujumbe kutoka nje bado husubiri kama rasimu. Mmiliki anaweza kuzuia kila ujumbe kwenye Sera ya uendeshaji.",
      },
      peopleRights: {
        title: "Wape watu wanachohitaji hasa",
        body: "Wamiliki wanawafikia Bot wote. Mwanachama anaweza kuruhusiwa kuunda Bot, kutumia folda ya kazi, kuweka bajeti au kualika watu, kila ruhusa peke yake.",
      },
      freshData: {
        title: "Data ya zamani haipiti tena bila kuonekana",
        body: "Orodhesha data ambayo kampuni yako inaitegemea, Bot anayeitunza na inaweza kukaa muda gani. Ikipitwa na wakati, Bot huyo hupewa kazi ya kuisasisha.",
      },
      routineChecked: {
        title: "Bot anaweza kukagua matokeo ya utaratibu",
        body: "Chagua Bot anayesoma kila tokeo la utaratibu na kuomba masahihisho. Baada ya masahihisho mawili mtu huamua. Utaratibu unaoshindwa hupewa Bot aliye juu.",
      },
      signInCode: {
        title: "Msimbo baada ya nenosiri",
        body: "Ongeza programu ya uthibitishaji kwenye “Kuingia na usalama”. Kuingia kwa nenosiri kutauliza pia msimbo wake.",
      },
      ownLayout: {
        title: "Panga gumzo unavyotaka",
        body: "Ficha paneli zote mbili za kando, bandika magumzo juu ya orodha na uchague upana wa jumbe. Vifaa vyako vingine hufuata.",
      },
      menuBarPanel: {
        title: "Bot wako kwenye upau wa menyu wa Mac",
        body: "Aikoni ya programu ya kompyuta kwenye upau wa menyu hufungua paneli yenye maeneo yako ya kazi, Bot wake na gumzo la haraka.",
      },
      makingBot: {
        title: "Tazama Bot mpya akiandaliwa",
        body: "Hermes ikimwandaa Bot mpya, ukurasa wake huonyesha kila hatua inapokamilika. Unaweza kuondoka: Bot ataendelea kuandaliwa.",
      },
      languageLook: {
        title: "Lugha na mwonekano wako tangu mwanzo",
        body: "Mtu mpya huchagua kwanza lugha na mwonekano wa kifaa chake. Lugha huanza na ile ya kifaa, au Kiingereza ikiwa haipo.",
      },
      securityUpdates: {
        title: "Masasisho ya usalama hujisakinisha yenyewe",
        body: "Helpovi sasa husakinisha yenyewe masasisho yake ya usalama na kumjulisha mmiliki. Pale isipoweza, kwa mfano kwenye Docker, mmiliki huona taarifa inayoeleza la kufanya. Mmiliki anaweza kuzima usakinishaji wa kiotomatiki kwenye Mipangilio > Seva.",
      },
      botsCall: {
        title: "Bot wanaweza kukupigia simu",
        body: "Bot anaweza kukupigia simu ndani ya Helpovi ukimwomba au kukiwa na jambo muhimu. Unachagua Bot wanaoweza kupiga simu na wakati wanaoweza kupiga.",
      },
      setupInChat: {
        title: "Fanya maandalizi kwa kuzungumza na Bot",
        body: "Bot mkuu humwongoza mmiliki hatua kwa hatua kwenye gumzo. Mmiliki akikubali, Bot hufanya sehemu kubwa ya maandalizi yeye mwenyewe.",
      },
      designedCards: {
        title: "Kadi nzuri zaidi kutoka kwa Bot wako",
        body: "Anachochora Bot kwenye jibu sasa hukaa kwenye kadi yenye nafasi pembeni, pamoja na fonti na aikoni zake. Bot huanza na miundo kumi na mitano iliyo tayari, na huambiwa maandishi yakiwa magumu kusomeka au yakitoka nje ya kadi.",
      },
      cardsEverywhere: {
        title: "Kadi zilizochorwa hazitegemei tovuti nyingine",
        body: "Kadi anayochora Bot haisubiri tena fonti au mitindo kutoka tovuti nyingine, na huonekana pia ukifungua Helpovi kwa anwani isiyo na https.",
      },
      repliesStay: {
        title: "Majibu hubaki mahali pake",
        body: "Jibu, au ukurasa uliofungua kutoka kwenye jibu kwa skrini nzima, haufungwi tena wala kupotea kwa muda jibu linalofuata la Bot likianza mara baada yake.",
      },
      onAMac: {
        title: "Imejaribiwa kwenye Mac",
        body: "Helpovi sasa imejaribiwa kwenye Mac yenye Apple silicon: programu ya kompyuta, seva inayofanya kazi chinichini, masasisho yake na Cloudflare Tunnel.",
      },
      pullToRefresh: {
        title: "Vuta ili kupakia upya kwenye simu",
        body: "Kwenye programu iliyoongezwa kwenye Skrini ya kwanza ya simu, vuta ukurasa chini kutoka juu ili uupakie upya kwa toleo la karibuni.",
      },
      pagesAfterUpdate: {
        title: "Kurasa hufunguka baada ya sasisho",
        body: "Ukurasa ulioachwa wazi kabla ya sasisho hupakia toleo jipya wenyewe, badala ya kukwama kwenye hitilafu.",
      },
      memoryCap: {
        title: "Kumbukumbu hufanya kazi na modeli zaidi",
        body: "Kumbukumbu sasa huomba jibu kutoka kila modeli kwa namna modeli hiyo inavyotarajia, kwa hiyo modeli kama DeepSeek zinaweza kuchota mafunzo kutoka kwenye mazungumzo.",
      },
      notePlaces: {
        title: "Arifa hufungua mahali pake",
        body: "Arifa ya jibu la Bot hufungua gumzo lake kwenye jibu hilo, hata kwenye programu iliyoongezwa kwenye Skrini ya kwanza ya simu. Ombi la kuchukua udhibiti wa kompyuta hufungua ombi hilo.",
      },
      memoryFormat: {
        title: "Kumbukumbu hujifunza kwa modeli zaidi",
        body: "Modeli ya kumbukumbu inayokataa muundo wa jibu unaoombwa sasa hujibu bila muundo huo, kwa hiyo mafunzo ya mazungumzo yanaendelea kuhifadhiwa.",
      },
      liveChat: {
        title: "Majibu unayoweza kuyafuatilia",
        body: "Jibu huonekana Bot anapoliandika, hata kwenye simu. Ujumbe uliohaririwa huonekana papo hapo, na maandishi ya hatua za Bot yanaweza kunakiliwa.",
      },
      pauseAll: {
        title: "Sitisha wote",
        body: "Swichi moja husitisha kila Bot: taratibu na zamu mpya husubiri hadi mtu awaruhusu kuendelea, na kazi zilizokwisha kuanza humalizika.",
      },
      forYou: {
        title: "“Kwa ajili yako” sasa ni orodha",
        body: "Yanayokusubiri hukaa kwenye orodha moja, mapya yakiwa juu. Kila moja hufunguka kando yake, na unaweza kulijibu na kulitendua hapohapo.",
      },
      views: {
        title: "Mionekano ya data ya Bot",
        body: "Bot wanaweza kutumia tena mwonekano uliohifadhiwa kuonyesha matokeo kwenye majibu. Fungua Mionekano ili uone au uondoe mionekano ya eneo lako la kazi.",
      },
      calls: {
        title: "Simu zinazokusikia moja kwa moja",
        body: "Kwenye simu, Bot hukusikia unapozungumza, hujibu kwa lugha yako na huanza kuongea sauti yake ikiwa bado inatengenezwa.",
      },
      planBudget: {
        title: "Kilichobaki kwenye kifurushi",
        body: "Kwa Bot anayelipiwa kwa kifurushi, ukurasa wa Bajeti huonyesha kiasi kilichobaki kwenye kifurushi hicho.",
      },
      restoreBackup: {
        title: "Rejesha nakala rudufu ndani ya programu",
        body: "Wewe au Bot mnaweza kurejesha eneo la kazi kutoka kwenye nakala kwenye ukurasa wa Nakala rudufu.",
      },
      usageHistory: {
        title: "Historia ya matumizi",
        body: "Gharama za Bot na tokeni walizotumia, kwa kila huduma, modeli na Bot, kwa siku 7, 30 au 90.",
      },
      pageLinks: {
        title: "Viungo vya ukurasa sahihi",
        body: "Bot akikuelekeza kwenye mpangilio, kiungo chake hufungua ukurasa huo ndani ya programu. Kikiwa peke yake, huonekana kama kadi.",
      },
      reviews: {
        title: "Kagua machaguo ya Bot moja baada ya lingine",
        body: "Idhinisha, badilisha kwa dokezo au ruka kila chaguo ambalo Bot anakuomba ukague, kisha uyatume yote pamoja.",
      },
      tasksLine: {
        title: "Kazi za Bot juu ya gumzo lake",
        body: "Mstari ulio juu ya sehemu ya kuandika ujumbe huorodhesha kazi ambazo Bot bado hajafanya, na kila kazi hufunguka kutoka hapo.",
      },
      learning: {
        title: "Chagua jinsi Bot anavyojifunza",
        body: "Kwenye ukurasa wa kumbukumbu wa Bot, washa au zima kujifunza kwake mwenyewe, au mtake aulize kabla ya kuhifadhi kitu.",
      },
      filePanel: {
        title: "Faili hufunguka kando ya gumzo",
        body: "Faili anayokukabidhi Bot hufunguka kwenye paneli ya kando, kwa hiyo unaisoma bila kuondoka kwenye mazungumzo.",
      },
    },
  },
  about: {
    title: "Kuhusu",
    versionRow: "Toleo",
    hermes: "Hermes",
    connection: "Muunganisho",
    connected: "Imeunganishwa",
    notConnected: "Haijaunganishwa",
    chats: "Mahali magumzo yako yanapohifadhiwa",
    chatsLine: "Kwenye Hermes ndani ya seva hii.",
    license: "Leseni",
    licenseLine: "Apache License 2.0. Helpovi ni bure na ya chanzo huria, hata kwa kampuni.",
    diagnostics: "Pakua faili ya uchunguzi",
    diagnosticsPreparing: "Inaandaa…",
    diagnosticsFooter:
      "Matoleo na mipangilio kwa ajili ya msaada wa kiufundi. Funguo huonyeshwa tu kama zimewekwa au hazijawekwa, na hakuna ujumbe, kumbukumbu wala faili ndani yake. Hakuna kinachotumwa popote.",
    diagnosticsFailed: "Imeshindwa kuandaa faili ya uchunguzi. Jaribu tena.",
  },
};
