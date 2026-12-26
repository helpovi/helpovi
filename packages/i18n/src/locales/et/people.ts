import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Inimesed",
  intro: "Kellel on konto, milliseid Botte igaüks kasutab ja mida veel teha tohib.",
  introInviter: "Sinu tehtud kutselingid. Igaüks neist lubab ühel inimesel konto luua.",
  forbidden: "Selle saab avada ainult omanik või keegi, kellel omanik lubab inimesi kutsuda.",
  loadError: "Inimesi ei õnnestunud laadida.",
  list: "Kontod",
  closed: "Suletud kontod",
  closedSince: "Suletud: {{date}}",
  you: "{{name}} (sina)",
  everything: "Omanik · kõik Botid ja kõik õigused",
  role: {
    label: "Roll",
    owner: "Omanik",
    member: "Liige",
    ownerHint:
      "Teeb tööruumis kõike ja töötab kõigi Botidega. Teiste privaatsed vestlused jäävad talle suletuks.",
    memberHint: "Kasutab neid Botte, mille talle annad, ja teeb seda, mille allpool sisse lülitad.",
    last: "Tööruum vajab ühte omanikku, seega tee enne keegi teine omanikuks.",
    made: "{{name}} on nüüd omanik.",
    removed: "{{name}} on nüüd liige.",
    failed: "Seda ei õnnestunud muuta. Proovi uuesti.",
  },
  permissions: {
    title: "Tööruumis",
    makeBots: "Loo Botte",
    files: "Töökaust",
    budget: "Eelarve",
    invite: "Kutsu inimesi",
  },
  hints: {
    makeBots:
      "Tema Botid käivitavad käske konteineris, kuid sammud brauseris töötavad serveris endas. Lülita sisse ainult inimestele, keda serveri suhtes usaldad.",
    files: "Ava, muuda ja kustuta iga faili, millega Botid töötavad.",
    budget: "Näe kulusid ning muuda tööruumi ja kasutatavate Botide eelarveid.",
    invite: "Anna uuele inimesele mitte rohkem, kui tal endal on.",
  },
  switch: {
    makeBots: "{{name}} tohib Botte luua",
    files: "{{name}} tohib töökausta kasutada",
    budget: "{{name}} tohib eelarveid muuta",
    invite: "{{name}} tohib inimesi kutsuda",
  },
  changedMeanwhile: "Keegi muutis seda vahepeal. Vaata see uuesti üle ja siis muuda.",
  saveFailed: "Seda ei õnnestunud salvestada. Proovi uuesti.",
  close: {
    title: "Sulge konto",
    hint: "Ta logitakse kõikjal välja ja ta ei saa sisse logida. Tema vestlused ja Botid jäävad alles ajaks, mil konto uuesti avad.",
    own: "Oma kontot sa sulgeda ei saa. Seda saab teha teine omanik.",
    reopen: "Ava konto uuesti",
    reopenHint: "Ta logib sisse nagu enne ja saab oma Botid ja vestlused tagasi.",
    done: "Kasutaja {{name}} konto on suletud.",
    undo: "Võta tagasi",
    reopened: "Kasutaja {{name}} konto on jälle avatud.",
    failed: "Kontot ei õnnestunud muuta. Proovi uuesti.",
  },
};
