import type { Translated } from "../../translation";

export const errors: Translated = {
  signUpClosed:
    "Para criar uma conta, é preciso um convite. Peça um link a um proprietário do espaço de trabalho.",
  invitationInvalid:
    "Este link de convite não funciona. Confira se você copiou o link inteiro ou peça outro.",
  invitationExpired: "Este convite expirou. Peça um novo link.",
  invitationUsed: "Este convite já foi usado. Peça um novo link.",
  invitationRevoked: "Este convite foi cancelado. Peça um novo link.",
  ownerCodeInvalid:
    "Este código de configuração não confere. Use o que apareceu no fim da instalação.",
  invitationNotPending: "Não dá mais para cancelar este convite.",
  accountClosed: "Um proprietário encerrou esta conta. Peça que ele a reabra.",
  wrongCredentials: "E-mail ou senha incorretos.",
  emailTaken: "Já existe uma conta com este e-mail. Entre com ela.",
  passwordTooShort: "Esta senha é curta demais.",
  passwordTooLong: "Esta senha é longa demais.",
  wrongPassword: "Senha incorreta.",
  passwordAlreadySet: "Esta conta já tem uma senha. Recarregue a página para alterar.",
  passkeyCancelled: "A janela da chave de acesso foi fechada. Tente de novo quando quiser.",
  passkeyWrongAddress:
    "As chaves de acesso funcionam no endereço principal deste espaço de trabalho. Abra o Helpovi por ele ou use sua senha.",
  passkeyExists: "Este dispositivo já tem uma chave de acesso para esta conta.",
  passkeyNotRecognized:
    "Esta chave de acesso não está mais registrada aqui. Entre com sua senha e adicione uma nova.",
  passkeyUnsupported: "Este dispositivo não consegue salvar uma chave de acesso. Use uma senha.",
  signUpExpired: "O cadastro demorou demais e expirou. Comece de novo.",
  sessionNotFresh: "Por segurança, entre de novo antes de alterar isto.",
  wrongCode: "Esse código não está certo. Digite o que o app mostra agora.",
  wrongBackupCode: "Esse código de backup não está certo ou já foi usado.",
  codeExpired: "O código demorou demais. Entre de novo.",
  codeTries: "Códigos errados demais. Entre de novo.",
  codeLocked: "Códigos errados demais. Espere 15 minutos e tente de novo.",
  tooMany: "Tentativas demais. Espere um momento e tente de novo.",
  forbidden: "Sua conta não pode fazer isto. Peça a um proprietário.",
  unknown: "Algo deu errado. Tente de novo.",
  page: "Não foi possível abrir esta página.",
  pageUpdated: "O Helpovi foi atualizado. Carregando a nova versão…",
  pageRetry: "Recarregar",
  noPage: "Não há nada neste endereço.",
  noPageBody: "O link pode ser antigo ou faltar uma parte dele.",
  noPageAction: "Ir para os Bots",
};
