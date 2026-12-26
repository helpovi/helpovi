import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Compte connecté : {{name}}",
    workspaces: "Vos espaces de travail",
    remove: "Retirer de ce téléphone",
    connected: "{{host}} est un Novogent.",
    offline: "{{host}} n’a pas répondu. Vérifiez votre connexion, ou que le serveur est allumé.",
    serverTooOld: {
      title: "Cet espace de travail doit être mis à jour",
      body: "{{host}} fait tourner un Novogent plus ancien que celui avec lequel cette appli fonctionne. Son propriétaire peut le mettre à jour sur le web, dans Paramètres, Serveur.",
    },
    appTooOld: {
      title: "Cette appli doit être mise à jour",
      reopen:
        "{{host}} fait tourner un Novogent plus récent et a la mise à jour. Fermez l’appli et rouvrez-la.",
      install:
        "{{host}} fait tourner un Novogent plus récent que celui avec lequel cette appli fonctionne. Installez l’appli la plus récente, puis rouvrez-la.",
    },
  },
  signIn: {
    title: "Se connecter à {{host}}",
    waiting: "Connectez-vous là-bas et approuvez ce code. L’appli se connecte toute seule.",
    wrongPassword: "E-mail ou mot de passe incorrect.",
    tooMany: "Trop de tentatives. Attendez une minute, puis réessayez.",
    denied: "La connexion a été refusée dans le navigateur.",
    expired: "Le code a expiré avant d’être approuvé. Réessayez.",
    failed: "La connexion n’a pas marché. Vérifiez votre connexion internet, puis réessayez.",
  },
  pair: {
    scan: "Scanner un code",
    where:
      "Sur un ordinateur où vous êtes connecté, ouvrez Paramètres, Connexion et sécurité, puis affichez un code.",
    body: "Continuez uniquement si vous venez de scanner un code de votre propre Novogent.",
    noCamera:
      "L’appli ne peut pas utiliser l’appareil photo. Autorisez-la dans les réglages du téléphone, ou saisissez l’adresse.",
    unreachable:
      "{{host}} n’a pas répondu. Vérifiez que votre téléphone est en ligne et peut l’atteindre.",
    used: "Ce code a expiré ou a déjà servi. Affichez-en un nouveau et scannez-le.",
    other:
      "Ce code est pour un autre compte sur {{host}}. Pour changer de compte sur ce téléphone, déconnectez-vous d’abord là-bas.",
    failed: "La connexion n’a pas marché. Réessayez.",
  },
  lock: {
    title: "Verrouillage de l’appli",
    body: "L’appli demande votre visage, votre empreinte ou votre code à votre retour, et le sélecteur d’applis masque son contenu.",
    bodyAndroid:
      "L’appli demande votre visage, votre empreinte ou le verrouillage de l’écran à votre retour. Le sélecteur d’applis masque son contenu, et les captures d’écran de l’appli sont désactivées.",
    noPasscode: "Définissez d’abord un verrouillage d’écran dans les réglages du téléphone.",
    locked: "Novogent est verrouillé",
    unlock: "Déverrouiller",
    ask: "Déverrouiller Novogent",
  },
  files: {
    from: "D’où ?",
    library: "Photos et vidéos",
    camera: "Prendre une photo",
    documents: "Fichiers",
    paste: "Coller une image",
    noPicture: "Aucune image dans le presse-papiers.",
    noCamera:
      "L’appli ne peut pas utiliser l’appareil photo. Autorisez-la dans les réglages du téléphone.",
    notRead: "Impossible de lire ce fichier. Réessayez.",
    sending: "{{percent}} %",
    share: "Enregistrer ou partager",
    shareNamed: "Enregistrer ou partager {{name}}",
    openElsewhere: "Ouvrir dans une autre appli",
    noApp: "Aucune appli sur ce téléphone n’ouvre {{name}}.",
    refused: "Vous ne pouvez pas ouvrir ce fichier.",
    options: "Filtrer et trier",
    seek: "Position dans {{name}}",
    zoom: "Pincez ou appuyez deux fois pour voir de plus près.",
  },
  push: {
    blocked:
      "Votre téléphone bloque les notifications de Novogent. Autorisez-les dans les réglages du téléphone, puis activez ceci.",
    noPush:
      "Ce téléphone n’a pas pu s’inscrire aux notifications auprès de Google Play. Réessayez plus tard.",
    general: "Il y a du nouveau. Ouvrez Novogent pour le voir.",
    sending: "Envoi de votre réponse",
    failed: "Votre réponse n’a pas été prise en compte. Ouvrez Novogent pour répondre.",
    gone: "Ce dont parlait cette notification n’existe plus.",
    channel: {
      requests: "Demandes et décisions",
      messages: "Messages",
      calls: "Appels manqués",
      routines: "Routines",
      company: "Travail et budget",
    },
  },
  progress: {
    channel: "Bots au travail",
    stopping: "Arrêt…",
    failed: "Impossible d’arrêter. Ouvrez Novogent",
  },
  board: {
    choose: "Choisir",
  },
  chat: {
    select: "Sélectionner du texte",
    selectHint: "Maintenez un mot et faites glisser jusqu’au dernier voulu.",
    emojiHint: "Tapez l’emoji voulu avec votre clavier.",
  },
  groups: {
    link: {
      title: "Ce téléphone ne connaît pas cet espace de travail",
      body: "Le lien appartient à {{host}}. Ajoutez cet espace de travail et connectez-vous, puis rouvrez le lien.",
    },
  },
  cards: {
    frameAsks: "Laisser cette page continuer ?",
    frameOpens: "Ouvrir cette adresse ?",
    frameSends: "Envoyer ceci au Bot ?",
    frameYes: "Continuer",
  },
  company: {
    moveUnder: "Placer sous un autre responsable",
    moved: "{{name}} rend maintenant compte à {{to}}.",
    movedToTop: "{{name}} ne rend plus compte à personne.",
  },
  abilities: {
    toApp: "Retour à l’appli pour terminer la connexion à {{service}}.",
    openApp: "Ouvrir l’appli",
    shareCode: "Enregistrer ou partager le code",
    codeName: "code",
    shareFailed: "Impossible de partager le code. Réessayez.",
  },
  settings: {
    textSize: "Suit la taille du texte définie dans les réglages du téléphone.",
    otherPerson: "Quelqu’un d’autre s’est connecté là. Connectez-vous avec votre compte.",
    passkeyInBrowser: "Ouvre cet espace de travail dans le navigateur du téléphone.",
    pairAnother: "Connecter un autre téléphone sans saisir d’adresse ni de mot de passe.",
    sendLink: "Envoyer le lien",
    openPhoneSettings: "Ouvrir les réglages du téléphone",
    notifyAlways:
      "Novogent vous prévient quand un Bot a terminé, a besoin de vous ou a du nouveau d’une routine, même quand l’appli est fermée.",
    notifyWhileOpen:
      "Novogent vous prévient quand un Bot a terminé, a besoin de vous ou a du nouveau d’une routine, tant que l’appli est ouverte. Une fois fermée, rien n’arrive ici.",
    notifyUnsupported:
      "Ce téléphone n’a pas les services Google Play, qui transportent les notifications : aucune n’arrive ici.",
    menuHint:
      "Déplacez une page ou un groupe avec son bouton d’options. Les pages masquées restent dans Plus.",
    menuEmpty: "Aucune page pour le moment. Déplacez-en une ici avec son bouton d’options.",
    menuAllShown: "Toutes les pages sont dans le menu.",
    moveTo: "Déplacer vers {{name}}",
    colour: {
      title: "Choisir une couleur",
      use: "Utiliser cette couleur",
      hue: "Teinte",
      saturation: "Saturation",
      brightness: "Luminosité",
    },
  },
  voice: {
    micDenied:
      "L’appli ne peut pas utiliser le micro. Autorisez-la dans les réglages du téléphone. Vous pouvez toujours écrire.",
    paused: "Autre chose sur votre téléphone a pris le son. L’appel est en attente.",
    resume: "Reprendre l’appel",
    speed: "Vitesse de lecture {{speed}}",
    tooLong: "Cet enregistrement est trop long pour être lu ici. Ouvrez-le depuis Fichiers.",
    gestures:
      "Appuyez pour cliquer, maintenez pour un clic droit et faites glisser pour sélectionner. Deux doigts font défiler, et un pincement zoome.",
    whole: "Afficher tout l’écran",
  },
  apps: {
    saves: "Enregistrer ce fichier ?",
    noMicrophone:
      "L’appli ne peut pas utiliser le micro. Autorisez-la dans les réglages du téléphone, puis réessayez.",
  },
  server: {
    workspaceThere:
      "Cet espace de travail ne s’ouvre que sur l’ordinateur du serveur. Configurez l’accès à distance dans ses paramètres là-bas pour l’ouvrir ici.",
    copyCode: "Copier le code",
    codeCopied: "Copié",
    sendThere: "Envoyer à un autre appareil",
    leavingPhone:
      "Ce téléphone perdra l’espace de travail à l’adresse {{address}}. Ensuite, ouvrez-le ici à l’adresse {{next}}.",
    leavingPhoneThere:
      "Ce téléphone perdra l’espace de travail. Ensuite, il ne s’ouvre que sur l’ordinateur du serveur, à http://localhost:{{port}}.",
    elsewhere: "Novogent change d’adresse. Ouvrez-le là-bas dans un instant.",
    onlyThere:
      "Novogent ne s’ouvre plus que sur l’ordinateur du serveur. Utilisez cette adresse là-bas.",
    notThereYet:
      "La nouvelle adresse ne répond pas encore depuis ce téléphone. Réessayez dans un instant.",
  },
  notFound: {
    title: "Cette page n’existe pas",
    home: "Aller au début",
  },
};
