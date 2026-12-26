import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Anotador ({{company}})",
  notice:
    "Olá, sou um assistente de IA da empresa {{company}} e tomo notas nesta chamada para a pessoa que me pediu. Leio as legendas do Google e não gravo som nem vídeo. Para não serem tomadas notas, removam-me da chamada.",
  title: "Notas de reunião",
  untitled: "Chamada no Google Meet",
  intro:
    "Envia {{name}} para uma chamada no Google Meet que inicies ou para a qual tenhas convite. Depois ficam aqui o resumo, as decisões e as tarefas.",
  loadError: "Não foi possível carregar as tuas reuniões.",
  setUp: {
    title: "Preparar {{name}} para chamadas",
    body: "{{name}} precisa do complemento Google Meet para o Hermes Agent e de um browser próprio. A transferência demora alguns minutos e não custa nada.",
    action: "Configurar",
    working: "A preparar para chamadas. Demora alguns minutos e podes sair desta página.",
    failed:
      "A configuração não terminou. Confirma que o servidor tem ligação e espaço em disco livre e tenta novamente.",
    failedStart: "Não foi possível começar a configuração.",
    owner: "Um proprietário tem de configurar isto primeiro. Basta um toque nesta página.",
  },
  unfit: {
    title: "{{name}} não pode entrar em chamadas aqui",
    body: "O seu computador, ou a versão do complemento Google Meet que tem, não funciona com isto. Uma atualização do Novogent pode resolver.",
  },
  away: "O computador de {{name}} não responde de momento, por isso não pode entrar numa chamada.",
  noRight:
    "Podes ler aqui as tuas notas. Para enviar {{name}} para uma chamada, precisas de permissão para lhe atribuir trabalho.",
  start: {
    title: "Tomar notas numa chamada",
    link: "Link do Google Meet",
    linkHint: "Uma chamada de cada vez, como meet.google.com/abc-defg-hij",
    language: "Língua falada na chamada",
    action: "Tomar notas",
    failed: "Não foi possível enviar {{name}} para a chamada. Tenta novamente.",
    refused: {
      link: "Este não é o link de uma chamada no Google Meet. Copia-o do convite ou da própria chamada.",
      busy: "Já há um Bot numa chamada para alguém aqui. Só se tomam notas de uma chamada de cada vez.",
      held: "{{name}} está em pausa, ou o orçamento do mês está esgotado.",
      notReady:
        "{{name}} ainda não está pronto para chamadas. Volta a ver esta página daqui a pouco.",
    },
  },
  upcoming: {
    title: "Do teu calendário",
    footer: "Chamadas nas próximas 24 horas. Escolhe uma e depois carrega em Tomar notas.",
    none: "Não há chamadas no Google Meet nas próximas 24 horas.",
    failed: "Não foi possível ler o teu calendário.",
    connect: "Ligar o teu Google Calendar",
    connectNote: "Depois escolhes aqui uma chamada em vez de colares o link.",
  },
  facts: {
    title: "Antes de começares",
    notice:
      "{{name}} começa por escrever na conversa da chamada que toma notas. Se não conseguir, sai e não toma nenhuma.",
    enters:
      "Entra com um nome que diz que toma notas, e alguém na chamada tem de deixar entrar. Após {{minutes}} minutos à porta, sai.",
    server:
      "O Google Meet pode recusar um servidor num centro de dados. Se isso acontecer, vês aqui.",
    source:
      "As notas vêm das legendas do próprio Google, por isso um nome ou um número pode estar errado. Não se grava som nem vídeo.",
    kept: "As palavras da chamada são guardadas durante {{days}} dias, só para ti, e depois eliminadas. O serviço de IA de {{name}} lê-as uma vez para escrever as notas.",
  },
  list: {
    title: "As tuas chamadas",
    footer:
      "Só tu as vês. As notas ficam até as eliminares ou até o Bot ser eliminado para sempre.",
    empty: "Ainda sem chamadas.",
  },
  stage: {
    starting: "A entrar na chamada",
    waiting: "À espera de que deixem entrar",
    joined: "A avisar quem está na chamada",
    noting: "A tomar notas",
    notingFor_one: "A tomar notas há {{count}} minuto",
    notingFor_many: "A tomar notas há {{count}} de minutos",
    notingFor_other: "A tomar notas há {{count}} minutos",
    writing: "A escrever as notas",
    done: "As notas estão prontas",
    failed: "Não foi possível escrever as notas",
    empty: "Ninguém falou, por isso não há notas",
    ended: "Terminada",
  },
  hint: {
    waiting: "Deixa entrar a partir da chamada. O nome com que lá está diz que toma notas.",
    captions: "As legendas do Google não se ativaram, por isso ainda nada é anotado.",
    language: "As legendas do Google continuam numa língua diferente da que escolheste.",
  },
  reason: {
    nobody: "Ninguém deixou {{name}} entrar em {{minutes}} minutos, por isso saiu.",
    refused:
      "O Google Meet ou o anfitrião recusou {{name}}. Isto pode acontecer quando o computador é um servidor num centro de dados.",
    notice:
      "{{name}} não conseguiu escrever na conversa da chamada, por isso saiu sem tomar notas.",
    over: "Toda a gente saiu da chamada.",
    left: "{{name}} saiu antes de a chamada terminar.",
    removed: "Alguém removeu {{name}} da chamada.",
    long: "{{name}} saiu ao fim de {{hours}} horas, o máximo que fica numa chamada.",
    unfit: "O complemento Google Meet mudou e {{name}} já não se consegue anunciar. Não entrou.",
    failed: "A ligação à chamada perdeu-se.",
  },
  trouble: {
    held: "{{name}} está em pausa, ou o orçamento do mês está esgotado. As palavras estão guardadas, por isso podes tentar novamente.",
    signedOut:
      "O serviço de IA de {{name}} não tem sessão iniciada para isto. As palavras estão guardadas, por isso podes tentar novamente.",
    model: "O serviço de IA de {{name}} não deu uma resposta utilizável. Tenta novamente.",
    interrupted: "O computador de {{name}} não respondeu. Tenta novamente.",
  },
  leave: "Sair agora",
  leaveFailed: "{{name}} não recebeu a mensagem. Se ficar na chamada, remove-o tu.",
  open: "Abrir notas",
  close: "Fechar",
  again: "Escrever as notas",
  againFailed: "Não foi possível começar a escrever. Tenta novamente.",
  loadOne: "Não foi possível carregar esta chamada.",
  gone: "Esta chamada já não está aqui.",
  summary: "Resumo",
  decisions: "Decisões",
  tasks: {
    title: "Tarefas",
    footer:
      "Um cartão no quadro é visto por toda a gente que lá trabalha. Indica quem ficou com a tarefa.",
    nobody: "Ninguém foi indicado",
    outside: "{{who}}, fora deste espaço de trabalho",
    add: "Adicionar cartão",
    added: "No quadro",
    all_one: "Adicionar {{count}} cartão",
    all_many: "Adicionar {{count}} de cartões",
    all_other: "Adicionar {{count}} cartões",
    failed: "Não foi possível adicionar o cartão. Tenta novamente.",
  },
  card: {
    who: "A cargo de {{name}}",
    when: "Quando: {{when}}",
    from: "Das notas de uma chamada: {{title}}",
  },
  words: {
    title: "O que foi dito",
    footer:
      "Guardado até {{date}}, só para ti. Uma cópia de segurança feita antes dessa data ainda o contém.",
    forget: "Eliminar as palavras",
    ask: "Eliminar o que foi dito?",
    body: "As notas ficam. Depois disto não podem voltar a ser escritas.",
    failed: "Não foi possível eliminar as palavras.",
  },
  delete: {
    action: "Eliminar esta chamada",
    ask: "Eliminar esta chamada?",
    body: "As notas e as palavras desaparecem para sempre. Os cartões que adicionaste ficam.",
    failed: "Não foi possível eliminar a chamada.",
    done: "Chamada eliminada",
  },
};
