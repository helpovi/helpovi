import type { Translated } from "../../translation";

export const invitations: Translated = {
  open: "Inviter des personnes",
  intro:
    "Un lien d’invitation permet à une personne de créer un compte. Chaque lien ne sert qu’une fois.",
  label: "Pour qui est-ce ?",
  labelHint: "Facultatif. Visible uniquement par vous.",
  bots: "Bots pour cette personne",
  botsHint:
    "Cette personne ne voit que les Bots que vous ouvrez ici. Chacun a ses propres discussions et ne voit celles de personne d’autre. Les propriétaires peuvent lire les discussions de tout le monde, et l’invitation le dit. Avec les discussions partagées, elle lit aussi les sujets d’un Bot ouverts à tout le monde, depuis le premier message. Vous pourrez changer cela plus tard dans Organigramme.",
  newPerson: "La nouvelle personne",
  first: "S’ouvre en premier",
  theyChoose: "À son choix",
  gives: "Bots : {{names}}",
  create: "Créer un lien d’invitation",
  creating: "Création…",
  readyTitle: "Votre lien d’invitation est prêt",
  readyNote: "Copiez-le et envoyez-le à la personne. Il ne s’affichera plus.",
  onlyHere:
    "Ce lien ne s’ouvre que sur cet ordinateur. Configurez l’accès à distance avant d’inviter quelqu’un, pour que le lien fonctionne aussi de son côté.",
  link: "Lien d’invitation",
  copy: "Copier le lien",
  copied: "Copié",
  expires: "Expiration : {{time}}",
  listTitle: "Toutes les invitations",
  empty: "Aucune invitation pour le moment.",
  loadError: "Impossible de charger les invitations.",
  untitled: "Invitation",
  created: "Création : {{time}}",
  pending: "En attente, expiration : {{time}}",
  used: "Utilisée par {{name}}",
  usedUnknown: "Utilisée",
  expired: "Expirée",
  revoked: "Annulée",
  revoke: "Annuler",
};
