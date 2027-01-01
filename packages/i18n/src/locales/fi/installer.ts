import type { Translated } from "../../translation";

export const installer: Translated = {
  common: {
    yes: "kyllä",
    no: "ei",
    cancelled:
      "Keskeytetty. Jo valmiit vaiheet jäävät voimaan. Jatka suorittamalla komento uudelleen.",
    needsAnswer:
      "Kysymykseen ”{{question}}” ei ole vastausta. Suorita komento päätteessä tai anna vastaus valitsimena (helpovi help).",
  },
  companion: {
    title: "Yhdistä Hermes olemassa olevaan työtilaan",
    origin:
      "Anna työtilan HTTPS-osoite. Itse palvelimella voit käyttää osoitetta http://127.0.0.1 ja palvelimen porttia.",
    name: "Anna tämän tietokoneen Hermes-asennukselle nimi. Samalla nimellä voit yhdistää sen uudelleen.",
    invalidName:
      "Käytä 1–32 merkkiä: pieniä kirjaimia a–z, numeroita tai yhdysmerkkejä. Aloita kirjaimella tai numerolla.",
    invalidOrigin: "Anna pelkkä työtilan osoite. Etäyhteys vaatii HTTPS:n.",
    secret:
      "Anna kertakäyttöinen pariliitoskoodi, jonka löydät työtilastasi kohdasta Asetukset > Palvelin.",
    code: "Anna pariliitoskoodi kokonaan.",
    restore: "Palautetaanko kadonnut Hermes-asennus työtilan varmuuskopiosta tälle tietokoneelle?",
    renewCode:
      "Hanki kadonneelle asennukselle uusi koodi kohdassa Asetukset > Palvelin ja anna se tähän. Koodi kertoo, mistä työtilasta on kyse.",
    backupFile: "Anna koko polku omistajan .age-varmuuskopioon tällä tietokoneella.",
    invalidFile: "Anna koko polku olemassa olevaan .age-tiedostoon.",
    installation:
      "Kopioi kadonneen asennuksen tunnus kohdasta Asetukset > Palvelin ja anna se tähän.",
    invalidInstallation: "Anna asennuksen tunnus kokonaan, yhdysmerkit mukaan lukien.",
    restoring: "Palautetaan valittua Hermes-asennusta",
    restoreFailed:
      "Asennusta ei voitu palauttaa. Tarkista varmuuskopio, työtila ja asennuksen tunnus. Jos haluat palauttaa muualle, käytä uutta nimeä.",
    incomplete:
      "Kansiossa on jo tietoja. Palauta varmuuskopio aloittamalla alusta nimellä, joka ei ole käytössä.",
    retry:
      "Tämä asennus odottaa pariliitosta. Avaa asennusohjelma, käytä samaa nimeä ja työtilan osoitetta ja hanki asennukselle uusi koodi kohdassa Asetukset > Palvelin.",
    foreign: "Nimi kuuluu toiselle työtilalle. Valitse uusi nimi.",
    busy: "Hermes-asennuksen pariliitos tai huolto on jo käynnissä. Odota, että se valmistuu.",
    protected: "Kansiossa on erillisiä Hermes-asennuksia. Poista Helpovi poistamatta sen tietoja.",
    options:
      "Tätä yhteyttä voi huoltaa päivittämättä Hermestä ja poistamatta sen tietoja. Jätä pois valitsimet --hermes ja --purge.",
    missing:
      "Tällä nimellä ei löytynyt asennusta, jolla on pariliitos. Tarkista nimi tai muodosta Hermeksen pariliitos uudelleen.",
    incompatible:
      "Tämä asennus tarvitsee Hermeksen version {{min}} tai uudemman ja sen yhdyskäytäväasiakkaan. Tarkista tälle tietokoneelle asennettu versio.",
    working:
      "Ei voitu varmistaa, että Botit ovat vapaana. Tarkista Hermes ja odota, että käynnissä olevat työt valmistuvat.",
    older:
      "Paketti on vanhempi kuin asennettu versio. Käytä komentoa rollback samalla asennuksen nimellä.",
    affected: "Muutos vaikuttaa näihin Botteihin asennuksessa {{name}}: {{bots}}.",
    maintained: "{{name}} on taas yhteydessä työtilaan. Käytössä on Helpovi {{version}}.",
    removed:
      "Yhteyspalvelu ja asennetut versiot poistettu. Hermeksen kotikansio, pariliitos ja työtila ovat tallella.",
    maintenanceFailed:
      "Huolto ei onnistunut. Tarkista asennuksen tiedostot ja yhteys työtilaan, ennen kuin yrität uudelleen.",
    recovered:
      "Edellinen versio palautettiin. Yritä muutosta uudelleen suorittamalla komento vielä kerran.",
    recoveryFailed:
      "Palautus jäi kesken. Tarkista Hermes ja yhteys työtilaan ja suorita sitten komento repair samalla nimellä.",
    unavailable: "Tällä tietokoneella ei voi käyttää taustapalveluja.",
    pairing: "Tarkistetaan työtilaa ja Hermes-asennusta",
    failed:
      "Yhteyttä ei voitu vahvistaa. Tarkista osoite ja pyydä työtilan omistajalta uusi koodi.",
    done: "Hermeksen pariliitos on muodostettu. Näet yhteyden tarkistusten tilan kohdassa Asetukset > Palvelin.",
  },
  help: {
    companion: "Yhdistä erillinen Hermes-asennus olemassa olevaan työtilaan",
    usage: "Käyttö: helpovi <command> [valitsimet]",
    onboard: "Asenna Helpovi tälle koneelle tai suorita asennus uudelleen",
    doctor: "Tarkista kone, sen Hermes ja asennus muuttamatta mitään",
    repair: "Etsi Hermes uudelleen ja korjaa se, mikä estää Helpovia saamasta siihen yhteyttä",
    status: "Näytä asennus ja tarkista, vastaako se",
    control: "Käynnistä palvelin (ja sen tunneli), pysäytä se tai käynnistä se uudelleen",
    logs: "Näytä palvelimen tuloste; -f seuraa sitä jatkuvasti, --tunnel näyttää tunnelin tulosteen",
    update:
      "Asenna tämä versio ja käynnistä uudelleen; päivittää ensin Hermeksen, jos versio vaatii sitä tai käytät valitsinta --hermes",
    updateCheck:
      "Kokeile päivitystä tietojen kopiolla ja kerro, mitä se tekisi; käynnissä oleva versio pysyy ennallaan",
    rollback:
      "Palaa versioon, joka oli asennettuna ennen tätä; --data palauttaa myös ennen päivitystä tallennetut tiedot",
    connect: "Muuta sitä, miten Helpoviin saa yhteyden",
    quick: "Avaa väliaikainen julkinen osoite ilman Cloudflare-tiliä, kunnes painat Ctrl+C",
    serve: "Aja palvelinta tässä päätteessä (taustapalvelu käyttää tätä)",
    uninstall: "Poista taustapalvelut ja asennetut versiot; --purge poistaa myös tiedot",
    backup: "Varmuuskopioi koko asennus heti, samalla tavalla kuin ajastettu varmuuskopiointi",
    restore: "Korvaa tämän asennuksen tiedot varmuuskopiolla; kysyy sen palautusavaimen",
    options: "Valitsimet:",
    home: "Asennuksen kansio (oletus ~/.helpovi)",
    lang: "Näiden viestien kieli",
    yes: "Älä kysy mitään, käytä joka kysymykseen oletusta",
    access: "Miten Helpoviin saa yhteyden, ilman kysymystä",
    memory: "Valmistele muistin Honcho Dockerissa tai jätä valmistelematta, ilman kysymystä",
  },
  system: {
    title: "Tämä kone",
    checking: "Tarkistetaan konetta",
    checked: "Kone tarkistettu",
    lowMemory: "Koneessa on alle 2 Gt muistia. Botit voivat toimia hitaasti tai pysähtyä.",
    lowDisk: "Levyllä on vapaata alle 5 Gt.",
    inContainer:
      "Tämä näyttää kontilta. Kontissa helpompi tapa on Helpovin levykuva (deploy/docker).",
  },
  node: {
    looking: "Etsitään Nodea, jolla Helpovin palvelin toimii",
    hermes: "Hermeksen Node {{version}}",
    system: "Tämän tietokoneen Node {{version}} ({{path}})",
    installing: "Pyydetään Hermestä asentamaan oma Nodensa",
    installFailed: "Hermes ei voinut asentaa Nodeaan (paluukoodi {{code}}).",
    missing:
      "Hermeksessä tai tällä tietokoneella ei ole Nodea {{min}} tai uudempaa, eikä Hermes voinut asentaa sitä.",
  },
  report: {
    os: "{{name}} ({{arch}})",
    memory: "Muisti: vapaana {{free}} Gt / {{total}} Gt",
    disk: "Levy: vapaana {{free}} Gt",
    service: "Taustapalvelut: {{manager}}",
    serviceNone: "Ei taustapalvelujen hallintaa; Helpovi toimii vain niin kauan kuin pääte on auki",
    linger:
      "Käyttäjän {{user}} palvelut pysähtyvät, kun käyttäjä kirjautuu ulos. Pidä Helpovi käynnissä suorittamalla kerran: sudo loginctl enable-linger {{user}}",
    container: "Käynnissä kontissa",
    root: "Käynnissä root-käyttäjänä. Tavallinen käyttäjätili on Boteille turvallisempi.",
    tools: "Löytyi: {{tools}}",
    hermesNone: "Koneella ei ole Hermestä",
    hermesWsl:
      "Hermes on asennettu tämän tietokoneen Linuxiin (WSL): {{path}}. Helpovi tarvitsee Hermeksen suoraan Windowsiin. Tuo sen agentit mukaan suorittamalla Linuxissa hermes backup, ja kun Hermes on asennettu Windowsiin, suorita siellä hermes import syntyneellä tiedostolla.",
    hermesBroken: "ei toimi: {{error}}",
    hermesMethod: "asennustapa {{method}}, kansio {{dir}}",
    hermesOld: "vanhempi kuin {{min}}, joka on vanhin Helpovin kanssa toimiva Hermes",
    hermesNoClient: "tässä Hermeksessä ei ole yhdyskäytäväasiakasta Nodelle; päivitä se",
    hermesDesktop: "Hermeksen työpöytäsovellus on asennettu: {{path}}",
    hermesContainer: "Hermes-kontti on käynnissä: {{name}}",
    homeMissing: "Kansiota {{path}} ei vielä ole",
    home: "{{path}}",
    homeProfiles_one: "{{count}} agentti: {{names}}",
    homeProfiles_other: "{{count}} agenttia: {{names}}",
    homeModel: "Malli: {{model}} ({{provider}})",
    homeNoModel: "Mallia ei ole vielä valittu",
    homeGatewayUp: "Yhdyskäytävä käynnissä (v{{version}})",
    homeGatewayDown: "Yhdyskäytävä ei ole käynnissä",
    homePluginOn: "Helpovin lisäosa on käytössä ({{target}})",
    homePluginOff: "Helpovin lisäosa on linkitetty mutta pois käytöstä ({{target}})",
    homeBotMode: "Helpovin Botit ovat jo täällä",
  },
  hermes: {
    title: "Hermes",
    looking: "Etsitään Hermestä",
    shared:
      "Pysäytetty, koska Hermeksen muuttaminen voi keskeyttää töitä näissä asennuksissa: {{names}}. Tarkista ennen päivitystä tai korjausta, mitkä asennukset käyttävät samaa Hermestä.",
    unknown: "tunnistamaton paikallinen asennus",
    found_one: "Löytyi yksi Hermes",
    found_other: "Löytyi {{count}} Hermes-asennusta",
    oldQuestion: "Hermes {{version}} on vanhempi kuin {{min}}. Mitä tehdään?",
    update: "Päivitä tämä Hermes",
    install: "Asenna uusi Hermes sen virallisella asennusohjelmalla",
    folder: "Se on toisessa kansiossa",
    folderQuestion: "Missä kansiossa Hermeksesi on?",
    folderEmpty: "Tässä kansiossa ei ole Hermestä. Valitse se, jossa on Hermeksen config.yaml.",
    folderTaken:
      "Tämä kansio kuuluu tälle tietokoneelle asennetulle Helpoville. Valitse toinen kansio.",
    folderNoProgram:
      "Tässä kansiossa on Hermeksen agentit, mutta ei niitä suorittavaa ohjelmaa. Valitse toinen kansio. Jos haluat säilyttää nämä agentit, peruuta, aloita alusta, asenna uusi Hermes ja ilmoita tämä kansio, kun kysytään, missä Botit sijaitsevat.",
    stop: "Lopeta tähän",
    stopHint: "Asenna Hermes itse ja suorita tämä sitten uudelleen",
    missingQuestion: "Koneella ei ole Hermestä, jota Helpovi voi käyttää. Asennetaanko se nyt?",
    namedBroken:
      "Helpoville valittu Hermes ei toimi ({{bin}}: {{problem}}). Mitään ei muutettu. Korjaa se tai valitse toinen Hermes ja suorita tämä sitten uudelleen.",
    namedNoClient:
      "Helpoville valitussa Hermeksessä ({{bin}}) ei ole yhdyskäytäväasiakasta Helpoville. Mitään ei muutettu. Päivitä se tai valitse toinen Hermes ja suorita tämä sitten uudelleen.",
    stopped: "Pysäytetty. Asenna Hermes ({{url}}) ja suorita sitten helpovi onboard uudelleen.",
    stopped_app:
      "Pysäytetty. Asenna Hermes ({{url}}) ja sitten Helpovi uudelleen tälle tietokoneelle.",
    updating: "Päivitetään Hermestä sen omalla päivitysohjelmalla",
    updateFailed: "Hermeksen päivitys päättyi koodiin {{code}}.",
    installing: "Suoritetaan Hermeksen asennusohjelmaa ({{url}})",
    installFailed: "Hermeksen asennusohjelma päättyi koodiin {{code}}.",
    installerChanged:
      "Ladattu Hermeksen asennusohjelma ei ole Helpovin odottama ({{url}}). Mitään ei suoritettu.",
    installerUnreachable:
      "Hermeksen asennusohjelmaa ei voitu ladata ({{url}}). Mitään ei suoritettu. Tarkista tämän tietokoneen internetyhteys.",
    retry: "Yritä uudelleen",
    installed: "Hermes asennettu",
    notSettled:
      "Asennuksen ja päivityksen jälkeenkään koneella ei ole Hermestä, jota Helpovi voi käyttää. Lisätietoja: helpovi doctor.",
    notSettled_app:
      "Asennuksen ja päivityksen jälkeenkään koneella ei ole Hermestä, jota Helpovi voi käyttää. Katso valikosta Tämän tietokoneen Helpovi > Tarkista tietokone.",
    preparing: "Valmistellaan työtilan Hermestä",
    prepared: "Hermes on valmis",
  },
  home: {
    title: "Hermeksen kotikansiot",
    question: "Missä työtilan Botit asuvat?",
    separate: "Omassa Hermes-kotikansiossaan (suositus)",
    separateHint: "{{path}}; oma Hermeksesi pysyy ennallaan",
    existing: "Sinun Hermeksessäsi",
    existingHint_one: "{{path}}; sen agentista tulee Botti",
    existingHint_other: "{{path}}; sen {{count}} agentista tulee Botteja",
    existingNew: "{{path}}, luodaan nyt",
    folder: "Toisessa kansiossa olevassa Hermeksessä",
    sharedGateway: "Hermeksesi yhdyskäytävä on käynnissä, ja myös Helpovi käyttää sitä.",
  },
  workspace: {
    question: "Kansio Bottien tiedostoille ja projekteille",
    absolute: "Anna koko polku: alussa / tai Windowsissa aseman kirjain.",
    inRepository:
      "{{repository}} on git-repositorio. Siinä työskentelevät Botit pitäisivät sitä omana projektinaan.",
  },
  port: {
    invalid: "{{port}} ei ole portin numero (1–65535).",
    moved: "Portti {{from}} on varattu, joten Helpovi käyttää porttia {{to}}.",
    busy: "Toinen ohjelma käyttää porttia {{port}}.",
  },
  access: {
    question: "Miten Helpoviin saa yhteyden?",
    addressUsed: "Toinen työtila käyttää tätä osoitetta. Valitse toinen isäntänimi.",
    invalidHostname: "Anna isäntänimi, esimerkiksi helpovi.example.com, ilman alkua https://.",
    local: {
      label: "Vain tältä tietokoneelta",
      hint: "http://localhost; yhteyden muualta voi lisätä milloin tahansa kohdassa Asetukset > Etäkäyttö tai komennolla helpovi connect",
      hint_app:
        "http://localhost; yhteyden muualta voi lisätä milloin tahansa valikosta Tämän tietokoneen Helpovi",
    },
    lan: {
      label: "Lähiverkko",
      hint: "Saman verkon puhelimilla osoite on {{address}}",
      none: "Koneella ei ole lähiverkon osoitetta.",
      passkeys:
        "Selaimet sallivat pääsyavaimet ja ilmoitukset vain HTTPS-yhteydellä tai localhostissa. Lähiverkon osoitteessa kirjaudutaan salasanalla.",
    },
    cloudflare: {
      label: "Cloudflare Tunnel (suositus, kun yhteys otetaan muualta)",
      hint: "Kiinteä https-osoite omassa verkkotunnuksessasi ilman avointa porttia; vaatii Cloudflare-tilin, johon verkkotunnus on liitetty",
      hostname: "Osoite verkkotunnuksessasi",
      downloading: "Ladataan cloudflaredia",
      downloaded: "cloudflared ladattu",
      needsLogin:
        "Cloudflareen kirjautuminen vaatii selaimen. Suorita helpovi connect päätteessä tai valitse tapa, joka käyttää tokenia (cloudflare-token).",
      loginNote:
        "Selaimeen avautuu Cloudflaren sivu: kirjaudu sisään, valitse verkkotunnus ja hyväksy. Jos selain ei avaudu, avaa linkki, jonka cloudflared tulostaa.",
      loginFailed: "Cloudflareen kirjautuminen jäi kesken.",
      downloadFailed: "cloudflaredia ei voitu ladata.",
      creating: "Otetaan tunnelia käyttöön",
      tunnelFailed: "Tunnelia ei voitu ottaa käyttöön.",
      routing: "Ohjataan osoitetta tunneliin",
      recordExists: "{{host}} osoittaa jo muualle. Ohjataanko se sen sijaan tähän tunneliin?",
      routeFailed: "DNS-tietuetta ei voitu luoda.",
    },
    cloudflareToken: {
      label: "Cloudflare Tunnel tokenilla",
      hint: "Luo tunneli Cloudflaren hallintapaneelissa ja liitä sen token; selainta ei tarvita täällä",
      steps:
        "1. Avaa Cloudflaren hallintapaneelissa Zero Trust > Networks > Tunnels > Create a tunnel (Cloudflared).\n2. Lisää kohtaan Public hostname osoite ja aseta sen palveluksi {{service}}\n3. Kopioi token sivulla näkyvästä asennuskomennosta (pitkä teksti kohdan --token jälkeen).",
      token: "Tunnelin token",
      invalid: "Tämä ei näytä tunnelin tokenilta.",
    },
    tailscale: {
      label: "Tailscale (yksityinen verkko)",
      ready: "Tailnet-verkkosi laitteilla osoite on https://{{name}}",
      stopped: "Tailscale on asennettu, mutta yhteys puuttuu. Suorita ensin tailscale up.",
      missing: "Tailscalea ei ole asennettu (tailscale.com/download).",
      serving: "Otetaan tailnet-osoitetta käyttöön",
      serveFailed:
        "tailscale serve epäonnistui. HTTPS on ehkä otettava käyttöön tailnet-verkolle Tailscalen hallintapaneelissa, ja ilman sudoa Tailscale tarvitsee kerran komennon: sudo tailscale set --operator=$USER",
    },
    proxy: {
      address: "Välityspalvelimen IP-osoite (Helpovi luottaa kävijän tiedoissa vain siihen)",
      invalidAddress: "Anna IP-osoite, esimerkiksi 192.168.1.10.",
      label: "Oma verkkotunnus ja käänteinen välityspalvelin",
      hint: "Caddy, nginx, Traefik tai muu välityspalvelin tämän koneen edessä",
      url: "Osoite, josta Helpovi avataan",
      invalid: "Anna koko osoite, esimerkiksi https://helpovi.example.com.",
      remote:
        "Onko välityspalvelin toisella koneella? Silloin Helpovi kuuntelee verkkoa eikä vain tätä konetta.",
      snippet: "Välityspalvelimen asetukset (tallennettu myös kansioon {{folder}})",
    },
  },
  app: {
    installing: "Asennetaan Helpovia",
    installed: "Helpovi {{folder}} asennettu",
  },
  plugin: {
    enabling: "Otetaan Helpovin Hermes-lisäosaa käyttöön",
    enabled: "Lisäosa käytössä",
    keptFolder: "Lisäosan kansio jätettiin ennalleen",
    keptFolderNote:
      "Hermeksellä on jo oma plugins/helpovi-kansio, joten se jätettiin ennalleen. Jos haluat käyttää tämän version lisäosaa, poista kansio ja suorita tämä uudelleen.",
    reloading: "Ladataan uutta lisäosaa Hermekseen",
    reloaded_one: "Uusi lisäosa on Hermeksessä käytössä yhdellä Botilla",
    reloaded_other: "Uusi lisäosa on Hermeksessä käytössä {{count}} Botilla",
    noGateway: "Hermeksen yhdyskäytävä ei ole käynnissä; se lataa uuden lisäosan käynnistyessään",
    notReloaded: "Hermekseen jäi edellinen lisäosa",
    reloadFailed:
      "Hermes käyttää edellistä lisäosaa, kunnes sen yhdyskäytävä käynnistyy uudelleen (hermes gateway restart). Botit, joita tämä koskee: {{bots}}.",
    reloadFailed_app:
      "Hermes käyttää edellistä lisäosaa, kunnes sen yhdyskäytävä käynnistyy uudelleen, esimerkiksi tietokoneen uudelleenkäynnistyksessä. Botit, joita tämä koskee: {{bots}}.",
  },
  gateway: {
    installing: "Otetaan Hermeksen yhdyskäytävää käyttöön taustapalveluna",
    installed: "Hermeksen yhdyskäytäväpalvelu on valmis",
    failed:
      "Hermeksen yhdyskäytäväpalvelua ei voitu ottaa käyttöön; Helpovin palvelin käynnistää yhdyskäytävän tarvittaessa",
    stopping: "Pysäytetään Helpovin Bottien Hermes-yhdyskäytävää",
    stopped: "Hermeksen yhdyskäytävä pysäytetty",
    notStopped:
      "Hermeksen yhdyskäytävä ei pysähtynyt; sen Botit jatkavat töitä, kunnes se sulkeutuu",
    checking: "Tarkistetaan, saako Helpovi yhteyden Hermekseen",
    reachable: "Helpovilla on yhteys Hermekseen",
    unreachable: "Helpovi ei saa yhteyttä Hermekseen",
    reasonTitle: "Hermeksen viesti",
    repairLater:
      "Botit eivät voi vastata, ennen kuin Helpovi saa yhteyden Hermekseen. Kun yllä oleva syy on selvitetty, helpovi repair tarkistaa ja korjaa yhteyden.",
    repairLater_app:
      "Botit eivät voi vastata, ennen kuin Helpovi saa yhteyden Hermekseen. Kun yllä oleva syy on selvitetty, tarkista ja korjaa yhteys valikosta Tämän tietokoneen Helpovi > Korjaa yhteys Hermekseen.",
  },
  service: {
    installing: "Otetaan taustapalvelua käyttöön",
    installed: "Taustapalvelu valmis ({{manager}})",
    starting: "Käynnistetään Helpovia",
    started: "Helpovi käynnistetty",
    unavailable: "Koneella ei ole taustapalvelujen hallintaa. Käynnistä Helpovi itse.",
    linger:
      "Käyttäjän {{user}} palvelut pysähtyvät, kun käyttäjä kirjautuu ulos. Pidä Helpovi käynnissä suorittamalla kerran: sudo loginctl enable-linger {{user}}",
    lingerOn: "Helpovi pysyy käynnissä, vaikka kirjaudut ulos",
    runYourself: "Käynnistä Helpovi komennolla",
  },
  health: {
    waiting: "Odotetaan palvelimen vastausta",
    up: "Palvelin vastaa (v{{version}})",
    timeout: "Palvelin ei vastannut 90 sekunnissa",
    failed: "Helpovi ei käynnistynyt.",
    logsTitle: "Selvitä syy komennolla",
  },
  done: {
    title: "Helpovi on valmis",
    open: "Avaa {{url}}",
    addresses: "Helpovi vastaa myös näissä osoitteissa:",
    ownerLink: "Luo työtilan omistajan tili tästä linkistä, jossa käyttöönottokoodi on valmiina:",
    ownerCode: "Käyttöönottokoodi, jos kirjoitat osoitteen itse: {{code}}",
    model:
      "Sitten sovellus pyytää yhdistämään mallipalvelun tilin, ja ensimmäinen Botti odottaa keskustelussaan.",
    connectLater: "Yhteys puhelimesta tai muualta: helpovi connect",
    outro: "Valmis.",
  },
  onboard: {
    title: "Helpovi {{version}}",
    again:
      "Helpovi {{version}} on jo asennettu kansioon {{home}}. Työtilan tiedot säilyvät, ja vain se muuttuu, minkä valitset.",
    applying: "Asennetaan",
    stopped: "Asennus keskeytetty.",
  },
  doctor: {
    title: "Helpovin tarkistus",
    noInstall: "Helpovia ei ole vielä asennettu kansioon {{home}} (helpovi onboard).",
    noInstall_app: "Helpovia ei ole vielä asennettu kansioon {{home}}.",
    done: "Tarkistus valmis, mitään ei muutettu.",
  },
  status: {
    title: "Asennus",
    version: "Versio {{version}} ({{root}})",
    address: "Osoite: {{url}}",
    access: "Yhteystapa: {{kind}}",
    workspace: "Työkansio: {{path}}",
    hermes: "Hermes: {{bin}}, kotikansio {{home}}",
    server: "Palvelimen taustapalvelu: {{state}}",
    tunnel: "Tunnelin taustapalvelu: {{state}}",
    noService: "Ei taustapalvelua, käynnistetään käsin",
    up: "Vastaa (v{{version}})",
    down: "Ei vastaa",
    ownerLink: "Omistajan tilin luonti (ensimmäiseen tiliin asti): {{link}}",
    memory: "Muisti (Honcho): {{url}}, {{state}}",
    memoryUp: "käynnissä",
    memoryDown: "pysäytetty",
    memoryUnknown: "Docker ei vastaa",
    kinds: {
      local: "vain tältä tietokoneelta",
      lan: "lähiverkko",
      cloudflare: "Cloudflare Tunnel",
      "cloudflare-token": "Cloudflare Tunnel tokenilla",
      tailscale: "Tailscale",
      proxy: "oma verkkotunnus ja käänteinen välityspalvelin",
    },
  },
  manage: {
    notInstalled: "Helpovia ei ole asennettu kansioon {{home}} (helpovi onboard).",
    notInstalled_app: "Helpovia ei ole asennettu kansioon {{home}}.",
    noService: "Asennuksella ei ole taustapalvelua. Käynnistä se komennolla helpovi serve.",
    noService_app:
      "Asennus toimii ilman taustapalvelua, joten sovellus ei voi käynnistää tai pysäyttää sitä.",
    started: "Käynnistetty",
    stopped: "Pysäytetty",
    restarted: "Käynnistetty uudelleen",
    restartYourself:
      "Ota uusi versio käyttöön käynnistämällä käynnissä oleva helpovi serve uudelleen.",
    restartYourself_app:
      "Ota uusi versio käyttöön käynnistämällä Helpovi uudelleen siellä, missä se on käynnissä.",
  },
  memory: {
    ask: "Otetaanko muisti käyttöön tällä tietokoneella? Helpovi lataa nyt muistipalvelu Honchon Dockeriin ja käynnistää sen, kun olet valinnut muistin mallit sovelluksessa.",
    preparing: "Ladataan muistin Honchoa (ensimmäisellä kerralla muutama minuutti)",
    prepared: "Muistin Honcho ladattu",
    turnOn:
      "Ota muisti käyttöön sovelluksessa: valitse muistin mallit kohdassa Asetukset > Muisti ja sitten ”Ota muisti käyttöön”.",
    elsewhere:
      "Muisti toimii Honcholla. Linuxissa ja macOS:ssä Helpovi ottaa sen käyttöön itse; täällä voit yhdistää oman Honchosi sovelluksessa kohdassa Asetukset > Muisti.",
    docker: {
      missing:
        "Muisti toimii Dockerissa ajettavalla Honcholla, eikä tällä tietokoneella ole Dockeria. Asenna Docker ja Compose ja ota muisti sitten käyttöön sovelluksessa kohdassa Asetukset > Muisti.",
      stopped:
        "Muisti toimii Dockerissa ajettavalla Honcholla, eikä Docker ole käynnissä. Käynnistä Docker ja ota muisti sitten käyttöön sovelluksessa kohdassa Asetukset > Muisti.",
      denied:
        "Muisti toimii Dockerissa ajettavalla Honcholla, eikä Docker päästä tätä käyttäjää sisään. Lisää käyttäjä docker-ryhmään ja ota muisti sitten käyttöön sovelluksessa kohdassa Asetukset > Muisti.",
    },
    problems: {
      unsupported: "Helpovi ottaa muistin Honchon käyttöön itse vain Linuxissa ja macOS:ssä.",
      noDocker: "Docker ja Compose puuttuvat.",
      dockerStopped: "Docker ei ole käynnissä.",
      dockerDenied: "Docker ei päästä tätä käyttäjää sisään.",
      portsBusy: "Toinen ohjelma käyttää portteja, jotka muistin Honcho tarvitsee.",
      download:
        "Muistin Honchoa ei voitu ladata. Yritä uudelleen sovelluksessa: Asetukset > Muisti.",
      start: "Muistin Honcho ei käynnistynyt.",
      timeout: "Muistin Honcho ei vastannut ajoissa.",
      database: "Muistin tietokantaa ei voitu lukea tai kirjoittaa.",
    },
    failed:
      "Muistin Honchoa ei voitu valmistella. Yritä uudelleen sovelluksessa: Asetukset > Muisti.",
    updating: "Päivitetään muistin Honchoa",
    updated: "Muistin Honcho on ajan tasalla",
    updateFailed: "Muistin Honcho jäi päivittämättä",
    updateFailedNote:
      "Muistin Honcho toimii edelleen aiemmalla versiollaan. Tarkista, että Docker on käynnissä, ja päivitä uudelleen.",
  },
  update: {
    title: "Päivitetään Helpovia",
    done: "Päivitetty.",
    same: "Helpovi {{version}} käyttää jo tätä koontiversiota.",
    older:
      "Paketissa on {{version}}, joka on vanhempi kuin asennettu {{installed}}. Aiempaan versioon pääset komennolla helpovi rollback.",
    older_app:
      "Sovelluksessa on {{version}}, joka on vanhempi kuin asennettu {{installed}}. Aiempaan versioon pääset valikosta Tämän tietokoneen Helpovi > Palaa edelliseen versioon.",
    busy: "Varmuuskopiointi tai palautus on käynnissä. Päivitä, kun se on valmis.",
    checkTitle: "Tarkistetaan päivitystä versioon Helpovi {{version}}",
    checkInstalled: "Uuden version paketit asentuvat",
    checkBefore: "Ennen päivitystä",
    checkOneWay:
      "Päivitys antaa Boteille uudet tunnisteet, eikä helpovi rollback voi kumota sitä, kun se on onnistunut. Kopioi ensin tämän tietokoneen levy.",
    checkHermes: "Päivitys tuo myös Hermeksen uusimman version, eikä sitä voi perua.",
    checkUntried:
      "Tarkistus ei voi kokeilla uuden version käynnistymistä. Jos se ei käynnisty, päivitys palauttaa tämän version.",
    checkDone:
      "Päivitys onnistuu tietojesi kopiolla. Mikään ei muuttunut: Helpovi {{version}} pysyi käynnissä. Asenna päivitys komennolla helpovi update.",
    checkFailed:
      "Päivitys pysähtyisi tähän. Mikään ei muuttunut: Helpovi {{version}} pysyi käynnissä.",
    diskFilled:
      "Levy täyttyi, kun muistin tietokantaa tallennettiin. Vapauta tilaa ja päivitä uudelleen.",
    noRoom: "Päivitys tarvitsee tälle levylle vapaata tilaa {{needed}}, ja sitä on {{free}}.",
    hermesNeeded:
      "Tämä versio tarvitsee Hermeksen {{min}} tai uudemman, ja asennettuna on {{version}}. Hermes päivitetään, kun uutta versiota on kokeiltu tietojesi kopiolla.",
    hermesOld:
      "Hermes on edelleen versiossa {{version}}, ja tämä Helpovin versio tarvitsee version {{min}} tai uudemman. Helpovia ei muutettu. Päivitä Hermes ja sitten Helpovi uudelleen.",
    hermesUntested:
      "Tätä Helpovin versiota ei ole vielä testattu Hermeksen version {{version}} kanssa; uusin testattu on {{tested}}. Kohdasta Asetukset > Palvelin näet, vaikuttaako se johonkin Helpovin osaan.",
    stopping: "Pysäytetään palvelinta",
    stopped: "Palvelin pysäytetty",
    saving: "Tallennetaan tietokantaa nykyisellään",
    saved: "Tietokanta tallennettu tiedostoon {{file}}",
    savingMemory: "Tallennetaan muistin tietokantaa",
    memorySaved: "Muistin tietokanta tallennettu tiedostoon {{file}}",
    memoryNotSaved:
      "Muistin tietokantaa ei voitu tallentaa, joten muisti pysyy tällä kertaa nykyisessä versiossaan.",
    memoryKept:
      "Muisti pysyy nykyisessä versiossaan, koska sen tietokantaa ei voitu ensin tallentaa.",
    trying: "Kokeillaan uuden version tietokantamuutoksia kopiolla",
    tried_one: "Yksi tietokantamuutos onnistuu ongelmitta",
    tried_other: "{{count}} tietokantamuutosta onnistuu ongelmitta",
    noChanges: "Tämä versio ei muuta tietokantaa",
    transferring: "Tarkistetaan Bottien tunnisteita ja työtilan tietoja",
    transferred: "Työtilan tiedot ja Bottien kytkennät tarkistettu",
    incompatible:
      "Tämä koontiversio ei voi avata kaikkia työtiloja. Valitse sellainen, joka tukee niitä.",
    protected: "Asennuksessa on muitakin työtiloja. Poista asennus poistamatta niiden tietoja.",
    savedTransfer:
      "Tälle koontiversiolle on jo aiempi tietokanta. Sen palautustiedostot säilytettiin.",
    uncertain:
      "Kaikkia tietoja ei voitu vahvistaa. Käytä alkuperäistä Hermes-asennusta, Bottien historiaa ja työkansiota.",
    unverified: {
      home: "{{subject}} ei ole sama, jolla asennus otettiin käyttöön. Palauta alkuperäinen Hermes-kotikansio, lisäosan linkki ja työkansio ja päivitä uudelleen.",
      renamed:
        "{{subject}}-botilla oli aiemmin toinen nimi, joten sen vanhoja tietoja ei voi erottaa toisen Botin tiedoista.",
      older:
        "{{subject}} on vanhempi kuin samanniminen Botti, joten se voi kuulua aiemmalle Botille. Myös kopioitu tai palautettu Hermes-kotikansio näyttää tietojaan uudemmalta.",
      history:
        "{{subject}}-botille kirjatut toiminnot ovat toisen Botin historiassa, joten ne voivat kuulua sille.",
      folder: "{{subject}} on linkki. Laita sen tilalle itse kansio ja päivitä uudelleen.",
      database: "Tietokanta ei ole julkaistun version kirjoittama ({{subject}}).",
      record: "Tätä tietoa ei voitu lukea: {{subject}}.",
      changed: "{{subject}} muuttui päivityksen aikana. Päivitä uudelleen.",
    },
    deletedBots:
      "Poistettujen Bottien tiedot ja tiedostot säilytettiin niiden omilla tunnisteilla: {{names}}.",
    severalPeople:
      "Jokaisella on nyt omat keskustelunsa. Tähänastiset keskustelut jäävät ensimmäiselle omistajalle, ja kaikki muut tilit voivat keskustella jokaisen Botin kanssa ja antaa sille töitä. Voit muuttaa tätä kohdassa Asetukset > Ihmiset.",
    unclaimed_one:
      "Yhden rutiinin tai kortin tekijä ei ole tiedossa, joten se saa toistaiseksi vain lukea. Avaa ja tallenna se, niin se toimii puolestasi.",
    unclaimed_other:
      "{{count}} rutiinin ja kortin tekijä ei ole tiedossa, joten ne saavat toistaiseksi vain lukea. Avaa ja tallenna jokainen, niin ne toimivat puolestasi.",
    trialFailed: "Uuden version tietokantamuutokset epäonnistuivat kopiolla",
    stoppedBy: "Miksi päivitys pysähtyi",
    unchanged:
      "Mikään ei muuttunut: Helpovi {{version}} on taas käynnissä, ja sen tiedot ovat ennallaan.",
    stillDown:
      "Mikään ei muuttunut, mutta Helpovi {{version}} ei vastannut, kun se käynnistettiin uudelleen. Selvitä syy komennolla helpovi logs.",
    stillDown_app:
      "Mikään ei muuttunut, mutta Helpovi {{version}} ei vastannut, kun se käynnistettiin uudelleen. Selvitä syy valikosta Tämän tietokoneen Helpovi > Palvelimen tuloste.",
    waiting: "Odotetaan, että Helpovi {{version}} vastaa",
    noAnswer: "Helpovi {{version}} ei vastannut",
    didNotStart: "Helpovi {{version}} ei käynnistynyt.",
    serverOutput: "Palvelimen viimeisin tuloste:",
    reverting: "Palataan versioon {{version}} ja päivitystä edeltäneeseen tietokantaan",
    reverted:
      "Helpovi {{version}} on taas käynnissä, ja sen tiedot ovat kuten ennen päivitystä. Päivitystä ei otettu käyttöön.",
    revertFailed:
      "Myöskään Helpovi {{version}} ei käynnistynyt. Päivitystä edeltänyt tietokanta on tiedostossa {{file}}. Selvitä syy komennolla helpovi logs.",
    revertFailed_app:
      "Myöskään Helpovi {{version}} ei käynnistynyt. Päivitystä edeltänyt tietokanta on tiedostossa {{file}}. Selvitä syy valikosta Tämän tietokoneen Helpovi > Palvelimen tuloste.",
    cannotRevert: "Aiempaa versiota, johon palata, ei ole. Selvitä syy komennolla helpovi logs.",
    cannotRevert_app:
      "Aiempaa versiota, johon palata, ei ole. Selvitä syy valikosta Tämän tietokoneen Helpovi > Palvelimen tuloste.",
  },
  connect: {
    title: "Miten Helpoviin saa yhteyden",
    address: "Uusi osoite",
    done: "Helpovin osoite on nyt {{url}}.",
  },
  quick: {
    starting: "Avataan väliaikaista osoitetta",
    ready: "Väliaikainen osoite (kunnes painat Ctrl+C)",
    temporary:
      "Kuka tahansa, joka tietää osoitteen, pääsee kirjautumissivulle. Osoite vaihtuu joka kerralla; kiinteän saat komennolla helpovi connect.",
    closed: "Väliaikainen osoite on suljettu.",
  },
  backup: {
    title: "Varmuuskopioidaan Helpovia",
    off: "Varmuuskopioilla ei ole vielä palautusavainta. Ota ne käyttöön sovelluksessa kohdassa Asetukset > Varmuuskopiointi. Avain näytetään vain kerran.",
    steps: {
      hermes:
        "Varmuuskopioidaan Hermestä: jokainen Botti, sen keskustelut, muisti, taidot, rutiinit ja kirjautumiset",
      database: "Varmuuskopioidaan Helpovin tietokantaa ja salaisia avaimia",
      memory: "Varmuuskopioidaan muistin tietokantaa",
      archive: "Salataan varmuuskopiota palautusavaimella, työkansio mukaan lukien",
      folder: "Kopioidaan varmuuskopiokansioon",
      s3: "Lähetetään tallennustilaan",
    },
    problems: {
      off: "Varmuuskopioilla ei ole vielä palautusavainta.",
      notInstalled: "Helpovia ei ole asennettu tänne.",
      busy: "Toinen varmuuskopiointi tai palautus on käynnissä.",
      changed:
        "Botit työskentelivät, kun varmuuskopiota tehtiin. Yritä uudelleen, kun ne ovat valmiit.",
      hermes: "Hermes ei voinut varmuuskopioida itseään.",
      database: "Helpovin tietokantaa ei voitu lukea.",
      archive: "Varmuuskopiotiedostoa ei voitu kirjoittaa. Tarkista levyn vapaa tila.",
    },
    done: "Varmuuskopioitu: {{file}} ({{size}})",
    missingMachines:
      "Varmuuskopiosta puuttuu ainakin yhden Hermes-asennuksen tiedot. Tarkista yhteydet kohdassa Asetukset > Palvelin ja varmuuskopioi uudelleen.",
    missingMemory:
      "Muistin tietokanta ei ole tässä varmuuskopiossa, koska sen Honcho ei ollut käynnissä.",
    missingHermesFiles: "Hermes jätti osan tiedostoistaan pois; muut ovat varmuuskopiossa.",
    missingMemoryElsewhere:
      "Muistin tietokanta ei ole tässä varmuuskopiossa: sen palvelu toimii erillään Helpovista. Varmuuskopioi se siellä, missä se toimii.",
    otherUser:
      "Tämä komento täytyy suorittaa sinä käyttäjänä, jona Helpovi toimii, muuten siitä jää tiedostoja, joita Helpovi ei voi lukea. Kontissa lisää --user hermes heti komennon docker exec tai docker compose exec jälkeen.",
    folderFailed: "Kopiointi varmuuskopiokansioon epäonnistui.",
    s3Failed: "Lähetys tallennustilaan epäonnistui.",
  },
  restore: {
    title: "Palautetaan varmuuskopiota",
    noFile: "Tiedostoa {{file}} ei ole.",
    askKey: "Varmuuskopion palautusavain",
    notAKey: "Palautusavaimen alussa on AGE-SECRET-KEY-PQ-1.",
    fetching: "Ladataan varmuuskopiota tallennustilasta",
    opening: "Avataan varmuuskopiota",
    opened: "Varmuuskopio avattu, luotu: {{date}}",
    wrongKey: "Tämä palautusavain ei avaa varmuuskopiota.",
    notABackup: "Tiedosto ei ole Helpovin varmuuskopio, tai se on vioittunut.",
    otherVersion:
      "Varmuuskopion on tehnyt uudempi Helpovin tai Hermeksen versio, joten mitään ei muutettu. Päivitä ensin tämä Helpovi ja palauta varmuuskopio sen jälkeen.",
    otherAccess:
      "Tässä Helpovissa on jo tilejä, ja ne eroavat varmuuskopion tileistä, joten mitään ei muutettu. Palauta varmuuskopio uuteen, tyhjään Helpoviin ennen kuin kukaan luo siellä tilin.",
    nextStart:
      "Varmuuskopio on tarkistettu ja valmis. Helpovi pysähtyy nyt ja asettaa sen paikalleen, kun sen kontti käynnistyy uudelleen. Jos kontti ei käynnisty itsestään minuutissa, käynnistä se. Kontin loki kertoo, milloin palautus on valmis.",
    nextStartUndo: "Jos haluat kumota tämän myöhemmin, palauta {{file}} samalla palautusavaimella.",
    summaryTitle: "Varmuuskopion sisältö",
    summary: "Luotu: {{date}}. Helpovi {{helpovi}}, Hermes {{hermes}}.",
    summaryMemory: "Muistin tietokanta on mukana.",
    summaryNoMemory: "Muistin tietokanta ei ole mukana.",
    undoPoint: "Varmuuskopioidaan ensin tämä asennus, jotta palautuksen voi kumota",
    undoPointMade: "Tämän asennuksen varmuuskopio: {{file}}",
    stopping: "Pysäytetään Helpovia ja sen Botteja",
    steps: {
      hermes: "Palautetaan Hermestä: jokainen Botti, sen keskustelut, muisti ja kirjautumiset",
      database: "Palautetaan Helpovin tietokantaa ja salaista avainta",
      workspace: "Palautetaan työkansiota",
      memory: "Palautetaan muistin tietokantaa ja käynnistetään sen Honcho",
    },
    hermesNote: "Hermes jätti pois joitakin tiedostoja:",
    hermesRefused: "Hermes hylkäsi varmuuskopion eikä palauttanut mitään. Asennus on ennallaan.",
    unchanged: "Helpovi on taas käynnissä entisellään.",
    startYourself:
      "Käynnistä Helpovi uudelleen: asennuksella ei ole taustapalvelua, joka tekisi sen.",
    workspaceAside: "Täällä ollut työkansio on nyt {{folder}}.",
    memoryFailed:
      "Muistin Honchoa ei voitu palauttaa: {{problem}} Botit eivät pääse muistiin, ennen kuin Honcho on taas käynnissä.",
    done: "Palautettu. Jos haluat kumota palautuksen, palauta {{file}} samalla palautusavaimella.",
    failed: "Palautus jäi kesken.",
    undo: "Osa varmuuskopiosta on palautettu. Pääset takaisin entiseen palauttamalla {{file}} samalla palautusavaimella.",
  },
  rollback: {
    incompatible:
      "Tämä versio ei osaa lukea työtilan Bottien tunnisteita. Palauta aiempi versio yhdessä sen oman tietokannan ja työkansioiden kanssa.",
    newerData:
      "Mitään ei muutettu. Nykyinen versio on muuttanut tietoja, joten aiempi versio ei voi käyttää niitä sellaisinaan.",
    askData:
      "Tämä versio muutti tietoja, joten jos palaat, myös tiedot palautuvat aiempaan tilaansa ({{at}}). Sen jälkeen Helpoviin tallennetut asiat jäävät puuttumaan. Nykyisestä tietokannasta säilytetään kopio. Palataanko?",
    askMemory:
      "Tämä versio muutti Bottien muistia, joten jos palaat, myös muisti palautuu aiempaan tilaansa ({{at}}). Sen jälkeen opitut asiat jäävät Boteilta puuttumaan. Palataanko?",
    askBoth:
      "Tämä versio muutti tietoja ja Bottien muistia, joten jos palaat, myös ne palautuvat aiempaan tilaansa ({{at}}). Sen jälkeen Helpoviin tallennetut ja Bottien oppimat asiat jäävät puuttumaan. Nykyisestä tietokannasta säilytetään kopio. Palataanko?",
    withData:
      "Jos haluat silti palata ja palauttaa tiedot aiempaan tilaansa ({{at}}), suorita helpovi rollback --data. Sen jälkeen tallennetut asiat jäävät silloin puuttumaan; nyt käytössä olevat tiedot säilytetään erikseen.",
    stopFirst: "Mitään ei muutettu. Pysäytä ensin Helpovi ja suorita tämä sitten uudelleen.",
    dataBack:
      "Päivitystä edeltäneet tiedot on palautettu. Käytössä ollut tietokanta on tallessa täällä: {{kept}}",
    dataFailed:
      "Päivitystä edeltäneitä tietoja ei voitu palauttaa, joten tämä versio jää käyttöön.",
    memory: "Palautetaan päivitystä edeltänyttä muistia",
    memoryBack: "Muisti on samanlainen kuin ennen päivitystä",
    memoryFailed:
      "Muistia ei voitu palauttaa aiempaan versioonsa. Botit toimivat ilman sitä; sen päivitystä edeltäneet tiedot ovat täällä: {{file}}",
    none: "Aiempaa versiota, johon palata, ei ole.",
    done: "Käytössä on taas {{folder}}.",
  },
  repair: {
    title: "Korjataan Helpovin yhteyttä Hermekseen",
    noVersion:
      "Asennuksessa ei ole versiota, jota korjata. Asenna se uudelleen komennolla helpovi onboard.",
    noVersion_app:
      "Asennuksessa ei ole versiota, jota korjata. Asenna se uudelleen valikosta Tämän tietokoneen Helpovi > Suorita asennus uudelleen.",
    moved: "Helpovi käyttää nyt Hermestä sijainnista {{to}} (aiemmin {{from}})",
    gateway: "Päivitetään Hermeksen yhdyskäytäväpalvelua",
    gatewayStarted: "Hermeksen yhdyskäytäväpalvelu on ajan tasalla ja käynnissä",
    gatewayFailed: "Hermeksen yhdyskäytäväpalvelu ei käynnistynyt",
    noGatewayService:
      "Tässä Hermes-kotikansiossa ei ole yhdyskäytäväpalvelua; Helpovin palvelin käynnistää yhdyskäytävän",
    memory: "Käynnistetään muisti uudelleen",
    memoryStarted: "Muisti on taas käynnissä",
    memoryFailed: "Muisti ei käynnistynyt. {{reason}}",
    done: "Korjattu: Helpovilla on yhteys Hermekseen.",
    notDone: "Helpovi ei vieläkään saa yhteyttä Hermekseen. Syy on yllä Hermeksen viestissä.",
    stopped: "Korjaus pysähtyi.",
  },
  uninstall: {
    purgeQuestion:
      "Poistetaanko {{home}} ja sen mukana työtilan tietokanta, salainen avain ja Helpovin Hermes-kotikansio? Tätä ei voi kumota.",
    keptData:
      "Poistettu. Työtilan tiedot jäävät kansioon {{home}}, josta helpovi onboard löytää ne uudelleen.",
    keptData_app:
      "Poistettu. Työtilan tiedot jäävät kansioon {{home}}, ja ne löytyvät, kun asennat Helpovin uudelleen tälle tietokoneelle.",
    purged: "Poistettu kaikkine tietoineen.",
  },
};
