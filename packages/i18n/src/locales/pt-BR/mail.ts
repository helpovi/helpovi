import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "Endereço de e-mail",
  open: "Endereço de e-mail de {{name}}",
  none: "Nenhum ainda",
  intro:
    "Encaminhe um e-mail para {{name}}, escreva acima o que você quer, e a resposta volta na mesma conversa de e-mail, só para você. O trabalho também aparece aqui no app.",
  loadError: "Não foi possível carregar o endereço de e-mail.",
  notSetUp: {
    title: "{{name}} ainda não tem um endereço de e-mail",
    body: "Um proprietário pode configurar um com uma caixa de correio que você já tem.",
  },
  address: {
    copy: "Copiar o endereço",
    copied: "Copiado",
    contact: "Salvar como contato",
    looked: "Verificado {{when}}",
    soon: "A caixa de correio é verificada em até um minuto.",
    behind: "Caixa de correio: {{mailbox}}",
  },
  mine: {
    counts: "Os e-mails que você envia de {{addresses}} iniciam trabalho.",
    none: "Nenhum e-mail seu inicia trabalho ainda. Confirme antes o endereço de que você escreve.",
    open: "Seus endereços de e-mail",
  },
  trouble: {
    signIn:
      "A caixa de correio não aceita mais a senha. Os e-mails esperam lá até você digitar uma nova.",
    unreachable: "Não há conexão com a caixa de correio agora. Os e-mails esperam lá.",
    channel:
      "Este Bot agora responde e-mails como um app de mensagens. Desative o E-mail lá ou remova este endereço.",
    missing: "O login da caixa de correio se perdeu. Configure o endereço de novo.",
  },
  setUp: {
    title: "Usar uma caixa de correio sua",
    change: "Alterar a caixa de correio",
    note: "Use uma que seja deste Bot, como uma caixa nova aberta para ele. {{name}} lê só os e-mails novos enviados para o endereço dele e deixa o resto como está.",
    mailbox: "Caixa de correio",
    mailboxHint: "O endereço com que você entra nela",
    invalid: "Escreva um endereço completo, como ada@company.com.",
    password: "Senha dela",
    passwordHint:
      "Gmail, iCloud, Yahoo e a maioria dos serviços com login em duas etapas pedem aqui uma senha de app. Você a cria nas configurações de segurança da caixa.",
    imap: "Servidor de e-mails recebidos (IMAP)",
    smtp: "Servidor de e-mails enviados (SMTP)",
    serverHint: "Seu serviço de e-mail informa os dois nas páginas de ajuda.",
    other: "As pessoas escrevem para outro endereço",
    otherHint:
      "Só quando os e-mails para esse endereço chegam nesta caixa, como um endereço de encaminhamento do seu domínio. Senão, deixe em branco.",
    submit: "Configurar",
    working: "Entrando na caixa de correio. Isso pode levar um minuto.",
    done: "{{name}} agora tem um endereço de e-mail.",
    failed: "Não foi possível configurar. Tente de novo.",
  },
  refused: {
    signIn: "A caixa de correio não aceitou este endereço e esta senha.",
    unreachable: "O servidor de e-mail não respondeu. Confira os nomes dos dois servidores.",
    channel:
      "Um Bot já responde esta caixa como um app de mensagens. Desative o E-mail lá primeiro.",
    missing: "Não foi possível salvar o login. Tente de novo.",
    receiver:
      "Esta caixa ainda não mostra quem realmente enviou um e-mail, então um falsário poderia passar trabalho ao Bot. Envie para ela pelo menos três e-mails de dois serviços de e-mail diferentes e tente de novo. Se continuar assim, use uma caixa de outro serviço.",
    taken: "Outro Bot já recebe estes e-mails. Escolha outro endereço.",
  },
  turnOff: {
    action: "Remover o endereço",
    title: "Remover o endereço?",
    body: "{{name}} não lê nem responde mais e-mails, e a senha da caixa é removida daqui. A caixa mantém os e-mails.",
    confirm: "Remover",
    done: "Endereço removido.",
    failed: "Não foi possível remover. Tente de novo.",
  },
  others: {
    title: "E-mails de outras pessoas",
    note: "Este e-mail não iniciou nada e ninguém recebeu resposta. Fica na lista por 30 dias.",
    empty: "Não chegou nenhum outro e-mail.",
    loadError: "Não foi possível carregar os outros e-mails.",
    noSubject: "Sem assunto",
    reason: {
      unknown: "Ninguém aqui confirmou este endereço",
      automated: "Enviado por uma máquina, como uma resposta automática de ausência",
      unproven: "Não foi possível verificar o remetente",
      rights: "Esta pessoa não pode passar trabalho ao Bot",
      large: "Maior que {{size}} MB",
      many: "Mais de {{count}} e-mails desta pessoa em uma hora",
    },
    add: "Adicionar o remetente",
    addTitle: "De quem é este endereço?",
    addNote:
      "{{address}} recebe um e-mail com um link. Quando essa pessoa o abrir aqui, depois de entrar, os e-mails desse endereço iniciam trabalho. Este e-mail não é trabalhado, então peça para enviar de novo.",
    person: "Pessoa",
    choose: "Escolher uma pessoa",
    send: "Enviar o link",
    sent: "O link está a caminho de {{address}}.",
    delete: "Excluir",
    deleteLabel: "Excluir o e-mail “{{subject}}”",
    deleted: "Movido para a lixeira da caixa de correio.",
    onlyHere: "Tirado desta lista. O e-mail continua na caixa de correio.",
    deleteFailed: "Não foi possível excluir. Tente de novo.",
  },
  my: {
    title: "Seus endereços de e-mail",
    row: "E-mails que você envia a um Bot de um destes iniciam trabalho",
    intro:
      "Um Bot com endereço de e-mail trabalha no que você encaminha a ele. Ele considera um e-mail seu só quando vem de um endereço que você confirmou aqui. As palavras então ficam na sua conversa, e o remetente e o assunto são guardados por 90 dias para que seu próximo e-mail na mesma conversa continue ali.",
    loadError: "Não foi possível carregar seus endereços.",
    empty: "Você ainda não confirmou nenhum endereço.",
    confirmed: "Confirmado",
    waiting: "Esperando você abrir o link",
    remove: "Remover",
    removeLabel: "Remover {{address}}",
    removed: "{{address}} não inicia mais trabalho.",
    removeFailed: "Não foi possível remover. Tente de novo.",
    label: "Adicionar um endereço",
    hint: "Você recebe um e-mail com um link que funciona por um dia.",
    add: "Enviar o link",
    sent: "O link está a caminho de {{address}}.",
    again: "Enviar de novo",
    confirmTitle: "Confirme seu endereço",
    confirmBody:
      "Os e-mails do endereço para o qual este link foi enviado vão iniciar trabalho em seu nome. Confirme só se você pediu este link ou um proprietário o enviou para você.",
    confirm: "Confirmar",
    done: "Os e-mails de {{address}} agora iniciam trabalho.",
    expired:
      "Este link é antigo demais, já foi usado ou foi enviado para a conta de outra pessoa. Peça um novo abaixo.",
    confirmFailed: "Não foi possível confirmar. Tente de novo.",
  },
  link: {
    noMailbox:
      "Nenhum Bot para quem você pode escrever tem endereço de e-mail ainda, então nada pode enviar o link.",
    tooMany: "São endereços ou links demais por enquanto. Tente de novo em uma hora ou remova um.",
    taken: "Este endereço já está confirmado para uma conta.",
    unsent: "Não foi possível enviar o e-mail. Confira o endereço e tente de novo.",
    failed: "Não foi possível enviar o link. Tente de novo.",
  },
  notice: {
    list: "E-mails em seu nome",
    title: {
      unproven: "Chegou um e-mail em seu nome e não foi possível verificá-lo",
      unknown: "Um e-mail em seu nome não iniciou nada",
      automated: "Um e-mail automático em seu nome não iniciou nada",
      rights: "Você não pode passar trabalho a {{name}} por e-mail",
      large: "Seu e-mail era grande demais para {{name}}",
      many: "Você enviou muitos e-mails a {{name}} em uma hora",
      read: "{{name}} não conseguiu ler seu e-mail",
      work: "{{name}} não terminou o trabalho do seu e-mail",
      unsent: "A resposta de {{name}} ao seu e-mail talvez não tenha chegado",
    },
    body: {
      unproven:
        "Nada começou e ninguém recebeu resposta. Se foi você que enviou, coloque o endereço de {{name}} em Para e envie de novo. Se já estava lá, seu serviço de e-mail não provou que era você, então escreva de outro endereço seu. Se não foi você, alguém usou seu endereço.",
      unknown: "Envie de novo de um endereço que você confirmou.",
      automated:
        "Nada a fazer, a não ser que você mesmo tenha escrito. Então envie de novo como um e-mail novo.",
      rights: "Peça a um proprietário o direito de passar trabalho a este Bot e envie de novo.",
      large:
        "São aceitos e-mails de até {{size}} MB. Envie com arquivos menores ou adicione-os na conversa.",
      many: "Este passou do limite de {{count}} por hora e não foi trabalhado. Envie de novo depois.",
      read: "Ele não está mais na caixa de correio, ou não foi possível verificar o remetente de novo. Envie mais uma vez.",
      work: "Abra a conversa para ver até onde chegou ou envie o e-mail de novo.",
      unsent: "Não foi enviada uma segunda vez. Você pode lê-la na conversa.",
    },
    line: "“{{subject}}” para {{address}}, {{when}}",
    seen: "Concluir",
    seenFailed: "Não foi possível arquivar. Tente de novo.",
  },
  chat: {
    line: "E-mail de {{name}}: {{subject}}",
    noSubject: "E-mail de {{name}}",
    files: "Junto: {{files}}",
  },
  letter: {
    answer: "{{name}} respondeu isto no Novogent. A conversa completa: {{url}}",
    confirmSubject: "Confirme seu endereço de e-mail para o Novogent",
    confirm:
      "Olá,\n\nse você confirmar {{address}}, poderá encaminhar e-mails para {{name}} desse endereço e receber a resposta aqui.\n\nAbra este link depois de entrar na sua própria conta do Novogent. Ele funciona por um dia:\n{{url}}\n\nSe você não sabe do que se trata, não faça nada.",
  },
};
