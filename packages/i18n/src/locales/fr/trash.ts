import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Éléments supprimés",
  intro: "Les Bots et les sujets restent ici 30 jours. Ensuite, ils sont supprimés définitivement.",
  restoreNote:
    "Un Bot revient avec ses discussions, sa mémoire, ses compétences et les personnes qui pouvaient l’utiliser. Ses routines reviennent en pause. Le travail repris par un autre Bot reste chez lui.",
  empty: "Rien n’a été supprimé ces 30 derniers jours.",
  loadError: "Impossible de lire les éléments supprimés.",
  bots: "Bots",
  topics: "Sujets",
  untitled: "Un sujet sans nom",
  deletedOn: "Date de suppression : {{date}}",
  deletedBy: "Suppression par {{name}}, date : {{date}}",
  goesOn: "Suppression définitive : {{date}}",
  with: "Avec {{name}}",
  botFirst: "Restaurez d’abord {{name}}. Le sujet pourra ensuite être restauré ici.",
  botFirstUnnamed: "Restaurez d’abord son Bot. Le sujet pourra ensuite être restauré ici.",
  notYours: "La personne qui a commencé ce sujet peut le restaurer.",
  failed: {
    unreachable:
      "Suppression définitive impossible : son ordinateur n’a pas répondu. Le serveur réessaie.",
    busy: "Suppression définitive impossible : un Bot y travaille. Le serveur réessaie.",
    refused: "Suppression définitive impossible. Le serveur réessaie.",
  },
  restore: "Restaurer",
  restoreNamed: "Restaurer {{name}}",
  undo: "Annuler",
  botRestored: "{{name}} est de retour. Ses routines sont en pause.",
  topicRestored: "{{name}} est de retour.",
  restoreFailed:
    "Impossible de restaurer {{name}}. L’élément reste dans Paramètres, Éléments supprimés.",
  purge: "Supprimer maintenant",
  options: "Options pour {{name}}",
  confirm: {
    title: "Supprimer définitivement {{name}} ?",
    bot: "Ses discussions, sa mémoire, ses compétences, ses paramètres et ses notes de réunion sont supprimés maintenant, pour tout le monde. Rien ne permet de les récupérer.",
    topic:
      "Ses messages sont supprimés maintenant, pour toutes les personnes qui le lisent. Rien ne permet de les récupérer. Ce que le Bot en a appris reste dans sa mémoire.",
    cancel: "Conserver",
    confirm: "Supprimer définitivement",
  },
  purged: "{{name}} est supprimé définitivement.",
  purgeLater:
    "Impossible de supprimer définitivement {{name}} pour l’instant. Le serveur réessaie.",
  purgeFailed: "Impossible de supprimer définitivement {{name}}. Réessayez.",
};
