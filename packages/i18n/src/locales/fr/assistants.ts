import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "Assistants IA",
  intro:
    "Un assistant IA que vous utilisez ailleurs, comme ChatGPT ou Claude, peut travailler dans Helpovi à votre place. Il peut faire tout ce que vous pouvez faire ici.",
  loadFailed: "Impossible de charger les assistants.",
  address: {
    title: "Adresse pour les assistants",
    row: "Adresse de ce Helpovi",
    copy: "Copier l’adresse",
    copied: "Copié",
    footer:
      "Donnez-la à un assistant que vous utilisez vous-même. Avant de faire quoi que ce soit, il vous le demande ici.",
    localOnly:
      "Cette adresse ne fonctionne que pour une appli d’assistant sur cet ordinateur. ChatGPT et les autres assistants sur internet ont besoin d’une adresse https qui atteint ce Helpovi depuis l’extérieur.",
    setUp: "Configurer l’accès à distance",
    askOwner: "Un propriétaire le configure dans Paramètres > Accès à distance.",
  },
  steps: {
    title: "Comment se connecter",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "Dans les paramètres de ChatGPT, ajoutez un connecteur personnalisé, aussi appelé serveur MCP. Collez l’adresse ci-dessus et choisissez OAuth comme mode de connexion. ChatGPT ouvre alors ce Helpovi : connectez-vous et choisissez Autoriser.",
    othersTitle: "Claude, Cursor, Codex et autres",
    others:
      "Ajoutez un serveur MCP distant avec l’adresse ci-dessus. L’assistant ouvre ce Helpovi et vous pose la même question.",
  },
  connected: {
    title: "Assistants connectés",
    empty: "Aucun pour le moment. Un assistant apparaît ici dès que vous l’autorisez.",
    lastUsed: "Utilisé : {{time}}",
    neverUsed: "Pas encore utilisé",
    where: "{{host}} · {{used}}",
    disconnect: "Déconnecter",
    disconnectFailed: "Impossible de le déconnecter. Réessayez.",
    footer: "Un assistant déconnecté s’arrête aussitôt. Il peut vous redemander l’accès.",
  },
  consent: {
    title: "Connecter un assistant",
    signInFirst:
      "Connectez-vous d’abord. Décidez ensuite si l’assistant peut travailler ici en votre nom.",
    body: "{{assistant}} demande à travailler dans Helpovi au nom de {{name}}.",
    unnamed: "Un assistant",
    can: "Il pourra faire tout ce que vous pouvez faire ici : parler à vos Bots, confier et suivre des tâches, lire des fichiers et modifier les paramètres.",
    returns:
      "Après votre choix, vous revenez à {{host}}. N’autorisez que si c’est vous qui avez lancé cette demande là-bas.",
    returnsToApp:
      "Après votre choix, vous revenez à une appli sur cet ordinateur. N’autorisez que si c’est vous qui avez lancé cette demande dans cette appli.",
    undo: "Vous pouvez le déconnecter à tout moment dans Paramètres > Assistants IA.",
    allow: "Autoriser",
    deny: "Refuser",
    working: "Connexion…",
    left: "C’est fait. Vous pouvez revenir à votre assistant.",
    nothing:
      "Il n’y a rien à approuver ici. Commencez dans votre assistant : il ouvre cette page quand il a besoin de vous.",
    stale: "Cette demande n’est plus valable. Recommencez dans votre assistant.",
    failed: "Impossible de joindre le serveur. Réessayez.",
  },
};
