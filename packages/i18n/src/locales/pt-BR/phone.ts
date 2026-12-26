import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Você entrou como {{name}}",
    workspaces: "Seus espaços de trabalho",
    remove: "Remover deste celular",
    connected: "{{host}} é um Novogent.",
    offline: "{{host}} não respondeu. Confira sua conexão ou se o servidor está ligado.",
    serverTooOld: {
      title: "Este espaço de trabalho precisa de uma atualização",
      body: "{{host}} usa um Novogent mais antigo do que este app aceita. O proprietário pode atualizar na web, em Configurações > Servidor.",
    },
    appTooOld: {
      title: "Este app precisa de uma atualização",
      reopen: "{{host}} usa um Novogent mais novo e tem a atualização. Feche o app e abra de novo.",
      install:
        "{{host}} usa um Novogent mais novo do que este app aceita. Instale o app mais recente e abra de novo.",
    },
  },
  signIn: {
    title: "Entrar em {{host}}",
    waiting: "Entre lá e aprove este código. O app entra sozinho.",
    wrongPassword: "O e-mail ou a senha está errado.",
    tooMany: "Tentativas demais. Espere um minuto e tente de novo.",
    denied: "O login foi recusado no navegador.",
    expired: "O código expirou antes de ser aprovado. Tente de novo.",
    failed: "O login não funcionou. Confira a conexão e tente de novo.",
  },
  pair: {
    scan: "Escanear um código",
    where:
      "Em um computador com seu login, abra Configurações > Login e segurança e mostre um código.",
    body: "Continue só se você acabou de escanear um código do seu próprio Novogent.",
    noCamera:
      "O app não tem permissão para usar a câmera. Permita nas configurações do celular ou digite o endereço.",
    unreachable: "{{host}} não respondeu. Confira se o celular está online e consegue acessá-lo.",
    used: "Este código expirou ou já foi usado. Mostre um novo e escaneie.",
    other:
      "Este código é de outra conta em {{host}}. Para trocar de conta neste celular, saia lá primeiro.",
    failed: "O login não funcionou. Tente de novo.",
  },
  lock: {
    title: "Bloqueio do app",
    body: "O app pede seu rosto, sua digital ou o código quando você volta a ele, e o seletor de apps esconde o conteúdo.",
    bodyAndroid:
      "O app pede seu rosto, sua digital ou o bloqueio de tela quando você volta a ele. O seletor de apps esconde o conteúdo, e as capturas de tela do app ficam desativadas.",
    noPasscode: "Defina primeiro um bloqueio de tela nas configurações do celular.",
    locked: "O Novogent está bloqueado",
    unlock: "Desbloquear",
    ask: "Desbloquear o Novogent",
  },
  files: {
    from: "De onde?",
    library: "Fotos e vídeos",
    camera: "Tirar foto",
    documents: "Arquivos",
    paste: "Colar imagem",
    noPicture: "Não há nenhuma imagem na área de transferência.",
    noCamera: "O app não tem permissão para usar a câmera. Permita nas configurações do celular.",
    notRead: "Não foi possível ler o arquivo. Tente de novo.",
    sending: "{{percent}}%",
    share: "Salvar ou compartilhar",
    shareNamed: "Salvar ou compartilhar {{name}}",
    openElsewhere: "Abrir em outro app",
    noApp: "Nenhum app neste celular abre {{name}}.",
    refused: "Você não pode abrir este arquivo.",
    options: "Filtrar e ordenar",
    seek: "Posição em {{name}}",
    zoom: "Faça o gesto de pinça ou toque duas vezes para olhar de perto.",
  },
  push: {
    blocked:
      "Seu celular bloqueia as notificações do Novogent. Permita nas configurações do celular e depois ative aqui.",
    noPush:
      "Este celular não conseguiu se registrar para notificações no Google Play. Tente de novo mais tarde.",
    general: "Você tem novidades. Abra o Novogent para ver.",
    sending: "Enviando sua resposta",
    failed: "Sua resposta não foi aceita. Abra o Novogent para responder.",
    gone: "Aquilo de que esta notificação tratava não está mais aqui.",
    channel: {
      requests: "Pedidos e decisões",
      messages: "Mensagens",
      calls: "Chamadas perdidas",
      routines: "Rotinas",
      company: "Trabalho e orçamento",
    },
  },
  progress: {
    channel: "Bots trabalhando",
    stopping: "Parando",
    failed: "Não foi possível parar. Abra o Novogent",
  },
  board: {
    choose: "Escolher",
  },
  chat: {
    select: "Selecionar texto",
    selectHint: "Segure uma palavra e arraste até a última que quiser.",
    emojiHint: "Digite qualquer emoji do teclado.",
  },
  groups: {
    link: {
      title: "Este celular não conhece esse espaço de trabalho",
      body: "O link é de {{host}}. Adicione esse espaço de trabalho, entre nele e abra o link de novo.",
    },
  },
  cards: {
    frameAsks: "Deixar esta página continuar?",
    frameOpens: "Abrir este endereço?",
    frameSends: "Enviar isto ao Bot?",
    frameYes: "Continuar",
  },
  company: {
    moveUnder: "Mover para outra pessoa",
    moved: "{{name}} agora responde a {{to}}.",
    movedToTop: "{{name}} agora não responde a ninguém.",
  },
  abilities: {
    toApp: "Voltando ao app para terminar o login em {{service}}.",
    openApp: "Abrir o app",
    shareCode: "Salvar ou compartilhar o código",
    codeName: "código",
    shareFailed: "Não foi possível compartilhar o código. Tente de novo.",
  },
  settings: {
    textSize: "Segue o tamanho do texto nas configurações do celular.",
    otherPerson: "Outra pessoa entrou lá. Entre com sua própria conta.",
    passkeyInBrowser: "Abre este espaço de trabalho no navegador do celular.",
    pairAnother: "Entre em outro celular sem digitar endereço nem senha.",
    sendLink: "Enviar o link",
    openPhoneSettings: "Abrir as configurações do celular",
    notifyAlways:
      "O Novogent avisa quando um Bot termina, precisa de você ou tem novidades de uma rotina, mesmo fechado.",
    notifyWhileOpen:
      "O Novogent avisa quando um Bot termina, precisa de você ou tem novidades de uma rotina, enquanto o app está aberto. Depois de fechado, nada chega aqui.",
    notifyUnsupported:
      "Este celular não tem os serviços do Google Play, que entregam notificações, então nenhuma chega aqui.",
    menuHint:
      "Mova uma página ou um grupo com o botão de opções. Páginas ocultas continuam em Mais.",
    menuEmpty: "Nenhuma página ainda. Mova uma para cá com o botão de opções.",
    menuAllShown: "Todas as páginas estão no menu.",
    moveTo: "Mover para {{name}}",
    colour: {
      title: "Escolher uma cor",
      use: "Usar esta cor",
      hue: "Matiz",
      saturation: "Saturação",
      brightness: "Brilho",
    },
  },
  voice: {
    micDenied:
      "O app não tem permissão para usar o microfone. Permita nas configurações do celular. Você ainda pode digitar.",
    paused: "Outra coisa no celular tomou o som. A chamada está em espera.",
    resume: "Continuar a chamada",
    speed: "Velocidade de reprodução {{speed}}",
    tooLong: "Esta gravação é longa demais para tocar aqui. Abra em Arquivos.",
    gestures:
      "Toque para clicar, segure para o botão direito e arraste para selecionar. Dois dedos rolam, e o gesto de pinça aplica zoom.",
    whole: "Mostrar a tela inteira",
  },
  apps: {
    saves: "Salvar este arquivo?",
    noMicrophone:
      "O app não tem permissão para usar o microfone. Permita nas configurações do celular e tente de novo.",
  },
  server: {
    workspaceThere:
      "Este espaço de trabalho abre só no computador do próprio servidor. Configure o acesso remoto nas configurações dele para abrir aqui.",
    copyCode: "Copiar o código",
    codeCopied: "Copiado",
    sendThere: "Enviar a outro dispositivo",
    leavingPhone:
      "Este celular vai perder o espaço de trabalho em {{address}}. Depois, abra aqui em {{next}}.",
    leavingPhoneThere:
      "Este celular vai perder o espaço de trabalho. Depois ele abre só no computador do próprio servidor, em http://localhost:{{port}}.",
    elsewhere: "O Novogent está mudando para um endereço novo. Abra lá em instantes.",
    onlyThere: "O Novogent agora abre só no computador do próprio servidor. Use este endereço lá.",
    notThereYet:
      "Nada responde no endereço novo a partir deste celular ainda. Tente de novo em instantes.",
  },
  notFound: {
    title: "Esta página não existe",
    home: "Ir para o início",
  },
};
