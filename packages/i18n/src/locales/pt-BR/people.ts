import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Pessoas",
  intro: "Quem tem conta, quais Bots cada pessoa usa e o que mais pode fazer.",
  introInviter:
    "Os links de convite que você criou. Cada um permite que uma pessoa crie uma conta.",
  forbidden:
    "Só um proprietário, ou alguém que um proprietário autorize a convidar pessoas, pode abrir isto.",
  loadError: "Não foi possível carregar as pessoas.",
  list: "Contas",
  closed: "Contas encerradas",
  closedSince: "Encerrada em {{date}}",
  you: "{{name}} (você)",
  everything: "Proprietário · todos os Bots e todas as permissões",
  role: {
    label: "Papel",
    owner: "Proprietário",
    member: "Membro",
    ownerHint:
      "Faz tudo no espaço de trabalho e trabalha com todos os Bots. Também pode ler as conversas de todos, mas não escrever nelas.",
    memberHint: "Usa os Bots que você liberar e faz o que você ativar abaixo.",
    last: "O espaço de trabalho precisa de um proprietário, então torne outra pessoa proprietária primeiro.",
    made: "{{name}} agora tem o papel de proprietário.",
    removed: "{{name}} agora tem o papel de membro.",
    failed: "Não foi possível alterar. Tente de novo.",
  },
  chats: {
    title: "Conversas de todos",
    hint: "Ler o que as pessoas escrevem com os Bots e em grupos",
    botRow: "Conversas com pessoas",
    personRow: "Ler as conversas",
    intro:
      "O que todos escrevem com os Bots e em grupos. Um proprietário pode ler aqui, mas não escrever.",
    search: "Buscar por nome ou título",
    person: "Pessoa",
    everyone: "Todos",
    bot: "Bot",
    everyBot: "Todos os Bots",
    nobody: "Nenhuma pessoa registrada",
    kind: {
      main: "Conversa principal",
      topic: "Tópico",
      shared: "Tópico compartilhado",
      group: "Grupo",
    },
    archived: "Arquivada",
    empty: "Ninguém escreveu nada ainda.",
    noMatch: "Nenhuma conversa encontrada. Tente outro nome ou escolha todos.",
    failed:
      "Não foi possível carregar todas as conversas. Faltam: {{names}}. Confira o computador do Bot e tente de novo.",
    groupsFailed: "Grupos",
    more: "Mostrar mais",
    messages: "Mensagens",
    readFailed:
      "Não foi possível carregar esta conversa. Confira se o computador do Bot está ligado e tente de novo.",
    gone: "Não está mais aqui",
    goneBody: "Esta conversa foi excluída.",
    refused: "Só um proprietário lê as conversas de outras pessoas.",
    with: "Escrita por {{names}}",
    withNobody: "Nenhuma pessoa está registrada nesta conversa",
    onlyRead: "Aqui você só pode ler.",
    routine: "Rotina",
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
      "Os Bots dessa pessoa executam comandos em um contêiner, mas as etapas no navegador rodam no próprio servidor. Ative só para quem você confia com o servidor.",
    files: "Abrir, alterar e excluir todos os arquivos com que os Bots trabalham.",
    budget:
      "Ver os custos e alterar os orçamentos do espaço de trabalho e dos Bots que a pessoa usa.",
    invite: "Dar a uma pessoa nova no máximo o que a própria pessoa tem.",
  },
  switch: {
    makeBots: "{{name}} pode criar Bots",
    files: "{{name}} pode usar a pasta de trabalho",
    budget: "{{name}} pode alterar orçamentos",
    invite: "{{name}} pode convidar pessoas",
  },
  changedMeanwhile: "Alguém alterou isto nesse meio-tempo. Veja de novo e depois altere.",
  saveFailed: "Não foi possível salvar. Tente de novo.",
  close: {
    title: "Encerrar a conta",
    hint: "A pessoa sai de todos os lugares e não consegue entrar. As conversas e os Bots dela ficam para quando você reabrir.",
    own: "Você não pode encerrar a própria conta. Outro proprietário pode.",
    reopen: "Reabrir a conta",
    reopenHint: "A pessoa entra como antes e recupera os Bots e as conversas.",
    done: "A conta de {{name}} foi encerrada.",
    undo: "Desfazer",
    reopened: "A conta de {{name}} foi reaberta.",
    failed: "Não foi possível alterar a conta. Tente de novo.",
  },
};
