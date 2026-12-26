import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Pessoas",
  intro: "Quem tem conta, que Bots usa cada pessoa e o que mais pode fazer.",
  introInviter: "Os links de convite que criaste. Cada um permite que uma pessoa crie uma conta.",
  forbidden:
    "Só um proprietário, ou alguém a quem um proprietário permita convidar pessoas, pode abrir isto.",
  loadError: "Não foi possível carregar as pessoas.",
  list: "Contas",
  closed: "Contas encerradas",
  closedSince: "Encerrada em {{date}}",
  you: "{{name}} (tu)",
  everything: "Proprietário · todos os Bots e todas as permissões",
  role: {
    label: "Função",
    owner: "Proprietário",
    member: "Membro",
    ownerHint:
      "Faz tudo no espaço de trabalho e trabalha com todos os Bots. As conversas privadas das outras pessoas continuam fechadas.",
    memberHint: "Usa os Bots que lhe deres e faz o que ativares abaixo.",
    last: "O espaço de trabalho precisa de um proprietário, por isso dá primeiro a função a outra pessoa.",
    made: "{{name}} tem agora a função de proprietário.",
    removed: "{{name}} tem agora a função de membro.",
    failed: "Não foi possível alterar. Tenta novamente.",
  },
  permissions: {
    title: "No espaço de trabalho",
    makeBots: "Criar Bots",
    files: "Pasta de trabalho",
    budget: "Orçamento",
    invite: "Convidar pessoas",
  },
  hints: {
    makeBots:
      "Os Bots que criar executam comandos num container, mas os passos no browser são feitos no próprio servidor. Ativa isto só para quem confias com o servidor.",
    files: "Abrir, alterar e eliminar qualquer ficheiro com que os Bots trabalham.",
    budget: "Ver os custos e alterar os orçamentos do espaço de trabalho e dos Bots que usa.",
    invite: "A uma pessoa nova não dá mais do que o que tem.",
  },
  switch: {
    makeBots: "{{name}} pode criar Bots",
    files: "{{name}} pode usar a pasta de trabalho",
    budget: "{{name}} pode alterar orçamentos",
    invite: "{{name}} pode convidar pessoas",
  },
  changedMeanwhile: "Alguém alterou isto entretanto. Volta a ver e depois altera.",
  saveFailed: "Não foi possível guardar. Tenta novamente.",
  close: {
    title: "Encerrar a conta",
    hint: "A sessão termina em todo o lado e não é possível voltar a entrar. As conversas e os Bots ficam para quando voltares a abrir a conta.",
    own: "Não podes encerrar a tua própria conta. Outro proprietário pode.",
    reopen: "Voltar a abrir a conta",
    reopenHint: "Inicia sessão como antes e recupera os Bots e as conversas.",
    done: "A conta de {{name}} está encerrada.",
    undo: "Anular",
    reopened: "A conta de {{name}} voltou a estar aberta.",
    failed: "Não foi possível alterar a conta. Tenta novamente.",
  },
};
