import type { Translated } from "../../translation";

export const errors: Translated = {
  signUpClosed:
    "Il faut une invitation pour créer un compte. Demandez un lien à un propriétaire de l’espace de travail.",
  invitationInvalid:
    "Ce lien d’invitation ne fonctionne pas. Vérifiez que vous l’avez copié en entier, ou demandez-en un nouveau.",
  invitationExpired: "Cette invitation a expiré. Demandez un nouveau lien.",
  invitationUsed: "Cette invitation a déjà servi. Demandez un nouveau lien.",
  invitationRevoked: "Cette invitation a été annulée. Demandez un nouveau lien.",
  ownerCodeInvalid:
    "Code de configuration incorrect. Utilisez celui qui s’affiche à la fin de l’installation.",
  invitationNotPending: "Cette invitation ne peut plus être annulée.",
  accountClosed: "Un propriétaire a fermé ce compte. Demandez-lui de le rouvrir.",
  wrongCredentials: "Adresse e-mail ou mot de passe incorrect.",
  emailTaken: "Un compte existe déjà avec cette adresse e-mail. Connectez-vous.",
  passwordTooShort: "Ce mot de passe est trop court.",
  passwordTooLong: "Ce mot de passe est trop long.",
  wrongPassword: "Mot de passe incorrect.",
  passwordAlreadySet: "Ce compte a déjà un mot de passe. Rechargez la page pour le modifier.",
  passkeyCancelled: "La demande de clé d’accès a été fermée. Réessayez quand vous voulez.",
  passkeyWrongAddress:
    "Les clés d’accès fonctionnent à l’adresse principale de cet espace de travail. Ouvrez-y Helpovi ou utilisez votre mot de passe.",
  passkeyExists: "Cet appareil a déjà une clé d’accès pour ce compte.",
  passkeyNotRecognized:
    "Cette clé d’accès n’est plus enregistrée ici. Connectez-vous avec votre mot de passe, puis ajoutez-en une nouvelle.",
  passkeyUnsupported:
    "Cet appareil ne peut pas enregistrer de clé d’accès. Utilisez un mot de passe.",
  signUpExpired: "L’inscription a pris trop de temps et a expiré. Recommencez.",
  sessionNotFresh: "Par sécurité, reconnectez-vous avant de modifier ceci.",
  wrongCode: "Ce code est incorrect. Saisissez celui que l’appli affiche maintenant.",
  wrongBackupCode: "Ce code de secours est incorrect ou a déjà été utilisé.",
  codeExpired: "Le code a pris trop de temps. Reconnectez-vous.",
  codeTries: "Trop de codes incorrects. Reconnectez-vous.",
  codeLocked: "Trop de codes incorrects. Attendez 15 minutes, puis réessayez.",
  tooMany: "Trop de tentatives. Attendez un instant, puis réessayez.",
  forbidden: "Votre compte n’a pas le droit de faire cela. Demandez à un propriétaire.",
  unknown: "Un problème est survenu. Réessayez.",
  page: "Impossible d’ouvrir cette page.",
  pageUpdated: "Helpovi a été mis à jour. Chargement de la nouvelle version…",
  pageRetry: "Recharger",
  noPage: "Il n’y a rien à cette adresse.",
  noPageBody: "Le lien est peut-être ancien, ou il en manque une partie.",
  noPageAction: "Aller aux Bots",
};
