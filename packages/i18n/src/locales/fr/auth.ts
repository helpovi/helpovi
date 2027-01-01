import type { Translated } from "../../translation";

export const auth: Translated = {
  signIn: "Se connecter",
  signOut: "Se déconnecter",
  welcomeBack: "Bon retour",
  signInHint:
    "Première visite ? Demandez un lien d’invitation à un propriétaire de l’espace de travail.",
  ownerTitle: "Configurer Helpovi",
  ownerIntro:
    "Vous êtes la première personne ici. Vous pouvez gérer cet espace de travail et inviter d’autres personnes.",
  dataMissing:
    "Si cette installation de Helpovi avait déjà une entreprise, arrêtez-vous ici : ses données ne sont pas connectées à ce serveur.",
  dataMissingCheck:
    "Ne créez alors pas de compte ici. Reconnectez à /opt/data le volume ou le dossier qui contenait l’entreprise, puis redémarrez Helpovi. L’entreprise revient telle qu’elle était. S’il s’agit d’une nouvelle installation de Helpovi, continuez ci-dessous.",
  dataLost:
    "Ce serveur ne conserve pas ses données. Tout son contenu est perdu quand le serveur est mis à jour ou remplacé. Connectez un volume nommé ou un dossier à /opt/data avant de créer le compte.",
  ownerCode: "Code de configuration",
  ownerCodeHint:
    "Le code affiché à la fin de l’installation, ou HELPOVI_OWNER_CODE dans un conteneur.",
  ownerCodeMissing: "Saisissez le code de configuration",
  invitedTitle: "Vous avez reçu une invitation",
  invitedIntro:
    "Créez un compte pour travailler avec les Bots de cet espace de travail. Ses propriétaires peuvent lire ce que vous leur écrivez.",
  createAccount: "Créer un compte",
  toSignIn: "Aller à la page de connexion",
  unreachable: "Helpovi est injoignable pour le moment.",
  name: "Nom",
  email: "Adresse e-mail",
  password: "Mot de passe",
  submitting: "Un instant…",
  invalidEmail: "Saisissez une adresse e-mail valide",
  shortName: "Saisissez au moins 2 caractères",
  shortPassword: "Saisissez au moins 8 caractères",
  signInWithPasskey: "Se connecter avec une clé d’accès",
  signInWithPassword: "Se connecter avec un mot de passe",
  orPassword: "Ou avec votre adresse e-mail et votre mot de passe",
  passkeyWaiting: "En attente de votre clé d’accès…",
  createAccountWithPasskey: "Créer un compte avec une clé d’accès",
  createAccountWithPassword: "Créer un compte avec un mot de passe",
  usePasswordInstead: "Utiliser plutôt un mot de passe",
  usePasskeyInstead: "Utiliser plutôt une clé d’accès",
  code: {
    title: "Saisissez votre code",
    body: "Ouvrez votre appli d’authentification et saisissez les six chiffres affichés pour cet espace de travail.",
    label: "Code à six chiffres",
    backupTitle: "Saisissez un code de secours",
    backupBody:
      "Utilisez l’un des codes enregistrés quand vous avez activé l’appli. Chacun ne sert qu’une fois.",
    backupLabel: "Code de secours",
    useBackup: "Utiliser un code de secours",
    useApp: "Utiliser l’appli d’authentification",
    trust: "Ne pas demander de code sur cet appareil pendant 30 jours",
    submit: "Continuer",
    checking: "Vérification…",
  },
  passkeyNotHere:
    "Les clés d’accès ne fonctionnent pas à cette adresse : ce compte utilise donc un mot de passe.",
};
