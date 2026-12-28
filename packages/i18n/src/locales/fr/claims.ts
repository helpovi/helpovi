import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Confirmé",
  script: "Fait par un script, sans confirmation du service",
  unconfirmed: "Non confirmé",
  title: {
    proven: "Le journal montre que c’est fait",
    script: "Le service ne l’a pas confirmé",
    unconfirmed: "Le journal ne le montre pas",
  },
  explain: {
    proven: "{{name}} a lancé ces appels, et tous ont abouti.",
    script:
      "{{name}} a utilisé un script ou une page web. L’exécution a eu lieu, mais le service n’a pas dit que c’était fait.",
    unconfirmed: "{{name}} dit que c’est fait, mais aucun appel réussi ne le prouve.",
  },
  said: "Ce que {{name}} a dit",
  open: "Ouvrir sur {{site}}",
  number: "Numéro : {{number}}",
  check: "Vérifier",
  ask: "Vérifie dans le service lui-même si cela a vraiment été fait, et dis-moi ce que tu trouves. Ne le refais pas avant de le savoir :\n\n{{words}}",
  nobodyChecked: "Personne n’a vérifié cela.",
};
