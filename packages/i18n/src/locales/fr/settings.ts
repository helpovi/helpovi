import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "Paramètres",
  loadError:
    "Le serveur est injoignable pour le moment. Vérifiez qu’il fonctionne, puis réessayez.",
  hermesOffline:
    "Hermes est injoignable pour le moment. Vérifiez qu’il fonctionne, puis réessayez.",
  repair: {
    intro:
      "La réparation retrouve Hermes, met à jour son service de passerelle et vérifie la connexion. Les données de votre espace de travail ne changent pas.",
    start: "Réparer la connexion",
    running: "Réparation…",
    reason: "Réponse d’Hermes",
    done: "Réparation terminée. Helpovi communique de nouveau avec Hermes.",
    restarting: "Réparation terminée. Helpovi redémarre pour en tenir compte…",
    notDone: "Hermes reste injoignable. Les dernières étapes ci-dessus expliquent pourquoi.",
    failed: "La réparation s’est arrêtée avant la fin. Relancez-la.",
    notInstalled: "Ce serveur ne vient pas d’une installation que Helpovi peut réparer.",
  },
  readOnly: "Seul un propriétaire peut modifier ces paramètres.",
  mainBot: {
    fallback: "Votre Bot principal",
  },
  sections: {
    label: "Sections des paramètres",
    setup: "Configuration",
    account: "Compte",
    company: "Espace",
    models: "Modèles",
    notifications: "Notifications",
    security: "Sécurité",
    assistants: "Assistants IA",
    remoteAccess: "Accès à distance",
    backups: "Sauvegardes",
    memory: "Mémoire",
    server: "Serveur",
    changes: "Historique des modifications",
    deleted: "Éléments supprimés",
    about: "À propos",
  },
  groups: {
    you: "Vous",
    workspace: "Espace de travail et Bots",
    server: "Serveur et accès",
  },
  search: {
    label: "Rechercher un paramètre",
    results: "Paramètres trouvés",
    found_one: "{{count}} paramètre trouvé",
    found_many: "{{count}} de paramètres trouvés",
    found_other: "{{count}} paramètres trouvés",
    none: "Aucun paramètre ne correspond. Essayez un autre mot.",
    everywhere: "Rechercher dans tout Helpovi",
  },
  frame: {
    person: "{{name}}, {{title}}",
    line: "{{company}} · {{person}}",
  },
  index: {
    titleEmail: "{{title}} · {{email}}",
    services_one: "{{count}} service",
    services_many: "{{count}} de services",
    services_other: "{{count}} services",
    quiet: "Calme de {{start}} à {{end}}",
    devices_one: "{{count}} appareil",
    devices_many: "{{count}} d’appareils",
    devices_other: "{{count}} appareils",
    version: "Version {{version}}",
    serverHealthy: "Tout fonctionne",
    serverDegraded: "À vérifier",
    serverUnreachable: "Hermes est injoignable",
  },
  account: {
    title: "Compte",
    intro: "Les personnes de cet espace de travail voient votre nom et votre photo.",
  },
  company: {
    title: "Espace de travail",
    intro:
      "Tout le monde dans cet espace de travail voit le même nom, la même couleur et le même logo.",
    name: "Nom",
    nameHint:
      "Affiché à côté de l’icône de l’espace de travail, dans les menus et sur la page Espace de travail.",
    nameFailed: "Nom non enregistré. Réessayez.",
    saveName: "Enregistrer le nom",
    timeZone: "Fuseau horaire",
    timeZoneNote:
      "Les nouvelles routines et les rapports de la semaine suivent cette heure. Les routines existantes gardent la leur.",
    timeZoneFailed: "Fuseau horaire non enregistré. Réessayez.",
    contents: "Dans cet espace de travail",
    teams: "Équipes",
    budget: "Budget",
    monthlyLimit: "Plafond mensuel",
    noLimit: "Aucun",
    spent: "Dépenses ce mois-ci",
    spentShare: "{{spent}} · {{share}} %",
  },
  rows: {
    models: "Modèles",
    modelsNone: "Aucun pour le moment",
    bots: "Bots",
    people: "Personnes",
    transfer: "Déplacer ou transmettre",
    backupsOn: "Activées",
    backupsOff: "Désactivées",
  },
  chat: {
    title: "Discussion",
    steps: "Afficher les étapes pendant qu’un Bot travaille",
    stepsNote:
      "Si l’option est désactivée, seule la dernière étape s’affiche. Appuyez dessus pour les voir toutes.",
    lookout: "Notes en marge pendant qu’un Bot travaille",
    lookoutNote:
      "Quand un Bot termine un long travail pour vous, une brève relecture de la discussion peut vous signaler une chose qu’il serait dommage de manquer. Elle utilise le modèle du Bot.",
    suggest: "Proposer mon prochain message",
    suggestNote:
      "Après une réponse, le champ de message vide montre ce que vous pourriez demander ensuite. Il n’est envoyé que si vous l’envoyez. Chaque proposition est une courte demande de plus au modèle du Bot, qui coûte un peu.",
  },
  appearance: {
    title: "Apparence",
    theme: "Thème",
    system: "Système",
    light: "Clair",
    dark: "Sombre",
    sample: "A",
    textSize: "Taille du texte",
    small: "Petit texte",
    default: "Taille de texte par défaut",
    large: "Grand texte",
    larger: "Très grand texte",
    largest: "Texte le plus grand",
    note: "Lié à votre compte : tous les appareils où vous vous connectez ont la même apparence.",
    columnsNote: "Seule la page reste à l’écran. Pour les retrouver : {{keys}}",
    companyColour: "Couleur de l’espace de travail",
    companyColourNote:
      "L’icône en haut du menu prend cette couleur pour tout le monde. Choisissez-en une qui vous aide à distinguer vos espaces de travail.",
    companyColourFailed: "La couleur n’a pas changé. Réessayez.",
    companyLogo: "Logo de l’espace de travail",
    companyLogoNote:
      "Tout le monde voit ce logo à gauche sur un grand écran, dans l’onglet du navigateur et dans la liste des espaces de travail de l’appli de bureau.",
    companyLogoFailed: "Le logo n’a pas changé. Réessayez.",
  },
  picture: {
    choose: "Choisir une image",
    change: "Changer",
    remove: "Retirer",
    unreadable:
      "Helpovi ne parvient pas à lire ce fichier comme une image. Choisissez un PNG, JPEG, WebP ou SVG.",
  },
  profile: {
    title: "Profil",
    picture: "Votre photo",
    pictureNote: "Tout le monde dans cet espace de travail la voit à côté de votre nom.",
    pictureFailed: "La photo n’a pas changé. Réessayez.",
    name: "Nom",
    nameHint: "Le nom que voient les personnes de cet espace de travail.",
    nameEmpty: "Saisissez un nom.",
    nameFailed: "Le nom n’a pas changé. Réessayez.",
    save: "Enregistrer",
    email: "Adresse e-mail",
  },
  language: {
    title: "Langue",
    beta: "{{name}} (bêta)",
  },
  timeZone: {
    title: "Fuseau horaire",
    note: "Les heures s’affichent et se règlent dans ce fuseau.",
    device: "Automatique ({{zone}})",
    server: "Heure du serveur",
    company: "Heure de l’espace de travail",
  },
  signOut: "Se déconnecter",
  signingOut: "Déconnexion…",
  signOutFailed: "Impossible de se déconnecter. Vérifiez votre connexion, puis réessayez.",
  backups: {
    title: "Sauvegardes",
    intro:
      "Aux heures que vous choisissez, Helpovi sauvegarde les données, les comptes, le dossier de travail et la mémoire de l’espace de travail, ainsi que les Bots, les conversations et les routines de chaque ordinateur connecté.",
    unavailable:
      "Ce serveur fonctionne sans dossier d’installation et ne fait donc pas de sauvegardes. Arrêtez Helpovi et copiez vous-même son dossier de données.",
    unavailableRestore:
      "Pour revenir à un état antérieur, arrêtez Helpovi, remettez le dossier de données depuis votre copie, puis redémarrez-le.",
    off: {
      title: "Sauvegarder régulièrement l’espace de travail",
      body: "Chaque sauvegarde est chiffrée avec une clé de récupération que personne d’autre n’a. Sans elle, personne ne peut ouvrir une sauvegarde, pas même Helpovi.",
      start: "Activer les sauvegardes",
      bodyKept:
        "Les sauvegardes continuent avec la clé de récupération que vous aviez enregistrée. Si vous ne l’avez plus, créez-en une nouvelle.",
      resume: "Activer avec la clé enregistrée",
    },
    key: {
      title: "Votre clé de récupération",
      body: "Gardez-la dans un gestionnaire de mots de passe, ou imprimez-la et rangez-la en lieu sûr. Elle ouvre toutes les sauvegardes faites à partir de maintenant. Helpovi ne la conserve pas et ne pourra plus l’afficher.",
      replacing:
        "Les sauvegardes déjà faites ne s’ouvrent qu’avec l’ancienne clé. Gardez-la tant qu’elles existent.",
      copy: "Copier",
      copied: "Copié",
      save: "Enregistrer dans un fichier",
      fileName: "helpovi-cle-de-recuperation.txt",
      fileText:
        "# Clé de récupération Helpovi\n# Elle ouvre les sauvegardes faites avec elle : helpovi restore --key-file <ce fichier>, ou age -d -i <ce fichier>.\n{{key}}\n",
      saved: "J’ai enregistré la clé de récupération",
      turnOn: "Activer les sauvegardes",
      useNew: "Utiliser la nouvelle clé",
      cancel: "Annuler",
      failed: "Impossible de créer une clé. Réessayez.",
      gone: "Une autre clé de récupération a été créée après celle-ci : les sauvegardes n’utilisent donc pas celle-ci. Créez une nouvelle clé et enregistrez-la.",
    },
    status: {
      title: "État",
      last: "Dernière sauvegarde",
      never: "Aucune pour le moment",
      next: "Prochaine sauvegarde",
      soon: "Dans quelques minutes",
      running: "Sauvegarde en cours",
      now: "Sauvegarder maintenant",
      failed: "La dernière sauvegarde a échoué",
    },
    steps: {
      hermes: "Sauvegarde des Bots",
      database: "Sauvegarde des données de Helpovi",
      memory: "Sauvegarde de la mémoire",
      archive: "Chiffrement de la sauvegarde",
      folder: "Copie dans le dossier",
      s3: "Envoi vers le stockage",
    },
    problems: {
      off: "Les sauvegardes n’ont pas encore de clé de récupération.",
      notInstalled: "Ce serveur ne fait pas de sauvegardes.",
      busy: "Une autre sauvegarde ou restauration est en cours. Réessayez quand elle sera terminée.",
      changed:
        "Des Bots travaillaient pendant la sauvegarde, aucune n’a donc été gardée. Réessayez quand ils auront terminé.",
      hermes: "Hermes n’a pas pu se sauvegarder. Vérifiez qu’il fonctionne, puis réessayez.",
      database: "Impossible de lire les données de Helpovi.",
      archive:
        "Impossible d’écrire la sauvegarde. Vérifiez l’espace disque disponible sur le serveur.",
    },
    missingMachines:
      "Il manque à la dernière sauvegarde les données d’un ou plusieurs ordinateurs associés. Reconnectez-les et refaites une sauvegarde avant de restaurer l’espace de travail.",
    missingMemory:
      "La base de données de la mémoire manque à la dernière sauvegarde, car son service ne fonctionnait pas. Voyez son état dans Paramètres > Mémoire.",
    missingHermesFiles:
      "Hermes a laissé quelques fichiers hors de la dernière sauvegarde ; tout le reste y est.",
    missingMemoryElsewhere:
      "La mémoire fonctionne comme un service à part que Helpovi ne peut pas sauvegarder d’ici, sa base de données n’est donc pas dans la sauvegarde. Sauvegardez-la là où elle fonctionne. Une restauration la laisse telle quelle.",
    sameVolume:
      "Helpovi fonctionne dans un conteneur, et ces sauvegardes sont dans le même volume que l’espace de travail. Si ce volume est perdu, elles le sont aussi. Configurez Copier vers un stockage S3 ci-dessous, ou téléchargez une sauvegarde et gardez-la ailleurs.",
    leftOut: {
      title: "Absent d’une sauvegarde",
      signIns:
        "Les sites où les Bots sont connectés dans leur navigateur. Après une restauration, reconnectez-les.",
      downloads:
        "Ce que les outils des Bots peuvent télécharger de nouveau, comme les modèles locaux, les programmes et les caches. La première utilisation après une restauration est plus longue.",
      memory:
        "La base de données d’un service de mémoire que Helpovi ne fait pas tourner lui-même.",
    },
    folderFailed: "La dernière sauvegarde n’a pas pu être copiée dans le dossier.",
    s3Failed: "La dernière sauvegarde n’a pas pu être envoyée vers le stockage.",
    kept: {
      title: "Sur le serveur",
      footer_one:
        "Sur le serveur : {{location}}. Chaque emplacement garde {{count}} sauvegarde, la plus récente.",
      footer_many:
        "Sur le serveur : {{location}}. Chaque emplacement garde les {{count}} de sauvegardes les plus récentes.",
      footer_other:
        "Sur le serveur : {{location}}. Chaque emplacement garde les {{count}} sauvegardes les plus récentes.",
      incomplete: "Sauvegarde incomplète",
      memory: "avec la mémoire",
      beforeRestore: "faite avant une restauration",
      download: "Télécharger la sauvegarde : {{date}}",
      none: "La première sauvegarde apparaîtra ici dès qu’elle sera terminée.",
    },
    schedule: {
      title: "Quand",
      shortcuts: "Raccourcis",
      nightly: "Chaque nuit à 04:00",
      sixHours: "Toutes les 6 heures",
      hourly: "Toutes les heures",
      weekly: "Le dimanche à 04:00",
      custom: "Personnalisée",
      clock: "À l’heure du serveur ({{zone}}).",
      label: "Expression cron",
      hint: "Minute, heure, jour du mois, mois et jour de la semaine, à l’heure du serveur ({{zone}}).",
      next: "À venir : {{runs}}.",
      invalid:
        "Cette planification ne peut pas s’exécuter. Saisissez cinq champs, par exemple 0 4 * * * pour chaque nuit à 04:00.",
      save: "Enregistrer",
      footer:
        "Une sauvegarde manquée pendant l’arrêt du serveur se fait dès qu’il redémarre. « Sauvegarder maintenant » en lance une à tout moment.",
    },
    keep: {
      title: "Conservation",
      label: "Sauvegardes gardées à chaque emplacement",
      roomLabel: "Espace maximal par emplacement, en Go",
      roomHint:
        "Laissez vide pour ne pas fixer de limite. Les plus anciennes sont supprimées en premier, et la plus récente est toujours gardée, même si elle dépasse la limite.",
      roomInvalid: "Saisissez un nombre entier de Go, ou laissez vide.",
      hint: "La plus ancienne est supprimée quand une nouvelle est faite.",
      invalid: "Saisissez un nombre entier de 1 à {{max}}.",
      save: "Enregistrer",
    },
    folder: {
      title: "Copier dans un dossier",
      footer:
        "Un dossier sur l’ordinateur du serveur, par exemple sur un autre disque ou dans une appli de synchronisation. Chaque sauvegarde y est aussi copiée.",
      label: "Dossier",
      hint: "Le chemin complet d’un dossier existant, par exemple /mnt/backup/helpovi",
      none: "Aucun",
      save: "Enregistrer",
      remove: "Arrêter la copie",
      unwritable:
        "Helpovi ne peut pas écrire dans ce dossier. Vérifiez qu’il existe et que le serveur a le droit d’y écrire.",
    },
    s3: {
      title: "Copier vers un stockage S3",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2 ou tout stockage doté de l’API S3. Chaque sauvegarde y est aussi envoyée, chiffrée.",
      endpoint: "Point de terminaison",
      endpointHint:
        "Par exemple https://<account>.r2.cloudflarestorage.com ou https://s3.eu-central-1.amazonaws.com",
      region: "Région",
      regionHint: "auto pour Cloudflare R2",
      bucket: "Bucket",
      prefix: "Dossier dans le bucket",
      prefixHint: "Facultatif, se termine par /, par exemple helpovi/",
      accessKeyId: "ID de la clé d’accès S3",
      secretAccessKey: "Clé d’accès S3 secrète",
      secretKept: "Laissez vide pour garder celle déjà enregistrée",
      save: "Vérifier et enregistrer",
      remove: "Arrêter l’envoi",
      refused:
        "Le stockage a refusé les clés ({{code}}). Vérifiez le bucket et les autorisations de la clé.",
      unreachable: "Le stockage est injoignable. Vérifiez le point de terminaison.",
      needsSecret: "Saisissez la clé d’accès S3 secrète.",
    },
    recovery: {
      title: "Clé de récupération",
      newKey: "Créer une nouvelle clé de récupération",
      newKeyHint: "Si quelqu’un d’autre a pu voir la clé actuelle",
    },
    turnOff: "Désactiver les sauvegardes",
    turnedOff: "Les sauvegardes sont désactivées",
    undo: "Annuler",
    saved: "Paramètres de sauvegarde enregistrés",
    row: {
      failed: "Échec de la dernière sauvegarde",
      copyFailed: "Échec de la dernière copie",
    },
    tell: {
      title: "Les sauvegardes ne fonctionnent pas",
      copyTitle: "Les sauvegardes ne sont plus copiées",
      body: "{{why}} Helpovi réessaiera à la prochaine heure prévue. Voyez ce qu’il faut faire dans [Paramètres > Sauvegardes](/settings/backups).",
    },
    restore: {
      title: "Restauration",
      footer:
        "Helpovi sauvegarde d’abord ce serveur pour que vous puissiez annuler la restauration. Celle-ci remplace les données de l’espace de travail et déconnecte tout le monde. Un Bot retiré à quelqu’un après la sauvegarde ne lui est pas rendu. Sur un nouvel ordinateur, seuls les propriétaires gardent leurs Bots au début. Pour rendre les siens à chacun en une fois, ouvrez Organigramme et choisissez Annuler sous « Dernières modifications de l’organigramme ».",
      pairing:
        "Sur chaque ordinateur associé, ouvrez l’appli de bureau Helpovi. Utilisez l’archive de cet ordinateur, tirée de la sauvegarde restaurée, et un nouveau code d’association de l’espace de travail.",
      start: "Restaurer une sauvegarde",
      startHint: "Depuis le serveur, le dossier, le stockage ou un fichier de cet appareil",
      container:
        "Helpovi fonctionne ici dans un conteneur. Une restauration arrête le conteneur et met la sauvegarde en place à son redémarrage. Docker et Coolify le relancent tout seuls, sauf si sa règle de redémarrage est désactivée. Dans ce cas, démarrez-le vous-même.",
      noService: {
        title: "Ce serveur ne peut pas redémarrer tout seul",
        body: "Helpovi s’arrête pour mettre une sauvegarde en place, et aucun service ne le relance ici. Exécutez helpovi restore avec le fichier de la sauvegarde sur l’ordinateur du serveur.",
      },
      last: "Dernière restauration",
      stages: {
        fetching: "Téléchargement de la sauvegarde depuis le stockage",
        opening: "Ouverture de la sauvegarde",
        undoPoint: "Sauvegarde de l’état actuel, pour pouvoir annuler la restauration",
        stopping: "Arrêt de Helpovi et de ses Bots",
        hermes: "Restauration des Bots",
        database: "Restauration des données de Helpovi",
        workspace: "Restauration du dossier de travail",
        memory: "Restauration de la mémoire",
        starting: "Redémarrage de Helpovi",
      },
      restarting:
        "Helpovi est à l’arrêt pendant la mise en place de la sauvegarde. Cette page reprendra toute seule à son retour.",
      done: "Ce serveur a été restauré. Sauvegarde utilisée : {{date}}.",
      undo: "Pour annuler, restaurez la sauvegarde faite juste avant ({{backup}}) avec la même clé de récupération.",
      changedUndo:
        "Une partie de la sauvegarde est en place. Pour revenir en arrière, restaurez celle faite juste avant ({{backup}}) avec la même clé de récupération.",
      hermesNote: "Hermes a laissé certains fichiers de côté.",
      hermesSays: "Réponse d’Hermes",
      workspaceAside:
        "Le dossier de travail précédent se trouve maintenant ici sur le serveur : {{folder}}.",
      memoryFailed:
        "Impossible de restaurer la mémoire. Paramètres > Mémoire indique ce qu’il lui faut.",
      signIn:
        "Helpovi est de retour avec les comptes de la sauvegarde. Connectez-vous avec l’un d’eux, tel qu’il était alors, pour voir comment la restauration s’est terminée.",
      signInAction: "Se connecter",
      notBack:
        "Helpovi n’est pas encore revenu. Rechargez cette page dans quelques minutes. S’il ne revient pas, démarrez Helpovi, ou le conteneur où il fonctionne, sur l’ordinateur du serveur.",
      problems: {
        notInstalled: "Ce serveur n’a aucune installation à restaurer.",
        noService:
          "Aucun service ne relance ce serveur après une restauration. Exécutez helpovi restore sur l’ordinateur du serveur.",
        busy: "Une sauvegarde ou une autre restauration est en cours. Réessayez quand elle sera terminée.",
        updating:
          "Hermes est en cours de mise à jour. Lancez la restauration quand elle sera terminée.",
        noFile: "La sauvegarde n’est plus à sa place. Choisissez-la de nouveau.",
        fetch:
          "Impossible de télécharger la sauvegarde depuis le stockage. Vérifiez « Copier vers un stockage S3 », puis réessayez.",
        wrongKey: "Cette clé de récupération n’ouvre pas la sauvegarde.",
        notABackup:
          "Helpovi n’a pas pu vérifier cette sauvegarde. Choisissez-en une autre, complète.",
        otherVersion:
          "Une version plus récente de Helpovi ou d’Hermes a fait cette sauvegarde, rien n’a donc été modifié. Mettez d’abord à jour cette installation de Helpovi, puis restaurez la sauvegarde.",
        otherAccess:
          "Les comptes ou les autorisations d’ici ont changé depuis cette sauvegarde, ou elle vient d’un autre espace de travail, rien n’a donc été modifié. Restaurez-la dans un nouveau Helpovi vide, avant qu’un compte y soit créé.",
        undoPoint: "L’état actuel n’a pas pu être sauvegardé au préalable : rien n’a été restauré.",
        hermesRefused:
          "Hermes a refusé la sauvegarde et n’a rien restauré. Votre Helpovi n’a pas changé.",
        failed: "La restauration s’est arrêtée avant la fin.",
        lost: "La restauration a pris fin sans indiquer son résultat.",
      },
      sheet: {
        title: "Restaurer une sauvegarde",
        description:
          "La sauvegarde choisie remplace les données de l’espace de travail sur ce serveur.",
        backup: "Sauvegarde",
        choose: "Choisissez une sauvegarde",
        loadFailed: "Impossible d’afficher la liste des sauvegardes pour le moment.",
        none: "Aucune sauvegarde ici pour le moment. Importez-en une depuis cet appareil.",
        incomplete:
          "Il faut une sauvegarde complète pour restaurer l’espace de travail. Choisissez-en une autre ou importez un fichier.",
        unverified: "Non vérifiée",
        checkOnOpen:
          "Ce fichier n’a pas été vérifié. Helpovi le contrôle avec votre clé de récupération avant de remplacer des données.",
        places: {
          here: "Sur le serveur",
          folder: "Dans le dossier",
          s3: "Dans le stockage",
        },
        unread: {
          folder:
            "Le dossier où sont copiées les sauvegardes est illisible : celles qu’il contient ne figurent pas dans la liste.",
          s3: "Le stockage est injoignable : les sauvegardes qu’il contient ne figurent pas dans la liste.",
        },
        upload: "Importer un fichier de sauvegarde",
        uploading: "Importation de « {{name}} » : {{percent}}",
        uploaded: "Depuis cet appareil : {{name}}",
        uploadFailed: "L’importation s’est arrêtée. Réessayez.",
        uploadNoRoom:
          "Il n’y a pas assez de place sur le disque du serveur pour cette sauvegarde. Libérez de l’espace et réessayez.",
        cancelUpload: "Annuler l’importation",
        key: "Clé de récupération",
        keyHint:
          "La clé enregistrée à l’activation des sauvegardes. Elle commence par AGE-SECRET-KEY-PQ-1.",
        warning:
          "Helpovi sauvegarde les données actuelles, les remplace et déconnecte tout le monde. Après le redémarrage, connectez-vous avec un compte de la sauvegarde.",
        run: "Restaurer",
      },
    },
    moving: {
      title: "Changer d’ordinateur",
      steps:
        "Faites une sauvegarde complète et éteignez l’ancien serveur, pour que les Bots ne fonctionnent qu’à un seul endroit. Installez la même version de Helpovi sur le nouvel ordinateur. Avant qu’un compte y soit créé, exécutez helpovi restore avec le fichier de la sauvegarde et votre clé de récupération.",
    },
  },
  remoteAccess: {
    title: "Accès à distance",
    intro:
      "Comment les téléphones et les autres ordinateurs accèdent à ce Helpovi, à la maison, au bureau ou ailleurs.",
    now: "Actuellement",
    alsoAt: "Répond aussi à ces adresses : {{addresses}}.",
    reach: {
      checking: "Vérification de l’ouverture",
      open: "L’adresse s’ouvre",
      silent: "L’adresse ne s’ouvre pas",
      silentWith: {
        cloudflare:
          "Helpovi a essayé de relancer le tunnel. Vérifiez la connexion internet de cet ordinateur et le domaine dans votre compte Cloudflare.",
        cloudflareToken:
          "Vérifiez dans le tableau de bord Cloudflare que le tunnel est connecté et que son public hostname pointe vers cet ordinateur.",
        tailscale: "Vérifiez que Tailscale est connecté sur cet ordinateur.",
        proxy: "Vérifiez que le proxy fonctionne et transmet cette adresse à Helpovi.",
        local: "Elle ne s’ouvre que sur cet ordinateur.",
        lan: "Elle ne s’ouvre que sur les appareils du même réseau.",
      },
      again: "Vérifier à nouveau",
    },
    choose: "Changer pour",
    kinds: {
      local: "Cet ordinateur uniquement",
      lan: "Réseau local",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel avec un token",
      tailscale: "Tailscale",
      proxy: "Votre domaine et un proxy inverse",
    },
    hints: {
      local: "S’ouvre uniquement sur cet ordinateur, à l’adresse {{address}}.",
      lan: "Les appareils du même réseau ouvrent {{address}}. Les clés d’accès et les notifications nécessitent HTTPS : connectez-vous là avec votre mot de passe.",
      lanNone: "Cet ordinateur n’a pas d’adresse sur un réseau local.",
      cloudflare:
        "Recommandé pour un accès de partout : une adresse https fixe sur votre propre domaine, sans aucun port ouvert. Il faut un compte Cloudflare qui gère le domaine.",
      cloudflareToken:
        "Pour un tunnel créé dans le tableau de bord Cloudflare : collez son token ici.",
      tailscaleReady:
        "Les appareils de votre tailnet ouvrent https://{{name}} quand Tailscale est activé.",
      tailscaleStopped: "Tailscale est installé sur cet ordinateur, mais pas connecté.",
      tailscaleMissing: "Tailscale n’est pas installé sur cet ordinateur.",
      proxy: "Caddy, nginx ou un autre proxy inverse que vous placez devant cet ordinateur.",
    },
    hostname: "Adresse sur votre domaine",
    hostnameHint:
      "Par exemple helpovi.example.com, sans https://. Le domaine doit se trouver dans votre compte Cloudflare.",
    signedIn: "Cet ordinateur est connecté à Cloudflare.",
    signInFirst:
      "Cloudflare demande d’abord de se connecter : un lien apparaît ici, vous choisissez le domaine et vous autorisez l’accès.",
    tokenSteps:
      "Dans le tableau de bord Cloudflare, ouvrez Zero Trust > Networks > Tunnels et créez un tunnel (Cloudflared). Ajoutez un public hostname dont le service est http://127.0.0.1:{{port}}, puis copiez le token dans la commande d’installation affichée : c’est le long texte après --token.",
    tokenStepsSocket:
      "Dans le tableau de bord Cloudflare, ouvrez Zero Trust > Networks > Tunnels et créez un tunnel (Cloudflared). Ajoutez un public hostname dont le service est unix:{{socket}}, puis copiez le token dans la commande d’installation affichée : c’est le long texte après --token.",
    token: "Token du tunnel",
    tokenHint: "Il reste sur cet ordinateur, et seul Helpovi peut le lire.",
    proxyUrl: "L’adresse que tout le monde ouvrira",
    proxyUrlHint: "Par exemple https://helpovi.example.com.",
    remoteProxy: "Le proxy fonctionne sur un autre ordinateur",
    remoteProxyHint: "Helpovi écoute alors sur le réseau, et pas seulement sur cet ordinateur.",
    proxyAddress: "Adresse IP de l’ordinateur du proxy",
    proxyAddressHint:
      "Par exemple 192.168.1.10. Helpovi limite les tentatives de connexion par visiteur et ne se fie qu’à cette adresse pour savoir qui se présente.",
    onlyThere:
      "Seul l’ordinateur sur lequel Helpovi fonctionne permet de changer ce réglage, car un changement pourrait couper la connexion de cet appareil.",
    onlyThereHow:
      "Sur cet ordinateur, ouvrez {{address}}. Sur un serveur sans écran, exécutez helpovi connect.",
    leaving:
      "Après le changement, les téléphones et les autres ordinateurs ne pourront plus ouvrir {{address}}. Ils ouvriront {{next}} à la place.",
    leavingAll:
      "Après le changement, les téléphones et les autres ordinateurs ne pourront plus ouvrir {{address}}. Helpovi ne s’ouvrira alors que sur cet ordinateur.",
    passkeys:
      "Une clé d’accès ne fonctionne qu’à l’adresse où elle a été créée. À la nouvelle adresse, connectez-vous une fois avec votre mot de passe et ajoutez-y une clé d’accès.",
    apply: "Appliquer",
    applying: "Application…",
    stop: "Arrêter",
    stopped: "Opération arrêtée. Rien n’a changé.",
    steps: {
      download: "Téléchargement de cloudflared",
      signIn: "En attente de la connexion à Cloudflare",
      tunnel: "Configuration du tunnel",
      route: "Association de l’adresse au tunnel",
      serve: "Activation de l’adresse du tailnet",
    },
    starting: "Démarrage",
    signInTitle: "Connectez-vous à Cloudflare",
    signInBody:
      "Ouvrez la page de connexion, choisissez le domaine et autorisez l’accès. La suite se fait ici toute seule ; le lien fonctionne sur n’importe quel appareil.",
    signInOpen: "Ouvrir la connexion Cloudflare",
    restarting: "Enregistré. Helpovi redémarre avec la nouvelle adresse…",
    back: "Accès à distance modifié. Helpovi répond à l’adresse {{address}}.",
    later: "Enregistré. Le changement s’appliquera au prochain démarrage de Helpovi.",
    timeout: "Helpovi n’est pas encore revenu. Attendez un instant, puis rechargez cette page.",
    proxySettings:
      "Ajoutez ces paramètres à votre proxy. Ils sont aussi enregistrés dans {{folder}}.",
    done: "Terminé",
    tryAgain: "Réessayer",
    replaceRecord: "Diriger vers ce tunnel",
    notInstalled:
      "Ce Helpovi fonctionne sans le programme d’installation, par exemple dans un conteneur. Son adresse se règle donc là où il est hébergé.",
    answersAt: "Il répond à ces adresses : {{addresses}}.",
    problems: {
      busy: "Une autre modification est en cours. Réessayez quand elle sera terminée.",
      notInstalled:
        "Ce Helpovi fonctionne sans le programme d’installation. Son adresse se règle donc là où il est hébergé.",
      hostname: "Saisissez une adresse comme helpovi.example.com, sans https://.",
      token: "Cela ne ressemble pas à un token de tunnel.",
      proxyUrl: "Saisissez une adresse complète, comme https://helpovi.example.com.",
      proxyAddress: "Saisissez une adresse IP, comme 192.168.1.10.",
      noLanAddress: "Cet ordinateur n’a pas d’adresse sur un réseau local.",
      download:
        "Impossible de télécharger cloudflared. Vérifiez la connexion internet de cet ordinateur et réessayez.",
      signIn:
        "La connexion à Cloudflare n’a pas abouti. Réessayez et autorisez l’accès sur la page qui s’ouvre.",
      tunnel: "Cloudflare n’a pas créé le tunnel. Réessayez dans un instant.",
      recordExists: "L’adresse {{host}} pointe déjà ailleurs. La diriger plutôt vers ce tunnel ?",
      route:
        "Cloudflare n’a pas créé l’adresse. Vérifiez que le domaine se trouve dans le compte Cloudflare utilisé pour la connexion.",
      tailscaleMissing:
        "Tailscale n’est pas installé sur cet ordinateur. Installez-le depuis tailscale.com et connectez-le, puis réessayez.",
      tailscaleStopped: "Tailscale est installé, mais pas connecté. Connectez-le, puis réessayez.",
      addressUsed: "Un autre espace de travail utilise cette adresse. Choisissez-en une autre.",
      tailscaleServe:
        "Tailscale n’a pas ouvert l’adresse. Il faut peut-être activer HTTPS pour le tailnet dans la console d’administration Tailscale.",
      failed: "Impossible de modifier l’accès à distance. Réessayez.",
    },
  },
  keepAwake: {
    title: "Empêcher la mise en veille de cet ordinateur",
    off: "Désactivé",
    offHint:
      "L’ordinateur se met en veille selon ses propres réglages, même quand des Bots travaillent.",
    working: "Quand des Bots travaillent",
    workingHint: "L’ordinateur reste actif tant qu’au moins un de ses Bots travaille.",
    always: "Toujours",
    alwaysHint: "L’ordinateur reste actif tant que Helpovi fonctionne.",
    holding: "Mise en veille bloquée en ce moment.",
    resting: "Mise en veille possible en ce moment.",
    lid: "Fermer l’écran d’un ordinateur portable le met quand même en veille.",
    notHere:
      "Ici, Helpovi fonctionne dans un conteneur et ne peut pas empêcher la mise en veille. Réglez-la sur l’ordinateur qui héberge le conteneur.",
    failed: "Impossible de modifier ce paramètre. Réessayez.",
  },
  health: {
    title: "État de santé",
    logs: "Journaux",
    logsLine: "Ce qu’Hermes et ce serveur ont noté en travaillant",
    hermesLogs: "Ce qu’Hermes a noté sur cet ordinateur",
    issues: "Problèmes de paramètres",
    issuesNone: "Sur cet ordinateur, Hermes ne trouve aucun problème dans les paramètres des Bots.",
    issuesCount_one: "{{count}} problème",
    issuesCount_many: "{{count}} de problèmes",
    issuesCount_other: "{{count}} problèmes",
    issuesFailed: "Impossible de lire les problèmes de paramètres.",
    codex:
      "Avec les modèles OpenAI, c’est Codex qui répond pour ce Bot, et non Hermes. Helpovi ne prend pas cela en charge : le Bot ne peut alors utiliser ni sa mémoire ni les outils de Helpovi.",
    codexLeave: "Utiliser Hermes",
    codexLeaveFor: "Utiliser Hermes pour {{name}}",
    codexLeft: "Dès son prochain message, {{name}} répondra avec Hermes",
    codexFailed: "Impossible de modifier ce paramètre. Réessayez.",
    error: "Erreur",
    warning: "Avertissement",
    audit: "Contrôle de sécurité",
    auditRun: "Vérifier maintenant",
    auditRunning: "Vérification des paquets dont Hermes a besoin…",
    auditNever: "Pas encore vérifié",
    auditClean_one: "Aucune vulnérabilité connue dans {{count}} paquet",
    auditClean_many: "Aucune vulnérabilité connue dans {{count}} de paquets",
    auditClean_other: "Aucune vulnérabilité connue dans {{count}} paquets",
    auditFound_one: "{{count}} vulnérabilité connue · paquets vérifiés : {{components}}",
    auditFound_many: "{{count}} de vulnérabilités connues · paquets vérifiés : {{components}}",
    auditFound_other: "{{count}} vulnérabilités connues · paquets vérifiés : {{components}}",
    auditAt: "Dernier contrôle : {{day}}, {{time}}",
    auditFailed: "Le contrôle n’est pas allé au bout. Réponse d’Hermes :",
    auditStartFailed: "Impossible de lancer le contrôle. Réessayez.",
    auditPrivacy:
      "Hermes vérifie les paquets qu’utilisent, sur cet ordinateur, Hermes lui-même, ses plugins et les connecteurs du Bot par défaut. Il n’envoie que les noms et les versions des paquets à OSV.dev, une base publique de vulnérabilités.",
    fixedIn: "Corrigée dans : {{versions}}",
    noFix: "Aucune version corrigée pour le moment",
    severity: {
      critical: "Critique",
      high: "Élevée",
      moderate: "Modérée",
      low: "Faible",
      unknown: "Non évaluée",
    },
  },
  problems: {
    what: {
      value: "Le paramètre « {{setting}} » a une valeur qu’Hermes ne peut pas utiliser : {{now}}.",
      hidden: "Le paramètre « {{setting}} » a une valeur qu’Hermes ne peut pas utiliser.",
      timezone:
        "Le fuseau horaire de ce Bot, « {{now}} », n’existe pas, son horloge et ses routines utilisent donc l’heure du serveur.",
      list: "Le paramètre « {{setting}} » contient une liste sous forme de texte, Hermes l’ignore donc : {{now}}",
      misplaced: "Le paramètre « {{setting}} » est à un endroit qu’Hermes ne lit pas.",
      twice: "Le paramètre « {{setting}} » figure deux fois, et Hermes n’en lit qu’un.",
      differs:
        "Le paramètre « {{setting}} » a deux valeurs différentes : {{next}}, utilisée par le modèle de ce Bot, et {{now}}, qu’Hermes ne lit pas.",
      servers: "La liste des serveurs de modèles que ce Bot peut utiliser contient une erreur.",
      backup:
        "Le modèle de secours de ce Bot est mal configuré, il pourrait ne pas prendre le relais quand le modèle principal échoue.",
      unreadable: "Impossible de lire les paramètres de ce Bot, il pourrait ne pas répondre.",
      other: "Quelque chose dans les paramètres de ce Bot ne va pas.",
    },
    repair: {
      usual: "Réparer remet la valeur d’Hermes : {{next}}.",
      cleared: "Réparer retire cette valeur, et Hermes continue sans.",
      timezone: "Réparer la retire, et le Bot garde le fuseau horaire du serveur.",
      list: "Réparer transforme le texte en la liste qu’il contient, qui compte dès lors : {{next}}",
      twice: "Réparer supprime celui qu’Hermes ne lit pas. Rien d’autre ne change.",
    },
    fix: "Réparer",
    fixFor: "Réparer ce paramètre du Bot {{name}}",
    fixed: "Paramètre réparé pour {{name}}",
    stays: "Hermes trouve toujours ce problème dans les paramètres du Bot {{name}}",
    fixFailed: "Impossible de le réparer. Réessayez.",
    undoFailed: "Impossible de rétablir l’ancienne valeur. Réessayez.",
    ask: "Laisser un Bot réparer",
    askFor: "Laisser un Bot réparer ce paramètre du Bot {{name}}",
    mainOut:
      "Impossible de solliciter le Bot principal {{bot}} pour le moment. Réparez la connexion du serveur à Hermes, puis réessayez.",
    details: "Détails",
    message:
      "Hermes trouve un problème dans les paramètres du Bot {{name}}. Répare-le, s’il te plaît : regarde d’abord le paramètre, modifie-le avec l’action sur les paramètres pour que je puisse l’annuler, puis vérifie que le problème a disparu. Si tu ne peux pas le modifier, ou si deux valeurs diffèrent et que tu ne sais pas laquelle est la bonne, ne change rien et dis-moi simplement quoi faire. Voici ce que dit Hermes :",
  },
  logs: {
    title: "Journaux",
    intro:
      "Les lignes les plus récentes, la dernière à la fin. Elles peuvent contenir ce qu’un Bot a lu ou écrit : elles ne sont donc visibles que par vous.",
    source: "Journal",
    bot: "Bot",
    level: "Niveau",
    search: "Rechercher",
    searchHint: "N’affiche que les lignes contenant ces mots.",
    refresh: "Actualiser",
    sources: {
      errors: "Erreurs",
      agent: "Travail des Bots",
      gateway: "Passerelle",
      mcp: "Connecteurs",
      update: "Mises à jour d’Hermes",
      server: "Serveur Helpovi",
    },
    levels: {
      all: "Tous",
      info: "Infos",
      warning: "Avertissements",
      error: "Erreurs",
    },
    lines: "Lignes du journal",
    empty: "Aucune ligne ne correspond.",
    noServerLog:
      "Ce serveur n’est pas installé ici comme service : son journal se trouve là où Helpovi a été lancé.",
    failed: "Impossible de lire le journal.",
  },
  server: {
    title: "Serveur",
    intro: "Comment fonctionne Hermes sur cet ordinateur.",
    status: "État",
    healthy: "Tout fonctionne",
    degraded: "À vérifier",
    hermes: "Hermes",
    plugin: "Plugin Helpovi",
    pluginOff: "Non activé",
    pluginStopped:
      "Les fonctions de l’espace de travail restent masquées tant que le plugin n’est pas activé. Dans la discussion, demandez à {{name}} d’activer le plugin helpovi dans Hermes.",
    background: "Messagerie et routines",
    running: "En marche",
    stopped: "À l’arrêt",
    backgroundStopped:
      "Les routines et les applis de messagerie sont en attente jusqu’au redémarrage. Dans la discussion, demandez à {{name}} de les relancer.",
    storage: "Stockage",
    storageOk: "En bon état",
    storageDegraded: "À vérifier",
    unknown: "Inconnu",
    apps: "Applis de messagerie",
    appsCount: "Connectées : {{connected}} sur {{configured}}",
    memory: "Mémoire vive",
    disk: "Disque",
    free: "{{free}} disponibles sur {{total}}",
    memoryElevated: "La mémoire vive commence à manquer. Les Bots risquent de ralentir.",
    memoryCritical:
      "La mémoire vive est presque pleine. Hermes risque de s’arrêter tant qu’elle n’est pas libérée.",
    diskElevated: "L’espace disque commence à manquer.",
    diskCritical:
      "Le disque est presque plein. Le nouveau travail risque de ne pas être enregistré tant que de l’espace n’est pas libéré.",
    data: "Où Hermes garde ses données",
    dataLine:
      "Hermes garde ici les discussions, la mémoire, les routines et le tableau des tâches de cet ordinateur.",
    update: "Mises à jour d’Hermes",
    checking: "Vérification…",
    upToDate: "À jour",
    updateAvailable: "Une nouvelle version d’Hermes est disponible",
    behind_one: "En retard de {{count}} modification",
    behind_many: "En retard de {{count}} de modifications",
    behind_other: "En retard de {{count}} modifications",
    updateUnknown: "Impossible de rechercher des mises à jour pour le moment.",
  },
  workspaces: {
    title: "Autres espaces de travail sur ce serveur",
    refresh: "Actualiser les espaces de travail",
    loadFailed: "Impossible de charger la liste des espaces de travail. Essayez de l’actualiser.",
    empty: "C’est le seul espace de travail sur ce serveur.",
    name: "Nom du nouvel espace de travail",
    hint: "Chaque espace de travail a ses propres comptes, Bots et fichiers.",
    invalid: "Saisissez un nom de 1 à 80 caractères.",
    create: "Créer un espace de travail",
    making:
      "Cela peut prendre environ une minute, puis il s’ouvre tout seul. Si vous quittez cette page, la préparation continue et vous pouvez ouvrir l’espace de travail depuis les Réglages.",
    steps: {
      hermes: "Sa propre place dans Hermes",
      plugin: "La connexion entre Hermes et Helpovi",
      start: "Sa base de données et le premier démarrage",
    },
    createFailed:
      "Impossible de confirmer la création de l’espace de travail. Vérifiez la liste avant de réessayer.",
    open: "Ouvrir",
    openNamed: "Ouvrir {{name}}",
    openFailed: "Impossible d’ouvrir cet espace de travail. Réessayez.",
    unavailable: "Indisponible. Actualisez la liste pour vérifier à nouveau.",
  },
  machines: {
    title: "Ordinateurs Hermes",
    primary: "Ce serveur",
    unnamed: "Ordinateur {{id}}",
    add: "Associer un autre ordinateur",
    empty: "Aucun ordinateur associé pour le moment.",
    refresh: "Actualiser les ordinateurs",
    loadFailed: "Impossible de charger les ordinateurs associés à cet espace de travail.",
    state: {
      online: "En ligne",
      pending: "Vérifications en attente",
      offline: "Hors ligne",
      paused: "En pause",
      unpaired: "À associer",
    },
    pending:
      "Aucun travail ne démarre tant que Helpovi n’a pas vérifié les règles de l’espace de travail, les budgets, les plugins et l’accès aux fichiers.",
    paused: "Reconnectez cet ordinateur pour qu’il accède de nouveau à l’espace de travail.",
    unpaired: "Créez un nouveau code d’association pour reconnecter cet ordinateur.",
    address: "Adresse de l’ordinateur",
    version: "Version d’Hermes",
    identity: "ID d’installation d’Hermes",
    seen: "Dernière connexion",
    never: "Jamais",
    capabilities: "Fonctions signalées",
    pluginFailed: "Impossible de vérifier le plugin Helpovi.",
    noModules: "Aucun module",
    roster: "Liste des Bots",
    busyInput: "Messages pendant qu’un Bot travaille",
    none: "Aucune",
    name: "Nom de l’ordinateur",
    invalid:
      "Saisissez de 1 à 64 caractères : lettres, chiffres, espaces, points, tirets bas, traits d’union et parenthèses.",
    create: "Obtenir un code d’association",
    pairHelp:
      "Ouvrez le programme d’installation de l’appli compagnon sur l’autre ordinateur. Saisissez l’adresse HTTPS de votre espace de travail et ce code à usage unique.",
    expires: "Ce code expire à {{time}} et disparaît quand vous fermez cette fenêtre.",
    expired: "Le code a expiré. Fermez cette fenêtre et demandez-en un nouveau.",
    pairFailed:
      "Impossible d’obtenir un code. Vérifiez la liste des ordinateurs avant de réessayer.",
    rename: "Renommer",
    save: "Enregistrer le nom",
    test: "Tester la connexion",
    testing: "Test de la connexion…",
    testOk: "L’ordinateur a répondu.",
    testFailed: "Aucune réponse. Vérifiez que l’appli compagnon fonctionne et réessayez.",
    disconnect: "Mettre la connexion en pause",
    reconnect: "Reconnecter",
    rotate: "Remplacer la clé d’association",
    recoveryId: "ID de l’ordinateur pour restaurer une sauvegarde",
    rotateWarning:
      "Créer un code désactive aussitôt la clé actuelle. Il faudra associer de nouveau cet ordinateur pour qu’il puisse se reconnecter.",
    revoke: "Révoquer l’accès",
    revokeWarning:
      "Cet ordinateur perdra définitivement l’accès à cet espace de travail. Cette action est irréversible. Les données de l’autre ordinateur y restent.",
    saving: "Enregistrement des modifications…",
    failed:
      "Impossible de confirmer la modification. Actualisez la liste des ordinateurs avant de réessayer.",
  },
  maintenanceRisk:
    "La maintenance peut aussi interrompre le travail sur d’autres ordinateurs : {{names}}. Reconnectez ceux qui sont hors ligne et coordonnez la mise à jour ou la réparation sur ceux qui partagent Hermes.",
  unknownMachine: "ordinateur non identifié",
  updates: {
    title: "Mises à jour de Helpovi",
    notSetUp:
      "Les mises à jour automatiques ne sont pas configurées dans cette version. Elle ne recherche pas toute seule les nouvelles versions.",
    neverChecked: "Pas encore vérifié",
    checked: "À jour. Dernière vérification : {{time}}.",
    checkedWaiting: "Dernière vérification : {{time}}",
    check: "Vérifier maintenant",
    checking: "Recherche de mises à jour…",
    checkFailed: "Impossible de rechercher les mises à jour. Réessayez.",
    loadFailed: "Impossible de charger les mises à jour de Helpovi.",
    problem: {
      unreachable:
        "La dernière vérification est restée sans réponse. Helpovi réessaiera d’ici une heure environ.",
      refused:
        "La dernière vérification a trouvé un élément que les créateurs de Helpovi n’ont pas signé. Il n’a pas été utilisé, et cette version continue de fonctionner.",
      tooNew:
        "Il existe une nouvelle version que celle-ci ne peut pas lire. Exécutez helpovi update sur le serveur ou installez la dernière appli de bureau.",
      older:
        "La dernière vérification a trouvé une version plus ancienne qu’une autre déjà vue. Elle n’a pas été utilisée.",
    },
    quiet: {
      unreached:
        "Helpovi ne parvient pas à joindre son adresse de mise à jour depuis deux semaines : il lui manque peut-être des mises à jour de sécurité. Vérifiez la connexion Internet du serveur.",
      old: "Helpovi n’a rien vu de nouveau depuis des mois. Si vous savez qu’il existe une version plus récente, ce serveur n’arrive peut-être pas à y accéder.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Mise à jour de sécurité urgente",
      security: "Mise à jour de sécurité",
      ordinary: "Nouvelle version",
    },
    when: "S’installe automatiquement à partir du {{from}}, dès que vos Bots ont fini leur travail en cours, et au plus tard le {{latest}}.",
    whenQuiet:
      "S’installe automatiquement à partir du {{from}}, dès que personne n’utilise Helpovi et que vos Bots ont fini leur travail en cours, et au plus tard le {{latest}}.",
    postponed:
      "Installation reportée au {{from}}. Elle se fera ensuite automatiquement, au plus tard le {{latest}}.",
    hold: {
      hermes:
        "Elle nécessite Hermes {{hermes}} ou une version plus récente. Mettez d’abord Hermes à jour ci-dessous. Une mise à jour d’Hermes est irréversible : Helpovi ne la lance donc pas tout seul.",
      shared:
        "Un autre Helpovi sur cet ordinateur utilise la même installation d’Hermes : cette version ne s’installe donc pas toute seule. Installez-la ici au moment qui vous convient.",
      off: "L’installation automatique est désactivée : cette version attend votre décision.",
      takenBack:
        "Cette version ne s’installe pas toute seule, car quelqu’un est revenu à la précédente.",
      failed: "L’installation a échoué plusieurs fois : Helpovi ne réessaie plus tout seul.",
    },
    way: {
      container:
        "Ce Helpovi fonctionne à partir d’une image Docker. Avant de le mettre à jour, faites une sauvegarde et téléchargez-la ou copiez-la vers un stockage S3. Mettez ensuite l’image à jour là où vous l’hébergez.",
      noService:
        "Ce serveur n’a pas de service en arrière-plan et ne peut donc pas redémarrer tout seul. Pour obtenir les nouvelles versions, exécutez helpovi update sur le serveur.",
      development:
        "Ceci est une copie de développement. Ses nouvelles versions arrivent avec son code.",
      workspace:
        "Le premier espace de travail de ce serveur gère les mises à jour pour tous les autres. Ouvrez ses paramètres pour les voir.",
    },
    backUpFirst: "Aller aux Sauvegardes",
    notes: "Ce qui change",
    install: "Installer maintenant",
    postpone: "Reporter d’un jour",
    installHint:
      "Helpovi est indisponible une minute ou deux pendant l’installation. Vos Bots continuent de travailler.",
    failedAction: "L’action n’a pas abouti. La page affiche maintenant l’état actuel.",
    running: {
      starting: "Installation de Helpovi {{version}}. Préparation…",
      downloading: "Installation de Helpovi {{version}}. Téléchargement…",
      checking: "Installation de Helpovi {{version}}. Vérification du téléchargement…",
      installing:
        "Installation de Helpovi {{version}}. Helpovi va être indisponible une minute ou deux…",
    },
    lastDone: "Helpovi {{version}} a été installé le {{time}}.",
    lastFailed: "L’installation de Helpovi {{version}} a échoué le {{time}}. {{why}}",
    why: {
      busy: "Une sauvegarde ou une autre modification était en cours. Helpovi va réessayer.",
      download: "Le téléchargement n’est pas allé au bout.",
      refused: "Le fichier téléchargé n’était pas la version signée : il n’a pas été utilisé.",
      hermes: "La version d’Hermes est trop ancienne.",
      update: "La version précédente fonctionne toujours.",
      interrupted: "Elle a été interrompue, et la version précédente fonctionne toujours.",
    },
    automatic: "Installer automatiquement les mises à jour",
    automaticHint:
      "Helpovi prépare les nouvelles versions en arrière-plan et change de version quand personne ne l’utilise. Vous recevez un message avant et après une mise à jour de sécurité.",
    automaticFailed: "Impossible de modifier ce paramètre. Réessayez.",
    tell: {
      willTitle: "Helpovi {{version}} corrige un problème de sécurité",
      willBody:
        "Cette version s’installe automatiquement à partir du {{from}}, dès que vos Bots ont fini leur travail en cours, et au plus tard le {{latest}}. Vous pouvez la reporter dans Paramètres > Serveur.\n\n{{notes}}",
      newTitle: "Helpovi {{version}} est sorti",
      newBody:
        "Installez cette version dans Paramètres > Serveur quand cela vous convient.\n\n{{notes}}",
      needsTitle: "Helpovi {{version}} corrige un problème de sécurité et a besoin de vous",
      needs: {
        hermes:
          "Cette version nécessite Hermes {{hermes}} ou une version plus récente. Une mise à jour d’Hermes est irréversible : mettez d’abord Hermes à jour dans Paramètres > Serveur, puis installez-y Helpovi.",
        shared:
          "Un autre Helpovi sur cet ordinateur utilise la même installation d’Hermes : cette version ne s’installe donc pas toute seule. Installez-la dans Paramètres > Serveur au moment qui vous convient.",
        off: "L’installation automatique est désactivée. Installez cette version dans Paramètres > Serveur.",
        container:
          "Ce Helpovi fonctionne à partir d’une image Docker. Faites d’abord une sauvegarde dans Paramètres, Sauvegardes, et téléchargez-la. Mettez ensuite l’image à jour là où vous l’hébergez.",
        noService: "Pour installer cette version, exécutez helpovi update sur le serveur.",
      },
      doneTitle: "Helpovi {{version}} est installé",
      doneBody: "La version {{from}} a été remplacée. Tout fonctionne à nouveau.",
      failedTitle: "Impossible d’installer Helpovi {{version}}",
      failedBody:
        "La version {{from}} fonctionne toujours, et Helpovi ne réessaiera pas tout seul. Paramètres > Serveur indique ce qui s’est passé.",
      failedAgain:
        "La version {{from}} fonctionne toujours. Helpovi va réessayer tout seul. Paramètres > Serveur indique ce qui s’est passé.",
      quietTitle: "Il manque peut-être des mises à jour à Helpovi",
      quietBody:
        "Ce serveur n’a pas vu de nouvelle annonce de mise à jour depuis longtemps. Paramètres > Serveur indique pourquoi.",
    },
  },
  hermesCheck: {
    works: "Vérifié : un message et une routine fonctionnent",
    chats: "Vérifié : une routine fonctionne, pas un message",
    routines: "Vérifié : un message fonctionne, pas une routine",
    chatsAndRoutines: "Vérifié : ni message ni routine ne fonctionnent",
    waiting: "Un message et une routine seront bientôt essayés",
    running: "Essai d’un message et d’une routine…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}, vérifié : {{when}}",
    messageSaid: "Réponse d’Hermes au sujet du message : {{reason}}",
    routineSaid: "Réponse d’Hermes au sujet de la routine : {{reason}}",
    next: "Le travail que cela bloque attend. Dans Pour vous, vous pouvez relancer la vérification.",
    cost: "Après chaque mise à jour d’Hermes, votre Bot principal reçoit un court message et exécute une routine qui n’envoie rien. Chacun coûte une petite réponse.",
  },
  hermesUpdate: {
    start: "Mettre à jour",
    startUntested: "Mettre à jour quand même",
    untested:
      "Hermes {{version}} est sorti, mais n’a pas encore été testé avec cette version de Helpovi",
    untestedAny:
      "Une nouvelle version d’Hermes est sortie, mais n’a pas encore été testée avec cette version de Helpovi",
    untestedHint:
      "Une mise à jour de Helpovi apportera la version testée. Si vous mettez Hermes à jour maintenant, certaines parties de Helpovi risquent de ne plus fonctionner, et Helpovi ne pourra pas revenir à l’ancienne version d’Hermes.",
    ahead: "Hermes {{version}} est plus récent que les versions testées avec ce Helpovi",
    aheadFine:
      "Tout ce que Helpovi appelle est toujours là. Un changement dans le comportement d’Hermes ne se verrait pas ici.",
    aheadUnknown: "Helpovi n’a pas pu vérifier que tout ce qu’il appelle est toujours là.",
    aheadAffected:
      "Tant que Helpovi n’est pas mis à jour, ces parties risquent de ne pas fonctionner : {{parts}}. Hermes ne propose plus une fonction dont elles se servent.",
    part: {
      connection: "la connexion à Hermes",
      plugin: "le plugin Helpovi dans Hermes",
      chat: "les discussions",
      bots: "les Bots",
      groups: "les groupes",
      models: "les modèles et les comptes",
      connections: "les connecteurs",
      passwords: "les mots de passe et les clés",
      abilities: "les capacités",
      tasks: "les tâches",
      routines: "les routines",
      memory: "la mémoire",
      files: "les fichiers",
      messaging: "les applis de messagerie",
      computer: "l’ordinateur des Bots",
      voice: "la voix",
      apps: "les applis",
      settings: "les paramètres du serveur",
    },
    starting: "Lancement de la mise à jour…",
    waiting:
      "En attente de la fin du travail en cours : {{names}}. Hermes ne change rien d’ici là.",
    waitingAnyone: "En attente de la fin du travail en cours. Hermes ne change rien d’ici là.",
    waitLeft_one:
      "Si le travail dure encore plus de {{count}} minute, la mise à jour s’arrête sans rien changer.",
    waitLeft_many:
      "Si le travail dure encore plus de {{count}} de minutes, la mise à jour s’arrête sans rien changer.",
    waitLeft_other:
      "Si le travail dure encore plus de {{count}} minutes, la mise à jour s’arrête sans rien changer.",
    stopWork: "Arrêter leur travail et mettre à jour",
    cancel: "Annuler la mise à jour",
    cancelling: "Annulation de la mise à jour…",
    updating: "Mise à jour d’Hermes…",
    fitting: "Hermes est à jour. Helpovi se prépare à l’utiliser…",
    steps: "Étapes d’Hermes",
    passed: "Ce choix n’est plus possible.",
    restarting: "Le nouvel Hermes est installé. Helpovi redémarre pour l’utiliser…",
    restartingVersion: "Hermes {{version}} est installé. Helpovi redémarre pour l’utiliser…",
    done: "Le nouvel Hermes est prêt, et vos Bots sont de nouveau joignables.",
    doneVersion: "Hermes {{version}} est prêt, et vos Bots sont de nouveau joignables.",
    note: "Hermes vous laisse une chose à faire :",
    notReached:
      "Hermes est à jour, mais encore injoignable. Réparez la connexion pour le retrouver.",
    failed:
      "La mise à jour n’est pas allée au bout. Si un Bot ne répond pas, réparez la connexion.",
    refused: "Hermes n’a pas lancé la mise à jour.",
    lost: "Helpovi a perdu le fil de la mise à jour. Revérifiez dans un instant, et réparez la connexion si un Bot ne répond pas.",
    cancelled: "Mise à jour annulée. Rien n’a changé.",
    notInstalled:
      "Ce serveur ne vient pas d’une installation que Helpovi peut mettre à jour. Hermes se met donc à jour là où il a été installé.",
    elsewhere:
      "Cette installation d’Hermes se met à jour avec ce qui l’héberge, par exemple son image de conteneur, et non depuis cette page.",
    hermesSays: "Réponse d’Hermes",
  },
  whatsNew: {
    title: "Nouveautés",
    heading: "Nouveautés de Helpovi {{version}}",
    intro: "Helpovi a été mis à jour. Voici ce qui change.",
    row: "Nouveautés",
    rowHint: "Ce qu’apporte cette version de Helpovi",
    done: "Compris",
    open: "Ouvrir",
    notes: {
      restingFaces: {
        title: "Moins de travail pour votre téléphone",
        body: "Le visage d’un Bot se repose maintenant quand rien ne se passe : l’appli du téléphone travaille moins quand une discussion est ouverte.",
      },
      appLockTime: {
        title: "Choisissez quand l’appli du téléphone se verrouille",
        body: "Avec le verrouillage activé, un bref coup d’œil à une autre appli ne vous demande plus qui vous êtes. Vous choisissez combien de temps vous pouvez vous absenter.",
      },
      accessAtHome: {
        title: "L’accès à distance se change plus sûrement",
        body: "Il ne se change plus que sur l’ordinateur où Helpovi fonctionne. Ainsi, personne ne coupe son propre téléphone par erreur.",
      },
      quietUpdates: {
        title: "Les mises à jour s’installent toutes seules",
        body: "Les nouvelles versions s’installent désormais quand personne n’utilise Helpovi et qu’aucun Bot ne travaille, sans rien à faire. Un propriétaire peut désactiver ce fonctionnement.",
      },
      worksLocally: {
        title: "Aucune interruption sur l’ordinateur de Helpovi",
        body: "Sur cet ordinateur, l’appli de bureau n’a plus besoin de la connexion extérieure. Dans un navigateur, Helpovi propose d’ouvrir la même page sans elle, en un clic.",
      },
      everyDevice: {
        title: "Les notifications arrivent sur tous vos appareils",
        body: "Votre téléphone, vos navigateurs et l’appli de bureau reçoivent désormais les mêmes nouvelles en même temps, et une notification qui n’a pas pu être remise est renvoyée.",
      },
      findSettings: {
        title: "Trouvez n’importe quel paramètre",
        body: "Les paramètres sont répartis en trois groupes, et la recherche au-dessus ouvre celui que vous cherchez, exactement à sa place.",
      },
      keptForms: {
        title: "Ce que vous avez commencé à écrire reste là",
        body: "Fermez une nouvelle tâche, une routine ou un commentaire en cours de route : vous les retrouvez à votre retour, tant que l’appli reste ouverte.",
      },
      openSource: {
        title: "Helpovi est open source",
        body: "Sa licence est désormais Apache 2.0 : vous pouvez l’utiliser, le modifier et le partager, y compris pour votre activité professionnelle.",
      },
      remoteBack: {
        title: "L’accès à distance revient tout seul",
        body: "Si la connexion qui ouvre Helpovi depuis un autre endroit s’arrête, elle redémarre toute seule. La réparation la rétablit aussi.",
      },
      assistantsDoAll: {
        title: "Votre assistant IA peut faire tout ce que vous pouvez faire",
        body: "ChatGPT, Claude et les autres assistants que vous connectez savent maintenant comment on travaille ici et peuvent faire tout ce que vous pouvez faire, y compris avec les fichiers et les paramètres.",
      },
      loginsFile: {
        title: "Ajoutez beaucoup d’identifiants d’un coup",
        body: "Exportez vos mots de passe depuis votre navigateur et choisissez le fichier sur la page Mots de passe d’un Bot. Vous décidez quels identifiants le Bot reçoit.",
      },
      fasterChat: {
        title: "Allez plus vite dans la discussion",
        body: "Répondez à la question d’un Bot par son numéro, retrouvez vos messages précédents avec la flèche vers le haut et écrivez « arrête » pour mettre fin à une réponse.",
      },
      lastDay: {
        title: "Les routines peuvent s’arrêter toutes seules",
        body: "Donnez un dernier jour à une routine, et elle s’arrête après.",
      },
      safeReturn: {
        title: "Les anciennes sauvegardes fonctionnent, et revenir en arrière est plus sûr",
        body: "Helpovi restaure maintenant les sauvegardes faites par une version antérieure, et revenir à la version précédente peut aussi rétablir vos données enregistrées.",
      },
      updateReady: {
        title: "Les mises à jour se préparent en arrière-plan",
        body: "Dès la prochaine mise à jour, Helpovi télécharge et vérifie la nouvelle version avant que vous l’installiez. Vous attendez donc moins.",
      },
      ownModel: {
        title: "Votre Bot principal garde son propre modèle",
        body: "Quand vous choisissez un modèle pour votre Bot principal, il le garde, même si vous changez le modèle par défaut des autres Bots.",
      },
      saferConnections: {
        title: "Une faille de sécurité est corrigée",
        body: "Quelqu’un sur Internet aurait pu empêcher Helpovi de fonctionner. Cette version corrige cette faille, et vous n’avez rien à faire.",
      },
      oneYes: {
        title: "Un seul oui pour tout le travail",
        body: "Avec l’accès total pour l’espace de travail, les Bots envoient des messages, modifient des enregistrements et achètent dans votre plafond sans redemander. Vous l’accordez une fois dans Règles d’autonomie.",
      },
      findsAndSettles: {
        title: "Votre Bot principal s’occupe de ce qu’il trouve",
        body: "Avec l’accès total, il parcourt vos comptes connectés trois fois par jour, règle ce qui doit l’être et vous le dit dans votre discussion.",
      },
      untilDone: {
        title: "Les Bots continuent jusqu’au bout",
        body: "Pour un travail en plusieurs étapes, un Bot continue sans qu’on le demande jusqu’à ce que tout soit fini. Plus besoin d’écrire « continue ».",
      },
      wholeLists: {
        title: "De longues listes en une fois",
        body: "Un Bot peut répondre, modifier ou rédiger pour chaque ligne d’une longue liste, sans traiter deux fois la même.",
      },
      outsideAssistants: {
        title: "Utilisez Helpovi depuis ChatGPT ou Claude",
        body: "Connectez un assistant IA que vous utilisez déjà. Il travaille ici avec vos droits, et vous pouvez le déconnecter à tout moment.",
      },
      freshChat: {
        title: "Repartir de zéro dans une discussion",
        body: "Écrivez /new pour laisser de côté les anciens messages. Vous pouvez toujours les lire, et le Bot garde sa mémoire, ses règles et ses compétences.",
      },
      workspaceComputers: {
        title: "Les Bots travaillent uniquement sur les ordinateurs de l’espace de travail",
        body: "Ils utilisent pleinement les ordinateurs sur lesquels Helpovi fonctionne et ne travaillent jamais sur votre propre téléphone ou ordinateur. Vous vous en servez pour écrire et voir les résultats.",
      },
      mainBotEquips: {
        title: "Votre Bot principal équipe les autres Bots",
        body: "Il leur donne les outils et les autorisations dont leur travail a besoin sans vous demander, puis vous prévient. Pour décider vous-même, baissez le niveau du Bot principal sur sa page.",
      },
      botPlugins: {
        title: "Trouvez des plugins pour vos Bots",
        body: "Parcourez les nouveaux outils sur une seule page et donnez-les à tous les Bots ou seulement à ceux que vous choisissez.",
      },
      routineSkill: {
        title: "Les routines suivent des étapes écrites",
        body: "Un Bot peut écrire comment un travail répété se fait et se vérifie. Chaque exécution suit ce texte, et le résultat est vérifié d’après lui.",
      },
      workAsApp: {
        title: "Une appli pour le travail qui dure",
        body: "Pour des commandes, des produits ou des clients suivis pendant des semaines, un Bot peut créer une appli qui garde l’historique. Au début, vous seul la voyez.",
      },
      betterWay: {
        title: "Les Bots remarquent quand ils tournent en rond",
        body: "Au cours d’un long travail, un Bot s’arrête pour se demander s’il existe une meilleure façon de faire.",
      },
      shorterRules: {
        title: "Des règles qui restent courtes",
        body: "Quand la mémoire est activée, le Bot de la mémoire reformule la nuit les règles partagées en moins de mots. L’historique des modifications garde chaque ancien texte.",
      },
      newName: {
        title: "Novogent devient Helpovi",
        body: "Seul le nom change. Vos Bots, discussions, fichiers et paramètres sont les mêmes. Sur un téléphone, installez l’appli Helpovi et reconnectez-vous.",
      },
      botsAfterRestart: {
        title: "Les Bots reviennent après un redémarrage",
        body: "Un redémarrage ou une mise à jour du système pouvait rendre tous les Bots injoignables. Vos Bots restent désormais connectés.",
      },
      nextStep: {
        title: "Un objectif en retard reçoit sa prochaine étape",
        body: "Le Bot responsable de l’objectif cherche le travail qui le fait avancer, ou vous le demande. Vous pouvez reprendre un objectif à tout moment.",
      },
      secondLook: {
        title: "Le travail important est relu",
        body: "Un autre Bot vérifie les chiffres sur lesquels on s’appuie et les e-mails qui quittent l’entreprise avant que la tâche soit terminée. Vous pouvez retirer cette vérification d’une tâche.",
      },
      leftToBot: {
        title: "Ne répondez plus à la même question",
        body: "Après cinq oui francs à un même type de question, Pour vous propose de la laisser au Bot pendant 90 jours.",
      },
      undoInChat: {
        title: "Annuler une modification de fichier dans la discussion",
        body: "Le bouton Annuler est désormais à côté de la réponse qui a modifié un fichier ou une page.",
      },
      asksLess: {
        title: "Voyez si les Bots vous sollicitent moins",
        body: "Semaine après semaine, voyez combien de questions un Bot a posées et quelle part de son travail a été renvoyée.",
      },
      phoneCatchesUp: {
        title: "L’appli mobile en fait plus",
        body: "Depuis votre téléphone, planifiez des cartes, lancez des routines sur des événements, gérez les personnes, les e-mails et la mémoire et commentez des fichiers.",
      },
      ownersRead: {
        title: "Les propriétaires peuvent lire toutes les discussions",
        body: "Un propriétaire peut ouvrir ce que les personnes écrivent avec les Bots et dans les groupes, en lecture seule. Les membres ne voient toujours que leurs discussions et celles partagées avec eux.",
      },
      quietTopics: {
        title: "Les sujets calmes se rangent tout seuls",
        body: "Un sujet où personne n’a écrit depuis 30 jours va dans les archives. Les sujets épinglés et ceux avec un travail en cours restent. Écrivez dans un sujet archivé et il revient.",
      },
      botMail: {
        title: "Transférer des e-mails à un Bot",
        body: "Un propriétaire connecte une boîte mail à un Bot sur la page du Bot. Transférez-lui ensuite ce sur quoi il doit travailler. Confirmez une fois les adresses depuis lesquelles vous écrivez.",
      },
      meetingNotes: {
        title: "Laisser un Bot prendre les notes d’un appel",
        body: "Envoyez un Bot à un appel Google Meet depuis sa page. Ensuite, lisez le résumé et les décisions, et mettez des tâches sur le tableau.",
      },
      fileVersions: {
        title: "Revenir à un fichier antérieur",
        body: "Quand un Bot remet de nouveau un fichier, les versions précédentes restent. Ouvrez le fichier pour les comparer ou en rétablir une.",
      },
      mailStyle: {
        title: "Les Bots peuvent écrire des e-mails comme vous",
        body: "Choisissez des e-mails que vous avez envoyés, et vos Bots apprennent comment vous saluez, répondez et concluez. Vous décidez ce qu’ils en gardent.",
      },
      nameThings: {
        title: "Désigner un sujet, une tâche ou un fichier avec @",
        body: "Tapez @ dans la discussion d’un Bot et choisissez ce que vous voulez dire. Le Bot lit alors exactement cet élément.",
      },
      decideAlone: {
        title: "Choisissez jusqu’où les Bots décident seuls",
        body: "Réglez Guidé, Standard ou Indépendant pour toute l’entreprise, une équipe ou un Bot. Les messages qu’un Bot guidé adresse à l’extérieur vous attendent en brouillons.",
      },
      sendsOutside: {
        title: "Les Bots envoient désormais à l’extérieur",
        body: "Quand une personne de l’entreprise est derrière le travail, le message d’un Bot part et est consigné dans Décisions. Un travail lancé par un message venu de l’extérieur attend toujours en brouillon. Un propriétaire peut retenir tous les messages dans les règles d’autonomie.",
      },
      peopleRights: {
        title: "Donnez à chacun exactement ce qu’il lui faut",
        body: "Les propriétaires accèdent à tous les Bots. Un membre peut recevoir, séparément, le droit de créer des Bots, d’utiliser le dossier de travail, de fixer des budgets ou d’inviter des personnes.",
      },
      freshData: {
        title: "Les données anciennes ne passent plus inaperçues",
        body: "Listez les données dont dépend votre entreprise, le Bot qui les tient à jour et l’âge qu’elles peuvent atteindre. Quand elles deviennent trop anciennes, ce Bot reçoit une tâche pour les actualiser.",
      },
      routineChecked: {
        title: "Un Bot peut vérifier les résultats d’une routine",
        body: "Choisissez un Bot qui lit chaque résultat d’une routine et demande des corrections. Après deux corrections, une personne décide. Une routine qui échoue est confiée au Bot au-dessus.",
      },
      signInCode: {
        title: "Un code après votre mot de passe",
        body: "Ajoutez une appli d’authentification dans Connexion et sécurité. La connexion avec votre mot de passe demande ensuite aussi son code.",
      },
      ownLayout: {
        title: "Organisez la discussion à votre façon",
        body: "Masquez les deux barres latérales, épinglez des discussions en haut de la liste et choisissez la largeur des messages. Vos autres appareils suivent.",
      },
      menuBarPanel: {
        title: "Vos Bots dans la barre des menus du Mac",
        body: "L’icône de l’appli de bureau dans la barre des menus ouvre un panneau avec vos espaces de travail, leurs Bots et une discussion rapide.",
      },
      makingBot: {
        title: "Suivez la préparation d’un nouveau Bot",
        body: "Pendant qu’Hermes configure un nouveau Bot, sa page affiche chaque étape une fois terminée. Vous pouvez partir : le Bot sera créé quand même.",
      },
      languageLook: {
        title: "Votre langue et votre apparence dès le départ",
        body: "Chaque nouvelle personne choisit d’abord la langue et l’apparence sur son appareil. La langue proposée est celle de l’appareil, sinon l’anglais.",
      },
      securityUpdates: {
        title: "Les mises à jour de sécurité s’installent toutes seules",
        body: "Helpovi installe désormais lui-même ses mises à jour de sécurité et prévient le propriétaire. Là où c’est impossible, par exemple avec Docker, un message lui indique quoi faire. Le propriétaire peut désactiver l’installation automatique dans Paramètres > Serveur.",
      },
      botsCall: {
        title: "Les Bots peuvent vous appeler",
        body: "Un Bot peut vous appeler dans Helpovi si vous le lui avez demandé ou pour quelque chose d’important. Vous choisissez quels Bots peuvent le faire, et quand.",
      },
      setupInChat: {
        title: "Configurez Helpovi en discutant avec un Bot",
        body: "Dans la discussion, le Bot principal guide le propriétaire à chaque étape de la configuration. Dès qu’il a son accord, le Bot se charge de presque tout.",
      },
      designedCards: {
        title: "Des cartes plus belles dans les réponses",
        body: "Ce qu’un Bot dessine dans une réponse s’affiche désormais sur une carte aux marges confortables, avec ses propres polices et icônes. Les Bots partent de quinze cartes toutes prêtes et sont avertis quand un texte est difficile à lire ou déborde.",
      },
      cardsEverywhere: {
        title: "Des cartes qui n’attendent rien de l’extérieur",
        body: "Une carte dessinée par un Bot n’attend plus de polices ni de styles venus d’un autre site. Elle s’affiche aussi quand vous ouvrez Helpovi à une adresse sans https.",
      },
      repliesStay: {
        title: "Les réponses restent en place",
        body: "Une réponse, ou une page que vous en avez ouverte en plein écran, ne se ferme plus et ne disparaît plus un instant quand le Bot enchaîne avec la réponse suivante.",
      },
      onAMac: {
        title: "Testé sur Mac",
        body: "Helpovi a maintenant fonctionné sur un Mac à puce Apple : l’appli de bureau, le serveur en arrière-plan, ses mises à jour et Cloudflare Tunnel.",
      },
      pullToRefresh: {
        title: "Tirer pour actualiser sur téléphone",
        body: "Dans l’appli ajoutée à l’écran d’accueil d’un téléphone, tirez vers le bas depuis le haut d’une page pour la recharger dans sa dernière version.",
      },
      pagesAfterUpdate: {
        title: "Les pages s’ouvrent après une mise à jour",
        body: "Une page restée ouverte pendant une mise à jour charge toute seule la nouvelle version, au lieu de s’arrêter sur une erreur.",
      },
      memoryCap: {
        title: "La mémoire fonctionne avec plus de modèles",
        body: "La mémoire demande maintenant sa réponse à chaque modèle comme il l’attend. Des modèles comme DeepSeek peuvent ainsi tirer des conversations ce qu’il faut retenir.",
      },
      notePlaces: {
        title: "Chaque notification ouvre le bon endroit",
        body: "La réponse d’un Bot ouvre sa discussion à cette réponse, y compris dans l’appli ajoutée à l’écran d’accueil d’un téléphone. Une demande de prendre la main sur un ordinateur ouvre cette demande.",
      },
      memoryFormat: {
        title: "La mémoire apprend avec plus de modèles",
        body: "Un modèle de mémoire qui refuse le format de réponse demandé répond désormais sans lui. La mémoire garde ainsi ce que les conversations lui apprennent.",
      },
      liveChat: {
        title: "Des réponses à suivre en direct",
        body: "Une réponse s’affiche à mesure que le Bot l’écrit, sur téléphone aussi. Un message modifié apparaît aussitôt, et le texte des étapes d’un Bot peut être copié.",
      },
      pauseAll: {
        title: "Tout mettre en pause",
        body: "Un seul bouton retient tous les Bots : les routines et les nouvelles demandes attendent que quelqu’un les relance, et le travail en cours se termine.",
      },
      forYou: {
        title: "Pour vous, sous forme de liste",
        body: "Ce qui vous attend tient dans une seule liste, le plus récent en haut. Chaque élément s’ouvre à côté : vous y répondez et pouvez annuler.",
      },
      views: {
        title: "Des vues pour les données d’un Bot",
        body: "Les Bots peuvent réutiliser une vue enregistrée pour présenter des résultats dans leurs réponses. Ouvrez Vues pour voir ou supprimer celles de votre espace de travail.",
      },
      calls: {
        title: "Des appels qui vous écoutent en direct",
        body: "Pendant un appel, le Bot vous entend à mesure que vous parlez, répond dans votre langue et commence à parler avant même que tout le son soit prêt.",
      },
      planBudget: {
        title: "Ce qu’il reste d’un forfait",
        body: "Pour un Bot lié à un forfait, la page Budget affiche ce qu’il en reste.",
      },
      restoreBackup: {
        title: "Restaurer une sauvegarde dans l’appli",
        body: "Depuis la page Sauvegardes, vous ou un Bot pouvez restaurer l’espace de travail à partir d’une sauvegarde.",
      },
      usageHistory: {
        title: "Historique d’utilisation",
        body: "Ce que les Bots ont coûté et les tokens qu’ils ont utilisés, par service, modèle et Bot, sur 7, 30 ou 90 jours.",
      },
      pageLinks: {
        title: "Des liens vers la bonne page",
        body: "Quand un Bot vous indique un paramètre, son lien ouvre la page dans l’appli. Seul dans un message, il s’affiche comme une carte.",
      },
      reviews: {
        title: "Examinez les options d’un Bot une par une",
        body: "Approuvez chaque option qu’un Bot vous soumet, demandez un changement avec une note ou passez-la, puis envoyez le tout.",
      },
      tasksLine: {
        title: "Les tâches en cours au-dessus de la discussion",
        body: "Une ligne au-dessus du champ de message liste ce qu’il reste à faire au Bot. Chaque tâche s’ouvre de là.",
      },
      learning: {
        title: "Choisissez comment un Bot apprend",
        body: "Sur la page de mémoire d’un Bot, laissez-le ou non apprendre de lui-même, ou faites-lui demander votre accord avant de retenir quelque chose.",
      },
      filePanel: {
        title: "Les fichiers s’ouvrent à côté de la discussion",
        body: "Un fichier remis par un Bot s’ouvre dans le panneau latéral : vous le lisez sans quitter la conversation.",
      },
    },
  },
  about: {
    title: "À propos",
    versionRow: "Version",
    hermes: "Hermes",
    connection: "Connexion",
    connected: "Connecté",
    notConnected: "Non connecté",
    chats: "Où se trouvent vos discussions",
    chatsLine: "Dans Hermes, sur ce serveur.",
    license: "Licence",
    licenseLine:
      "Apache License 2.0. Helpovi est gratuit et open source, y compris pour les entreprises.",
    diagnostics: "Télécharger un fichier de diagnostic",
    diagnosticsPreparing: "Préparation…",
    diagnosticsFooter:
      "Versions et paramètres pour l’assistance. Les clés y figurent seulement comme définies ou non, sans aucun message, souvenir ni fichier. Rien n’est envoyé nulle part.",
    diagnosticsFailed: "Impossible de préparer le fichier de diagnostic. Réessayez.",
  },
};
