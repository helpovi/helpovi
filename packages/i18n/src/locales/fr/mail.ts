import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "Adresse e-mail",
  open: "Adresse e-mail : {{name}}",
  none: "Aucune pour le moment",
  intro:
    "Transférez un e-mail à {{name}}, écrivez au-dessus ce que vous voulez, et la réponse revient dans le même fil, à vous seulement. Vous retrouvez aussi le travail ici dans l’appli.",
  loadError: "Impossible de charger l’adresse e-mail.",
  notSetUp: {
    title: "{{name}} n’a pas encore d’adresse e-mail",
    body: "Un propriétaire peut en configurer une avec une boîte mail que vous avez déjà.",
  },
  address: {
    copy: "Copier l’adresse",
    copied: "Copiée",
    contact: "Enregistrer en contact",
    looked: "Vérifiée {{when}}",
    soon: "La boîte mail est vérifiée en moins d’une minute.",
    behind: "Boîte mail : {{mailbox}}",
  },
  mine: {
    counts: "Les e-mails envoyés depuis ces adresses lancent un travail : {{addresses}}",
    none: "Aucun de vos e-mails ne lance encore de travail. Confirmez d’abord l’adresse avec laquelle vous écrivez.",
    open: "Vos adresses e-mail",
  },
  trouble: {
    signIn:
      "La boîte mail n’accepte plus son mot de passe. Les e-mails y attendent jusqu’à ce que vous en saisissiez un nouveau.",
    unreachable: "Impossible d’atteindre la boîte mail pour le moment. Les e-mails y attendent.",
    channel:
      "Ce Bot répond maintenant aux e-mails comme à une appli de messagerie. Désactivez E-mail là-bas, ou retirez cette adresse.",
    missing: "Les identifiants de la boîte mail ont disparu. Configurez de nouveau l’adresse.",
  },
  setUp: {
    title: "Utiliser une boîte mail que vous avez",
    change: "Changer de boîte mail",
    note: "Prenez-en une qui appartient à ce Bot, par exemple une nouvelle boîte créée pour lui. {{name}} ne lit que les nouveaux e-mails envoyés à son adresse et laisse le reste.",
    mailbox: "Boîte mail",
    mailboxHint: "L’adresse avec laquelle vous vous y connectez",
    invalid: "Écrivez une adresse complète, comme ada@entreprise.com.",
    password: "Son mot de passe",
    passwordHint:
      "Gmail, iCloud, Yahoo et la plupart des services avec la connexion en deux étapes demandent ici un mot de passe d’application. Vous en créez un dans les paramètres de sécurité de la boîte.",
    imap: "Serveur de courrier entrant (IMAP)",
    smtp: "Serveur de courrier sortant (SMTP)",
    serverHint: "Votre service d’e-mail indique les deux dans ses pages d’aide.",
    other: "On écrit à une autre adresse",
    otherHint:
      "Uniquement quand les e-mails de cette adresse arrivent dans cette boîte, par exemple une adresse de transfert de votre propre domaine. Sinon, laissez vide.",
    submit: "Configurer",
    working: "Connexion à la boîte mail. Cela peut prendre une minute.",
    done: "{{name}} a maintenant une adresse e-mail.",
    failed: "Impossible de la configurer. Réessayez.",
  },
  refused: {
    signIn: "La boîte mail n’a pas accepté cette adresse et ce mot de passe.",
    unreachable: "Le serveur de messagerie n’a pas répondu. Vérifiez les noms des deux serveurs.",
    channel:
      "Un Bot répond déjà à cette boîte comme à une appli de messagerie. Désactivez d’abord E-mail là-bas.",
    missing: "Impossible d’enregistrer les identifiants. Réessayez.",
    receiver:
      "Cette boîte ne montre pas encore qui a vraiment envoyé un e-mail, un faussaire pourrait donc confier du travail au Bot. Envoyez-lui au moins trois e-mails depuis deux services différents, puis réessayez. Si rien ne change, prenez une boîte d’un autre service.",
    taken: "Un autre Bot reçoit déjà ces e-mails. Choisissez une autre adresse.",
  },
  turnOff: {
    action: "Retirer l’adresse",
    title: "Retirer l’adresse ?",
    body: "{{name}} ne lit plus les e-mails et n’y répond plus, et le mot de passe de la boîte est supprimé ici. La boîte garde ses e-mails.",
    confirm: "Retirer",
    done: "Adresse retirée.",
    failed: "Impossible de la retirer. Réessayez.",
  },
  others: {
    title: "E-mails d’autres personnes",
    note: "Ces e-mails n’ont rien lancé et personne n’a reçu de réponse. Ils restent listés 30 jours.",
    empty: "Aucun autre e-mail n’est arrivé.",
    loadError: "Impossible de charger les autres e-mails.",
    noSubject: "Sans objet",
    reason: {
      unknown: "Personne ici n’a confirmé cette adresse",
      automated: "Envoyé par une machine, par exemple une réponse d’absence",
      unproven: "Impossible de vérifier l’expéditeur",
      rights: "Cette personne ne peut pas confier de travail au Bot",
      large: "Plus de {{size}} Mo",
      many: "Plus de {{count}} e-mails de cette personne en une heure",
    },
    add: "Ajouter l’expéditeur",
    addTitle: "À qui est cette adresse ?",
    addNote:
      "{{address}} reçoit un e-mail avec un lien. Une fois que cette personne l’ouvre ici, après connexion, les e-mails venus de là lancent un travail. Cet e-mail n’est pas traité, demandez à la personne de le renvoyer.",
    person: "Personne",
    choose: "Choisir une personne",
    send: "Envoyer le lien",
    sent: "Le lien est en route vers {{address}}.",
    delete: "Supprimer",
    deleteLabel: "Supprimer l’e-mail « {{subject}} »",
    deleted: "Placé dans la corbeille de la boîte.",
    onlyHere: "Retiré de cette liste. L’e-mail lui-même est toujours dans la boîte.",
    deleteFailed: "Impossible de le supprimer. Réessayez.",
  },
  my: {
    title: "Vos adresses e-mail",
    row: "Les e-mails envoyés à un Bot depuis l’une de ces adresses lancent un travail",
    intro:
      "Un Bot avec une adresse e-mail travaille sur ce que vous lui transférez. Il ne considère un e-mail comme vôtre que s’il vient d’une adresse confirmée ici. Son contenu reste dans votre discussion, et son expéditeur et son objet sont conservés 90 jours pour que votre prochain e-mail du même fil continue là.",
    loadError: "Impossible de charger vos adresses.",
    empty: "Vous n’avez pas encore confirmé d’adresse.",
    confirmed: "Confirmée",
    waiting: "En attente de l’ouverture du lien",
    remove: "Retirer",
    removeLabel: "Retirer {{address}}",
    removed: "{{address}} ne lance plus de travail.",
    removeFailed: "Impossible de la retirer. Réessayez.",
    label: "Ajouter une adresse",
    hint: "Vous recevez un e-mail avec un lien valable une journée.",
    add: "Envoyer le lien",
    sent: "Le lien est en route vers {{address}}.",
    again: "Renvoyer",
    confirmTitle: "Confirmez votre adresse",
    confirmBody:
      "Les e-mails de l’adresse qui a reçu ce lien lanceront un travail en votre nom. Ne confirmez que si vous avez demandé ce lien ou qu’un propriétaire l’a envoyé pour vous.",
    confirm: "Confirmer",
    done: "Les e-mails envoyés depuis {{address}} lancent maintenant un travail.",
    expired:
      "Ce lien est trop ancien, a déjà servi ou a été envoyé au compte d’une autre personne. Demandez-en un nouveau ci-dessous.",
    confirmFailed: "Impossible de confirmer. Réessayez.",
  },
  link: {
    noMailbox:
      "Aucun Bot à qui vous pouvez écrire n’a encore d’adresse e-mail, rien ne peut donc envoyer le lien.",
    tooMany:
      "C’est trop d’adresses ou de liens pour le moment. Réessayez dans une heure, ou retirez-en un.",
    taken: "Cette adresse est déjà confirmée pour un compte.",
    unsent: "Impossible d’envoyer l’e-mail. Vérifiez l’adresse, puis réessayez.",
    failed: "Impossible d’envoyer le lien. Réessayez.",
  },
  notice: {
    list: "E-mails en votre nom",
    title: {
      unproven: "Un e-mail en votre nom est arrivé et n’a pas pu être vérifié",
      unknown: "Un e-mail en votre nom n’a rien lancé",
      automated: "Un e-mail automatique en votre nom n’a rien lancé",
      rights: "Vous ne pouvez pas confier de travail à {{name}} par e-mail",
      large: "Votre e-mail était trop volumineux pour {{name}}",
      many: "Vous avez envoyé beaucoup d’e-mails à {{name}} en une heure",
      read: "{{name}} n’a pas pu lire votre e-mail",
      work: "{{name}} n’a pas terminé le travail de votre e-mail",
      unsent: "La réponse à votre e-mail de la part du Bot {{name}} n’est peut-être pas arrivée",
    },
    body: {
      unproven:
        "Rien n’a été lancé et personne n’a reçu de réponse. Si vous l’avez envoyé, mettez l’adresse du Bot {{name}} dans À et renvoyez-le. Si elle y était déjà, votre service d’e-mail n’a pas prouvé que c’était vous : écrivez depuis une autre de vos adresses. Si vous ne l’avez pas envoyé, quelqu’un a utilisé votre adresse.",
      unknown: "Renvoyez-le depuis une adresse confirmée.",
      automated:
        "Rien à faire, sauf si vous l’avez écrit vous-même. Dans ce cas, renvoyez-le comme un nouvel e-mail.",
      rights:
        "Demandez à un propriétaire le droit de confier du travail à ce Bot, puis renvoyez-le.",
      large:
        "Les e-mails jusqu’à {{size}} Mo sont acceptés. Envoyez-le avec des fichiers plus petits, ou ajoutez-les dans la discussion.",
      many: "Celui-ci dépassait la limite de {{count}} par heure et n’a pas été traité. Renvoyez-le plus tard.",
      read: "Il n’est plus dans la boîte, ou son expéditeur n’a pas pu être vérifié de nouveau. Envoyez-le encore une fois.",
      work: "Ouvrez la discussion pour voir où cela en est, ou renvoyez l’e-mail.",
      unsent:
        "La réponse n’a pas été envoyée une deuxième fois. Vous pouvez la lire dans la discussion.",
    },
    line: "« {{subject}} » à {{address}}, {{when}}",
    seen: "Terminé",
    seenFailed: "Impossible de le ranger. Réessayez.",
  },
  chat: {
    line: "E-mail, expéditeur {{name}} : {{subject}}",
    noSubject: "E-mail, expéditeur : {{name}}",
    files: "Avec : {{files}}",
  },
  letter: {
    answer: "{{name}} a répondu dans Novogent. Toute la conversation : {{url}}",
    confirmSubject: "Confirmez votre adresse e-mail pour Novogent",
    confirm:
      "Bonjour,\n\nsi vous confirmez {{address}}, vous pourrez transférer des e-mails à {{name}} depuis cette adresse et recevoir la réponse ici.\n\nConnectez-vous à votre compte Novogent, puis ouvrez ce lien. Il est valable une journée :\n{{url}}\n\nSi vous ne savez pas de quoi il s’agit, ne faites rien.",
  },
};
