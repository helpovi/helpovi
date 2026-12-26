import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Kirjautuneena: {{name}}",
    workspaces: "Työtilasi",
    remove: "Poista tältä puhelimelta",
    connected: "Osoitteessa {{host}} on Novogent.",
    offline: "{{host}} ei vastannut. Tarkista yhteytesi tai se, onko palvelin päällä.",
    serverTooOld: {
      title: "Tämä työtila vaatii päivityksen",
      body: "Palvelin {{host}} käyttää vanhempaa Novogentia kuin mitä tämä sovellus tukee. Sen omistaja voi päivittää sen verkossa: Asetukset, Palvelin.",
    },
    appTooOld: {
      title: "Tämä sovellus vaatii päivityksen",
      reopen:
        "Palvelin {{host}} käyttää uudempaa Novogentia ja sillä on päivitys. Sulje sovellus ja avaa se uudelleen.",
      install:
        "Palvelin {{host}} käyttää uudempaa Novogentia kuin mitä tämä sovellus tukee. Asenna uusin sovellus ja avaa se uudelleen.",
    },
  },
  signIn: {
    title: "Kirjaudu: {{host}}",
    waiting: "Kirjaudu siellä sisään ja hyväksy tämä koodi. Sovellus kirjautuu itsestään.",
    wrongPassword: "Sähköpostiosoite tai salasana on väärä.",
    tooMany: "Liian monta yritystä. Odota minuutti ja yritä uudelleen.",
    denied: "Kirjautuminen hylättiin selaimessa.",
    expired: "Koodi vanheni ennen kuin se hyväksyttiin. Yritä uudelleen.",
    failed: "Kirjautuminen ei onnistunut. Tarkista yhteys ja yritä uudelleen.",
  },
  pair: {
    scan: "Skannaa koodi",
    where:
      "Avaa tietokoneella, jossa olet kirjautuneena, Asetukset, Kirjautuminen ja suojaus, ja näytä koodi.",
    body: "Jatka vain, jos skannasit juuri koodin omasta Novogentistasi.",
    noCamera:
      "Sovellus ei saa käyttää kameraa. Salli se puhelimesi asetuksissa tai kirjoita osoite.",
    unreachable: "{{host}} ei vastannut. Tarkista, että puhelimesi on verkossa ja tavoittaa sen.",
    used: "Koodi on vanhentunut tai jo käytetty. Näytä uusi ja skannaa se.",
    other:
      "Tämä koodi on toiselle tilille palvelimella {{host}}. Jos haluat vaihtaa tiliä tällä puhelimella, kirjaudu ensin siellä ulos.",
    failed: "Kirjautuminen ei onnistunut. Yritä uudelleen.",
  },
  lock: {
    title: "Sovelluksen lukitus",
    body: "Kun palaat sovellukseen, se pyytää kasvojasi, sormenjälkeäsi tai pääsykoodia, ja sovellusvalitsin piilottaa sisällön.",
    bodyAndroid:
      "Kun palaat sovellukseen, se pyytää kasvojasi, sormenjälkeäsi tai näytön lukitusta. Sovellusvalitsin piilottaa sisällön, eikä sovelluksesta voi ottaa näyttökuvia.",
    noPasscode: "Aseta ensin näytön lukitus puhelimesi asetuksissa.",
    locked: "Novogent on lukittu",
    unlock: "Avaa lukitus",
    ask: "Avaa Novogentin lukitus",
  },
  files: {
    from: "Mistä?",
    library: "Kuvat ja videot",
    camera: "Ota kuva",
    documents: "Tiedostot",
    paste: "Liitä kuva",
    noPicture: "Leikepöydällä ei ole kuvaa.",
    noCamera: "Sovellus ei saa käyttää kameraa. Salli se puhelimesi asetuksissa.",
    notRead: "Tiedostoa ei voitu lukea. Yritä uudelleen.",
    sending: "{{percent}} %",
    share: "Tallenna tai jaa",
    shareNamed: "Tallenna tai jaa: {{name}}",
    openElsewhere: "Avaa toisessa sovelluksessa",
    noApp: "Yksikään puhelimen sovellus ei avaa tiedostoa {{name}}.",
    refused: "Sinulla ei ole lupaa avata tätä tiedostoa.",
    options: "Suodata ja lajittele",
    seek: "Kohta tiedostossa {{name}}",
    zoom: "Katso lähempää nipistämällä tai kaksoisnapauttamalla.",
  },
  push: {
    blocked:
      "Puhelimesi estää Novogentin ilmoitukset. Salli ne puhelimen asetuksissa ja ota sitten tämä käyttöön.",
    noPush:
      "Puhelinta ei voitu rekisteröidä ilmoituksiin Google Playssa. Yritä myöhemmin uudelleen.",
    general: "Sinulle on uutisia. Avaa Novogent nähdäksesi ne.",
    sending: "Vastaustasi lähetetään",
    failed: "Vastaustasi ei otettu vastaan. Vastaa avaamalla Novogent.",
    gone: "Sitä, mistä tämä ilmoitus kertoi, ei enää ole.",
    channel: {
      requests: "Pyynnöt ja päätökset",
      messages: "Viestit",
      calls: "Vastaamattomat puhelut",
      routines: "Rutiinit",
      company: "Työ ja budjetti",
    },
  },
  progress: {
    channel: "Botit työssä",
    stopping: "Pysäytetään",
    failed: "Pysäytys ei onnistunut. Avaa Novogent",
  },
  board: {
    choose: "Valitse",
  },
  chat: {
    select: "Valitse tekstiä",
    selectHint: "Pidä sanaa painettuna ja vedä viimeiseen haluamaasi sanaan.",
    emojiHint: "Kirjoita näppäimistöltä mikä tahansa emoji.",
  },
  groups: {
    link: {
      title: "Puhelin ei tunne tätä työtilaa",
      body: "Linkki kuuluu osoitteeseen {{host}}. Lisää työtila ja kirjaudu siihen, ja avaa linkki sitten uudelleen.",
    },
  },
  cards: {
    frameAsks: "Saako tämä sivu jatkaa?",
    frameOpens: "Avataanko tämä osoite?",
    frameSends: "Lähetetäänkö tämä Botille?",
    frameYes: "Jatka",
  },
  company: {
    moveUnder: "Siirrä toisen alaisuuteen",
    moved: "{{name}} raportoi nyt: {{to}}.",
    movedToTop: "{{name}} ei enää raportoi kenellekään.",
  },
  abilities: {
    toApp: "Palataan sovellukseen viimeistelemään kirjautuminen: {{service}}.",
    openApp: "Avaa sovellus",
    shareCode: "Tallenna tai jaa koodi",
    codeName: "koodi",
    shareFailed: "Koodia ei voitu jakaa. Yritä uudelleen.",
  },
  settings: {
    textSize: "Noudattaa puhelimesi asetusten tekstikokoa.",
    otherPerson: "Siellä kirjautui sisään joku muu. Kirjaudu omalla tililläsi.",
    passkeyInBrowser: "Avaa tämän työtilan puhelimesi selaimessa.",
    pairAnother: "Kirjaa toinen puhelin sisään kirjoittamatta osoitetta tai salasanaa.",
    sendLink: "Lähetä linkki",
    openPhoneSettings: "Avaa puhelimen asetukset",
    notifyAlways:
      "Novogent ilmoittaa, kun Botti on valmis, tarvitsee sinua tai rutiinista on kerrottavaa, silloinkin kun sovellus on kiinni.",
    notifyWhileOpen:
      "Novogent ilmoittaa, kun Botti on valmis, tarvitsee sinua tai rutiinista on kerrottavaa, kun sovellus on auki. Kun se on kiinni, tänne ei tule mitään.",
    notifyUnsupported:
      "Tässä puhelimessa ei ole Google Play -palveluja, jotka välittävät ilmoitukset, joten niitä ei tule.",
    menuHint:
      "Siirrä sivua tai ryhmää sen valintapainikkeella. Piilotetut sivut jäävät kohtaan ”Muut”.",
    menuEmpty: "Ei vielä sivuja. Siirrä sivu tänne sen valintapainikkeella.",
    menuAllShown: "Kaikki sivut ovat valikossa.",
    moveTo: "Siirrä ryhmään {{name}}",
    colour: {
      title: "Valitse väri",
      use: "Käytä tätä väriä",
      hue: "Sävy",
      saturation: "Kylläisyys",
      brightness: "Kirkkaus",
    },
  },
  voice: {
    micDenied:
      "Sovellus ei saa käyttää mikrofonia. Salli se puhelimesi asetuksissa. Voit yhä kirjoittaa.",
    paused: "Jokin muu puhelimessasi otti äänen. Puhelu on pidossa.",
    resume: "Jatka puhelua",
    speed: "Toistonopeus {{speed}}",
    tooLong: "Tallenne on liian pitkä toistettavaksi tässä. Avaa se Tiedostot-sivulta.",
    gestures:
      "Napauta klikataksesi, pidä painettuna hiiren kakkospainikkeen sijaan ja vedä valitaksesi. Kaksi sormea vierittää, ja nipistys zoomaa.",
    whole: "Näytä koko näyttö",
  },
  apps: {
    saves: "Tallennetaanko tämä tiedosto?",
    noMicrophone:
      "Sovellus ei saa käyttää mikrofonia. Salli se puhelimesi asetuksissa ja yritä uudelleen.",
  },
  server: {
    workspaceThere:
      "Työtila aukeaa vain palvelimen omalla tietokoneella. Jos haluat avata sen tästä, ota siellä asetuksissa etäkäyttö käyttöön.",
    copyCode: "Kopioi koodi",
    codeCopied: "Kopioitu",
    sendThere: "Lähetä toiselle laitteelle",
    leavingPhone:
      "Puhelin menettää yhteyden työtilaan osoitteessa {{address}}. Avaa se sen jälkeen täällä osoitteessa {{next}}.",
    leavingPhoneThere:
      "Puhelin menettää yhteyden työtilaan. Sen jälkeen se aukeaa vain palvelimen omalla tietokoneella osoitteessa http://localhost:{{port}}.",
    elsewhere: "Novogent siirtyy uuteen osoitteeseen. Avaa se sieltä hetken kuluttua.",
    onlyThere:
      "Novogent aukeaa nyt vain palvelimen omalla tietokoneella. Käytä siellä tätä osoitetta.",
    notThereYet: "Uusi osoite ei vielä vastaa tästä puhelimesta. Yritä hetken kuluttua uudelleen.",
  },
  notFound: {
    title: "Tätä sivua ei ole",
    home: "Palaa alkuun",
  },
};
