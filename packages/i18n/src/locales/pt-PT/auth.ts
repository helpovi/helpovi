import type { Translated } from "../../translation";

export const auth: Translated = {
  signIn: "Iniciar sessão",
  signOut: "Terminar sessão",
  welcomeBack: "Que bom ver-te de novo",
  signInHint:
    "É a primeira vez aqui? Pede um link de convite a um proprietário do espaço de trabalho.",
  ownerTitle: "Configurar o Helpovi",
  ownerIntro:
    "Ainda não há mais ninguém aqui. Podes gerir este espaço de trabalho e convidar outras pessoas.",
  dataMissing:
    "Se este Helpovi já tinha uma empresa, pára aqui: os dados dela não estão ligados a este servidor.",
  dataMissingCheck:
    "Nesse caso, não cries uma conta aqui. Volta a ligar em /opt/data o volume ou a pasta que continha a empresa e reinicia o Helpovi. A empresa regressa tal como estava. Se este é um Helpovi novo, continua abaixo.",
  dataLost:
    "Este servidor não conserva os seus dados. Tudo o que tem perde-se quando o servidor for atualizado ou substituído. Liga um volume com nome ou uma pasta em /opt/data antes de criares a conta.",
  ownerCode: "Código de configuração",
  ownerCodeHint:
    "O código que apareceu no fim da instalação ou, num container, o valor de HELPOVI_OWNER_CODE.",
  ownerCodeMissing: "Introduz o código de configuração",
  invitedTitle: "Recebeste um convite",
  invitedIntro:
    "Cria uma conta para trabalhares com os Bots deste espaço de trabalho. Os proprietários podem ler o que escreves com eles.",
  createAccount: "Criar conta",
  toSignIn: "Ir para o início de sessão",
  unreachable: "De momento, o Helpovi não responde.",
  name: "Nome",
  email: "Email",
  password: "Palavra-passe",
  submitting: "Um momento…",
  invalidEmail: "Introduz um endereço de email válido",
  shortName: "Usa pelo menos 2 caracteres",
  shortPassword: "Usa pelo menos 8 caracteres",
  signInWithPasskey: "Usar chave de acesso",
  signInWithPassword: "Usar palavra-passe",
  orPassword: "Ou usa o teu email e a palavra-passe",
  passkeyWaiting: "À espera da tua chave de acesso…",
  createAccountWithPasskey: "Criar conta com chave de acesso",
  createAccountWithPassword: "Criar conta com palavra-passe",
  usePasswordInstead: "Usar antes uma palavra-passe",
  usePasskeyInstead: "Usar antes uma chave de acesso",
  code: {
    title: "Introduz o teu código",
    body: "Abre a app de autenticação e introduz os seis dígitos que ela mostra para este espaço de trabalho.",
    label: "Código de seis dígitos",
    backupTitle: "Introduz um código de recuperação",
    backupBody: "Usa um dos códigos que guardaste quando ativaste a app. Cada um funciona uma vez.",
    backupLabel: "Código de recuperação",
    useBackup: "Usar código de recuperação",
    useApp: "Usar a app de autenticação",
    trust: "Não pedir código neste dispositivo durante 30 dias",
    submit: "Continuar",
    checking: "A verificar…",
  },
  passkeyNotHere:
    "As chaves de acesso não funcionam neste endereço, por isso esta conta usa uma palavra-passe.",
};
