import type { Translated } from "../../translation";

export const security: Translated = {
  title: "Connexion et sécurité",
  loadFailed: "Le chargement a échoué. Réessayez.",
  confirm: {
    title: "Confirmez votre identité",
    body: "Par sécurité, reconnectez-vous avant de continuer.",
    passkey: "Confirmer avec une clé d’accès",
    password: "Mot de passe",
    submit: "Confirmer avec le mot de passe",
    working: "Vérification…",
  },
  passkeys: {
    title: "Clés d’accès",
    footer:
      "Une clé d’accès vous connecte avec votre empreinte, votre visage ou le code PIN de l’appareil. Elle fonctionne à l’adresse principale de cet espace de travail.",
    unnamed: "Clé d’accès",
    added: "Ajout : {{date}}",
    empty: "Aucune clé d’accès pour le moment",
    add: "Ajouter une clé d’accès",
    adding: "En attente de votre clé d’accès…",
    remove: "Supprimer",
    lastWayIn:
      "Ajoutez un mot de passe ou une autre clé d’accès avant de supprimer la seule que vous avez.",
    notHere: "Les clés d’accès ne fonctionnent pas dans cette fenêtre ou à cette adresse.",
  },
  password: {
    title: "Mot de passe",
    footer:
      "Servez-vous de votre mot de passe là où les clés d’accès ne fonctionnent pas, comme dans l’appli de bureau.",
    isSet: "Défini",
    none: "Aucun",
    setUp: "Définir un mot de passe de secours",
    change: "Changer de mot de passe",
    current: "Mot de passe actuel",
    new: "Nouveau mot de passe",
    save: "Enregistrer le mot de passe",
    saving: "Enregistrement…",
    saved: "Mot de passe enregistré.",
    changed: "Mot de passe modifié. Vos autres appareils et vos assistants IA ont été déconnectés.",
    cancel: "Annuler",
  },
  authenticator: {
    title: "Appli d’authentification",
    footer:
      "Après votre mot de passe, Helpovi demande le code affiché par une appli de votre téléphone. Une clé d’accès n’a pas besoin de code.",
    on: "Activée",
    off: "Désactivée",
    needsPassword: "Définissez d’abord un mot de passe. Une clé d’accès n’a pas besoin de code.",
    turnOn: "Activer",
    turnOff: "Désactiver",
    newCodes: "Créer de nouveaux codes de secours",
    password: "Votre mot de passe",
    continue: "Continuer",
    cancel: "Annuler",
    codesTitle: "Conservez vos codes de secours",
    codesBody:
      "Si vous perdez votre téléphone, chacun de ces codes permet de vous connecter une fois. Gardez-les ailleurs que sur le téléphone. Ils ne seront plus affichés.",
    codesReplace: "Les anciens codes de secours ne fonctionnent plus.",
    copy: "Copier",
    copied: "Copié",
    download: "Télécharger",
    share: "Enregistrer ou partager",
    saved: "Je les ai enregistrés",
    fileName: "helpovi-codes-de-secours",
    appTitle: "Ajoutez Helpovi à votre appli",
    appBody:
      "Scannez ceci avec votre appli d’authentification, puis saisissez les six chiffres qu’elle affiche.",
    appHere:
      "Ajoutez Helpovi à l’appli d’authentification de ce téléphone, puis saisissez les six chiffres qu’elle affiche.",
    openApp: "Ouvrir dans l’appli",
    noApp: "Aucune appli de ce téléphone ne prend la clé. Copiez-la et ajoutez-la à la main.",
    key: "Ou saisissez cette clé",
    copyKey: "Copier la clé",
    qr: "Code de configuration pour une appli d’authentification",
    doneOn: "L’appli d’authentification est activée.",
    doneOff:
      "L’appli d’authentification est désactivée. Votre mot de passe suffit pour vous connecter.",
    doneCodes: "Vos nouveaux codes de secours sont prêts.",
  },
  pairing: {
    title: "Appli mobile",
    body: "Connectez votre téléphone sans saisir d’adresse ni de mot de passe.",
    show: "Afficher un code",
    scan: "Scannez ce code avec votre téléphone. Il fonctionne une fois, pendant cinq minutes, et connecte le téléphone à votre compte : ne le montrez à personne d’autre.",
    done: "Votre téléphone est connecté.",
    unreachable:
      "Un téléphone ne peut pas encore atteindre ce Helpovi, car il ne répond que sur son propre ordinateur. Le propriétaire peut le changer dans Paramètres, Accès à distance.",
    failed: "Impossible de créer le code. Vérifiez la connexion, puis réessayez.",
  },
  devices: {
    phoneApp: "Appli mobile Helpovi",
    title: "Appareils",
    footer:
      "Déconnecter un appareil met fin à la session ouverte dessus. Il pourra se reconnecter. Déconnecter tous les autres déconnecte aussi vos assistants IA.",
    thisDevice: "Cet appareil",
    lastActive: "Dernière activité : {{time}}",
    desktop: "Appli de bureau Helpovi",
    unknown: "Appareil inconnu",
    signOut: "Déconnecter",
    signOutOthers: "Déconnecter tous les autres appareils",
  },
};
