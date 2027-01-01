import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "Seaded",
  loadError: "Serveriga ei saa praegu ühendust. Kontrolli, kas see töötab, ja proovi uuesti.",
  hermesOffline: "Hermesega ei saa praegu ühendust. Kontrolli, kas see töötab, ja proovi uuesti.",
  repair: {
    intro:
      "Parandamisel otsib Helpovi Hermese uuesti üles, uuendab selle lüüsi teenust ja kontrollib ühendust. Tööruumi andmed jäävad puutumata.",
    start: "Paranda ühendus",
    running: "Parandamine…",
    reason: "Hermese teade",
    done: "Parandatud. Helpovil on Hermesega jälle ühendus.",
    restarting: "Parandatud. Helpovi taaskäivitub, et seda kasutada…",
    notDone:
      "Helpovi ei saa Hermesega ikka veel ühendust. Põhjus on kirjas ülal, viimastes sammudes.",
    failed: "Parandamine jäi pooleli. Proovi uuesti.",
    notInstalled: "See server ei kuulu paigaldusse, mida Helpovi saaks parandada.",
  },
  readOnly: "Seda saab muuta ainult omanik.",
  mainBot: {
    fallback: "Põhibot",
  },
  sections: {
    label: "Seadete jaotised",
    setup: "Seadistamine",
    account: "Konto",
    company: "Tööruum",
    models: "Mudelid",
    notifications: "Teavitused",
    security: "Turvalisus",
    assistants: "Tehisaruassistendid",
    remoteAccess: "Kaugjuurdepääs",
    backups: "Varundamine",
    memory: "Mälu",
    server: "Server",
    changes: "Muudatuste logi",
    deleted: "Kustutatud",
    about: "Teave",
  },
  groups: {
    you: "Sina",
    workspace: "Tööruum ja Botid",
    server: "Server ja juurdepääs",
  },
  search: {
    label: "Otsi seadeid",
    results: "Leitud seaded",
    found_one: "Leiti {{count}} seade",
    found_other: "Leiti {{count}} seadet",
    none: "Sobivaid seadeid ei leitud. Proovi mõnda teist sõna.",
    everywhere: "Otsi kogu Helpovist",
  },
  frame: {
    person: "{{name}}, {{title}}",
    line: "{{company}} · {{person}}",
  },
  index: {
    titleEmail: "{{title}} · {{email}}",
    services_one: "{{count}} teenus",
    services_other: "{{count}} teenust",
    quiet: "Vaikne aeg {{start}}–{{end}}",
    devices_one: "{{count}} seade",
    devices_other: "{{count}} seadet",
    version: "Versioon {{version}}",
    serverHealthy: "Töötab hästi",
    serverDegraded: "Vajab tähelepanu",
    serverUnreachable: "Hermesega ei saa ühendust",
  },
  account: {
    title: "Konto",
    intro: "Tööruumi inimesed näevad sinu nime ja pilti.",
  },
  company: {
    title: "Tööruum",
    intro: "Kõik selles tööruumis näevad sama nime, värvi ja logo.",
    name: "Nimi",
    nameHint: "Seda näeb tööruumi ikooni kõrval, menüüdes ja lehel „Tööruum“.",
    nameFailed: "Nimi jäi salvestamata. Proovi uuesti.",
    saveName: "Salvesta nimi",
    timeZone: "Ajavöönd",
    timeZoneNote:
      "Uued rutiinid ja nädalaaruanded käivad selle kella järgi. Olemasolevad rutiinid jäävad oma ajavööndisse.",
    timeZoneFailed: "Ajavöönd jäi salvestamata. Proovi uuesti.",
    contents: "Selles tööruumis",
    teams: "Tiimid",
    budget: "Eelarve",
    monthlyLimit: "Kuulimiit",
    noLimit: "Puudub",
    spent: "Selle kuu kulud",
    spentShare: "{{spent}} · {{share}}%",
  },
  rows: {
    models: "Mudelid",
    modelsNone: "Veel pole",
    bots: "Botid",
    people: "Inimesed",
    transfer: "Kolimine ja üleandmine",
    backupsOn: "Sees",
    backupsOff: "Väljas",
  },
  chat: {
    title: "Vestlus",
    steps: "Näita samme, kui Bot töötab",
    stepsNote: "Kui see on väljas, näed ainult viimast sammu. Kõigi nägemiseks puuduta seda.",
    lookout: "Näita kõrvalmärkusi, kui Bot töötab",
    lookoutNote:
      "Kui Bot on sinu jaoks pikema töö lõpetanud, vaadatakse vestlus korraks üle. Kui seal on midagi, mida oleks kahju märkamata jätta, tuuakse see ühe kõrvalmärkusena välja. Selleks kasutatakse Boti enda mudelit.",
    suggest: "Paku mu järgmist sõnumit",
    suggestNote:
      "Pärast vastust näitab tühi sõnumiväli, mida võiksid järgmiseks küsida. See saadetakse alles siis, kui sina saadad. Iga soovitus on üks lisalühipäring Boti enda mudelile ja maksab veidi.",
  },
  appearance: {
    title: "Välimus",
    theme: "Kujundus",
    system: "Süsteem",
    light: "Hele",
    dark: "Tume",
    sample: "A",
    textSize: "Teksti suurus",
    small: "Väike tekst",
    default: "Tavaline tekst",
    large: "Suur tekst",
    larger: "Suurem tekst",
    largest: "Kõige suurem tekst",
    note: "Valik on seotud sinu kontoga, nii et kõik su seadmed näevad ühesugused välja.",
    columnsNote: "Ekraanile jääb ainult leht. Tagasi tood need klahvidega {{keys}}",
    companyColour: "Tööruumi värv",
    companyColourNote:
      "Menüü ülaosas olev ikoon on kõigil seda värvi. Vali värv, mille järgi oma tööruume eristada.",
    companyColourFailed: "Värv ei muutunud. Proovi uuesti.",
    companyLogo: "Tööruumi logo",
    companyLogoNote:
      "Kõik näevad seda logo laia ekraani vasakus servas, brauseri vahekaardil ja töölauarakenduse tööruumide loendis.",
    companyLogoFailed: "Logo ei muutunud. Proovi uuesti.",
  },
  picture: {
    choose: "Vali pilt",
    change: "Muuda",
    remove: "Eemalda",
    unreadable: "Helpovi ei saa seda faili pildina avada. Vali PNG, JPEG, WebP või SVG.",
  },
  profile: {
    title: "Profiil",
    picture: "Sinu pilt",
    pictureNote: "Kõik selles tööruumis näevad seda sinu nime kõrval.",
    pictureFailed: "Pilt ei muutunud. Proovi uuesti.",
    name: "Nimi",
    nameHint: "Nimi, mida inimesed selles tööruumis näevad.",
    nameEmpty: "Kirjuta nimi.",
    nameFailed: "Nimi ei muutunud. Proovi uuesti.",
    save: "Salvesta",
    email: "E-post",
  },
  language: {
    title: "Keel",
    beta: "{{name}} (beeta)",
  },
  timeZone: {
    title: "Ajavöönd",
    note: "Kellaaegu näidatakse ja määratakse selle kella järgi.",
    device: "Automaatne ({{zone}})",
    server: "Serveri kell",
    company: "Tööruumi kell",
  },
  signOut: "Logi välja",
  signingOut: "Väljalogimine…",
  signOutFailed: "Välja logida ei õnnestunud. Kontrolli ühendust ja proovi uuesti.",
  backups: {
    title: "Varundamine",
    intro:
      "Helpovi varundab sinu ajakava järgi tööruumi andmed, kontod, töökausta ja mälu. Samuti varundatakse iga ühendatud arvuti Botid, vestlused ja rutiinid.",
    unavailable:
      "See server töötab ilma paigalduskaustata, seega varukoopiaid see ei tee. Peata Helpovi ja kopeeri selle andmekaust ise.",
    unavailableRestore:
      "Varasemasse seisu naasmiseks peata Helpovi, pane andmekaust oma koopiast tagasi ja käivita see uuesti.",
    off: {
      title: "Varunda tööruumi ajakava järgi",
      body: "Iga varukoopia krüpteeritakse taastevõtmega, mis on ainult sinu käes. Ilma selleta ei ava varukoopiat keegi, ka mitte Helpovi.",
      start: "Lülita varundamine sisse",
      bodyKept:
        "Varundamine jätkub taastevõtmega, mille varem salvestasid. Kui sul seda enam pole, loo uus.",
      resume: "Lülita sisse salvestatud võtmega",
    },
    key: {
      title: "Sinu taastevõti",
      body: "Hoia seda paroolihalduris või prindi välja ja pane kindlasse kohta. See avab kõik varukoopiad, mis nüüdsest tehakse. Helpovi võtit ei säilita ega saa seda uuesti näidata.",
      replacing:
        "Varasemad varukoopiad avanevad endiselt ainult vana võtmega. Hoia ka vana võti alles, kuni neid koopiaid enam pole.",
      copy: "Kopeeri",
      copied: "Kopeeritud",
      save: "Salvesta failina",
      fileName: "helpovi-taastevoti.txt",
      fileText:
        "# Helpovi taastevõti\n# Avab varukoopiad, mis on selle võtmega tehtud: helpovi restore --key-file <see fail> või age -d -i <see fail>.\n{{key}}\n",
      saved: "Salvestasin taastevõtme",
      turnOn: "Lülita varundamine sisse",
      useNew: "Kasuta uut võtit",
      cancel: "Loobu",
      failed: "Võtit ei õnnestunud luua. Proovi uuesti.",
      gone: "Pärast seda on loodud teine taastevõti, seega varukoopiad seda võtit ei kasuta. Loo uus võti ja salvesta see.",
    },
    status: {
      title: "Olek",
      last: "Viimane varukoopia",
      never: "Veel pole",
      next: "Järgmine varukoopia",
      soon: "Mõne minuti pärast",
      running: "Varundamine käib",
      now: "Varunda kohe",
      failed: "Viimane varundamine ebaõnnestus",
    },
    steps: {
      hermes: "Bottide varundamine",
      database: "Helpovi andmete varundamine",
      memory: "Mälu varundamine",
      archive: "Varukoopia krüpteerimine",
      folder: "Kopeerimine kausta",
      s3: "Üleslaadimine salvestusruumi",
    },
    problems: {
      off: "Varundamiseks pole veel taastevõtit loodud.",
      notInstalled: "See server ei tee varukoopiaid.",
      busy: "Teine varundamine või taastamine käib. Proovi uuesti, kui see on lõppenud.",
      changed:
        "Botid töötasid varukoopia tegemise ajal, seega varukoopiat ei jäetud alles. Proovi uuesti, kui nad on lõpetanud.",
      hermes: "Hermes ei saanud ennast varundada. Kontrolli, kas see töötab, ja proovi uuesti.",
      database: "Helpovi andmeid ei õnnestunud lugeda.",
      archive: "Varukoopiat ei õnnestunud kirjutada. Kontrolli serveri vaba kettaruumi.",
    },
    missingMachines:
      "Viimasest varukoopiast puuduvad vähemalt ühe seotud arvuti andmed. Enne tööruumi taastamist ühenda arvutid uuesti ja tee uus varukoopia.",
    missingMemory:
      "Viimases varukoopias pole mälu andmebaasi, sest mälu teenus ei töötanud. Vaata: Seaded > Mälu.",
    missingHermesFiles:
      "Hermes jättis viimasest varukoopiast mõne faili välja. Kõik muu on olemas.",
    missingMemoryElsewhere:
      "Mälu töötab eraldi teenusena, mida Helpovi siit varundada ei saa, seega selle andmebaas pole varukoopias. Varunda see seal, kus see töötab. Taastamine jätab selle nii, nagu on.",
    sameVolume:
      "Helpovi töötab konteineris ja need varukoopiad on tööruumiga samal andmekandjal. Kui see andmekandja kaob, kaovad ka need. Seadista allpool „Kopeeri S3 salvestusruumi“ või laadi varukoopia alla ja hoia mujal.",
    leftOut: {
      title: "Mida varukoopias pole",
      signIns:
        "Veebilehed, kuhu Botid on oma brauseris sisse logitud. Pärast taastamist logi need uuesti sisse.",
      downloads:
        "See, mida Botide tööriistad saavad uuesti alla laadida, näiteks kohalikud mudelid, programmid ja vahemälud. Esimene kasutus pärast taastamist võtab kauem.",
      memory: "Mäluteenuse andmebaas, mida Helpovi ise ei käita.",
    },
    folderFailed: "Viimast varukoopiat ei õnnestunud kausta kopeerida.",
    s3Failed: "Viimast varukoopiat ei õnnestunud salvestusruumi üles laadida.",
    kept: {
      title: "Serveris",
      footer_one: "Serveri kaustas {{location}}. Igas kohas hoitakse alles {{count}} uusim.",
      footer_other: "Serveri kaustas {{location}}. Igas kohas hoitakse alles {{count}} uusimat.",
      incomplete: "Puudulik varukoopia",
      memory: "koos mäluga",
      beforeRestore: "tehtud enne taastamist",
      download: "Laadi alla varukoopia: {{date}}",
      none: "Esimene varukoopia ilmub siia, kui see on valmis.",
    },
    schedule: {
      title: "Millal",
      shortcuts: "Kiirvalikud",
      nightly: "Igal ööl kell 04:00",
      sixHours: "Iga 6 tunni järel",
      hourly: "Iga tunni järel",
      weekly: "Pühapäeviti kell 04:00",
      custom: "Kohandatud",
      clock: "Serveri kella järgi ({{zone}}).",
      label: "Cron-avaldis",
      hint: "Minut, tund, kuupäev, kuu ja nädalapäev serveri kella järgi ({{zone}}).",
      next: "Järgmised: {{runs}}.",
      invalid:
        "Selle ajakava järgi ei käivitu midagi. Kirjuta viis välja, näiteks 0 4 * * * tähendab igal ööl kell 04:00.",
      save: "Salvesta",
      footer:
        "Kui server oli varundamise ajal väljas, tehakse varukoopia kohe, kui see jälle töötab. Nupuga „Varunda kohe“ saad varukoopia teha igal ajal.",
    },
    keep: {
      title: "Säilitamine",
      label: "Varukoopiaid igas kohas",
      roomLabel: "Suurim maht igas kohas (GB)",
      roomHint:
        "Kui limiiti pole vaja, jäta tühjaks. Vanimad kustutatakse esimesena, uusim jääb alles ka siis, kui see on limiidist suurem.",
      roomInvalid: "Sisesta gigabaitide täisarv või jäta väli tühjaks.",
      hint: "Kui tehakse uus, kustutatakse vanim.",
      invalid: "Sisesta täisarv vahemikus 1–{{max}}.",
      save: "Salvesta",
    },
    folder: {
      title: "Koopia teises kaustas",
      footer:
        "Kaust serveri arvutis, näiteks mõni teise ketta või sünkroonimisrakenduse kaust. Iga varukoopia kopeeritakse ka sinna.",
      label: "Kaust",
      hint: "Olemasoleva kausta täielik tee, näiteks /mnt/backup/helpovi",
      none: "Puudub",
      save: "Salvesta",
      remove: "Lõpeta kopeerimine",
      unwritable:
        "Helpovi ei saa sellesse kausta kirjutada. Kontrolli, kas kaust on olemas ja kas serveril on sinna kirjutamise õigus.",
    },
    s3: {
      title: "Koopia S3 salvestusruumis",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2 või mõni muu S3 API-ga salvestusruum. Iga varukoopia laaditakse krüpteeritult ka sinna.",
      endpoint: "Lõpp-punkt",
      endpointHint:
        "Näiteks https://<account>.r2.cloudflarestorage.com või https://s3.eu-central-1.amazonaws.com",
      region: "Piirkond",
      regionHint: "Cloudflare R2 puhul sisesta „auto“",
      bucket: "Bucket",
      prefix: "Kaust bucketis",
      prefixHint: "Valikuline, lõpus /, näiteks helpovi/",
      accessKeyId: "Juurdepääsuvõtme ID",
      secretAccessKey: "Salajane juurdepääsuvõti",
      secretKept: "Salvestatud võtme säilitamiseks jäta tühjaks",
      save: "Kontrolli ja salvesta",
      remove: "Lõpeta üleslaadimine",
      refused:
        "Salvestusruum ei võtnud võtmeid vastu ({{code}}). Kontrolli bucketit ja võtme õigusi.",
      unreachable: "Salvestusruumiga ei saanud ühendust. Kontrolli lõpp-punkti.",
      needsSecret: "Sisesta salajane juurdepääsuvõti.",
    },
    recovery: {
      title: "Taastevõti",
      newKey: "Loo uus taastevõti",
      newKeyHint: "Kui keegi teine võis senist võtit näha",
    },
    turnOff: "Lülita varundamine välja",
    turnedOff: "Varundamine on väljas",
    undo: "Võta tagasi",
    saved: "Varundamise seaded salvestatud",
    row: {
      failed: "Viimane ebaõnnestus",
      copyFailed: "Kopeerimine ebaõnnestus",
    },
    tell: {
      title: "Varundamine ei tööta",
      copyTitle: "Varukoopiaid ei kopeerita",
      body: "{{why}} Helpovi proovib järgmisel plaanitud ajal uuesti. Vaata, mida on vaja: [Seaded > Varundamine](/settings/backups).",
    },
    restore: {
      title: "Taastamine",
      footer:
        "Helpovi varundab enne taastamist selle serveri, et saaksid taastamise tagasi võtta. Taastamine asendab tööruumi andmed ja logib kõik välja. Kui kelleltki võeti Bot ära pärast varukoopia tegemist, siis ta seda tagasi ei saa. Uues arvutis jäävad Botid alguses alles ainult omanikele. Kui võtad lehel „Struktuur“ jaotises „Viimased muudatused struktuuris“ muudatuse tagasi, saavad kõik oma Botid korraga tagasi.",
      pairing:
        "Ava igas seotud arvutis Helpovi töölauarakendus. Kasuta selle arvuti enda arhiivi taastatud varukoopiast ja uut sidumiskoodi tööruumist.",
      start: "Taasta varukoopia",
      startHint: "Serverist, kaustast, salvestusruumist või selle seadme failist",
      container:
        "Helpovi töötab siin konteineris. Taastamine peatab konteineri ja paneb varukoopia paika, kui see uuesti käivitub. Docker ja Coolify käivitavad selle ise, kui selle taaskäivitusreegel pole välja lülitatud. Siis käivita see ise.",
      noService: {
        title: "See server ei saa ennast taaskäivitada",
        body: "Helpovi peatub varukoopia taastamise ajaks, kuid siin pole teenust, mis selle uuesti käivitaks. Käivita serveri arvutis käsk helpovi restore koos varukoopiafailiga.",
      },
      last: "Viimane taastamine",
      stages: {
        fetching: "Varukoopia allalaadimine salvestusruumist",
        opening: "Varukoopia avamine",
        undoPoint: "Praeguse seisu varundamine, et taastamist saaks tagasi võtta",
        stopping: "Helpovi ja selle Bottide peatamine",
        hermes: "Bottide taastamine",
        database: "Helpovi andmete taastamine",
        workspace: "Töökausta taastamine",
        memory: "Mälu taastamine",
        starting: "Helpovi käivitamine",
      },
      restarting:
        "Helpovi on taastamise ajaks peatatud. Kui see jälle töötab, läheb see leht ise edasi.",
      done: "Server on taastatud varukoopiast: {{date}}.",
      undo: "Kui tahad selle tagasi võtta, taasta varukoopia, mis tehti enne seda ({{backup}}), sama taastevõtmega.",
      changedUndo:
        "Osa varukoopiast on juba taastatud. Varasemasse seisu naasmiseks taasta varukoopia, mis tehti enne seda ({{backup}}), sama taastevõtmega.",
      hermesNote: "Hermes jättis mõne faili välja.",
      hermesSays: "Hermese teade",
      workspaceAside: "Senine töökaust on nüüd serveris kaustas {{folder}}.",
      memoryFailed: "Mälu ei õnnestunud taastada. Mida on vaja teha, näed siit: Seaded > Mälu.",
      signIn:
        "Helpovi töötab jälle, varukoopias olnud kontodega. Logi sisse mõne konto tolleaegsete andmetega, et näha, kuidas taastamine lõppes.",
      signInAction: "Logi sisse",
      notBack:
        "Helpovi pole veel tagasi. Laadi see leht mõne minuti pärast uuesti. Kui seda ei tule, käivita serveri arvutis Helpovi või konteiner, milles see töötab.",
      problems: {
        notInstalled: "Selles serveris pole paigaldust, mida taastada.",
        noService:
          "Pole teenust, mis selle serveri pärast taastamist uuesti käivitaks. Käivita serveri arvutis käsk helpovi restore.",
        busy: "Varundamine või teine taastamine käib. Proovi uuesti, kui see on lõppenud.",
        updating: "Hermest uuendatakse. Alusta taastamist, kui uuendamine on lõppenud.",
        noFile: "Varukoopia pole enam endises kohas. Vali see uuesti.",
        fetch:
          "Varukoopiat ei õnnestunud salvestusruumist alla laadida. Kontrolli jaotist „Koopia S3 salvestusruumis“ ja proovi uuesti.",
        wrongKey: "See taastevõti ei ava varukoopiat.",
        notABackup:
          "Helpovi ei saanud selle varukoopia õigsust kontrollida. Vali mõni teine täielik varukoopia.",
        otherVersion:
          "Selle varukoopia tegi Helpovi või Hermese uuem versioon, seega midagi ei muudetud. Uuenda enne siinset Helpovit ja taasta siis varukoopia.",
        otherAccess:
          "Siinsed kontod või õigused on pärast seda varukoopiat muutunud või pärineb see teisest tööruumist, seega midagi ei muudetud. Taasta see uude tühja Helpovi, enne kui keegi seal konto loob.",
        undoPoint: "Praegust seisu ei õnnestunud enne varundada, seepärast ei taastatud midagi.",
        hermesRefused:
          "Hermes ei võtnud varukoopiat vastu ega taastanud midagi. Siinne Helpovi jäi samaks.",
        failed: "Taastamine jäi pooleli.",
        lost: "Taastamine lõppes, kuid tulemus pole teada.",
      },
      sheet: {
        title: "Taasta varukoopia",
        description: "Valitud varukoopia asendab selle serveri tööruumi andmed.",
        backup: "Varukoopia",
        choose: "Vali varukoopia",
        loadFailed: "Varukoopiaid ei saa praegu laadida.",
        none: "Siin pole veel ühtegi varukoopiat. Laadi mõni sellest seadmest üles.",
        incomplete:
          "Tööruumi taastamiseks on vaja täielikku varukoopiat. Vali teine varukoopia või laadi fail üles.",
        unverified: "Kontrollimata",
        checkOnOpen:
          "Seda faili pole veel kontrollitud. Helpovi kontrollib seda sinu taastevõtmega, enne kui andmeid asendab.",
        places: {
          here: "Serveris",
          folder: "Kaustas",
          s3: "Salvestusruumis",
        },
        unread: {
          folder:
            "Varukoopiate kausta ei õnnestunud lugeda, seepärast pole sealseid varukoopiaid loendis.",
          s3: "Salvestusruumiga ei saanud ühendust, seepärast pole sealseid varukoopiaid loendis.",
        },
        upload: "Laadi varukoopiafail üles",
        uploading: "Faili {{name}} üleslaadimine: {{percent}}",
        uploaded: "Sellest seadmest: {{name}}",
        uploadFailed: "Üleslaadimine katkes. Proovi uuesti.",
        uploadNoRoom:
          "Serveri kettal pole selle varukoopia jaoks ruumi. Vabasta ruumi ja proovi uuesti.",
        cancelUpload: "Tühista üleslaadimine",
        key: "Taastevõti",
        keyHint:
          "Võti, mille salvestasid varundamise sisselülitamisel. Selle alguses on AGE-SECRET-KEY-PQ-1.",
        warning:
          "Helpovi varundab praegused andmed, asendab need ja logib kõik välja. Pärast taaskäivitust logi sisse varukoopias oleva kontoga.",
        run: "Taasta",
      },
    },
    moving: {
      title: "Teise arvutisse kolimine",
      steps:
        "Tee täielik varukoopia ja lülita vana server välja, et Botid töötaksid ainult ühes kohas. Installi uude arvutisse sama Helpovi versioon. Enne kui keegi seal konto loob, käivita helpovi restore varukoopiafaili ja oma taastevõtmega.",
    },
  },
  remoteAccess: {
    title: "Kaugjuurdepääs",
    intro:
      "Kuidas telefonid ja teised arvutid selle Helpovini jõuavad, olgu kodus, kontoris või mujal.",
    now: "Praegu",
    alsoAt: "Avaneb ka siin: {{addresses}}.",
    reach: {
      checking: "Aadressi kontrollimine",
      open: "Aadress avaneb",
      silent: "Aadress ei avane",
      silentWith: {
        cloudflare:
          "Helpovi proovis tunnelit taaskäivitada. Kontrolli selle arvuti internetiühendust ja domeeni oma Cloudflare’i kontol.",
        cloudflareToken:
          "Kontrolli Cloudflare’i juhtpaneelil, kas tunnel on ühendatud ja kas selle public hostname viitab sellele arvutile.",
        tailscale: "Kontrolli, kas Tailscale on selles arvutis ühendatud.",
        proxy: "Kontrolli, kas puhverserver töötab ja edastab selle aadressi Helpovile.",
        local: "Aadress avaneb ainult selles arvutis.",
        lan: "Aadress avaneb ainult sama võrgu seadmetes.",
      },
      again: "Kontrolli uuesti",
    },
    choose: "Vali uus viis",
    kinds: {
      local: "Ainult see arvuti",
      lan: "Kohtvõrk",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel tokeniga",
      tailscale: "Tailscale",
      proxy: "Oma domeen ja pöördpuhverserver",
    },
    hints: {
      local: "Avaneb ainult selles arvutis, aadressil {{address}}.",
      lan: "Sama võrgu seadmetes avaneb Helpovi aadressil {{address}}. Pääsuvõtmed ja teavitused vajavad HTTPS-i, seega logi seal sisse parooliga.",
      lanNone: "Sellel arvutil pole kohtvõrgu aadressi.",
      cloudflare:
        "Soovitatav, kui tahad ligi pääseda kõikjalt: püsiv https-aadress sinu enda domeenil, ilma avatud pordita. Vaja on Cloudflare’i kontot, kus see domeen on.",
      cloudflareToken: "Kui lood tunneli Cloudflare’i juhtpaneelil ise, kleebi selle token siia.",
      tailscaleReady:
        "Kui Tailscale on sees, avavad sinu tailneti seadmed aadressi https://{{name}}.",
      tailscaleStopped: "Tailscale on sellesse arvutisse installitud, kuid pole ühendatud.",
      tailscaleMissing: "Tailscale pole sellesse arvutisse installitud.",
      proxy: "Caddy, nginx või muu pöördpuhverserver, mis töötab selle arvuti ees.",
    },
    hostname: "Aadress sinu domeenil",
    hostnameHint:
      "Näiteks helpovi.example.com, https:// jäta algusest ära. Domeen peab olema lisatud sinu Cloudflare’i kontole.",
    signedIn: "See arvuti on Cloudflare’i sisse logitud.",
    signInFirst:
      "Cloudflare palub sul enne sisse logida: siia ilmub link, valid domeeni ja annad loa.",
    tokenSteps:
      "Ava Cloudflare’i juhtpaneelil Zero Trust, Networks, Tunnels ja loo tunnel (Cloudflared). Lisa public hostname, mille teenus on http://127.0.0.1:{{port}}. Seejärel kopeeri seal näidatud installikäsust token: pikk tekst pärast --token.",
    tokenStepsSocket:
      "Ava Cloudflare’i juhtpaneelil Zero Trust, Networks, Tunnels ja loo tunnel (Cloudflared). Lisa public hostname, mille teenus on unix:{{socket}}. Seejärel kopeeri seal näidatud installikäsust token: pikk tekst pärast --token.",
    token: "Tunneli token",
    tokenHint: "See jääb siia arvutisse ja seda saab lugeda ainult Helpovi.",
    proxyUrl: "Aadress, mida inimesed avavad",
    proxyUrlHint: "Näiteks https://helpovi.example.com.",
    remoteProxy: "Puhverserver töötab teises arvutis",
    remoteProxyHint: "Siis on Helpovi kättesaadav kogu võrgus, mitte ainult selles arvutis.",
    proxyAddress: "Puhverserveri arvuti IP-aadress",
    proxyAddressHint:
      "Näiteks 192.168.1.10. Helpovi piirab iga külastaja sisselogimiskatseid ja saab külastaja kohta teavet ainult sellelt aadressilt.",
    onlyThere:
      "Seda saab muuta ainult arvutis, kus Helpovi töötab, sest muudatus võib selle seadme ühenduse katkestada.",
    onlyThereHow: "Ava selles arvutis {{address}}. Ekraanita serveris käivita helpovi connect.",
    leaving:
      "Pärast muudatust ei saa telefonid ega teised arvutid aadressi {{address}} avada. Selle asemel avavad nad {{next}}.",
    leavingAll:
      "Pärast muudatust ei saa telefonid ega teised arvutid aadressi {{address}} avada. Helpovi avaneb siis ainult selles arvutis.",
    passkeys:
      "Pääsuvõti töötab ainult aadressil, kus see loodi. Uuel aadressil logi üks kord sisse parooliga ja lisa seal uus pääsuvõti.",
    apply: "Rakenda",
    applying: "Rakendamine…",
    stop: "Peata",
    stopped: "Peatatud. Midagi ei muutunud.",
    steps: {
      download: "cloudflaredi allalaadimine",
      signIn: "Cloudflare’i sisselogimise ootamine",
      tunnel: "Tunneli seadistamine",
      route: "Aadressi suunamine tunnelisse",
      serve: "Tailneti aadressi sisselülitamine",
    },
    starting: "Alustamine",
    signInTitle: "Logi Cloudflare’i sisse",
    signInBody:
      "Ava sisselogimine, vali domeen ja anna luba. Seejärel läheb see leht ise edasi. Link töötab igas seadmes.",
    signInOpen: "Ava Cloudflare’i sisselogimine",
    restarting: "Salvestatud. Helpovi taaskäivitub uue aadressiga…",
    back: "Kaugjuurdepääs on muudetud. Helpovi avaneb nüüd aadressil {{address}}.",
    later: "Salvestatud. Muudatus hakkab kehtima, kui Helpovi järgmine kord käivitub.",
    timeout: "Helpovi ei tööta veel. Oota veidi ja laadi see leht uuesti.",
    proxySettings:
      "Lisa need seaded oma puhverserverisse. Need on salvestatud ka kausta {{folder}}.",
    done: "Valmis",
    tryAgain: "Proovi uuesti",
    replaceRecord: "Suuna siia",
    notInstalled:
      "See Helpovi pole installitud installiprogrammiga, vaid töötab näiteks konteineris, seega määratakse aadress seal, kus see töötab.",
    answersAt: "Avaneb siin: {{addresses}}.",
    problems: {
      busy: "Teine muudatus on pooleli. Proovi uuesti, kui see on lõppenud.",
      notInstalled:
        "See Helpovi pole installitud installiprogrammiga, seega määratakse aadress seal, kus see töötab.",
      hostname: "Sisesta aadress, näiteks helpovi.example.com, ja jäta https:// algusest ära.",
      token: "See ei tundu olevat tunneli token.",
      proxyUrl: "Sisesta täielik aadress, näiteks https://helpovi.example.com.",
      proxyAddress: "Sisesta IP-aadress, näiteks 192.168.1.10.",
      noLanAddress: "Sellel arvutil pole kohtvõrgu aadressi.",
      download:
        "cloudflaredi ei õnnestunud alla laadida. Kontrolli selle arvuti internetiühendust ja proovi uuesti.",
      signIn: "Cloudflare’i sisselogimine jäi pooleli. Proovi uuesti ja anna avaneval lehel luba.",
      tunnel: "Cloudflare ei loonud tunnelit. Proovi veidi aja pärast uuesti.",
      recordExists: "{{host}} viib juba mujale. Kas suunata see hoopis sellesse tunnelisse?",
      route:
        "Cloudflare ei loonud aadressi. Kontrolli, kas domeen on lisatud sellele Cloudflare’i kontole, millega sisse logisid.",
      tailscaleMissing:
        "Tailscale pole sellesse arvutisse installitud. Installi see aadressilt tailscale.com, ühenda ja proovi uuesti.",
      tailscaleStopped:
        "Tailscale on installitud, kuid pole ühendatud. Ühenda see ja proovi uuesti.",
      addressUsed: "Seda aadressi kasutab teine tööruum. Vali mõni muu.",
      tailscaleServe:
        "Tailscale ei avanud aadressi. Võib-olla tuleb Tailscale’i halduskonsoolis tailneti jaoks HTTPS sisse lülitada.",
      failed: "Kaugjuurdepääsu ei õnnestunud muuta. Proovi uuesti.",
    },
  },
  keepAwake: {
    title: "Hoia see arvuti ärkvel",
    off: "Väljas",
    offHint: "Arvuti läheb unerežiimi oma seadete järgi, ka siis, kui Botid töötavad.",
    working: "Kui Botid töötavad",
    workingHint: "Arvuti püsib ärkvel seni, kuni mõni sealne Bot töötab.",
    always: "Alati",
    alwaysHint: "Arvuti püsib ärkvel seni, kuni Helpovi töötab.",
    holding: "Praegu hoitakse arvutit ärkvel.",
    resting: "Praegu arvutit ärkvel ei hoita.",
    lid: "Sülearvuti kaane sulgemine viib selle ikkagi unerežiimi.",
    notHere:
      "Helpovi töötab siin konteineris ega saa arvutit ärkvel hoida. Seadista unerežiim arvutis, kus konteiner töötab.",
    failed: "Seda ei õnnestunud muuta. Proovi uuesti.",
  },
  health: {
    title: "Süsteemi seisund",
    logs: "Logid",
    logsLine: "Mida Hermes ja see server töö käigus kirja panid",
    hermesLogs: "Mida Hermes selles arvutis kirja pani",
    issues: "Seadete probleemid",
    issuesNone: "Hermes ei leidnud selles arvutis ühegi Boti seadetest vigu.",
    issuesCount_one: "{{count}} probleem",
    issuesCount_other: "{{count}} probleemi",
    issuesFailed: "Seadete probleeme ei õnnestunud lugeda.",
    codex:
      "OpenAI mudelitega vastab selle Boti eest Codex, mitte Hermes. Helpovi seda ei toeta: Bot ei saa seal kasutada oma mälu ega Helpovi tööriistu.",
    codexLeave: "Kasuta Hermest",
    codexLeaveFor: "Kasuta Hermest: {{name}}",
    codexLeft: "Alates järgmisest vastusest kasutab {{name}} Hermest",
    codexFailed: "Seda ei õnnestunud muuta. Proovi uuesti.",
    error: "Viga",
    warning: "Hoiatus",
    audit: "Turvakontroll",
    auditRun: "Kontrolli kohe",
    auditRunning: "Hermese pakettide kontrollimine…",
    auditNever: "Veel kontrollimata",
    auditClean_one: "{{count}} paketis pole teadaolevaid turvanõrkusi",
    auditClean_other: "{{count}} paketis pole teadaolevaid turvanõrkusi",
    auditFound_one: "{{count}} teadaolev turvanõrkus, kontrollitud pakette: {{components}}",
    auditFound_other: "{{count}} teadaolevat turvanõrkust, kontrollitud pakette: {{components}}",
    auditAt: "Kontrollitud: {{day}}, {{time}}",
    auditFailed: "Kontroll jäi pooleli. Hermese teade:",
    auditStartFailed: "Kontrolli ei õnnestunud alustada. Proovi uuesti.",
    auditPrivacy:
      "Hermes kontrollib selles arvutis pakette, mida kasutavad Hermes ise, selle lisandmoodulid ja vaikeboti ühendused. See saadab avalikku turvanõrkuste andmebaasi OSV.dev ainult pakettide nimed ja versioonid.",
    fixedIn: "Parandatud versioonis {{versions}}",
    noFix: "Parandatud versiooni veel pole",
    severity: {
      critical: "Kriitiline",
      high: "Kõrge",
      moderate: "Keskmine",
      low: "Madal",
      unknown: "Hindamata",
    },
  },
  problems: {
    what: {
      value: "Seadel „{{setting}}“ on väärtus, mida Hermes kasutada ei saa: {{now}}.",
      hidden: "Seadel „{{setting}}“ on väärtus, mida Hermes kasutada ei saa.",
      timezone:
        "Selle Boti ajavööndit „{{now}}“ pole olemas, seega kasutavad tema kell ja rutiinid serveri aega.",
      list: "Seadel „{{setting}}“ on loend tavatekstina, seega Hermes eirab seda: {{now}}",
      misplaced: "Seade „{{setting}}“ on kohas, kust Hermes seda ei loe.",
      twice: "Seade „{{setting}}“ on seal kaks korda ja Hermes loeb neist ainult ühte.",
      differs:
        "Seadel „{{setting}}“ on kaks eri väärtust: {{next}}, mida kasutab selle Boti mudel, ja {{now}}, mida Hermes ei loe.",
      servers: "Selle Boti kasutatavate mudeliserverite loendis on viga.",
      backup:
        "Selle Boti varumudel pole õigesti seadistatud, seega ei pruugi see appi tulla, kui põhimudel tõrgub.",
      unreadable: "Selle Boti seadeid ei saa lugeda, seega ei pruugi ta vastata.",
      other: "Selle Boti seadetes on midagi valesti.",
    },
    repair: {
      usual: "„Paranda“ taastab Hermese enda väärtuse: {{next}}.",
      cleared: "„Paranda“ eemaldab selle väärtuse ja Hermes jätkab ilma.",
      timezone: "„Paranda“ eemaldab selle ja Bot kasutab edasi serveri ajavööndit.",
      list: "„Paranda“ teeb tekstist selles oleva loendi ja edaspidi see loeb: {{next}}",
      twice: "„Paranda“ eemaldab selle, mida Hermes ei loe. Muu ei muutu.",
    },
    fix: "Paranda",
    fixFor: "Paranda Boti {{name}} see seade",
    fixed: "Boti {{name}} seade on parandatud",
    stays: "Hermes leiab Boti {{name}} seadetes selle vea endiselt",
    fixFailed: "Parandamine ei õnnestunud. Proovi uuesti.",
    undoFailed: "Vana väärtust ei õnnestunud tagasi tuua. Proovi uuesti.",
    ask: "Lase Botil see parandada",
    askFor: "Lase Botil parandada Boti {{name}} see seade",
    mainOut:
      "Sinu põhibotilt {{bot}} ei saa praegu küsida. Paranda serveri ühendus Hermesega ja proovi uuesti.",
    details: "Üksikasjad",
    message:
      "Hermes leiab Boti {{name}} seadetes vea. Paranda see, palun: vaata seade enne üle, muuda see seadete toiminguga, et saaksin selle tagasi võtta, ja kontrolli siis, kas viga on kadunud. Kui sa seda muuta ei tohi või kaks väärtust erinevad ja sa ei oska öelda, kumb on õige, ära muuda midagi ja ütle mulle lihtsate sõnadega, mida teha. Hermes ütleb nii:",
  },
  logs: {
    title: "Logid",
    intro:
      "Viimased read, uusim lõpus. Neis võib olla seda, mida mõni Bot luges või kirjutas, seepärast näed neid ainult sina.",
    source: "Logi",
    bot: "Bot",
    level: "Tase",
    search: "Otsi",
    searchHint: "Näitab ainult ridu, kus need sõnad esinevad.",
    refresh: "Laadi uuesti",
    sources: {
      errors: "Vead",
      agent: "Bottide töö",
      gateway: "Lüüs",
      mcp: "Ühendused",
      update: "Hermese uuendused",
      server: "Helpovi server",
    },
    levels: {
      all: "Kõik",
      info: "Info",
      warning: "Hoiatused",
      error: "Vead",
    },
    lines: "Logiread",
    empty: "Sobivaid ridu pole.",
    noServerLog:
      "See server pole siin teenusena installitud, seega on selle logi seal, kus Helpovi käivitati.",
    failed: "Logi ei õnnestunud lugeda.",
  },
  server: {
    title: "Server",
    intro: "Kuidas Hermes selles arvutis töötab.",
    status: "Olek",
    healthy: "Töötab hästi",
    degraded: "Vajab tähelepanu",
    hermes: "Hermes",
    plugin: "Helpovi lisandmoodul",
    pluginOff: "Pole sisse lülitatud",
    pluginStopped:
      "Tööruumi funktsioonid on peidus, kuni lisandmoodul sisse lülitatakse. {{name}} saab Hermese lisandmooduli helpovi sisse lülitada: palu seda vestluses.",
    background: "Sõnumirakendused ja rutiinid",
    running: "Käib",
    stopped: "Peatatud",
    backgroundStopped:
      "Rutiinid ja sõnumirakendused ootavad, kuni see jälle käib. {{name}} saab selle käivitada: palu seda vestluses.",
    storage: "Salvestusruum",
    storageOk: "Korras",
    storageDegraded: "Vajab tähelepanu",
    unknown: "Teadmata",
    apps: "Sõnumirakendused",
    appsCount: "Ühendatud {{connected}} / {{configured}}",
    memory: "Mälu",
    disk: "Ketas",
    free: "Vaba {{free}} / {{total}}",
    memoryElevated: "Mälu hakkab otsa saama. Botid võivad aeglasemaks jääda.",
    memoryCritical: "Mälu on peaaegu täis. Hermes võib seisma jääda, kuni mälu vabaneb.",
    diskElevated: "Kettaruum hakkab otsa saama.",
    diskCritical: "Ketas on peaaegu täis. Uus töö võib jääda salvestamata, kuni ruumi vabaneb.",
    data: "Kus Hermes andmeid hoiab",
    dataLine: "Hermes hoiab siin selle arvuti vestlusi, mälu, rutiine ja ülesannete tahvlit.",
    update: "Hermese uuendused",
    checking: "Kontrollimine…",
    upToDate: "Ajakohane",
    updateAvailable: "Hermesest on uuem versioon",
    behind_one: "{{count}} muudatus puudu",
    behind_other: "{{count}} muudatust puudu",
    updateUnknown: "Uuendusi ei saa praegu kontrollida.",
  },
  workspaces: {
    title: "Selle serveri teised tööruumid",
    refresh: "Laadi tööruumid uuesti",
    loadFailed: "Tööruumide loendit ei õnnestunud laadida. Proovi uuesti.",
    empty: "See on serveri ainus tööruum.",
    name: "Uue tööruumi nimi",
    hint: "Igal tööruumil on oma kontod, Botid ja failid.",
    invalid: "Sisesta nimi, milles on 1–80 tähemärki.",
    create: "Loo tööruum",
    making:
      "See võib võtta umbes minuti, seejärel avaneb tööruum ise. Kui lahkud sellelt lehelt, jätkub seadistamine ja saad tööruumi avada Seadetest.",
    steps: {
      hermes: "Oma koht Hermeses",
      plugin: "Ühendus Hermese ja Helpovi vahel",
      start: "Andmebaas ja esimene käivitus",
    },
    createFailed: "Pole kindel, kas uus tööruum loodi. Enne uuesti proovimist vaata loendit.",
    open: "Ava",
    openNamed: "Ava {{name}}",
    openFailed: "Tööruumi ei õnnestunud avada. Proovi uuesti.",
    unavailable: "Pole kättesaadav. Uuesti kontrollimiseks laadi loend uuesti.",
  },
  machines: {
    title: "Hermese arvutid",
    primary: "See server",
    unnamed: "Arvuti {{id}}",
    add: "Seo veel üks arvuti",
    empty: "Seotud arvuteid veel pole.",
    refresh: "Laadi arvutid uuesti",
    loadFailed: "Tööruumiga seotud arvuteid ei õnnestunud laadida.",
    state: {
      online: "Võrgus",
      pending: "Kontroll ootel",
      offline: "Ühenduseta",
      paused: "Pausil",
      unpaired: "Vajab sidumist",
    },
    pending:
      "Töö ootab, kuni Helpovi on kontrollinud tööruumi reegleid, eelarveid, lisandmooduleid ja juurdepääsu failidele.",
    paused: "Taasta ühendus, et arvuti pääseks jälle tööruumi.",
    unpaired: "Arvuti uuesti ühendamiseks loo uus sidumiskood.",
    address: "Arvuti aadress",
    version: "Hermese versioon",
    identity: "Hermese paigalduse ID",
    seen: "Viimati ühenduses",
    never: "Mitte kunagi",
    capabilities: "Toetatud funktsioonid",
    pluginFailed: "Helpovi lisandmoodulit ei õnnestunud kontrollida.",
    noModules: "Mooduleid pole",
    roster: "Bottide loend",
    busyInput: "Sõnumid ajal, kui Bot töötab",
    none: "Teave puudub",
    name: "Arvuti nimi",
    invalid:
      "Kasuta 1–64 tähemärki. Lubatud on tähed, numbrid, tühikud, punktid, alakriipsud, sidekriipsud ja sulud.",
    create: "Hangi sidumiskood",
    pairHelp:
      "Ava teises arvutis kaasrakenduse installiprogramm. Sisesta tööruumi HTTPS-aadress ja see ühekordne kood.",
    expires: "Kood aegub kell {{time}} ja kaob, kui selle akna sulged.",
    expired: "Kood on aegunud. Sulge see aken ja hangi uus kood.",
    pairFailed: "Koodi ei õnnestunud hankida. Enne uuesti proovimist vaata arvutite loendit.",
    rename: "Nimeta ümber",
    save: "Salvesta nimi",
    test: "Kontrolli ühendust",
    testing: "Ühenduse kontrollimine…",
    testOk: "Arvuti vastas.",
    testFailed: "Arvuti ei vastanud. Kontrolli, kas kaasrakendus töötab, ja proovi uuesti.",
    disconnect: "Pane ühendus pausile",
    reconnect: "Ühenda uuesti",
    rotate: "Vaheta sidumisvõtit",
    recoveryId: "Arvuti ID varukoopiast taastamiseks",
    rotateWarning:
      "Kui lood koodi, lakkab praegune võti kohe töötamast. Enne kui arvuti jälle ühendust saab, tuleb see uuesti siduda.",
    revoke: "Võta juurdepääs ära",
    revokeWarning:
      "Arvuti kaotab jäädavalt juurdepääsu sellele tööruumile. Seda ei saa tagasi võtta. Teises arvutis olevad andmed jäävad sinna alles.",
    saving: "Muudatuste salvestamine…",
    failed:
      "Pole kindel, kas muudatus jõustus. Enne uuesti proovimist laadi arvutite loend uuesti.",
  },
  maintenanceRisk:
    "Hooldus võib katkestada töö ka siin: {{names}}. Taasta ühenduseta arvutite ühendus ja kooskõlasta uuendamine või parandamine nendes arvutites, mis kasutavad sama Hermest.",
  unknownMachine: "tundmatu arvuti",
  updates: {
    title: "Helpovi uuendused",
    notSetUp:
      "Selles versioonis pole automaatsed uuendused seadistatud. Uusi versioone see ise ei otsi.",
    neverChecked: "Veel kontrollimata",
    checked: "Ajakohane. Viimati kontrollitud: {{time}}.",
    checkedWaiting: "Viimati kontrollitud: {{time}}",
    check: "Otsi kohe",
    checking: "Uuenduste otsimine…",
    checkFailed: "Uuendusi ei õnnestunud otsida. Proovi uuesti.",
    loadFailed: "Helpovi uuendusi ei õnnestunud laadida.",
    problem: {
      unreachable:
        "Viimasel kontrollimisel ei tulnud vastust. Helpovi proovib umbes tunni jooksul uuesti.",
      refused:
        "Viimasel kontrollimisel leiti midagi, mida Helpovi tegijad pole allkirjastanud. Seda ei kasutatud ja praegune versioon töötab edasi.",
      tooNew:
        "Saadaval on uus versioon, mida praegune lugeda ei oska. Käivita serveris helpovi update või installi uusim töölauarakendus.",
      older:
        "Viimasel kontrollimisel leiti versioon, mis on varem nähtust vanem. Seda ei kasutatud.",
    },
    quiet: {
      unreached:
        "Helpovi pole kaks nädalat oma uuenduste aadressiga ühendust saanud, seega võib mõni turvauuendus puudu olla. Kontrolli serveri internetiühendust.",
      old: "Helpovi pole mitu kuud midagi uut leidnud. Kui tead, et uuem versioon on olemas, siis see server võib-olla ei jõua selleni.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Kiireloomuline turvauuendus",
      security: "Turvauuendus",
      ordinary: "Uus versioon",
    },
    when: "Installib end ise, kui sinu Botid on pooleliolevad tööd lõpetanud. Kõige varem: {{from}}. Hiljemalt: {{latest}}.",
    whenQuiet:
      "Installib end ise, kui keegi Helpovit ei kasuta ja sinu Botid on pooleliolevad tööd lõpetanud. Kõige varem: {{from}}. Hiljemalt: {{latest}}.",
    postponed:
      "Edasi lükatud, installib end hiljem ise. Kõige varem: {{from}}. Hiljemalt: {{latest}}.",
    hold: {
      hermes:
        "Vaja on Hermest {{hermes}} või uuemat. Uuenda kõigepealt Hermes, selle leiad altpoolt. Hermese uuendust ei saa tagasi võtta, seepärast ei tee Helpovi seda ise.",
      shared:
        "Sama Hermest kasutab selles arvutis veel üks Helpovi, seepärast see uuendus end ise ei installi. Vali sobiv aeg ja installi see siit.",
      off: "Automaatne installimine on väljas, uuendus ootab sind.",
      takenBack:
        "Keegi läks tagasi eelmisele versioonile, seepärast see uuendus end ise ei installi.",
      failed: "Installimine ebaõnnestus mitu korda, seepärast Helpovi ise enam ei proovi.",
    },
    way: {
      container:
        "See Helpovi töötab Dockeri tõmmisest. Enne uuendamist tee varukoopia ja laadi see alla või kopeeri S3 salvestusruumi. Uuenda siis tõmmist seal, kus seda majutad.",
      noService:
        "Sellel serveril pole taustateenust, seega ei saa see ennast taaskäivitada. Uute versioonide saamiseks käivita serveris helpovi update.",
      development: "See on arenduskoopia. Uued versioonid tulevad koos koodiga.",
      workspace:
        "Kõigi selle serveri tööruumide uuendustega tegeleb serveri esimene tööruum. Uuendusi näed selle seadetes.",
    },
    backUpFirst: "Mine varundamisse",
    notes: "Mis muutub",
    install: "Installi kohe",
    postpone: "Lükka päev edasi",
    installHint:
      "Installimise ajal pole Helpovi minuti või paari jooksul kättesaadav. Botid jätkavad oma tööd.",
    failedAction: "See ei õnnestunud. Leht näitab nüüd tegelikku seisu.",
    running: {
      starting: "Helpovi {{version}} installimine. Ettevalmistus käib…",
      downloading: "Helpovi {{version}} installimine. Allalaadimine käib…",
      checking: "Helpovi {{version}} installimine. Allalaaditud faili kontrollimine…",
      installing:
        "Helpovi {{version}} installimine. Helpovi pole minuti või paari jooksul kättesaadav…",
    },
    lastDone: "Helpovi {{version}} installitud: {{time}}.",
    lastFailed: "Helpovi {{version}} ei õnnestunud installida: {{time}}. {{why}}",
    why: {
      busy: "Samal ajal käis varundamine või mõni muu muudatus. Helpovi proovib uuesti.",
      download: "Allalaadimine jäi pooleli.",
      refused: "Allalaaditud fail polnud allkirjastatud versioon, seepärast seda ei kasutatud.",
      hermes: "Hermes on selle jaoks liiga vana.",
      update: "Eelmine versioon töötab edasi.",
      interrupted: "Installimine katkes, eelmine versioon töötab edasi.",
    },
    automatic: "Installi uuendused automaatselt",
    automaticHint:
      "Helpovi valmistab uued versioonid ette taustal ja läheb neile üle siis, kui keegi seda ei kasuta. Enne ja pärast turvauuendust saad sõnumi.",
    automaticFailed: "Seda ei õnnestunud muuta. Proovi uuesti.",
    tell: {
      willTitle: "Helpovi {{version}} parandab turvaprobleemi",
      willBody:
        "Uuendus installib end ise, kui sinu Botid on pooleliolevad tööd lõpetanud. Kõige varem: {{from}}. Hiljemalt: {{latest}}. Edasi saad selle lükata siin: Seaded > Server.\n\n{{notes}}",
      newTitle: "Helpovi {{version}} on saadaval",
      newBody: "Installi see siis, kui sulle sobib: Seaded > Server.\n\n{{notes}}",
      needsTitle: "Helpovi {{version}} parandab turvaprobleemi ja vajab sind",
      needs: {
        hermes:
          "Vaja on Hermest {{hermes}} või uuemat. Hermese uuendust ei saa tagasi võtta. Ava Seaded > Server, uuenda kõigepealt Hermes ja installi siis Helpovi.",
        shared:
          "Sama Hermest kasutab selles arvutis veel üks Helpovi, seepärast see uuendus end ise ei installi. Vali sobiv aeg ja installi see siin: Seaded > Server.",
        off: "Automaatne installimine on väljas. Installi uuendus siin: Seaded > Server.",
        container:
          "See Helpovi töötab Dockeri tõmmisest. Tee enne varukoopia (Seaded, Varundamine) ja laadi see alla. Uuenda siis tõmmist seal, kus seda majutad.",
        noService: "Installimiseks käivita serveris helpovi update.",
      },
      doneTitle: "Helpovi {{version}} on installitud",
      doneBody: "See asendas versiooni {{from}}. Kõik töötab jälle.",
      failedTitle: "Helpovi {{version}} ei õnnestunud installida",
      failedBody:
        "Edasi töötab versioon {{from}} ja Helpovi ise uuesti ei proovi. Mis juhtus, näed siit: Seaded > Server.",
      failedAgain:
        "Edasi töötab versioon {{from}}. Helpovi proovib ise uuesti. Mis juhtus, näed siit: Seaded > Server.",
      quietTitle: "Helpovil võib uuendusi puudu olla",
      quietBody:
        "See server pole ammu ühtegi värsket uuendusteadet saanud. Põhjuse leiad siit: Seaded > Server.",
    },
  },
  hermesCheck: {
    works: "Kontrollitud: sõnum ja rutiin töötavad",
    chats: "Kontrollitud: rutiin töötab, sõnum mitte",
    routines: "Kontrollitud: sõnum töötab, rutiin mitte",
    chatsAndRoutines: "Kontrollitud: sõnum ja rutiin ei tööta",
    waiting: "Sõnumit ja rutiini proovitakse peagi",
    running: "Sõnumi ja rutiini proovimine…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}, kontrollitud: {{when}}",
    messageSaid: "Hermese teade sõnumi kohta: {{reason}}",
    routineSaid: "Hermese teade rutiini kohta: {{reason}}",
    next: "Selle tõttu peatunud töö ootab. Lehel „Sulle“ saad uuesti kontrollida.",
    cost: "Iga Hermese uuenduse järel saab sinu põhibot ühe lühikese sõnumi ja käivitab ühe rutiini, mis ei saada midagi. Kumbki maksab ühe väikese vooru.",
  },
  hermesUpdate: {
    start: "Uuenda",
    startUntested: "Uuenda ikkagi",
    untested: "Hermes {{version}} on saadaval, kuid seda pole selle Helpoviga veel katsetatud",
    untestedAny: "Uuem Hermes on saadaval, kuid seda pole selle Helpoviga veel katsetatud",
    untestedHint:
      "Katsetatud versiooni saad koos Helpovi uuendusega. Kui uuendad Hermest kohe, võib osa Helpovist lakata töötamast ja Helpovi ei saa Hermese vana versiooni taastada.",
    ahead: "Hermes {{version}} on uuem kui versioonid, millega seda Helpovi on katsetatud",
    aheadFine:
      "Kõik, mida Helpovi Hermesest kasutab, on alles. Kui Hermes käitub mõnes asjas teisiti, siis siit seda ei näe.",
    aheadUnknown: "Helpovi ei saanud kontrollida, kas kõik, mida see Hermesest kasutab, on alles.",
    aheadAffected:
      "Need osad ei pruugi enne Helpovi uuendamist töötada: {{parts}}. Hermes ei paku enam midagi, mida need kasutavad.",
    part: {
      connection: "ühendus Hermesega",
      plugin: "Helpovi lisandmoodul Hermeses",
      chat: "vestlus",
      bots: "Botid",
      groups: "grupid",
      models: "mudelid ja kontod",
      connections: "ühendused",
      passwords: "paroolid ja võtmed",
      abilities: "võimed",
      tasks: "ülesanded",
      routines: "rutiinid",
      memory: "mälu",
      files: "failid",
      messaging: "sõnumirakendused",
      computer: "Bottide arvuti",
      voice: "hääl",
      apps: "rakendused",
      settings: "serveri seaded",
    },
    starting: "Uuendamise alustamine…",
    waiting: "Uuendamine ootab, kuni oma töö lõpetavad: {{names}}. Seni ei muuda Hermes midagi.",
    waitingAnyone:
      "Uuendamine ootab, kuni pooleliolev töö valmis saab. Seni ei muuda Hermes midagi.",
    waitLeft_one: "Kui töö kestab üle {{count}} minuti, jääb uuendamine katki ja midagi ei muutu.",
    waitLeft_other:
      "Kui töö kestab üle {{count}} minuti, jääb uuendamine katki ja midagi ei muutu.",
    stopWork: "Peata nende töö ja uuenda kohe",
    cancel: "Tühista uuendamine",
    cancelling: "Uuendamise tühistamine…",
    updating: "Hermese uuendamine…",
    fitting: "Hermes on uuendatud. Helpovi valmistub seda kasutama…",
    steps: "Hermese sammud",
    passed: "Seda ei saa enam valida.",
    restarting: "Uus Hermes on installitud. Helpovi taaskäivitub, et seda kasutada…",
    restartingVersion: "Hermes {{version}} on installitud. Helpovi taaskäivitub, et seda kasutada…",
    done: "Uus Hermes on valmis ja Botid on jälle kättesaadavad.",
    doneVersion: "Hermes {{version}} on valmis ja Botid on jälle kättesaadavad.",
    note: "Üks asi jäi sinu teha:",
    notReached:
      "Hermes on uuendatud, kuid Helpovi ei saa sellega veel ühendust. Ühenduse parandamine aitab.",
    failed: "Uuendamine jäi pooleli. Kui mõni Bot ei vasta, paranda ühendus.",
    refused: "Hermes ei alustanud uuendamist.",
    lost: "Helpovi ei tea enam, kuidas uuendamine edeneb. Vaata veidi aja pärast uuesti ja paranda ühendus, kui mõni Bot ei vasta.",
    cancelled: "Uuendamine tühistatud. Midagi ei muutunud.",
    notInstalled:
      "See server ei kuulu paigaldusse, mida Helpovi saaks uuendada. Uuenda Hermest seal, kuhu see installiti.",
    elsewhere:
      "Seda Hermest ei uuendata siit, vaid koos sellega, milles see töötab, näiteks konteineri tõmmisega.",
    hermesSays: "Hermese teade",
  },
  whatsNew: {
    title: "Mis on uut",
    heading: "Uut Helpovis {{version}}",
    intro: "Helpovi on uuendatud. Vaata, mis lisandus.",
    row: "Mis on uut",
    rowHint: "Mida see Helpovi versioon juurde tõi",
    done: "Selge",
    open: "Ava",
    notes: {
      restingFaces: {
        title: "Su telefonil on vähem tööd",
        body: "Boti nägu nüüd puhkab, kui midagi ei toimu, nii et telefonirakendus teeb avatud vestluse ajal vähem tööd.",
      },
      appLockTime: {
        title: "Vali, millal telefonirakendus lukustub",
        body: "Kui rakenduse lukk on sees, ei küsita pärast lühikest pilku teise rakendusse enam, kes sa oled. Sina valid, kui kaua võid eemal olla.",
      },
      accessAtHome: {
        title: "Kaugjuurdepääsu on turvalisem muuta",
        body: "Seda saab nüüd muuta ainult arvutis, kus Helpovi töötab, nii et keegi ei katkesta kogemata oma telefoni ühendust.",
      },
      quietUpdates: {
        title: "Uuendused installivad end ise",
        body: "Uued versioonid installitakse nüüd siis, kui keegi Helpovit ei kasuta ja ükski Bot ei tööta. Sina ei pea midagi tegema. Omanik saab selle välja lülitada.",
      },
      worksLocally: {
        title: "Helpovi enda arvutis katkestusi pole",
        body: "Töölauarakendus ei vaja seal enam välist ühendust. Brauseris pakutakse seal võimalust avada sama leht ühe vajutusega ilma selleta.",
      },
      everyDevice: {
        title: "Teavitused jõuavad kõigisse sinu seadmetesse",
        body: "Sinu telefon, brauserid ja töölauarakendus saavad nüüd samad uudised korraga. Kui teavitus kohale ei jõua, saadetakse see uuesti.",
      },
      findSettings: {
        title: "Leia iga seade",
        body: "Seaded on jaotatud kolme ossa ja nende kohal olev otsing avab otsitava kohe õiges kohas.",
      },
      keptForms: {
        title: "Pooleli jäänud tekst jääb alles",
        body: "Sulge uus ülesanne, rutiin või kommentaar poole pealt ja see ootab sind, kui tagasi tuled, kuni rakendus on avatud.",
      },
      openSource: {
        title: "Helpovi on avatud lähtekoodiga",
        body: "Litsents on nüüd Apache 2.0, seega võid Helpovit kasutada, muuta ja jagada, ka oma ettevõttes.",
      },
      remoteBack: {
        title: "Kaugjuurdepääs taastub ise",
        body: "Kui ühendus, mille kaudu Helpovi mujalt avaneb, katkeb, käivitub see ise uuesti. Ka parandamine taastab selle.",
      },
      assistantsDoAll: {
        title: "Sinu enda tehisaruassistent oskab kõike, mida sinagi",
        body: "ChatGPT, Claude ja teised assistendid, kelle ühendad, teavad nüüd, kuidas siin tööd tehakse, ja saavad teha sedasama mis sina, ka failide ja seadetega.",
      },
      loginsFile: {
        title: "Lisa palju sisselogimisandmeid korraga",
        body: "Ekspordi oma paroolid brauserist ja vali fail Boti lehel „Paroolid“. Sina valid, millised sisselogimisandmed Bot saab.",
      },
      fasterChat: {
        title: "Vestluses läheb kiiremini",
        body: "Vasta Boti küsimusele numbriga, too varasemad sõnumid tagasi ülesnoolega ja kirjuta „stopp“, et vastus peatada.",
      },
      lastDay: {
        title: "Rutiinid võivad ise lõppeda",
        body: "Määra rutiinile viimane päev ja pärast seda see enam ei käivitu.",
      },
      safeReturn: {
        title: "Vanemad varukoopiad töötavad ja tagasi minna on turvalisem",
        body: "Helpovi taastab nüüd ka varasemate versioonide varukoopiaid. Eelmisele versioonile tagasi minnes saad tagasi tuua ka oma salvestatud andmed.",
      },
      updateReady: {
        title: "Uuendused valmivad taustal",
        body: "Alates järgmisest uuendusest laadib Helpovi uue versiooni alla ja kontrollib seda juba enne, kui sa selle installid. Nii pead vähem ootama.",
      },
      ownModel: {
        title: "Põhibot jääb oma mudeli juurde",
        body: "Kui valid põhibotile mudeli, kasutab ta seda ka siis, kui muudad teiste Bottide vaikemudelit.",
      },
      saferConnections: {
        title: "Turvanõrkus on kõrvaldatud",
        body: "Keegi internetist oleks võinud Helpovi töö peatada. See versioon kõrvaldab nõrkuse ja sa ei pea midagi tegema.",
      },
      oneYes: {
        title: "Üks jah kogu töö jaoks",
        body: "Kui tööruumil on täielik juurdepääs, saadavad Botid sõnumeid, muudavad kirjeid ja ostavad sinu limiidi piires uuesti küsimata. Annad selle üks kord jaotises „Tegevuspõhimõtted“.",
      },
      findsAndSettles: {
        title: "Põhibot hoolitseb leitu eest",
        body: "Täieliku juurdepääsuga vaatab ta sinu ühendatud kontod üle kolm korda päevas, ajab vajaliku korda ja ütleb sulle teie vestluses.",
      },
      untilDone: {
        title: "Botid jätkavad, kuni töö on tehtud",
        body: "Mitmeastmelise töö puhul jätkab Bot ise, kuni kõik on valmis. Enam pole vaja kirjutada „jätka“.",
      },
      wholeLists: {
        title: "Pikad loendid ühe korraga",
        body: "Bot saab pika loendi igale reale vastata, seda muuta või midagi selle kohta kirjutada ega tee ühtegi rida kaks korda.",
      },
      outsideAssistants: {
        title: "Kasuta Helpovit ChatGPT-st või Claude’ist",
        body: "Ühenda juba kasutatav tehisaruassistent. Ta töötab siin sinu õigustega ja saad ühenduse igal ajal katkestada.",
      },
      freshChat: {
        title: "Alusta vestlust otsast",
        body: "Kirjuta /new, et jätta varasemad sõnumid seljataha. Saad neid endiselt lugeda ja Bot säilitab oma mälu, reeglid ja oskused.",
      },
      workspaceComputers: {
        title: "Botid töötavad ainult tööruumi arvutites",
        body: "Nad saavad täiel määral kasutada arvuteid, kus Helpovi töötab, ja ei tööta kunagi sinu enda telefonis ega arvutis. Nendest kirjutad ja näed tulemusi.",
      },
      mainBotEquips: {
        title: "Põhibot varustab teisi Botte",
        body: "Ta annab neile tööks vajalikud tööriistad ja load sinult küsimata ning teatab sellest pärast. Kui tahad ise otsustada, langeta põhiboti taset tema lehel.",
      },
      botPlugins: {
        title: "Leia oma Botidele lisandmooduleid",
        body: "Sirvi uusi tööriistu ühel lehel ja anna need kõigile Botidele või ainult valitutele.",
      },
      routineSkill: {
        title: "Rutiinid järgivad kirja pandud samme",
        body: "Bot saab kirja panna, kuidas korduvat tööd tehakse ja kontrollitakse. Iga käivitus järgib seda ja tulemust kontrollitakse selle järgi.",
      },
      workAsApp: {
        title: "Rakendus jätkuvale tööle",
        body: "Nädalaid jälgitavate tellimuste, toodete või klientide jaoks saab Bot luua rakenduse, mis hoiab ajalugu alles. Alguses näed seda ainult sina.",
      },
      betterWay: {
        title: "Botid märkavad, kui nad ringi käivad",
        body: "Pika töö käigus peatub Bot ja küsib endalt, kas on olemas parem viis.",
      },
      shorterRules: {
        title: "Reeglid püsivad lühikesed",
        body: "Kui mälu on sees, sõnastab mälubot öösiti ühised reeglid lühemalt. Muudatuste logi säilitab iga varasema teksti.",
      },
      newName: {
        title: "Novogent on nüüd Helpovi",
        body: "Muutus ainult nimi. Sinu Botid, vestlused, failid ja seaded on samad. Installi telefoni Helpovi rakendus ja logi uuesti sisse.",
      },
      botsAfterRestart: {
        title: "Botid tulevad pärast taaskäivitust tagasi",
        body: "Arvuti taaskäivitus või süsteemiuuendus võis jätta kõik Botid kättesaamatuks. Nüüd püsivad sinu Botid ühendatud.",
      },
      nextStep: {
        title: "Maha jääv eesmärk saab järgmise sammu",
        body: "Eesmärgi eest vastutav Bot otsib tööd, mis seda edasi viib, või küsib sinult. Saad eesmärgi igal ajal enda kätte võtta.",
      },
      secondLook: {
        title: "Oluline töö saab teise pilgu",
        body: "Teine Bot kontrollib enne ülesande valmimist arve, mille põhjal inimesed tegutsevad, ja ettevõttest väljuvaid e-kirju. Saad kontrolli ülesandelt eemaldada.",
      },
      leftToBot: {
        title: "Lõpeta samale küsimusele vastamine",
        body: "Pärast viit lihtsat jah-vastust sama liiki küsimusele pakub „Sulle“ jätta selle 90 päevaks Boti hooleks.",
      },
      undoInChat: {
        title: "Võta failimuudatus vestluses tagasi",
        body: "„Võta tagasi“ on nüüd faili või lehte muutnud vastuse kõrval.",
      },
      asksLess: {
        title: "Vaata, kas Botid küsivad sinult vähem",
        body: "Vaata nädalate kaupa, mitu küsimust Bot esitas ja kui palju tema tööd tagasi saadeti.",
      },
      phoneCatchesUp: {
        title: "Telefonirakendus teeb rohkem",
        body: "Planeeri kaarte, käivita rutiine sündmustega, halda inimesi, e-posti ja mälu ning kommenteeri faile telefonist.",
      },
      ownersRead: {
        title: "Omanikud saavad lugeda kõiki vestlusi",
        body: "Omanik saab avada, mida inimesed Botidele ja gruppides kirjutavad, ja ainult lugeda. Liikmed näevad endiselt ainult oma ja nendega jagatud vestlusi.",
      },
      quietTopics: {
        title: "Vaiksed teemad panevad end ise ära",
        body: "Teema, kuhu pole 30 päeva kirjutatud, liigub arhiivi. Kinnitatud ja pooleli töödega teemad jäävad. Kirjuta arhiivitud teemasse ja see on tagasi.",
      },
      botMail: {
        title: "Edasta kiri Botile",
        body: "Omanik ühendab postkasti Botiga Boti lehel. Seejärel edasta talle, mille kallal ta töötama peaks. Kinnita korra aadressid, millelt kirjutad.",
      },
      meetingNotes: {
        title: "Lase Botil kõnes märkmeid teha",
        body: "Saada Bot tema lehelt Google Meeti kõnesse. Pärast loed kokkuvõtet ja otsuseid ning paned ülesanded tahvlile.",
      },
      fileVersions: {
        title: "Mine tagasi varasema faili juurde",
        body: "Kui Bot annab faili uuesti üle, jäävad varasemad versioonid alles. Ava fail, et neid võrrelda või mõni tagasi panna.",
      },
      mailStyle: {
        title: "Botid oskavad kirjutada kirju sinu moodi",
        body: "Vali saadetud kirjad ja sinu Botid õpivad, kuidas sa tervitad, vastad ja lõpetad. Sina otsustad, mis neil alles jääb.",
      },
      nameThings: {
        title: "Viita @ abil teemale, ülesandele või failile",
        body: "Kirjuta Boti vestluses @ ja vali, mida mõtled. Bot loeb siis just seda.",
      },
      decideAlone: {
        title: "Vali, kui palju Botid üksi otsustavad",
        body: "Määra kogu ettevõttele, tiimile või ühele Botile „Juhendatud“, „Standardne“ või „Iseseisev“. Juhendatud Boti sõnumid välistele inimestele ootavad sind mustanditena.",
      },
      sendsOutside: {
        title: "Botid saadavad nüüd välistele inimestele",
        body: "Kui töö taga seisab keegi ettevõttest, läheb Boti sõnum välja ja pannakse kirja lehel „Otsused“. Töö, mille alustas väline sõnum, ootab endiselt mustandina. Omanik saab tegevuspõhimõtetes kõik sõnumid kinni pidada.",
      },
      peopleRights: {
        title: "Anna inimestele täpselt see, mida vaja",
        body: "Omanikud pääsevad iga Botini. Liikmele saab eraldi lubada Botte luua, töökausta kasutada, eelarveid määrata või inimesi kutsuda.",
      },
      freshData: {
        title: "Vanad andmed ei jää enam märkamata",
        body: "Loetle andmed, millele sinu ettevõte toetub, Bot, kes neid hoiab, ja kui vanaks need võivad minna. Kui need on liiga vanad, saab see Bot ülesande neid ajakohastada.",
      },
      routineChecked: {
        title: "Bot saab kontrollida rutiini tulemusi",
        body: "Vali Bot, kes loeb rutiini iga tulemust ja küsib parandusi. Pärast kahte parandust otsustab inimene. Ebaõnnestunud rutiin antakse kõrgemal olevale Botile.",
      },
      signInCode: {
        title: "Kood pärast parooli",
        body: "Lisa autentimisrakendus lehel „Sisselogimine ja turvalisus“. Parooliga sisselogimisel küsitakse siis ka selle koodi.",
      },
      ownLayout: {
        title: "Korralda vestlus oma moodi",
        body: "Peida mõlemad külgribad, kinnita vestlusi loendi algusse ja vali, kui laiad on sõnumid. Sinu teised seadmed teevad sama.",
      },
      menuBarPanel: {
        title: "Sinu Botid Maci menüüribal",
        body: "Töölauarakenduse menüüriba ikoon avab paneeli sinu tööruumide, nende Botide ja kiirvestlusega.",
      },
      makingBot: {
        title: "Vaata, kuidas uus Bot valmis saab",
        body: "Kui Hermes seadistab uut Botti, näitab Boti leht iga valminud sammu. Võid lehelt lahkuda, Bot saab ikka valmis.",
      },
      languageLook: {
        title: "Sinu keel ja kujundus algusest peale",
        body: "Uus inimene valib kõigepealt oma seadme keele ja kujunduse. Alguses on keel sama mis seadmes või, kui seda pole, inglise keel.",
      },
      securityUpdates: {
        title: "Turvauuendused installivad end ise",
        body: "Helpovi installib nüüd oma turvauuendused ise ja annab sellest omanikule teada. Kui see pole võimalik, näiteks Dockeris, näeb omanik teadet, mis ütleb, mida teha. Omanik saab automaatse installimise välja lülitada siin: Seaded > Server.",
      },
      botsCall: {
        title: "Botid võivad sulle helistada",
        body: "Bot võib sulle Helpovis helistada, kui oled seda palunud või kui asi on oluline. Sina valid, millised Botid võivad helistada ja millal.",
      },
      setupInChat: {
        title: "Seadista Helpovi Botiga vesteldes",
        body: "Põhibot aitab omanikul Helpovi vestluses samm-sammult seadistada ja teeb pärast nõusolekut suurema osa ise ära.",
      },
      designedCards: {
        title: "Botid teevad ilusamaid kaarte",
        body: "See, mida Bot vastusesse joonistab, on nüüd kaardil, mille servades on ruumi ning millel on oma fondid ja ikoonid. Botid alustavad viieteistkümnest valmis kujundusest ja saavad teada, kui tekst oli raskesti loetav või ulatus kaardist välja.",
      },
      cardsEverywhere: {
        title: "Joonistatud kaardid ei oota midagi mujalt",
        body: "Boti joonistatud kaart ei oota enam fonte ega stiile teiselt saidilt. Seda näeb ka siis, kui avad Helpovi aadressil, millel pole https-i.",
      },
      repliesStay: {
        title: "Vastused jäävad paigale",
        body: "Vastus või sellest täisekraanil avatud leht ei sulgu ega kao enam hetkeks, kui Bot alustab kohe järgmist vastust.",
      },
      onAMac: {
        title: "Macis läbi proovitud",
        body: "Helpovi on nüüd töötanud Apple’i kiibiga Macis: töölauarakendus, taustal töötav server, uuendused ja Cloudflare Tunnel.",
      },
      pullToRefresh: {
        title: "Tõmba telefonis alla, et leht uuesti laadida",
        body: "Telefoni avakuvale lisatud rakenduses tõmba lehte ülaservast alla ja see laaditakse uusima versiooniga uuesti.",
      },
      pagesAfterUpdate: {
        title: "Lehed avanevad ka pärast uuendamist",
        body: "Enne uuendamist lahti jäänud leht laadib uue versiooni ise ega jää enam veateate taha kinni.",
      },
      memoryCap: {
        title: "Mälu töötab rohkemate mudelitega",
        body: "Mälu küsib nüüd igalt mudelilt vastust just nii, nagu see mudel ootab. Nii saab mälu vestlustest õppida ka selliste mudelitega nagu DeepSeek.",
      },
      notePlaces: {
        title: "Teavitused viivad õigesse kohta",
        body: "Boti vastuse teavitus avab vestluse selle vastuse juurest, ka telefoni avakuvale lisatud rakenduses. Kui Bot palub arvuti juhtimise üle võtta, avaneb teavitusest see palve.",
      },
      memoryFormat: {
        title: "Mälu õpib rohkemate mudelitega",
        body: "Kui mälu mudel ei toeta vastuse vormingut, mida mälu küsib, vastab see nüüd ilma selleta. Nii jääb vestlustest õpitu meelde.",
      },
      liveChat: {
        title: "Vastused, mida saab jälgida",
        body: "Näed vastust samal ajal, kui Bot seda kirjutab, ka telefonis. Muudetud sõnum on kohe näha ja Boti sammude teksti saab kopeerida.",
      },
      pauseAll: {
        title: "Kõik pausile",
        body: "Üks lüliti paneb kõik Botid pausile: rutiinid ja uued tööd ootavad, kuni keegi jätkab, ning pooleliolev töö tehakse lõpuni.",
      },
      forYou: {
        title: "„Sulle“ on nüüd loend",
        body: "Kõik, mis sind ootab, on ühes loendis, uuemad eespool. Iga asi avaneb loendi kõrval, vastad sealsamas ja saad vastuse tagasi võtta.",
      },
      views: {
        title: "Vaated Boti andmetele",
        body: "Botid saavad vastustes tulemusi näidata salvestatud vaadetega. Tööruumi vaateid saad vaadata ja eemaldada lehel „Vaated“.",
      },
      calls: {
        title: "Kõned, mis kuulavad sind reaalajas",
        body: "Kõnes kuuleb Bot sind juba rääkimise ajal, vastab sinu keeles ja hakkab rääkima enne, kui kogu heli on valmis.",
      },
      planBudget: {
        title: "Kui palju tellimusest alles on",
        body: "Kui Bot kasutab tellimust, näed lehel „Eelarve“, kui palju sellest alles on.",
      },
      restoreBackup: {
        title: "Taasta varukoopia rakenduses",
        body: "Lehel „Varundamine“ saad tööruumi varukoopiast ise taastada või lasta seda teha Botil.",
      },
      usageHistory: {
        title: "Kasutuse ajalugu",
        body: "Bottide kulud ja kasutatud tokenid teenuse, mudeli ja Boti kaupa 7, 30 või 90 päeva jooksul.",
      },
      pageLinks: {
        title: "Lingid õigele lehele",
        body: "Kui Bot juhatab sind mõne seadeni, avab link selle lehe rakenduses. Kui link on sõnumis üksi, näed seda kaardina.",
      },
      reviews: {
        title: "Vaata Boti variandid ükshaaval üle",
        body: "Kiida iga variant heaks, muuda seda kommentaariga või jäta vahele ja saada siis kõik korraga ära.",
      },
      tasksLine: {
        title: "Boti lõpetamata ülesanded vestluse kohal",
        body: "Sõnumivälja kohal on rida sellega, mis Botil veel teha on. Iga ülesande saab sealt avada.",
      },
      learning: {
        title: "Vali, kuidas Bot õpib",
        body: "Boti mälu lehel saad iseseisva õppimise sisse või välja lülitada või lasta Botil enne meeldejätmist küsida.",
      },
      filePanel: {
        title: "Failid avanevad vestluse kõrval",
        body: "Boti antud fail avaneb külgpaanil, nii et saad seda lugeda vestlusest lahkumata.",
      },
    },
  },
  about: {
    title: "Teave",
    versionRow: "Versioon",
    hermes: "Hermes",
    connection: "Ühendus",
    connected: "Ühendatud",
    notConnected: "Pole ühendatud",
    chats: "Kus sinu vestlused on",
    chatsLine: "Selle serveri Hermeses.",
    license: "Litsents",
    licenseLine: "Apache License 2.0. Helpovi on tasuta ja avatud lähtekoodiga, ka ettevõtetele.",
    diagnostics: "Laadi alla diagnostikafail",
    diagnosticsPreparing: "Ettevalmistamine…",
    diagnosticsFooter:
      "Versioonid ja seaded kasutajatoe jaoks. Võtmete kohta on kirjas ainult see, kas need on määratud. Sõnumeid, mälu ega faile selles pole. Midagi ei saadeta kuhugi.",
    diagnosticsFailed: "Diagnostikafaili ei õnnestunud ette valmistada. Proovi uuesti.",
  },
};
