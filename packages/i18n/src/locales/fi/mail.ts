import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "Sähköpostiosoite",
  open: "Sähköpostiosoite, Botti: {{name}}",
  none: "Ei vielä",
  intro:
    "Välitä sähköposti Botille {{name}}, kirjoita yläpuolelle, mitä haluat, ja vastaus palaa samaan viestiketjuun vain sinulle. Työ näkyy myös täällä sovelluksessa.",
  loadError: "Sähköpostiosoitetta ei voitu ladata.",
  notSetUp: {
    title: "{{name}} on vielä vailla sähköpostiosoitetta",
    body: "Omistaja voi määrittää sellaisen postilaatikolla, joka sinulla on jo.",
  },
  address: {
    copy: "Kopioi osoite",
    copied: "Kopioitu",
    contact: "Tallenna yhteystietoihin",
    looked: "Tarkistettu: {{when}}",
    soon: "Postilaatikko tarkistetaan minuutin sisällä.",
    behind: "Postilaatikko: {{mailbox}}",
  },
  mine: {
    counts: "Näistä osoitteista lähettämäsi sähköposti aloittaa työn: {{addresses}}.",
    none: "Mikään sähköpostisi ei vielä aloita työtä. Vahvista ensin osoite, josta kirjoitat.",
    open: "Sähköpostiosoitteesi",
  },
  trouble: {
    signIn: "Postilaatikko ei enää hyväksy salasanaansa. Posti odottaa siellä, kunnes annat uuden.",
    unreachable: "Postilaatikkoon ei saada yhteyttä juuri nyt. Posti odottaa siellä.",
    channel:
      "Tämä Botti vastaa nyt sähköpostiin viestisovelluksena. Poista sähköposti siellä käytöstä tai poista tämä osoite.",
    missing: "Postilaatikon kirjautumistiedot ovat kadonneet. Määritä osoite uudelleen.",
  },
  setUp: {
    title: "Käytä omaa postilaatikkoa",
    change: "Vaihda postilaatikko",
    note: "Valitse tälle Botille kuuluva, kuten uusi sille avaamasi postilaatikko. {{name}} lukee vain omaan osoitteeseensa tulevaa uutta postia eikä koske muuhun.",
    mailbox: "Postilaatikko",
    mailboxHint: "Osoite, jolla kirjaudut siihen",
    invalid: "Kirjoita koko osoite, kuten ada@yritys.fi.",
    password: "Sen salasana",
    passwordHint:
      "Gmail, iCloud, Yahoo ja useimmat kaksivaiheista kirjautumista käyttävät palvelut vaativat tässä sovellussalasanan. Teet sen postilaatikon suojausasetuksissa.",
    imap: "Saapuvan postin palvelin (IMAP)",
    smtp: "Lähtevän postin palvelin (SMTP)",
    serverHint: "Sähköpostipalvelusi mainitsee molemmat ohjesivuillaan.",
    other: "Viestit tulevat toiseen osoitteeseen",
    otherHint:
      "Vain jos sen osoitteen posti saapuu tähän postilaatikkoon, kuten oman verkkotunnuksesi edelleenlähetysosoite. Muuten jätä tyhjäksi.",
    submit: "Määritä",
    working: "Kirjaudutaan postilaatikkoon. Tämä voi kestää minuutin.",
    done: "{{name}} sai sähköpostiosoitteen.",
    failed: "Määrittäminen ei onnistunut. Yritä uudelleen.",
  },
  refused: {
    signIn: "Postilaatikko ei hyväksynyt tätä osoitetta ja salasanaa.",
    unreachable: "Postipalvelin ei vastannut. Tarkista kahden palvelimen nimet.",
    channel:
      "Toinen Botti vastaa jo tähän postilaatikkoon viestisovelluksena. Poista ensin sähköposti siellä käytöstä.",
    missing: "Kirjautumistietoja ei voitu tallentaa. Yritä uudelleen.",
    receiver:
      "Tämä postilaatikko ei vielä näytä, kuka viestin todella lähetti, joten huijari voisi antaa Botille työtä. Lähetä siihen vähintään kolme viestiä kahdesta eri postipalvelusta ja yritä uudelleen. Jos näin käy yhä, ota toisen palvelun postilaatikko.",
    taken: "Toinen Botti saa jo tämän postin. Valitse toinen osoite.",
  },
  turnOff: {
    action: "Poista osoite",
    title: "Poistetaanko osoite?",
    body: "{{name}} ei enää lue eikä vastaa sähköpostiin, ja postilaatikon salasana poistetaan täältä. Posti jää postilaatikkoon.",
    confirm: "Poista",
    done: "Osoite poistettu.",
    failed: "Poistaminen ei onnistunut. Yritä uudelleen.",
  },
  others: {
    title: "Muilta tullut posti",
    note: "Tämä posti ei aloittanut mitään eikä kukaan saanut vastausta. Se näkyy luettelossa 30 päivää.",
    empty: "Muuta postia ei tullut.",
    loadError: "Muuta postia ei voitu ladata.",
    noSubject: "Ei aihetta",
    reason: {
      unknown: "Kukaan täällä ei ole vahvistanut tätä osoitetta",
      automated: "Koneen lähettämä, kuten poissaoloviesti",
      unproven: "Lähettäjää ei voitu varmistaa",
      rights: "Tämä henkilö ei saa antaa Botille työtä",
      large: "Suurempi kuin {{size}} Mt",
      many_one: "Tältä henkilöltä yli {{count}} viesti tunnissa",
      many_other: "Tältä henkilöltä yli {{count}} viestiä tunnissa",
    },
    add: "Lisää lähettäjä",
    addTitle: "Kenen osoite tämä on?",
    addNote:
      "Osoitteeseen {{address}} lähetetään linkki. Kun tämä henkilö avaa sen täällä kirjautuneena, sieltä tuleva posti aloittaa työn. Tätä viestiä ei käsitellä, joten pyydä lähettämään se uudelleen.",
    person: "Henkilö",
    choose: "Valitse henkilö",
    send: "Lähetä linkki",
    sent: "Linkki on matkalla osoitteeseen {{address}}.",
    delete: "Poista",
    deleteLabel: "Poista sähköposti ”{{subject}}”",
    deleted: "Siirretty postilaatikon roskakoriin.",
    onlyHere: "Poistettu tästä luettelosta. Itse viesti on yhä postilaatikossa.",
    deleteFailed: "Poistaminen ei onnistunut. Yritä uudelleen.",
  },
  my: {
    title: "Sähköpostiosoitteesi",
    row: "Näistä osoitteista Botille lähettämäsi sähköposti aloittaa työn",
    intro:
      "Botti, jolla on sähköpostiosoite, työstää sille välittämäsi viestit. Se pitää viestiä sinun viestinäsi vain, kun se tulee täällä vahvistamastasi osoitteesta. Silloin sen sisältö jää keskusteluusi, ja lähettäjä ja aihe säilytetään 90 päivää, jotta seuraava viestisi samassa ketjussa jatkuu siellä.",
    loadError: "Osoitteitasi ei voitu ladata.",
    empty: "Et ole vielä vahvistanut yhtään osoitetta.",
    confirmed: "Vahvistettu",
    waiting: "Odottaa, että avaat linkin",
    remove: "Poista",
    removeLabel: "Poista osoite {{address}}",
    removed: "Osoitteesta {{address}} tuleva posti ei enää aloita työtä.",
    removeFailed: "Poistaminen ei onnistunut. Yritä uudelleen.",
    label: "Lisää osoite",
    hint: "Saat sähköpostiin linkin, joka toimii päivän.",
    add: "Lähetä linkki",
    sent: "Linkki on matkalla osoitteeseen {{address}}.",
    again: "Lähetä uudelleen",
    confirmTitle: "Vahvista osoitteesi",
    confirmBody:
      "Osoitteesta, johon tämä linkki lähetettiin, tuleva posti aloittaa työn sinun nimissäsi. Vahvista se vain, jos pyysit tätä linkkiä tai omistaja lähetti sen sinulle.",
    confirm: "Vahvista",
    done: "Osoitteesta {{address}} tuleva posti aloittaa nyt työn.",
    expired:
      "Linkki on liian vanha, jo käytetty tai lähetetty jonkun toisen tilille. Pyydä uusi alta.",
    confirmFailed: "Vahvistaminen ei onnistunut. Yritä uudelleen.",
  },
  link: {
    noMailbox:
      "Yhdelläkään Botilla, jolle voit kirjoittaa, ei ole vielä sähköpostiosoitetta, joten linkkiä ei voi lähettää.",
    tooMany:
      "Osoitteita tai linkkejä on toistaiseksi liikaa. Yritä tunnin kuluttua uudelleen tai poista jokin.",
    taken: "Osoite on jo vahvistettu jollekin tilille.",
    unsent: "Sähköpostia ei voitu lähettää. Tarkista osoite ja yritä uudelleen.",
    failed: "Linkkiä ei voitu lähettää. Yritä uudelleen.",
  },
  notice: {
    list: "Nimissäsi tullut posti",
    title: {
      unproven: "Nimissäsi tuli viesti, jota ei voitu varmistaa",
      unknown: "Nimissäsi tullut viesti ei aloittanut mitään",
      automated: "Nimissäsi tullut automaattiviesti ei aloittanut mitään",
      rights: "Et voi antaa sähköpostitse työtä Botille {{name}}",
      large: "Viestisi oli liian suuri Botille {{name}}",
      many: "Lähetit tunnin aikana monta viestiä Botille {{name}}",
      read: "{{name}} ei voinut lukea viestiäsi",
      work: "{{name}} ei saanut viestisi työtä valmiiksi",
      unsent: "Viestiisi vastaus, jonka {{name}} kirjoitti, ei ehkä mennyt perille",
    },
    body: {
      unproven:
        "Mitään ei aloitettu eikä kukaan saanut vastausta. Jos lähetit sen, lisää Botin ({{name}}) osoite Vastaanottaja-kenttään ja lähetä se uudelleen. Jos se oli jo siellä, sähköpostipalvelusi ei todistanut, että lähettäjä olet sinä, joten kirjoita toisesta osoitteestasi. Jos et lähettänyt sitä, joku käytti osoitettasi.",
      unknown: "Lähetä se uudelleen vahvistamastasi osoitteesta.",
      automated:
        "Ei tarvitse tehdä mitään, ellet kirjoittanut sitä itse. Jos kirjoitit, lähetä se uudelleen uutena viestinä.",
      rights: "Pyydä omistajalta oikeus antaa tälle Botille työtä ja lähetä viesti uudelleen.",
      large:
        "Enintään {{size}} Mt:n viestit otetaan vastaan. Lähetä se pienempien tiedostojen kanssa tai lisää tiedostot keskusteluun.",
      many_one:
        "Tämä ylitti rajan {{count}} viesti tunnissa eikä sitä käsitelty. Lähetä se myöhemmin uudelleen.",
      many_other:
        "Tämä ylitti rajan {{count}} viestiä tunnissa eikä sitä käsitelty. Lähetä se myöhemmin uudelleen.",
      read: "Viesti ei ole enää postilaatikossa tai sen lähettäjää ei voitu varmistaa uudelleen. Lähetä se vielä kerran.",
      work: "Avaa keskustelu, niin näet, kuinka pitkälle työ eteni, tai lähetä viesti uudelleen.",
      unsent: "Sitä ei lähetetty toista kertaa. Voit lukea sen keskustelusta.",
    },
    line: "”{{subject}}”, osoitteeseen {{address}}, {{when}}",
    seen: "Valmis",
    seenFailed: "Siirtäminen syrjään ei onnistunut. Yritä uudelleen.",
  },
  chat: {
    line: "Sähköposti, lähettäjä {{name}}: {{subject}}",
    noSubject: "Sähköposti, lähettäjä {{name}}",
    files: "Mukana: {{files}}",
  },
  letter: {
    answer: "{{name}} vastasi tähän Novogentissa. Koko keskustelu: {{url}}",
    confirmSubject: "Vahvista sähköpostiosoitteesi Novogentia varten",
    confirm:
      "Hei,\n\njos vahvistat osoitteen {{address}}, voit välittää siitä postia Botille {{name}} ja saada vastauksen tänne.\n\nAvaa tämä linkki kirjautuneena omalle Novogent-tilillesi. Se toimii päivän:\n{{url}}\n\nJos et tiedä, mistä on kyse, älä tee mitään.",
  },
};
