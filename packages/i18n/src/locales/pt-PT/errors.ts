import type { Translated } from "../../translation";

export const errors: Translated = {
  signUpClosed:
    "Para criar uma conta é preciso um convite. Pede um link a um proprietário do espaço de trabalho.",
  invitationInvalid:
    "Este link de convite não funciona. Confirma que o copiaste por inteiro ou pede um novo.",
  invitationExpired: "Este convite expirou. Pede um novo link.",
  invitationUsed: "Este convite já foi usado. Pede um novo link.",
  invitationRevoked: "Este convite foi cancelado. Pede um novo link.",
  ownerCodeInvalid:
    "Este código de configuração não está certo. Usa o que apareceu no fim da instalação.",
  invitationNotPending: "Já não é possível cancelar este convite.",
  accountClosed: "Um proprietário encerrou esta conta. Pede-lhe que a volte a abrir.",
  wrongCredentials: "O email e a palavra-passe não correspondem.",
  emailTaken: "Já existe uma conta com este email. Experimenta iniciar sessão.",
  passwordTooShort: "Esta palavra-passe é demasiado curta.",
  passwordTooLong: "Esta palavra-passe é demasiado longa.",
  wrongPassword: "A palavra-passe não está certa.",
  passwordAlreadySet: "Esta conta já tem uma palavra-passe. Recarrega a página para a alterares.",
  passkeyCancelled: "O pedido da chave de acesso foi fechado. Tenta novamente quando quiseres.",
  passkeyWrongAddress:
    "As chaves de acesso só funcionam no endereço principal deste espaço de trabalho. Abre lá o Helpovi ou usa a tua palavra-passe.",
  passkeyExists: "Este dispositivo já tem uma chave de acesso para esta conta.",
  passkeyNotRecognized:
    "Esta chave de acesso já não está registada aqui. Inicia sessão com a palavra-passe e adiciona uma nova.",
  passkeyUnsupported:
    "Este dispositivo não consegue guardar chaves de acesso. Usa antes uma palavra-passe.",
  signUpExpired: "A criação da conta demorou demasiado e expirou. Recomeça.",
  sessionNotFresh: "Por segurança, volta a iniciar sessão antes de alterares isto.",
  wrongCode: "Esse código não está certo. Introduz o que a app mostra agora.",
  wrongBackupCode: "Esse código de recuperação não está certo ou já foi usado.",
  codeExpired: "O código demorou demasiado. Volta a iniciar sessão.",
  codeTries: "Demasiados códigos errados. Volta a iniciar sessão.",
  codeLocked: "Demasiados códigos errados. Espera 15 minutos e tenta novamente.",
  tooMany: "Demasiadas tentativas. Espera um pouco e tenta novamente.",
  forbidden: "A tua conta não tem permissão para isto. Pede a um proprietário.",
  unknown: "Algo correu mal. Tenta novamente.",
  page: "Não foi possível abrir esta página.",
  pageUpdated: "O Helpovi foi atualizado. A carregar a nova versão…",
  pageRetry: "Recarregar",
  noPage: "Não há nada neste endereço.",
  noPageBody: "O link pode ser antigo ou faltar-lhe uma parte.",
  noPageAction: "Ir para os Bots",
};
