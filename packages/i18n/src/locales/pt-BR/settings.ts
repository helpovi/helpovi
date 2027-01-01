import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "Configurações",
  loadError: "Sem conexão com o servidor. Confira se ele está em execução e tente de novo.",
  hermesOffline: "Sem conexão com o Hermes. Confira se ele está em execução e tente de novo.",
  repair: {
    intro:
      "O reparo localiza o Hermes de novo, atualiza o serviço de gateway e verifica a conexão. Os dados do seu espaço de trabalho ficam como estão.",
    start: "Reparar a conexão",
    running: "Reparando…",
    reason: "Resposta do Hermes",
    done: "Conexão reparada. O Helpovi voltou a falar com o Hermes.",
    restarting: "Conexão reparada. O Helpovi está reiniciando para usá-la…",
    notDone:
      "O Helpovi ainda está sem conexão com o Hermes. As últimas etapas acima mostram o motivo.",
    failed: "O reparo parou antes de terminar. Tente de novo.",
    notInstalled: "Este servidor não roda em uma instalação que o Helpovi consiga reparar.",
  },
  readOnly: "Só um proprietário pode alterar isto.",
  mainBot: {
    fallback: "Seu Bot principal",
  },
  sections: {
    label: "Seções das configurações",
    setup: "Configuração",
    account: "Conta",
    company: "Espaço",
    models: "Modelos",
    notifications: "Notificações",
    security: "Segurança",
    assistants: "Assistentes de IA",
    remoteAccess: "Acesso remoto",
    backups: "Backups",
    memory: "Memória",
    server: "Servidor",
    changes: "Histórico de alterações",
    deleted: "Excluídos",
    about: "Sobre",
  },
  groups: {
    you: "Você",
    workspace: "Espaço de trabalho e Bots",
    server: "Servidor e acesso",
  },
  search: {
    label: "Buscar configurações",
    results: "Configurações encontradas",
    found_one: "{{count}} configuração encontrada",
    found_many: "{{count}} de configurações encontradas",
    found_other: "{{count}} configurações encontradas",
    none: "Nenhuma configuração encontrada. Tente outra palavra.",
    everywhere: "Buscar em todo o Helpovi",
  },
  frame: {
    person: "{{name}}, {{title}}",
    line: "{{company}} · {{person}}",
  },
  index: {
    titleEmail: "{{title}} · {{email}}",
    services_one: "{{count}} serviço",
    services_many: "{{count}} de serviços",
    services_other: "{{count}} serviços",
    quiet: "Silêncio das {{start}} às {{end}}",
    devices_one: "{{count}} dispositivo",
    devices_many: "{{count}} de dispositivos",
    devices_other: "{{count}} dispositivos",
    version: "Versão {{version}}",
    serverHealthy: "Tudo em ordem",
    serverDegraded: "Precisa de atenção",
    serverUnreachable: "Sem conexão com o Hermes",
  },
  account: {
    title: "Conta",
    intro: "As pessoas deste espaço de trabalho veem seu nome e sua foto.",
  },
  company: {
    title: "Espaço de trabalho",
    intro: "Todo mundo neste espaço de trabalho vê o mesmo nome, a mesma cor e o mesmo logo.",
    name: "Nome",
    nameHint: "Aparece ao lado do ícone do espaço de trabalho, nos menus e na página Espaço.",
    nameFailed: "O nome não foi salvo. Tente de novo.",
    saveName: "Salvar nome",
    timeZone: "Fuso horário",
    timeZoneNote:
      "As novas rotinas e os relatórios semanais seguem este fuso. As rotinas que já existem mantêm o delas.",
    timeZoneFailed: "O fuso horário não foi salvo. Tente de novo.",
    contents: "Neste espaço de trabalho",
    teams: "Equipes",
    budget: "Orçamento",
    monthlyLimit: "Limite mensal",
    noLimit: "Nenhum",
    spent: "Gastos do mês",
    spentShare: "{{spent}} · {{share}}%",
  },
  rows: {
    models: "Modelos",
    modelsNone: "Nenhum ainda",
    bots: "Bots",
    people: "Pessoas",
    transfer: "Mudança e transferência",
    backupsOn: "Ativados",
    backupsOff: "Desativados",
  },
  chat: {
    title: "Conversa",
    steps: "Mostrar as etapas enquanto um Bot trabalha",
    stepsNote: "Quando desativado, só a última etapa aparece. Toque nela para ver todas.",
    lookout: "Notas à parte enquanto um Bot trabalha",
    lookoutNote:
      "Quando um Bot termina um trabalho mais longo para você, uma leitura rápida da conversa pode destacar algo que você não ia querer perder. Ela usa o modelo do próprio Bot.",
    suggest: "Sugerir minha próxima mensagem",
    suggestNote:
      "Depois de uma resposta, a caixa de mensagem vazia mostra o que você pode pedir em seguida. Só é enviado quando você envia. Cada sugestão é mais um pedido curto ao modelo do próprio Bot, que custa um pouco.",
  },
  appearance: {
    title: "Aparência",
    theme: "Tema",
    system: "Sistema",
    light: "Claro",
    dark: "Escuro",
    sample: "A",
    textSize: "Tamanho do texto",
    small: "Texto pequeno",
    default: "Tamanho padrão do texto",
    large: "Texto grande",
    larger: "Texto maior",
    largest: "Tamanho máximo do texto",
    note: "Fica salvo na sua conta e vale em todos os dispositivos em que você entrar.",
    columnsNote: "Só a página fica na tela. Traga-as de volta com {{keys}}",
    companyColour: "Cor do espaço de trabalho",
    companyColourNote:
      "O ícone no topo do menu usa esta cor para todo mundo. Escolha uma que ajude a diferenciar seus espaços de trabalho.",
    companyColourFailed: "Não foi possível alterar a cor. Tente de novo.",
    companyLogo: "Logo do espaço de trabalho",
    companyLogoNote:
      "Todo mundo vê este logo à esquerda em telas largas, na aba do navegador e na lista de espaços de trabalho do app para computador.",
    companyLogoFailed: "Não foi possível alterar o logo. Tente de novo.",
  },
  picture: {
    choose: "Escolher imagem",
    change: "Alterar",
    remove: "Remover",
    unreadable:
      "O Helpovi não consegue abrir este arquivo como imagem. Escolha um PNG, JPEG, WebP ou SVG.",
  },
  profile: {
    title: "Perfil",
    picture: "Sua foto",
    pictureNote: "Todo mundo neste espaço de trabalho vê sua foto ao lado do seu nome.",
    pictureFailed: "Não foi possível alterar a foto. Tente de novo.",
    name: "Nome",
    nameHint: "O nome que as pessoas veem neste espaço de trabalho.",
    nameEmpty: "Escreva um nome.",
    nameFailed: "Não foi possível alterar o nome. Tente de novo.",
    save: "Salvar",
    email: "E-mail",
  },
  language: {
    title: "Idioma",
    beta: "{{name}} (beta)",
  },
  timeZone: {
    title: "Fuso horário",
    note: "Os horários aparecem e são definidos neste fuso.",
    device: "Automático ({{zone}})",
    server: "Horário do servidor",
    company: "Horário do espaço de trabalho",
  },
  signOut: "Sair",
  signingOut: "Saindo…",
  signOutFailed: "Não foi possível sair. Confira sua conexão e tente de novo.",
  backups: {
    title: "Backups",
    intro:
      "Nos horários que você definir, o Helpovi faz backup dos registros, das contas, da pasta de trabalho e da memória do espaço de trabalho. Também entram os Bots, as conversas e as rotinas de cada computador conectado.",
    unavailable:
      "Este servidor roda sem uma pasta de instalação, então não faz backups. Pare o Helpovi e copie você a pasta de dados dele.",
    unavailableRestore:
      "Para voltar a um estado anterior, pare o Helpovi, coloque de volta a pasta de dados da sua própria cópia e inicie de novo.",
    off: {
      title: "Faça backup do espaço de trabalho automaticamente",
      body: "Cada backup é criptografado com uma chave de recuperação que só você tem. Sem a chave, ninguém abre um backup, nem o Helpovi.",
      start: "Ativar backups",
      bodyKept:
        "Os backups continuam com a chave de recuperação que você já salvou. Se não tiver mais a chave, crie uma nova.",
      resume: "Ativar com a chave salva",
    },
    key: {
      title: "Sua chave de recuperação",
      body: "Guarde em um gerenciador de senhas ou imprima e deixe em lugar seguro. Ela abre todos os backups feitos de agora em diante. O Helpovi não fica com uma cópia e não pode mostrar a chave de novo.",
      replacing:
        "Os backups feitos antes continuam abrindo só com a chave antiga. Fique com ela enquanto eles existirem.",
      copy: "Copiar",
      copied: "Copiada",
      save: "Salvar como arquivo",
      fileName: "helpovi-chave-de-recuperacao.txt",
      fileText:
        "# Chave de recuperação do Helpovi\n# Abre os backups feitos com ela: helpovi restore --key-file <este arquivo> ou age -d -i <este arquivo>.\n{{key}}\n",
      saved: "Salvei a chave de recuperação",
      turnOn: "Ativar backups",
      useNew: "Usar a nova chave",
      cancel: "Cancelar",
      failed: "Não foi possível criar a chave. Tente de novo.",
      gone: "Outra chave de recuperação foi criada depois desta, então os backups não usam esta. Crie uma nova chave e salve.",
    },
    status: {
      title: "Status",
      last: "Último backup",
      never: "Nenhum ainda",
      next: "Próximo backup",
      soon: "Em alguns minutos",
      running: "Fazendo backup",
      now: "Fazer backup agora",
      failed: "O último backup falhou",
    },
    steps: {
      hermes: "Fazendo backup dos Bots",
      database: "Fazendo backup dos registros do Helpovi",
      memory: "Fazendo backup da memória",
      archive: "Criptografando o backup",
      folder: "Copiando para a pasta",
      s3: "Enviando para o armazenamento",
    },
    problems: {
      off: "Os backups ainda não têm uma chave de recuperação.",
      notInstalled: "Este servidor não faz backups.",
      busy: "Outro backup ou restauração está em andamento. Tente de novo quando terminar.",
      changed:
        "Havia Bots trabalhando enquanto o backup era feito, então nenhum backup foi mantido. Tente de novo quando terminarem.",
      hermes:
        "O Hermes não conseguiu fazer o próprio backup. Confira se ele está em execução e tente de novo.",
      database: "Não foi possível ler os registros do Helpovi.",
      archive: "Não foi possível gravar o backup. Confira o espaço livre no disco do servidor.",
    },
    missingMachines:
      "Faltam no último backup os dados de um ou mais computadores pareados. Reconecte esses computadores e faça outro backup antes de restaurar o espaço de trabalho.",
    missingMemory:
      "O banco de dados da memória ficou fora do último backup porque o serviço de memória estava parado. Veja em Configurações > Memória.",
    missingHermesFiles: "O Hermes deixou alguns arquivos fora do último backup. O resto está nele.",
    missingMemoryElsewhere:
      "A memória roda como um serviço próprio que o Helpovi não consegue copiar daqui, então o banco de dados dela não está no backup. Faça backup onde ele roda. Uma restauração o deixa como está.",
    sameVolume:
      "O Helpovi roda em um contêiner, e estes backups estão no mesmo volume que o espaço de trabalho. Se esse volume se perder, eles também se perdem. Configure abaixo Copiar para armazenamento S3 ou baixe um backup e guarde em outro lugar.",
    leftOut: {
      title: "Fora do backup",
      signIns:
        "Os sites em que os Bots estão com login no navegador. Depois de uma restauração, entre neles de novo.",
      downloads:
        "O que as ferramentas dos Bots podem baixar de novo, como modelos locais, programas e caches. O primeiro uso depois de uma restauração demora mais.",
      memory: "O banco de dados de um serviço de memória que o próprio Helpovi não executa.",
    },
    folderFailed: "Não foi possível copiar o último backup para a pasta.",
    s3Failed: "Não foi possível enviar o último backup para o armazenamento.",
    kept: {
      title: "No servidor",
      footer_one:
        "Em {{location}}, no servidor. Cada local mantém {{count}} backup, o mais recente.",
      footer_many: "Em {{location}}, no servidor. Cada local mantém os {{count}} mais recentes.",
      footer_other: "Em {{location}}, no servidor. Cada local mantém os {{count}} mais recentes.",
      incomplete: "Backup incompleto",
      memory: "com memória",
      beforeRestore: "feito antes de uma restauração",
      download: "Baixar o backup de {{date}}",
      none: "O primeiro backup aparece aqui quando ficar pronto.",
    },
    schedule: {
      title: "Quando",
      shortcuts: "Atalhos",
      nightly: "Toda noite às 04:00",
      sixHours: "A cada 6 horas",
      hourly: "A cada hora",
      weekly: "Domingos às 04:00",
      custom: "Personalizado",
      clock: "No horário do servidor ({{zone}}).",
      label: "Expressão cron",
      hint: "Minuto, hora, dia do mês, mês e dia da semana, no horário do servidor ({{zone}}).",
      next: "Próximos: {{runs}}.",
      invalid:
        "Este agendamento não funciona. Escreva cinco campos, como 0 4 * * * para toda noite às 04:00.",
      save: "Salvar",
      footer:
        "Se o servidor estiver desligado na hora de um backup, ele faz o backup assim que voltar. Para fazer um a qualquer momento, use “Fazer backup agora”.",
    },
    keep: {
      title: "Quantos manter",
      label: "Backups mantidos em cada local",
      roomLabel: "Espaço máximo que ocupam em cada local, em GB",
      roomHint:
        "Deixe em branco para não ter limite. Os mais antigos saem primeiro, e o mais recente fica mesmo que passe do limite.",
      roomInvalid: "Digite um número inteiro de GB ou deixe em branco.",
      hint: "O mais antigo sai quando um novo é feito.",
      invalid: "Digite um número inteiro de 1 a {{max}}.",
      save: "Salvar",
    },
    folder: {
      title: "Copiar para uma pasta",
      footer:
        "Uma pasta no computador do servidor, como outro disco ou uma pasta que um app de sincronização envia para a nuvem. Cada backup também é copiado para lá.",
      label: "Pasta",
      hint: "O caminho completo de uma pasta que já existe, como /mnt/backup/helpovi",
      none: "Nenhuma",
      save: "Salvar",
      remove: "Parar de copiar",
      unwritable:
        "O Helpovi não consegue gravar nesta pasta. Confira se ela existe e se o servidor tem permissão para gravar nela.",
    },
    s3: {
      title: "Copiar para armazenamento S3",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2 ou qualquer armazenamento com a API S3. Cada backup também é enviado para lá, criptografado.",
      endpoint: "Endpoint",
      endpointHint:
        "Como https://<account>.r2.cloudflarestorage.com ou https://s3.eu-central-1.amazonaws.com",
      region: "Região",
      regionHint: "auto para o Cloudflare R2",
      bucket: "Bucket",
      prefix: "Pasta no bucket",
      prefixHint: "Opcional, terminada em /, como helpovi/",
      accessKeyId: "Access key ID",
      secretAccessKey: "Secret access key",
      secretKept: "Deixe em branco para manter a que já está salva",
      save: "Verificar e salvar",
      remove: "Parar de enviar",
      refused:
        "O armazenamento recusou as chaves ({{code}}). Confira o bucket e as permissões da chave.",
      unreachable: "Sem conexão com o armazenamento. Confira o endpoint.",
      needsSecret: "Digite a Secret access key.",
    },
    recovery: {
      title: "Chave de recuperação",
      newKey: "Criar nova chave de recuperação",
      newKeyHint: "Caso outra pessoa possa ter visto a atual",
    },
    turnOff: "Desativar backups",
    turnedOff: "Os backups estão desativados",
    undo: "Desfazer",
    saved: "Configurações de backup salvas",
    row: {
      failed: "O último backup falhou",
      copyFailed: "A última cópia falhou",
    },
    tell: {
      title: "Os backups não estão funcionando",
      copyTitle: "Os backups não estão sendo copiados",
      body: "{{why}} O Helpovi tenta de novo no próximo horário agendado. Veja o que é preciso em [Configurações > Backups](/settings/backups).",
    },
    restore: {
      title: "Restauração",
      footer:
        "Antes, o Helpovi faz um backup deste servidor, para você poder desfazer a restauração. Restaurar substitui os dados do espaço de trabalho e encerra a sessão de todo mundo. Um Bot retirado de alguém depois do backup continua retirado. Em um computador novo, no começo só os proprietários continuam com os próprios Bots. Para devolver os de todo mundo de uma vez, use Desfazer em “Alterações recentes no organograma”, na página Organograma.",
      pairing:
        "Em cada computador pareado, abra o app do Helpovi para computador. Use o arquivo desse computador, que está no backup restaurado, e um novo código de pareamento do espaço de trabalho.",
      start: "Restaurar um backup",
      startHint: "Do servidor, da pasta, do armazenamento ou de um arquivo neste dispositivo",
      container:
        "Aqui o Helpovi roda em um contêiner. Uma restauração para o contêiner e coloca o backup no lugar quando ele inicia de novo. Docker e Coolify iniciam sozinhos, a menos que a política de reinício esteja desativada. Nesse caso, inicie você.",
      noService: {
        title: "Este servidor não consegue se reiniciar",
        body: "O Helpovi para enquanto restaura um backup, e aqui nenhum serviço o inicia de novo. No computador do servidor, execute helpovi restore com o arquivo do backup.",
      },
      last: "Última restauração",
      stages: {
        fetching: "Baixando o backup do armazenamento",
        opening: "Abrindo o backup",
        undoPoint: "Fazendo backup dos dados atuais, para poder desfazer a restauração",
        stopping: "Parando o Helpovi e os Bots",
        hermes: "Restaurando os Bots",
        database: "Restaurando os registros do Helpovi",
        workspace: "Restaurando a pasta de trabalho",
        memory: "Restaurando a memória",
        starting: "Iniciando o Helpovi de novo",
      },
      restarting:
        "O Helpovi fica parado durante a restauração. Esta página continua sozinha quando ele voltar.",
      done: "Este servidor foi restaurado com o backup de {{date}}.",
      undo: "Para desfazer, restaure o backup feito logo antes ({{backup}}) com a mesma chave de recuperação.",
      changedUndo:
        "Parte do backup já foi restaurada. Para voltar atrás, restaure o backup feito logo antes ({{backup}}) com a mesma chave de recuperação.",
      hermesNote: "O Hermes deixou alguns arquivos de fora.",
      hermesSays: "Resposta do Hermes",
      workspaceAside: "A pasta de trabalho que estava aqui agora fica em {{folder}}, no servidor.",
      memoryFailed:
        "Não foi possível restaurar a memória. Veja o que falta em Configurações > Memória.",
      signIn:
        "O Helpovi voltou com as contas do backup. Entre com uma delas, com a senha daquela época, para ver como a restauração terminou.",
      signInAction: "Entrar",
      notBack:
        "O Helpovi ainda não voltou. Recarregue esta página em alguns minutos. Se continuar fora, inicie o Helpovi, ou o contêiner em que ele roda, no computador do servidor.",
      problems: {
        notInstalled: "Este servidor não tem uma instalação para restaurar.",
        noService:
          "Nenhum serviço inicia este servidor de novo depois de uma restauração. Execute helpovi restore no computador do servidor.",
        busy: "Um backup ou outra restauração está em andamento. Tente de novo quando terminar.",
        updating: "O Hermes está sendo atualizado. Restaure quando a atualização terminar.",
        noFile: "O backup não está mais onde estava. Escolha de novo.",
        fetch:
          "Não foi possível baixar o backup do armazenamento. Confira a seção “Copiar para armazenamento S3” e tente de novo.",
        wrongKey: "Esta chave de recuperação não abre o backup.",
        notABackup:
          "O Helpovi não conseguiu verificar este backup. Escolha outro que esteja completo.",
        otherVersion:
          "Uma versão mais nova do Helpovi ou do Hermes fez este backup, então nada foi alterado. Primeiro atualize o Helpovi aqui, depois restaure o backup.",
        otherAccess:
          "As contas ou permissões daqui mudaram desde este backup, ou ele é de outro espaço de trabalho, então nada foi alterado. Restaure em um Helpovi novo e vazio antes que alguém crie uma conta nele.",
        undoPoint:
          "Não foi possível fazer antes um backup dos dados atuais, então nada foi restaurado.",
        hermesRefused:
          "O Hermes recusou o backup e não restaurou nada. Este Helpovi continua como estava.",
        failed: "A restauração parou antes de terminar.",
        lost: "A restauração acabou sem informar o resultado.",
      },
      sheet: {
        title: "Restaurar um backup",
        description:
          "O backup que você escolher substitui os dados do espaço de trabalho neste servidor.",
        backup: "Backup",
        choose: "Escolha um backup",
        loadFailed: "Não é possível listar os backups agora.",
        none: "Nenhum backup aqui ainda. Envie um deste dispositivo.",
        incomplete:
          "Para restaurar o espaço de trabalho, o backup precisa estar completo. Escolha outro ou envie um arquivo.",
        unverified: "Não verificado",
        checkOnOpen:
          "Este arquivo ainda não foi verificado. O Helpovi confere tudo com sua chave de recuperação antes de substituir qualquer dado.",
        places: {
          here: "No servidor",
          folder: "Na pasta",
          s3: "No armazenamento",
        },
        unread: {
          folder:
            "Não foi possível ler a pasta de cópias, então os backups dela não aparecem na lista.",
          s3: "Sem conexão com o armazenamento, então os backups dele não aparecem na lista.",
        },
        upload: "Enviar um arquivo de backup",
        uploading: "Enviando {{name}}: {{percent}}",
        uploaded: "Deste dispositivo: {{name}}",
        uploadFailed: "O envio parou. Tente de novo.",
        uploadNoRoom:
          "Não há espaço para este backup no disco do servidor. Libere espaço e tente de novo.",
        cancelUpload: "Cancelar envio",
        key: "Chave de recuperação",
        keyHint: "A chave que você salvou ao ativar os backups. Começa com AGE-SECRET-KEY-PQ-1.",
        warning:
          "O Helpovi faz backup dos dados atuais, substitui tudo e encerra a sessão de todo mundo. Depois que ele reiniciar, entre com uma conta do backup.",
        run: "Restaurar",
      },
    },
    moving: {
      title: "Mudar para outro computador",
      steps:
        "Faça um backup completo e desligue o servidor antigo para os Bots rodarem em um só lugar. Instale a mesma versão do Helpovi no computador novo. Antes que alguém crie uma conta lá, execute helpovi restore com o arquivo do backup e sua chave de recuperação.",
    },
  },
  remoteAccess: {
    title: "Acesso remoto",
    intro:
      "Como celulares e outros computadores acessam este Helpovi, em casa, no escritório ou de qualquer lugar.",
    now: "Agora",
    alsoAt: "Também abre em {{addresses}}.",
    reach: {
      checking: "Verificando se abre",
      open: "Abre",
      silent: "Não abre",
      silentWith: {
        cloudflare:
          "O Helpovi tentou reiniciar o túnel. Confira a conexão deste computador com a internet e o domínio na sua conta da Cloudflare.",
        cloudflareToken:
          "Confira no painel da Cloudflare se o túnel está conectado e se o public hostname dele aponta para este computador.",
        tailscale: "Confira se o Tailscale está conectado neste computador.",
        proxy: "Confira se o proxy está em execução e encaminha este endereço para o Helpovi.",
        local: "Só abre neste computador.",
        lan: "Só abre em dispositivos da mesma rede.",
      },
      again: "Verificar de novo",
    },
    choose: "Mudar para",
    kinds: {
      local: "Só este computador",
      lan: "Rede local",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel com token",
      tailscale: "Tailscale",
      proxy: "Domínio próprio e proxy reverso",
    },
    hints: {
      local: "Abre só neste computador, em {{address}}.",
      lan: "Os dispositivos na mesma rede abrem {{address}}. Chaves de acesso e notificações exigem HTTPS, então entre lá com sua senha.",
      lanNone: "Este computador não tem um endereço na rede local.",
      cloudflare:
        "Recomendado para acessar de qualquer lugar: um endereço https fixo no seu próprio domínio, sem abrir portas. Exige uma conta da Cloudflare com o domínio.",
      cloudflareToken:
        "Para um túnel que você cria no painel da Cloudflare: cole aqui o token dele.",
      tailscaleReady:
        "Seus dispositivos na tailnet abrem https://{{name}} enquanto o Tailscale estiver ativado.",
      tailscaleStopped: "O Tailscale está instalado neste computador, mas não conectado.",
      tailscaleMissing: "O Tailscale não está instalado neste computador.",
      proxy: "Caddy, nginx ou outro proxy reverso que você mantém na frente deste computador.",
    },
    hostname: "Endereço no seu domínio",
    hostnameHint:
      "Como helpovi.example.com, sem https://. O domínio precisa estar na sua conta da Cloudflare.",
    signedIn: "Este computador está conectado à Cloudflare.",
    signInFirst:
      "A Cloudflare pede o login antes: um link aparece aqui, e nele você escolhe o domínio e aprova.",
    tokenSteps:
      "No painel da Cloudflare, abra Zero Trust > Networks > Tunnels e crie um túnel (Cloudflared). Adicione um public hostname com o serviço http://127.0.0.1:{{port}} e copie o token do comando de instalação que aparece lá: o texto longo depois de --token.",
    tokenStepsSocket:
      "No painel da Cloudflare, abra Zero Trust > Networks > Tunnels e crie um túnel (Cloudflared). Adicione um public hostname com o serviço unix:{{socket}} e copie o token do comando de instalação que aparece lá: o texto longo depois de --token.",
    token: "Token do túnel",
    tokenHint: "Fica neste computador, e só o Helpovi consegue ler.",
    proxyUrl: "Endereço que as pessoas abrem",
    proxyUrlHint: "Como https://helpovi.example.com.",
    remoteProxy: "O proxy roda em outro computador",
    remoteProxyHint: "Nesse caso, o Helpovi aceita conexões da rede, e não só deste computador.",
    proxyAddress: "Endereço IP do computador do proxy",
    proxyAddressHint:
      "Como 192.168.1.10. O Helpovi limita as tentativas de login por visitante e só confia neste endereço para saber quem está acessando.",
    onlyThere:
      "Isso só pode ser alterado no computador em que o Helpovi funciona, porque uma alteração poderia desconectar este aparelho.",
    onlyThereHow:
      "Nesse computador, abra {{address}}. Em um servidor sem tela, execute helpovi connect.",
    leaving:
      "Depois da alteração, celulares e outros computadores não conseguirão abrir {{address}}. Eles abrirão {{next}}.",
    leavingAll:
      "Depois da alteração, celulares e outros computadores não conseguirão abrir {{address}}. O Helpovi vai abrir só neste computador.",
    passkeys:
      "Uma chave de acesso só funciona no endereço em que foi criada. No endereço novo, entre uma vez com sua senha e adicione outra chave de acesso.",
    apply: "Aplicar",
    applying: "Aplicando…",
    stop: "Parar",
    stopped: "Interrompido. Nada mudou.",
    steps: {
      download: "Baixando o cloudflared",
      signIn: "Esperando o login na Cloudflare",
      tunnel: "Configurando o túnel",
      route: "Apontando o endereço para o túnel",
      serve: "Ativando o endereço na tailnet",
    },
    starting: "Iniciando",
    signInTitle: "Entre na Cloudflare",
    signInBody:
      "Abra o login, escolha o domínio e aprove. Esta página continua sozinha depois da aprovação, e o link funciona em qualquer dispositivo.",
    signInOpen: "Abrir login da Cloudflare",
    restarting: "Alteração salva. O Helpovi está reiniciando com o novo endereço…",
    back: "Acesso remoto alterado. O Helpovi agora abre em {{address}}.",
    later: "Alteração salva. Ela passa a valer na próxima vez que o Helpovi iniciar.",
    timeout: "O Helpovi ainda não voltou. Espere um pouco e recarregue esta página.",
    proxySettings:
      "Coloque estas configurações no seu proxy. Elas também foram salvas em {{folder}}.",
    done: "Concluir",
    tryAgain: "Tentar de novo",
    replaceRecord: "Apontar para cá",
    notInstalled:
      "Este Helpovi funciona sem o instalador, em um contêiner, por exemplo. O endereço é definido no lugar em que ele roda.",
    answersAt: "Ele abre em {{addresses}}.",
    problems: {
      busy: "Outra alteração está em andamento. Tente de novo quando terminar.",
      notInstalled:
        "Este Helpovi funciona sem o instalador, então o endereço é definido no lugar em que ele roda.",
      hostname: "Informe um endereço como helpovi.example.com, sem https://.",
      token: "Isto não parece ser um token de túnel.",
      proxyUrl: "Informe um endereço completo, como https://helpovi.example.com.",
      proxyAddress: "Informe um endereço IP, como 192.168.1.10.",
      noLanAddress: "Este computador não tem um endereço na rede local.",
      download:
        "Não foi possível baixar o cloudflared. Confira a conexão deste computador com a internet e tente de novo.",
      signIn:
        "O login na Cloudflare não foi concluído. Tente de novo e aprove na página que abrir.",
      tunnel: "A Cloudflare não configurou o túnel. Tente de novo daqui a pouco.",
      recordExists: "{{host}} já aponta para outro lugar. Apontar para este túnel?",
      route:
        "A Cloudflare não criou o endereço. Confira se o domínio está na conta da Cloudflare com que você entrou.",
      tailscaleMissing:
        "O Tailscale não está instalado neste computador. Baixe em tailscale.com, instale, conecte e tente de novo.",
      tailscaleStopped: "O Tailscale está instalado, mas não conectado. Conecte e tente de novo.",
      addressUsed: "Outro espaço de trabalho já usa este endereço. Escolha outro.",
      tailscaleServe:
        "O Tailscale não abriu o endereço. Talvez seja preciso ativar o HTTPS da tailnet no painel de administração do Tailscale.",
      failed: "Não foi possível alterar o acesso remoto. Tente de novo.",
    },
  },
  keepAwake: {
    title: "Manter este computador ativo",
    off: "Desativado",
    offHint: "O computador entra em repouso normalmente, mesmo com Bots trabalhando.",
    working: "Enquanto os Bots trabalham",
    workingHint: "O computador fica ativo enquanto algum Bot nele estiver trabalhando.",
    always: "Sempre",
    alwaysHint: "O computador fica ativo enquanto o Helpovi estiver em execução.",
    holding: "Mantido ativo agora.",
    resting: "Pode entrar em repouso agora.",
    lid: "Mesmo assim, um notebook entra em repouso quando você fecha a tampa.",
    notHere:
      "Aqui o Helpovi roda em um contêiner e não consegue manter o computador ativo. Ajuste o repouso no computador em que o contêiner roda.",
    failed: "Não foi possível alterar. Tente de novo.",
  },
  health: {
    title: "Saúde",
    logs: "Logs",
    logsLine: "O que o Hermes e este servidor registraram enquanto trabalhavam",
    hermesLogs: "O que o Hermes registrou neste computador",
    issues: "Problemas de configuração",
    issuesNone:
      "Neste computador, o Hermes não encontrou problemas nas configurações de nenhum Bot.",
    issuesCount_one: "{{count}} problema",
    issuesCount_many: "{{count}} de problemas",
    issuesCount_other: "{{count}} problemas",
    issuesFailed: "Não foi possível ler os problemas de configuração.",
    codex:
      "Nos modelos da OpenAI, quem responde por este Bot é o Codex, não o Hermes. O Helpovi não oferece suporte a isso: ali o Bot não consegue usar a própria memória nem as ferramentas do Helpovi.",
    codexLeave: "Usar o Hermes",
    codexLeaveFor: "Usar o Hermes para {{name}}",
    codexLeft: "O Hermes responde por {{name}} a partir da próxima resposta",
    codexFailed: "Não foi possível alterar. Tente de novo.",
    error: "Erro",
    warning: "Aviso",
    audit: "Verificação de segurança",
    auditRun: "Verificar agora",
    auditRunning: "Verificando os pacotes que o Hermes usa…",
    auditNever: "Nenhuma verificação ainda",
    auditClean_one: "Nenhuma vulnerabilidade conhecida em {{count}} pacote",
    auditClean_many: "Nenhuma vulnerabilidade conhecida em {{count}} de pacotes",
    auditClean_other: "Nenhuma vulnerabilidade conhecida em {{count}} pacotes",
    auditFound_one: "{{count}} vulnerabilidade conhecida, {{components}} pacotes verificados",
    auditFound_many: "{{count}} de vulnerabilidades conhecidas, {{components}} pacotes verificados",
    auditFound_other: "{{count}} vulnerabilidades conhecidas, {{components}} pacotes verificados",
    auditAt: "Última verificação: {{day}}, {{time}}",
    auditFailed: "A verificação não terminou. Resposta do Hermes:",
    auditStartFailed: "Não foi possível iniciar a verificação. Tente de novo.",
    auditPrivacy:
      "O Hermes verifica os pacotes usados por ele, pelos plugins e pelas conexões do Bot padrão neste computador. Só os nomes e as versões dos pacotes são enviados ao OSV.dev, um banco de dados público de vulnerabilidades.",
    fixedIn: "Corrigido em {{versions}}",
    noFix: "Nenhuma versão corrigida ainda",
    severity: {
      critical: "Crítica",
      high: "Alta",
      moderate: "Média",
      low: "Baixa",
      unknown: "Sem classificação",
    },
  },
  problems: {
    what: {
      value: "A configuração “{{setting}}” tem um valor que o Hermes não consegue usar: {{now}}.",
      hidden: "A configuração “{{setting}}” tem um valor que o Hermes não consegue usar.",
      timezone:
        "O fuso horário deste Bot, “{{now}}”, não existe, então o relógio e as rotinas dele usam o horário do servidor.",
      list: "A configuração “{{setting}}” guarda uma lista como texto simples, então o Hermes a ignora: {{now}}",
      misplaced: "A configuração “{{setting}}” está onde o Hermes não a lê.",
      twice: "A configuração “{{setting}}” aparece duas vezes, e o Hermes lê só uma.",
      differs:
        "A configuração “{{setting}}” tem dois valores diferentes: {{next}}, que o modelo deste Bot usa, e {{now}}, que o Hermes não lê.",
      servers: "A lista de servidores de modelos que este Bot pode usar tem um erro.",
      backup:
        "O modelo reserva deste Bot não está configurado direito, então talvez não entre em ação quando o modelo principal falhar.",
      unreadable: "Não é possível ler as configurações deste Bot, então talvez ele não responda.",
      other: "Algo nas configurações deste Bot não está certo.",
    },
    repair: {
      usual: "Reparar traz de volta o valor do próprio Hermes: {{next}}.",
      cleared: "Reparar retira este valor, e o Hermes segue sem ele.",
      timezone: "Reparar o retira, e o Bot mantém o fuso horário do servidor.",
      list: "Reparar transforma o texto na lista que ele contém, que passa a valer: {{next}}",
      twice: "Reparar remove a que o Hermes não lê. Nada mais muda.",
    },
    fix: "Reparar",
    fixFor: "Reparar esta configuração de {{name}}",
    fixed: "Configuração reparada: {{name}}",
    stays: "O Hermes ainda encontra este problema nas configurações de {{name}}",
    fixFailed: "Não foi possível reparar. Tente de novo.",
    undoFailed: "Não foi possível trazer de volta o valor antigo. Tente de novo.",
    ask: "Deixar um Bot reparar",
    askFor: "Deixar um Bot reparar esta configuração de {{name}}",
    mainOut:
      "Não é possível pedir nada ao seu Bot principal {{bot}} agora. Repare a conexão do servidor com o Hermes e tente de novo.",
    details: "Detalhes",
    message:
      "O Hermes encontrou um problema nas configurações de {{name}}. Resolva: primeiro olhe a configuração, altere com a ação de configurações para eu poder desfazer e depois confira se o problema sumiu. Se você não puder alterá-la, ou se houver dois valores diferentes e não der para saber qual é o certo, não altere nada e me diga em palavras simples o que fazer. Isto é o que o Hermes diz:",
  },
  logs: {
    title: "Logs",
    intro:
      "As linhas mais recentes, com a última no fim. Elas podem conter o que um Bot leu ou escreveu, por isso só você tem acesso.",
    source: "Log",
    bot: "Bot",
    level: "Nível",
    search: "Buscar",
    searchHint: "Mostra só as linhas que contêm estas palavras.",
    refresh: "Recarregar",
    sources: {
      errors: "Erros",
      agent: "Trabalho dos Bots",
      gateway: "Gateway",
      mcp: "Conexões",
      update: "Atualizações do Hermes",
      server: "Servidor do Helpovi",
    },
    levels: {
      all: "Todos",
      info: "Informações",
      warning: "Avisos",
      error: "Erros",
    },
    lines: "Linhas do log",
    empty: "Nenhuma linha encontrada.",
    noServerLog:
      "Este servidor não está instalado aqui como serviço, então o log dele fica onde o Helpovi foi iniciado.",
    failed: "Não foi possível ler o log.",
  },
  server: {
    title: "Servidor",
    intro: "Como o Hermes está funcionando neste computador.",
    status: "Status",
    healthy: "Tudo em ordem",
    degraded: "Precisa de atenção",
    hermes: "Hermes",
    plugin: "Plugin do Helpovi",
    pluginOff: "Desativado",
    pluginStopped:
      "Os recursos do espaço de trabalho ficam ocultos até o plugin ser ativado. Na conversa, peça para {{name}} ativar o plugin helpovi no Hermes.",
    background: "Mensagens e rotinas",
    running: "Em execução",
    stopped: "Parado",
    backgroundStopped:
      "As rotinas e os apps de mensagens esperam até que isto volte a funcionar. Na conversa, peça para {{name}} iniciar.",
    storage: "Armazenamento",
    storageOk: "Em ordem",
    storageDegraded: "Precisa de atenção",
    unknown: "Desconhecido",
    apps: "Apps de mensagens",
    appsCount: "{{connected}} de {{configured}} conectados",
    memory: "Memória RAM",
    disk: "Disco",
    free: "{{free}} livres de {{total}}",
    memoryElevated: "Resta pouca memória RAM. Os Bots podem ficar mais lentos.",
    memoryCritical:
      "A memória RAM está quase cheia. O Hermes pode parar até que parte dela seja liberada.",
    diskElevated: "Resta pouco espaço em disco.",
    diskCritical:
      "O disco está quase cheio. Novos trabalhos podem não ser salvos até que haja espaço livre.",
    data: "Onde o Hermes armazena os dados",
    dataLine:
      "O Hermes mantém aqui as conversas, a memória, as rotinas e o quadro de tarefas deste computador.",
    update: "Atualizações do Hermes",
    checking: "Verificando…",
    upToDate: "Atualizado",
    updateAvailable: "Há uma versão mais nova do Hermes",
    behind_one: "Está {{count}} alteração atrás da versão mais nova",
    behind_many: "Está {{count}} de alterações atrás da versão mais nova",
    behind_other: "Está {{count}} alterações atrás da versão mais nova",
    updateUnknown: "Não foi possível verificar se há atualizações.",
  },
  workspaces: {
    title: "Outros espaços de trabalho neste servidor",
    refresh: "Recarregar espaços de trabalho",
    loadFailed: "Não foi possível carregar os espaços de trabalho. Recarregue a lista.",
    empty: "Este é o único espaço de trabalho neste servidor.",
    name: "Nome do novo espaço de trabalho",
    hint: "Cada espaço de trabalho tem contas, Bots e arquivos próprios.",
    invalid: "Digite um nome de 1 a 80 caracteres.",
    create: "Criar espaço de trabalho",
    making:
      "Isso pode levar cerca de um minuto e depois ele abre sozinho. Se você sair desta página, a preparação continua e você pode abrir o espaço de trabalho em Ajustes.",
    steps: {
      hermes: "O próprio lugar no Hermes",
      plugin: "A conexão entre o Hermes e o Helpovi",
      start: "O banco de dados e a primeira inicialização",
    },
    createFailed:
      "Não foi possível confirmar se o espaço de trabalho foi criado. Confira a lista antes de tentar de novo.",
    open: "Abrir",
    openNamed: "Abrir {{name}}",
    openFailed: "Não foi possível abrir este espaço de trabalho. Tente de novo.",
    unavailable: "Indisponível. Recarregue a lista para verificar de novo.",
  },
  machines: {
    title: "Computadores com Hermes",
    primary: "Este servidor",
    unnamed: "Computador {{id}}",
    add: "Parear outro computador",
    empty: "Nenhum computador pareado ainda.",
    refresh: "Recarregar computadores",
    loadFailed: "Não foi possível carregar os computadores conectados a este espaço de trabalho.",
    state: {
      online: "Online",
      pending: "Verificação pendente",
      offline: "Offline",
      paused: "Em pausa",
      unpaired: "Precisa de pareamento",
    },
    pending:
      "O trabalho fica em espera até o Helpovi verificar as regras do espaço de trabalho, os orçamentos, os plugins e o acesso aos arquivos.",
    paused: "Reconecte para que este computador volte a acessar o espaço de trabalho.",
    unpaired: "Gere um novo código de pareamento para conectar este computador de novo.",
    address: "Endereço do computador",
    version: "Versão do Hermes",
    identity: "ID da instalação do Hermes",
    seen: "Última conexão",
    never: "Nunca",
    capabilities: "Recursos informados",
    pluginFailed: "Não foi possível verificar o plugin do Helpovi.",
    noModules: "Nenhum módulo",
    roster: "Lista de Bots",
    busyInput: "Mensagens enquanto um Bot trabalha",
    none: "Nenhum informado",
    name: "Nome do computador",
    invalid:
      "Use de 1 a 64 caracteres. Valem letras, números, espaços, pontos, sublinhados, hifens e parênteses.",
    create: "Gerar código de pareamento",
    pairHelp:
      "Abra o instalador complementar no outro computador. Digite o endereço HTTPS do seu espaço de trabalho e este código de uso único.",
    expires: "Este código expira às {{time}} e some quando você fechar esta janela.",
    expired: "O código expirou. Feche esta janela e gere outro.",
    pairFailed:
      "Não foi possível gerar um código. Confira a lista de computadores antes de tentar de novo.",
    rename: "Renomear",
    save: "Salvar nome",
    test: "Testar conexão",
    testing: "Testando conexão…",
    testOk: "O computador respondeu.",
    testFailed:
      "Sem resposta. Confira se o serviço de conexão está em execução no outro computador e tente de novo.",
    disconnect: "Pausar conexão",
    reconnect: "Reconectar",
    rotate: "Trocar chave de pareamento",
    recoveryId: "ID do computador para recuperar de um backup",
    rotateWarning:
      "Ao gerar um código, a chave atual deixa de valer na hora. Este computador precisa ser pareado de novo para se reconectar.",
    revoke: "Retirar acesso",
    revokeWarning:
      "Este computador perde o acesso a este espaço de trabalho para sempre. Esta ação não pode ser desfeita. Os dados no outro computador continuam lá.",
    saving: "Salvando alterações…",
    failed:
      "Não foi possível confirmar a alteração. Recarregue a lista de computadores antes de tentar de novo.",
  },
  maintenanceRisk:
    "A manutenção também pode interromper: {{names}}. Reconecte os computadores offline e coordene a atualização ou o reparo nos que compartilham o Hermes.",
  unknownMachine: "computador não identificado",
  updates: {
    title: "Atualizações do Helpovi",
    notSetUp:
      "As atualizações automáticas não estão configuradas nesta versão. Ela não procura novas versões sozinha.",
    neverChecked: "Ainda não verificado",
    checked: "Atualizado. Última verificação: {{time}}.",
    checkedWaiting: "Última verificação: {{time}}",
    check: "Verificar agora",
    checking: "Verificando…",
    checkFailed: "Não foi possível verificar. Tente de novo.",
    loadFailed: "Não foi possível carregar as atualizações do Helpovi.",
    problem: {
      unreachable:
        "A última verificação ficou sem resposta. O Helpovi tenta de novo em cerca de uma hora.",
      refused:
        "A última verificação encontrou algo sem a assinatura dos criadores do Helpovi. O Helpovi não usou esse conteúdo e continua nesta versão.",
      tooNew:
        "Há uma versão nova que esta não consegue ler. Execute helpovi update no servidor ou instale a versão mais recente do app para computador.",
      older:
        "A última verificação encontrou uma versão mais antiga do que outra já vista. Ela não foi usada.",
    },
    quiet: {
      unreached:
        "O Helpovi está há duas semanas sem conseguir acessar o endereço de atualizações e pode estar perdendo atualizações de segurança. Confira a conexão do servidor com a internet.",
      old: "Faz meses que o Helpovi não encontra nada novo. Se você sabe de uma versão mais recente, talvez este servidor não esteja conseguindo chegar até ela.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Atualização de segurança urgente",
      security: "Atualização de segurança",
      ordinary: "Nova versão",
    },
    when: "A instalação começa sozinha a partir de {{from}}, assim que seus Bots terminarem o que estão fazendo. Prazo máximo: {{latest}}.",
    whenQuiet:
      "A instalação começa sozinha a partir de {{from}}, quando ninguém estiver usando o Helpovi e seus Bots terminarem o que estão fazendo. Prazo máximo: {{latest}}.",
    postponed:
      "Adiada até {{from}}. Depois disso, a instalação começa sozinha. Prazo máximo: {{latest}}.",
    hold: {
      hermes:
        "Precisa do Hermes {{hermes}} ou mais recente. Atualize o Hermes abaixo primeiro. Uma atualização do Hermes não pode ser desfeita, por isso o Helpovi não faz isso sozinho.",
      shared:
        "Outro Helpovi neste computador usa o mesmo Hermes, por isso a instalação não é automática. Escolha um bom momento e instale por aqui.",
      off: "A instalação automática está desativada, então a atualização está esperando você.",
      takenBack:
        "Alguém voltou para a versão anterior a esta, por isso a instalação não é automática.",
      failed:
        "A instalação falhou várias vezes, por isso o Helpovi não vai tentar de novo sozinho.",
    },
    way: {
      container:
        "Este Helpovi roda a partir de uma imagem Docker. Antes de atualizar, faça um backup e baixe-o ou copie para armazenamento S3. Depois atualize a imagem onde você a hospeda.",
      noService:
        "Este servidor não tem um serviço em segundo plano, então não consegue se reiniciar. Para receber novas versões, execute helpovi update no servidor.",
      development:
        "Esta é uma cópia de desenvolvimento. As novas versões chegam junto com o código.",
      workspace:
        "O primeiro espaço de trabalho deste servidor cuida das atualizações de todos. Para ver, abra as configurações dele.",
    },
    backUpFirst: "Ir para Backups",
    notes: "O que muda",
    install: "Instalar agora",
    postpone: "Adiar um dia",
    installHint:
      "O Helpovi fica fora do ar por um ou dois minutos durante a instalação. Seus Bots continuam trabalhando.",
    failedAction: "Não deu certo. A página agora mostra a situação atual.",
    running: {
      starting: "Instalando o Helpovi {{version}}. Preparando…",
      downloading: "Instalando o Helpovi {{version}}. Baixando…",
      checking: "Instalando o Helpovi {{version}}. Verificando o arquivo baixado…",
      installing:
        "Instalando o Helpovi {{version}}. O Helpovi vai ficar fora do ar por um ou dois minutos…",
    },
    lastDone: "Helpovi {{version}} instalado ({{time}}).",
    lastFailed: "Não foi possível instalar o Helpovi {{version}} ({{time}}). {{why}}",
    why: {
      busy: "Havia um backup ou outra alteração em andamento. O Helpovi vai tentar de novo.",
      download: "O download não terminou.",
      refused: "O arquivo baixado não era a versão assinada, por isso não foi usado.",
      hermes: "A versão do Hermes é mais antiga que a necessária.",
      update: "A versão anterior continua em uso.",
      interrupted: "A instalação foi interrompida, e a versão anterior continua em uso.",
    },
    automatic: "Instalar atualizações automaticamente",
    automaticHint:
      "O Helpovi prepara as novas versões em segundo plano e faz a troca quando ninguém está usando. Você recebe uma mensagem antes e depois de uma atualização de segurança.",
    automaticFailed: "Não foi possível alterar. Tente de novo.",
    tell: {
      willTitle: "O Helpovi {{version}} corrige um problema de segurança",
      willBody:
        "A instalação começa sozinha a partir de {{from}}, assim que seus Bots terminarem o que estão fazendo. Prazo máximo: {{latest}}. Você pode adiar em Configurações > Servidor.\n\n{{notes}}",
      newTitle: "O Helpovi {{version}} já está disponível",
      newBody: "Instale quando quiser em Configurações > Servidor.\n\n{{notes}}",
      needsTitle: "O Helpovi {{version}} corrige um problema de segurança e precisa de você",
      needs: {
        hermes:
          "Precisa do Hermes {{hermes}} ou mais recente. Uma atualização do Hermes não pode ser desfeita. Em Configurações > Servidor, atualize primeiro o Hermes e depois instale o Helpovi.",
        shared:
          "Outro Helpovi neste computador usa o mesmo Hermes, por isso a instalação não é automática. Escolha um bom momento e instale em Configurações > Servidor.",
        off: "A instalação automática está desativada. Instale em Configurações > Servidor.",
        container:
          "Este Helpovi roda a partir de uma imagem Docker. Primeiro faça um backup em Configurações > Backups e baixe-o. Depois atualize a imagem onde você a hospeda.",
        noService: "Para instalar, execute helpovi update no servidor.",
      },
      doneTitle: "O Helpovi {{version}} foi instalado",
      doneBody: "Ele substituiu a versão {{from}}. Tudo voltou a funcionar.",
      failedTitle: "Não foi possível instalar o Helpovi {{version}}",
      failedBody:
        "A versão {{from}} continua em uso, e o Helpovi não vai tentar de novo sozinho. Veja o que aconteceu em Configurações > Servidor.",
      failedAgain:
        "A versão {{from}} continua em uso. O Helpovi vai tentar de novo sozinho. Veja o que aconteceu em Configurações > Servidor.",
      quietTitle: "O Helpovi pode estar perdendo atualizações",
      quietBody:
        "Faz muito tempo que este servidor não recebe um novo aviso de atualização. Veja o motivo em Configurações > Servidor.",
    },
  },
  hermesCheck: {
    works: "Verificado: uma mensagem e uma rotina funcionam",
    chats: "Verificado: uma rotina funciona, uma mensagem não",
    routines: "Verificado: uma mensagem funciona, uma rotina não",
    chatsAndRoutines: "Verificado: uma mensagem e uma rotina não funcionam",
    waiting: "Uma mensagem e uma rotina serão testadas em breve",
    running: "Testando uma mensagem e uma rotina…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}, verificado: {{when}}",
    messageSaid: "Resposta do Hermes sobre a mensagem: {{reason}}",
    routineSaid: "Resposta do Hermes sobre a rotina: {{reason}}",
    next: "O trabalho interrompido por isso fica esperando. Em Para você, dá para verificar de novo.",
    cost: "Depois de cada atualização do Hermes, seu Bot principal recebe uma mensagem curta e executa uma rotina que não envia nada. Cada uma custa uma resposta pequena.",
  },
  hermesUpdate: {
    start: "Atualizar",
    startUntested: "Atualizar mesmo assim",
    untested: "O Hermes {{version}} saiu, mas ainda não foi testado com este Helpovi",
    untestedAny: "Saiu um Hermes mais novo, ainda não testado com este Helpovi",
    untestedHint:
      "Uma atualização do Helpovi vai trazer a versão testada. Se você atualizar o Hermes agora, partes do Helpovi podem parar de funcionar, e o Helpovi não consegue fazer o Hermes voltar à versão anterior.",
    ahead: "O Hermes {{version}} é mais novo que o testado com este Helpovi",
    aheadFine:
      "Tudo o que o Helpovi usa continua disponível. Uma mudança no comportamento do Hermes não apareceria aqui.",
    aheadUnknown: "O Helpovi não conseguiu verificar se tudo o que ele usa continua disponível.",
    aheadAffected:
      "Até o Helpovi ser atualizado, estas partes podem não funcionar: {{parts}}. Elas usam algo que o Hermes não oferece mais.",
    part: {
      connection: "conexão com o Hermes",
      plugin: "plugin do Helpovi no Hermes",
      chat: "conversas",
      bots: "Bots",
      groups: "grupos",
      models: "modelos e contas",
      connections: "conexões",
      passwords: "senhas e chaves",
      abilities: "capacidades",
      tasks: "tarefas",
      routines: "rotinas",
      memory: "memória",
      files: "arquivos",
      messaging: "apps de mensagens",
      computer: "computador dos Bots",
      voice: "voz",
      apps: "apps",
      settings: "configurações do servidor",
    },
    starting: "Iniciando a atualização…",
    waiting: "Esperando o fim do trabalho de {{names}}. Até lá, o Hermes não muda nada.",
    waitingAnyone: "Esperando o fim do trabalho em andamento. Até lá, o Hermes não muda nada.",
    waitLeft_one: "Se o trabalho passar de {{count}} minuto, a atualização para sem mudar nada.",
    waitLeft_many:
      "Se o trabalho passar de {{count}} de minutos, a atualização para sem mudar nada.",
    waitLeft_other: "Se o trabalho passar de {{count}} minutos, a atualização para sem mudar nada.",
    stopWork: "Parar o trabalho e atualizar agora",
    cancel: "Cancelar a atualização",
    cancelling: "Cancelando a atualização…",
    updating: "Atualizando o Hermes…",
    fitting: "O Hermes foi atualizado. O Helpovi está se preparando para usar a nova versão…",
    steps: "Etapas do Hermes",
    passed: "Esta opção não está mais disponível.",
    restarting: "O novo Hermes está instalado. O Helpovi está reiniciando para começar a usá-lo…",
    restartingVersion:
      "O Hermes {{version}} está instalado. O Helpovi está reiniciando para começar a usá-lo…",
    done: "O novo Hermes está pronto, e seus Bots voltaram a responder.",
    doneVersion: "O Hermes {{version}} está pronto, e seus Bots voltaram a responder.",
    note: "O Hermes deixou uma coisa para você fazer:",
    notReached:
      "O Hermes foi atualizado, mas o Helpovi ainda está sem conexão com ele. Repare a conexão para resolver.",
    failed: "A atualização não terminou. Se um Bot não responder, repare a conexão.",
    refused: "O Hermes não iniciou a atualização.",
    lost: "O Helpovi não conseguiu mais acompanhar a atualização. Confira de novo daqui a pouco e repare a conexão se um Bot não responder.",
    cancelled: "A atualização foi cancelada. Nada mudou.",
    notInstalled:
      "Este servidor não roda em uma instalação que o Helpovi consiga atualizar. O Hermes é atualizado onde foi instalado.",
    elsewhere:
      "Este Hermes não é atualizado por aqui, e sim junto com o ambiente em que ele roda, como a imagem do contêiner.",
    hermesSays: "Resposta do Hermes",
  },
  whatsNew: {
    title: "Novidades",
    heading: "Novidades do Helpovi {{version}}",
    intro: "O Helpovi foi atualizado. Veja o que chegou.",
    row: "Novidades",
    rowHint: "O que chegou nesta versão do Helpovi",
    done: "Entendi",
    open: "Abrir",
    notes: {
      restingFaces: {
        title: "Menos trabalho para o seu celular",
        body: "O rosto de um Bot agora descansa quando nada acontece, então o app do celular trabalha menos com uma conversa aberta.",
      },
      appLockTime: {
        title: "Escolha quando o app do celular é bloqueado",
        body: "Com o bloqueio ativado, dar uma olhada rápida em outro app não pede mais que você confirme quem é. Você escolhe quanto tempo pode ficar fora.",
      },
      accessAtHome: {
        title: "Mudar o acesso remoto ficou mais seguro",
        body: "Agora ele só muda no computador em que o Helpovi funciona, para ninguém desconectar o próprio celular por engano.",
      },
      quietUpdates: {
        title: "As atualizações se instalam sozinhas",
        body: "Agora as novas versões são instaladas quando ninguém usa o Helpovi e nenhum Bot trabalha, sem etapas para seguir. Um proprietário pode desativar isso.",
      },
      worksLocally: {
        title: "Sem interrupção no computador do Helpovi",
        body: "Nele, o app para computador não precisa mais da conexão externa. No navegador, aparece a opção de abrir a mesma página sem ela, com um clique.",
      },
      everyDevice: {
        title: "As notificações chegam a todos os seus dispositivos",
        body: "Seu celular, seus navegadores e o app para computador agora recebem as mesmas novidades ao mesmo tempo, e o Helpovi tenta de novo quando uma notificação não pode ser entregue.",
      },
      findSettings: {
        title: "Encontre qualquer configuração",
        body: "As configurações estão em três grupos, e a busca acima deles abre a que você procura, bem no lugar dela.",
      },
      keptForms: {
        title: "O que você começou a escrever fica guardado",
        body: "Feche uma nova tarefa, uma rotina ou um comentário pela metade e tudo estará lá quando você voltar, enquanto o app continuar aberto.",
      },
      openSource: {
        title: "O Helpovi é de código aberto",
        body: "A licença agora é a Apache 2.0: você pode usar, alterar e compartilhar o Helpovi, também no seu negócio.",
      },
      remoteBack: {
        title: "O acesso remoto volta sozinho",
        body: "Se a conexão que abre o Helpovi de outros lugares parar, ela começa de novo sozinha. O reparo também a traz de volta.",
      },
      assistantsDoAll: {
        title: "Seu próprio assistente de IA pode fazer tudo o que você pode",
        body: "O ChatGPT, o Claude e outros que você conectar agora sabem como o trabalho é feito aqui e podem fazer o que você pode, inclusive com arquivos e configurações.",
      },
      loginsFile: {
        title: "Adicione muitos logins de uma vez",
        body: "Exporte suas senhas do navegador e escolha o arquivo na página Senhas de um Bot. Você decide quais logins o Bot recebe.",
      },
      fasterChat: {
        title: "Mais rapidez na conversa",
        body: "Responda à pergunta de um Bot pelo número, recupere suas mensagens anteriores com a seta para cima e escreva “pare” para encerrar uma resposta.",
      },
      lastDay: {
        title: "As rotinas podem terminar sozinhas",
        body: "Defina um último dia para uma rotina, e depois dele ela para.",
      },
      safeReturn: {
        title: "Backups antigos funcionam, e voltar é mais seguro",
        body: "O Helpovi agora restaura backups feitos por uma versão anterior, e voltar para a versão de antes também pode trazer de volta seus dados salvos.",
      },
      updateReady: {
        title: "As atualizações são preparadas em segundo plano",
        body: "A partir da próxima atualização, o Helpovi baixa e verifica a nova versão antes de você instalar. Assim, você espera menos.",
      },
      ownModel: {
        title: "Seu Bot principal mantém o próprio modelo",
        body: "Quando você escolhe um modelo para o Bot principal, ele continua com esse, mesmo que você mude o padrão dos outros Bots.",
      },
      saferConnections: {
        title: "Uma falha de segurança foi corrigida",
        body: "Alguém na internet poderia ter feito o Helpovi parar de funcionar. Esta versão corrige essa falha, e você não precisa fazer nada.",
      },
      oneYes: {
        title: "Um único sim para todo o trabalho",
        body: "Com acesso total para o espaço de trabalho, os Bots enviam mensagens, alteram registros e compram dentro do seu limite sem perguntar de novo. Você concede isso uma vez em Política operacional.",
      },
      findsAndSettles: {
        title: "Seu Bot principal cuida do que encontra",
        body: "Com acesso total, ele olha suas contas conectadas três vezes por dia, resolve o que precisa ser feito e conta a você na conversa.",
      },
      untilDone: {
        title: "Os Bots continuam até o trabalho terminar",
        body: "Em um trabalho com várias etapas, um Bot continua por conta própria até tudo ficar pronto. Não é mais preciso escrever “continue”.",
      },
      wholeLists: {
        title: "Listas longas de uma só vez",
        body: "Um Bot pode responder, alterar ou escrever algo para cada linha de uma lista longa, sem repetir nenhuma.",
      },
      outsideAssistants: {
        title: "Use o Helpovi pelo ChatGPT ou Claude",
        body: "Conecte um assistente de IA que você já usa. Ele trabalha aqui com as suas permissões, e você pode desconectar quando quiser.",
      },
      freshChat: {
        title: "Comece uma conversa do zero",
        body: "Escreva /new para deixar as mensagens antigas para trás. Você ainda pode lê-las, e o Bot mantém a memória, as regras e as habilidades.",
      },
      workspaceComputers: {
        title: "Os Bots só trabalham nos computadores do espaço de trabalho",
        body: "Eles usam por completo os computadores em que o Helpovi roda e nunca trabalham no seu celular ou computador. Você usa os seus para escrever e ver os resultados.",
      },
      mainBotEquips: {
        title: "Seu Bot principal equipa os outros Bots",
        body: "Ele dá a eles as ferramentas e permissões de que o trabalho precisa sem perguntar a você, e avisa depois. Para decidir você, reduza o nível do Bot principal na página dele.",
      },
      botPlugins: {
        title: "Encontre plugins para seus Bots",
        body: "Explore novas ferramentas em uma só página e dê a todos os Bots ou só aos que você escolher.",
      },
      routineSkill: {
        title: "Rotinas seguem etapas escritas",
        body: "Um Bot pode escrever como um trabalho repetido é feito e conferido. Cada execução segue isso, e o resultado é conferido com base nisso.",
      },
      workAsApp: {
        title: "Um app para o trabalho que continua",
        body: "Para pedidos, produtos ou clientes acompanhados por semanas, um Bot pode criar um app que guarda o histórico. No começo, só você vê.",
      },
      betterWay: {
        title: "Bots percebem quando andam em círculos",
        body: "Em um trabalho longo, um Bot para e se pergunta se há um jeito melhor.",
      },
      shorterRules: {
        title: "As regras continuam curtas",
        body: "Com a memória ativada, o Bot de memória reescreve à noite as regras compartilhadas com menos palavras. O registro de alterações guarda todos os textos anteriores.",
      },
      newName: {
        title: "Novogent agora é Helpovi",
        body: "Só o nome mudou. Seus Bots, conversas, arquivos e configurações são os mesmos. No celular, instale o app do Helpovi e entre de novo.",
      },
      botsAfterRestart: {
        title: "Os Bots voltam depois de reiniciar",
        body: "Uma reinicialização ou atualização do sistema do computador podia deixar todos os Bots fora de alcance. Agora seus Bots continuam conectados.",
      },
      nextStep: {
        title: "Um objetivo atrasado ganha a próxima etapa",
        body: "O Bot responsável pelo objetivo procura trabalho que o faça avançar, ou pergunta a você. Você pode assumir um objetivo quando quiser.",
      },
      secondLook: {
        title: "Trabalho importante ganha uma segunda revisão",
        body: "Outro Bot confere números em que as pessoas se baseiam e e-mails que saem da empresa antes de a tarefa ser concluída. Você pode tirar a revisão de uma tarefa.",
      },
      leftToBot: {
        title: "Pare de responder à mesma pergunta",
        body: "Depois de cinco sins diretos a um mesmo tipo de pergunta, Para você oferece deixá-la com o Bot por 90 dias.",
      },
      undoInChat: {
        title: "Desfaça uma mudança de arquivo na conversa",
        body: "Desfazer agora fica ao lado da resposta que mudou um arquivo ou uma página.",
      },
      asksLess: {
        title: "Veja se os Bots perguntam menos",
        body: "Semana a semana, veja quantas perguntas um Bot fez e quanto do trabalho dele foi devolvido.",
      },
      phoneCatchesUp: {
        title: "O app do celular faz mais",
        body: "Planeje cartões, inicie rotinas por eventos, gerencie pessoas, e-mail e memória e comente arquivos pelo celular.",
      },
      ownersRead: {
        title: "Proprietários podem ler todas as conversas",
        body: "Um proprietário pode abrir o que as pessoas escrevem com os Bots e em grupos, apenas para ler. Os membros continuam vendo só as próprias conversas e as compartilhadas com eles.",
      },
      quietTopics: {
        title: "Tópicos parados se arquivam sozinhos",
        body: "Um tópico em que ninguém escreve há 30 dias vai para o arquivo. Os fixados e os que têm trabalho em aberto ficam. Escreva em um arquivado e ele volta.",
      },
      botMail: {
        title: "Encaminhe e-mails para um Bot",
        body: "Um proprietário conecta uma caixa de correio a um Bot na página do Bot. Depois encaminhe para ele o que deve trabalhar. Confirme uma vez os endereços de que você escreve.",
      },
      meetingNotes: {
        title: "Deixe um Bot fazer anotações em uma chamada",
        body: "Envie um Bot a uma chamada do Google Meet pela página dele. Depois você lê o resumo e as decisões e coloca tarefas no quadro.",
      },
      fileVersions: {
        title: "Volte a um arquivo anterior",
        body: "Quando um Bot entrega um arquivo de novo, as versões anteriores ficam. Abra o arquivo para compará-las ou restaurar uma.",
      },
      mailStyle: {
        title: "Os Bots podem escrever e-mails como você",
        body: "Escolha e-mails que você enviou, e seus Bots aprendem como você cumprimenta, responde e se despede. Você decide o que eles mantêm.",
      },
      nameThings: {
        title: "Aponte um tópico, tarefa ou arquivo com @",
        body: "Digite @ na conversa de um Bot e escolha o que você quer dizer. O Bot então lê exatamente isso.",
      },
      decideAlone: {
        title: "Escolha até onde os Bots decidem sozinhos",
        body: "Defina Com orientação, Padrão ou Independente para a empresa toda, uma equipe ou um Bot. As mensagens de um Bot com orientação para pessoas de fora esperam você como rascunhos.",
      },
      sendsOutside: {
        title: "Os Bots agora enviam para pessoas de fora",
        body: "Quando alguém da empresa está por trás do trabalho, a mensagem de um Bot sai e fica registrada em Decisões. Um trabalho iniciado por uma mensagem de fora ainda espera como rascunho. Um proprietário pode segurar todas as mensagens em Política operacional.",
      },
      peopleRights: {
        title: "Dê às pessoas exatamente o que precisam",
        body: "Os proprietários acessam todos os Bots. Um membro pode receber permissão para criar Bots, usar a pasta de trabalho, definir orçamentos ou convidar pessoas, cada uma separadamente.",
      },
      freshData: {
        title: "Dados antigos não passam mais despercebidos",
        body: "Liste os dados de que sua empresa depende, o Bot que os mantém e quão velhos podem ficar. Quando ficam velhos demais, esse Bot recebe a tarefa de renová-los.",
      },
      routineChecked: {
        title: "Um Bot pode revisar os resultados de uma rotina",
        body: "Escolha um Bot que lê cada resultado de uma rotina e pede correções. Depois de duas correções, uma pessoa decide. Uma rotina que falha vai para o Bot acima.",
      },
      signInCode: {
        title: "Um código depois da senha",
        body: "Adicione um app autenticador em Login e segurança. Ao entrar com a senha, o código dele também é pedido.",
      },
      ownLayout: {
        title: "Organize a conversa do seu jeito",
        body: "Oculte as duas barras laterais, fixe conversas no topo da lista e escolha a largura das mensagens. Seus outros dispositivos acompanham.",
      },
      menuBarPanel: {
        title: "Seus Bots na barra de menus do Mac",
        body: "O ícone do app para computador na barra de menus abre um painel com seus espaços de trabalho, os Bots deles e uma conversa rápida.",
      },
      makingBot: {
        title: "Acompanhe a preparação de um novo Bot",
        body: "Enquanto o Hermes configura um novo Bot, a página dele mostra cada etapa concluída. Você pode sair, e a criação do Bot continua.",
      },
      languageLook: {
        title: "Idioma e aparência do seu jeito desde o início",
        body: "Quem chega começa escolhendo o idioma e a aparência. O idioma já vem igual ao do dispositivo ou, se o Helpovi ainda não falar esse idioma, em inglês.",
      },
      securityUpdates: {
        title: "Atualizações de segurança automáticas",
        body: "O Helpovi agora instala as próprias atualizações de segurança e avisa o proprietário. Onde isso não é possível, como no Docker, o proprietário vê um aviso com o que precisa fazer. Ele pode desativar a instalação automática em Configurações > Servidor.",
      },
      botsCall: {
        title: "Os Bots podem ligar para você",
        body: "Um Bot pode ligar para você no Helpovi quando você pedir ou quando algo for importante. Você escolhe quais Bots podem ligar e quando.",
      },
      setupInChat: {
        title: "Faça a configuração conversando com um Bot",
        body: "O Bot principal orienta o proprietário em cada etapa da configuração, na própria conversa, e, depois de um sim, faz a maior parte sozinho.",
      },
      designedCards: {
        title: "Cartões mais bonitos dos seus Bots",
        body: "O que um Bot desenha em uma resposta agora fica em um cartão com margens, fontes e ícones próprios. Os Bots partem de quinze designs prontos e ficam sabendo quando o texto ficou difícil de ler ou saiu do cartão.",
      },
      cardsEverywhere: {
        title: "Cartões que não dependem de outros sites",
        body: "Um cartão desenhado por um Bot não espera mais fontes ou estilos de outro site. Ele também aparece quando você abre o Helpovi em um endereço sem https.",
      },
      repliesStay: {
        title: "As respostas ficam no lugar",
        body: "Uma resposta, ou uma página dela aberta em tela cheia, não fecha nem some mais por um instante quando o Bot começa a resposta seguinte.",
      },
      onAMac: {
        title: "Testado em um Mac",
        body: "O Helpovi já rodou em um Mac com chip da Apple: o app para computador, o servidor em segundo plano, as atualizações e o Cloudflare Tunnel.",
      },
      pullToRefresh: {
        title: "Puxe para recarregar no celular",
        body: "No app adicionado à tela inicial do celular, puxe do topo da página para baixo e ela recarrega na versão mais nova.",
      },
      pagesAfterUpdate: {
        title: "As páginas abrem depois de uma atualização",
        body: "Uma página que ficou aberta desde antes da atualização carrega a nova versão sozinha, em vez de parar em um erro.",
      },
      memoryCap: {
        title: "A memória funciona com mais modelos",
        body: "A memória agora faz o pedido do jeito que cada modelo espera. Assim, modelos como o DeepSeek também conseguem extrair o que as conversas ensinam.",
      },
      notePlaces: {
        title: "Cada notificação abre no lugar certo",
        body: "A notificação de uma resposta abre a conversa naquela resposta, também no app adicionado à tela inicial do celular. Um pedido para assumir o controle de um computador abre o próprio pedido.",
      },
      memoryFormat: {
        title: "A memória aprende com mais modelos",
        body: "Um modelo de memória que recusa o formato de resposta pedido agora responde sem ele, e a memória continua guardando o que as conversas ensinam.",
      },
      liveChat: {
        title: "Respostas que você acompanha",
        body: "A resposta aparece enquanto o Bot escreve, também no celular. Uma mensagem editada aparece na hora, e o texto das etapas de um Bot pode ser copiado.",
      },
      pauseAll: {
        title: "Pausar tudo",
        body: "Um único botão segura todos os Bots: rotinas e novos trabalhos esperam até alguém retomar, e o que já está em andamento termina.",
      },
      forYou: {
        title: "Para você em forma de lista",
        body: "Suas pendências ficam em uma só lista, com a mais recente no topo. Cada uma abre ao lado, e você responde ali mesmo, com a opção de desfazer.",
      },
      views: {
        title: "Visualizações para os dados dos Bots",
        body: "Os Bots podem usar visualizações salvas para mostrar resultados nas respostas. Abra Visualizações para ver ou remover as do seu espaço de trabalho.",
      },
      calls: {
        title: "Chamadas que ouvem você ao vivo",
        body: "Na chamada, o Bot ouve enquanto você fala, responde no seu idioma e começa a falar antes de o áudio inteiro ficar pronto.",
      },
      planBudget: {
        title: "Quanto resta de um plano",
        body: "Quando um Bot usa um plano, a página Orçamento mostra quanto ainda resta dele.",
      },
      restoreBackup: {
        title: "Restaure um backup pelo app",
        body: "Você ou um Bot pode restaurar o espaço de trabalho a partir de um backup na página Backups.",
      },
      usageHistory: {
        title: "Histórico de uso",
        body: "Quanto os Bots custaram e quantos tokens usaram, por serviço, modelo e Bot, em 7, 30 ou 90 dias.",
      },
      pageLinks: {
        title: "Links para a página certa",
        body: "Quando um Bot indica uma configuração, o link abre a página no app. Se vier sozinho na mensagem, aparece como cartão.",
      },
      reviews: {
        title: "Revise as opções de um Bot uma por uma",
        body: "Aprove, altere com uma nota ou pule cada opção que um Bot pedir para você revisar. Depois, envie tudo junto.",
      },
      tasksLine: {
        title: "As tarefas do Bot acima da conversa",
        body: "Uma linha acima do campo de mensagem lista o que o Bot ainda tem a fazer, e você abre cada tarefa por ali.",
      },
      learning: {
        title: "Escolha como um Bot aprende",
        body: "Na página de memória do Bot, ative ou desative o aprendizado automático, ou faça o Bot perguntar antes de guardar algo.",
      },
      filePanel: {
        title: "Os arquivos abrem ao lado da conversa",
        body: "Um arquivo entregue por um Bot abre no painel lateral, e você lê sem sair da conversa.",
      },
    },
  },
  about: {
    title: "Sobre",
    versionRow: "Versão",
    hermes: "Hermes",
    connection: "Conexão",
    connected: "Conectado",
    notConnected: "Não conectado",
    chats: "Onde ficam suas conversas",
    chatsLine: "No Hermes, neste servidor.",
    license: "Licença",
    licenseLine:
      "Apache License 2.0. O Helpovi é gratuito e de código aberto, também para empresas.",
    diagnostics: "Baixar arquivo de diagnóstico",
    diagnosticsPreparing: "Preparando…",
    diagnosticsFooter:
      "Versões e configurações para o suporte. As chaves aparecem só como definidas ou não, e nenhuma mensagem, memória ou arquivo é incluído. Nada é enviado a lugar nenhum.",
    diagnosticsFailed: "Não foi possível preparar o arquivo de diagnóstico. Tente de novo.",
  },
};
