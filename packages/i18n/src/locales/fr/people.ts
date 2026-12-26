import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Personnes",
  intro: "Qui a un compte, quels Bots chaque personne utilise et ce qu’elle peut faire d’autre.",
  introInviter:
    "Les liens d’invitation que vous avez créés. Chacun permet à une personne de créer un compte.",
  forbidden:
    "Seul un propriétaire, ou une personne à qui un propriétaire permet d’inviter, peut ouvrir ceci.",
  loadError: "Impossible de charger les personnes.",
  list: "Comptes",
  closed: "Comptes fermés",
  closedSince: "Fermé le {{date}}",
  you: "{{name}} (vous)",
  everything: "Propriétaire · tous les Bots et toutes les autorisations",
  role: {
    label: "Rôle",
    owner: "Propriétaire",
    member: "Membre",
    ownerHint:
      "Fait tout dans l’espace de travail et travaille avec tous les Bots. Les discussions privées des autres lui restent fermées.",
    memberHint: "Utilise les Bots que vous lui donnez et fait ce que vous activez ci-dessous.",
    last: "L’espace de travail a besoin d’un propriétaire, désignez-en un autre d’abord.",
    made: "{{name}} est maintenant propriétaire.",
    removed: "{{name}} est maintenant membre.",
    failed: "Impossible de modifier. Réessayez.",
  },
  permissions: {
    title: "Dans l’espace de travail",
    makeBots: "Créer des Bots",
    files: "Dossier de travail",
    budget: "Budget",
    invite: "Inviter des personnes",
  },
  hints: {
    makeBots:
      "Ses Bots exécutent les commandes dans un conteneur, mais les étapes dans le navigateur s’exécutent sur le serveur même. N’activez ceci que pour des personnes à qui vous confiez le serveur.",
    files: "Ouvrir, modifier et supprimer tous les fichiers avec lesquels travaillent les Bots.",
    budget: "Voir les coûts et modifier les budgets de l’espace de travail et des Bots utilisés.",
    invite: "Ne donne pas à une nouvelle personne plus que ce qu’on a soi-même.",
  },
  switch: {
    makeBots: "{{name}} peut créer des Bots",
    files: "{{name}} peut utiliser le dossier de travail",
    budget: "{{name}} peut modifier les budgets",
    invite: "{{name}} peut inviter des personnes",
  },
  changedMeanwhile: "Quelqu’un a modifié ceci entre-temps. Regardez de nouveau, puis modifiez.",
  saveFailed: "Impossible d’enregistrer. Réessayez.",
  close: {
    title: "Fermer le compte",
    hint: "La personne est déconnectée partout et ne peut plus se connecter. Ses discussions et ses Bots restent jusqu’à la réouverture du compte.",
    own: "Vous ne pouvez pas fermer votre propre compte. Un autre propriétaire le peut.",
    reopen: "Rouvrir le compte",
    reopenHint: "La personne se connecte comme avant et retrouve ses Bots et ses discussions.",
    done: "Compte fermé : {{name}}.",
    undo: "Annuler",
    reopened: "Compte rouvert : {{name}}.",
    failed: "Impossible de modifier le compte. Réessayez.",
  },
};
