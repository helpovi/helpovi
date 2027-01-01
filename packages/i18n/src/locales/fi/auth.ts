import type { Translated } from "../../translation";

export const auth: Translated = {
  signIn: "Kirjaudu sisään",
  signOut: "Kirjaudu ulos",
  welcomeBack: "Tervetuloa takaisin",
  signInHint: "Oletko uusi täällä? Pyydä kutsulinkki työtilan omistajalta.",
  ownerTitle: "Ota Helpovi käyttöön",
  ownerIntro: "Olet täällä ensimmäinen. Voit hallita tätä työtilaa ja kutsua muita.",
  dataMissing:
    "Jos tässä Helpovissa oli jo yritys, lopeta tähän: sen tietoja ei ole yhdistetty tähän palvelimeen.",
  dataMissingCheck:
    "Älä siinä tapauksessa luo tiliä täällä. Yhdistä yrityksen tietoja säilyttänyt levy tai kansio uudelleen polkuun /opt/data ja käynnistä Helpovi uudelleen. Yrityksesi palaa ennalleen. Jos tämä on uusi Helpovi, jatka alla.",
  dataLost:
    "Tämä palvelin ei säilytä tietojaan. Kaikki häviää, kun palvelin päivitetään tai vaihdetaan. Yhdistä nimetty levy tai kansio polkuun /opt/data ennen kuin luot tilin.",
  ownerCode: "Käyttöönottokoodi",
  ownerCodeHint: "Asennuksen lopussa näkyvä koodi tai kontissa HELPOVI_OWNER_CODE.",
  ownerCodeMissing: "Anna käyttöönottokoodi",
  invitedTitle: "Sinut on kutsuttu",
  invitedIntro:
    "Luo tili, niin voit työskennellä tämän työtilan Bottien kanssa. Omistajat voivat lukea, mitä kirjoitat niille.",
  createAccount: "Luo tili",
  toSignIn: "Siirry kirjautumiseen",
  unreachable: "Helpoviin ei saada yhteyttä juuri nyt.",
  name: "Nimi",
  email: "Sähköpostiosoite",
  password: "Salasana",
  submitting: "Hetki…",
  invalidEmail: "Kirjoita kelvollinen sähköpostiosoite",
  shortName: "Käytä vähintään 2 merkkiä",
  shortPassword: "Käytä vähintään 8 merkkiä",
  signInWithPasskey: "Kirjaudu pääsyavaimella",
  signInWithPassword: "Kirjaudu salasanalla",
  orPassword: "Tai käytä sähköpostia ja salasanaa",
  passkeyWaiting: "Odotetaan pääsyavaintasi…",
  createAccountWithPasskey: "Luo tili pääsyavaimella",
  createAccountWithPassword: "Luo tili salasanalla",
  usePasswordInstead: "Käytä salasanaa",
  usePasskeyInstead: "Käytä pääsyavainta",
  code: {
    title: "Anna koodi",
    body: "Avaa todennussovellus ja anna kuusi numeroa, jotka se näyttää tälle työtilalle.",
    label: "Kuusinumeroinen koodi",
    backupTitle: "Anna varakoodi",
    backupBody:
      "Käytä yhtä koodeista, jotka tallensit, kun otit sovelluksen käyttöön. Kukin toimii kerran.",
    backupLabel: "Varakoodi",
    useBackup: "Käytä varakoodia",
    useApp: "Käytä todennussovellusta",
    trust: "Älä kysy koodia tällä laitteella 30 päivään",
    submit: "Jatka",
    checking: "Tarkistetaan…",
  },
  passkeyNotHere:
    "Pääsyavaimet eivät toimi tässä osoitteessa, joten tällä tilillä käytetään salasanaa.",
};
