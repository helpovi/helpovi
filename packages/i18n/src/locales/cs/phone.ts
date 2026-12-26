import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Přihlášený účet: {{name}}",
    workspaces: "Vaše pracovní prostory",
    remove: "Odebrat z tohoto telefonu",
    connected: "Na adrese {{host}} běží Novogent.",
    offline: "{{host}} neodpověděl. Zkontrolujte připojení, nebo jestli je server zapnutý.",
    serverTooOld: {
      title: "Tento pracovní prostor potřebuje aktualizaci",
      body: "Na {{host}} běží starší Novogent, než s jakým tato aplikace pracuje. Vlastník ho může aktualizovat na webu, v Nastavení, Server.",
    },
    appTooOld: {
      title: "Tato aplikace potřebuje aktualizaci",
      reopen:
        "Na {{host}} běží novější Novogent a má aktualizaci. Zavřete aplikaci a znovu ji otevřete.",
      install:
        "Na {{host}} běží novější Novogent, než s jakým tato aplikace pracuje. Nainstalujte nejnovější aplikaci a potom ji znovu otevřete.",
    },
  },
  signIn: {
    title: "Přihlášení k {{host}}",
    waiting: "Přihlaste se tam a schvalte tento kód. Aplikace se přihlásí sama.",
    wrongPassword: "E-mail nebo heslo není správné.",
    tooMany: "Příliš mnoho pokusů. Počkejte minutu a zkuste to znovu.",
    denied: "Přihlášení bylo v prohlížeči odmítnuto.",
    expired: "Kód vypršel dřív, než byl schválen. Zkuste to znovu.",
    failed: "Přihlášení se nepovedlo. Zkontrolujte připojení a zkuste to znovu.",
  },
  pair: {
    scan: "Naskenovat kód",
    where:
      "Na počítači s vaším přihlášením otevřete Nastavení, „Přihlášení a zabezpečení“, a zobrazte kód.",
    body: "Pokračujte, jen pokud je to právě naskenovaný kód z vašeho vlastního Novogentu.",
    noCamera:
      "Aplikace nesmí používat fotoaparát. Povolte ho v nastavení telefonu, nebo zadejte adresu.",
    unreachable: "{{host}} neodpověděl. Zkontrolujte, jestli je telefon online a dosáhne na něj.",
    used: "Tento kód vypršel nebo už byl použitý. Zobrazte nový a naskenujte ho.",
    other:
      "Tento kód patří k jinému účtu na {{host}}. Chcete-li na tomto telefonu účet změnit, nejdřív se tam odhlaste.",
    failed: "Přihlášení se nepovedlo. Zkuste to znovu.",
  },
  lock: {
    title: "Zámek aplikace",
    body: "Aplikace po návratu chce obličej, otisk prstu nebo kód a přepínač aplikací skryje, co na ní je.",
    bodyAndroid:
      "Aplikace po návratu chce obličej, otisk prstu nebo zámek obrazovky. Přepínač aplikací skryje, co na ní je, a snímky obrazovky aplikace jsou vypnuté.",
    noPasscode: "Nejdřív v nastavení telefonu nastavte zámek obrazovky.",
    locked: "Novogent je zamčený",
    unlock: "Odemknout",
    ask: "Odemknout Novogent",
  },
  files: {
    from: "Odkud?",
    library: "Fotky a videa",
    camera: "Vyfotit",
    documents: "Soubory",
    paste: "Vložit obrázek",
    noPicture: "Ve schránce není žádný obrázek.",
    noCamera: "Aplikace nesmí používat fotoaparát. Povolte ho v nastavení telefonu.",
    notRead: "Soubor se nepodařilo přečíst. Zkuste to znovu.",
    sending: "{{percent}} %",
    share: "Uložit nebo sdílet",
    shareNamed: "Uložit nebo sdílet {{name}}",
    openElsewhere: "Otevřít v jiné aplikaci",
    noApp: "Žádná aplikace v tomto telefonu soubor {{name}} neotevře.",
    refused: "Tento soubor nesmíte otevřít.",
    options: "Filtrovat a seřadit",
    seek: "Pozice v {{name}}",
    zoom: "Pro bližší pohled roztáhněte prsty nebo dvakrát klepněte.",
  },
  push: {
    blocked:
      "Telefon blokuje oznámení Novogentu. Povolte je v nastavení telefonu a potom tohle zapněte.",
    noPush:
      "Tento telefon se nepodařilo přihlásit k oznámením přes Google Play. Zkuste to později.",
    general: "Máte novinky. Otevřete Novogent a podívejte se.",
    sending: "Odesílání vaší odpovědi",
    failed: "Vaše odpověď nebyla přijata. Otevřete Novogent a odpovězte.",
    gone: "To, čeho se toto oznámení týkalo, už tu není.",
    channel: {
      requests: "Žádosti a rozhodnutí",
      messages: "Zprávy",
      calls: "Zmeškané hovory",
      routines: "Rutiny",
      company: "Práce a rozpočet",
    },
  },
  progress: {
    channel: "Boti v práci",
    stopping: "Zastavování",
    failed: "Zastavení se nepovedlo. Otevřete Novogent",
  },
  board: {
    choose: "Vybrat",
  },
  chat: {
    select: "Vybrat text",
    selectHint: "Podržte slovo a přetáhněte na poslední, které chcete.",
    emojiHint: "Napište libovolné emoji z klávesnice.",
  },
  groups: {
    link: {
      title: "Tento telefon ten pracovní prostor nezná",
      body: "Odkaz patří k {{host}}. Přidejte ten pracovní prostor, přihlaste se k němu a odkaz otevřete znovu.",
    },
  },
  cards: {
    frameAsks: "Nechat stránku pokračovat?",
    frameOpens: "Otevřít tuto adresu?",
    frameSends: "Poslat to Botovi?",
    frameYes: "Pokračovat",
  },
  company: {
    moveUnder: "Přesunout pod někoho jiného",
    moved: "Nový vedoucí ({{name}}): {{to}}.",
    movedToTop: "{{name}} je teď bez vedoucího.",
  },
  abilities: {
    toApp: "Návrat do aplikace k dokončení přihlášení ke službě {{service}}.",
    openApp: "Otevřít aplikaci",
    shareCode: "Uložit nebo sdílet kód",
    codeName: "kod",
    shareFailed: "Kód se nepodařilo sdílet. Zkuste to znovu.",
  },
  settings: {
    textSize: "Řídí se velikostí textu v nastavení telefonu.",
    otherPerson: "Přihlášení tam patří někomu jinému. Přihlaste se jako vy.",
    passkeyInBrowser: "Otevře tento pracovní prostor v prohlížeči telefonu.",
    pairAnother: "Přihlaste jiný telefon bez psaní adresy a hesla.",
    sendLink: "Poslat odkaz",
    openPhoneSettings: "Otevřít nastavení telefonu",
    notifyAlways:
      "Novogent vám dá vědět, když Bot skončí, potřebuje vás nebo má novinky z rutiny, i když je zavřený.",
    notifyWhileOpen:
      "Novogent vám dá vědět, když Bot skončí, potřebuje vás nebo má novinky z rutiny, dokud je aplikace otevřená. Po zavření sem nic nepřijde.",
    notifyUnsupported:
      "Tento telefon nemá služby Google Play, které přenášejí oznámení, takže sem žádná nepřijdou.",
    menuHint:
      "Stránku nebo skupinu přesunete jejím tlačítkem možností. Skryté stránky zůstávají v nabídce „Další“.",
    menuEmpty: "Zatím žádné stránky. Přesuňte sem nějakou jejím tlačítkem možností.",
    menuAllShown: "Všechny stránky jsou v nabídce.",
    moveTo: "Přesunout do: {{name}}",
    colour: {
      title: "Vybrat barvu",
      use: "Použít tuto barvu",
      hue: "Odstín",
      saturation: "Sytost",
      brightness: "Jas",
    },
  },
  voice: {
    micDenied:
      "Aplikace nesmí používat mikrofon. Povolte ho v nastavení telefonu. Psát můžete i tak.",
    paused: "Zvuk si vzalo něco jiného v telefonu. Hovor je pozastavený.",
    resume: "Pokračovat v hovoru",
    speed: "Rychlost přehrávání {{speed}}",
    tooLong: "Tato nahrávka je na přehrání tady příliš dlouhá. Otevřete ji ze Souborů.",
    gestures:
      "Klepnutím kliknete, podržením kliknete pravým tlačítkem a tažením vybíráte. Dvěma prsty posouváte a sevřením přibližujete.",
    whole: "Zobrazit celou obrazovku",
  },
  apps: {
    saves: "Uložit tento soubor?",
    noMicrophone:
      "Aplikace nesmí používat mikrofon. Povolte ho v nastavení telefonu a zkuste to znovu.",
  },
  server: {
    workspaceThere:
      "Tento pracovní prostor se otevře jen na počítači samotného serveru. K otevření tady nastavte v jeho nastavení tam vzdálený přístup.",
    copyCode: "Kopírovat kód",
    codeCopied: "Zkopírováno",
    sendThere: "Poslat na jiné zařízení",
    leavingPhone:
      "Tento telefon přijde o pracovní prostor na adrese {{address}}. Potom ho tady otevřete na {{next}}.",
    leavingPhoneThere:
      "Tento telefon přijde o pracovní prostor. Potom se otevře jen na počítači samotného serveru, na adrese http://localhost:{{port}}.",
    elsewhere: "Novogent se stěhuje na novou adresu. Za chvíli ho tam otevřete.",
    onlyThere:
      "Novogent se teď otevře jen na počítači samotného serveru. Tam použijte tuto adresu.",
    notThereYet:
      "Na nové adrese zatím z tohoto telefonu nic neodpovídá. Zkuste to za chvíli znovu.",
  },
  notFound: {
    title: "Tato stránka neexistuje",
    home: "Přejít na začátek",
  },
};
