import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "Ààtò",
  loadError: "Sáfà kò ṣeé kàn sí báyìí. Rí i dájú pé ó ń ṣiṣẹ́, kí o sì tún gbìyànjú.",
  hermesOffline: "Hermes kò ṣeé kàn sí báyìí. Rí i dájú pé ó ń ṣiṣẹ́, kí o sì tún gbìyànjú.",
  repair: {
    intro:
      "Àtúnṣe yìí máa tún Hermes rí, á mú gateway rẹ̀ dójú ìwọ̀n, á sì yẹ ìsopọ̀ wò. Dátà ibi iṣẹ́ rẹ kò ní yí padà.",
    start: "Tún ìsopọ̀ ṣe",
    running: "Ń tún un ṣe…",
    reason: "Ohun tí Hermes sọ",
    done: "Àtúnṣe ti parí. Helpovi ti tún ń kàn sí Hermes.",
    restarting: "Àtúnṣe ti parí. Helpovi ń tún bẹ̀rẹ̀ kó lè lò ó…",
    notDone: "Helpovi kò tíì lè kàn sí Hermes. Àwọn ìgbésẹ̀ tó kẹ́yìn lókè sọ ìdí rẹ̀.",
    failed: "Àtúnṣe náà dúró kó tó parí. Tún gbìyànjú.",
    notInstalled: "Bí a ṣe fi sáfà yìí sórí ẹ̀rọ kò jẹ́ kí Helpovi lè tún un ṣe.",
  },
  readOnly: "Olùdarí nìkan ló lè yí èyí padà.",
  mainBot: {
    fallback: "Bot gbòógì rẹ",
  },
  sections: {
    label: "Àwọn abala ààtò",
    setup: "Ìṣètò",
    account: "Àkáǹtì",
    company: "Ibi iṣẹ́",
    models: "Módẹ́lì",
    notifications: "Ìfitónilétí",
    security: "Ààbò",
    assistants: "Àwọn olùrànlọ́wọ́ AI",
    remoteAccess: "Ìwọlé láti òkèèrè",
    backups: "Ẹ̀dà ìpamọ́",
    memory: "Ìrántí",
    server: "Sáfà",
    changes: "Àkọsílẹ̀ àyípadà",
    deleted: "Ohun tó parẹ́",
    about: "Nípa Helpovi",
  },
  groups: {
    you: "Ìwọ",
    workspace: "Ibi iṣẹ́ àti àwọn Bot",
    server: "Sáfà àti ìwọlé",
  },
  search: {
    label: "Wá ààtò",
    results: "Ààtò tí a rí",
    found_other: "A rí ààtò {{count}}",
    none: "Kò sí ààtò tó bá a mu. Gbìyànjú ọ̀rọ̀ mìíràn.",
    everywhere: "Wá nínú gbogbo Helpovi",
  },
  frame: {
    person: "{{name}}, {{title}}",
    line: "{{company}} · {{person}}",
  },
  index: {
    titleEmail: "{{title}} · {{email}}",
    services_other: "Olùpèsè {{count}}",
    quiet: "Ìdákẹ́jẹ́ {{start}}–{{end}}",
    devices_other: "Ẹ̀rọ {{count}}",
    version: "Ẹ̀yà {{version}}",
    serverHealthy: "Ó ń ṣiṣẹ́ dáadáa",
    serverDegraded: "Ó yẹ kí o wò ó",
    serverUnreachable: "Hermes kò ṣeé kàn sí",
  },
  account: {
    title: "Àkáǹtì",
    intro: "Orúkọ àti àwòrán yìí ni àwọn èèyàn ibi iṣẹ́ yìí ń rí.",
  },
  company: {
    title: "Ibi iṣẹ́",
    intro: "Orúkọ, àwọ̀ àti àmì ìdánimọ̀ kan náà ni gbogbo èèyàn ń rí ní ibi iṣẹ́ yìí.",
    name: "Orúkọ",
    nameHint: "Ó máa ń hàn lẹ́gbẹ̀ẹ́ àmì ibi iṣẹ́, nínú mẹ́nù àti ní ojú ìwé Ibi iṣẹ́.",
    nameFailed: "Orúkọ náà kò wọ ìpamọ́. Tún gbìyànjú.",
    saveName: "Fi orúkọ pamọ́",
    timeZone: "Àgbègbè aago",
    timeZoneNote:
      "Aago yìí ni iṣẹ́ déédéé tuntun àti ìjábọ̀ ọ̀sẹ̀ máa tẹ̀ lé. Àwọn iṣẹ́ déédéé tó ti wà ṣì máa tẹ̀ lé aago tiwọn.",
    timeZoneFailed: "Àgbègbè aago náà kò wọ ìpamọ́. Tún gbìyànjú.",
    contents: "Ohun tó wà ní ibi iṣẹ́ yìí",
    teams: "Ikọ̀",
    budget: "Ìṣúná",
    monthlyLimit: "Ààlà oṣooṣù",
    noLimit: "Kò sí",
    spent: "Ìnáwó oṣù yìí",
    spentShare: "{{spent}} · {{share}}%",
  },
  rows: {
    models: "Módẹ́lì",
    modelsNone: "Kò tíì sí",
    bots: "Àwọn Bot",
    people: "Èèyàn",
    transfer: "Kó lọ tàbí fi lé lọ́wọ́",
    backupsOn: "Títàn",
    backupsOff: "Pípa",
  },
  chat: {
    title: "Ìtàkùrọ̀sọ",
    steps: "Fi ìgbésẹ̀ hàn nígbà tí Bot ń ṣiṣẹ́",
    stepsNote: "Tó bá wà ní pípa, ìgbésẹ̀ tó kẹ́yìn nìkan ló máa hàn. Tẹ̀ ẹ́ láti rí gbogbo wọn.",
    lookout: "Àkíyèsí ẹ̀gbẹ́ nígbà tí Bot ń ṣiṣẹ́",
    lookoutNote:
      "Tí Bot kan bá parí iṣẹ́ gígùn kan fún ọ, Helpovi máa yẹ ìtàkùrọ̀sọ náà wò díẹ̀, ó sì lè tọ́ka sí ohun kan tí kò yẹ kó bọ́ mọ́ ọ lọ́wọ́. Módẹ́lì Bot náà ló ń lò.",
    suggest: "Dábàá àtẹ̀jíṣẹ́ mi tó kàn",
    suggestNote:
      "Lẹ́yìn èsì kan, àpótí àtẹ̀jíṣẹ́ tó ṣófo máa fi ohun tí o lè béèrè tẹ̀lé e hàn. Ó máa lọ kìkì nígbà tí o bá fi í ránṣẹ́. Àbá kọ̀ọ̀kan jẹ́ ìbéèrè kúkúrú kan sí i fún módẹ́lì Bot náà, ó sì ń náni ní owó díẹ̀.",
  },
  appearance: {
    title: "Ìrísí",
    theme: "Àwọ̀ ojú ìwé",
    system: "Bíi ti ẹ̀rọ",
    light: "Mímọ́lẹ̀",
    dark: "Dúdú",
    sample: "A",
    textSize: "Ìwọ̀n lẹ́tà",
    small: "Lẹ́tà kékeré",
    default: "Ìwọ̀n lẹ́tà àtilẹ̀wá",
    large: "Lẹ́tà ńlá",
    larger: "Lẹ́tà tó tóbi sí i",
    largest: "Lẹ́tà tó tóbi jù",
    note: "Inú àkáǹtì rẹ ló wà, nítorí náà bákan náà ló máa rí lórí gbogbo ẹ̀rọ tí o bá ti wọlé.",
    columnsNote: "Ojú ìwé náà nìkan ló kù lójú ẹ̀rọ. Mú wọn padà pẹ̀lú {{keys}}",
    companyColour: "Àwọ̀ ibi iṣẹ́",
    companyColourNote:
      "Àwọ̀ yìí ni gbogbo èèyàn máa rí lára àmì tó wà lókè mẹ́nù. Yan àwọ̀ tí wàá fi máa dá àwọn ibi iṣẹ́ rẹ mọ̀ yàtọ̀.",
    companyColourFailed: "Àwọ̀ náà kò yí padà. Tún gbìyànjú.",
    companyLogo: "Àmì ìdánimọ̀ ibi iṣẹ́",
    companyLogoNote:
      "Gbogbo èèyàn máa rí i ní apá òsì ojú ẹ̀rọ tó fẹ̀, nínú táàbù aṣàwákiri àti nínú àtòjọ ibi iṣẹ́ tó wà nínú áàpù kọ̀ǹpútà.",
    companyLogoFailed: "Àmì ìdánimọ̀ náà kò yí padà. Tún gbìyànjú.",
  },
  picture: {
    choose: "Yan àwòrán",
    change: "Yí i padà",
    remove: "Yọ kúrò",
    unreadable: "Helpovi kò lè ka fáìlì yẹn gẹ́gẹ́ bí àwòrán. Yan PNG, JPEG, WebP tàbí SVG.",
  },
  profile: {
    title: "Nípa rẹ",
    picture: "Àwòrán rẹ",
    pictureNote: "Gbogbo èèyàn ibi iṣẹ́ yìí máa rí i lẹ́gbẹ̀ẹ́ orúkọ rẹ.",
    pictureFailed: "Àwòrán náà kò yí padà. Tún gbìyànjú.",
    name: "Orúkọ",
    nameHint: "Orúkọ tí àwọn èèyàn ń rí ní ibi iṣẹ́ yìí.",
    nameEmpty: "Kọ orúkọ kan.",
    nameFailed: "Orúkọ náà kò yí padà. Tún gbìyànjú.",
    save: "Fi pamọ́",
    email: "Ímeèlì",
  },
  language: {
    title: "Èdè",
    beta: "{{name}} (beta)",
  },
  timeZone: {
    title: "Àgbègbè aago",
    note: "Aago yìí ni gbogbo àkókò tí o bá rí tàbí tí o bá yàn máa tẹ̀ lé.",
    device: "Fúnra rẹ̀ ({{zone}})",
    server: "Aago sáfà",
    company: "Aago ibi iṣẹ́",
  },
  signOut: "Jáde",
  signingOut: "Ń jáde…",
  signOutFailed: "O kò tíì jáde. Yẹ ìsopọ̀ rẹ wò, kí o sì tún gbìyànjú.",
  backups: {
    title: "Ẹ̀dà ìpamọ́",
    intro:
      "Ní àkókò tí o bá yàn, Helpovi máa ṣe ẹ̀dà ìpamọ́ àwọn àkọsílẹ̀, àkáǹtì, fódà iṣẹ́ àti ìrántí ibi iṣẹ́ yìí. Ó tún máa ṣe ti àwọn Bot, ìtàkùrọ̀sọ àti iṣẹ́ déédéé tó wà lórí kọ̀ǹpútà kọ̀ọ̀kan tí a so pọ̀.",
    unavailable:
      "Sáfà yìí ń ṣiṣẹ́ láìsí fódà ìfisórí-ẹ̀rọ, nítorí náà kì í ṣe ẹ̀dà ìpamọ́. Dá Helpovi dúró kí o sì ṣàdàkọ fódà dátà rẹ̀ fúnra rẹ.",
    unavailableRestore:
      "Láti padà sí bó ṣe wà tẹ́lẹ̀, dá Helpovi dúró, dá fódà dátà náà padà láti inú ẹ̀dà tìrẹ, kí o sì tún un bẹ̀rẹ̀.",
    off: {
      title: "Máa ṣe ẹ̀dà ìpamọ́ ibi iṣẹ́ ní àkókò tí a yàn",
      body: "A máa ń fi kóòdù di ẹ̀dà ìpamọ́ kọ̀ọ̀kan, ìwọ nìkan ló sì máa ní kọ́kọ́rọ́ ìmúpadà tó ń ṣí i. Láìsí kọ́kọ́rọ́ náà, kò sí ẹni tó lè ṣí i, títí kan Helpovi.",
      start: "Tan ẹ̀dà ìpamọ́",
      bodyKept:
        "Kọ́kọ́rọ́ ìmúpadà tí o fi pamọ́ tẹ́lẹ̀ ni ẹ̀dà ìpamọ́ á máa lò. Tí kò bá sí lọ́wọ́ rẹ mọ́, ṣẹ̀dá tuntun.",
      resume: "Fi kọ́kọ́rọ́ tó wà ní ìpamọ́ tan án",
    },
    key: {
      title: "Kọ́kọ́rọ́ ìmúpadà rẹ",
      body: "Fi í sínú áàpù ọ̀rọ̀ aṣínà, tàbí tẹ̀ ẹ́ sórí ìwé kí o sì tọ́jú rẹ̀ síbi tó láàbò. Òun ló máa ṣí gbogbo ẹ̀dà ìpamọ́ tí a bá ṣe láti ìsinsìnyí lọ. Helpovi kì í tọ́jú rẹ̀, kò sì lè tún fi í hàn ọ́.",
      replacing:
        "Kọ́kọ́rọ́ àtijọ́ nìkan ló lè ṣí àwọn ẹ̀dà ìpamọ́ tó ti wà tẹ́lẹ̀. Tọ́jú rẹ̀ títí wọ́n á fi tán.",
      copy: "Ṣàdàkọ",
      copied: "Ti ṣàdàkọ",
      save: "Fi pamọ́ bí fáìlì",
      fileName: "helpovi-kokoro-imupada.txt",
      fileText:
        "# Kọ́kọ́rọ́ ìmúpadà Helpovi\n# Ó ń ṣí àwọn ẹ̀dà ìpamọ́ tí a fi ṣe: helpovi restore --key-file <fáìlì yìí>, tàbí age -d -i <fáìlì yìí>.\n{{key}}\n",
      saved: "Mo ti fi kọ́kọ́rọ́ ìmúpadà pamọ́",
      turnOn: "Tan ẹ̀dà ìpamọ́",
      useNew: "Lo kọ́kọ́rọ́ tuntun",
      cancel: "Fagilé",
      failed: "Kọ́kọ́rọ́ náà kò ṣeé ṣẹ̀dá. Tún gbìyànjú.",
      gone: "Kọ́kọ́rọ́ ìmúpadà mìíràn ti wà lẹ́yìn èyí, nítorí náà ẹ̀dà ìpamọ́ kò lo èyí. Ṣẹ̀dá kọ́kọ́rọ́ tuntun, kí o sì fi í pamọ́.",
    },
    status: {
      title: "Ipò",
      last: "Ẹ̀dà ìpamọ́ tó kẹ́yìn",
      never: "Kò tíì sí",
      next: "Ẹ̀dà ìpamọ́ tó kàn",
      soon: "Ní ìṣẹ́jú díẹ̀ sí i",
      running: "Ń ṣe ẹ̀dà ìpamọ́",
      now: "Ṣe ẹ̀dà ìpamọ́ báyìí",
      failed: "Ẹ̀dà ìpamọ́ tó kẹ́yìn kùnà",
    },
    steps: {
      hermes: "Ń ṣe ẹ̀dà ìpamọ́ àwọn Bot",
      database: "Ń ṣe ẹ̀dà ìpamọ́ àkọsílẹ̀ Helpovi",
      memory: "Ń ṣe ẹ̀dà ìpamọ́ ìrántí",
      archive: "Ń fi kóòdù di ẹ̀dà ìpamọ́",
      folder: "Ń ṣàdàkọ rẹ̀ sínú fódà",
      s3: "Ń gbé e lọ sí ibi ìpamọ́",
    },
    problems: {
      off: "Ẹ̀dà ìpamọ́ kò tíì ní kọ́kọ́rọ́ ìmúpadà.",
      notInstalled: "Sáfà yìí kò lè ṣe ẹ̀dà ìpamọ́.",
      busy: "Ẹ̀dà ìpamọ́ tàbí ìmúpadà mìíràn ń lọ lọ́wọ́. Tún gbìyànjú tó bá parí.",
      changed:
        "Àwọn Bot ń ṣiṣẹ́ nígbà tí ẹ̀dà ìpamọ́ náà ń lọ lọ́wọ́, nítorí náà kò sí ẹ̀dà ìpamọ́ tó wà. Tún gbìyànjú tí wọ́n bá ti parí.",
      hermes: "Hermes kò lè ṣe ẹ̀dà ìpamọ́ ara rẹ̀. Rí i dájú pé ó ń ṣiṣẹ́, kí o sì tún gbìyànjú.",
      database: "Àkọsílẹ̀ Helpovi kò ṣeé kà.",
      archive: "Ẹ̀dà ìpamọ́ náà kò wọ dísìkì. Wo àyè tó ṣẹ́ kù lórí dísìkì sáfà.",
    },
    missingMachines:
      "Dátà kọ̀ǹpútà kan tàbí jù bẹ́ẹ̀ lọ kò sí nínú ẹ̀dà ìpamọ́ tó kẹ́yìn. Tún àwọn kọ̀ǹpútà náà so pọ̀, kí o sì ṣe ẹ̀dà ìpamọ́ mìíràn kí o tó mú ibi iṣẹ́ padà.",
    missingMemory:
      "Ibùdó dátà ìrántí kò sí nínú ẹ̀dà ìpamọ́ tó kẹ́yìn nítorí olùpèsè ìrántí kò ṣiṣẹ́ nígbà yẹn. Wò ó ní Ààtò > Ìrántí.",
    missingHermesFiles: "Hermes fo fáìlì díẹ̀ nínú ẹ̀dà ìpamọ́ tó kẹ́yìn. Ìyókù wà níbẹ̀.",
    missingMemoryElsewhere:
      "Ìrántí ń ṣiṣẹ́ bí ètò tó dá dúró tí Helpovi kò lè ṣe ẹ̀dà ìpamọ́ rẹ̀ láti ibí, nítorí náà ibùdó dátà rẹ̀ kò sí nínú ẹ̀dà ìpamọ́. Ṣe ẹ̀dà ìpamọ́ rẹ̀ níbi tó ti ń ṣiṣẹ́. Ìmúpadà kì í fọwọ́ kàn án.",
    sameVolume:
      "Helpovi ń ṣiṣẹ́ nínú container, àwọn ẹ̀dà ìpamọ́ yìí sì wà nínú volume kan náà pẹ̀lú ibi iṣẹ́ yìí. Tí volume náà bá sọnù, wọ́n sọnù pẹ̀lú. Ṣètò “Ṣàdàkọ sí ibi ìpamọ́ S3” nísàlẹ̀, tàbí gba ẹ̀dà ìpamọ́ kan sílẹ̀ kí o sì tọ́jú rẹ̀ sí ibòmíràn.",
    leftOut: {
      title: "Kò sí nínú ẹ̀dà ìpamọ́",
      signIns:
        "Wẹ́ẹ̀bùsáìtì tí àwọn Bot ti wọlé sí nínú aṣàwákiri wọn. Lẹ́yìn ìmúpadà, tún mú wọn wọlé.",
      downloads:
        "Ohun tí irinṣẹ́ àwọn Bot lè tún gbà sílẹ̀, bíi módẹ́lì orí ẹ̀rọ, ètò àti cache. Ìgbà àkọ́kọ́ tí wọ́n bá lò ó lẹ́yìn ìmúpadà máa pẹ́ díẹ̀.",
      memory: "Ibùdó dátà ètò ìrántí tí Helpovi fúnra rẹ̀ kò darí.",
    },
    folderFailed: "Ẹ̀dà ìpamọ́ tó kẹ́yìn kò dé inú fódà náà.",
    s3Failed: "Ẹ̀dà ìpamọ́ tó kẹ́yìn kò dé ibi ìpamọ́ náà.",
    kept: {
      title: "Lórí sáfà",
      footer: "Ó wà ní {{location}} lórí sáfà. Ibì kọ̀ọ̀kan ń tọ́jú ẹ̀dà ìpamọ́ {{count}} tó tuntun jù.",
      incomplete: "Ẹ̀dà ìpamọ́ tí kò pé",
      memory: "pẹ̀lú ìrántí",
      beforeRestore: "ṣáájú ìmúpadà",
      download: "Gba ẹ̀dà ìpamọ́ {{date}} sílẹ̀",
      none: "Ẹ̀dà ìpamọ́ àkọ́kọ́ máa hàn níbí tó bá parí.",
    },
    schedule: {
      title: "Àkókò rẹ̀",
      shortcuts: "Ọ̀nà àbùjá",
      nightly: "Ní gbogbo alẹ́ ní 04:00",
      sixHours: "Ní gbogbo wákàtí 6",
      hourly: "Ní gbogbo wákàtí",
      weekly: "Ní gbogbo ọjọ́ Àìkú ní 04:00",
      custom: "Àkókò tìrẹ",
      clock: "Ní aago sáfà ({{zone}}).",
      label: "Àkókò ní ìlànà cron",
      hint: "Ìṣẹ́jú, wákàtí, ọjọ́ nínú oṣù, oṣù àti ọjọ́ nínú ọ̀sẹ̀, gẹ́gẹ́ bí aago sáfà ({{zone}}).",
      next: "Èyí tó kàn: {{runs}}.",
      invalid: "Àkókò yẹn kò lè ṣiṣẹ́. Kọ apá 5, bíi 0 4 * * * fún gbogbo alẹ́ ní 04:00.",
      save: "Fi pamọ́",
      footer:
        "Tí àkókò ẹ̀dà ìpamọ́ bá kọjá nígbà tí sáfà wà ní pípa, á ṣe é ní kété tó bá padà. “Ṣe ẹ̀dà ìpamọ́ báyìí” máa ṣe ọ̀kan nígbàkígbà.",
    },
    keep: {
      title: "Iye tó máa wà",
      label: "Iye ẹ̀dà ìpamọ́ tí ibì kọ̀ọ̀kan á tọ́jú",
      roomLabel: "Àyè tó pọ̀ jù tí wọ́n lè gbà níbì kọ̀ọ̀kan, ní GB",
      roomHint:
        "Fi í sílẹ̀ lófìfo tí o kò bá fẹ́ ààlà. Àwọn tó pẹ́ jù ló máa kọ́kọ́ kúrò. Èyí tó tuntun jù kò ní kúrò, kódà tó bá ju ààlà náà lọ.",
      roomInvalid: "Kọ iye GB ní nọ́ńbà odindi, tàbí fi í sílẹ̀ lófìfo.",
      hint: "Tí tuntun bá wọlé, èyí tó pẹ́ jù á kúrò.",
      invalid: "Kọ nọ́ńbà odindi láti 1 sí {{max}}.",
      save: "Fi pamọ́",
    },
    folder: {
      title: "Ṣàdàkọ sínú fódà",
      footer:
        "Fódà kan lórí kọ̀ǹpútà sáfà, bíi dísìkì mìíràn tàbí fódà tí áàpù kan ń gbé sórí ayélujára fúnra rẹ̀. Ẹ̀dà ìpamọ́ kọ̀ọ̀kan á wà níbẹ̀ pẹ̀lú.",
      label: "Fódà",
      hint: "Ọ̀nà kíkún fódà tó ti wà, bíi /mnt/backup/helpovi",
      none: "Kò sí",
      save: "Fi pamọ́",
      remove: "Má ṣàdàkọ mọ́",
      unwritable:
        "Helpovi kò lè kọ nǹkan sínú fódà yìí. Rí i dájú pé fódà náà wà, àti pé sáfà ní ìyọ̀ǹda láti kọ nǹkan sínú rẹ̀.",
    },
    s3: {
      title: "Ṣàdàkọ sí ibi ìpamọ́ S3",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2 tàbí ibi ìpamọ́ èyíkéyìí tó ní S3 API. Ẹ̀dà ìpamọ́ kọ̀ọ̀kan á lọ síbẹ̀ pẹ̀lú, tí a ti fi kóòdù dì.",
      endpoint: "Àdírẹ́sì endpoint",
      endpointHint:
        "Bíi https://<account>.r2.cloudflarestorage.com tàbí https://s3.eu-central-1.amazonaws.com",
      region: "Àgbègbè",
      regionHint: "Kọ auto fún Cloudflare R2",
      bucket: "Orúkọ bucket",
      prefix: "Fódà nínú bucket",
      prefixHint: "Kò pọndandan. Kó fi / parí, bíi helpovi/",
      accessKeyId: "ID kọ́kọ́rọ́ (Access key ID)",
      secretAccessKey: "Kọ́kọ́rọ́ àṣírí (Secret access key)",
      secretKept: "Fi í sílẹ̀ lófìfo láti máa lo èyí tó wà ní ìpamọ́",
      save: "Yẹ̀ ẹ́ wò, kí o sì fi pamọ́",
      remove: "Má gbé e sókè mọ́",
      refused:
        "Ibi ìpamọ́ náà kò gba àwọn kọ́kọ́rọ́ yìí ({{code}}). Yẹ bucket náà àti ìyọ̀ǹda kọ́kọ́rọ́ náà wò.",
      unreachable: "Ibi ìpamọ́ náà kò ṣeé kàn sí. Yẹ àdírẹ́sì endpoint wò.",
      needsSecret: "Kọ kọ́kọ́rọ́ àṣírí náà.",
    },
    recovery: {
      title: "Kọ́kọ́rọ́ ìmúpadà",
      newKey: "Ṣẹ̀dá kọ́kọ́rọ́ ìmúpadà tuntun",
      newKeyHint: "Tó bá ṣeé ṣe kí ẹlòmíràn ti rí èyí tó wà lọ́wọ́ rẹ",
    },
    turnOff: "Pa ẹ̀dà ìpamọ́",
    turnedOff: "Ẹ̀dà ìpamọ́ wà ní pípa",
    undo: "Dá padà",
    saved: "Ààtò ẹ̀dà ìpamọ́ ti wọ ìpamọ́",
    row: {
      failed: "Ẹ̀dà ìpamọ́ tó kẹ́yìn kùnà",
      copyFailed: "Àdàkọ tó kẹ́yìn kùnà",
    },
    tell: {
      title: "Ẹ̀dà ìpamọ́ kò ṣiṣẹ́",
      copyTitle: "Àdàkọ ẹ̀dà ìpamọ́ kò ṣiṣẹ́",
      body: "{{why}} Helpovi máa tún gbìyànjú ní àkókò tó kàn. Wo ohun tó nílò ní [Ààtò > Ẹ̀dà ìpamọ́](/settings/backups).",
    },
    restore: {
      title: "Ìmúpadà",
      footer:
        "Helpovi máa kọ́kọ́ ṣe ẹ̀dà ìpamọ́ sáfà yìí, kí o lè padà sí bó ṣe wà tí o bá fẹ́. Ìmúpadà máa ń rọ́pò dátà ibi iṣẹ́, gbogbo èèyàn á sì jáde. Bot tí a gbà lọ́wọ́ ẹnì kan lẹ́yìn ẹ̀dà ìpamọ́ náà kò ní padà sọ́dọ̀ rẹ̀. Lórí kọ̀ǹpútà tuntun, àwọn olùdarí nìkan ló máa kọ́kọ́ ní àwọn Bot wọn. Tẹ “Dá padà” lábẹ́ “Àyípadà tuntun sí àtẹ ikọ̀” ní ojú ìwé Àtẹ ikọ̀ láti dá ti gbogbo èèyàn padà lẹ́ẹ̀kan náà.",
      pairing:
        "Ṣí áàpù Helpovi lórí kọ̀ǹpútà kọ̀ọ̀kan tí a so pọ̀. Lo fáìlì ti kọ̀ǹpútà náà gan-an láti inú ẹ̀dà ìpamọ́ tí o mú padà, àti kóòdù ìsopọ̀ tuntun láti ibi iṣẹ́.",
      start: "Mú ẹ̀dà ìpamọ́ padà",
      startHint: "Láti orí sáfà, inú fódà, ibi ìpamọ́ tàbí fáìlì lórí ẹ̀rọ yìí",
      container:
        "Helpovi ń ṣiṣẹ́ nínú container níbí. Ìmúpadà máa dá container náà dúró, á sì fi ẹ̀dà ìpamọ́ sípò nígbà tó bá tún bẹ̀rẹ̀. Docker àti Coolify ń bẹ̀rẹ̀ rẹ̀ fúnra wọn, àyàfi tí ààtò àtúnbẹ̀rẹ̀ rẹ̀ bá wà ní pípa. Nígbà náà, ìwọ fúnra rẹ ni kí o bẹ̀rẹ̀ rẹ̀.",
      noService: {
        title: "Sáfà yìí kò lè tún ara rẹ̀ bẹ̀rẹ̀",
        body: "Helpovi gbọ́dọ̀ dúró kó tó lè mú ẹ̀dà ìpamọ́ padà, kò sì sí ohun tó máa tún un bẹ̀rẹ̀ níbí. Lo àṣẹ helpovi restore pẹ̀lú fáìlì ẹ̀dà ìpamọ́ náà lórí kọ̀ǹpútà sáfà.",
      },
      last: "Ìmúpadà tó kẹ́yìn",
      stages: {
        fetching: "Ń gba ẹ̀dà ìpamọ́ sílẹ̀ láti ibi ìpamọ́",
        opening: "Ń ṣí ẹ̀dà ìpamọ́",
        undoPoint: "Ń ṣe ẹ̀dà ìpamọ́ ohun tó wà níbí báyìí, kí o lè padà sí i tí o bá fẹ́",
        stopping: "Ń dá Helpovi àti àwọn Bot rẹ̀ dúró",
        hermes: "Ń mú àwọn Bot padà",
        database: "Ń mú àkọsílẹ̀ Helpovi padà",
        workspace: "Ń mú fódà iṣẹ́ padà",
        memory: "Ń mú ìrántí padà",
        starting: "Ń tún Helpovi bẹ̀rẹ̀",
      },
      restarting:
        "Helpovi dúró ná kí ẹ̀dà ìpamọ́ lè wọlé. Ojú ìwé yìí máa tẹ̀síwájú fúnra rẹ̀ tó bá padà.",
      done: "Sáfà yìí ti padà sí ẹ̀dà ìpamọ́ {{date}}.",
      undo: "Tí o bá fẹ́ padà sí bó ṣe wà, fi kọ́kọ́rọ́ ìmúpadà kan náà mú ẹ̀dà ìpamọ́ tó ṣáájú rẹ̀ ({{backup}}) padà.",
      changedUndo:
        "Apá kan ẹ̀dà ìpamọ́ náà ti wọlé. Láti padà sí bó ṣe wà, fi kọ́kọ́rọ́ ìmúpadà kan náà mú ẹ̀dà ìpamọ́ tó ṣáájú rẹ̀ ({{backup}}) padà.",
      hermesNote: "Hermes fo àwọn fáìlì kan.",
      hermesSays: "Ohun tí Hermes sọ",
      workspaceAside: "Fódà iṣẹ́ tó wà níbí tẹ́lẹ̀ ti di {{folder}} lórí sáfà.",
      memoryFailed: "Ìrántí kò padà. Wo ohun tó nílò ní Ààtò > Ìrántí.",
      signIn:
        "Helpovi ti padà pẹ̀lú àwọn àkáǹtì inú ẹ̀dà ìpamọ́. Fi ọ̀kan nínú wọn wọlé, bó ṣe wà nígbà yẹn, láti rí bí ìmúpadà náà ṣe parí.",
      signInAction: "Wọlé",
      notBack:
        "Helpovi kò tíì padà. Tún ojú ìwé yìí ṣí ní ìṣẹ́jú díẹ̀ sí i. Tí kò bá padà síbẹ̀, bẹ̀rẹ̀ Helpovi, tàbí container tó ti ń ṣiṣẹ́, lórí kọ̀ǹpútà sáfà.",
      problems: {
        notInstalled: "Kò sí Helpovi tí a fi sórí ẹ̀rọ yìí tó ṣeé mú padà.",
        noService:
          "Kò sí ohun tó máa tún sáfà yìí bẹ̀rẹ̀ lẹ́yìn ìmúpadà. Lo àṣẹ helpovi restore lórí kọ̀ǹpútà sáfà.",
        busy: "Ẹ̀dà ìpamọ́ tàbí ìmúpadà mìíràn ń lọ lọ́wọ́. Tún gbìyànjú tó bá parí.",
        updating: "Ìmúdójúìwọ̀n Hermes ń lọ lọ́wọ́. Mú ẹ̀dà ìpamọ́ padà tó bá parí.",
        noFile: "Ẹ̀dà ìpamọ́ náà kò sí níbi tó wà mọ́. Tún un yàn.",
        fetch:
          "Ẹ̀dà ìpamọ́ náà kò ṣeé gbà sílẹ̀ láti ibi ìpamọ́. Wo “Ṣàdàkọ sí ibi ìpamọ́ S3”, kí o sì tún gbìyànjú.",
        wrongKey: "Kọ́kọ́rọ́ ìmúpadà yìí kò ṣí ẹ̀dà ìpamọ́ náà.",
        notABackup: "Helpovi kò lè fìdí ẹ̀dà ìpamọ́ yìí múlẹ̀. Yan ẹ̀dà ìpamọ́ mìíràn tó pé.",
        otherVersion:
          "Ẹ̀yà Helpovi tàbí Hermes tó tuntun ju èyí lọ ló ṣe ẹ̀dà ìpamọ́ yìí, nítorí náà kò sí ohun tó yí padà. Kọ́kọ́ mú Helpovi dójú ìwọ̀n níbí, kí o tó mú un padà.",
        otherAccess:
          "Àkáǹtì tàbí ìyọ̀ǹda tó wà níbí ti yí padà lẹ́yìn ẹ̀dà ìpamọ́ yìí, tàbí ibi iṣẹ́ mìíràn ló ti wá, nítorí náà kò sí ohun tó yí padà. Mú un padà sínú Helpovi tuntun tó ṣófo kí ẹnikẹ́ni tó ṣẹ̀dá àkáǹtì níbẹ̀.",
        undoPoint:
          "Helpovi kò lè kọ́kọ́ ṣe ẹ̀dà ìpamọ́ ohun tó wà níbí, nítorí náà kò mú ohunkóhun padà.",
        hermesRefused:
          "Hermes kò gba ẹ̀dà ìpamọ́ náà, kò sì mú ohunkóhun padà. Helpovi yìí wà bó ṣe wà.",
        failed: "Ìmúpadà náà dúró kó tó parí.",
        lost: "Ìmúpadà náà parí láìsọ bó ṣe parí.",
      },
      sheet: {
        title: "Mú ẹ̀dà ìpamọ́ padà",
        description: "Ẹ̀dà ìpamọ́ tí o bá yàn máa rọ́pò dátà ibi iṣẹ́ tó wà lórí sáfà yìí.",
        backup: "Ẹ̀dà ìpamọ́",
        choose: "Yan ẹ̀dà ìpamọ́",
        loadFailed: "Àtòjọ ẹ̀dà ìpamọ́ kò ṣí báyìí.",
        none: "Kò tíì sí ẹ̀dà ìpamọ́ níbí. Gbé ọ̀kan sókè láti ẹ̀rọ yìí.",
        incomplete: "Ẹ̀dà ìpamọ́ tó pé nìkan ló lè mú ibi iṣẹ́ padà. Yan òmíràn tàbí gbé fáìlì sókè.",
        unverified: "A kò tíì yẹ̀ ẹ́ wò",
        checkOnOpen:
          "A kò tíì yẹ fáìlì yìí wò. Helpovi máa fi kọ́kọ́rọ́ ìmúpadà rẹ yẹ̀ ẹ́ wò kó tó rọ́pò dátà kankan.",
        places: {
          here: "Lórí sáfà",
          folder: "Nínú fódà",
          s3: "Ní ibi ìpamọ́",
        },
        unread: {
          folder:
            "Fódà tí à ń ṣàdàkọ sí kò ṣeé kà, nítorí náà ẹ̀dà ìpamọ́ inú rẹ̀ kò sí nínú àtòjọ yìí.",
          s3: "Ibi ìpamọ́ kò ṣeé kàn sí, nítorí náà ẹ̀dà ìpamọ́ tó wà níbẹ̀ kò sí nínú àtòjọ yìí.",
        },
        upload: "Gbé fáìlì ẹ̀dà ìpamọ́ sókè",
        uploading: "Ń gbé {{name}} sókè: {{percent}}",
        uploaded: "Láti ẹ̀rọ yìí: {{name}}",
        uploadFailed: "Fáìlì náà dúró lójú ọ̀nà. Tún gbìyànjú.",
        uploadNoRoom:
          "Kò sí àyè fún ẹ̀dà ìpamọ́ yìí lórí dísìkì sáfà. Dá àyè sílẹ̀, kí o sì tún gbìyànjú.",
        cancelUpload: "Fagi lé gbígbé e sókè",
        key: "Kọ́kọ́rọ́ ìmúpadà",
        keyHint: "Kọ́kọ́rọ́ tí o fi pamọ́ nígbà tí o tan ẹ̀dà ìpamọ́. AGE-SECRET-KEY-PQ-1 ló fi bẹ̀rẹ̀.",
        warning:
          "Helpovi máa ṣe ẹ̀dà ìpamọ́ dátà tó wà báyìí, á rọ́pò rẹ̀, gbogbo èèyàn á sì jáde. Tó bá ti tún bẹ̀rẹ̀, fi àkáǹtì kan láti inú ẹ̀dà ìpamọ́ náà wọlé.",
        run: "Mú padà",
      },
    },
    moving: {
      title: "Kíkó lọ sórí kọ̀ǹpútà mìíràn",
      steps:
        "Ṣe ẹ̀dà ìpamọ́ tó pé, kí o sì pa sáfà àtijọ́ kí àwọn Bot lè máa ṣiṣẹ́ níbì kan ṣoṣo. Fi ẹ̀yà Helpovi kan náà sórí kọ̀ǹpútà tuntun. Kí ẹnikẹ́ni tó ṣẹ̀dá àkáǹtì níbẹ̀, lo àṣẹ helpovi restore pẹ̀lú fáìlì ẹ̀dà ìpamọ́ náà àti kọ́kọ́rọ́ ìmúpadà rẹ.",
    },
  },
  remoteAccess: {
    title: "Ìwọlé láti òkèèrè",
    intro: "Bí fóònù àti àwọn kọ̀ǹpútà mìíràn ṣe ń dé Helpovi yìí, nílé, ní ọ́fíìsì tàbí níbikíbi.",
    now: "Báyìí",
    alsoAt: "Ó tún ń ṣí ní {{addresses}}.",
    reach: {
      checking: "Ń wò ó bóyá ó ń ṣí",
      open: "Ó ń ṣí",
      silent: "Kò ṣí",
      silentWith: {
        cloudflare:
          "Helpovi ti gbìyànjú láti tún tunnel náà bẹ̀rẹ̀. Yẹ ìsopọ̀ ayélujára kọ̀ǹpútà yìí àti domain inú àkáǹtì Cloudflare rẹ wò.",
        cloudflareToken:
          "Ní ojú ìwé ìṣàkóso Cloudflare, rí i dájú pé tunnel náà ti so pọ̀ àti pé public hostname rẹ̀ ń tọ́ka sí kọ̀ǹpútà yìí.",
        tailscale: "Rí i dájú pé Tailscale ti so pọ̀ lórí kọ̀ǹpútà yìí.",
        proxy: "Rí i dájú pé proxy náà ń ṣiṣẹ́, ó sì ń darí àdírẹ́sì yìí sí Helpovi.",
        local: "Kọ̀ǹpútà yìí nìkan ló lè ṣí i.",
        lan: "Àwọn ẹ̀rọ orí nẹ́tíwọ̀kì kan náà nìkan ló lè ṣí i.",
      },
      again: "Tún yẹ̀ ẹ́ wò",
    },
    choose: "Yí i padà sí",
    kinds: {
      local: "Kọ̀ǹpútà yìí nìkan",
      lan: "Nẹ́tíwọ̀kì àdúgbò",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel pẹ̀lú token",
      tailscale: "Tailscale",
      proxy: "Domain àti reverse proxy tìrẹ",
    },
    hints: {
      local: "Orí kọ̀ǹpútà yìí nìkan ló ti ń ṣí, ní {{address}}.",
      lan: "Ẹ̀rọ tó wà lórí nẹ́tíwọ̀kì kan náà lè ṣí {{address}}. Kọ́kọ́rọ́ ìwọlé àti ìfitónilétí nílò HTTPS, nítorí náà fi ọ̀rọ̀ aṣínà rẹ wọlé níbẹ̀.",
      lanNone: "Kọ̀ǹpútà yìí kò ní àdírẹ́sì nẹ́tíwọ̀kì àdúgbò.",
      cloudflare:
        "Òun ló dára jù láti wọlé níbikíbi: àdírẹ́sì https kan tí kì í yí padà lórí domain tìrẹ, láìṣí port kankan. Ó nílò àkáǹtì Cloudflare tí domain náà wà nínú rẹ̀.",
      cloudflareToken: "Fún tunnel tí o bá ṣẹ̀dá ní ojú ìwé ìṣàkóso Cloudflare: lẹ token rẹ̀ síbí.",
      tailscaleReady:
        "Àwọn ẹ̀rọ rẹ lórí tailnet lè ṣí https://{{name}} tí Tailscale bá wà ní títàn.",
      tailscaleStopped: "Tailscale wà lórí kọ̀ǹpútà yìí, àmọ́ kò tíì so pọ̀.",
      tailscaleMissing: "Tailscale kò sí lórí kọ̀ǹpútà yìí.",
      proxy:
        "Caddy, nginx tàbí reverse proxy mìíràn tí o ń lò láti darí àwọn èèyàn sí kọ̀ǹpútà yìí.",
    },
    hostname: "Àdírẹ́sì lórí domain rẹ",
    hostnameHint:
      "Bíi helpovi.example.com, láìfi https:// sí i. Domain náà gbọ́dọ̀ wà nínú àkáǹtì Cloudflare rẹ.",
    signedIn: "Kọ̀ǹpútà yìí ti wọlé sí Cloudflare.",
    signInFirst:
      "Cloudflare máa kọ́kọ́ ní kí o wọlé: líǹkì kan á hàn níbí, wàá yan domain, wàá sì fọwọ́ sí i.",
    tokenSteps:
      "Ní ojú ìwé ìṣàkóso Cloudflare, lọ sí “Zero Trust” > “Networks” > “Tunnels”, kí o sì ṣẹ̀dá tunnel kan (Cloudflared). Fi “public hostname” kan kún un tí “service” rẹ̀ jẹ́ http://127.0.0.1:{{port}}, kí o wá ṣàdàkọ token inú àṣẹ ìfisórí-ẹ̀rọ tó hàn níbẹ̀: ọ̀rọ̀ gígùn tó tẹ̀ lé --token.",
    tokenStepsSocket:
      "Ní ojú ìwé ìṣàkóso Cloudflare, lọ sí “Zero Trust” > “Networks” > “Tunnels”, kí o sì ṣẹ̀dá tunnel kan (Cloudflared). Fi “public hostname” kan kún un tí “service” rẹ̀ jẹ́ unix:{{socket}}, kí o wá ṣàdàkọ token inú àṣẹ ìfisórí-ẹ̀rọ tó hàn níbẹ̀: ọ̀rọ̀ gígùn tó tẹ̀ lé --token.",
    token: "Token fún tunnel",
    tokenHint: "Orí kọ̀ǹpútà yìí ló máa wà, Helpovi nìkan ló sì lè kà á.",
    proxyUrl: "Àdírẹ́sì tí àwọn èèyàn máa ṣí",
    proxyUrlHint: "Bíi https://helpovi.example.com.",
    remoteProxy: "Orí kọ̀ǹpútà mìíràn ni proxy náà ti ń ṣiṣẹ́",
    remoteProxyHint: "Nígbà náà, Helpovi máa dáhùn lórí nẹ́tíwọ̀kì, kì í ṣe lórí kọ̀ǹpútà yìí nìkan.",
    proxyAddress: "Àdírẹ́sì IP kọ̀ǹpútà proxy náà",
    proxyAddressHint:
      "Bíi 192.168.1.10. Helpovi ń fi ààlà sí iye ìgbà tí àlejò kọ̀ọ̀kan lè gbìyànjú láti wọlé, àdírẹ́sì yìí nìkan ló sì fi ń mọ ẹni tó wá.",
    onlyThere:
      "Orí kọ̀ǹpútà tí Helpovi ti ń ṣiṣẹ́ nìkan ni o ti lè yí èyí padà, nítorí ìyípadà lè gé ìsopọ̀ ẹ̀rọ yìí.",
    onlyThereHow:
      "Lórí kọ̀ǹpútà náà, ṣí {{address}}. Lórí sáfà tí kò ní ojú ìbòjú, ṣe helpovi connect.",
    leaving:
      "Lẹ́yìn ìyípadà, àwọn fóònù àti kọ̀ǹpútà mìíràn kò ní lè ṣí {{address}}. {{next}} ni wọn yóò ṣí dípò rẹ̀.",
    leavingAll:
      "Lẹ́yìn ìyípadà, àwọn fóònù àti kọ̀ǹpútà mìíràn kò ní lè ṣí {{address}}. Orí kọ̀ǹpútà yìí nìkan ni Helpovi yóò ti máa ṣí.",
    passkeys:
      "Àdírẹ́sì tí o ti ṣẹ̀dá kọ́kọ́rọ́ ìwọlé nìkan ló ti ń ṣiṣẹ́. Ní àdírẹ́sì tuntun, fi ọ̀rọ̀ aṣínà rẹ wọlé lẹ́ẹ̀kan, kí o sì fi kọ́kọ́rọ́ ìwọlé kún un níbẹ̀.",
    apply: "Lò ó",
    applying: "Ń yí i padà…",
    stop: "Dá a dúró",
    stopped: "Ó ti dúró. Kò sí ohun tó yí padà.",
    steps: {
      download: "Ń gba cloudflared sílẹ̀",
      signIn: "Ń dúró de ìwọlé Cloudflare",
      tunnel: "Ń ṣètò tunnel",
      route: "Ń darí àdírẹ́sì náà sí tunnel",
      serve: "Ń tan àdírẹ́sì tailnet",
    },
    starting: "Ń bẹ̀rẹ̀",
    signInTitle: "Wọlé sí Cloudflare",
    signInBody:
      "Ṣí ojú ìwé ìwọlé, yan domain, kí o sì fọwọ́ sí i. Ojú ìwé yìí máa tẹ̀síwájú fúnra rẹ̀ tí o bá ti fọwọ́ sí i. Líǹkì náà ń ṣiṣẹ́ lórí ẹ̀rọ èyíkéyìí.",
    signInOpen: "Ṣí ìwọlé Cloudflare",
    restarting: "Ó ti wọ ìpamọ́. Helpovi ń tún bẹ̀rẹ̀ pẹ̀lú àdírẹ́sì tuntun…",
    back: "Ìwọlé láti òkèèrè ti yí padà. Helpovi ń ṣí ní {{address}}.",
    later: "Ó ti wọ ìpamọ́. Ó máa ṣiṣẹ́ nígbà tí Helpovi bá tún bẹ̀rẹ̀.",
    timeout: "Helpovi kò tíì padà. Dúró díẹ̀, kí o wá tún ojú ìwé yìí ṣí.",
    proxySettings: "Fi ààtò yìí sínú proxy rẹ. Ó tún wà ní ìpamọ́ nínú {{folder}}.",
    done: "Parí",
    tryAgain: "Tún gbìyànjú",
    replaceRecord: "Darí rẹ̀ síbí",
    notInstalled:
      "A kò lo ètò ìfisórí-ẹ̀rọ fún Helpovi yìí, bóyá inú container ló wà. Ibi tó ti ń ṣiṣẹ́ ni a ti ń ṣètò àdírẹ́sì rẹ̀.",
    answersAt: "Ó ń ṣí ní {{addresses}}.",
    problems: {
      busy: "Àyípadà mìíràn ń lọ lọ́wọ́. Tún gbìyànjú tó bá parí.",
      notInstalled:
        "A kò lo ètò ìfisórí-ẹ̀rọ fún Helpovi yìí. Ibi tó ti ń ṣiṣẹ́ ni a ti ń ṣètò àdírẹ́sì rẹ̀.",
      hostname: "Kọ àdírẹ́sì bíi helpovi.example.com, láìfi https:// sí i.",
      token: "Ìyẹn kò jọ token tunnel.",
      proxyUrl: "Kọ àdírẹ́sì kíkún, bíi https://helpovi.example.com.",
      proxyAddress: "Kọ àdírẹ́sì IP, bíi 192.168.1.10.",
      noLanAddress: "Kọ̀ǹpútà yìí kò ní àdírẹ́sì nẹ́tíwọ̀kì àdúgbò.",
      download:
        "Ètò cloudflared kò ṣeé gbà sílẹ̀. Yẹ ìsopọ̀ ayélujára kọ̀ǹpútà yìí wò, kí o sì tún gbìyànjú.",
      signIn: "Ìwọlé Cloudflare kò parí. Tún gbìyànjú, kí o sì fọwọ́ sí i ní ojú ìwé tó bá ṣí.",
      tunnel: "Cloudflare kò ṣètò tunnel náà. Tún gbìyànjú láìpẹ́.",
      recordExists: "{{host}} ti ń darí síbòmíràn. Ṣé kó máa darí sí tunnel yìí dípò rẹ̀?",
      route:
        "Cloudflare kò ṣẹ̀dá àdírẹ́sì náà. Rí i dájú pé domain náà wà nínú àkáǹtì Cloudflare tí o fi wọlé.",
      tailscaleMissing:
        "Tailscale kò sí lórí kọ̀ǹpútà yìí. Gbà á ní tailscale.com, so ó pọ̀, kí o sì tún gbìyànjú.",
      tailscaleStopped:
        "Tailscale wà lórí kọ̀ǹpútà yìí, àmọ́ kò tíì so pọ̀. So ó pọ̀, kí o sì tún gbìyànjú.",
      addressUsed: "Ibi iṣẹ́ mìíràn ń lo àdírẹ́sì yìí. Yan òmíràn.",
      tailscaleServe:
        "Tailscale kò ṣí àdírẹ́sì náà. Ó lè jẹ́ pé o ní láti tan HTTPS fún tailnet náà ní ojú ìwé ìṣàkóso Tailscale.",
      failed: "Ìwọlé láti òkèèrè kò yí padà. Tún gbìyànjú.",
    },
  },
  keepAwake: {
    title: "Má jẹ́ kí kọ̀ǹpútà yìí sùn",
    off: "Pípa",
    offHint: "Kọ̀ǹpútà náà máa sùn ní àkókò tirẹ̀, kódà tí Bot bá ń ṣiṣẹ́.",
    working: "Nígbà tí Bot ń ṣiṣẹ́",
    workingHint: "Kọ̀ǹpútà náà kò ní sùn níwọ̀n ìgbà tí Bot kan bá ń ṣiṣẹ́ lórí rẹ̀.",
    always: "Nígbà gbogbo",
    alwaysHint: "Kọ̀ǹpútà náà kò ní sùn níwọ̀n ìgbà tí Helpovi bá ń ṣiṣẹ́.",
    holding: "Kò ní sùn báyìí.",
    resting: "Ó lè sùn báyìí.",
    lid: "Tí o bá pa ìdérí kọ̀ǹpútà alágbèéká dé, á ṣì sùn.",
    notHere:
      "Inú container ni Helpovi ti ń ṣiṣẹ́ níbí, nítorí náà kò lè dá oorun kọ̀ǹpútà dúró. Ṣètò rẹ̀ lórí kọ̀ǹpútà tó ń gbé container náà ṣiṣẹ́.",
    failed: "Kò yí padà. Tún gbìyànjú.",
  },
  health: {
    title: "Bó ṣe ń ṣiṣẹ́",
    logs: "Àkọsílẹ̀",
    logsLine: "Ohun tí Hermes àti sáfà yìí kọ sílẹ̀ bí wọ́n ṣe ń ṣiṣẹ́",
    hermesLogs: "Ohun tí Hermes kọ sílẹ̀ lórí kọ̀ǹpútà yìí",
    issues: "Ìṣòro ààtò",
    issuesNone: "Hermes kò rí ìṣòro nínú ààtò Bot kankan lórí kọ̀ǹpútà yìí.",
    issuesCount_other: "Ìṣòro {{count}}",
    issuesFailed: "Àwọn ìṣòro ààtò kò ṣeé kà.",
    codex:
      "Codex ló ń dáhùn fún Bot yìí dípò Hermes tó bá ń lo módẹ́lì OpenAI. Helpovi kò ṣe àtìlẹ́yìn fún èyí: Bot náà kò lè lo ìrántí rẹ̀ tàbí irinṣẹ́ Helpovi níbẹ̀.",
    codexLeave: "Lo Hermes",
    codexLeaveFor: "Lo Hermes fún {{name}}",
    codexLeft: "Hermes ló máa dáhùn fún {{name}} láti èsì rẹ̀ tó kàn",
    codexFailed: "Kò yí padà. Tún gbìyànjú.",
    error: "Àṣìṣe",
    warning: "Ìkìlọ̀",
    audit: "Àyẹ̀wò ààbò",
    auditRun: "Ṣàyẹ̀wò báyìí",
    auditRunning: "Ń yẹ àwọn package tí Hermes ń lò wò…",
    auditNever: "A kò tíì ṣàyẹ̀wò",
    auditClean_other: "Kò sí àlébù ààbò tí a mọ̀ nínú package {{count}}",
    auditFound_other: "Àlébù ààbò {{count}} tí a mọ̀, nínú package {{components}} tí a yẹ̀ wò",
    auditAt: "Àyẹ̀wò {{day}}, {{time}}",
    auditFailed: "Àyẹ̀wò náà kò parí. Ohun tí Hermes sọ:",
    auditStartFailed: "Àyẹ̀wò náà kò bẹ̀rẹ̀. Tún gbìyànjú.",
    auditPrivacy:
      "Hermes ń yẹ àwọn package tí òun, àwọn plugin rẹ̀ àti ìsopọ̀ Bot àtilẹ̀wá ń lò wò lórí kọ̀ǹpútà yìí. Orúkọ àti ẹ̀yà package nìkan ló ń fi ránṣẹ́ sí OSV.dev, àkójọ àlébù ààbò tó ṣí sílẹ̀ fún gbogbo èèyàn.",
    fixedIn: "Àtúnṣe wà nínú ẹ̀yà {{versions}}",
    noFix: "Kò tíì sí ẹ̀yà tó ní àtúnṣe",
    severity: {
      critical: "Ó le gan-an",
      high: "Ga",
      moderate: "Àárín",
      low: "Kéré",
      unknown: "A kò mọ bó ṣe le tó",
    },
  },
  problems: {
    what: {
      value: "Ààtò “{{setting}}” ní iye tí Hermes kò lè lò: {{now}}.",
      hidden: "Ààtò “{{setting}}” ní iye tí Hermes kò lè lò.",
      timezone:
        "Àgbègbè aago Bot yìí, “{{now}}”, kò sí, nítorí náà aago àti iṣẹ́ déédéé rẹ̀ ń lo àkókò sáfà.",
      list: "Ààtò “{{setting}}” ní àtòjọ tí a kọ bí ọ̀rọ̀ lásán, nítorí náà Hermes kò kà á sí: {{now}}",
      misplaced: "Ààtò “{{setting}}” wà níbi tí Hermes kì í kà á.",
      twice: "Ààtò “{{setting}}” wà níbẹ̀ lẹ́ẹ̀mejì, ọ̀kan nínú wọn nìkan ni Hermes sì ń kà.",
      differs:
        "Ààtò “{{setting}}” ní iye 2 tó yàtọ̀: {{next}}, tí módẹ́lì Bot yìí ń lò, àti {{now}}, tí Hermes kì í kà.",
      servers: "Àṣìṣe kan wà nínú àtòjọ sáfà módẹ́lì tí Bot yìí lè lò.",
      backup:
        "Ìṣètò módẹ́lì àfirọ́pò Bot yìí kò tọ́, nítorí náà ó lè má gba iṣẹ́ nígbà tí módẹ́lì àkọ́kọ́ bá kùnà.",
      unreadable: "Ààtò Bot yìí kò ṣeé kà, nítorí náà ó lè má dáhùn.",
      other: "Nǹkan kan nínú ààtò Bot yìí kò tọ́.",
    },
    repair: {
      usual: "“Tún un ṣe” máa dá iye Hermes fúnra rẹ̀ padà: {{next}}.",
      cleared: "“Tún un ṣe” máa yọ iye yìí kúrò, Hermes á sì tẹ̀síwájú láìsí i.",
      timezone: "“Tún un ṣe” máa yọ ọ́ kúrò, Bot náà á sì máa lo àgbègbè aago sáfà.",
      list: "“Tún un ṣe” máa sọ ọ̀rọ̀ náà di àtòjọ tó wà nínú rẹ̀, á sì bẹ̀rẹ̀ sí í ṣiṣẹ́ láti ìgbà náà: {{next}}",
      twice: "“Tún un ṣe” máa yọ èyí tí Hermes kì í kà kúrò. Kò sí ohun mìíràn tó máa yí padà.",
    },
    fix: "Tún un ṣe",
    fixFor: "Tún ààtò {{name}} yìí ṣe",
    fixed: "Ààtò {{name}} ti dára",
    stays: "Hermes ṣì ń rí ìṣòro yìí nínú ààtò {{name}}",
    fixFailed: "Kò ṣeé tún ṣe. Tún gbìyànjú.",
    undoFailed: "Iye àtijọ́ kò ṣeé mú padà. Tún gbìyànjú.",
    ask: "Jẹ́ kí Bot kan tún èyí ṣe",
    askFor: "Jẹ́ kí Bot kan tún ààtò {{name}} yìí ṣe",
    mainOut:
      "Bot gbòógì rẹ, {{bot}}, kò lè dáhùn báyìí. Tún ìsopọ̀ sáfà mọ́ Hermes ṣe, kí o sì tún gbìyànjú.",
    details: "Ẹ̀kúnrẹ́rẹ́",
    message:
      "Hermes rí ìṣòro kan nínú ààtò {{name}}. Tún un ṣe: kọ́kọ́ wo ààtò náà, fi ìgbésẹ̀ ààtò yí i padà kí n lè dá a padà, lẹ́yìn náà yẹ̀ ẹ́ wò pé ìṣòro náà ti lọ. Tí o kò bá ní ìyọ̀ǹda láti yí i padà, tàbí tí iye 2 bá yàtọ̀ tí o kò sì mọ èyí tó tọ́, má yí nǹkan kan padà, kí o sì fi ọ̀rọ̀ tó rọrùn sọ ohun tí mo máa ṣe fún mi. Ohun tí Hermes sọ nìyí:",
  },
  logs: {
    title: "Àkọsílẹ̀",
    intro:
      "Àwọn ìlà tó tuntun jù, èyí tó dé kẹ́yìn ló wà nísàlẹ̀. Ohun tí Bot kan kà tàbí kọ lè wà nínú wọn, nítorí náà ìwọ nìkan ló ń rí wọn.",
    source: "Àkọsílẹ̀",
    bot: "Bot",
    level: "Ìpele",
    search: "Ṣàwárí",
    searchHint: "Àwọn ìlà tó ní ọ̀rọ̀ yìí nìkan ló máa hàn.",
    refresh: "Tún ṣí",
    sources: {
      errors: "Àṣìṣe",
      agent: "Iṣẹ́ Bot",
      gateway: "Gateway",
      mcp: "Ìsopọ̀",
      update: "Ìmúdójúìwọ̀n Hermes",
      server: "Sáfà Helpovi",
    },
    levels: {
      all: "Gbogbo rẹ̀",
      info: "Àlàyé",
      warning: "Ìkìlọ̀",
      error: "Àṣìṣe",
    },
    lines: "Àwọn ìlà àkọsílẹ̀",
    empty: "Kò sí ìlà tó bá a mu.",
    noServerLog:
      "Sáfà yìí kì í bẹ̀rẹ̀ fúnra rẹ̀ lórí ẹ̀rọ yìí, nítorí náà ibi tí a ti bẹ̀rẹ̀ Helpovi ni àkọsílẹ̀ rẹ̀ wà.",
    failed: "Àkọsílẹ̀ náà kò ṣeé kà.",
  },
  server: {
    title: "Sáfà",
    intro: "Bí Hermes ṣe ń ṣiṣẹ́ lórí kọ̀ǹpútà yìí.",
    status: "Ipò",
    healthy: "Ó ń ṣiṣẹ́ dáadáa",
    degraded: "Ó yẹ kí o wò ó",
    hermes: "Hermes",
    plugin: "Plugin Helpovi",
    pluginOff: "Pípa",
    pluginStopped:
      "Àwọn ohun èlò ibi iṣẹ́ kò ní hàn tí plugin náà bá wà ní pípa. Nínú ìtàkùrọ̀sọ, ní kí {{name}} tan plugin helpovi nínú Hermes.",
    background: "Ìfọ̀rọ̀ránṣẹ́ àti iṣẹ́ déédéé",
    running: "Ń ṣiṣẹ́",
    stopped: "Ó ti dúró",
    backgroundStopped:
      "Iṣẹ́ déédéé àti áàpù ìfọ̀rọ̀ránṣẹ́ máa dúró títí á fi tún bẹ̀rẹ̀. Nínú ìtàkùrọ̀sọ, ní kí {{name}} bẹ̀rẹ̀ rẹ̀.",
    storage: "Ibi ìpamọ́",
    storageOk: "Ó dára",
    storageDegraded: "Ó yẹ kí o wò ó",
    unknown: "A kò mọ̀",
    apps: "Áàpù ìfọ̀rọ̀ránṣẹ́",
    appsCount: "{{connected}} nínú {{configured}} ti so pọ̀",
    memory: "RAM",
    disk: "Dísìkì",
    free: "{{free}} ṣófo nínú {{total}}",
    memoryElevated: "RAM ti ń tán lọ. Iṣẹ́ àwọn Bot lè falẹ̀.",
    memoryCritical: "RAM ti fẹ́rẹ̀ẹ́ kún. Hermes lè dúró títí àyè díẹ̀ á fi ṣófo.",
    diskElevated: "Àyè dísìkì ti ń tán lọ.",
    diskCritical: "Dísìkì ti fẹ́rẹ̀ẹ́ kún. Iṣẹ́ tuntun lè má wọ ìpamọ́ títí àyè á fi ṣófo.",
    data: "Ibi tí dátà Hermes wà",
    dataLine: "Ibí ni Hermes ń tọ́jú ìtàkùrọ̀sọ, ìrántí, iṣẹ́ déédéé àti pátákó iṣẹ́ kọ̀ǹpútà yìí sí.",
    update: "Ìmúdójúìwọ̀n Hermes",
    checking: "Ń yẹ̀ ẹ́ wò…",
    upToDate: "Ó ti dójú ìwọ̀n",
    updateAvailable: "Hermes tuntun ti jáde",
    behind_other: "Ó fi àyípadà {{count}} sẹ́yìn",
    updateUnknown: "A kò lè mọ̀ báyìí bóyá ẹ̀yà tuntun wà.",
  },
  workspaces: {
    title: "Àwọn ibi iṣẹ́ mìíràn lórí sáfà yìí",
    refresh: "Tún àtòjọ ibi iṣẹ́ ṣí",
    loadFailed: "Àtòjọ ibi iṣẹ́ kò ṣí. Gbìyànjú láti tún un ṣí.",
    empty: "Ibi iṣẹ́ yìí nìkan ló wà lórí sáfà yìí.",
    name: "Orúkọ ibi iṣẹ́ tuntun",
    hint: "Ibi iṣẹ́ kọ̀ọ̀kan ní àkáǹtì, Bot àti fáìlì tirẹ̀.",
    invalid: "Kọ orúkọ tó ní lẹ́tà 1 sí 80.",
    create: "Ṣẹ̀dá ibi iṣẹ́",
    making:
      "Èyí lè gba nǹkan bí ìṣẹ́jú kan, lẹ́yìn náà yóò ṣí fúnra rẹ̀. Bí o bá kúrò ní ojú ìwé yìí, ìṣètò yóò máa tẹ̀síwájú, o sì lè ṣí ibi iṣẹ́ náà láti inú Ètò.",
    steps: {
      hermes: "Àyè tirẹ̀ nínú Hermes",
      plugin: "Ìsopọ̀ láàárín Hermes àti Helpovi",
      start: "Ibi ìpamọ́ dátà rẹ̀ àti ìbẹ̀rẹ̀ àkọ́kọ́",
    },
    createFailed: "A kò mọ̀ bóyá ibi iṣẹ́ tuntun náà ti wà. Wo àtòjọ náà kí o tó tún gbìyànjú.",
    open: "Ṣí i",
    openNamed: "Ṣí {{name}}",
    openFailed: "Ibi iṣẹ́ yìí kò ṣí. Tún gbìyànjú.",
    unavailable: "Kò ṣeé ṣí báyìí. Tún àtòjọ náà ṣí láti yẹ̀ ẹ́ wò.",
  },
  machines: {
    title: "Àwọn kọ̀ǹpútà Hermes",
    primary: "Sáfà yìí",
    unnamed: "Kọ̀ǹpútà {{id}}",
    add: "So kọ̀ǹpútà mìíràn pọ̀",
    empty: "Kò tíì sí kọ̀ǹpútà tí a so pọ̀.",
    refresh: "Tún àtòjọ kọ̀ǹpútà ṣí",
    loadFailed: "Àwọn kọ̀ǹpútà tí a so mọ́ ibi iṣẹ́ yìí kò ṣí.",
    state: {
      online: "Ó wà lórí ayélujára",
      pending: "Àyẹ̀wò kò tíì parí",
      offline: "Kò sí lórí ayélujára",
      paused: "Ó dúró ná",
      unpaired: "Ó yẹ kí o so ó pọ̀",
    },
    pending: "Iṣẹ́ dúró ná títí Helpovi á fi yẹ òfin ibi iṣẹ́, ìṣúná, plugin àti àyè sí fáìlì wò.",
    paused: "Tún un so pọ̀ kí kọ̀ǹpútà yìí lè tún dé ibi iṣẹ́ náà.",
    unpaired: "Ṣẹ̀dá kóòdù ìsopọ̀ tuntun láti tún kọ̀ǹpútà yìí so pọ̀.",
    address: "Àdírẹ́sì kọ̀ǹpútà",
    version: "Ẹ̀yà Hermes",
    identity: "ID Hermes tó wà lórí rẹ̀",
    seen: "Ìgbà tó so pọ̀ kẹ́yìn",
    never: "Kò tíì so pọ̀ rí",
    capabilities: "Ohun tó ní òun lè ṣe",
    pluginFailed: "Plugin Helpovi kò ṣeé yẹ̀ wò.",
    noModules: "Kò sí module",
    roster: "Àtòjọ Bot",
    busyInput: "Àtẹ̀jíṣẹ́ nígbà tí Bot ń ṣiṣẹ́",
    none: "Kò sọ ìkankan",
    name: "Orúkọ kọ̀ǹpútà",
    invalid:
      "Kọ orúkọ tó ní lẹ́tà 1 sí 64. Lẹ́tà, nọ́ńbà, àyè, àmì ìdánudúró, _, - àti ( ) nìkan ló lè wà nínú rẹ̀.",
    create: "Gba kóòdù ìsopọ̀",
    pairHelp:
      "Bẹ̀rẹ̀ ìfisórí-ẹ̀rọ áàpù alábàárìn lórí kọ̀ǹpútà kejì. Kọ àdírẹ́sì HTTPS ibi iṣẹ́ rẹ àti kóòdù ìgbà kan yìí síbẹ̀.",
    expires: "Kóòdù yìí ń ṣiṣẹ́ títí di {{time}}, á sì pòórá tí o bá pa fèrèsé yìí dé.",
    expired: "Àkókò kóòdù náà ti kọjá. Pa fèrèsé yìí dé, kí o sì gba kóòdù tuntun.",
    pairFailed: "Kóòdù kò wá. Wo àtòjọ kọ̀ǹpútà kí o tó tún gbìyànjú.",
    rename: "Yí orúkọ padà",
    save: "Fi orúkọ pamọ́",
    test: "Dán ìsopọ̀ wò",
    testing: "Ń dán ìsopọ̀ wò…",
    testOk: "Kọ̀ǹpútà náà dáhùn.",
    testFailed: "Kò dáhùn. Rí i dájú pé áàpù alábàárìn ń ṣiṣẹ́, kí o sì tún gbìyànjú.",
    disconnect: "Dá ìsopọ̀ dúró ná",
    reconnect: "Tún so pọ̀",
    rotate: "Pààrọ̀ kọ́kọ́rọ́ ìsopọ̀",
    recoveryId: "ID kọ̀ǹpútà fún ìmúpadà láti inú ẹ̀dà ìpamọ́",
    rotateWarning:
      "Kọ́kọ́rọ́ tó wà báyìí kò ní ṣiṣẹ́ mọ́ ní kété tí o bá ṣẹ̀dá kóòdù. O gbọ́dọ̀ tún fi kóòdù náà so kọ̀ǹpútà yìí pọ̀ kó tó lè padà.",
    revoke: "Gba àyè rẹ̀ kúrò",
    revokeWarning:
      "Kọ̀ǹpútà náà kò ní lè dé ibi iṣẹ́ yìí mọ́ láé. Kò ní ṣeé dá padà. Dátà tó wà lórí rẹ̀ máa wà níbẹ̀.",
    saving: "Ń fi àyípadà pamọ́…",
    failed: "A kò mọ̀ bóyá àyípadà náà ti wọlé. Tún àtòjọ kọ̀ǹpútà ṣí kí o tó tún gbìyànjú.",
  },
  maintenanceRisk:
    "Àtúnṣe yìí lè dá iṣẹ́ dúró lórí {{names}} pẹ̀lú. Tún kọ̀ǹpútà tí kò sí lórí ayélujára so pọ̀, kí o sì ṣe ìmúdójúìwọ̀n tàbí àtúnṣe náà pa pọ̀ lórí àwọn kọ̀ǹpútà tó jọ ń lo Hermes kan.",
  unknownMachine: "kọ̀ǹpútà tí a kò dá mọ̀",
  updates: {
    title: "Ìmúdójúìwọ̀n Helpovi",
    notSetUp: "Kò sí ìṣètò fún ẹ̀yà yìí láti máa mú ara rẹ̀ dójú ìwọ̀n. Kì í wá ẹ̀yà tuntun fúnra rẹ̀.",
    neverChecked: "Kò tíì sí àyẹ̀wò",
    checked: "Ó ti dójú ìwọ̀n. Àyẹ̀wò tó kẹ́yìn: {{time}}.",
    checkedWaiting: "Àyẹ̀wò tó kẹ́yìn: {{time}}",
    check: "Ṣàyẹ̀wò báyìí",
    checking: "Ń ṣàyẹ̀wò…",
    checkFailed: "Àyẹ̀wò náà kùnà. Tún gbìyànjú.",
    loadFailed: "Ìmúdójúìwọ̀n Helpovi kò ṣí.",
    problem: {
      unreachable:
        "Àyẹ̀wò tó kẹ́yìn kò rí ìdáhùn gbà. Helpovi máa tún gbìyànjú láàárín nǹkan bíi wákàtí kan.",
      refused:
        "Àyẹ̀wò tó kẹ́yìn rí ohun kan tí kò ní ìbuwọ́lù àwọn tó ṣe Helpovi. Helpovi kò lò ó, ẹ̀yà yìí sì ń ṣiṣẹ́ lọ.",
      tooNew:
        "Ẹ̀yà tuntun kan wà tí èyí kò lè kà. Lo àṣẹ helpovi update lórí sáfà, tàbí fi áàpù kọ̀ǹpútà tó tuntun jù sórí ẹ̀rọ.",
      older: "Ẹ̀yà tí àyẹ̀wò tó kẹ́yìn rí ti pẹ́ ju èyí tí Helpovi ti rí tẹ́lẹ̀ lọ. Helpovi kò lò ó.",
    },
    quiet: {
      unreached:
        "Ó ti tó ọ̀sẹ̀ 2 tí Helpovi kò ti lè dé àdírẹ́sì ìmúdójúìwọ̀n rẹ̀, nítorí náà ó lè má tíì gba ìmúdójúìwọ̀n ààbò kan. Yẹ ìsopọ̀ ayélujára sáfà wò.",
      old: "Ó ti tó oṣù mélòó kan tí Helpovi kò ti rí ohun tuntun. Tí o bá mọ̀ pé ẹ̀yà tó tuntun ju èyí lọ wà, ó lè jẹ́ pé sáfà yìí kò lè dé ibi tó wà.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Ìmúdójúìwọ̀n ààbò kánjúkánjú",
      security: "Ìmúdójúìwọ̀n ààbò",
      ordinary: "Ẹ̀yà tuntun",
    },
    when: "Ó máa wọ ẹ̀rọ fúnra rẹ̀ lẹ́yìn {{from}}, tí àwọn Bot rẹ bá ti parí ohun tí wọ́n ń ṣe. Kò ní pẹ́ ju {{latest}} lọ.",
    whenQuiet:
      "Ó máa wọ ẹ̀rọ fúnra rẹ̀ lẹ́yìn {{from}}, tí ẹnikẹ́ni kò bá lo Helpovi, tí àwọn Bot rẹ sì ti parí ohun tí wọ́n ń ṣe. Kò ní pẹ́ ju {{latest}} lọ.",
    postponed:
      "Ó ti sún síwájú di {{from}}. Lẹ́yìn náà, á wọ ẹ̀rọ fúnra rẹ̀. Kò ní pẹ́ ju {{latest}} lọ.",
    hold: {
      hermes:
        "Ó nílò Hermes {{hermes}} tàbí èyí tó tuntun ju bẹ́ẹ̀ lọ. Kọ́kọ́ mú Hermes dójú ìwọ̀n nísàlẹ̀ yìí. Ìmúdójúìwọ̀n Hermes kò ṣeé dá padà, nítorí náà Helpovi kì í ṣe é fúnra rẹ̀.",
      shared:
        "Helpovi mìíràn lórí kọ̀ǹpútà yìí ń lo Hermes kan náà, nítorí náà kò ní wọ ẹ̀rọ fúnra rẹ̀. Yan àkókò tó dára, kí o sì fi í sórí ẹ̀rọ níbí.",
      off: "Ìmúdójúìwọ̀n tó ń wọ ẹ̀rọ fúnra rẹ̀ wà ní pípa, nítorí náà èyí ń dúró dè ọ́.",
      takenBack: "Ẹnì kan ti padà sí ẹ̀yà tó ṣáájú rẹ̀, nítorí náà kò ní wọ ẹ̀rọ fúnra rẹ̀.",
      failed: "Ó ti kùnà ní ìgbà mélòó kan, nítorí náà kò ní tún gbìyànjú fúnra rẹ̀.",
    },
    way: {
      container:
        "Inú Docker image ni Helpovi yìí ti ń ṣiṣẹ́. Kí o tó mú un dójú ìwọ̀n, ṣe ẹ̀dà ìpamọ́, kí o sì gbà á sílẹ̀ tàbí ṣàdàkọ rẹ̀ sí ibi ìpamọ́ S3. Lẹ́yìn náà, mú image náà dójú ìwọ̀n níbi tí o gbé e sí.",
      noService:
        "Sáfà yìí kò ní ètò abẹ́lẹ̀, nítorí náà kò lè tún ara rẹ̀ bẹ̀rẹ̀. Láti gba ẹ̀yà tuntun, lo àṣẹ helpovi update lórí sáfà.",
      development: "Ẹ̀dà tí àwọn olùgbéejáde ń lò ni èyí. Kóòdù rẹ̀ ló ń mú ẹ̀yà tuntun wá.",
      workspace:
        "Ibi iṣẹ́ àkọ́kọ́ lórí sáfà yìí ló ń bójú tó ìmúdójúìwọ̀n fún gbogbo wọn. Ṣí ààtò ibẹ̀ láti rí i.",
    },
    backUpFirst: "Lọ sí Ẹ̀dà ìpamọ́",
    notes: "Ohun tó máa yí padà",
    install: "Fi sórí ẹ̀rọ báyìí",
    postpone: "Sún un síwájú ọjọ́ kan",
    installHint:
      "Helpovi kò ní sí fún ìṣẹ́jú 1 sí 2 nígbà tó bá ń wọ ẹ̀rọ. Àwọn Bot rẹ á máa bá iṣẹ́ wọn lọ.",
    failedAction: "Kò ṣeé ṣe. Ojú ìwé yìí ti fi bí nǹkan ṣe wà báyìí hàn.",
    running: {
      starting: "Ń fi Helpovi {{version}} sórí ẹ̀rọ. Ń múra sílẹ̀…",
      downloading: "Ń fi Helpovi {{version}} sórí ẹ̀rọ. Ń gbà á sílẹ̀…",
      checking: "Ń fi Helpovi {{version}} sórí ẹ̀rọ. Ń yẹ ohun tó gbà sílẹ̀ wò…",
      installing: "Ń fi Helpovi {{version}} sórí ẹ̀rọ. Helpovi kò ní sí fún ìṣẹ́jú 1 sí 2…",
    },
    lastDone: "Helpovi {{version}} ti wọ ẹ̀rọ ({{time}}).",
    lastFailed: "Helpovi {{version}} kò wọ ẹ̀rọ ({{time}}). {{why}}",
    why: {
      busy: "Ìṣẹ̀dá ẹ̀dà ìpamọ́ tàbí àyípadà mìíràn ń lọ lọ́wọ́ nígbà náà. Helpovi máa tún gbìyànjú.",
      download: "Helpovi kò gbà á sílẹ̀ tán.",
      refused: "Ohun tó gbà sílẹ̀ kì í ṣe ẹ̀yà tó ní ìbuwọ́lù, nítorí náà kò lò ó.",
      hermes: "Hermes tó wà níbẹ̀ ti pẹ́ ju èyí tó nílò lọ.",
      update: "Ẹ̀yà tó ṣáájú ṣì ń ṣiṣẹ́.",
      interrupted: "Ó dúró kó tó parí, ẹ̀yà tó ṣáájú sì ń ṣiṣẹ́ lọ.",
    },
    automatic: "Jẹ́ kí ìmúdójúìwọ̀n máa wọ ẹ̀rọ fúnra rẹ̀",
    automaticHint:
      "Helpovi máa ń múra ẹ̀yà tuntun sílẹ̀ lábẹ́lẹ̀, á sì bọ́ sórí rẹ̀ nígbà tí ẹnikẹ́ni kò bá lò ó. Wàá gba àtẹ̀jíṣẹ́ ṣáájú àti lẹ́yìn ìmúdójúìwọ̀n ààbò.",
    automaticFailed: "Èyí kò yí padà. Tún gbìyànjú.",
    tell: {
      willTitle: "Helpovi {{version}} yanjú ìṣòro ààbò kan",
      willBody:
        "Ó máa wọ ẹ̀rọ fúnra rẹ̀ lẹ́yìn {{from}}, tí àwọn Bot rẹ bá ti parí ohun tí wọ́n ń ṣe. Kò ní pẹ́ ju {{latest}} lọ. O lè sún un síwájú ní Ààtò > Sáfà.\n\n{{notes}}",
      newTitle: "Helpovi {{version}} ti jáde",
      newBody: "Fi í sórí ẹ̀rọ ní Ààtò > Sáfà nígbà tó bá rọ̀ ọ́ lọ́rùn.\n\n{{notes}}",
      needsTitle: "Helpovi {{version}} yanjú ìṣòro ààbò kan, ó sì ń dúró dè ọ́",
      needs: {
        hermes:
          "Ó nílò Hermes {{hermes}} tàbí èyí tó tuntun ju bẹ́ẹ̀ lọ. Ìmúdójúìwọ̀n Hermes kò ṣeé dá padà. Ní Ààtò > Sáfà, kọ́kọ́ mú Hermes dójú ìwọ̀n, lẹ́yìn náà fi Helpovi sórí ẹ̀rọ.",
        shared:
          "Helpovi mìíràn lórí kọ̀ǹpútà yìí ń lo Hermes kan náà, nítorí náà kò ní wọ ẹ̀rọ fúnra rẹ̀. Yan àkókò tó dára, kí o sì fi í sórí ẹ̀rọ ní Ààtò > Sáfà.",
        off: "Ìmúdójúìwọ̀n tó ń wọ ẹ̀rọ fúnra rẹ̀ wà ní pípa. Fi èyí sórí ẹ̀rọ ní Ààtò > Sáfà.",
        container:
          "Inú Docker image ni Helpovi yìí ti ń ṣiṣẹ́. Kọ́kọ́ ṣe ẹ̀dà ìpamọ́ ní Ààtò > Ẹ̀dà ìpamọ́, kí o sì gbà á sílẹ̀. Lẹ́yìn náà, mú image náà dójú ìwọ̀n níbi tí o gbé e sí.",
        noService: "Lo àṣẹ helpovi update lórí sáfà láti fi í sórí ẹ̀rọ.",
      },
      doneTitle: "Helpovi {{version}} ti wọ ẹ̀rọ",
      doneBody: "Ó ti rọ́pò ẹ̀yà {{from}}. Gbogbo nǹkan ti tún ń ṣiṣẹ́.",
      failedTitle: "Helpovi {{version}} kò wọ ẹ̀rọ",
      failedBody:
        "Ẹ̀yà {{from}} ṣì ń ṣiṣẹ́, Helpovi kò sì ní tún gbìyànjú fúnra rẹ̀. Wo ohun tó ṣẹlẹ̀ ní Ààtò > Sáfà.",
      failedAgain:
        "Ẹ̀yà {{from}} ṣì ń ṣiṣẹ́. Helpovi máa tún gbìyànjú fúnra rẹ̀. Wo ohun tó ṣẹlẹ̀ ní Ààtò > Sáfà.",
      quietTitle: "Helpovi lè má máa rí ìmúdójúìwọ̀n gbà",
      quietBody:
        "Ó ti pẹ́ tí sáfà yìí ti rí ìkéde ìmúdójúìwọ̀n tuntun kẹ́yìn. Ìdí rẹ̀ wà ní Ààtò > Sáfà.",
    },
  },
  hermesCheck: {
    works: "A ti yẹ̀ ẹ́ wò: àtẹ̀jíṣẹ́ àti iṣẹ́ déédéé ń ṣiṣẹ́",
    chats: "A ti yẹ̀ ẹ́ wò: iṣẹ́ déédéé ń ṣiṣẹ́, àtẹ̀jíṣẹ́ kò ṣiṣẹ́",
    routines: "A ti yẹ̀ ẹ́ wò: àtẹ̀jíṣẹ́ ń ṣiṣẹ́, iṣẹ́ déédéé kò ṣiṣẹ́",
    chatsAndRoutines: "A ti yẹ̀ ẹ́ wò: àtẹ̀jíṣẹ́ àti iṣẹ́ déédéé kò ṣiṣẹ́",
    waiting: "A máa dán àtẹ̀jíṣẹ́ kan àti iṣẹ́ déédéé kan wò láìpẹ́",
    running: "Ń dán àtẹ̀jíṣẹ́ kan àti iṣẹ́ déédéé kan wò…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}, ìgbà tí a yẹ̀ ẹ́ wò: {{when}}",
    messageSaid: "Ohun tí Hermes sọ nípa àtẹ̀jíṣẹ́ náà: {{reason}}",
    routineSaid: "Ohun tí Hermes sọ nípa iṣẹ́ déédéé náà: {{reason}}",
    next: "Iṣẹ́ tí èyí dá dúró ń dúró. O lè tún yẹ̀ ẹ́ wò nínú Fún ọ.",
    cost: "Lẹ́yìn ìmúdójúìwọ̀n Hermes kọ̀ọ̀kan, Bot gbòógì rẹ máa ń gba àtẹ̀jíṣẹ́ kúkúrú kan, á sì ṣiṣẹ́ iṣẹ́ déédéé kan tí kò fi ohunkóhun ránṣẹ́. Ọ̀kọ̀ọ̀kan ń gba ìdáhùn kékeré kan.",
  },
  hermesUpdate: {
    start: "Mú dójú ìwọ̀n",
    startUntested: "Síbẹ̀, mú un dójú ìwọ̀n",
    untested: "Hermes {{version}} ti jáde, a kò tíì dán an wò pẹ̀lú Helpovi yìí",
    untestedAny: "Hermes tuntun ti jáde, a kò tíì dán an wò pẹ̀lú Helpovi yìí",
    untestedHint:
      "Ìmúdójúìwọ̀n Helpovi máa mú ẹ̀yà tí a ti dán wò wá. Tí o bá mú Hermes dójú ìwọ̀n báyìí, àwọn apá kan nínú Helpovi lè má ṣiṣẹ́ mọ́, Helpovi kò sì lè dá Hermes padà sí ẹ̀yà àtijọ́.",
    ahead: "Hermes {{version}} tuntun ju èyí tí a fi dán Helpovi yìí wò lọ",
    aheadFine:
      "Gbogbo ohun tí Helpovi ń lò ṣì wà níbẹ̀. Tí Hermes bá ń ṣe nǹkan lọ́nà mìíràn, kò ní hàn níbí.",
    aheadUnknown: "Helpovi kò lè mọ̀ bóyá gbogbo ohun tó ń lò ṣì wà níbẹ̀.",
    aheadAffected:
      "Àwọn apá yìí lè má ṣiṣẹ́ títí o fi máa mú Helpovi dójú ìwọ̀n: {{parts}}. Hermes kò ní ohun kan tí wọ́n ń lò mọ́.",
    part: {
      connection: "ìsopọ̀ pẹ̀lú Hermes",
      plugin: "plugin Helpovi nínú Hermes",
      chat: "ìtàkùrọ̀sọ",
      bots: "àwọn Bot",
      groups: "ẹgbẹ́",
      models: "módẹ́lì àti àkáǹtì",
      connections: "ìsopọ̀",
      passwords: "ọ̀rọ̀ aṣínà àti kọ́kọ́rọ́",
      abilities: "agbára",
      tasks: "iṣẹ́",
      routines: "iṣẹ́ déédéé",
      memory: "ìrántí",
      files: "fáìlì",
      messaging: "áàpù ìfọ̀rọ̀ránṣẹ́",
      computer: "kọ̀ǹpútà àwọn Bot",
      voice: "ohùn",
      apps: "áàpù",
      settings: "ààtò sáfà",
    },
    starting: "Ìmúdójúìwọ̀n ń bẹ̀rẹ̀…",
    waiting: "Ń dúró kí {{names}} parí iṣẹ́ wọn. Hermes kò ní yí ohunkóhun padà títí dìgbà náà.",
    waitingAnyone:
      "Ń dúró kí iṣẹ́ tó ń lọ lọ́wọ́ parí. Hermes kò ní yí ohunkóhun padà títí dìgbà náà.",
    waitLeft_other:
      "Tí iṣẹ́ náà bá ju ìṣẹ́jú {{count}} lọ, ìmúdójúìwọ̀n máa dúró láìyí ohunkóhun padà.",
    stopWork: "Dá iṣẹ́ wọn dúró, kí o mú un dójú ìwọ̀n báyìí",
    cancel: "Fagi lé ìmúdójúìwọ̀n",
    cancelling: "Ń fagi lé ìmúdójúìwọ̀n…",
    updating: "Ń mú Hermes dójú ìwọ̀n…",
    fitting: "Hermes ti dójú ìwọ̀n. Helpovi ń múra láti lò ó…",
    steps: "Ìgbésẹ̀ Hermes",
    passed: "Àṣàyàn yẹn kò sí mọ́.",
    restarting: "Hermes tuntun ti wọlé. Helpovi ń tún bẹ̀rẹ̀ kó lè lò ó…",
    restartingVersion: "Hermes {{version}} ti wọlé. Helpovi ń tún bẹ̀rẹ̀ kó lè lò ó…",
    done: "Hermes tuntun ti ṣe tán, àwọn Bot rẹ sì ti padà.",
    doneVersion: "Hermes {{version}} ti ṣe tán, àwọn Bot rẹ sì ti padà.",
    note: "Hermes fi ohun kan sílẹ̀ fún ọ láti ṣe:",
    notReached:
      "Hermes ti dójú ìwọ̀n, àmọ́ Helpovi kò tíì lè kàn sí i. Tún ìsopọ̀ ṣe láti mú un padà.",
    failed: "Ìmúdójúìwọ̀n náà kò parí. Tí Bot kan kò bá dáhùn, tún ìsopọ̀ ṣe.",
    refused: "Hermes kò bẹ̀rẹ̀ ìmúdójúìwọ̀n náà.",
    lost: "Helpovi kò mọ ibi tí ìmúdójúìwọ̀n náà dé mọ́. Tún wò ó láìpẹ́, kí o sì tún ìsopọ̀ ṣe tí Bot kan kò bá dáhùn.",
    cancelled: "A ti fagi lé ìmúdójúìwọ̀n náà. Kò sí ohun tó yí padà.",
    notInstalled:
      "Helpovi kò lè mú Hermes dójú ìwọ̀n lórí sáfà yìí. Ṣe é níbi tí o ti fi í sórí ẹ̀rọ.",
    elsewhere:
      "Ohun tó ń gbé Hermes yìí ṣiṣẹ́, bíi container image rẹ̀, ni a fi ń mú un dójú ìwọ̀n, kì í ṣe láti ibí.",
    hermesSays: "Ohun tí Hermes sọ",
  },
  whatsNew: {
    title: "Ohun tuntun",
    heading: "Ohun tuntun nínú Helpovi {{version}}",
    intro: "Helpovi ti dójú ìwọ̀n. Ohun tó mú wá nìyí.",
    row: "Ohun tuntun",
    rowHint: "Ohun tí ẹ̀yà Helpovi yìí mú wá",
    done: "Ó yé mi",
    open: "Ṣí i",
    notes: {
      restingFaces: {
        title: "Iṣẹ́ dín kù fún fóònù rẹ",
        body: "Ojú Bot máa ń sinmi báyìí nígbà tí ohunkóhun kò bá ń ṣẹlẹ̀, nítorí náà áàpù fóònù ń ṣiṣẹ́ díẹ̀ nígbà tí ìjíròrò bá ṣí sílẹ̀.",
      },
      appLockTime: {
        title: "Yan ìgbà tí áàpù fóònù máa ń tì",
        body: "Nígbà tí títì áàpù bá wà ní títàn, wíwo áàpù mìíràn fún ìgbà díẹ̀ kò ní béèrè ẹni tí o jẹ́ mọ́. Ìwọ lo máa yan bí o ṣe lè pẹ́ tó níta.",
      },
      accessAtHome: {
        title: "Yíyí ìwọlé láti òkèèrè padà ti ní ààbò sí i",
        body: "Orí kọ̀ǹpútà tí Helpovi ti ń ṣiṣẹ́ nìkan ló ti ń yí padà báyìí, kí ẹnikẹ́ni má baà ṣèèṣì gé fóònù ara rẹ̀ kúrò.",
      },
      quietUpdates: {
        title: "Ìmúdójúìwọ̀n ń wọ ẹ̀rọ fúnra rẹ̀",
        body: "Ẹ̀yà tuntun máa ń wọ ẹ̀rọ báyìí nígbà tí ẹnikẹ́ni kò lo Helpovi, tí Bot kankan kò sì ṣiṣẹ́. Kò sí ohun tí o nílò láti ṣe. Olùdarí kan lè pa èyí.",
      },
      worksLocally: {
        title: "Kò sí ìdádúró lórí kọ̀ǹpútà Helpovi",
        body: "Áàpù kọ̀ǹpútà tó wà níbẹ̀ kò nílò ìsopọ̀ ìta mọ́. Nínú aṣàwákiri ibẹ̀, o lè fi ìtẹ̀ kan ṣoṣo ṣí ojú ìwé kan náà láìlo ìsopọ̀ náà.",
      },
      everyDevice: {
        title: "Ìfitónilétí ń dé gbogbo ẹ̀rọ rẹ",
        body: "Fóònù, aṣàwákiri àti áàpù kọ̀ǹpútà rẹ ń gbọ́ ìròyìn kan náà pọ̀ báyìí. Èyí tí kò bá dé, Helpovi máa tún un fi ránṣẹ́.",
      },
      findSettings: {
        title: "Wá ààtò èyíkéyìí",
        body: "Ààtò ti wà ní ìsọ̀rí mẹ́ta. Àwárí tó wà lókè wọn máa ṣí èyí tí o ń wá, ní ibi tó wà gan-an.",
      },
      keptForms: {
        title: "Ohun tí o bẹ̀rẹ̀ sí í kọ kì í sọnù",
        body: "Tí o bá pa iṣẹ́ tuntun, iṣẹ́ déédéé tàbí èrò dé láìtíì parí, wàá bá a níbẹ̀ tí o bá padà, tí áàpù náà bá ṣì wà ní ṣíṣí.",
      },
      openSource: {
        title: "Helpovi ti di open source",
        body: "Ìwé àṣẹ rẹ̀ ti di Apache 2.0, nítorí náà o lè lò ó, yí i padà, kí o sì pín in, fún okòwò rẹ pẹ̀lú.",
      },
      remoteBack: {
        title: "Ìwọlé láti òkèèrè ń padà fúnra rẹ̀",
        body: "Bí ìsopọ̀ tó ń ṣí Helpovi láti ibòmíràn bá dúró, yóò tún bẹ̀rẹ̀ fúnra rẹ̀. Àtúnṣe náà ń dá a padà.",
      },
      assistantsDoAll: {
        title: "Olùrànlọ́wọ́ AI rẹ lè ṣe gbogbo ohun tí o lè ṣe",
        body: "ChatGPT, Claude àti àwọn mìíràn tí o so pọ̀ ti mọ bí iṣẹ́ ṣe ń lọ níbí báyìí, wọ́n sì lè ṣe ohun tí o lè ṣe, títí kan fáìlì àti ààtò.",
      },
      loginsFile: {
        title: "Fi ọ̀pọ̀ àlàyé ìwọlé kún un lẹ́ẹ̀kan náà",
        body: "Kó ọ̀rọ̀ aṣínà rẹ jáde láti inú aṣàwákiri rẹ, kí o sì yan fáìlì náà ní ojú ìwé Ọ̀rọ̀ aṣínà Bot kan. Ìwọ lo máa yan àlàyé ìwọlé tí Bot náà máa gbà.",
      },
      fasterChat: {
        title: "Ìtàkùrọ̀sọ túbọ̀ yá",
        body: "Fi nọ́ńbà dáhùn ìbéèrè Bot, fi ọfà òkè mú àtẹ̀jíṣẹ́ rẹ àtijọ́ padà, kí o sì kọ “dúró” láti fòpin sí èsì.",
      },
      lastDay: {
        title: "Iṣẹ́ déédéé lè parí fúnra rẹ̀",
        body: "Yan ọjọ́ tó kẹ́yìn fún iṣẹ́ déédéé kan, á sì dúró lẹ́yìn ọjọ́ náà.",
      },
      safeReturn: {
        title: "Ẹ̀dà ìpamọ́ àtijọ́ ń ṣiṣẹ́, pípadà sẹ́yìn sì túbọ̀ láàbò",
        body: "Helpovi ti ń mú ẹ̀dà ìpamọ́ tí ẹ̀yà àtijọ́ ṣe padà báyìí. Tí o bá padà sí ẹ̀yà tó ṣáájú, ó tún lè mú dátà rẹ tó wà ní ìpamọ́ padà.",
      },
      updateReady: {
        title: "Ìmúdójúìwọ̀n ń múra sílẹ̀ lábẹ́lẹ̀",
        body: "Láti ìmúdójúìwọ̀n tó kàn lọ, Helpovi á máa gba ẹ̀yà tuntun sílẹ̀, á sì yẹ̀ ẹ́ wò kí o tó fi sórí ẹ̀rọ. Ìdúródè rẹ á wá dín kù.",
      },
      ownModel: {
        title: "Bot gbòógì rẹ kì í kúrò lórí módẹ́lì rẹ̀",
        body: "Tí o bá yan módẹ́lì fún Bot gbòógì rẹ, orí rẹ̀ ló máa wà, kódà tí o bá yí módẹ́lì àtilẹ̀wá àwọn Bot yòókù padà.",
      },
      saferConnections: {
        title: "A ti dí àlébù ààbò kan",
        body: "Ẹnì kan lórí ayélujára ì bá ti lè dá iṣẹ́ Helpovi dúró. Ẹ̀yà yìí dí àlébù náà, o kò sì nílò láti ṣe ohunkóhun.",
      },
      oneYes: {
        title: "Bẹ́ẹ̀ ni kan fún gbogbo iṣẹ́",
        body: "Pẹ̀lú àyè kíkún fún ibi iṣẹ́, àwọn Bot ń fi àtẹ̀jíṣẹ́ ránṣẹ́, ń yí àkọsílẹ̀ padà, wọ́n sì ń rà nǹkan láàárín ààlà rẹ láìbéèrè mọ́. O máa fúnni ní i lẹ́ẹ̀kan ní Ìlànà ìṣàkóso.",
      },
      findsAndSettles: {
        title: "Bot gbòógì rẹ ń bójú tó ohun tó rí",
        body: "Pẹ̀lú àyè kíkún, ó ń wo àwọn àkáǹtì rẹ tó so pọ̀ ní ìgbà mẹ́ta lójúmọ́, ó ń yanjú ohun tó yẹ ní ṣíṣe, ó sì ń sọ fún ọ nínú ìtàkùrọ̀sọ rẹ.",
      },
      untilDone: {
        title: "Bot ń bá a lọ títí iṣẹ́ á fi parí",
        body: "Nínú iṣẹ́ tó ní ìgbésẹ̀ púpọ̀, Bot máa ń bá a lọ fúnra rẹ̀ títí gbogbo rẹ̀ á fi parí. O kò nílò láti kọ “tẹ̀síwájú” mọ́.",
      },
      wholeLists: {
        title: "Àtòjọ gígùn lẹ́ẹ̀kan ṣoṣo",
        body: "Bot lè dáhùn, yí padà tàbí kọ ohun kan fún gbogbo ìlà àtòjọ gígùn, kì í sì í ṣe ìlà kankan lẹ́ẹ̀mejì.",
      },
      outsideAssistants: {
        title: "Lo Helpovi láti inú ChatGPT tàbí Claude",
        body: "So olùrànlọ́wọ́ AI tí o ti ń lò pọ̀. Ó ń ṣiṣẹ́ níbí pẹ̀lú ẹ̀tọ́ rẹ, o sì lè já ìsopọ̀ rẹ̀ nígbàkígbà.",
      },
      freshChat: {
        title: "Bẹ̀rẹ̀ ìtàkùrọ̀sọ lákọ̀tun",
        body: "Kọ /new láti fi àwọn àtẹ̀jíṣẹ́ àtijọ́ sílẹ̀ sẹ́yìn. O ṣì lè kà wọ́n, Bot náà sì ṣì ní ìrántí, òfin àti ìmọ̀ iṣẹ́ rẹ̀.",
      },
      workspaceComputers: {
        title: "Bot ń ṣiṣẹ́ lórí àwọn kọ̀ǹpútà ibi iṣẹ́ nìkan",
        body: "Wọ́n ní ìlò kíkún lórí àwọn kọ̀ǹpútà tí Helpovi ń ṣiṣẹ́ lé, wọn kì í sì ṣiṣẹ́ lórí fóònù tàbí kọ̀ǹpútà tìrẹ rárá. Ìwọ ń lo àwọn yẹn láti kọ̀wé àti láti rí àbájáde.",
      },
      mainBotEquips: {
        title: "Bot gbòógì rẹ ń pèsè irinṣẹ́ fún àwọn Bot yòókù",
        body: "Ó ń fún wọn ní irinṣẹ́ àti ìyọ̀ǹda tí iṣẹ́ wọn nílò láìbéèrè lọ́wọ́ rẹ, á sì sọ fún ọ lẹ́yìn náà. Láti pinnu fúnra rẹ, dín ipele Bot gbòógì kù lórí ojú ìwé rẹ̀.",
      },
      botPlugins: {
        title: "Wá plugin fún àwọn Bot rẹ",
        body: "Wo irinṣẹ́ tuntun lórí ojú ìwé kan, kí o sì fún gbogbo Bot tàbí àwọn tí o yàn nìkan.",
      },
      routineSkill: {
        title: "Iṣẹ́ déédéé ń tẹ̀lé ìgbésẹ̀ tí a kọ",
        body: "Bot lè kọ bí a ṣe ń ṣe iṣẹ́ tó ń tún ara rẹ̀ ṣe àti bí a ṣe ń yẹ̀ ẹ́ wò sílẹ̀. Ìgbà kọ̀ọ̀kan tó bá ṣiṣẹ́ ló ń tẹ̀lé e, a sì fi ń yẹ àbájáde wò.",
      },
      workAsApp: {
        title: "Áàpù fún iṣẹ́ tó ń bá a lọ",
        body: "Fún ìbéèrè ọjà, ọjà tàbí oníbàárà tó ń tẹ̀lé fún ọ̀pọ̀ ọ̀sẹ̀, Bot lè kọ́ áàpù tó ń tọ́jú ìtàn náà. Ní ìbẹ̀rẹ̀, ìwọ nìkan lo máa rí i.",
      },
      betterWay: {
        title: "Àwọn Bot ń mọ̀ tí wọ́n bá ń yí po lójú kan",
        body: "Nínú iṣẹ́ gígùn, Bot máa dúró láti bi ara rẹ̀ bóyá ọ̀nà tó dára jù wà.",
      },
      shorterRules: {
        title: "Àwọn òfin ń wà ní kúkurú",
        body: "Tí ìrántí bá wà ní títàn, Bot ìrántí máa ń sọ àwọn òfin àjọpín di kúkurú ní alẹ́. Àkọsílẹ̀ àyípadà ń tọ́jú gbogbo ọ̀rọ̀ ti tẹ́lẹ̀.",
      },
      newName: {
        title: "Novogent ti di Helpovi báyìí",
        body: "Orúkọ nìkan ló yí padà. Àwọn Bot, ìtàkùrọ̀sọ, fáìlì àti ààtò rẹ kò yí padà. Lórí fóònù, fi áàpù Helpovi sórí ẹ̀rọ kí o sì tún wọlé.",
      },
      botsAfterRestart: {
        title: "Àwọn Bot ń padà lẹ́yìn títún bẹ̀rẹ̀",
        body: "Títún kọ̀ǹpútà bẹ̀rẹ̀ tàbí mímú ètò rẹ̀ dójú ìwọ̀n lè mú kí gbogbo Bot má ṣeé kàn sí. Báyìí àwọn Bot rẹ ń wà ní sísopọ̀.",
      },
      nextStep: {
        title: "Àfojúsùn tó ń fà sẹ́yìn ń rí ìgbésẹ̀ tó kàn",
        body: "Bot tó ń jíhìn fún àfojúsùn náà á wá iṣẹ́ tó máa mú un tẹ̀síwájú, tàbí kó béèrè lọ́wọ́ rẹ. O lè gba àfojúsùn kan nígbàkígbà.",
      },
      secondLook: {
        title: "Iṣẹ́ pàtàkì ń gba àyẹ̀wò lẹ́ẹ̀kejì",
        body: "Bot mìíràn máa ń yẹ àwọn nọ́ńbà tí èèyàn ń ṣiṣẹ́ lé lórí àti ímeèlì tó ń kúrò ní ilé-iṣẹ́ wò kí iṣẹ́ náà tó parí. O lè yọ àyẹ̀wò náà kúrò lórí iṣẹ́ kan.",
      },
      leftToBot: {
        title: "Má ṣe dáhùn ìbéèrè kan náà léraléra mọ́",
        body: "Lẹ́yìn bẹ́ẹ̀ ni tààrà márùn-ún sí irú ìbéèrè kan náà, Fún ọ máa dábàá láti fi í sílẹ̀ fún Bot fún ọjọ́ 90.",
      },
      undoInChat: {
        title: "Dá àyípadà fáìlì padà nínú ìtàkùrọ̀sọ",
        body: "Dá padà wà lẹ́gbẹ̀ẹ́ èsì tó yí fáìlì tàbí ojú ìwé padà báyìí.",
      },
      asksLess: {
        title: "Wò ó bóyá àwọn Bot ń bi ọ́ ní ìbéèrè díẹ̀ sí i",
        body: "Ọ̀sẹ̀ sí ọ̀sẹ̀, wo iye ìbéèrè tí Bot kan béèrè àti iye iṣẹ́ rẹ̀ tí a dá padà.",
      },
      phoneCatchesUp: {
        title: "Áàpù fóònù ń ṣe púpọ̀ sí i",
        body: "Láti fóònù rẹ, ṣètò àkókò káàdì, bẹ̀rẹ̀ iṣẹ́ déédéé nípa ìṣẹ̀lẹ̀, ṣàkóso èèyàn, ímeèlì àti ìrántí, kí o sì kọ èrò rẹ lórí fáìlì.",
      },
      ownersRead: {
        title: "Àwọn olùdarí lè ka gbogbo ìtàkùrọ̀sọ",
        body: "Olùdarí lè ṣí ohun tí àwọn èèyàn ń kọ sí àwọn Bot àti nínú ẹgbẹ́, kó sì kà á nìkan. Àwọn ọmọ ẹgbẹ́ ṣì ń rí ìtàkùrọ̀sọ tiwọn àti èyí tí a pín pẹ̀lú wọn nìkan.",
      },
      quietTopics: {
        title: "Àkòrí tó dákẹ́ ń kó ara rẹ̀ sí àká",
        body: "Àkòrí tí ẹnikẹ́ni kò kọ̀wé sí fún ọjọ́ 30 máa lọ sí àká. Èyí tí o kàn mọ́ òkè àti èyí tó ní iṣẹ́ tó ṣì wà nílẹ̀ máa wà níbẹ̀. Kọ̀wé sínú èyí tó wà ní àká, á sì padà.",
      },
      botMail: {
        title: "Fi ímeèlì ránṣẹ́ sí Bot kan",
        body: "Olùdarí kan máa so àpótí ímeèlì mọ́ Bot ní ojú ìwé Bot náà. Lẹ́yìn náà, fi ohun tó yẹ kó ṣiṣẹ́ lé lórí ránṣẹ́ sí i. Jẹ́rìí sí àdírẹ́sì tí o fi ń kọ̀wé lẹ́ẹ̀kan.",
      },
      meetingNotes: {
        title: "Jẹ́ kí Bot kan kọ àkíyèsí nínú ìpè",
        body: "Rán Bot kan lọ sínú ìpè Google Meet láti ojú ìwé rẹ̀. Lẹ́yìn náà, o lè ka àkópọ̀ àti àwọn ìpinnu, kí o sì fi iṣẹ́ sórí pátákó.",
      },
      fileVersions: {
        title: "Padà sí fáìlì tó wà tẹ́lẹ̀",
        body: "Tí Bot bá tún fi fáìlì kan lé ọ lọ́wọ́, àwọn ẹ̀yà tó wà tẹ́lẹ̀ máa wà níbẹ̀. Ṣí fáìlì náà láti fi wọ́n wéra tàbí láti dá ọ̀kan padà.",
      },
      mailStyle: {
        title: "Bot lè kọ ímeèlì bí ìwọ ṣe ń kọ ọ́",
        body: "Yan ímeèlì tí o ti fi ránṣẹ́, àwọn Bot rẹ á sì kọ́ bí o ṣe ń kíni, bí o ṣe ń dáhùn àti bí o ṣe ń parí ọ̀rọ̀. Ìwọ lo máa pinnu èyí tí wọ́n máa tọ́jú.",
      },
      nameThings: {
        title: "Fi @ tọ́ka sí àkòrí, iṣẹ́ tàbí fáìlì",
        body: "Kọ @ nínú ìtàkùrọ̀sọ Bot kan, kí o sì yan ohun tí o ní lọ́kàn. Bot náà máa ka èyí gan-an.",
      },
      decideAlone: {
        title: "Yan ibi tí àwọn Bot lè dá pinnu dé",
        body: "Yan Pẹ̀lú ìtọ́sọ́nà, Déédéé tàbí Òmìnira fún gbogbo ilé-iṣẹ́, ikọ̀ kan tàbí Bot kan. Àtẹ̀jíṣẹ́ tí Bot tó wà ní Pẹ̀lú ìtọ́sọ́nà kọ sí àwọn ará ìta máa dúró dè ọ́ bí àkọpamọ́.",
      },
      sendsOutside: {
        title: "Àwọn Bot ti ń kọ̀wé sí àwọn ará ìta báyìí",
        body: "Tí ẹnì kan nínú ilé-iṣẹ́ bá wà lẹ́yìn iṣẹ́ náà, àtẹ̀jíṣẹ́ Bot máa lọ, á sì wọ àkọsílẹ̀ ní Ìpinnu. Iṣẹ́ tí àtẹ̀jíṣẹ́ láti ìta bẹ̀rẹ̀ ṣì ń dúró bí àkọpamọ́. Olùdarí lè dá gbogbo àtẹ̀jíṣẹ́ dúró ná ní Ìlànà ìṣàkóso.",
      },
      peopleRights: {
        title: "Fún àwọn èèyàn ní ohun tí wọ́n nílò gan-an",
        body: "Àwọn olùdarí lè dé ọ̀dọ̀ gbogbo Bot. A lè gba ọmọ ẹgbẹ́ láàyè láti ṣẹ̀dá Bot, lo fódà iṣẹ́, ṣètò ìṣúná tàbí pe èèyàn wá, ọ̀kọ̀ọ̀kan lọ́tọ̀ọ̀tọ̀.",
      },
      freshData: {
        title: "Dátà àtijọ́ kì í kọjá láìsí ẹni tó rí i mọ́",
        body: "Kọ dátà tí ilé-iṣẹ́ rẹ gbára lé, Bot tó ń tọ́jú rẹ̀ àti bó ṣe lè pẹ́ tó sílẹ̀. Tó bá ti pẹ́ jù, Bot náà máa gba iṣẹ́ láti mú un dójú ìwọ̀n.",
      },
      routineChecked: {
        title: "Bot kan lè yẹ àbájáde iṣẹ́ déédéé wò",
        body: "Yan Bot tó máa ka gbogbo àbájáde iṣẹ́ déédéé kan, tó sì máa béèrè àtúnṣe. Lẹ́yìn àtúnṣe 2, èèyàn ló máa pinnu. Iṣẹ́ déédéé tó bá kùnà máa lọ sọ́dọ̀ Bot tó wà lókè.",
      },
      signInCode: {
        title: "Kóòdù lẹ́yìn ọ̀rọ̀ aṣínà rẹ",
        body: "Fi áàpù ìjẹ́rìísí kún un ní Ìwọlé àti ààbò. Nígbà náà, tí o bá fi ọ̀rọ̀ aṣínà wọlé, á tún béèrè kóòdù rẹ̀.",
      },
      ownLayout: {
        title: "Ṣètò ìtàkùrọ̀sọ bí o ṣe fẹ́",
        body: "Bo mẹ́nù ẹ̀gbẹ́ méjèèjì mọ́lẹ̀, kan ìtàkùrọ̀sọ mọ́ òkè àtòjọ, kí o sì yan bí àtẹ̀jíṣẹ́ ṣe máa fẹ̀ tó. Àwọn ẹ̀rọ rẹ yòókù máa tẹ̀lé e.",
      },
      menuBarPanel: {
        title: "Àwọn Bot rẹ nínú mẹ́nù òkè Mac",
        body: "Àmì áàpù kọ̀ǹpútà nínú mẹ́nù òkè máa ń ṣí pánẹ́ẹ̀lì kan tó ní àwọn ibi iṣẹ́ rẹ, àwọn Bot wọn àti ìtàkùrọ̀sọ kíákíá.",
      },
      makingBot: {
        title: "Wo bí Bot tuntun ṣe ń múra sílẹ̀",
        body: "Bí Hermes ṣe ń ṣètò Bot tuntun, ojú ìwé rẹ̀ máa fi ìgbésẹ̀ kọ̀ọ̀kan hàn bó ṣe ń parí. O lè kúrò níbẹ̀, ìṣètò náà kò ní dúró.",
      },
      languageLook: {
        title: "Èdè àti ìrísí rẹ láti ìbẹ̀rẹ̀",
        body: "Ẹni tuntun máa kọ́kọ́ yan èdè àti ìrísí tó fẹ́ lórí ẹ̀rọ rẹ̀. Èdè ẹ̀rọ náà ló máa kọ́kọ́ wà níbẹ̀, tí kò bá sí, á jẹ́ Gẹ̀ẹ́sì.",
      },
      securityUpdates: {
        title: "Ìmúdójúìwọ̀n ààbò ń wọ ẹ̀rọ fúnra rẹ̀",
        body: "Helpovi ti ń fi ìmúdójúìwọ̀n ààbò rẹ̀ sórí ẹ̀rọ fúnra rẹ̀ báyìí, ó sì ń fi tó olùdarí létí. Níbi tí kò bá ti ṣeé ṣe, bíi nínú Docker, olùdarí máa rí ìfitónilétí tó sọ ohun tó yẹ kó ṣe. Olùdarí lè pa èyí ní Ààtò > Sáfà.",
      },
      botsCall: {
        title: "Àwọn Bot lè pè ọ́",
        body: "Bot lè pè ọ́ nínú Helpovi tí o bá ní kó pè ọ́ tàbí tí ohun pàtàkì bá ṣẹlẹ̀. Ìwọ lo máa yan Bot tó lè pè ọ́ àti ìgbà tó lè pè.",
      },
      setupInChat: {
        title: "Ṣe ìṣètò nípa bíbá Bot sọ̀rọ̀",
        body: "Bot gbòógì máa tọ́ olùdarí sọ́nà nínú ìtàkùrọ̀sọ jálẹ̀ ìṣètò náà. Tí olùdarí bá ti gbà, Bot náà á ṣe èyí tó pọ̀ jù fúnra rẹ̀.",
      },
      designedCards: {
        title: "Káàdì tó rẹwà sí i láti ọ̀dọ̀ àwọn Bot rẹ",
        body: "Báyìí, ohun tí Bot bá yà nínú èsì máa ń wà lórí káàdì tó ní àyè létí, pẹ̀lú fọ́ǹtì àti àmì tirẹ̀. Àwòṣe 15 tó ti wà nílẹ̀ ni àwọn Bot fi ń bẹ̀rẹ̀, wọ́n sì máa ń mọ̀ tí ọ̀rọ̀ bá ṣòro láti kà tàbí tó bá yọ kúrò lórí káàdì.",
      },
      cardsEverywhere: {
        title: "Káàdì tí Bot yà kì í dúró de ohunkóhun láti ìta",
        body: "Káàdì tí Bot bá yà kì í dúró de fọ́ǹtì tàbí ìrísí láti wẹ́ẹ̀bùsáìtì mìíràn mọ́. Ó tún ń hàn tí o bá ṣí Helpovi ní àdírẹ́sì tí kò ní https.",
      },
      repliesStay: {
        title: "Èsì ń dúró síbi tó wà",
        body: "Èsì kan, tàbí ojú ìwé tí o ṣí láti inú rẹ̀ sí gbogbo ojú ẹ̀rọ, kì í pa dé tàbí pòórá fún ìgbà díẹ̀ mọ́ nígbà tí èsì tó kàn láti ọ̀dọ̀ Bot bá bẹ̀rẹ̀ lẹ́sẹ̀kẹsẹ̀.",
      },
      onAMac: {
        title: "A ti dán an wò lórí Mac",
        body: "Helpovi ti ṣiṣẹ́ báyìí lórí Mac tó ní Apple silicon: áàpù kọ̀ǹpútà, sáfà tó ń ṣiṣẹ́ lábẹ́lẹ̀, ìmúdójúìwọ̀n rẹ̀ àti Cloudflare Tunnel.",
      },
      pullToRefresh: {
        title: "Fa ojú ìwé wálẹ̀ lórí fóònù láti tún un ṣí",
        body: "Nínú áàpù tí o fi sí ojú ẹ̀rọ àkọ́kọ́ fóònù, fa ojú ìwé wálẹ̀ láti òkè rẹ̀ kó lè tún ṣí pẹ̀lú ẹ̀yà tó tuntun jù.",
      },
      pagesAfterUpdate: {
        title: "Ojú ìwé ń ṣí lẹ́yìn ìmúdójúìwọ̀n",
        body: "Ojú ìwé tó ti ṣí sílẹ̀ kí ìmúdójúìwọ̀n tó wáyé máa ń gbé ẹ̀yà tuntun wá fúnra rẹ̀, dípò kó fi àṣìṣe hàn.",
      },
      memoryCap: {
        title: "Ìrántí ń bá módẹ́lì púpọ̀ sí i ṣiṣẹ́",
        body: "Ìrántí ti ń béèrè ìdáhùn lọ́wọ́ módẹ́lì kọ̀ọ̀kan ní ọ̀nà tí módẹ́lì náà mọ̀, nítorí náà àwọn módẹ́lì bíi DeepSeek náà lè fa ẹ̀kọ́ yọ láti inú ìtàkùrọ̀sọ.",
      },
      notePlaces: {
        title: "Ìfitónilétí ń ṣí ibi tó yẹ",
        body: "Ìfitónilétí èsì Bot máa ń ṣí ìtàkùrọ̀sọ síbi tí èsì náà wà, kódà nínú áàpù tí o fi sí ojú ẹ̀rọ àkọ́kọ́ fóònù. Ìbéèrè láti gba ìṣàkóso kọ̀ǹpútà náà máa ń ṣí ìbéèrè yẹn gan-an.",
      },
      memoryFormat: {
        title: "Ìrántí ń kẹ́kọ̀ọ́ pẹ̀lú módẹ́lì púpọ̀ sí i",
        body: "Tí módẹ́lì ìrántí kan kò bá gba irú ìdáhùn tí ìrántí béèrè, ó máa dáhùn lọ́nà tirẹ̀ báyìí, ìrántí á sì tọ́jú ohun tó kọ́ nínú ìtàkùrọ̀sọ.",
      },
      liveChat: {
        title: "Èsì tí o lè máa kà bí Bot ṣe ń kọ ọ́",
        body: "Èsì máa ń hàn bí Bot ṣe ń kọ ọ́, kódà lórí fóònù. Àtẹ̀jíṣẹ́ tí o bá ṣàtúnṣe máa ń hàn lẹ́sẹ̀kẹsẹ̀, o sì lè ṣàdàkọ ọ̀rọ̀ inú ìgbésẹ̀ Bot.",
      },
      pauseAll: {
        title: "Dá gbogbo wọn dúró ná",
        body: "Bọ́tìnì kan ló ń dá gbogbo Bot dúró ná: iṣẹ́ déédéé àti èsì tuntun á dúró títí ẹnì kan á fi ní kí wọ́n tẹ̀síwájú, iṣẹ́ tó ti ń lọ lọ́wọ́ á sì parí.",
      },
      forYou: {
        title: "“Fún ọ” ti di àtòjọ",
        body: "Gbogbo ohun tó ń dúró dè ọ́ wà nínú àtòjọ kan, tuntun ló wà lókè. Ọ̀kọ̀ọ̀kan ń ṣí lẹ́gbẹ̀ẹ́ rẹ̀, ibẹ̀ ni wàá ti dáhùn, o sì lè dá a padà.",
      },
      views: {
        title: "Ìwò fún dátà Bot",
        body: "Àwọn Bot lè tún ìwò tó wà ní ìpamọ́ lò láti fi àbájáde hàn nínú èsì wọn. Ṣí Ìwò láti rí àwọn ìwò ibi iṣẹ́ rẹ tàbí láti yọ wọ́n kúrò.",
      },
      calls: {
        title: "Ìpè tó ń gbọ́ ọ lójú ẹsẹ̀",
        body: "Ìpè ń gbọ́ ọ bí o ṣe ń sọ̀rọ̀, ó ń dáhùn ní èdè rẹ, ó sì ń bẹ̀rẹ̀ sí í sọ̀rọ̀ kí gbogbo ohùn rẹ̀ tó ṣe tán.",
      },
      planBudget: {
        title: "Ohun tó ṣẹ́ kù nínú ètò ìsanwó",
        body: "Tí Bot kan bá ń lo ètò ìsanwó, ojú ìwé Ìṣúná máa fi ohun tó ṣẹ́ kù nínú ètò náà hàn.",
      },
      restoreBackup: {
        title: "Mú ẹ̀dà ìpamọ́ padà nínú áàpù",
        body: "Ìwọ tàbí Bot kan lè fi ẹ̀dà ìpamọ́ mú ibi iṣẹ́ padà ní ojú ìwé Ẹ̀dà ìpamọ́.",
      },
      usageHistory: {
        title: "Ìtàn ìlò",
        body: "Iye tí àwọn Bot ná àti token tí wọ́n lò, fún olùpèsè, módẹ́lì àti Bot kọ̀ọ̀kan, láàárín ọjọ́ 7, 30 tàbí 90.",
      },
      pageLinks: {
        title: "Líǹkì sí ojú ìwé tó yẹ",
        body: "Tí Bot bá fi ààtò kan hàn ọ́, líǹkì rẹ̀ máa ṣí ojú ìwé náà nínú áàpù. Tó bá dá dúró, á hàn bí káàdì.",
      },
      reviews: {
        title: "Yẹ àṣàyàn Bot wò lọ́kọ̀ọ̀kan",
        body: "Fọwọ́ sí àṣàyàn kọ̀ọ̀kan tí Bot ní kí o yẹ̀ wò, kọ àyípadà tí o fẹ́, tàbí fò ó, kí o wá fi gbogbo rẹ̀ ránṣẹ́ pa pọ̀.",
      },
      tasksLine: {
        title: "Iṣẹ́ Bot tí kò tíì parí, lókè ìtàkùrọ̀sọ",
        body: "Ìlà kan lókè ibi tí o ti ń kọ̀wé ń fi ohun tó kù fún Bot láti ṣe hàn, o sì lè ṣí iṣẹ́ kọ̀ọ̀kan láti ibẹ̀.",
      },
      learning: {
        title: "Yan bí Bot á ṣe máa kẹ́kọ̀ọ́",
        body: "Ní ojú ìwé ìrántí Bot, o lè yan bóyá kó máa dá kẹ́kọ̀ọ́ tàbí kó má ṣe bẹ́ẹ̀, tàbí kó máa béèrè kó tó tọ́jú nǹkan.",
      },
      filePanel: {
        title: "Fáìlì ń ṣí lẹ́gbẹ̀ẹ́ ìtàkùrọ̀sọ",
        body: "Fáìlì tí Bot bá fún ọ máa ń ṣí ní pánẹ́ẹ̀lì ẹ̀gbẹ́, kí o lè kà á láìkúrò nínú ìtàkùrọ̀sọ.",
      },
    },
  },
  about: {
    title: "Nípa Helpovi",
    versionRow: "Ẹ̀yà",
    hermes: "Hermes",
    connection: "Ìsopọ̀",
    connected: "Ó ti so pọ̀",
    notConnected: "Kò so pọ̀",
    chats: "Ibi tí ìtàkùrọ̀sọ rẹ wà",
    chatsLine: "Nínú Hermes lórí sáfà yìí.",
    license: "Ìwé àṣẹ ìlò",
    licenseLine: "Apache License 2.0. Helpovi jẹ́ ọ̀fẹ́ àti orísun ṣíṣí, fún àwọn ilé-iṣẹ́ pẹ̀lú.",
    diagnostics: "Gba fáìlì àyẹ̀wò ìṣòro sílẹ̀",
    diagnosticsPreparing: "Ń ṣètò rẹ̀…",
    diagnosticsFooter:
      "Ẹ̀yà àti ààtò fún ẹni tó ń ràn ọ́ lọ́wọ́. Ó kàn máa sọ bóyá kọ́kọ́rọ́ kan wà tàbí kò sí ni, kò sì ní àtẹ̀jíṣẹ́, ìrántí tàbí fáìlì nínú. Kò sí ibi tí a ń fi í ránṣẹ́ sí.",
    diagnosticsFailed: "Fáìlì àyẹ̀wò ìṣòro náà kò ṣeé ṣètò. Tún gbìyànjú.",
  },
};
