import type { Translated } from "../../translation";

export const auth: Translated = {
  signIn: "Entrar",
  signOut: "Sair",
  welcomeBack: "Que bom ver você de novo",
  signInHint: "Primeira vez aqui? Peça um link de convite a um proprietário do espaço de trabalho.",
  ownerTitle: "Configure o Helpovi",
  ownerIntro:
    "Você é a primeira pessoa aqui. Pode gerenciar este espaço de trabalho e convidar outras pessoas.",
  dataMissing:
    "Se este Helpovi já tinha uma empresa, pare aqui: os dados dela não estão conectados a este servidor.",
  dataMissingCheck:
    "Então não crie uma conta aqui. Conecte de novo em /opt/data o volume ou a pasta que guardava a empresa e reinicie o Helpovi. Sua empresa volta como estava. Se este é um Helpovi novo, continue abaixo.",
  dataLost:
    "Este servidor não guarda os próprios dados. Tudo nele se perde quando o servidor é atualizado ou substituído. Conecte um volume nomeado ou uma pasta em /opt/data antes de criar a conta.",
  ownerCode: "Código de configuração",
  ownerCodeHint:
    "O código que aparece no fim da instalação ou, em um contêiner, HELPOVI_OWNER_CODE.",
  ownerCodeMissing: "Digite o código de configuração",
  invitedTitle: "Você recebeu um convite",
  invitedIntro:
    "Crie uma conta para trabalhar com os Bots deste espaço de trabalho. Os proprietários podem ler o que você escreve com eles.",
  createAccount: "Criar conta",
  toSignIn: "Ir para o login",
  unreachable: "Sem conexão com o Helpovi no momento.",
  name: "Nome",
  email: "E-mail",
  password: "Senha",
  submitting: "Só um momento…",
  invalidEmail: "Digite um e-mail válido",
  shortName: "Use pelo menos 2 caracteres",
  shortPassword: "Use pelo menos 8 caracteres",
  signInWithPasskey: "Entrar com chave de acesso",
  signInWithPassword: "Entrar com senha",
  orPassword: "Ou use seu e-mail e sua senha",
  passkeyWaiting: "Esperando sua chave de acesso…",
  createAccountWithPasskey: "Criar conta com chave de acesso",
  createAccountWithPassword: "Criar conta com senha",
  usePasswordInstead: "Usar uma senha",
  usePasskeyInstead: "Usar uma chave de acesso",
  code: {
    title: "Digite seu código",
    body: "Abra seu app autenticador e digite os seis dígitos que ele mostra para este espaço de trabalho.",
    label: "Código de seis dígitos",
    backupTitle: "Digite um código de backup",
    backupBody: "Use um dos códigos que você salvou quando ativou o app. Cada um funciona uma vez.",
    backupLabel: "Código de backup",
    useBackup: "Usar um código de backup",
    useApp: "Usar o app autenticador",
    trust: "Não pedir código neste dispositivo por 30 dias",
    submit: "Continuar",
    checking: "Verificando…",
  },
  passkeyNotHere: "Chaves de acesso não funcionam neste endereço, então esta conta usa senha.",
};
