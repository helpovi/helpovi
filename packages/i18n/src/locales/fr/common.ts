import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "Réessayer",
  copyFailed: "Impossible de copier. Sélectionnez le texte et copiez-le vous-même.",
  loadFailed: "Une partie de cette page ne s’est pas chargée.",
  refreshFailed: "Impossible d’actualiser. Ce que vous voyez n’est peut-être plus à jour.",
  ownerOnly: "Seul un propriétaire peut ouvrir ceci. Demandez à un propriétaire si nécessaire.",
  loading: "Chargement…",
  refreshing: "Rechargement de la page…",
  back: "Retour",
  previousPicture: "Image précédente",
  nextPicture: "Image suivante",
  pictureOf: "{{at}} sur {{count}}",
  close: "Fermer",
  fullScreen: "Plein écran",
  print: "Imprimer ou enregistrer en PDF",
  search: "Rechercher",
  noMatch: "Aucun résultat pour « {{query}} »",
  serverDays: "Ici, les jours suivent l’heure du serveur ({{zone}}).",
  colour: {
    system: "Ouvrir le sélecteur de couleurs",
    label: "Couleur personnalisée, en hex ou rgb",
    placeholder: "Personnalisée, comme #0ea5e9",
    invalid: "Écrivez une couleur comme #0ea5e9 ou rgb(14, 165, 233).",
  },
  time: {
    hour: "Heure",
    minute: "Minute",
    half: "AM ou PM",
  },
  date: {
    previousMonth: "Mois précédent",
    nextMonth: "Mois suivant",
  },
};
