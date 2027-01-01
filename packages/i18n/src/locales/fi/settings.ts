import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "Asetukset",
  loadError:
    "Palvelimeen ei saada yhteyttä juuri nyt. Tarkista, että se on käynnissä, ja yritä uudelleen.",
  hermesOffline:
    "Hermekseen ei saada yhteyttä juuri nyt. Tarkista, että se on käynnissä, ja yritä uudelleen.",
  repair: {
    intro:
      "Korjaus etsii Hermeksen uudelleen, päivittää sen yhdyskäytäväpalvelun ja tarkistaa yhteyden. Työtilan tiedot säilyvät ennallaan.",
    start: "Korjaa yhteys",
    running: "Korjataan…",
    reason: "Hermeksen viesti",
    done: "Korjattu. Helpovi saa taas yhteyden Hermekseen.",
    restarting: "Korjattu. Helpovi käynnistyy uudelleen ja ottaa korjauksen käyttöön…",
    notDone: "Helpovi ei vieläkään saa yhteyttä Hermekseen. Syy näkyy yllä viimeisissä vaiheissa.",
    failed: "Korjaus jäi kesken. Yritä uudelleen.",
    notInstalled: "Tätä palvelinta ei ole asennettu niin, että Helpovi voisi korjata sen.",
  },
  readOnly: "Vain omistaja voi muuttaa tätä.",
  mainBot: {
    fallback: "Pääbottisi",
  },
  sections: {
    label: "Asetusten osiot",
    setup: "Käyttöönotto",
    account: "Tili",
    company: "Työtila",
    models: "Mallit",
    notifications: "Ilmoitukset",
    security: "Tietoturva",
    assistants: "Tekoälyavustajat",
    remoteAccess: "Etäkäyttö",
    backups: "Varmuuskopiointi",
    memory: "Muisti",
    server: "Palvelin",
    changes: "Muutoshistoria",
    deleted: "Poistetut",
    about: "Tietoja",
  },
  groups: {
    you: "Sinä",
    workspace: "Työtila ja Botit",
    server: "Palvelin ja pääsy",
  },
  search: {
    label: "Hae asetuksista",
    results: "Löytyneet asetukset",
    found_one: "{{count}} asetus löytyi",
    found_other: "{{count}} asetusta löytyi",
    none: "Ei hakua vastaavia asetuksia. Kokeile toista sanaa.",
    everywhere: "Hae koko Helpovista",
  },
  frame: {
    person: "{{name}}, {{title}}",
    line: "{{company}} · {{person}}",
  },
  index: {
    titleEmail: "{{title}} · {{email}}",
    services_one: "{{count}} palvelu",
    services_other: "{{count}} palvelua",
    quiet: "Hiljaista {{start}}–{{end}}",
    devices_one: "{{count}} laite",
    devices_other: "{{count}} laitetta",
    version: "Versio {{version}}",
    serverHealthy: "Toimii hyvin",
    serverDegraded: "Vaatii huomiota",
    serverUnreachable: "Ei yhteyttä Hermekseen",
  },
  account: {
    title: "Tili",
    intro: "Nimesi ja kuvasi näkyvät tämän työtilan ihmisille.",
  },
  company: {
    title: "Työtila",
    intro: "Nimi, väri ja logo näkyvät samanlaisina kaikille tässä työtilassa.",
    name: "Nimi",
    nameHint: "Näkyy työtilan kuvakkeen vieressä, valikoissa ja Työtila-sivulla.",
    nameFailed: "Nimi ei tallentunut. Yritä uudelleen.",
    saveName: "Tallenna nimi",
    timeZone: "Aikavyöhyke",
    timeZoneNote:
      "Uudet rutiinit ja viikkoraportit noudattavat tätä aikaa. Nykyiset rutiinit pysyvät omassa ajassaan.",
    timeZoneFailed: "Aikavyöhyke ei tallentunut. Yritä uudelleen.",
    contents: "Tässä työtilassa",
    teams: "Tiimit",
    budget: "Budjetti",
    monthlyLimit: "Kuukausiraja",
    noLimit: "Ei rajaa",
    spent: "Kulut tässä kuussa",
    spentShare: "{{spent}} · {{share}} %",
  },
  rows: {
    models: "Mallit",
    modelsNone: "Ei vielä malleja",
    bots: "Botit",
    people: "Ihmiset",
    transfer: "Siirto ja luovutus",
    backupsOn: "Käytössä",
    backupsOff: "Pois käytöstä",
  },
  chat: {
    title: "Keskustelu",
    steps: "Näytä vaiheet, kun Botti työskentelee",
    stepsNote:
      "Kun tämä on pois päältä, näkyvissä on vain viimeisin vaihe. Kaikki tulevat näkyviin napauttamalla.",
    lookout: "Näytä sivuhuomautuksia, kun Botti työskentelee",
    lookoutNote:
      "Kun Botti on tehnyt sinulle pidemmän työn, se vilkaisee keskustelun läpi ja voi nostaa esiin yhden asian, jonka ohittaminen harmittaisi. Tähän käytetään Botin omaa mallia.",
    suggest: "Ehdota seuraavaa viestiäni",
    suggestNote:
      "Vastauksen jälkeen tyhjässä viestikentässä näkyy, mitä voisit kysyä seuraavaksi. Se lähtee vain, kun lähetät sen. Jokainen ehdotus on yksi lyhyt pyyntö Botin omalle mallille, ja se maksaa hieman.",
  },
  appearance: {
    title: "Ulkoasu",
    theme: "Teema",
    system: "Järjestelmä",
    light: "Vaalea",
    dark: "Tumma",
    sample: "A",
    textSize: "Tekstin koko",
    small: "Pieni teksti",
    default: "Tekstin oletuskoko",
    large: "Suuri teksti",
    larger: "Suurempi teksti",
    largest: "Suurin teksti",
    note: "Tallentuu tilillesi, joten ulkoasu on sama kaikilla laitteilla, joilla kirjaudut sisään.",
    columnsNote: "Vain sivu jää näytölle. Palauta ne näppäimillä {{keys}}",
    companyColour: "Työtilan väri",
    companyColourNote:
      "Valikon yläreunan kuvake näkyy kaikille tässä värissä. Valitse väri, josta erotat työtilasi toisistaan.",
    companyColourFailed: "Väri ei vaihtunut. Yritä uudelleen.",
    companyLogo: "Työtilan logo",
    companyLogoNote:
      "Logo näkyy kaikille leveän näytön vasemmassa reunassa, selaimen välilehdessä ja työpöytäsovelluksen työtilaluettelossa.",
    companyLogoFailed: "Logo ei vaihtunut. Yritä uudelleen.",
  },
  picture: {
    choose: "Valitse kuva",
    change: "Vaihda",
    remove: "Poista",
    unreadable: "Helpovi ei pysty avaamaan tiedostoa kuvana. Valitse PNG, JPEG, WebP tai SVG.",
  },
  profile: {
    title: "Profiili",
    picture: "Kuvasi",
    pictureNote: "Näkyy nimesi vieressä kaikille tässä työtilassa.",
    pictureFailed: "Kuva ei vaihtunut. Yritä uudelleen.",
    name: "Nimi",
    nameHint: "Nimi, jolla näyt muille tässä työtilassa.",
    nameEmpty: "Kirjoita nimi.",
    nameFailed: "Nimi ei vaihtunut. Yritä uudelleen.",
    save: "Tallenna",
    email: "Sähköpostiosoite",
  },
  language: {
    title: "Kieli",
    beta: "{{name}} (beta)",
  },
  timeZone: {
    title: "Aikavyöhyke",
    note: "Ajat näytetään ja asetetaan tämän aikavyöhykkeen mukaan.",
    device: "Automaattinen ({{zone}})",
    server: "Palvelimen aika",
    company: "Työtilan aika",
  },
  signOut: "Kirjaudu ulos",
  signingOut: "Kirjaudutaan ulos…",
  signOutFailed: "Uloskirjautuminen ei onnistunut. Tarkista yhteys ja yritä uudelleen.",
  backups: {
    title: "Varmuuskopiointi",
    intro:
      "Helpovi varmuuskopioi aikataulusi mukaan työtilan tiedot, tilit, työkansion ja muistin. Mukaan tulevat myös jokaisen yhdistetyn tietokoneen Botit, keskustelut ja rutiinit.",
    unavailable:
      "Tämä palvelin toimii ilman asennuskansiota, joten se ei tee varmuuskopioita. Pysäytä Helpovi ja kopioi sen datakansio itse.",
    unavailableRestore:
      "Palaa aiempaan tilaan pysäyttämällä Helpovi, palauttamalla datakansio omasta kopiostasi ja käynnistämällä se uudelleen.",
    off: {
      title: "Varmuuskopioi työtila säännöllisesti",
      body: "Jokainen varmuuskopio salataan palautusavaimella, joka on vain sinulla. Ilman avainta varmuuskopiota ei avaa kukaan, ei edes Helpovi.",
      start: "Ota varmuuskopiointi käyttöön",
      bodyKept:
        "Varmuuskopiointi jatkuu aiemmin tallentamallasi palautusavaimella. Jos sinulla ei ole sitä enää, luo uusi.",
      resume: "Ota käyttöön tallennetulla avaimella",
    },
    key: {
      title: "Palautusavaimesi",
      body: "Säilytä avain salasananhallinnassa tai tulosta se ja pane varmaan talteen. Se avaa kaikki tästä eteenpäin tehdyt varmuuskopiot. Helpovi ei säilytä avainta eikä voi näyttää sitä uudelleen.",
      replacing:
        "Aiemmat varmuuskopiot avautuvat edelleen vain vanhalla avaimella. Säilytä se, kunnes ne on poistettu.",
      copy: "Kopioi",
      copied: "Kopioitu",
      save: "Tallenna tiedostona",
      fileName: "helpovi-palautusavain.txt",
      fileText:
        "# Helpovin palautusavain\n# Avaa tällä avaimella tehdyt varmuuskopiot: helpovi restore --key-file <tämä tiedosto> tai age -d -i <tämä tiedosto>.\n{{key}}\n",
      saved: "Tallensin palautusavaimen",
      turnOn: "Ota varmuuskopiointi käyttöön",
      useNew: "Käytä uutta avainta",
      cancel: "Peruuta",
      failed: "Avainta ei voitu luoda. Yritä uudelleen.",
      gone: "Tämän jälkeen on luotu toinen palautusavain, joten varmuuskopiot eivät käytä tätä. Luo uusi avain ja tallenna se.",
    },
    status: {
      title: "Tila",
      last: "Viimeisin varmuuskopio",
      never: "Ei vielä",
      next: "Seuraava varmuuskopio",
      soon: "Muutaman minuutin päästä",
      running: "Varmuuskopioidaan",
      now: "Varmuuskopioi nyt",
      failed: "Viimeisin varmuuskopiointi epäonnistui",
    },
    steps: {
      hermes: "Varmuuskopioidaan Botteja",
      database: "Varmuuskopioidaan Helpovin tietoja",
      memory: "Varmuuskopioidaan muistia",
      archive: "Salataan varmuuskopiota",
      folder: "Kopioidaan kansioon",
      s3: "Lähetetään tallennustilaan",
    },
    problems: {
      off: "Varmuuskopioilla ei ole vielä palautusavainta.",
      notInstalled: "Tämä palvelin ei tee varmuuskopioita.",
      busy: "Toinen varmuuskopiointi tai palautus on käynnissä. Yritä uudelleen, kun se on valmis.",
      changed:
        "Botit työskentelivät, kun varmuuskopiota tehtiin, joten kopiota ei säilytetty. Yritä uudelleen, kun ne ovat valmiit.",
      hermes:
        "Hermes ei pystynyt varmuuskopioimaan tietojaan. Tarkista, että se on käynnissä, ja yritä uudelleen.",
      database: "Helpovin tietoja ei voitu lukea.",
      archive: "Varmuuskopiota ei voitu kirjoittaa. Tarkista palvelimen vapaa levytila.",
    },
    missingMachines:
      "Viimeisimmästä varmuuskopiosta puuttuu vähintään yhden pariliitetyn tietokoneen tietoja. Yhdistä tietokoneet uudelleen ja tee uusi varmuuskopio, ennen kuin palautat työtilan.",
    missingMemory:
      "Muistin tietokanta puuttuu viimeisimmästä varmuuskopiosta, koska muistin palvelu ei ollut käynnissä. Sen tila näkyy kohdassa Asetukset > Muisti.",
    missingHermesFiles:
      "Hermes jätti viimeisimmästä varmuuskopiosta pois muutaman tiedoston. Kaikki muu on mukana.",
    missingMemoryElsewhere:
      "Muisti toimii omana palvelunaan, jota Helpovi ei voi varmuuskopioida täältä, joten sen tietokanta ei ole varmuuskopiossa. Varmuuskopioi se siellä, missä se toimii. Palautus jättää sen ennalleen.",
    sameVolume:
      "Helpovi toimii kontissa, ja nämä varmuuskopiot ovat samalla levyllä kuin työtila. Jos levy menetetään, ne häviävät mukana. Ota alta käyttöön ”Kopioi S3-tallennustilaan” tai lataa varmuuskopio ja säilytä se muualla.",
    leftOut: {
      title: "Ei varmuuskopiossa",
      signIns:
        "Sivustot, joille Botit ovat kirjautuneet selaimessaan. Kirjaa ne uudelleen palautuksen jälkeen.",
      downloads:
        "Se, minkä Bottien työkalut voivat ladata uudelleen, kuten paikalliset mallit, ohjelmat ja välimuistit. Ensimmäinen käyttö palautuksen jälkeen kestää kauemmin.",
      memory: "Muistipalvelun tietokanta, jota Helpovi ei itse ylläpidä.",
    },
    folderFailed: "Viimeisintä varmuuskopiota ei voitu kopioida kansioon.",
    s3Failed: "Viimeisintä varmuuskopiota ei voitu lähettää tallennustilaan.",
    kept: {
      title: "Palvelimella",
      footer_one: "Palvelimen kansiossa {{location}}. Kussakin paikassa säilyy vain uusin.",
      footer_other:
        "Palvelimen kansiossa {{location}}. Kussakin paikassa säilyy {{count}} uusinta.",
      incomplete: "Vajaa varmuuskopio",
      memory: "muisti mukana",
      beforeRestore: "tehty ennen palautusta",
      download: "Lataa varmuuskopio: {{date}}",
      none: "Ensimmäinen varmuuskopio ilmestyy tähän, kun se on valmis.",
    },
    schedule: {
      title: "Aikataulu",
      shortcuts: "Pikavalinnat",
      nightly: "Joka yö klo 4.00",
      sixHours: "6 tunnin välein",
      hourly: "Joka tunti",
      weekly: "Sunnuntaisin klo 4.00",
      custom: "Mukautettu",
      clock: "Palvelimen ajassa ({{zone}}).",
      label: "Cron-lauseke",
      hint: "Minuutti, tunti, kuukauden päivä, kuukausi ja viikonpäivä palvelimen ajassa ({{zone}}).",
      next: "Seuraavaksi: {{runs}}.",
      invalid:
        "Tämä aikataulu ei toimi. Kirjoita viisi kenttää, esimerkiksi 0 4 * * *, joka tarkoittaa joka yö klo 4.00.",
      save: "Tallenna",
      footer:
        "Jos varmuuskopio jää väliin palvelimen ollessa sammuksissa, se tehdään heti, kun palvelin on taas päällä. Painikkeella ”Varmuuskopioi nyt” teet varmuuskopion milloin vain.",
    },
    keep: {
      title: "Säilytys",
      label: "Varmuuskopioita kussakin paikassa",
      roomLabel: "Enimmäistila kussakin paikassa (Gt)",
      roomHint:
        "Jätä tyhjäksi, jos et halua rajaa. Vanhimmat poistetaan ensin, ja uusin säilyy, vaikka se olisi rajaa suurempi.",
      roomInvalid: "Kirjoita gigatavut kokonaislukuna tai jätä tyhjäksi.",
      hint: "Vanhin poistetaan, kun uusi tehdään.",
      invalid: "Kirjoita kokonaisluku väliltä 1–{{max}}.",
      save: "Tallenna",
    },
    folder: {
      title: "Kopioi kansioon",
      footer:
        "Kansio palvelimen tietokoneella, esimerkiksi toisella levyllä tai synkronointisovelluksen kansiossa. Jokainen varmuuskopio kopioidaan myös sinne.",
      label: "Kansio",
      hint: "Olemassa olevan kansion koko polku, esimerkiksi /mnt/backup/helpovi",
      none: "Ei kansiota",
      save: "Tallenna",
      remove: "Lopeta kopiointi",
      unwritable:
        "Helpovi ei voi kirjoittaa tähän kansioon. Tarkista, että kansio on olemassa ja että palvelimella on siihen kirjoitusoikeus.",
    },
    s3: {
      title: "Kopioi S3-tallennustilaan",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2 tai mikä tahansa tallennustila, jossa on S3-rajapinta. Jokainen varmuuskopio lähetetään myös sinne salattuna.",
      endpoint: "Päätepiste",
      endpointHint:
        "Esimerkiksi https://<account>.r2.cloudflarestorage.com tai https://s3.eu-central-1.amazonaws.com",
      region: "Alue",
      regionHint: "Cloudflare R2: auto",
      bucket: "Säilö",
      prefix: "Kansio säilössä",
      prefixHint: "Valinnainen, loppuun /, esimerkiksi helpovi/",
      accessKeyId: "Käyttöavaimen tunnus",
      secretAccessKey: "Salainen käyttöavain",
      secretKept: "Jätä tyhjäksi, jos haluat säilyttää tallennetun avaimen",
      save: "Tarkista ja tallenna",
      remove: "Lopeta lähetys",
      refused:
        "Tallennustila ei hyväksynyt avaimia ({{code}}). Tarkista säilö ja avaimen oikeudet.",
      unreachable: "Tallennustilaan ei saatu yhteyttä. Tarkista päätepiste.",
      needsSecret: "Kirjoita salainen käyttöavain.",
    },
    recovery: {
      title: "Palautusavain",
      newKey: "Luo uusi palautusavain",
      newKeyHint: "Jos joku muu on voinut nähdä nykyisen avaimen",
    },
    turnOff: "Poista varmuuskopiointi käytöstä",
    turnedOff: "Varmuuskopiointi on pois käytöstä",
    undo: "Kumoa",
    saved: "Varmuuskopioinnin asetukset tallennettu",
    row: {
      failed: "Viimeisin epäonnistui",
      copyFailed: "Kopiointi epäonnistui",
    },
    tell: {
      title: "Varmuuskopiointi ei toimi",
      copyTitle: "Varmuuskopioita ei kopioida",
      body: "{{why}} Helpovi yrittää uudelleen seuraavana ajastettuna aikana. Katso, mitä tarvitaan: [Asetukset > Varmuuskopiointi](/settings/backups).",
    },
    restore: {
      title: "Palautus",
      footer:
        "Helpovi varmuuskopioi ensin tämän palvelimen, jotta voit kumota palautuksen. Palautus korvaa työtilan tiedot ja kirjaa kaikki ulos. Jos joltakulta on otettu Botti pois varmuuskopion jälkeen, hän ei saa sitä takaisin. Uudella tietokoneella vain omistajat pitävät aluksi Bottinsa. Kun painat ”Kumoa” tiimikaavion kohdassa ”Kaavion viimeisimmät muutokset”, kaikki saavat omansa takaisin kerralla.",
      pairing:
        "Avaa Helpovin työpöytäsovellus jokaisella pariliitetyllä tietokoneella. Käytä palautetusta varmuuskopiosta sen tietokoneen omaa arkistoa ja työtilasta saatavaa uutta pariliitoskoodia.",
      start: "Palauta varmuuskopio",
      startHint:
        "Palvelimelta, kansiosta, tallennustilasta tai tällä laitteella olevasta tiedostosta",
      container:
        "Helpovi toimii tässä kontissa. Palautus pysäyttää kontin ja asettaa varmuuskopion paikalleen, kun se käynnistyy uudelleen. Docker ja Coolify käynnistävät sen itsestään, ellei uudelleenkäynnistys ole pois käytöstä. Silloin käynnistä se itse.",
      noService: {
        title: "Tämä palvelin ei voi käynnistää itseään uudelleen",
        body: "Helpovi pysähtyy palautuksen ajaksi, eikä täällä ole palvelua, joka käynnistäisi sen uudelleen. Suorita palvelimen tietokoneella komento helpovi restore ja anna sille varmuuskopion tiedosto.",
      },
      last: "Viimeisin palautus",
      stages: {
        fetching: "Ladataan varmuuskopiota tallennustilasta",
        opening: "Avataan varmuuskopiota",
        undoPoint: "Varmuuskopioidaan nykyinen tilanne, jotta palautuksen voi kumota",
        stopping: "Pysäytetään Helpovi ja sen Botit",
        hermes: "Palautetaan Botteja",
        database: "Palautetaan Helpovin tietoja",
        workspace: "Palautetaan työkansiota",
        memory: "Palautetaan muistia",
        starting: "Käynnistetään Helpovi uudelleen",
      },
      restarting:
        "Helpovi on pysäytetty palautuksen ajaksi. Tämä sivu jatkaa itsestään, kun se on taas käynnissä.",
      done: "Palvelin palautettiin varmuuskopiosta: {{date}}.",
      undo: "Jos haluat kumota palautuksen, palauta sitä ennen tehty varmuuskopio ({{backup}}) samalla palautusavaimella.",
      changedUndo:
        "Osa varmuuskopiosta on jo palautettu. Jos haluat palata aiempaan, palauta ennen palautusta tehty varmuuskopio ({{backup}}) samalla palautusavaimella.",
      hermesNote: "Hermes jätti joitakin tiedostoja pois.",
      hermesSays: "Hermeksen viesti",
      workspaceAside: "Aiempi työkansio on nyt palvelimella nimellä {{folder}}.",
      memoryFailed:
        "Muistia ei voitu palauttaa. Kohdassa Asetukset > Muisti näkyy, mitä se tarvitsee.",
      signIn:
        "Helpovi on taas käynnissä, ja siinä ovat varmuuskopion tilit. Kirjaudu jollakin niistä varmuuskopion aikaisilla kirjautumistiedoilla, niin näet, miten palautus päättyi.",
      signInAction: "Kirjaudu sisään",
      notBack:
        "Helpovi ei ole vielä palannut. Lataa tämä sivu uudelleen muutaman minuutin kuluttua. Jos se ei palaa, käynnistä Helpovi tai sen kontti palvelimen tietokoneella.",
      problems: {
        notInstalled: "Tällä palvelimella ei ole asennusta, jonka voisi palauttaa.",
        noService:
          "Mikään palvelu ei käynnistä tätä palvelinta uudelleen palautuksen jälkeen. Suorita palvelimen tietokoneella komento helpovi restore.",
        busy: "Varmuuskopiointi tai toinen palautus on käynnissä. Yritä uudelleen, kun se on valmis.",
        updating: "Hermestä päivitetään. Palauta varmuuskopio, kun päivitys on valmis.",
        noFile: "Varmuuskopio ei ole enää paikallaan. Valitse se uudelleen.",
        fetch:
          "Varmuuskopiota ei voitu ladata tallennustilasta. Tarkista kohta ”Kopioi S3-tallennustilaan” ja yritä uudelleen.",
        wrongKey: "Tämä palautusavain ei avaa varmuuskopiota.",
        notABackup:
          "Helpovi ei pystynyt vahvistamaan tätä varmuuskopiota. Valitse toinen, täydellinen varmuuskopio.",
        otherVersion:
          "Varmuuskopion on tehnyt uudempi Helpovin tai Hermeksen versio, joten mitään ei muutettu. Päivitä ensin tämä Helpovi ja palauta varmuuskopio sen jälkeen.",
        otherAccess:
          "Täkäläiset tilit tai oikeudet ovat muuttuneet tämän varmuuskopion jälkeen, tai se on toisesta työtilasta, joten mitään ei muutettu. Palauta se uuteen, tyhjään Helpoviin ennen kuin kukaan luo siellä tilin.",
        undoPoint:
          "Nykyistä tilannetta ei voitu varmuuskopioida ensin, joten mitään ei palautettu.",
        hermesRefused:
          "Hermes ei hyväksynyt varmuuskopiota eikä palauttanut mitään. Tämä Helpovi on ennallaan.",
        failed: "Palautus jäi kesken.",
        lost: "Palautus päättyi, mutta lopputuloksesta ei ole tietoa.",
      },
      sheet: {
        title: "Palauta varmuuskopio",
        description: "Valitsemasi varmuuskopio korvaa tämän palvelimen työtilan tiedot.",
        backup: "Varmuuskopio",
        choose: "Valitse varmuuskopio",
        loadFailed: "Varmuuskopioita ei voi näyttää juuri nyt.",
        none: "Täällä ei ole vielä varmuuskopioita. Lähetä sellainen tältä laitteelta.",
        incomplete:
          "Työtilan palautukseen tarvitaan täydellinen varmuuskopio. Valitse toinen varmuuskopio tai lähetä tiedosto.",
        unverified: "Vahvistamaton",
        checkOnOpen:
          "Tätä tiedostoa ei ole vahvistettu. Helpovi tarkistaa sen palautusavaimellasi, ennen kuin mitään korvataan.",
        places: {
          here: "Palvelimella",
          folder: "Kansiossa",
          s3: "Tallennustilassa",
        },
        unread: {
          folder:
            "Kansiota, johon varmuuskopiot kopioidaan, ei voitu lukea, joten sen varmuuskopiot eivät näy tässä.",
          s3: "Tallennustilaan ei saatu yhteyttä, joten sen varmuuskopiot eivät näy tässä.",
        },
        upload: "Lähetä varmuuskopiotiedosto",
        uploading: "Lähetetään {{name}}: {{percent}}",
        uploaded: "Tältä laitteelta: {{name}}",
        uploadFailed: "Lähetys keskeytyi. Yritä uudelleen.",
        uploadNoRoom: "Varmuuskopio ei mahdu palvelimen levylle. Vapauta tilaa ja yritä uudelleen.",
        cancelUpload: "Peruuta lähetys",
        key: "Palautusavain",
        keyHint:
          "Avain, jonka tallensit, kun varmuuskopiointi otettiin käyttöön. Sen alussa on AGE-SECRET-KEY-PQ-1.",
        warning:
          "Helpovi varmuuskopioi nykyiset tiedot, korvaa ne ja kirjaa kaikki ulos. Kirjaudu uudelleenkäynnistyksen jälkeen jollakin varmuuskopion tileistä.",
        run: "Palauta",
      },
    },
    moving: {
      title: "Siirtyminen toiselle tietokoneelle",
      steps:
        "Tee täydellinen varmuuskopio ja sammuta vanha palvelin, jotta Botit toimivat vain yhdessä paikassa. Asenna sama Helpovin versio uudelle tietokoneelle. Suorita ennen kuin kukaan luo siellä tilin komento helpovi restore varmuuskopiotiedostolla ja palautusavaimellasi.",
    },
  },
  remoteAccess: {
    title: "Etäkäyttö",
    intro:
      "Miten puhelimet ja muut tietokoneet saavat yhteyden tähän Helpoviin kotona, toimistolla ja missä vain.",
    now: "Nyt",
    alsoAt: "Toimii myös näissä osoitteissa: {{addresses}}.",
    reach: {
      checking: "Tarkistetaan, avautuuko osoite",
      open: "Osoite avautuu",
      silent: "Osoite ei avaudu",
      silentWith: {
        cloudflare:
          "Helpovi yritti käynnistää tunnelin uudelleen. Tarkista tämän tietokoneen internetyhteys ja verkkotunnus Cloudflare-tililläsi.",
        cloudflareToken:
          "Tarkista Cloudflaren hallintapaneelista, että tunneli on yhdistetty ja että sen public hostname osoittaa tähän tietokoneeseen.",
        tailscale: "Tarkista, että Tailscale on yhdistetty tällä tietokoneella.",
        proxy: "Tarkista, että välityspalvelin on käynnissä ja välittää tämän osoitteen Helpoviin.",
        local: "Osoite avautuu vain tällä tietokoneella.",
        lan: "Osoite avautuu vain saman verkon laitteilla.",
      },
      again: "Tarkista uudelleen",
    },
    choose: "Vaihda tapaa",
    kinds: {
      local: "Vain tämä tietokone",
      lan: "Lähiverkko",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel ja token",
      tailscale: "Tailscale",
      proxy: "Oma verkkotunnus ja välityspalvelin",
    },
    hints: {
      local: "Avautuu vain tällä tietokoneella osoitteessa {{address}}.",
      lan: "Saman verkon laitteet avaavat osoitteen {{address}}. Pääsyavaimet ja ilmoitukset vaativat HTTPS-yhteyden, joten kirjaudu siellä salasanalla.",
      lanNone: "Tällä tietokoneella ei ole osoitetta lähiverkossa.",
      cloudflare:
        "Suosittelemme, jos haluat yhteyden mistä vain: pysyvä https-osoite omassa verkkotunnuksessasi ilman avoimia portteja. Tarvitset Cloudflare-tilin, jolla verkkotunnus on.",
      cloudflareToken:
        "Tunnelille, jonka luot itse Cloudflaren hallintapaneelissa. Liitä sen token tähän.",
      tailscaleReady:
        "Tailnet-verkkosi laitteet avaavat osoitteen https://{{name}}, kun Tailscale on päällä.",
      tailscaleStopped: "Tailscale on asennettu tälle tietokoneelle, mutta sitä ei ole yhdistetty.",
      tailscaleMissing: "Tailscalea ei ole asennettu tälle tietokoneelle.",
      proxy: "Caddy, nginx tai muu käänteinen välityspalvelin, joka on tämän tietokoneen edessä.",
    },
    hostname: "Osoite verkkotunnuksessasi",
    hostnameHint:
      "Esimerkiksi helpovi.example.com, ilman alkua https://. Verkkotunnuksen täytyy olla Cloudflare-tililläsi.",
    signedIn: "Tämä tietokone on kirjautunut Cloudflareen.",
    signInFirst:
      "Cloudflare pyytää ensin kirjautumaan: tähän ilmestyy linkki, josta valitset verkkotunnuksen ja hyväksyt yhteyden.",
    tokenSteps:
      "Avaa Cloudflaren hallintapaneelissa Zero Trust > Networks > Tunnels ja luo tunneli (Cloudflared). Lisää public hostname, jonka palvelu on http://127.0.0.1:{{port}}. Kopioi sitten token siellä näkyvästä asennuskomennosta: se on pitkä teksti kohdan --token jälkeen.",
    tokenStepsSocket:
      "Avaa Cloudflaren hallintapaneelissa Zero Trust > Networks > Tunnels ja luo tunneli (Cloudflared). Lisää public hostname, jonka palvelu on unix:{{socket}}. Kopioi sitten token siellä näkyvästä asennuskomennosta: se on pitkä teksti kohdan --token jälkeen.",
    token: "Tunnelin token",
    tokenHint: "Pysyy tällä tietokoneella, ja vain Helpovi voi lukea sen.",
    proxyUrl: "Osoite, jonka ihmiset avaavat",
    proxyUrlHint: "Esimerkiksi https://helpovi.example.com.",
    remoteProxy: "Välityspalvelin on toisella tietokoneella",
    remoteProxyHint: "Silloin Helpovi kuuntelee koko verkkoa eikä vain tätä tietokonetta.",
    proxyAddress: "Välityspalvelimen IP-osoite",
    proxyAddressHint:
      "Esimerkiksi 192.168.1.10. Helpovi rajoittaa kirjautumisyrityksiä kävijää kohti ja hyväksyy tiedon kävijästä vain tästä osoitteesta.",
    onlyThere:
      "Tätä voi muuttaa vain tietokoneella, jolla Helpovi toimii, koska muutos voisi katkaista tämän laitteen yhteyden.",
    onlyThereHow:
      "Avaa sillä tietokoneella {{address}}. Palvelimella, jossa ei ole näyttöä, suorita helpovi connect.",
    leaving:
      "Puhelimet ja muut tietokoneet eivät voi muutoksen jälkeen avata osoitetta {{address}}. Ne avaavat sen sijaan osoitteen {{next}}.",
    leavingAll:
      "Puhelimet ja muut tietokoneet eivät voi muutoksen jälkeen avata osoitetta {{address}}. Helpovi avautuu silloin vain tällä tietokoneella.",
    passkeys:
      "Pääsyavain toimii vain osoitteessa, jossa se on luotu. Kirjaudu uudessa osoitteessa kerran salasanalla ja lisää sinne uusi pääsyavain.",
    apply: "Ota käyttöön",
    applying: "Otetaan käyttöön…",
    stop: "Pysäytä",
    stopped: "Pysäytetty. Mikään ei muuttunut.",
    steps: {
      download: "Ladataan cloudflared-ohjelmaa",
      signIn: "Odotetaan kirjautumista Cloudflareen",
      tunnel: "Luodaan tunnelia",
      route: "Ohjataan osoite tunneliin",
      serve: "Otetaan tailnet-osoite käyttöön",
    },
    starting: "Aloitetaan",
    signInTitle: "Kirjaudu Cloudflareen",
    signInBody:
      "Avaa kirjautuminen, valitse verkkotunnus ja hyväksy. Tämä sivu jatkaa itsestään, kun olet hyväksynyt. Linkki toimii millä tahansa laitteella.",
    signInOpen: "Avaa Cloudflaren kirjautuminen",
    restarting: "Tallennettu. Helpovi käynnistyy uudelleen uudessa osoitteessa…",
    back: "Etäkäyttö on muutettu. Helpovi on nyt osoitteessa {{address}}.",
    later: "Tallennettu. Tulee voimaan, kun Helpovi käynnistyy seuraavan kerran.",
    timeout: "Helpovi ei ole vielä käynnissä. Odota hetki ja lataa sivu uudelleen.",
    proxySettings:
      "Lisää nämä asetukset välityspalvelimeesi. Ne on tallennettu myös kansioon {{folder}}.",
    done: "Valmis",
    tryAgain: "Yritä uudelleen",
    replaceRecord: "Ohjaa tänne",
    notInstalled:
      "Tätä Helpovia ei ole asennettu asennusohjelmalla, vaan se toimii esimerkiksi kontissa. Sen osoite asetetaan siellä, missä se toimii.",
    answersAt: "Osoitteet: {{addresses}}.",
    problems: {
      busy: "Toinen muutos on kesken. Yritä uudelleen, kun se on valmis.",
      notInstalled:
        "Tätä Helpovia ei ole asennettu asennusohjelmalla, joten sen osoite asetetaan siellä, missä se toimii.",
      hostname: "Anna osoite, esimerkiksi helpovi.example.com, ilman alkua https://.",
      token: "Tämä ei näytä tunnelin tokenilta.",
      proxyUrl: "Anna koko osoite, esimerkiksi https://helpovi.example.com.",
      proxyAddress: "Anna IP-osoite, esimerkiksi 192.168.1.10.",
      noLanAddress: "Tällä tietokoneella ei ole osoitetta lähiverkossa.",
      download:
        "Ohjelmaa cloudflared ei voitu ladata. Tarkista tämän tietokoneen internetyhteys ja yritä uudelleen.",
      signIn:
        "Kirjautuminen Cloudflareen jäi kesken. Yritä uudelleen ja hyväksy avautuvalla sivulla.",
      tunnel: "Cloudflare ei saanut tunnelia luotua. Yritä hetken päästä uudelleen.",
      recordExists: "{{host}} ohjaa jo muualle. Ohjataanko se tähän tunneliin?",
      route:
        "Cloudflare ei luonut osoitetta. Tarkista, että verkkotunnus on sillä Cloudflare-tilillä, jolla kirjauduit.",
      tailscaleMissing:
        "Tailscalea ei ole asennettu tälle tietokoneelle. Asenna se osoitteesta tailscale.com, yhdistä se ja yritä uudelleen.",
      tailscaleStopped:
        "Tailscale on asennettu, mutta sitä ei ole yhdistetty. Yhdistä se ja yritä uudelleen.",
      addressUsed: "Osoite on jo toisen työtilan käytössä. Valitse toinen osoite.",
      tailscaleServe:
        "Tailscale ei avannut osoitetta. HTTPS on ehkä otettava käyttöön tailnet-verkolle Tailscalen hallintakonsolissa.",
      failed: "Etäkäyttöä ei voitu muuttaa. Yritä uudelleen.",
    },
  },
  keepAwake: {
    title: "Pidä tietokone hereillä",
    off: "Ei koskaan",
    offHint:
      "Tietokone siirtyy lepotilaan omien asetustensa mukaan, vaikka Botit työskentelisivät.",
    working: "Kun Botit työskentelevät",
    workingHint: "Tietokone pysyy hereillä niin kauan kuin yksikin sen Boteista työskentelee.",
    always: "Aina",
    alwaysHint: "Tietokone pysyy hereillä niin kauan kuin Helpovi on käynnissä.",
    holding: "Pidetään nyt hereillä.",
    resting: "Ei pidetä nyt hereillä.",
    lid: "Kannettava siirtyy silti lepotilaan, kun sen kansi suljetaan.",
    notHere:
      "Helpovi toimii täällä kontissa, joten se ei voi pitää tietokonetta hereillä. Muuta lepotilan asetuksia tietokoneella, jolla kontti toimii.",
    failed: "Asetusta ei voitu muuttaa. Yritä uudelleen.",
  },
  health: {
    title: "Järjestelmän tila",
    logs: "Lokit",
    logsLine: "Mitä Hermes ja tämä palvelin ovat kirjanneet toiminnastaan",
    hermesLogs: "Mitä Hermes on kirjannut tällä tietokoneella",
    issues: "Ongelmat asetuksissa",
    issuesNone: "Hermes ei löydä tällä tietokoneella ongelmia minkään Botin asetuksista.",
    issuesCount_one: "{{count}} ongelma",
    issuesCount_other: "{{count}} ongelmaa",
    issuesFailed: "Asetusten ongelmia ei voitu lukea.",
    codex:
      "OpenAI:n malleilla tämän Botin vastaukset tekee Codex eikä Hermes. Helpovi ei tue tätä: Botti ei voi silloin käyttää muistiaan eikä Helpovin työkaluja.",
    codexLeave: "Käytä Hermestä",
    codexLeaveFor: "{{name}}: käytä Hermestä",
    codexLeft: "{{name}} vastaa seuraavasta viestistä alkaen Hermeksen kautta",
    codexFailed: "Asetusta ei voitu muuttaa. Yritä uudelleen.",
    error: "Virhe",
    warning: "Varoitus",
    audit: "Tietoturvatarkistus",
    auditRun: "Tarkista nyt",
    auditRunning: "Tarkistetaan Hermeksen käyttämiä paketteja…",
    auditNever: "Ei vielä tarkistettu",
    auditClean_one: "Ei tunnettuja haavoittuvuuksia, {{count}} paketti tarkistettu",
    auditClean_other: "Ei tunnettuja haavoittuvuuksia, {{count}} pakettia tarkistettu",
    auditFound_one: "{{count}} tunnettu haavoittuvuus, tarkistettuja paketteja {{components}}",
    auditFound_other: "{{count}} tunnettua haavoittuvuutta, tarkistettuja paketteja {{components}}",
    auditAt: "Tarkistettu: {{day}} klo {{time}}",
    auditFailed: "Tarkistus jäi kesken. Hermeksen viesti:",
    auditStartFailed: "Tarkistusta ei voitu aloittaa. Yritä uudelleen.",
    auditPrivacy:
      "Hermes tarkistaa paketit, joita Hermes, sen lisäosat ja oletusbotin yhteydet käyttävät tällä tietokoneella. Se lähettää vain pakettien nimet ja versiot julkiseen haavoittuvuustietokantaan OSV.dev.",
    fixedIn: "Korjattu versiossa {{versions}}",
    noFix: "Ei vielä korjattua versiota",
    severity: {
      critical: "Kriittinen",
      high: "Korkea",
      moderate: "Kohtalainen",
      low: "Matala",
      unknown: "Ei luokiteltu",
    },
  },
  problems: {
    what: {
      value: "Asetuksella ”{{setting}}” on arvo, jota Hermes ei voi käyttää: {{now}}.",
      hidden: "Asetuksella ”{{setting}}” on arvo, jota Hermes ei voi käyttää.",
      timezone:
        "Tämän Botin aikavyöhykettä ”{{now}}” ei ole olemassa, joten sen kello ja rutiinit käyttävät palvelimen aikaa.",
      list: "Asetuksessa ”{{setting}}” on luettelo tavallisena tekstinä, joten Hermes ohittaa sen: {{now}}",
      misplaced: "Asetus ”{{setting}}” on paikassa, josta Hermes ei lue sitä.",
      twice: "Asetus ”{{setting}}” on kahdesti, ja Hermes lukee vain toisen.",
      differs:
        "Asetuksella ”{{setting}}” on kaksi eri arvoa: {{next}}, jota tämän Botin malli käyttää, ja {{now}}, jota Hermes ei lue.",
      servers: "Mallipalvelinten luettelossa, jota tämä Botti voi käyttää, on virhe.",
      backup:
        "Tämän Botin varamalli ei ole määritetty oikein, joten se ei ehkä astu tilalle, kun päämalli pettää.",
      unreadable: "Tämän Botin asetuksia ei voi lukea, joten se ei ehkä vastaa.",
      other: "Jokin tämän Botin asetuksissa ei ole kunnossa.",
    },
    repair: {
      usual: "Korjaus palauttaa Hermeksen oman arvon: {{next}}.",
      cleared: "Korjaus poistaa arvon, ja Hermes jatkaa ilman sitä.",
      timezone: "Korjaus poistaa sen, ja Botti pitää palvelimen aikavyöhykkeen.",
      list: "Korjaus muuttaa tekstin luetteloksi, joka pätee siitä lähtien: {{next}}",
      twice: "Korjaus poistaa sen, jota Hermes ei lue. Mikään muu ei muutu.",
    },
    fix: "Korjaa",
    fixFor: "Korjaa tämä asetus, Botti: {{name}}",
    fixed: "Asetus korjattu, Botti: {{name}}",
    stays: "Hermes löytää yhä tämän ongelman Botin {{name}} asetuksista",
    fixFailed: "Korjaaminen ei onnistunut. Yritä uudelleen.",
    undoFailed: "Vanhaa arvoa ei voitu palauttaa. Yritä uudelleen.",
    ask: "Anna Botin korjata",
    askFor: "Anna Botin korjata tämä asetus, jota käyttää {{name}}",
    mainOut:
      "Pääbottia ({{bot}}) ei voi nyt pyytää. Korjaa palvelimen yhteys Hermekseen ja yritä uudelleen.",
    details: "Tiedot",
    message:
      "Hermes löytää ongelman Botin {{name}} asetuksista. Korjaa se: katso ensin asetus, muuta se asetustoiminnolla, jotta voin kumota muutoksen, ja tarkista sitten, että ongelma on poissa. Jos et saa muuttaa sitä tai kaksi arvoa eroaa etkä pysty sanomaan, kumpi on oikea, älä muuta mitään ja kerro selkokielellä, mitä tehdä. Hermes sanoo näin:",
  },
  logs: {
    title: "Lokit",
    intro:
      "Uusimmat rivit, viimeisin lopussa. Riveillä voi olla Botin lukemaa tai kirjoittamaa tekstiä, joten ne näkyvät vain sinulle.",
    source: "Loki",
    bot: "Botti",
    level: "Taso",
    search: "Hae",
    searchHint: "Näyttää vain rivit, joilla on nämä sanat.",
    refresh: "Lataa uudelleen",
    sources: {
      errors: "Virheet",
      agent: "Bottien työ",
      gateway: "Yhdyskäytävä",
      mcp: "Yhteydet",
      update: "Hermeksen päivitykset",
      server: "Helpovi-palvelin",
    },
    levels: {
      all: "Kaikki",
      info: "Tiedot",
      warning: "Varoitukset",
      error: "Virheet",
    },
    lines: "Lokirivit",
    empty: "Ei osuvia rivejä.",
    noServerLog:
      "Tätä palvelinta ei ole asennettu palveluksi, joten sen loki on siellä, missä Helpovi käynnistettiin.",
    failed: "Lokia ei voitu lukea.",
  },
  server: {
    title: "Palvelin",
    intro: "Miten Hermes toimii tällä tietokoneella.",
    status: "Tila",
    healthy: "Toimii hyvin",
    degraded: "Vaatii huomiota",
    hermes: "Hermes",
    plugin: "Helpovi-lisäosa",
    pluginOff: "Pois käytöstä",
    pluginStopped:
      "Työtilan toiminnot pysyvät piilossa, kunnes lisäosa on käytössä. Pyydä keskustelussa, että {{name}} ottaa helpovi-lisäosan käyttöön Hermeksessä.",
    background: "Viestisovellukset ja rutiinit",
    running: "Käynnissä",
    stopped: "Pysäytetty",
    backgroundStopped:
      "Rutiinit ja viestisovellukset odottavat, kunnes tämä on taas käynnissä. Pyydä keskustelussa, että {{name}} käynnistää sen.",
    storage: "Tallennustila",
    storageOk: "Kunnossa",
    storageDegraded: "Vaatii huomiota",
    unknown: "Ei tiedossa",
    apps: "Viestisovellukset",
    appsCount: "{{connected}} / {{configured}} yhdistetty",
    memory: "Muisti",
    disk: "Levy",
    free: "{{free}} / {{total}} vapaana",
    memoryElevated: "Muisti on käymässä vähiin. Botit voivat hidastua.",
    memoryCritical: "Muisti on melkein täynnä. Hermes voi pysähtyä, kunnes muistia vapautuu.",
    diskElevated: "Levytila on käymässä vähiin.",
    diskCritical: "Levy on melkein täynnä. Uusi työ ei ehkä tallennu, ennen kuin tilaa vapautuu.",
    data: "Missä Hermes säilyttää tietoja",
    dataLine:
      "Hermes säilyttää täällä tämän tietokoneen keskustelut, muistin, rutiinit ja tehtävätaulun.",
    update: "Hermeksen päivitykset",
    checking: "Tarkistetaan…",
    upToDate: "Ajan tasalla",
    updateAvailable: "Hermeksestä on uudempi versio",
    behind_one: "{{count}} muutos jäljessä",
    behind_other: "{{count}} muutosta jäljessä",
    updateUnknown: "Päivityksiä ei voi tarkistaa juuri nyt.",
  },
  workspaces: {
    title: "Muut työtilat tällä palvelimella",
    refresh: "Lataa työtilat uudelleen",
    loadFailed: "Työtiloja ei voitu ladata. Lataa luettelo uudelleen.",
    empty: "Tämä on palvelimen ainoa työtila.",
    name: "Uuden työtilan nimi",
    hint: "Jokaisella työtilalla on omat tilit, Botit ja tiedostot.",
    invalid: "Kirjoita nimi, jossa on 1–80 merkkiä.",
    create: "Luo työtila",
    making:
      "Tämä voi kestää noin minuutin, minkä jälkeen työtila avautuu itsestään. Jos poistut sivulta, valmistelu jatkuu ja voit avata työtilan Asetuksista.",
    steps: {
      hermes: "Oma paikka Hermeksessä",
      plugin: "Hermeksen ja Helpovin välinen yhteys",
      start: "Tietokanta ja ensimmäinen käynnistys",
    },
    createFailed:
      "Ei ole varmaa, luotiinko työtila. Tarkista luettelo, ennen kuin yrität uudelleen.",
    open: "Avaa",
    openNamed: "Avaa {{name}}",
    openFailed: "Työtilaa ei voitu avata. Yritä uudelleen.",
    unavailable: "Ei käytettävissä. Tarkista tilanne lataamalla luettelo uudelleen.",
  },
  machines: {
    title: "Hermes-tietokoneet",
    primary: "Tämä palvelin",
    unnamed: "Tietokone {{id}}",
    add: "Muodosta pariliitos toiseen tietokoneeseen",
    empty: "Ei vielä pariliitettyjä tietokoneita.",
    refresh: "Lataa tietokoneet uudelleen",
    loadFailed: "Tähän työtilaan liitettyjä tietokoneita ei voitu ladata.",
    state: {
      online: "Online-tilassa",
      pending: "Odottaa tarkistusta",
      offline: "Offline-tilassa",
      paused: "Keskeytetty",
      unpaired: "Vaatii pariliitoksen",
    },
    pending:
      "Työt odottavat, kunnes Helpovi on tarkistanut työtilan säännöt, budjetit, lisäosat ja tiedostojen käyttöoikeudet.",
    paused: "Yhdistä uudelleen, niin tietokone pääsee taas työtilaan.",
    unpaired: "Yhdistä tämä tietokone uudelleen luomalla uusi pariliitoskoodi.",
    address: "Tietokoneen osoite",
    version: "Hermeksen versio",
    identity: "Hermes-asennuksen tunnus",
    seen: "Viimeksi yhdistetty",
    never: "Ei koskaan",
    capabilities: "Ilmoitetut ominaisuudet",
    pluginFailed: "Helpovi-lisäosaa ei voitu tarkistaa.",
    noModules: "Ei moduuleja",
    roster: "Bottiluettelo",
    busyInput: "Viestit, kun Botti työskentelee",
    none: "Ei ilmoitettuja",
    name: "Tietokoneen nimi",
    invalid:
      "Käytä 1–64 merkkiä. Kirjaimet, numerot, välilyönnit, pisteet, alaviivat, yhdysviivat ja sulkeet kelpaavat.",
    create: "Hanki pariliitoskoodi",
    pairHelp:
      "Avaa kumppanisovelluksen asennus toisella tietokoneella. Anna siellä työtilasi HTTPS-osoite ja tämä kertakäyttöinen koodi.",
    expires: "Koodi on voimassa klo {{time}} asti ja katoaa, kun suljet tämän ikkunan.",
    expired: "Koodi on vanhentunut. Sulje ikkuna ja hanki uusi koodi.",
    pairFailed: "Koodia ei saatu. Tarkista tietokoneluettelo, ennen kuin yrität uudelleen.",
    rename: "Nimeä uudelleen",
    save: "Tallenna nimi",
    test: "Testaa yhteys",
    testing: "Testataan yhteyttä…",
    testOk: "Tietokone vastasi.",
    testFailed: "Ei vastausta. Tarkista, että kumppanisovellus on käynnissä, ja yritä uudelleen.",
    disconnect: "Keskeytä yhteys",
    reconnect: "Yhdistä uudelleen",
    rotate: "Vaihda pariliitosavain",
    recoveryId: "Tietokoneen tunnus varmuuskopion palautusta varten",
    rotateWarning:
      "Kun luot koodin, nykyinen avain lakkaa heti toimimasta. Tietokoneen täytyy muodostaa pariliitos uudelleen, ennen kuin se saa taas yhteyden.",
    revoke: "Poista käyttöoikeus",
    revokeWarning:
      "Tietokone menettää pääsyn tähän työtilaan pysyvästi. Tätä ei voi kumota. Toisen tietokoneen tiedot säilyvät siellä.",
    saving: "Tallennetaan muutoksia…",
    failed:
      "Ei ole varmaa, tallentuiko muutos. Lataa tietokoneluettelo uudelleen, ennen kuin yrität uudelleen.",
  },
  maintenanceRisk:
    "Huolto voi keskeyttää työt myös näillä koneilla: {{names}}. Yhdistä offline-tilassa olevat koneet uudelleen ja tee päivitys tai korjaus samalla kertaa kaikilla koneilla, jotka käyttävät samaa Hermestä.",
  unknownMachine: "tunnistamaton kone",
  updates: {
    title: "Helpovin päivitykset",
    notSetUp:
      "Tässä versiossa ei ole automaattisia päivityksiä. Se ei etsi uusia versioita itsestään.",
    neverChecked: "Ei vielä tarkistettu",
    checked: "Ajan tasalla. Tarkistettu viimeksi: {{time}}.",
    checkedWaiting: "Tarkistettu viimeksi: {{time}}",
    check: "Tarkista nyt",
    checking: "Tarkistetaan…",
    checkFailed: "Päivityksiä ei voitu tarkistaa. Yritä uudelleen.",
    loadFailed: "Helpovin päivitystietoja ei voitu ladata.",
    problem: {
      unreachable:
        "Viime tarkistuksessa ei saatu vastausta. Helpovi yrittää uudelleen noin tunnin sisällä.",
      refused:
        "Viime tarkistuksessa löytyi jotain, mitä Helpovin tekijät eivät ole allekirjoittaneet. Sitä ei käytetty, ja tämä versio on yhä käytössä.",
      tooNew:
        "Saatavilla on uusi versio, jota tämä versio ei osaa lukea. Suorita palvelimella komento helpovi update tai asenna uusin työpöytäsovellus.",
      older:
        "Viime tarkistuksessa löytyi versio, joka on vanhempi kuin jo aiemmin löytynyt. Sitä ei käytetty.",
    },
    quiet: {
      unreached:
        "Helpovi ei ole saanut kahteen viikkoon yhteyttä päivitysosoitteeseensa, joten siltä saattaa puuttua tietoturvapäivityksiä. Tarkista palvelimen internetyhteys.",
      old: "Helpovi ei ole löytänyt kuukausiin mitään uutta. Jos tiedät, että uudempi versio on olemassa, tämä palvelin ei ehkä saa siihen yhteyttä.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Kiireellinen tietoturvapäivitys",
      security: "Tietoturvapäivitys",
      ordinary: "Uusi versio",
    },
    when: "Asentuu itsestään, kun Bottisi ovat saaneet työnsä valmiiksi. Aikaisintaan: {{from}}. Viimeistään: {{latest}}.",
    whenQuiet:
      "Asentuu itsestään, kun kukaan ei käytä Helpovia ja Bottisi ovat saaneet työnsä valmiiksi. Aikaisintaan: {{from}}. Viimeistään: {{latest}}.",
    postponed:
      "Lykätty. Asentuu myöhemmin itsestään. Aikaisintaan: {{from}}. Viimeistään: {{latest}}.",
    hold: {
      hermes:
        "Tarvitaan Hermeksen versio {{hermes}} tai uudempi. Päivitä ensin Hermes alempana. Hermeksen päivitystä ei voi kumota, joten Helpovi ei tee sitä itsestään.",
      shared:
        "Toinen Helpovi tällä tietokoneella käyttää samaa Hermestä, joten päivitys ei asennu itsestään. Valitse sopiva hetki ja asenna se tästä.",
      off: "Automaattinen asennus on pois käytöstä, joten päivitys odottaa sinua.",
      takenBack: "Joku palasi tätä edeltävään versioon, joten päivitys ei asennu itsestään.",
      failed:
        "Asennus on epäonnistunut useita kertoja, joten Helpovi ei yritä sitä enää itsestään.",
    },
    way: {
      container:
        "Tämä Helpovi toimii Docker-levykuvasta. Ennen kuin päivität, tee varmuuskopio ja lataa se tai kopioi S3-tallennustilaan. Päivitä sitten levykuva siellä, missä ylläpidät sitä.",
      noService:
        "Tällä palvelimella ei ole taustapalvelua, joten se ei voi käynnistää itseään uudelleen. Saat uudet versiot suorittamalla palvelimella komennon helpovi update.",
      development: "Tämä on kehitysversio. Se saa uudet versiot koodinsa mukana.",
      workspace:
        "Tämän palvelimen ensimmäinen työtila huolehtii kaikkien työtilojen päivityksistä. Näet ne sen asetuksissa.",
    },
    backUpFirst: "Siirry varmuuskopioihin",
    notes: "Mikä muuttuu",
    install: "Asenna nyt",
    postpone: "Lykkää päivällä",
    installHint:
      "Helpovi on asennuksen ajan poissa käytöstä minuutin tai pari. Bottisi jatkavat töitään.",
    failedAction: "Toiminto ei onnistunut. Sivu näyttää nyt ajantasaisen tilanteen.",
    running: {
      starting: "Asennetaan Helpovi {{version}}. Valmistellaan…",
      downloading: "Asennetaan Helpovi {{version}}. Ladataan…",
      checking: "Asennetaan Helpovi {{version}}. Tarkistetaan ladattua tiedostoa…",
      installing: "Asennetaan Helpovi {{version}}. Helpovi on poissa käytöstä minuutin tai pari…",
    },
    lastDone: "Helpovi {{version}} asennettiin {{time}}.",
    lastFailed: "Helpovin version {{version}} asennus epäonnistui {{time}}. {{why}}",
    why: {
      busy: "Varmuuskopiointi tai jokin muu muutos oli kesken. Helpovi yrittää uudelleen.",
      download: "Lataus jäi kesken.",
      refused: "Ladattu tiedosto ei ollut allekirjoitettu versio, joten sitä ei käytetty.",
      hermes: "Hermes on liian vanha tälle versiolle.",
      update: "Aiempi versio on yhä käytössä.",
      interrupted: "Asennus keskeytyi, ja aiempi versio on yhä käytössä.",
    },
    automatic: "Asenna päivitykset automaattisesti",
    automaticHint:
      "Helpovi valmistelee uudet versiot taustalla ja vaihtaa versiota, kun kukaan ei käytä sitä. Saat viestin ennen tietoturvapäivitystä ja sen jälkeen.",
    automaticFailed: "Muutos ei tallentunut. Yritä uudelleen.",
    tell: {
      willTitle: "Helpovi {{version}} korjaa tietoturvaongelman",
      willBody:
        "Se asentuu itsestään, kun Bottisi ovat saaneet työnsä valmiiksi. Aikaisintaan: {{from}}. Viimeistään: {{latest}}. Voit lykätä asennusta kohdassa Asetukset > Palvelin.\n\n{{notes}}",
      newTitle: "Helpovi {{version}} on julkaistu",
      newBody: "Asenna se kohdassa Asetukset > Palvelin, kun sinulle sopii.\n\n{{notes}}",
      needsTitle: "Helpovi {{version}} korjaa tietoturvaongelman ja tarvitsee sinua",
      needs: {
        hermes:
          "Tarvitaan Hermeksen versio {{hermes}} tai uudempi. Hermeksen päivitystä ei voi kumota. Avaa Asetukset > Palvelin, päivitä ensin Hermes ja asenna sitten Helpovi.",
        shared:
          "Toinen Helpovi tällä tietokoneella käyttää samaa Hermestä, joten päivitys ei asennu itsestään. Valitse sopiva hetki ja asenna se kohdassa Asetukset > Palvelin.",
        off: "Automaattinen asennus on pois käytöstä. Asenna päivitys kohdassa Asetukset > Palvelin.",
        container:
          "Tämä Helpovi toimii Docker-levykuvasta. Tee ensin varmuuskopio kohdassa Asetukset > Varmuuskopiointi ja lataa se. Päivitä sitten levykuva siellä, missä ylläpidät sitä.",
        noService: "Asenna päivitys suorittamalla palvelimella komento helpovi update.",
      },
      doneTitle: "Helpovi {{version}} on asennettu",
      doneBody: "Se korvasi version {{from}}. Kaikki toimii taas.",
      failedTitle: "Helpovin versiota {{version}} ei voitu asentaa",
      failedBody:
        "Versio {{from}} on yhä käytössä, eikä Helpovi yritä asennusta enää itsestään. Kohdassa Asetukset > Palvelin näkyy, mitä tapahtui.",
      failedAgain:
        "Versio {{from}} on yhä käytössä. Helpovi yrittää asennusta uudelleen itsestään. Kohdassa Asetukset > Palvelin näkyy, mitä tapahtui.",
      quietTitle: "Helpovilta saattaa puuttua päivityksiä",
      quietBody:
        "Tämä palvelin ei ole saanut pitkään aikaan uutta tietoa päivityksistä. Syy näkyy kohdassa Asetukset > Palvelin.",
    },
  },
  hermesCheck: {
    works: "Tarkistettu: viesti ja rutiini toimivat",
    chats: "Tarkistettu: rutiini toimii, viesti ei",
    routines: "Tarkistettu: viesti toimii, rutiini ei",
    chatsAndRoutines: "Tarkistettu: viesti ja rutiini eivät toimi",
    waiting: "Viestiä ja rutiinia kokeillaan pian",
    running: "Kokeillaan viestiä ja rutiinia…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}, tarkistettu: {{when}}",
    messageSaid: "Hermeksen viesti viestistä: {{reason}}",
    routineSaid: "Hermeksen viesti rutiinista: {{reason}}",
    next: "Tämän pysäyttämä työ odottaa. Voit tarkistaa uudelleen sivulla ”Sinulle”.",
    cost: "Jokaisen Hermeksen päivityksen jälkeen pääbottisi saa yhden lyhyen viestin ja suorittaa yhden rutiinin, joka ei lähetä mitään. Kumpikin maksaa yhden pienen vuoron.",
  },
  hermesUpdate: {
    start: "Päivitä",
    startUntested: "Päivitä silti",
    untested:
      "Hermes {{version}} on julkaistu, mutta sitä ei ole vielä testattu tämän Helpovin kanssa",
    untestedAny:
      "Uudempi Hermes on julkaistu, mutta sitä ei ole vielä testattu tämän Helpovin kanssa",
    untestedHint:
      "Testattu versio tulee Helpovin päivityksen mukana. Jos päivität Hermeksen nyt, osa Helpovista voi lakata toimimasta, eikä Helpovi voi palauttaa vanhaa Hermestä.",
    ahead: "Hermes {{version}} on uudempi kuin versio, jonka kanssa tämä Helpovi on testattu",
    aheadFine:
      "Kaikki Helpovin käyttämät toiminnot ovat edelleen tallella. Jos Hermeksen toimintatapa on muuttunut, se ei näy tässä.",
    aheadUnknown:
      "Helpovi ei voinut tarkistaa, ovatko kaikki sen käyttämät toiminnot edelleen tallella.",
    aheadAffected:
      "Nämä eivät ehkä toimi, ennen kuin Helpovi päivitetään: {{parts}}. Hermes ei enää tarjoa jotakin, mitä ne tarvitsevat.",
    part: {
      connection: "yhteys Hermekseen",
      plugin: "Helpovin lisäosa Hermeksessä",
      chat: "keskustelu",
      bots: "Botit",
      groups: "ryhmät",
      models: "mallit ja tilit",
      connections: "yhteydet",
      passwords: "salasanat ja avaimet",
      abilities: "osaaminen",
      tasks: "tehtävät",
      routines: "rutiinit",
      memory: "muisti",
      files: "tiedostot",
      messaging: "viestisovellukset",
      computer: "Bottien tietokone",
      voice: "ääni",
      apps: "sovellukset",
      settings: "palvelimen asetukset",
    },
    starting: "Aloitetaan päivitystä…",
    waiting: "Odotetaan, että työ valmistuu: {{names}}. Hermes ei muuta mitään sitä ennen.",
    waitingAnyone:
      "Odotetaan, että käynnissä oleva työ valmistuu. Hermes ei muuta mitään sitä ennen.",
    waitLeft_one: "Jos työ kestää yli {{count}} minuutin, päivitys keskeytyy eikä mikään muutu.",
    waitLeft_other: "Jos työ kestää yli {{count}} minuuttia, päivitys keskeytyy eikä mikään muutu.",
    stopWork: "Pysäytä työt ja päivitä nyt",
    cancel: "Peruuta päivitys",
    cancelling: "Peruutetaan päivitystä…",
    updating: "Päivitetään Hermestä…",
    fitting: "Hermes on päivitetty. Helpovi valmistautuu käyttämään sitä…",
    steps: "Hermeksen vaiheet",
    passed: "Tämä vaihtoehto ei ole enää käytettävissä.",
    restarting: "Uusi Hermes on asennettu. Helpovi käynnistyy uudelleen ja ottaa sen käyttöön…",
    restartingVersion:
      "Hermes {{version}} on asennettu. Helpovi käynnistyy uudelleen ja ottaa sen käyttöön…",
    done: "Uusi Hermes on valmis, ja Bottisi ovat taas tavoitettavissa.",
    doneVersion: "Hermes {{version}} on valmis, ja Bottisi ovat taas tavoitettavissa.",
    note: "Hermes jätti sinulle yhden asian tehtäväksi:",
    notReached:
      "Hermes päivitettiin, mutta Helpovi ei saa siihen vielä yhteyttä. Yhteyden korjaaminen auttaa.",
    failed: "Päivitys jäi kesken. Jos jokin Botti ei vastaa, korjaa yhteys.",
    refused: "Hermes ei aloittanut päivitystä.",
    lost: "Helpovi ei enää tiedä, missä vaiheessa päivitys on. Tarkista hetken päästä uudelleen, ja jos jokin Botti ei vastaa, korjaa yhteys.",
    cancelled: "Päivitys peruutettiin. Mikään ei muuttunut.",
    notInstalled:
      "Tätä palvelinta ei ole asennettu niin, että Helpovi voisi päivittää sen, joten Hermes päivitetään siellä, minne se on asennettu.",
    elsewhere:
      "Tämä Hermes päivittyy ympäristönsä mukana, esimerkiksi kontin levykuvan päivityksessä, ei täältä.",
    hermesSays: "Hermeksen viesti",
  },
  whatsNew: {
    title: "Mitä uutta",
    heading: "Uutta: Helpovi {{version}}",
    intro: "Helpovi on päivitetty. Tässä uudistukset.",
    row: "Mitä uutta",
    rowHint: "Mitä tämä Helpovin versio toi tullessaan",
    done: "Selvä",
    open: "Avaa",
    notes: {
      restingFaces: {
        title: "Vähemmän työtä puhelimellesi",
        body: "Botin kasvot lepäävät nyt, kun mitään ei tapahdu, joten puhelinsovellus tekee vähemmän työtä keskustelun ollessa auki.",
      },
      appLockTime: {
        title: "Valitse, milloin puhelinsovellus lukittuu",
        body: "Kun sovelluksen lukitus on päällä, lyhyt vilkaisu toiseen sovellukseen ei enää vaadi todistamaan, kuka olet. Valitset itse, kuinka kauan voit olla poissa.",
      },
      accessAtHome: {
        title: "Etäkäyttöä on turvallisempi muuttaa",
        body: "Sitä voi nyt muuttaa vain tietokoneella, jolla Helpovi toimii, joten kukaan ei katkaise vahingossa oman puhelimensa yhteyttä.",
      },
      quietUpdates: {
        title: "Päivitykset asentuvat itsestään",
        body: "Uudet versiot asentuvat nyt, kun kukaan ei käytä Helpovia eikä yksikään Botti työskentele. Sinun ei tarvitse tehdä mitään. Omistaja voi poistaa tämän käytöstä.",
      },
      worksLocally: {
        title: "Ei katkoksia Helpovin omalla tietokoneella",
        body: "Työpöytäsovellus ei enää tarvitse siellä ulkoista yhteyttä. Selaimessa voit siellä avata saman sivun ilman sitä yhdellä painalluksella.",
      },
      everyDevice: {
        title: "Ilmoitukset tulevat kaikkiin laitteisiisi",
        body: "Puhelimesi, selaimesi ja työpöytäsovelluksesi saavat nyt samat uutiset yhtä aikaa. Jos ilmoitus ei mene perille, se lähetetään uudelleen.",
      },
      findSettings: {
        title: "Löydä mikä tahansa asetus",
        body: "Asetukset ovat kolmessa ryhmässä, ja niiden yläpuolella oleva haku avaa etsimäsi asetuksen suoraan oikeasta kohdasta.",
      },
      keptForms: {
        title: "Kesken jäänyt teksti säilyy",
        body: "Voit sulkea uuden tehtävän, rutiinin tai kommentin kesken kirjoittamisen. Se odottaa sinua, kun palaat, kunhan sovellus pysyy auki.",
      },
      openSource: {
        title: "Helpovi on avointa lähdekoodia",
        body: "Lisenssi on nyt Apache 2.0, joten saat käyttää, muuttaa ja jakaa Helpovia, myös yrityksessäsi.",
      },
      remoteBack: {
        title: "Etäkäyttö palaa itsestään",
        body: "Jos yhteys, jolla Helpovi avautuu muualta, pysähtyy, se käynnistyy itse uudelleen. Myös korjaus palauttaa sen.",
      },
      assistantsDoAll: {
        title: "Oma tekoälyavustajasi voi tehdä kaiken, mitä sinäkin",
        body: "ChatGPT, Claude ja muut yhdistämäsi avustajat tietävät nyt, miten täällä työskennellään. Ne voivat tehdä samat asiat kuin sinä, myös tiedostoissa ja asetuksissa.",
      },
      loginsFile: {
        title: "Lisää useat kirjautumistiedot kerralla",
        body: "Vie salasanasi selaimesta ja valitse tiedosto Botin Salasanat-sivulla. Sinä valitset, mitkä kirjautumistiedot Botti saa.",
      },
      fasterChat: {
        title: "Keskustelu sujuu nopeammin",
        body: "Vastaa Botin kysymykseen numerolla, hae aiemmat viestisi ylänuolella ja keskeytä vastaus kirjoittamalla ”lopeta”.",
      },
      lastDay: {
        title: "Rutiinit voivat päättyä itsestään",
        body: "Anna rutiinille viimeinen päivä, niin sitä ei enää suoriteta sen jälkeen.",
      },
      safeReturn: {
        title: "Vanhat varmuuskopiot toimivat, ja paluu on turvallisempaa",
        body: "Helpovi palauttaa nyt myös aiempien versioiden varmuuskopiot. Kun palaat edelliseen versioon, voit saada takaisin myös tallennetut tietosi.",
      },
      updateReady: {
        title: "Päivitykset valmistellaan taustalla",
        body: "Seuraavasta päivityksestä alkaen Helpovi lataa ja tarkistaa uuden version jo ennen kuin asennat sen, joten odotat vähemmän.",
      },
      ownModel: {
        title: "Pääbotti pitää oman mallinsa",
        body: "Kun valitset pääbotille mallin, se käyttää sitä silloinkin, kun vaihdat muiden Bottien oletusmallin.",
      },
      saferConnections: {
        title: "Tietoturva-aukko on korjattu",
        body: "Joku internetissä olisi voinut pysäyttää Helpovin. Tämä versio korjaa aukon, eikä sinun tarvitse tehdä mitään.",
      },
      oneYes: {
        title: "Yksi kyllä kaikkeen työhön",
        body: "Kun työtilalla on täydet oikeudet, Botit lähettävät viestejä, muuttavat tietueita ja ostavat rajasi puitteissa kysymättä uudelleen. Annat ne kerran kohdassa Toimintaperiaatteet.",
      },
      findsAndSettles: {
        title: "Pääbotti hoitaa, mitä löytää",
        body: "Täysin oikeuksin se käy yhdistetyt tilisi läpi kolmesti päivässä, hoitaa tarvittavat asiat ja kertoo niistä keskustelussanne.",
      },
      untilDone: {
        title: "Botit jatkavat, kunnes työ on valmis",
        body: "Monivaiheisessa työssä Botti jatkaa itsestään, kunnes kaikki on valmista. Sinun ei enää tarvitse kirjoittaa ”jatka”.",
      },
      wholeLists: {
        title: "Pitkät luettelot yhdellä kertaa",
        body: "Botti voi vastata, muuttaa tai kirjoittaa jotain pitkän luettelon jokaiselle riville, eikä se tee yhtään riviä kahdesti.",
      },
      outsideAssistants: {
        title: "Käytä Helpovia ChatGPT:stä tai Claudesta",
        body: "Yhdistä jo käyttämäsi tekoälyavustaja. Se työskentelee täällä sinun oikeuksillasi, ja voit katkaista yhteyden milloin tahansa.",
      },
      freshChat: {
        title: "Aloita keskustelu alusta",
        body: "Kirjoita /new jättääksesi aiemmat viestit taakse. Voit yhä lukea ne, ja Botti säilyttää muistinsa, sääntönsä ja taitonsa.",
      },
      workspaceComputers: {
        title: "Botit toimivat vain työtilan tietokoneilla",
        body: "Niillä on täysi käyttö tietokoneisiin, joilla Helpovi toimii, eivätkä ne koskaan työskentele omalla puhelimellasi tai tietokoneellasi. Niillä kirjoitat ja näet tulokset.",
      },
      mainBotEquips: {
        title: "Pääbotti varustaa muut Botit",
        body: "Se antaa niille työn vaatimat työkalut ja luvat kysymättä sinulta ja kertoo jälkikäteen. Jos haluat päättää itse, laske pääbotin tasoa sen sivulla.",
      },
      botPlugins: {
        title: "Etsi lisäosia Boteillesi",
        body: "Selaa uusia työkaluja yhdellä sivulla ja anna ne kaikille Boteille tai vain valitsemillesi.",
      },
      routineSkill: {
        title: "Rutiinit noudattavat kirjattuja vaiheita",
        body: "Botti voi kirjata, miten toistuva työ tehdään ja tarkistetaan. Jokainen suoritus noudattaa sitä, ja tulos tarkistetaan sen perusteella.",
      },
      workAsApp: {
        title: "Sovellus jatkuvalle työlle",
        body: "Viikkoja seurattaville tilauksille, tuotteille tai asiakkaille Botti voi rakentaa sovelluksen, joka säilyttää historian. Aluksi vain sinä näet sen.",
      },
      betterWay: {
        title: "Botit huomaavat, kun ne kiertävät kehää",
        body: "Pitkän työn aikana Botti pysähtyy kysymään itseltään, olisiko parempaa tapaa.",
      },
      shorterRules: {
        title: "Säännöt pysyvät lyhyinä",
        body: "Kun muisti on käytössä, muistibotti tiivistää yhteisiä sääntöjä öisin. Muutoshistoria säilyttää kaikki aiemmat tekstit.",
      },
      newName: {
        title: "Novogent on nyt Helpovi",
        body: "Vain nimi muuttui. Bottisi, keskustelut, tiedostot ja asetukset ovat ennallaan. Asenna puhelimeen Helpovi-sovellus ja kirjaudu uudelleen.",
      },
      botsAfterRestart: {
        title: "Botit palaavat uudelleenkäynnistyksen jälkeen",
        body: "Tietokoneen uudelleenkäynnistys tai järjestelmäpäivitys saattoi katkaista yhteyden kaikkiin Botteihin. Nyt Bottisi pysyvät yhdistettyinä.",
      },
      nextStep: {
        title: "Jälkeen jäävä tavoite saa seuraavan askeleen",
        body: "Tavoitteesta vastaava Botti etsii sitä edistävää työtä tai kysyy sinulta. Voit ottaa tavoitteen itsellesi milloin tahansa.",
      },
      secondLook: {
        title: "Tärkeä työ saa toisen silmäparin",
        body: "Toinen Botti tarkistaa luvut, joiden perusteella ihmiset toimivat, ja yrityksestä lähtevät sähköpostit ennen kuin tehtävä on valmis. Voit poistaa tarkistuksen tehtävästä.",
      },
      leftToBot: {
        title: "Lopeta samaan kysymykseen vastaaminen",
        body: "Kun olet vastannut samanlaiseen kysymykseen viisi kertaa pelkästään kyllä, ”Sinulle” ehdottaa, että jätät sen Botille 90 päiväksi.",
      },
      undoInChat: {
        title: "Kumoa tiedoston muutos keskustelussa",
        body: "”Kumoa” on nyt sen vastauksen vieressä, joka muutti tiedostoa tai sivua.",
      },
      asksLess: {
        title: "Katso, kysyvätkö Botit sinulta vähemmän",
        body: "Katso viikko viikolta, montako kysymystä Botti esitti ja kuinka paljon sen työstä lähetettiin takaisin.",
      },
      phoneCatchesUp: {
        title: "Puhelinsovellus tekee enemmän",
        body: "Suunnittele kortteja, käynnistä rutiineja tapahtumilla, hallitse ihmisiä, sähköpostia ja muistia ja kommentoi tiedostoja puhelimelta.",
      },
      ownersRead: {
        title: "Omistajat voivat lukea kaikki keskustelut",
        body: "Omistaja voi avata, mitä ihmiset kirjoittavat Boteille ja ryhmissä, mutta vain lukea. Jäsenet näkevät edelleen vain omat ja heille jaetut keskustelut.",
      },
      quietTopics: {
        title: "Hiljaiset aiheet siirtyvät syrjään",
        body: "Aihe, johon kukaan ei ole kirjoittanut 30 päivään, siirtyy arkistoon. Kiinnitetyt aiheet ja avointa työtä sisältävät jäävät. Kun kirjoitat arkistoituun, se palaa.",
      },
      botMail: {
        title: "Välitä sähköposti Botille",
        body: "Omistaja yhdistää postilaatikon Bottiin Botin sivulla. Välitä sille sitten se, mitä sen pitää työstää. Vahvista kerran osoitteet, joista kirjoitat.",
      },
      meetingNotes: {
        title: "Anna Botin tehdä muistiinpanot puhelussa",
        body: "Lähetä Botti Google Meet -puheluun sen sivulta. Sen jälkeen luet yhteenvedon ja päätökset ja lisäät tehtäviä taululle.",
      },
      fileVersions: {
        title: "Palaa tiedoston aiempaan versioon",
        body: "Kun Botti luovuttaa tiedoston uudelleen, aiemmat versiot säilyvät. Avaa tiedosto, kun haluat vertailla tai palauttaa jonkin.",
      },
      mailStyle: {
        title: "Botit voivat kirjoittaa sähköpostia kuten sinä",
        body: "Valitse lähettämiäsi viestejä, ja Bottisi oppivat, miten tervehdit, vastaat ja lopetat. Päätät itse, mitä niistä ne säilyttävät.",
      },
      nameThings: {
        title: "Viittaa aiheeseen, tehtävään tai tiedostoon @-merkillä",
        body: "Kirjoita @ Botin keskusteluun ja valitse, mitä tarkoitat. Botti lukee juuri sen.",
      },
      decideAlone: {
        title: "Valitse, kuinka pitkälle Botit päättävät itse",
        body: "Valitse Ohjattu, Tavallinen tai Itsenäinen koko yritykselle, tiimille tai yhdelle Botille. Ohjatun Botin viestit ulkopuolisille odottavat sinua luonnoksina.",
      },
      sendsOutside: {
        title: "Botit lähettävät nyt ulkopuolisille",
        body: "Kun yrityksessä joku seisoo työn takana, Botin viesti lähtee ja kirjautuu päätöksiin. Ulkoa tulleen viestin aloittama työ odottaa yhä luonnoksena. Omistaja voi pidättää jokaisen viestin toimintaperiaatteissa.",
      },
      peopleRights: {
        title: "Anna ihmisille juuri tarvittavat oikeudet",
        body: "Omistajat pääsevät jokaiseen Bottiin. Jäsenelle voi sallia erikseen Bottien luomisen, työkansion käytön, budjettien asettamisen ja ihmisten kutsumisen.",
      },
      freshData: {
        title: "Vanhentuva tieto ei enää jää huomaamatta",
        body: "Luettele tiedot, joihin yritys nojaa, Botti, joka pitää ne ajan tasalla, ja kuinka vanhoiksi ne saavat käydä. Kun tieto vanhenee liikaa, Botille annetaan tehtävä päivittää se.",
      },
      routineChecked: {
        title: "Botti voi tarkistaa rutiinin tulokset",
        body: "Valitse Botti, joka lukee rutiinin jokaisen tuloksen ja pyytää korjauksia. Kahden korjauksen jälkeen ihminen päättää. Epäonnistuva rutiini annetaan yläpuoliselle Botille.",
      },
      signInCode: {
        title: "Koodi salasanan jälkeen",
        body: "Lisää todennussovellus kohdassa Kirjautuminen ja suojaus. Salasanalla kirjauduttaessa kysytään silloin myös sen koodi.",
      },
      ownLayout: {
        title: "Järjestä keskustelu haluamallasi tavalla",
        body: "Piilota molemmat sivupalkit, kiinnitä keskustelut luettelon alkuun ja valitse viestien leveys. Muut laitteesi seuraavat mukana.",
      },
      menuBarPanel: {
        title: "Bottisi Macin valikkorivillä",
        body: "Työpöytäsovelluksen valikkorivin kuvake avaa paneelin, jossa on työtilasi, niiden Botit ja pikakeskustelu.",
      },
      makingBot: {
        title: "Seuraa, kun uusi Botti valmistuu",
        body: "Kun Hermes ottaa uutta Bottia käyttöön, sen sivulla näkyy jokainen vaihe sitä mukaa kuin se valmistuu. Voit poistua sivulta, Botti valmistuu silti.",
      },
      languageLook: {
        title: "Oma kieli ja ulkoasu alusta asti",
        body: "Uusi henkilö valitsee ensimmäiseksi laitteensa kielen ja ulkoasun. Oletuksena on laitteen oma kieli tai sen puuttuessa englanti.",
      },
      securityUpdates: {
        title: "Tietoturvapäivitykset asentuvat itsestään",
        body: "Helpovi asentaa nyt tietoturvapäivityksensä itse ja kertoo niistä omistajalle. Jos se ei onnistu, esimerkiksi Dockerissa, omistaja saa ilmoituksen, jossa on ohjeet. Omistaja voi poistaa toiminnon käytöstä kohdassa Asetukset > Palvelin.",
      },
      botsCall: {
        title: "Botit voivat soittaa sinulle",
        body: "Botti voi soittaa sinulle Helpovissa, kun olet pyytänyt sitä tai kun asia on tärkeä. Sinä valitset, mitkä Botit saavat soittaa ja milloin.",
      },
      setupInChat: {
        title: "Käyttöönotto Botin kanssa keskustellen",
        body: "Pääbotti opastaa omistajan käyttöönoton läpi keskustelussa ja hoitaa luvan saatuaan suurimman osan itse.",
      },
      designedCards: {
        title: "Boteilta entistä kauniimpia kortteja",
        body: "Botin vastaukseensa piirtämä sisältö on nyt kortilla, jossa on tilaa reunoilla sekä omat fontit ja kuvakkeet. Botit lähtevät liikkeelle viidestätoista valmiista mallipohjasta ja saavat tiedon, jos teksti oli vaikealukuista tai ei mahtunut kortille.",
      },
      cardsEverywhere: {
        title: "Piirretyt kortit näkyvät heti",
        body: "Botin piirtämä kortti ei enää odota fontteja tai tyylejä muilta sivustoilta, ja se näkyy myös, kun avaat Helpovin osoitteessa ilman https-yhteyttä.",
      },
      repliesStay: {
        title: "Vastaukset pysyvät paikoillaan",
        body: "Vastaus tai siitä koko näytölle avaamasi sivu ei enää sulkeudu tai katoa hetkeksi, kun Botin seuraava vastaus alkaa heti sen perään.",
      },
      onAMac: {
        title: "Testattu Macilla",
        body: "Helpovia on nyt käytetty Macilla, jossa on Applen siru: työpöytäsovellusta, taustalla toimivaa palvelinta, sen päivityksiä ja Cloudflare Tunnelia.",
      },
      pullToRefresh: {
        title: "Lataa sivu uudelleen vetämällä",
        body: "Kun sovellus on lisätty puhelimen aloitusnäyttöön, vedä sivua ylhäältä alas, niin siitä latautuu uusin versio.",
      },
      pagesAfterUpdate: {
        title: "Sivut avautuvat päivityksen jälkeen",
        body: "Ennen päivitystä auki jäänyt sivu lataa uuden version itsestään eikä enää pysähdy virheeseen.",
      },
      memoryCap: {
        title: "Muisti toimii useammilla malleilla",
        body: "Muisti pyytää nyt jokaiselta mallilta vastauksen sen omalla tavalla, joten esimerkiksi DeepSeek osaa poimia, mitä keskusteluista voi oppia.",
      },
      notePlaces: {
        title: "Ilmoitukset vievät oikeaan paikkaan",
        body: "Ilmoitus Botin vastauksesta avaa keskustelun juuri sen vastauksen kohdalta, myös puhelimen aloitusnäyttöön lisätyssä sovelluksessa. Pyyntö ottaa tietokoneen ohjaus avautuu suoraan pyyntöön.",
      },
      memoryFormat: {
        title: "Muisti oppii useammilla malleilla",
        body: "Jos muistin malli ei hyväksy pyydettyä vastausmuotoa, se vastaa nyt ilman sitä. Näin keskusteluista opitut asiat jäävät muistiin.",
      },
      liveChat: {
        title: "Vastauksia voi seurata",
        body: "Vastaus näkyy sitä mukaa kuin Botti kirjoittaa sitä, myös puhelimessa. Muokattu viesti näkyy heti, ja Botin vaiheiden tekstit voi kopioida.",
      },
      pauseAll: {
        title: "Keskeytä kaikki",
        body: "Yksi kytkin pysäyttää kaikki Botit: rutiinit ja uudet työt odottavat, kunnes joku jatkaa, ja jo käynnissä oleva työ tehdään loppuun.",
      },
      forYou: {
        title: "Sinulle-sivu on nyt luettelo",
        body: "Sinua odottavat asiat ovat yhdessä luettelossa, uusin ensin. Jokainen avautuu luettelon viereen, ja siinä voit vastata ja kumota vastauksesi.",
      },
      views: {
        title: "Näkymät Botin tiedoille",
        body: "Botit voivat näyttää tuloksia vastauksissaan tallennetun näkymän avulla. Avaa Näkymät, kun haluat katsella tai poistaa työtilasi näkymiä.",
      },
      calls: {
        title: "Puhelussa Botti kuulee sinut heti",
        body: "Botti kuulee puhelussa sanasi sitä mukaa kuin puhut, vastaa kielelläsi ja alkaa puhua jo ennen kuin koko ääni on valmis.",
      },
      planBudget: {
        title: "Mitä tilauksesta on jäljellä",
        body: "Jos Botin käyttö veloitetaan tilauksesta, Budjetti-sivulla näkyy, paljonko tilauksesta on jäljellä.",
      },
      restoreBackup: {
        title: "Palauta varmuuskopio sovelluksessa",
        body: "Sinä tai Botti voitte palauttaa työtilan varmuuskopiosta Varmuuskopiointi-sivulla.",
      },
      usageHistory: {
        title: "Käyttöhistoria",
        body: "Bottien kulut ja käytetyt tokenit palvelun, mallin ja Botin mukaan 7, 30 tai 90 päivältä.",
      },
      pageLinks: {
        title: "Linkit oikealle sivulle",
        body: "Kun Botti ohjaa sinut johonkin asetukseen, linkki avaa oikean sivun sovelluksessa. Yksinään seisova linkki näkyy korttina.",
      },
      reviews: {
        title: "Käy Botin vaihtoehdot läpi yksitellen",
        body: "Hyväksy, muuta kommentilla tai ohita jokainen vaihtoehto, jonka Botti pyytää sinua tarkistamaan, ja lähetä kaikki kerralla.",
      },
      tasksLine: {
        title: "Botin avoimet tehtävät keskustelun yhteydessä",
        body: "Viestikentän yläpuolisella rivillä näkyy, mitä Botilla on vielä tekemättä. Jokainen tehtävä avautuu siitä.",
      },
      learning: {
        title: "Valitse, miten Botti oppii",
        body: "Botin muistisivulla voit ottaa oma-aloitteisen oppimisen käyttöön tai pois käytöstä tai pyytää Bottia kysymään, ennen kuin se painaa jotain mieleen.",
      },
      filePanel: {
        title: "Tiedostot avautuvat keskustelun viereen",
        body: "Botin luovuttama tiedosto avautuu sivupaneeliin, joten voit lukea sen poistumatta keskustelusta.",
      },
    },
  },
  about: {
    title: "Tietoja",
    versionRow: "Versio",
    hermes: "Hermes",
    connection: "Yhteys",
    connected: "Yhdistetty",
    notConnected: "Ei yhteyttä",
    chats: "Missä keskustelusi ovat",
    chatsLine: "Hermeksessä tällä palvelimella.",
    license: "Lisenssi",
    licenseLine:
      "Apache License 2.0. Helpovi on maksuton ja avointa lähdekoodia, myös yrityksille.",
    diagnostics: "Lataa diagnostiikkatiedosto",
    diagnosticsPreparing: "Valmistellaan…",
    diagnosticsFooter:
      "Versiot ja asetukset tukea varten. Avaimista näkyy vain, onko ne asetettu, eikä mukana ole viestejä, muistia tai tiedostoja. Mitään ei lähetetä minnekään.",
    diagnosticsFailed: "Diagnostiikkatiedostoa ei voitu luoda. Yritä uudelleen.",
  },
};
