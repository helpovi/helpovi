import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Ihmiset",
  intro: "Kenellä on tili, mitä Botteja kukin käyttää ja mitä muuta hän saa tehdä.",
  introInviter: "Tekemäsi kutsulinkit. Kullakin yksi henkilö voi luoda tilin.",
  forbidden: "Tämän voi avata vain omistaja tai joku, jonka omistaja sallii kutsua ihmisiä.",
  loadError: "Ihmisiä ei voitu ladata.",
  list: "Tilit",
  closed: "Suljetut tilit",
  closedSince: "Suljettu: {{date}}",
  you: "{{name}} (sinä)",
  everything: "Omistaja · jokainen Botti ja jokainen oikeus",
  role: {
    label: "Rooli",
    owner: "Omistaja",
    member: "Jäsen",
    ownerHint:
      "Tekee työtilassa kaiken ja työskentelee jokaisen Botin kanssa. Muiden yksityiset keskustelut pysyvät suljettuina hänelle.",
    memberHint: "Käyttää hänelle antamiasi Botteja ja tekee sen, minkä otat alla käyttöön.",
    last: "Työtilalla täytyy olla omistaja, joten tee ensin joku toinen omistajaksi.",
    made: "{{name}} on nyt omistaja.",
    removed: "{{name}} on nyt jäsen.",
    failed: "Muutos ei onnistunut. Yritä uudelleen.",
  },
  permissions: {
    title: "Työtilassa",
    makeBots: "Bottien luominen",
    files: "Työkansio",
    budget: "Budjetti",
    invite: "Ihmisten kutsuminen",
  },
  hints: {
    makeBots:
      "Hänen Bottinsa suorittavat komennot kontissa, mutta selaimen vaiheet suoritetaan itse palvelimella. Ota tämä käyttöön vain ihmisille, joille uskot palvelimen.",
    files: "Avaa, muuttaa ja poistaa kaikkia tiedostoja, joiden parissa Botit työskentelevät.",
    budget: "Näkee kulut ja muuttaa työtilan ja käyttämiensä Bottien budjetteja.",
    invite: "Ei anna uudelle henkilölle enempää kuin hänellä itsellään on.",
  },
  switch: {
    makeBots: "{{name}} saa luoda Botteja",
    files: "{{name}} saa käyttää työkansiota",
    budget: "{{name}} saa muuttaa budjetteja",
    invite: "{{name}} saa kutsua ihmisiä",
  },
  changedMeanwhile: "Joku muutti tätä sillä välin. Katso se uudelleen ja muuta sitten.",
  saveFailed: "Tallennus ei onnistunut. Yritä uudelleen.",
  close: {
    title: "Sulje tili",
    hint: "Hänet kirjataan ulos kaikkialta, eikä hän voi kirjautua sisään. Hänen keskustelunsa ja Bottinsa säilyvät siihen asti, kun avaat tilin uudelleen.",
    own: "Et voi sulkea omaa tiliäsi. Toinen omistaja voi.",
    reopen: "Avaa tili uudelleen",
    reopenHint: "Hän kirjautuu sisään kuten ennenkin ja saa Bottinsa ja keskustelunsa takaisin.",
    done: "Käyttäjän {{name}} tili on suljettu.",
    undo: "Kumoa",
    reopened: "Käyttäjän {{name}} tili on taas auki.",
    failed: "Tiliä ei voitu muuttaa. Yritä uudelleen.",
  },
};
