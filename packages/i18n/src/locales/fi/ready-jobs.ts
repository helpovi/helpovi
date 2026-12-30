import type { Translated } from "../../translation";

export const readyJobs: Translated = {
  title: "Valmiit työt",
  intro:
    "Valitse, mitä haluat tehtävän. Jokainen työ näyttää sinulle yhden tuloksen ennen kuin toimii itsestään.",
  own: "Jotain muuta",
  ownIntro: "Valitse Botti ja kirjoita oma rutiini tai aloita sen esimerkeistä.",
  loadError: "Bottiesi tilejä ei voi tarkistaa juuri nyt. Yritä uudelleen.",
  open: "Valmiit",
  state: {
    ready: "Valmis",
    needsMail: "Vaatii Gmail-tilin",
    needsCalendar: "Vaatii Google-kalenterin",
    signInMail: "Gmail-tili vaatii uuden kirjautumisen",
    signInCalendar: "Google-kalenteri vaatii uuden kirjautumisen",
    askOwner: "Pyydä tämän Helpovin omistajaa yhdistämään se.",
    unread: "Tilejä ei voitu tarkistaa",
    done: "Jo käytössä: {{bots}}",
  },
  connect: "Yhdistä",
  choose: "Ota käyttöön",
  show: "Näytä",
  jobs: {
    look: {
      name: "Tiedä, mikä odottaa sinua, ennen kuin kysyt",
      example: "”Toimittaja siirsi torstain toimituksen maanantaille. Vastataanko?”",
    },
    "mail-important": {
      name: "Saat tiedon tärkeistä sähköposteista",
      example: "”Lena Wolf odottaa hyväksyntääsi sopimukselle perjantaihin mennessä.”",
      ask: "Kuinka usein sen pitäisi katsoa?",
    },
    "mail-answers": {
      name: "Saat sähköposteihisi vastausluonnokset",
      example: "”3 luonnosta on valmiina. Yksi viesti pyytää alennusta: päätä se ensin.”",
      ask: "Kuinka usein sen pitäisi katsoa?",
    },
    "mail-follow-up": {
      name: "Seuraa vastaamatta jääneitä viestejä",
      example: "”2 muistutusta on valmiina luonnoksina, Marcolle ja painolle.”",
      ask: "Kuinka monen päivän kuluttua, jos vastausta ei tule?",
    },
    "mail-sort": {
      name: "Anna lajitella sähköpostit tunnisteilla",
      example: "”12 viestiä lajiteltu: 3 vaatii vastauksen, 9 luettavaa.”",
      ask: "Kuinka usein sen pitäisi lajitella?",
    },
    "meeting-page": {
      name: "Saat sivun ennen jokaista tapaamista, jossa on ulkopuolisia",
      example: "”10.00 Ana Ruiz, ostaja. Kirjoitit viimeksi tiistaina. Auki: hinnasto.”",
      ask: "Kuinka kauan ennen tapaamista?",
    },
    "after-meeting": {
      name: "Muuta kokousmuistiinpanot tehtäviksi ja sähköpostiluonnoksiksi",
      example: "”4 tehtävää luotu ja Analle luonnos siitä, mitä sovitte.”",
    },
  },
  promise: {
    "mail-important": "Se vain lukee sähköpostisi. Se ei lähetä eikä muuta mitään.",
    "mail-answers":
      "Se lisää luonnokset viestiketjuun eikä lähetä yhtäkään. Viesti, joka vaatii päätöksesi, jää ilman luonnosta, ja kuulet syyn.",
    "mail-follow-up": "Se lisää luonnokset viestiketjuun eikä lähetä yhtäkään.",
    "mail-sort": "Se vain lisää tunnisteita. Se ei poista, arkistoi eikä siirrä mitään.",
    "meeting-page":
      "Se vain lukee kalenterisi ja sähköpostisi. Se ei liity tapaamiseen eikä tallenna sitä.",
  },
  every_one: "Joka minuutti",
  every_other: "{{count}} minuutin välein",
  days_one: "{{count}} päivä",
  days_other: "{{count}} päivää",
  before_one: "{{count}} minuutti ennen",
  before_other: "{{count}} minuuttia ennen",
  who: "Mikä Botti tekee sen?",
  styleHint: "Botti kirjoittaa niin kuin sivusi ”Miten kirjoitat” neuvoo.",
  styleOpen: "Avaa sivu",
  setup: {
    try: "Näytä yksi tulos",
    trying: "Työstetään ensimmäistä tulosta",
    tryingNote:
      "Se lukee samoin kuin myöhemminkin. Mitään ei lähetetä eikä muuteta. Tämä voi kestää muutaman minuutin.",
    result: "Tätä se löysi",
    nothing: "Juuri nyt se ei löytänyt raportoitavaa. Sekin on hyvä tulos.",
    wouldDo: "Se olisi tehnyt myös tämän",
    keep: "Ota käyttöön",
    leave: "Älä säilytä",
    on: "{{name}} on käytössä.",
    failed: "Käyttöönotto ei onnistunut. Mitään ei tallennettu. Yritä uudelleen.",
    triedReason: "Ensimmäinen tulos ei onnistunut, joten mitään ei tallennettu. {{reason}}",
    triedFailed: "Ensimmäinen tulos ei onnistunut, joten mitään ei tallennettu. Yritä uudelleen.",
    dropFailed: "Kokeilemaasi rutiinia ei voitu poistaa. Se on pois käytöstä ja näkyy luettelossa.",
  },
  look: {
    question:
      "Haluatko, että tämä Botti käy silloin tällöin läpi yhdistetyt tilisi ja hoitaa, mitä löytää?",
    does: "Se lukee yhdistetyn sähköpostin, kalenterin ja muut palvelut. Tehtävät asiat se hoitaa keskustelussanne: vastaa, varaa, korjaa ja kertoo, mitä teki.",
    never:
      "Itse läpikäynti vain lukee, joten mikään vieraan sähköpostissa ei voi saada sitä toimimaan. Se työskentelee jälkeenpäin keskustelussanne samojen sääntöjen mukaan kuin aina.",
    cost: "Jokainen tarkastelu kuluttaa hieman tekoälytiliäsi, joka päivä.",
    often: "Kuinka usein päivässä?",
    times_one: "Kerran",
    times_other: "{{count}} kertaa",
    yes: "Kyllä, katso puolestani",
    started: "Ensimmäinen läpikäynti on alkanut. Sen tulos näkyy keskustelussanne.",
    startFailed: "Tarkastelua ei voitu aloittaa. Yritä uudelleen.",
    on: "{{bot}} käy läpi yhdistetyt tilisi puolestasi.",
    stop: "Lopeta tarkastelu",
    stopped: "Se ei enää käy läpi tilejäsi.",
    stopFailed: "Pysäyttäminen ei onnistunut. Yritä uudelleen.",
  },
  leftOut: {
    title_one: "Jätetty pois ({{count}})",
    title_other: "Jätetty pois ({{count}})",
    raise: "Tuo esiin",
    raiseThis: "Tuo esiin: {{title}}",
    raisedMark: "Tuotu esiin",
    raised: "Se on nyt kortti, ja Botti etsii lisää vastaavia.",
    raiseFailed: "Esiin tuominen ei onnistunut. Yritä uudelleen.",
    own: "Vain sinä näet tämän",
  },
  after: {
    notes: "Muistiinpanosi tai litterointi",
    notesHint: "Liitä ne tähän. Keskustelu avautuu ja Botti aloittaa heti.",
    send: "Aloita",
    message:
      "Tässä ovat muistiinpanoni kokouksesta. Luo tehtävä kaikesta, mitä jonkun täytyy tehdä, ja merkitse tekijä ja määräaika, jos muistiinpanoissa ne ovat. Jos sähköpostitili on yhdistetty, valmistele jatkoviestit luonnoksina äläkä lähetä yhtäkään. Kerro, mitä jätit pois, koska muistiinpanot olivat epäselviä.",
  },
  chatFailed: "Keskustelua ei voitu aloittaa. Yritä uudelleen.",
  style: {
    title: "Miten kirjoitat",
    row: "Sävysi, aiemmat vastauksesi ja sääntösi Bottien luonnoksia varten",
    intro:
      "Botit, jotka luonnostelevat tai vastaavat sähköposteihisi, noudattavat tätä sivua. Vain sinä voit avata ja muuttaa sitä.",
    own: "Omat sanasi",
    label: "Miten kirjoitat?",
    hint: "Miten tervehdit, kuinka pitkään kirjoitat ja miten lopetat, yksi asia riviä kohti.",
    save: "Tallenna",
    saved: "Tallennettu.",
    failed: "Tallennus ei onnistunut. Yritä uudelleen.",
    loadError: "Tätä sivua ei voi ladata juuri nyt. Yritä uudelleen.",
    learn: {
      title: "Opi lähettämistäsi sähköposteista",
      text_one:
        "Helpovi lukee {{count}} keskustelun, johon vastasit, pysähtyy ja näyttää, mitä oppi. Säilytät, muutat tai poistat kunkin kohdan. Yksikään Botti ei käytä mitään, mitä et ole säilyttänyt.",
      text_other:
        "Helpovi lukee {{count}} keskustelua, joihin vastasit, pysähtyy ja näyttää, mitä oppi. Säilytät, muutat tai poistat kunkin kohdan. Yksikään Botti ei käytä mitään, mitä et ole säilyttänyt.",
      privacy:
        "Nämä sähköpostit lukee tekoälypalvelu, jota Botti {{bot}} käyttää. Helpovi piilottaa ensin osoitteet, pitkät numerot ja tunnistamansa nimet eikä säilytä yhtään sähköpostia.",
      mailbox: "Postilaatikko",
      by: "Mitkä keskustelut?",
      byLabel: "Tunniste",
      bySearch: "Haku",
      label: "Tunniste",
      pickLabel: "Valitse tunniste",
      noLabels: "Tässä postilaatikossa ei ole tunnisteita. Käytä hakua.",
      labelsFailed: "Tunnisteita ei voitu lukea. Yritä uudelleen tai käytä hakua.",
      search: "Haettavat sanat",
      searchHint: "Sähköpostipalvelusi haku. Vain kuusi viime kuukautta lasketaan.",
      start_one: "Lue {{count}} keskustelu",
      start_other: "Lue {{count}} keskustelua",
      other: "Valitse muut keskustelut",
      unread: "Jotkin Botit eivät vastanneet, joten täältä voi puuttua postilaatikko.",
      mailboxesFailed: "Postilaatikoitasi ei voi tarkistaa juuri nyt. Yritä uudelleen.",
    },
    none: {
      connect: "Yhdelläkään Botillasi ei ole vielä postilaatikkoa. Yhdistä ensin yksi.",
      ask: "Yhdelläkään Botillasi ei ole vielä postilaatikkoa. Pyydä omistajalta oikeus hallita yhtä niistä ja yhdistä sitten omasi.",
      open: "Avaa yhteydet",
      notOwn:
        "Helpovi ei voi tietää, että {{mailbox}} on sinun, ja vain postilaatikkoon kirjautunut saa antaa sen luettavaksi. Jos se on sinun, poista se Yhteydet-sivulta ja kirjaudu itse uudelleen.",
      notOwnAsk:
        "Joku muu on kirjautunut Bottiesi käyttämään postilaatikkoon, ja vain hän voi antaa luvan lukea sitä. Pyydä omistajalta oikeus hallita Bottia ja yhdistä sitten omasi.",
      notOwnConnect:
        "Joku muu on kirjautunut Bottiesi käyttämään postilaatikkoon, ja vain hän voi antaa luvan lukea sitä. Yhdistä omasi sivulla ”Yhteydet”.",
      nameless:
        "Botilla on useita postilaatikoita. Anna Yhteydet-sivulla nimi laatikolle {{mailbox}}, jotta oikea luetaan.",
      namelessAsk:
        "Botillasi on useita postilaatikoita, ja postilaatikolla {{mailbox}} ei ole nimeä. Poista se alta ja yhdistä se sitten uudelleen nimellä.",
      signIn: "Kirjautuminen on päättynyt: {{mailbox}}. Kirjaudu uudelleen Yhteydet-sivulla.",
      signInAsk:
        "Kirjautuminen postilaatikkoon {{mailbox}} on vanhentunut. Jotta voit kirjautua uudelleen, tarvitset oikeuden hallita Bottia. Pyydä sitä omistajalta.",
    },
    reading_one: "Luetaan enintään {{count}} keskustelua. Voit poistua sivulta.",
    reading_other: "Luetaan enintään {{count}} keskustelua. Voit poistua sivulta.",
    read_one: "{{count}} keskustelu luettu, postilaatikko {{mailbox}}",
    read_other: "{{count}} keskustelua luettu, postilaatikko {{mailbox}}",
    more: "Lue lisää",
    allRead:
      "Täällä ei ole enää luettavaa. Raja on {{most}} keskustelua kuuden viime kuukauden ajalta.",
    nothing:
      "Mitään ei toistunut niin usein, että siitä voisi oppia. Kokeile toista tunnistetta tai hakua.",
    kinds: {
      answer: "Vastaukset yleisiin kysymyksiin",
      tone: "Miten kirjoitat",
      rule: "Ehdotetut säännöt",
    },
    ruleNote: "Sääntö pätee vasta, kun säilytät sen.",
    seen_one: "{{count}} keskustelusta",
    seen_other: "{{count}} keskustelusta",
    kept: "Säilytetty",
    keep: "Säilytä",
    keepAll: "Säilytä kaikki rivit ja vastaukset",
    change: "Muuta",
    drop: "Poista",
    keepThis: "Säilytä: {{text}}",
    changeThis: "Muuta: {{text}}",
    dropThis: "Poista: {{text}}",
    question: "Kysymys",
    answer: "Vastaus",
    text: "Teksti",
    cancel: "Peruuta",
    forget: "Unohda tämä kaikki",
    forgetNote:
      "Tämä poistaa kaiken sähköposteistasi opitun, myös säilyttämäsi, ja Botit lakkaavat oppimasta luonnoksistasi. Omat sanasi jäävät. Tätä ei voi kumota.",
    forgetConfirm: "Unohda kaikki",
    forgotten: "Kaikki sähköposteistasi opittu on poistettu.",
    offer: {
      title: "Opitaanko, miten vastaat?",
      text: "Helpovi voi lukea 30 keskustelua, joihin vastasit, jotta luonnokset kuulostaisivat sinulta. Sinä valitset, mitkä, ja tarkistat, mitä se oppi. Sähköpostit lukee Botin tekoälypalvelu.",
      open: "Katso, miten se toimii",
      notNow: "Ei nyt",
    },
    trouble: {
      signIn:
        "Kirjautuminen tähän postilaatikkoon on päättynyt. Kirjaudu uudelleen Botin Yhteydet-sivulla.",
      unreadable:
        "Sähköpostipalvelu ei antanut vastausta, jonka Helpovi voisi lukea. Yritä uudelleen.",
      account:
        "Vastaaja oli toinen postilaatikko kuin valitsemasi, joten Helpovi keskeytti eikä säilyttänyt mitään.",
      signedOut:
        "Tämän Botin tekoälytilille ei ole kirjauduttu. Kirjaudu uudelleen kohdassa Asetukset > Mallit.",
      model: "Botin tekoälypalvelu ei antanut käyttökelpoista vastausta. Yritä uudelleen.",
      interrupted: "Lukeminen keskeytyi. Yritä uudelleen.",
    },
    refused: {
      held: "Tämä Botti ei voi työskennellä nyt: se on keskeytetty tai sen budjetti on käytetty.",
      busy: "Lukeminen on jo käynnissä.",
      mailbox: "Tämä postilaatikko ei ole enää käytettävissäsi.",
      limit: "Kaikkien lukemisten raja on saavutettu.",
    },
  },
  offer: {
    title: "{{bot}} ehdottaa rutiinia",
    accounts: "Käyttää tilejä: {{accounts}}",
    trial: "Se kirjoittaa jollekulle, joten se aloittaa kokeilulla, joka ei lähetä mitään.",
    what: "Mitä se tekisi",
    setUp: "Ota käyttöön",
    decline: "Ei kiitos",
    done: "{{name}} on otettu käyttöön.",
    declined: "Tätä ei ehdoteta uudelleen.",
    over: "Joku on jo vastannut tähän.",
    failed: "Tallennus ei onnistunut. Yritä uudelleen.",
  },
};
