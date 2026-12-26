import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "E-mailová adresa",
  open: "E-mailová adresa Bota {{name}}",
  none: "Zatím žádná",
  intro:
    "Přepošlete Botovi {{name}} e-mail, napište nad něj, co chcete, a odpověď přijde ve stejném vlákně, jen vám. Práci najdete i tady v aplikaci.",
  loadError: "E-mailovou adresu se nepodařilo načíst.",
  notSetUp: {
    title: "{{name}} zatím nemá e-mailovou adresu",
    body: "Vlastník ji může nastavit se schránkou, kterou už máte.",
  },
  address: {
    copy: "Kopírovat adresu",
    copied: "Zkopírováno",
    contact: "Uložit do kontaktů",
    looked: "Zkontrolováno {{when}}",
    soon: "Schránka se zkontroluje do minuty.",
    behind: "Schránka: {{mailbox}}",
  },
  mine: {
    counts: "Práci spouští e-maily, které pošlete z adres: {{addresses}}.",
    none: "Zatím práci nespouští žádný váš e-mail. Nejdřív potvrďte adresu, ze které píšete.",
    open: "Vaše e-mailové adresy",
  },
  trouble: {
    signIn: "Schránka už nepřijímá své heslo. E-maily tam čekají, dokud nezadáte nové.",
    unreachable: "Se schránkou se teď nejde spojit. E-maily tam čekají.",
    channel:
      "Tento Bot teď na e-maily odpovídá jako na chatovací aplikaci. Vypněte tam E-mail, nebo mu tuto adresu odeberte.",
    missing: "Přihlašovací údaje ke schránce zmizely. Nastavte adresu znovu.",
  },
  setUp: {
    title: "Použít schránku, kterou máte",
    change: "Změnit schránku",
    note: "Vezměte takovou, která patří jen tomuto Botovi, například novou, kterou mu založíte. {{name}} čte jen novou poštu poslanou na jeho adresu a ostatní nechává být.",
    mailbox: "Schránka",
    mailboxHint: "Adresa, kterou se do ní přihlašujete",
    invalid: "Napište celou adresu, například ada@company.com.",
    password: "Její heslo",
    passwordHint:
      "Gmail, iCloud, Yahoo a většina služeb s dvoufázovým přihlášením tady chtějí heslo pro aplikace. Vytvoříte ho v nastavení zabezpečení schránky.",
    imap: "Server pro příchozí poštu (IMAP)",
    smtp: "Server pro odchozí poštu (SMTP)",
    serverHint: "Oba uvádí vaše poštovní služba na stránkách nápovědy.",
    other: "Lidé píšou na jinou adresu",
    otherHint:
      "Jen když e-maily pro tu adresu chodí do této schránky, například přeposílací adresa vaší domény. Jinak nechte prázdné.",
    submit: "Nastavit",
    working: "Přihlašuje se do schránky. Může to trvat minutu.",
    done: "{{name}} má teď e-mailovou adresu.",
    failed: "Nepodařilo se to nastavit. Zkuste to znovu.",
  },
  refused: {
    signIn: "Schránka tuto adresu a heslo nepřijala.",
    unreachable: "Poštovní server neodpověděl. Zkontrolujte názvy obou serverů.",
    channel:
      "Na tuto schránku už odpovídá Bot jako na chatovací aplikaci. Nejdřív tam vypněte E-mail.",
    missing: "Přihlašovací údaje se nepodařilo uložit. Zkuste to znovu.",
    receiver:
      "Tato schránka zatím neukazuje, kdo e-mail skutečně poslal, takže by podvodník mohl zadat Botovi práci. Pošlete na ni aspoň tři e-maily ze dvou různých poštovních služeb a potom to zkuste znovu. Pokud to tak zůstane, vezměte schránku u jiné služby.",
    taken: "Tuto poštu už dostává jiný Bot. Vyberte jinou adresu.",
  },
  turnOff: {
    action: "Odebrat adresu",
    title: "Odebrat adresu?",
    body: "{{name}} přestane číst e-maily a odpovídat na ně a heslo ke schránce se tady smaže. Pošta ve schránce zůstane.",
    confirm: "Odebrat",
    done: "Adresa je odebraná.",
    failed: "Nepodařilo se ji odebrat. Zkuste to znovu.",
  },
  others: {
    title: "Pošta od ostatních",
    note: "Tyto e-maily nic nespustily a nikdo nedostal odpověď. Jsou tu uvedené 30 dní.",
    empty: "Žádné další e-maily nepřišly.",
    loadError: "Ostatní e-maily se nepodařilo načíst.",
    noSubject: "Bez předmětu",
    reason: {
      unknown: "Tuto adresu tu nikdo nepotvrdil",
      automated: "Posláno strojem, například automatická odpověď o nepřítomnosti",
      unproven: "Odesílatele se nepodařilo ověřit",
      rights: "Tento člověk nesmí Botovi zadávat práci",
      large: "Větší než {{size}} MB",
      many_one: "Od tohoto člověka víc než {{count}} e-mail za hodinu",
      many_few: "Od tohoto člověka víc než {{count}} e-maily za hodinu",
      many_many: "Od tohoto člověka víc než {{count}} e-mailu za hodinu",
      many_other: "Od tohoto člověka víc než {{count}} e-mailů za hodinu",
    },
    add: "Přidat odesílatele",
    addTitle: "Čí je to adresa?",
    addNote:
      "Na adresu {{address}} přijde e-mail s odkazem. Jakmile ho tento člověk tady po přihlášení otevře, e-maily odtud budou spouštět práci. Tento e-mail se nezpracuje, proto ať ho pošle znovu.",
    person: "Člověk",
    choose: "Vyberte člověka",
    send: "Poslat odkaz",
    sent: "Odkaz je na cestě na {{address}}.",
    delete: "Smazat",
    deleteLabel: "Smazat e-mail „{{subject}}“",
    deleted: "Přesunuto do koše schránky.",
    onlyHere: "Odebráno z tohoto seznamu. Samotný e-mail ve schránce pořád je.",
    deleteFailed: "Nepodařilo se to smazat. Zkuste to znovu.",
  },
  my: {
    title: "Vaše e-mailové adresy",
    row: "E-maily, které z nich pošlete Botovi, spustí práci",
    intro:
      "Bot s e-mailovou adresou pracuje na tom, co mu přepošlete. E-mail bere za váš, jen když přijde z adresy potvrzené tady. Jeho text pak zůstane ve vašem chatu a odesílatel a předmět se uchovávají 90 dní, aby další e-mail ve stejném vlákně pokračoval tam.",
    loadError: "Vaše adresy se nepodařilo načíst.",
    empty: "Zatím nemáte potvrzenou žádnou adresu.",
    confirmed: "Potvrzeno",
    waiting: "Čeká, až otevřete odkaz",
    remove: "Odebrat",
    removeLabel: "Odebrat adresu {{address}}",
    removed: "Z adresy {{address}} se už práce nespouští.",
    removeFailed: "Nepodařilo se ji odebrat. Zkuste to znovu.",
    label: "Přidat adresu",
    hint: "Přijde vám e-mail s odkazem, který platí jeden den.",
    add: "Poslat odkaz",
    sent: "Odkaz je na cestě na {{address}}.",
    again: "Poslat znovu",
    confirmTitle: "Potvrďte svou adresu",
    confirmBody:
      "E-maily z adresy, na kterou tento odkaz přišel, budou spouštět práci pod vaším jménem. Potvrďte ji, jen pokud je to odkaz na vaši žádost, nebo vám ho poslal vlastník.",
    confirm: "Potvrdit",
    done: "E-maily z adresy {{address}} teď spouštějí práci.",
    expired:
      "Tento odkaz je příliš starý, už byl použitý, nebo byl poslán na cizí účet. Níže si vyžádejte nový.",
    confirmFailed: "Nepodařilo se ji potvrdit. Zkuste to znovu.",
  },
  link: {
    noMailbox:
      "Žádný Bot, kterému můžete psát, zatím nemá e-mailovou adresu, takže odkaz nemá co poslat.",
    tooMany:
      "To je teď příliš mnoho adres nebo odkazů. Zkuste to za hodinu, nebo některou odeberte.",
    taken: "Tato adresa už je u některého účtu potvrzená.",
    unsent: "E-mail se nepodařilo odeslat. Zkontrolujte adresu a zkuste to znovu.",
    failed: "Odkaz se nepodařilo poslat. Zkuste to znovu.",
  },
  notice: {
    list: "Pošta vaším jménem",
    title: {
      unproven: "Přišel e-mail vaším jménem a nepodařilo se ho ověřit",
      unknown: "E-mail vaším jménem nic nespustil",
      automated: "Automatický e-mail vaším jménem nic nespustil",
      rights: "Botovi {{name}} nemůžete zadávat práci e-mailem",
      large: "Váš e-mail byl pro Bota {{name}} příliš velký",
      many: "Za hodinu od vás přišlo Botovi {{name}} mnoho e-mailů",
      read: "{{name}} nemůže přečíst váš e-mail",
      work: "Bot {{name}} nedokončil práci z vašeho e-mailu",
      unsent: "Odpověď od Bota {{name}} na váš e-mail možná nedorazila",
    },
    body: {
      unproven:
        "Nic se nespustilo a nikdo nedostal odpověď. Pokud je to váš e-mail, dejte adresu Bota {{name}} do pole Komu a pošlete ho znovu. Pokud tam už byla, vaše poštovní služba nedoložila, že je skutečně od vás, proto pište z jiné své adresy. Pokud váš není, vaši adresu použil někdo jiný.",
      unknown: "Pošlete ho znovu z potvrzené adresy.",
      automated:
        "Nemusíte nic dělat, pokud to není váš vlastní e-mail. Pokud je, pošlete ho znovu jako nový.",
      rights: "Požádejte vlastníka o právo zadávat tomuto Botovi práci a pošlete e-mail znovu.",
      large:
        "Přijímají se e-maily do {{size}} MB. Pošlete ho s menšími soubory, nebo je přidejte v chatu.",
      many_one:
        "Tento byl nad limit {{count}} e-mailu za hodinu a nezpracoval se. Pošlete ho znovu později.",
      many_few:
        "Tento byl nad limit {{count}} e-mailů za hodinu a nezpracoval se. Pošlete ho znovu později.",
      many_many:
        "Tento byl nad limit {{count}} e-mailu za hodinu a nezpracoval se. Pošlete ho znovu později.",
      many_other:
        "Tento byl nad limit {{count}} e-mailů za hodinu a nezpracoval se. Pošlete ho znovu později.",
      read: "Už není ve schránce, nebo se odesílatele nepodařilo znovu ověřit. Pošlete ho ještě jednou.",
      work: "Otevřete chat a podívejte se, kam se práce dostala, nebo pošlete e-mail znovu.",
      unsent: "Podruhé se neodeslala. Přečtete si ji v chatu.",
    },
    line: "„{{subject}}“ na {{address}}, {{when}}",
    seen: "Hotovo",
    seenFailed: "Nepodařilo se to uklidit. Zkuste to znovu.",
  },
  chat: {
    line: "E-mail od {{name}}: {{subject}}",
    noSubject: "E-mail od {{name}}",
    files: "K němu: {{files}}",
  },
  letter: {
    answer: "{{name}}: odpověď v Novogentu. Celá konverzace: {{url}}",
    confirmSubject: "Potvrďte svou e-mailovou adresu pro Novogent",
    confirm:
      "Dobrý den,\n\nkdyž potvrdíte adresu {{address}}, můžete z ní přeposílat e-maily Botovi {{name}} a odpověď dostanete tam.\n\nOtevřete tento odkaz po přihlášení ke svému účtu Novogent. Platí jeden den:\n{{url}}\n\nPokud nevíte, o co jde, nic nedělejte.",
  },
};
