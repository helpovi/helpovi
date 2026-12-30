import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "Assistentes de IA",
  intro:
    "Um assistente de IA que usas noutro sítio, como o ChatGPT ou o Claude, pode trabalhar no Helpovi por ti. Pode fazer tudo o que podes fazer aqui.",
  loadFailed: "Não foi possível carregar os assistentes.",
  address: {
    title: "Endereço para assistentes",
    row: "Endereço deste Helpovi",
    copy: "Copiar endereço",
    copied: "Copiado",
    footer:
      "Dá-o a um assistente que sejas tu a usar. O assistente pergunta-te aqui antes de poder fazer o que quer que seja.",
    localOnly:
      "Este endereço só funciona com uma app de assistente neste computador. O ChatGPT e outros assistentes na internet precisam de um endereço https que chegue a este Helpovi a partir do exterior.",
    setUp: "Configurar acesso remoto",
    askOwner: "Um proprietário configura-o em Definições > Acesso remoto.",
  },
  steps: {
    title: "Como ligar",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "Nas definições do ChatGPT, adiciona um conector personalizado, também chamado servidor MCP. Cola o endereço acima e escolhe OAuth como forma de início de sessão. O ChatGPT abre este Helpovi: inicia sessão e escolhe Permitir.",
    othersTitle: "Claude, Cursor, Codex e outros",
    others:
      "Adiciona um servidor MCP remoto com o endereço acima. O assistente abre este Helpovi e pergunta-te da mesma forma.",
  },
  connected: {
    title: "Assistentes ligados",
    empty: "Ainda sem assistentes. Um assistente aparece aqui depois de o permitires.",
    lastUsed: "Última utilização: {{time}}",
    neverUsed: "Ainda não usado",
    where: "{{host}} · {{used}}",
    disconnect: "Desligar",
    disconnectFailed: "Não foi possível desligar. Tenta novamente.",
    footer: "Um assistente desligado para de imediato. Pode voltar a pedir-te acesso.",
  },
  consent: {
    title: "Ligar um assistente",
    signInFirst:
      "Primeiro, inicia sessão. Depois decide se o assistente pode trabalhar aqui em teu nome.",
    body: "{{assistant}} pede para trabalhar no Helpovi em nome de {{name}}.",
    unnamed: "Um assistente",
    can: "Vai poder fazer tudo o que podes fazer aqui: conversar com os teus Bots, atribuir e acompanhar tarefas, ler ficheiros e alterar definições.",
    returns: "Depois de escolheres, voltas para {{host}}. Permite só se tiveres iniciado isto lá.",
    returnsToApp:
      "Depois de escolheres, voltas para uma app neste computador. Permite só se tiveres iniciado isto nessa app.",
    undo: "Podes desligá-lo quando quiseres em Definições > Assistentes de IA.",
    allow: "Permitir",
    deny: "Recusar",
    working: "A ligar…",
    left: "Feito. Podes voltar ao teu assistente.",
    nothing:
      "Aqui não há nada para aprovar. Começa no teu assistente: ele abre esta página quando precisar de ti.",
    stale: "Este pedido já não é válido. Começa de novo no teu assistente.",
    failed: "Não foi possível contactar o servidor. Tenta novamente.",
  },
};
