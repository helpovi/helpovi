import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Zápisky pro {{company}}",
  notice:
    "Dobrý den, jsem AI asistent firmy {{company}} a dělám v tomto hovoru zápisky pro člověka, který mě o to požádal. Čtu titulky od Googlu a nenahrávám zvuk ani obraz. Pokud zápisky nechcete, odeberte mě z hovoru.",
  title: "Zápisky ze schůzky",
  untitled: "Hovor v Google Meet",
  intro:
    "Pošlete Bota {{name}} na hovor v Google Meet, který začínáte nebo na který máte pozvánku. Potom tu budete mít shrnutí, rozhodnutí a úkoly.",
  loadError: "Vaše schůzky se nepodařilo načíst.",
  setUp: {
    title: "Připravit Bota {{name}} na hovory",
    body: "{{name}} potřebuje doplněk Google Meet pro Hermes Agent a vlastní prohlížeč. Stahování trvá pár minut a nic nestojí.",
    action: "Nastavit",
    working: "Probíhá příprava na hovory. Trvá to pár minut a tuto stránku můžete opustit.",
    failed:
      "Nastavení se nedokončilo. Zkontrolujte, jestli má server připojení a volné místo, a zkuste to znovu.",
    failedStart: "Nastavení se nepodařilo spustit.",
    owner: "Nejdřív to musí nastavit vlastník. Stačí jedno stisknutí na této stránce.",
  },
  unfit: {
    title: "{{name}} se tady nemůže připojit k hovorům",
    body: "Jeho počítač, nebo verze doplňku Google Meet na něm, s tím nefunguje. Aktualizace Novogentu to může vrátit.",
  },
  away: "Počítač Bota {{name}} teď neodpovídá, takže se k hovoru nemůže připojit.",
  noRight:
    "Své zápisky si tu můžete přečíst. K poslání Bota {{name}} na hovor potřebujete právo zadávat mu práci.",
  start: {
    title: "Dělat zápisky z hovoru",
    link: "Odkaz na Google Meet",
    linkHint: "Vždy jeden hovor, například meet.google.com/abc-defg-hij",
    language: "Jazyk, kterým se v hovoru mluví",
    action: "Dělat zápisky",
    failed: "Bota {{name}} se nepodařilo poslat na hovor. Zkuste to znovu.",
    refused: {
      link: "Tohle není odkaz na hovor v Google Meet. Zkopírujte ho z pozvánky nebo přímo z hovoru.",
      busy: "Některý Bot už je pro někoho na hovoru. Zápisky se dělají vždy jen z jednoho hovoru.",
      held: "{{name}} má pozastavenou práci, nebo vyčerpaný rozpočet na tento měsíc.",
      notReady:
        "{{name}} ještě není připravený na hovory. Podívejte se na tuto stránku za chvíli znovu.",
    },
  },
  upcoming: {
    title: "Z vašeho kalendáře",
    footer: "Hovory v příštích 24 hodinách. Vyberte jeden a stiskněte „Dělat zápisky“.",
    none: "V příštích 24 hodinách není žádný hovor v Google Meet.",
    failed: "Kalendář se nepodařilo přečíst.",
    connect: "Propojit Google Kalendář",
    connectNote: "Potom si tu hovor vyberete a nemusíte vkládat odkaz.",
  },
  facts: {
    title: "Než začnete",
    notice:
      "{{name}} nejdřív napíše do chatu hovoru, že dělá zápisky. Když to nejde, odejde a žádné nedělá.",
    enters:
      "Připojí se pod jménem, které říká, že dělá zápisky, a někdo v hovoru ho musí vpustit. Po {{minutes}} minutách u dveří odejde.",
    server:
      "Google Meet může server v datovém centru odmítnout. Pokud se to stane, uvidíte to tady.",
    source:
      "Zápisky vycházejí z titulků od Googlu, takže jméno nebo číslo může být špatně. Zvuk ani obraz se nenahrávají.",
    kept: "Slova z hovoru se uchovávají {{days}} dní, jen pro vás, a potom se smažou. Služba AI Bota {{name}} je jednou přečte a napíše zápisky.",
  },
  list: {
    title: "Vaše hovory",
    footer:
      "Vidíte je jen vy. Zápisky zůstanou, dokud je nesmažete nebo dokud se Bot nesmaže natrvalo.",
    empty: "Zatím žádný hovor.",
  },
  stage: {
    starting: "Připojuje se k hovoru",
    waiting: "Čeká na vpuštění",
    joined: "Oznamuje to lidem v hovoru",
    noting: "Dělá zápisky",
    notingFor_one: "Zápisky už {{count}} minutu",
    notingFor_few: "Zápisky už {{count}} minuty",
    notingFor_many: "Zápisky už {{count}} minuty",
    notingFor_other: "Zápisky už {{count}} minut",
    writing: "Píše zápisky",
    done: "Zápisky jsou hotové",
    failed: "Zápisky se nenapsaly",
    empty: "Nikdo nepromluvil, takže žádné zápisky nejsou",
    ended: "Ukončeno",
  },
  hint: {
    waiting: "Vpusťte ho z hovoru. Jeho jméno tam říká, že dělá zápisky.",
    captions: "Titulky od Googlu se nezapnuly, takže se zatím nic nezapisuje.",
    language: "Titulky od Googlu zůstávají v jiném jazyce, než je ten vybraný.",
  },
  reason: {
    nobody: "Do {{minutes}} minut Bota {{name}} nikdo nevpustil, takže odešel.",
    refused:
      "Google Meet nebo hostitel Bota {{name}} odmítl. Stává se to, když je jeho počítač server v datovém centru.",
    notice: "Bot {{name}} nemůže psát do chatu hovoru, takže odešel a zápisky nedělal.",
    over: "Všichni z hovoru odešli.",
    left: "Bot {{name}} odešel před koncem hovoru.",
    removed: "Bota {{name}} někdo z hovoru odebral.",
    long: "Bot {{name}} odešel po {{hours}} hodinách, což je nejdéle, kolik v hovoru zůstává.",
    unfit: "Doplněk Google Meet se změnil a Bot {{name}} se už nedokáže ohlásit. Nepřipojil se.",
    failed: "Připojení k hovoru se ztratilo.",
  },
  trouble: {
    held: "{{name}} má pozastavenou práci, nebo vyčerpaný rozpočet na tento měsíc. Slova jsou uložená, takže to můžete zkusit znovu.",
    signedOut:
      "Služba AI Bota {{name}} k tomu nemá přihlášení. Slova jsou uložená, takže to můžete zkusit znovu.",
    model: "Služba AI Bota {{name}} nedala použitelnou odpověď. Zkuste to znovu.",
    interrupted: "Počítač Bota {{name}} neodpověděl. Zkuste to znovu.",
  },
  leave: "Odejít teď",
  leaveFailed: "K Botovi {{name}} zpráva nedorazila. Pokud zůstane, odeberte ho z hovoru ručně.",
  open: "Otevřít zápisky",
  close: "Zavřít",
  again: "Napsat zápisky",
  againFailed: "Psaní se nepodařilo spustit. Zkuste to znovu.",
  loadOne: "Tento hovor se nepodařilo načíst.",
  gone: "Tento hovor už tu není.",
  summary: "Shrnutí",
  decisions: "Rozhodnutí",
  tasks: {
    title: "Úkoly",
    footer: "Kartu na nástěnce vidí všichni, kdo tam pracují. Je na ní uvedeno, kdo si úkol vzal.",
    nobody: "Nikdo nebyl jmenován",
    outside: "{{who}}, mimo tento pracovní prostor",
    add: "Přidat kartu",
    added: "Na nástěnce",
    all_one: "Přidat {{count}} kartu",
    all_few: "Přidat {{count}} karty",
    all_many: "Přidat {{count}} karty",
    all_other: "Přidat {{count}} karet",
    failed: "Kartu se nepodařilo přidat. Zkuste to znovu.",
  },
  card: {
    who: "Na starosti má: {{name}}",
    when: "Kdy: {{when}}",
    from: "Ze zápisků z hovoru: {{title}}",
  },
  words: {
    title: "Co zaznělo",
    footer: "Uchovává se do {{date}} jen pro vás. Zálohy vytvořené dřív to pořád obsahují.",
    forget: "Smazat slova",
    ask: "Smazat, co zaznělo?",
    body: "Zápisky zůstanou. Potom už je nepůjde napsat znovu.",
    failed: "Slova se nepodařilo smazat.",
  },
  delete: {
    action: "Smazat tento hovor",
    ask: "Smazat tento hovor?",
    body: "Jeho zápisky a slova nenávratně zmizí. Přidané karty zůstanou.",
    failed: "Hovor se nepodařilo smazat.",
    done: "Hovor smazán",
  },
};
