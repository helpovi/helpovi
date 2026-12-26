import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Poistetut",
  intro: "Botit ja aiheet säilyvät täällä 30 päivää. Sen jälkeen ne poistetaan lopullisesti.",
  restoreNote:
    "Botti palaa keskusteluineen, muisteineen, taitoineen ja niiden ihmisten kanssa, jotka saivat käyttää sitä. Sen rutiinit palaavat keskeytettyinä. Toisen Botin ottamat työt jäävät sille.",
  empty: "Viimeisten 30 päivän aikana ei poistettu mitään.",
  loadError: "Poistettuja ei voitu lukea.",
  bots: "Botit",
  topics: "Aiheet",
  untitled: "Nimetön aihe",
  deletedOn: "Poistettu: {{date}}",
  deletedBy: "Poistaja {{name}}, päivä: {{date}}",
  goesOn: "Poistuu lopullisesti: {{date}}",
  with: "Botti: {{name}}",
  botFirst: "Palauta ensin Botti {{name}}. Sen jälkeen aiheen voi palauttaa täältä.",
  botFirstUnnamed: "Palauta ensin sen Botti. Sen jälkeen aiheen voi palauttaa täältä.",
  notYours: "Aiheen aloittaja voi palauttaa sen.",
  failed: {
    unreachable:
      "Ei voitu poistaa lopullisesti: sen tietokone ei vastannut. Palvelin yrittää uudelleen.",
    busy: "Ei voitu poistaa lopullisesti: Botti työskentelee siinä. Palvelin yrittää uudelleen.",
    refused: "Ei voitu poistaa lopullisesti. Palvelin yrittää uudelleen.",
  },
  restore: "Palauta",
  restoreNamed: "Palauta {{name}}",
  undo: "Kumoa",
  botRestored: "{{name}} on palautettu. Sen rutiinit ovat keskeytettyinä.",
  topicRestored: "{{name}} on palautettu.",
  restoreFailed: "Palautus ei onnistunut: {{name}}. Se on edelleen kohdassa Asetukset > Poistetut.",
  purge: "Poista nyt",
  options: "Vaihtoehdot: {{name}}",
  confirm: {
    title: "Poistetaanko {{name}} lopullisesti?",
    bot: "Sen keskustelut, muisti, taidot, asetukset ja kokousmuistiinpanot poistetaan nyt kaikilta. Mikään ei palauta niitä.",
    topic:
      "Sen viestit poistetaan nyt kaikilta, jotka lukevat sitä. Mikään ei palauta niitä. Se, mitä Botti oppi siitä, jää sen muistiin.",
    cancel: "Säilytä",
    confirm: "Poista lopullisesti",
  },
  purged: "{{name}} on poistettu lopullisesti.",
  purgeLater: "Lopullinen poisto ei vielä onnistunut: {{name}}. Palvelin yrittää uudelleen.",
  purgeFailed: "Lopullinen poisto ei onnistunut: {{name}}. Yritä uudelleen.",
};
