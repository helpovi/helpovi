import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "Assistentes de IA",
  intro:
    "Um assistente de IA que você usa em outro lugar, como o ChatGPT ou o Claude, pode trabalhar no Helpovi por você. Ele pode fazer tudo o que você pode fazer aqui.",
  loadFailed: "Não foi possível carregar os assistentes.",
  address: {
    title: "Endereço para assistentes",
    row: "Endereço deste Helpovi",
    copy: "Copiar endereço",
    copied: "Copiado",
    footer:
      "Informe o endereço a um assistente que você mesmo usa. O assistente pergunta aqui antes de poder fazer qualquer coisa.",
    localOnly:
      "Este endereço só funciona com um app de assistente neste computador. O ChatGPT e outros assistentes na internet precisam de um endereço https que chegue a este Helpovi de fora.",
    setUp: "Configurar acesso remoto",
    askOwner: "Um proprietário configura isso em Configurações > Acesso remoto.",
  },
  steps: {
    title: "Como conectar",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "Nas configurações do ChatGPT, adicione um conector personalizado, também chamado de servidor MCP. Cole o endereço acima e escolha OAuth como forma de login. O ChatGPT abre este Helpovi: entre e escolha Permitir.",
    othersTitle: "Claude, Cursor, Codex e outros",
    others:
      "Adicione um servidor MCP remoto com o endereço acima. O assistente abre este Helpovi e pergunta a você do mesmo jeito.",
  },
  connected: {
    title: "Assistentes conectados",
    empty: "Nenhum ainda. Um assistente aparece aqui depois que você permite.",
    lastUsed: "Último uso: {{time}}",
    neverUsed: "Ainda não usado",
    where: "{{host}} · {{used}}",
    disconnect: "Desconectar",
    disconnectFailed: "Não foi possível desconectar. Tente de novo.",
    footer: "Um assistente desconectado para na hora. Ele pode pedir de novo.",
  },
  consent: {
    title: "Conectar um assistente",
    signInFirst:
      "Primeiro, entre na sua conta. Depois decida se o assistente pode trabalhar aqui em seu nome.",
    body: "{{assistant}} pede para trabalhar no Helpovi em nome de {{name}}.",
    unnamed: "Um assistente",
    can: "Ele poderá fazer tudo o que você pode fazer aqui: conversar com seus Bots, passar e acompanhar tarefas, ler arquivos e alterar configurações.",
    returns:
      "Depois de escolher, você volta para {{host}}. Só permita se foi você quem começou isso por lá.",
    returnsToApp:
      "Depois de escolher, você volta para um app neste computador. Só permita se foi você quem começou isso nesse app.",
    undo: "Você pode desconectar quando quiser em Configurações > Assistentes de IA.",
    allow: "Permitir",
    deny: "Recusar",
    working: "Conectando…",
    left: "Pronto. Você pode voltar ao seu assistente.",
    nothing:
      "Não há nada para aprovar aqui. Comece no seu assistente: ele abre esta página quando precisa de você.",
    stale: "Este pedido não vale mais. Comece de novo no seu assistente.",
    failed: "Não foi possível acessar o servidor. Tente de novo.",
  },
};
