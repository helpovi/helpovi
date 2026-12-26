import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Muistiinpanot: {{company}}",
  notice:
    "Hei, olen tekoälyavustaja (yritys {{company}}) ja teen tässä puhelussa muistiinpanoja sille, joka minua pyysi. Luen Googlen tekstityksiä enkä tallenna ääntä tai kuvaa. Jos muistiinpanoja ei saa tehdä, poista minut puhelusta.",
  title: "Kokousmuistiinpanot",
  untitled: "Google Meet -puhelu",
  intro:
    "Lähetä Botti {{name}} Google Meet -puheluun, jonka aloitat tai johon sinut on kutsuttu. Sen jälkeen yhteenveto, päätökset ja tehtävät ovat täällä.",
  loadError: "Kokouksiasi ei voitu ladata.",
  setUp: {
    title: "Valmistele puheluihin: {{name}}",
    body: "{{name}} tarvitsee Hermes Agentin Google Meet -lisäosan ja oman selaimen. Lataus kestää muutaman minuutin eikä maksa mitään.",
    action: "Ota käyttöön",
    working:
      "Valmistellaan puheluita varten. Tämä kestää muutaman minuutin, ja voit poistua sivulta.",
    failed:
      "Käyttöönotto ei valmistunut. Tarkista, että palvelimella on yhteys ja vapaata tilaa, ja yritä uudelleen.",
    failedStart: "Käyttöönottoa ei voitu aloittaa.",
    owner:
      "Omistajan täytyy ensin ottaa tämä käyttöön. Siihen riittää yksi painallus tällä sivulla.",
  },
  unfit: {
    title: "{{name}} ei voi liittyä puheluihin täällä",
    body: "Sen tietokone tai siinä oleva Google Meet -lisäosan versio ei toimi tämän kanssa. Novogentin päivitys voi korjata asian.",
  },
  away: "Botin {{name}} tietokone ei vastaa juuri nyt, joten se ei voi liittyä puheluun.",
  noRight:
    "Voit lukea muistiinpanosi täällä. Jotta voit lähettää puheluun Botin {{name}}, tarvitset oikeuden antaa sille töitä.",
  start: {
    title: "Tee muistiinpanot puhelussa",
    link: "Google Meet -linkki",
    linkHint: "Yksi puhelu kerrallaan, esimerkiksi meet.google.com/abc-defg-hij",
    language: "Puhelussa puhuttu kieli",
    action: "Tee muistiinpanot",
    failed: "Puheluun lähettäminen ei onnistunut, Botti: {{name}}. Yritä uudelleen.",
    refused: {
      link: "Tämä ei ole Google Meet -puhelun linkki. Kopioi se kutsusta tai itse puhelusta.",
      busy: "Jokin Botti on jo puhelussa jonkun täällä olevan puolesta. Muistiinpanoja tehdään vain yhdessä puhelussa kerrallaan.",
      held: "{{name}} on keskeytetty tai sen kuukausibudjetti on käytetty.",
      notReady:
        "{{name}} ei ole vielä valmis puheluihin. Katso tätä sivua hetken kuluttua uudelleen.",
    },
  },
  upcoming: {
    title: "Kalenteristasi",
    footer: "Puhelut seuraavien 24 tunnin ajalta. Valitse yksi ja paina ”Tee muistiinpanot”.",
    none: "Seuraavien 24 tunnin aikana ei ole Google Meet -puhelua.",
    failed: "Kalenteriasi ei voitu lukea.",
    connect: "Yhdistä Google-kalenterisi",
    connectNote: "Silloin valitset puhelun täältä sen sijaan, että liittäisit linkin.",
  },
  facts: {
    title: "Ennen kuin aloitat",
    notice:
      "{{name}} kirjoittaa ensin puhelun keskusteluun, että se tekee muistiinpanoja. Jos se ei voi, se poistuu eikä tee muistiinpanoja.",
    enters:
      "Se liittyy nimellä, josta näkee, että se tekee muistiinpanoja, ja jonkun puhelussa olevan täytyy päästää se sisään. Se poistuu odotettuaan ovella {{minutes}} minuuttia.",
    server:
      "Google Meet voi torjua datakeskuksessa olevan palvelimen. Jos niin käy, näet sen täällä.",
    source:
      "Muistiinpanot perustuvat Googlen omiin tekstityksiin, joten nimi tai numero voi olla väärin. Ääntä tai kuvaa ei tallenneta.",
    kept: "Puhelussa sanottu säilytetään {{days}} päivää vain sinulle ja poistetaan sitten. Botin {{name}} tekoälypalvelu lukee sen kerran kirjoittaakseen muistiinpanot.",
  },
  list: {
    title: "Puhelusi",
    footer:
      "Vain sinä näet ne. Muistiinpanot säilyvät, kunnes poistat ne tai Botti poistetaan lopullisesti.",
    empty: "Ei vielä puheluita.",
  },
  stage: {
    starting: "Liittyy puheluun",
    waiting: "Odottaa sisäänpääsyä",
    joined: "Kertoo puhelussa oleville",
    noting: "Tekee muistiinpanoja",
    notingFor_one: "Tehnyt muistiinpanoja {{count}} minuutin",
    notingFor_other: "Tehnyt muistiinpanoja {{count}} minuuttia",
    writing: "Kirjoitetaan muistiinpanoja",
    done: "Muistiinpanot ovat valmiit",
    failed: "Muistiinpanoja ei kirjoitettu",
    empty: "Kukaan ei puhunut, joten muistiinpanoja ei ole",
    ended: "Päättynyt",
  },
  hint: {
    waiting: "Päästä se sisään puhelusta. Sen nimestä näkee, että se tekee muistiinpanoja.",
    captions: "Googlen tekstitykset eivät käynnistyneet, joten mitään ei vielä kirjata.",
    language: "Googlen tekstitykset pysyvät muulla kuin valitsemallasi kielellä.",
  },
  reason: {
    nobody:
      "Kukaan ei päästänyt sisään {{minutes}} minuutin kuluessa, joten Botti {{name}} poistui.",
    refused:
      "Google Meet tai puhelun järjestäjä torjui Botin {{name}}. Näin voi käydä, kun sen tietokone on datakeskuksen palvelin.",
    notice:
      "{{name}} ei voinut kirjoittaa puhelun keskusteluun, joten se poistui eikä tehnyt muistiinpanoja.",
    over: "Kaikki poistuivat puhelusta.",
    left: "{{name}} poistui ennen puhelun päättymistä.",
    removed: "Joku poisti puhelusta: {{name}}.",
    long: "{{name}} poistui {{hours}} tunnin kuluttua, mikä on pisin aika, jonka se pysyy puhelussa.",
    unfit:
      "Google Meet -lisäosa on muuttunut, eikä {{name}} voi enää ilmoittaa itsestään. Se ei liittynyt.",
    failed: "Yhteys puheluun katkesi.",
  },
  trouble: {
    held: "{{name}} on keskeytetty tai sen kuukausibudjetti on käytetty. Puhelussa sanottu on tallessa, joten voit yrittää uudelleen.",
    signedOut:
      "Botin {{name}} tekoälypalveluun ei ole kirjauduttu tätä varten. Puhelussa sanottu on tallessa, joten voit yrittää uudelleen.",
    model: "Botin {{name}} tekoälypalvelu ei antanut käyttökelpoista vastausta. Yritä uudelleen.",
    interrupted: "Botin {{name}} tietokone ei vastannut. Yritä uudelleen.",
  },
  leave: "Poistu nyt",
  leaveFailed: "Viesti ei mennyt perille, Botti: {{name}}. Jos se jää puheluun, poista se itse.",
  open: "Avaa muistiinpanot",
  close: "Sulje",
  again: "Kirjoita muistiinpanot",
  againFailed: "Kirjoittamista ei voitu aloittaa. Yritä uudelleen.",
  loadOne: "Tätä puhelua ei voitu ladata.",
  gone: "Tämä puhelu ei ole enää täällä.",
  summary: "Yhteenveto",
  decisions: "Päätökset",
  tasks: {
    title: "Tehtävät",
    footer: "Jokainen taululla työskentelevä näkee kortin. Siinä kerrotaan, kuka otti tehtävän.",
    nobody: "Ketään ei mainittu",
    outside: "{{who}}, ei tässä työtilassa",
    add: "Lisää kortti",
    added: "Taululla",
    all_one: "Lisää {{count}} kortti",
    all_other: "Lisää {{count}} korttia",
    failed: "Korttia ei voitu lisätä. Yritä uudelleen.",
  },
  card: {
    who: "Tekijä: {{name}}",
    when: "Milloin: {{when}}",
    from: "Puhelun muistiinpanoista: {{title}}",
  },
  words: {
    title: "Mitä sanottiin",
    footer:
      "Säilytetään vain sinulle, viimeistään: {{date}}. Sitä ennen tehdyssä varmuuskopiossa se on yhä.",
    forget: "Poista puhuttu teksti",
    ask: "Poistetaanko puhuttu teksti?",
    body: "Muistiinpanot jäävät. Niitä ei voi kirjoittaa uudelleen tämän jälkeen.",
    failed: "Puhuttua tekstiä ei voitu poistaa.",
  },
  delete: {
    action: "Poista tämä puhelu",
    ask: "Poistetaanko tämä puhelu?",
    body: "Sen muistiinpanot ja puhuttu teksti poistetaan lopullisesti. Lisäämäsi kortit jäävät.",
    failed: "Puhelua ei voitu poistaa.",
    done: "Puhelu poistettu",
  },
};
