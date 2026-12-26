import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Sessão iniciada como {{name}}",
    workspaces: "Os teus espaços de trabalho",
    remove: "Remover deste telemóvel",
    connected: "Em {{host}} há um Novogent.",
    offline: "{{host}} não respondeu. Verifica a ligação ou se o servidor está ligado.",
    serverTooOld: {
      title: "Este espaço de trabalho precisa de uma atualização",
      body: "{{host}} usa um Novogent mais antigo do que o que esta app suporta. O proprietário pode atualizá-lo na Web, em Definições > Servidor.",
    },
    appTooOld: {
      title: "Esta app precisa de uma atualização",
      reopen:
        "{{host}} usa um Novogent mais recente e já tem a atualização. Fecha a app e volta a abri-la.",
      install:
        "{{host}} usa um Novogent mais recente do que o que esta app suporta. Instala a app mais recente e volta a abri-la.",
    },
  },
  signIn: {
    title: "Iniciar sessão em {{host}}",
    waiting: "Inicia sessão lá e aprova este código. A app inicia sessão por conta própria.",
    wrongPassword: "O email ou a palavra-passe estão errados.",
    tooMany: "Demasiadas tentativas. Espera um minuto e tenta novamente.",
    denied: "O início de sessão foi recusado no browser.",
    expired: "O código expirou antes de ser aprovado. Tenta novamente.",
    failed: "O início de sessão não resultou. Verifica a ligação e tenta novamente.",
  },
  pair: {
    scan: "Ler um código",
    where:
      "Num computador onde tenhas sessão iniciada, abre Definições > Início de sessão e segurança e mostra um código.",
    body: "Continua só se acabaste de ler um código do teu próprio Novogent.",
    noCamera:
      "A app não pode usar a câmara. Permite-o nas definições do telemóvel, ou introduz o endereço.",
    unreachable: "{{host}} não respondeu. Confirma que o telemóvel está online e consegue aceder.",
    used: "Este código expirou ou já foi usado. Mostra um novo e lê-o.",
    other:
      "Este código é de outra conta em {{host}}. Para mudar de conta neste telemóvel, termina primeiro a sessão lá.",
    failed: "O início de sessão não resultou. Tenta novamente.",
  },
  lock: {
    title: "Bloqueio da app",
    body: "A app pede o rosto, a impressão digital ou o código quando voltas a ela, e o seletor de apps esconde o conteúdo.",
    bodyAndroid:
      "A app pede o rosto, a impressão digital ou o bloqueio de ecrã quando voltas a ela. O seletor de apps esconde o conteúdo e não é possível fazer capturas de ecrã da app.",
    noPasscode: "Define primeiro um bloqueio de ecrã nas definições do telemóvel.",
    locked: "O Novogent está bloqueado",
    unlock: "Desbloquear",
    ask: "Desbloquear o Novogent",
  },
  files: {
    from: "De onde?",
    library: "Fotografias e vídeos",
    camera: "Tirar fotografia",
    documents: "Ficheiros",
    paste: "Colar imagem",
    noPicture: "Não há nenhuma imagem na área de transferência.",
    noCamera: "A app não pode usar a câmara. Permite-o nas definições do telemóvel.",
    notRead: "Não foi possível ler esse ficheiro. Tenta novamente.",
    sending: "{{percent}}%",
    share: "Guardar ou partilhar",
    shareNamed: "Guardar ou partilhar {{name}}",
    openElsewhere: "Abrir noutra app",
    noApp: "Nenhuma app neste telemóvel abre {{name}}.",
    refused: "Não tens permissão para abrir este ficheiro.",
    options: "Filtrar e ordenar",
    seek: "Posição em {{name}}",
    zoom: "Afasta dois dedos ou toca duas vezes para ver mais de perto.",
  },
  push: {
    blocked:
      "O teu telemóvel bloqueia as notificações do Novogent. Permite-as nas definições do telemóvel e depois ativa isto.",
    noPush:
      "Este telemóvel não conseguiu registar-se para notificações no Google Play. Tenta mais tarde.",
    general: "Tens novidades. Abre o Novogent para as ver.",
    sending: "A enviar a tua resposta",
    failed: "A resposta não foi aceite. Abre o Novogent para responder.",
    gone: "Aquilo a que esta notificação se referia já não está aqui.",
    channel: {
      requests: "Pedidos e decisões",
      messages: "Mensagens",
      calls: "Chamadas perdidas",
      routines: "Rotinas",
      company: "Trabalho e orçamento",
    },
  },
  progress: {
    channel: "Bots a trabalhar",
    stopping: "A parar",
    failed: "Não foi possível parar. Abre o Novogent",
  },
  board: {
    choose: "Escolher",
  },
  chat: {
    select: "Selecionar texto",
    selectHint: "Mantém premida uma palavra e arrasta até à última que queres.",
    emojiHint: "Escreve qualquer emoji no teclado.",
  },
  groups: {
    link: {
      title: "Este telemóvel não conhece esse espaço de trabalho",
      body: "O link pertence a {{host}}. Adiciona esse espaço de trabalho, inicia sessão e volta a abrir o link.",
    },
  },
  cards: {
    frameAsks: "Deixar esta página continuar?",
    frameOpens: "Abrir este endereço?",
    frameSends: "Enviar isto ao Bot?",
    frameYes: "Continuar",
  },
  company: {
    moveUnder: "Mover para baixo de outra pessoa",
    moved: "{{name}} reporta agora a {{to}}.",
    movedToTop: "{{name}} já não reporta a ninguém.",
  },
  abilities: {
    toApp: "A voltar à app para concluir o início de sessão em {{service}}.",
    openApp: "Abrir a app",
    shareCode: "Guardar ou partilhar o código",
    codeName: "código",
    shareFailed: "Não foi possível partilhar o código. Tenta novamente.",
  },
  settings: {
    textSize: "Segue o tamanho de texto nas definições do telemóvel.",
    otherPerson: "Alguém iniciou sessão lá com outra conta. Inicia sessão com a tua.",
    passkeyInBrowser: "Abre este espaço de trabalho no browser do telemóvel.",
    pairAnother: "Inicia sessão noutro telemóvel sem escrever endereço nem palavra-passe.",
    sendLink: "Enviar o link",
    openPhoneSettings: "Abrir as definições do telemóvel",
    notifyAlways:
      "O Novogent avisa-te quando um Bot termina, precisa de ti ou tem novidades de uma rotina, mesmo com a app fechada.",
    notifyWhileOpen:
      "O Novogent avisa-te quando um Bot termina, precisa de ti ou tem novidades de uma rotina, enquanto a app está aberta. Depois de fechada, nada chega aqui.",
    notifyUnsupported:
      "Este telemóvel não tem os serviços do Google Play, que transportam as notificações, por isso nenhuma chega aqui.",
    menuHint:
      "Move uma página ou um grupo com o botão de opções. As páginas ocultas ficam em Mais.",
    menuEmpty: "Ainda não há páginas. Move uma para aqui com o botão de opções.",
    menuAllShown: "Todas as páginas estão no menu.",
    moveTo: "Mover para {{name}}",
    colour: {
      title: "Escolhe uma cor",
      use: "Usar esta cor",
      hue: "Matiz",
      saturation: "Saturação",
      brightness: "Luminosidade",
    },
  },
  voice: {
    micDenied:
      "A app não pode usar o microfone. Permite-o nas definições do telemóvel. Ainda podes escrever.",
    paused: "Outra coisa no telemóvel ocupou o som. A chamada está em espera.",
    resume: "Continuar a chamada",
    speed: "Velocidade de reprodução {{speed}}",
    tooLong: "Esta gravação é demasiado longa para reproduzir aqui. Abre-a em Ficheiros.",
    gestures:
      "Toca para clicar, mantém premido para clicar com o botão direito e arrasta para selecionar. Com dois dedos deslizas e, ao afastá-los ou juntá-los, amplias ou reduzes.",
    whole: "Mostrar o ecrã inteiro",
  },
  apps: {
    saves: "Guardar este ficheiro?",
    noMicrophone:
      "A app não pode usar o microfone. Permite-o nas definições do telemóvel e tenta novamente.",
  },
  server: {
    workspaceThere:
      "Este espaço de trabalho só abre no computador do próprio servidor. Configura o acesso remoto nas definições de lá para o abrires aqui.",
    copyCode: "Copiar o código",
    codeCopied: "Copiado",
    sendThere: "Enviar para outro dispositivo",
    leavingPhone:
      "Este telemóvel vai deixar de aceder ao espaço de trabalho em {{address}}. Depois, abre-o aqui em {{next}}.",
    leavingPhoneThere:
      "Este telemóvel vai deixar de aceder ao espaço de trabalho. Depois só abre no computador do próprio servidor, em http://localhost:{{port}}.",
    elsewhere: "O Novogent está a mudar para um novo endereço. Abre-o lá daqui a pouco.",
    onlyThere: "O Novogent agora só abre no computador do próprio servidor. Usa este endereço lá.",
    notThereYet:
      "Ainda nada responde no novo endereço a partir deste telemóvel. Tenta novamente daqui a pouco.",
  },
  notFound: {
    title: "Esta página não existe",
    home: "Ir para o início",
  },
};
