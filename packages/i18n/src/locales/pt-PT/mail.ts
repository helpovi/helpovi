import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "Endereço de email",
  open: "Endereço de email de {{name}}",
  none: "Ainda não há",
  intro:
    "Reencaminha um email para {{name}}, escreve por cima o que queres, e a resposta chega na mesma sequência de emails, só para ti. O trabalho também está aqui na app.",
  loadError: "Não foi possível carregar o endereço de email.",
  notSetUp: {
    title: "{{name}} ainda não tem endereço de email",
    body: "Um proprietário pode configurar um com uma caixa de correio que já tenhas.",
  },
  address: {
    copy: "Copiar o endereço",
    copied: "Copiado",
    contact: "Guardar como contacto",
    looked: "Verificado {{when}}",
    soon: "A caixa de correio é verificada dentro de um minuto.",
    behind: "Caixa de correio: {{mailbox}}",
  },
  mine: {
    counts: "O email que enviares de {{addresses}} inicia trabalho.",
    none: "Nenhum email teu inicia trabalho ainda. Confirma primeiro o endereço de onde escreves.",
    open: "Os teus endereços de email",
  },
  trouble: {
    signIn:
      "A caixa de correio já não aceita a palavra-passe. O email espera lá até introduzires uma nova.",
    unreachable: "Não é possível aceder à caixa de correio de momento. O email espera lá.",
    channel:
      "Este Bot responde agora ao email como app de mensagens. Desativa o Email lá, ou retira este endereço.",
    missing: "O início de sessão da caixa de correio desapareceu. Configura o endereço de novo.",
  },
  setUp: {
    title: "Usar uma caixa de correio que tens",
    change: "Alterar a caixa de correio",
    note: "Escolhe uma que pertença a este Bot, como uma caixa nova que abriste para ele. {{name}} lê apenas o email novo enviado para o seu endereço e deixa o resto como está.",
    mailbox: "Caixa de correio",
    mailboxHint: "O endereço com que inicias sessão",
    invalid: "Escreve um endereço completo, como ada@empresa.pt.",
    password: "Palavra-passe",
    passwordHint:
      "O Gmail, o iCloud, o Yahoo e a maioria dos serviços com verificação em dois passos pedem aqui uma palavra-passe de app. Crias uma nas definições de segurança da caixa de correio.",
    imap: "Servidor de email recebido (IMAP)",
    smtp: "Servidor de email enviado (SMTP)",
    serverHint: "O teu serviço de email indica ambos nas páginas de ajuda.",
    other: "Escrevem para outro endereço",
    otherHint:
      "Só quando o email desse endereço chega a esta caixa, como um endereço de reencaminhamento do teu domínio. Caso contrário, deixa em branco.",
    submit: "Configurar",
    working: "A iniciar sessão na caixa de correio. Pode demorar um minuto.",
    done: "{{name}} tem agora um endereço de email.",
    failed: "Não foi possível configurar. Tenta novamente.",
  },
  refused: {
    signIn: "A caixa de correio não aceitou este endereço e palavra-passe.",
    unreachable: "O servidor de email não respondeu. Verifica os nomes dos dois servidores.",
    channel:
      "Já há um Bot a responder a esta caixa como app de mensagens. Desativa lá primeiro o Email.",
    missing: "Não foi possível guardar o início de sessão. Tenta novamente.",
    receiver:
      "Esta caixa ainda não mostra quem enviou mesmo um email, por isso um falsificador poderia dar trabalho ao Bot. Envia-lhe pelo menos três emails de dois serviços de email diferentes e tenta novamente. Se continuar assim, usa uma caixa de outro serviço.",
    taken: "Outro Bot já recebe este email. Escolhe outro endereço.",
  },
  turnOff: {
    action: "Retirar o endereço",
    title: "Retirar o endereço?",
    body: "{{name}} deixa de ler e responder a emails, e a palavra-passe da caixa é removida daqui. A caixa de correio mantém o email.",
    confirm: "Retirar",
    done: "Endereço retirado.",
    failed: "Não foi possível retirar. Tenta novamente.",
  },
  others: {
    title: "Emails de outras pessoas",
    note: "Este email não iniciou nada e ninguém recebeu resposta. Fica listado durante 30 dias.",
    empty: "Não chegou mais nenhum email.",
    loadError: "Não foi possível carregar os outros emails.",
    noSubject: "Sem assunto",
    reason: {
      unknown: "Ninguém aqui confirmou este endereço",
      automated: "Enviado por uma máquina, como uma resposta automática de ausência",
      unproven: "Não foi possível verificar o remetente",
      rights: "Esta pessoa não pode dar trabalho ao Bot",
      large: "Maior que {{size}} MB",
      many: "Mais de {{count}} emails desta pessoa numa hora",
    },
    add: "Adicionar o remetente",
    addTitle: "De quem é o endereço?",
    addNote:
      "{{address}} recebe um email com um link. Quando essa pessoa o abrir aqui, com sessão iniciada, o email desse endereço passa a iniciar trabalho. Este email não é tratado, por isso pede-lhe que o envie de novo.",
    person: "Pessoa",
    choose: "Escolhe uma pessoa",
    send: "Enviar o link",
    sent: "O link vai a caminho de {{address}}.",
    delete: "Eliminar",
    deleteLabel: "Eliminar o email “{{subject}}”",
    deleted: "Movido para o lixo da caixa de correio.",
    onlyHere: "Retirado desta lista. O email continua na caixa de correio.",
    deleteFailed: "Não foi possível eliminar. Tenta novamente.",
  },
  my: {
    title: "Os teus endereços de email",
    row: "O email que enviares de um destes para um Bot inicia trabalho",
    intro:
      "Um Bot com endereço de email trabalha no que lhe reencaminhas. Só considera um email teu quando vem de um endereço que confirmaste aqui. O conteúdo fica então na tua conversa, e o remetente e o assunto são guardados durante 90 dias para o teu próximo email na mesma sequência continuar lá.",
    loadError: "Não foi possível carregar os teus endereços.",
    empty: "Ainda não confirmaste nenhum endereço.",
    confirmed: "Confirmado",
    waiting: "À espera de que abras o link",
    remove: "Remover",
    removeLabel: "Remover {{address}}",
    removed: "{{address}} já não inicia trabalho.",
    removeFailed: "Não foi possível remover. Tenta novamente.",
    label: "Adicionar endereço",
    hint: "Recebes um email com um link válido por um dia.",
    add: "Enviar o link",
    sent: "O link vai a caminho de {{address}}.",
    again: "Enviar novamente",
    confirmTitle: "Confirma o teu endereço",
    confirmBody:
      "O email do endereço para onde este link foi enviado passa a iniciar trabalho em teu nome. Confirma só se pediste o link ou se um proprietário o enviou para ti.",
    confirm: "Confirmar",
    done: "O email de {{address}} passa a iniciar trabalho.",
    expired:
      "Este link é demasiado antigo, já foi usado ou foi enviado para a conta de outra pessoa. Pede um novo abaixo.",
    confirmFailed: "Não foi possível confirmar. Tenta novamente.",
  },
  link: {
    noMailbox:
      "Nenhum Bot a quem possas escrever tem ainda um endereço de email, por isso nada pode enviar o link.",
    tooMany:
      "Por agora são demasiados endereços ou links. Tenta novamente daqui a uma hora, ou remove um.",
    taken: "Este endereço já está confirmado numa conta.",
    unsent: "Não foi possível enviar o email. Verifica o endereço e tenta novamente.",
    failed: "Não foi possível enviar o link. Tenta novamente.",
  },
  notice: {
    list: "Emails em teu nome",
    title: {
      unproven: "Chegou um email em teu nome que não foi possível verificar",
      unknown: "Um email em teu nome não iniciou nada",
      automated: "Um email automático em teu nome não iniciou nada",
      rights: "Não podes dar trabalho a {{name}} por email",
      large: "O teu email era demasiado grande para {{name}}",
      many: "Enviaste muitos emails a {{name}} numa hora",
      read: "{{name}} não conseguiu ler o teu email",
      work: "{{name}} não terminou o trabalho do teu email",
      unsent: "A resposta de {{name}} ao teu email pode não ter chegado",
    },
    body: {
      unproven:
        "Nada começou e ninguém recebeu resposta. Se o enviaste, coloca o endereço de {{name}} em Para e envia de novo. Se já lá estava, o teu serviço de email não provou que eras tu, por isso escreve de outro endereço teu. Se não o enviaste, alguém usou o teu endereço.",
      unknown: "Envia-o de novo de um endereço que confirmaste.",
      automated:
        "Não há nada a fazer, a não ser que o tenhas escrito tu. Nesse caso, envia-o de novo como um email novo.",
      rights: "Pede a um proprietário permissão para dar trabalho a este Bot e envia de novo.",
      large:
        "São aceites emails até {{size}} MB. Envia com ficheiros mais pequenos, ou adiciona-os na conversa.",
      many: "Este passou o limite de {{count}} por hora e não foi tratado. Envia-o mais tarde.",
      read: "Já não está na caixa de correio ou não foi possível voltar a verificar o remetente. Envia-o mais uma vez.",
      work: "Abre a conversa para ver até onde chegou, ou envia o email de novo.",
      unsent: "Não foi enviada segunda vez. Podes lê-la na conversa.",
    },
    line: "“{{subject}}” para {{address}}, {{when}}",
    seen: "Concluído",
    seenFailed: "Não foi possível arrumar. Tenta novamente.",
  },
  chat: {
    line: "Email de {{name}}: {{subject}}",
    noSubject: "Email de {{name}}",
    files: "Com ele: {{files}}",
  },
  letter: {
    answer: "{{name}} respondeu a isto no Novogent. A conversa completa: {{url}}",
    confirmSubject: "Confirma o teu endereço de email no Novogent",
    confirm:
      "Olá,\n\nse confirmares {{address}}, podes reencaminhar emails desse endereço para {{name}} e receber a resposta aqui.\n\nAbre este link com sessão iniciada na tua conta do Novogent. É válido durante um dia:\n{{url}}\n\nSe não sabes do que se trata, não faças nada.",
  },
};
