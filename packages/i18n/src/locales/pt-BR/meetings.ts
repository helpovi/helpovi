import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Notas para {{company}}",
  notice:
    "Olá, sou um assistente de IA de {{company}} e faço anotações nesta chamada para a pessoa que me pediu. Leio as legendas do Google e não gravo som nem vídeo. Para não haver anotações, remova-me da chamada.",
  title: "Notas de reunião",
  untitled: "Chamada do Google Meet",
  intro:
    "Envie {{name}} a uma chamada do Google Meet que você iniciar ou para a qual foi convidado. Depois você tem aqui um resumo, as decisões e as tarefas.",
  loadError: "Não foi possível carregar suas reuniões.",
  setUp: {
    title: "Preparar {{name}} para chamadas",
    body: "{{name}} precisa do complemento do Google Meet para o Hermes Agent e de um navegador próprio. O download leva alguns minutos e não custa nada.",
    action: "Configurar",
    working: "Preparando para chamadas. Isso leva alguns minutos, e você pode sair desta página.",
    failed:
      "A configuração não terminou. Confira se o servidor tem conexão e espaço livre e tente de novo.",
    failedStart: "Não foi possível começar a configuração.",
    owner: "Um proprietário precisa configurar isto primeiro. É um toque nesta página.",
  },
  unfit: {
    title: "{{name}} não pode entrar em chamadas aqui",
    body: "O computador dele, ou a versão do complemento do Google Meet nele, não funciona com isto. Uma atualização do Novogent pode trazer de volta.",
  },
  away: "O computador de {{name}} não responde agora, então não dá para entrar em uma chamada.",
  noRight:
    "Você pode ler suas notas aqui. Para enviar {{name}} a uma chamada, você precisa do direito de passar trabalho a ele.",
  start: {
    title: "Anotar uma chamada",
    link: "Link do Google Meet",
    linkHint: "Uma chamada por vez, como meet.google.com/abc-defg-hij",
    language: "Idioma falado na chamada",
    action: "Fazer anotações",
    failed: "Não foi possível enviar {{name}} à chamada. Tente de novo.",
    refused: {
      link: "Este não é o link de uma chamada do Google Meet. Copie do convite ou da própria chamada.",
      busy: "Um Bot já está em uma chamada para alguém aqui. Só uma chamada por vez é anotada.",
      held: "{{name}} está em pausa ou o orçamento do mês acabou.",
      notReady:
        "{{name}} ainda não tem tudo pronto para chamadas. Volte a esta página em instantes.",
    },
  },
  upcoming: {
    title: "Da sua agenda",
    footer: "Chamadas nas próximas 24 horas. Escolha uma e toque em Fazer anotações.",
    none: "Nenhuma chamada do Google Meet nas próximas 24 horas.",
    failed: "Não foi possível ler sua agenda.",
    connect: "Conectar sua Google Agenda",
    connectNote: "Assim você escolhe uma chamada aqui, sem colar o link.",
  },
  facts: {
    title: "Antes de começar",
    notice:
      "{{name}} primeiro escreve na conversa da chamada que faz anotações. Se não conseguir, sai e não anota nada.",
    enters:
      "Entra com um nome que diz que faz anotações, e alguém na chamada precisa deixá-lo entrar. Depois de {{minutes}} minutos na porta, sai.",
    server: "O Google Meet pode recusar um servidor em um data center. Se acontecer, você vê aqui.",
    source:
      "As notas vêm das legendas do próprio Google, então um nome ou um número pode estar errado. Nenhum som ou vídeo é gravado.",
    kept: "As palavras da chamada são guardadas por {{days}} dias, só para você, e depois excluídas. O serviço de IA de {{name}} as lê uma vez para escrever as notas.",
  },
  list: {
    title: "Suas chamadas",
    footer: "Só você as vê. As notas ficam até você excluí-las ou o Bot ser excluído para sempre.",
    empty: "Nenhuma chamada ainda.",
  },
  stage: {
    starting: "Entrando na chamada",
    waiting: "Esperando para entrar",
    joined: "Avisando as pessoas na chamada",
    noting: "Fazendo anotações",
    notingFor_one: "Fazendo anotações há {{count}} minuto",
    notingFor_many: "Fazendo anotações há {{count}} de minutos",
    notingFor_other: "Fazendo anotações há {{count}} minutos",
    writing: "Escrevendo as notas",
    done: "As notas estão prontas",
    failed: "As notas não foram escritas",
    empty: "Ninguém falou, então não há notas",
    ended: "Encerrada",
  },
  hint: {
    waiting: "Deixe entrar pela chamada. O nome lá diz que faz anotações.",
    captions: "As legendas do Google não ativaram, então nada foi anotado ainda.",
    language: "As legendas do Google continuam em um idioma diferente do que você escolheu.",
  },
  reason: {
    nobody: "Ninguém deixou {{name}} entrar em {{minutes}} minutos, então saiu.",
    refused:
      "O Google Meet ou o anfitrião recusou {{name}}. Isso pode acontecer quando o computador é um servidor em um data center.",
    notice:
      "{{name}} não conseguiu escrever na conversa da chamada, então saiu sem fazer anotações.",
    over: "Todos saíram da chamada.",
    left: "{{name}} saiu antes do fim da chamada.",
    removed: "Alguém removeu {{name}} da chamada.",
    long: "{{name}} saiu depois de {{hours}} horas, o máximo que fica em uma chamada.",
    unfit:
      "O complemento do Google Meet mudou, e {{name}} não consegue mais se anunciar. Não entrou.",
    failed: "A conexão com a chamada caiu.",
  },
  trouble: {
    held: "{{name}} está em pausa ou o orçamento do mês acabou. As palavras foram guardadas, então você pode tentar de novo.",
    signedOut:
      "O serviço de IA de {{name}} não tem login para isto. As palavras foram guardadas, então você pode tentar de novo.",
    model: "O serviço de IA de {{name}} não deu uma resposta útil. Tente de novo.",
    interrupted: "O computador de {{name}} não respondeu. Tente de novo.",
  },
  leave: "Sair agora",
  leaveFailed: "{{name}} não recebeu a mensagem. Remova da chamada você, se continuar lá.",
  open: "Abrir as notas",
  close: "Fechar",
  again: "Escrever as notas",
  againFailed: "Não foi possível começar a escrever. Tente de novo.",
  loadOne: "Não foi possível carregar esta chamada.",
  gone: "Esta chamada não está mais aqui.",
  summary: "Resumo",
  decisions: "Decisões",
  tasks: {
    title: "Tarefas",
    footer:
      "Um cartão no quadro é visto por todos que trabalham nele. Ele diz quem assumiu a tarefa.",
    nobody: "Ninguém foi citado",
    outside: "{{who}}, fora deste espaço de trabalho",
    add: "Adicionar cartão",
    added: "No quadro",
    all_one: "Adicionar {{count}} cartão",
    all_many: "Adicionar {{count}} de cartões",
    all_other: "Adicionar {{count}} cartões",
    failed: "Não foi possível adicionar o cartão. Tente de novo.",
  },
  card: {
    who: "Assumido por {{name}}",
    when: "Quando: {{when}}",
    from: "Das notas de uma chamada: {{title}}",
  },
  words: {
    title: "O que foi dito",
    footer: "Guardado até {{date}} só para você. Um backup feito antes ainda o tem.",
    forget: "Excluir as palavras",
    ask: "Excluir o que foi dito?",
    body: "As notas ficam. Depois disso, não dá para escrevê-las de novo.",
    failed: "Não foi possível excluir as palavras.",
  },
  delete: {
    action: "Excluir esta chamada",
    ask: "Excluir esta chamada?",
    body: "As notas e palavras dela são excluídas para sempre. Os cartões que você adicionou ficam.",
    failed: "Não foi possível excluir a chamada.",
    done: "Chamada excluída",
  },
};
