import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Notes pour {{company}}",
  notice:
    "Bonjour, je suis un assistant d’IA de {{company}} et je prends des notes dans cet appel pour la personne qui me l’a demandé. Je lis les sous-titres de Google et n’enregistre ni son ni vidéo. Pour que rien ne soit noté, retirez-moi de l’appel.",
  title: "Notes de réunion",
  untitled: "Appel Google Meet",
  intro:
    "Envoyez {{name}} dans un appel Google Meet que vous lancez ou que l’on vous a proposé de rejoindre. Ensuite, vous retrouvez ici un résumé, les décisions et les tâches.",
  loadError: "Impossible de charger vos réunions.",
  setUp: {
    title: "Préparer {{name}} pour les appels",
    body: "{{name}} a besoin du module Google Meet d’Hermes Agent et d’un navigateur à lui. Le téléchargement prend quelques minutes et ne coûte rien.",
    action: "Configurer",
    working:
      "Préparation aux appels. Cela prend quelques minutes, et vous pouvez quitter cette page.",
    failed:
      "La configuration n’est pas terminée. Vérifiez que le serveur a une connexion et de la place libre, puis réessayez.",
    failedStart: "Impossible de lancer la configuration.",
    owner: "Un propriétaire doit d’abord le configurer. Il suffit d’un appui sur cette page.",
  },
  unfit: {
    title: "{{name}} ne peut pas rejoindre d’appels ici",
    body: "Son ordinateur, ou la version du module Google Meet qui s’y trouve, ne convient pas. Une mise à jour de Novogent peut rétablir la fonction.",
  },
  away: "L’ordinateur du Bot {{name}} ne répond pas pour le moment, il ne peut donc pas rejoindre un appel.",
  noRight:
    "Vous pouvez lire vos notes ici. Pour envoyer {{name}} dans un appel, il vous faut le droit de lui confier du travail.",
  start: {
    title: "Prendre des notes dans un appel",
    link: "Lien Google Meet",
    linkHint: "Un appel à la fois, par exemple meet.google.com/abc-defg-hij",
    language: "Langue parlée dans l’appel",
    action: "Prendre des notes",
    failed: "Impossible d’envoyer {{name}} dans l’appel. Réessayez.",
    refused: {
      link: "Ce n’est pas le lien d’un appel Google Meet. Copiez-le depuis l’invitation ou depuis l’appel lui-même.",
      busy: "Un Bot est déjà dans un appel pour quelqu’un ici. Un seul appel à la fois a des notes.",
      held: "{{name}} est en pause, ou son budget du mois est épuisé.",
      notReady:
        "{{name}} n’est pas encore prêt pour les appels. Revenez sur cette page dans un instant.",
    },
  },
  upcoming: {
    title: "D’après votre agenda",
    footer:
      "Appels des 24 prochaines heures. Choisissez-en un, puis appuyez sur Prendre des notes.",
    none: "Aucun appel Google Meet dans les 24 prochaines heures.",
    failed: "Impossible de lire votre agenda.",
    connect: "Connecter votre Google Agenda",
    connectNote: "Vous choisissez alors un appel ici au lieu de coller son lien.",
  },
  facts: {
    title: "Avant de commencer",
    notice:
      "{{name}} écrit d’abord dans la discussion de l’appel qu’il prend des notes. S’il n’y arrive pas, il part et n’en prend aucune.",
    enters:
      "Il rejoint l’appel sous un nom qui indique qu’il prend des notes, et quelqu’un dans l’appel doit le faire entrer. Après {{minutes}} minutes à la porte, il part.",
    server:
      "Google Meet peut refuser un serveur dans un centre de données. Vous le verrez ici si cela arrive.",
    source:
      "Les notes viennent des sous-titres de Google, un nom ou un chiffre peut donc être faux. Aucun son ni vidéo n’est enregistré.",
    kept: "Les paroles de l’appel sont gardées {{days}} jours, pour vous seulement, puis supprimées. Le service d’IA du Bot {{name}} les lit une fois pour rédiger les notes.",
  },
  list: {
    title: "Vos appels",
    footer:
      "Ils ne sont visibles que par vous. Les notes restent jusqu’à ce que vous les supprimiez ou que le Bot soit supprimé définitivement.",
    empty: "Aucun appel pour le moment.",
  },
  stage: {
    starting: "Arrivée dans l’appel",
    waiting: "Attend qu’on le fasse entrer",
    joined: "Prévient les personnes dans l’appel",
    noting: "Prend des notes",
    notingFor_one: "Prend des notes depuis {{count}} minute",
    notingFor_many: "Prend des notes depuis {{count}} de minutes",
    notingFor_other: "Prend des notes depuis {{count}} minutes",
    writing: "Rédige les notes",
    done: "Les notes sont prêtes",
    failed: "Les notes n’ont pas été rédigées",
    empty: "Personne n’a parlé, il n’y a donc pas de notes",
    ended: "Terminé",
  },
  hint: {
    waiting: "Faites-le entrer depuis l’appel. Son nom y indique qu’il prend des notes.",
    captions: "Les sous-titres de Google ne se sont pas activés, rien n’est donc encore écrit.",
    language: "Les sous-titres de Google restent dans une autre langue que celle choisie.",
  },
  reason: {
    nobody: "Personne n’a fait entrer {{name}} en {{minutes}} minutes, ce Bot est donc parti.",
    refused:
      "Google Meet ou l’hôte a refusé {{name}}. Cela peut arriver quand son ordinateur est un serveur dans un centre de données.",
    notice:
      "{{name}} n’a pas pu écrire dans la discussion de l’appel, ce Bot est donc parti sans prendre de notes.",
    over: "Tout le monde a quitté l’appel.",
    left: "{{name}} a quitté l’appel avant sa fin.",
    removed: "Quelqu’un a retiré {{name}} de l’appel.",
    long: "{{name}} a quitté l’appel après {{hours}} heures, la durée maximale qu’il y reste.",
    unfit:
      "Le module Google Meet a changé, et {{name}} ne peut plus s’annoncer. Ce Bot n’a pas rejoint l’appel.",
    failed: "La connexion à l’appel a été perdue.",
  },
  trouble: {
    held: "{{name}} est en pause, ou son budget du mois est épuisé. Les paroles sont gardées, vous pouvez donc réessayer.",
    signedOut:
      "Le service d’IA du Bot {{name}} n’a pas de connexion pour cela. Les paroles sont gardées, vous pouvez donc réessayer.",
    model: "Le service d’IA du Bot {{name}} n’a donné aucune réponse exploitable. Réessayez.",
    interrupted: "L’ordinateur du Bot {{name}} n’a pas répondu. Réessayez.",
  },
  leave: "Quitter maintenant",
  leaveFailed: "{{name}} n’a pas reçu le message. S’il reste, retirez-le vous-même de l’appel.",
  open: "Ouvrir les notes",
  close: "Fermer",
  again: "Rédiger les notes",
  againFailed: "Impossible de lancer la rédaction. Réessayez.",
  loadOne: "Impossible de charger cet appel.",
  gone: "Cet appel n’est plus là.",
  summary: "Résumé",
  decisions: "Décisions",
  tasks: {
    title: "Tâches",
    footer:
      "Une carte du tableau est vue par tous ceux qui y travaillent. Elle indique qui a pris la tâche.",
    nobody: "Personne n’a été nommé",
    outside: "{{who}}, hors de cet espace de travail",
    add: "Ajouter une carte",
    added: "Sur le tableau",
    all_one: "Ajouter {{count}} carte",
    all_many: "Ajouter {{count}} de cartes",
    all_other: "Ajouter {{count}} cartes",
    failed: "Impossible d’ajouter la carte. Réessayez.",
  },
  card: {
    who: "Pris en charge par {{name}}",
    when: "Quand : {{when}}",
    from: "D’après les notes d’un appel : {{title}}",
  },
  words: {
    title: "Ce qui a été dit",
    footer:
      "Gardé jusqu’au {{date}} pour vous seulement. Une sauvegarde faite avant contient encore ces paroles.",
    forget: "Supprimer les paroles",
    ask: "Supprimer ce qui a été dit ?",
    body: "Les notes restent. Elles ne pourront plus être rédigées à nouveau.",
    failed: "Impossible de supprimer les paroles.",
  },
  delete: {
    action: "Supprimer cet appel",
    ask: "Supprimer cet appel ?",
    body: "Ses notes et ses paroles disparaissent définitivement. Les cartes ajoutées restent.",
    failed: "Impossible de supprimer l’appel.",
    done: "Appel supprimé",
  },
};
