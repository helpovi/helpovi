import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Zapisovanie pre {{company}}",
  notice:
    "Dobrý deň, som AI asistent firmy {{company}} a v tomto hovore zapisujem poznámky pre toho, kto ma o to požiadal. Čítam titulky od Googlu a nenahrávam zvuk ani video. Ak nechcete, aby sa zapisovali poznámky, odoberte ma z hovoru.",
  title: "Poznámky zo stretnutí",
  untitled: "Hovor v Google Meet",
  intro:
    "Pošlite Bota {{name}} do hovoru v Google Meet, ktorý začnete alebo na ktorý vás pozvali. Potom tu nájdete zhrnutie, rozhodnutia a úlohy.",
  loadError: "Nepodarilo sa načítať vaše stretnutia.",
  setUp: {
    title: "Pripraviť Bota {{name}} na hovory",
    body: "{{name}} potrebuje doplnok Google Meet pre Hermes Agent a vlastný prehliadač. Sťahovanie trvá niekoľko minút a nič nestojí.",
    action: "Nastaviť",
    working: "Prebieha príprava na hovory. Trvá to niekoľko minút a môžete z tejto stránky odísť.",
    failed:
      "Nastavenie sa nedokončilo. Skontrolujte, či má server pripojenie a voľné miesto, a skúste to znova.",
    failedStart: "Nastavenie sa nepodarilo spustiť.",
    owner: "Najprv to musí nastaviť vlastník. Na tejto stránke stačí jedno stlačenie.",
  },
  unfit: {
    title: "{{name}} sa tu nemôže pripojiť k hovorom",
    body: "Jeho počítač alebo verzia doplnku Google Meet na ňom s tým nefunguje. Aktualizácia Novogentu to môže vrátiť.",
  },
  away: "Počítač Bota {{name}} teraz neodpovedá, preto sa nemôže pripojiť k hovoru.",
  noRight:
    "Svoje poznámky si tu môžete prečítať. Na poslanie Bota {{name}} do hovoru potrebujete právo zadávať mu prácu.",
  start: {
    title: "Zapisovať poznámky v hovore",
    link: "Odkaz na Google Meet",
    linkHint: "Naraz jeden hovor, napríklad meet.google.com/abc-defg-hij",
    language: "Jazyk, ktorým sa v hovore hovorí",
    action: "Zapisovať",
    failed: "Nepodarilo sa poslať Bota {{name}} do hovoru. Skúste to znova.",
    refused: {
      link: "Toto nie je odkaz na hovor v Google Meet. Skopírujte ho z pozvánky alebo priamo z hovoru.",
      busy: "Niektorý Bot je už pre niekoho odtiaľto v hovore. Poznámky sa zapisujú naraz len v jednom hovore.",
      held: "{{name}} je pozastavený alebo má vyčerpaný mesačný rozpočet.",
      notReady:
        "{{name}} ešte nie je pripravený na hovory. O chvíľu sa na túto stránku pozrite znova.",
    },
  },
  upcoming: {
    title: "Z vášho kalendára",
    footer: "Hovory v najbližších 24 hodinách. Vyberte jeden a stlačte Zapisovať.",
    none: "V najbližších 24 hodinách nie je žiaden hovor v Google Meet.",
    failed: "Nepodarilo sa prečítať váš kalendár.",
    connect: "Pripojte svoj Kalendár Google",
    connectNote: "Potom si hovor vyberiete tu a nebudete musieť vkladať jeho odkaz.",
  },
  facts: {
    title: "Skôr ako začnete",
    notice:
      "{{name}} najprv napíše do četu hovoru, že zapisuje poznámky. Ak nemôže, odíde a nezapíše nič.",
    enters:
      "Pripojí sa pod menom, ktoré hovorí, že zapisuje poznámky, a niekto v hovore ho musí vpustiť. Po {{minutes}} minútach čakania pri dverách odíde.",
    server: "Google Meet môže odmietnuť server v dátovom centre. Ak sa to stane, uvidíte to tu.",
    source:
      "Poznámky vychádzajú z titulkov od Googlu, preto môže byť meno alebo číslo nesprávne. Zvuk ani video sa nenahrávajú.",
    kept: "Slová z hovoru sa uchovávajú {{days}} dní len pre vás a potom sa odstránia. AI služba Bota {{name}} si ich raz prečíta, aby napísala poznámky.",
  },
  list: {
    title: "Vaše hovory",
    footer:
      "Vidíte ich len vy. Poznámky zostávajú, kým ich neodstránite alebo kým sa Bot natrvalo neodstráni.",
    empty: "Zatiaľ žiadny hovor.",
  },
  stage: {
    starting: "Pripája sa k hovoru",
    waiting: "Čaká na vpustenie",
    joined: "Informuje ľudí v hovore",
    noting: "Zapisuje poznámky",
    notingFor_one: "Zapisuje poznámky {{count}} minútu",
    notingFor_few: "Zapisuje poznámky {{count}} minúty",
    notingFor_many: "Zapisuje poznámky {{count}} minúty",
    notingFor_other: "Zapisuje poznámky {{count}} minút",
    writing: "Píšu sa poznámky",
    done: "Poznámky sú hotové",
    failed: "Poznámky sa nenapísali",
    empty: "Nikto nehovoril, preto nie sú poznámky",
    ended: "Skončené",
  },
  hint: {
    waiting: "Vpustite ho z hovoru. Jeho meno tam hovorí, že zapisuje poznámky.",
    captions: "Titulky od Googlu sa nezapli, preto sa zatiaľ nič nezapisuje.",
    language: "Titulky od Googlu zostávajú v inom jazyku, než ste vybrali.",
  },
  reason: {
    nobody: "Za {{minutes}} minút ho nikto nevpustil, preto {{name}} odišiel.",
    refused:
      "Google Meet alebo organizátor Bota {{name}} odmietli. Stáva sa to, keď je jeho počítačom server v dátovom centre.",
    notice: "{{name}} nemohol písať do četu hovoru, preto odišiel a nezapísal žiadne poznámky.",
    over: "Všetci odišli z hovoru.",
    left: "{{name}} odišiel pred koncom hovoru.",
    removed: "Niekto odobral Bota {{name}} z hovoru.",
    long: "{{name}} odišiel po {{hours}} hodinách, dlhšie v hovore nezostáva.",
    unfit: "Doplnok Google Meet sa zmenil a {{name}} sa už nevie ohlásiť. Nepripojil sa.",
    failed: "Spojenie s hovorom sa prerušilo.",
  },
  trouble: {
    held: "{{name}} je pozastavený alebo má vyčerpaný mesačný rozpočet. Slová sú uchované, takže to môžete skúsiť znova.",
    signedOut:
      "AI služba Bota {{name}} na to nemá prihlásenie. Slová sú uchované, takže to môžete skúsiť znova.",
    model: "AI služba Bota {{name}} nedala použiteľnú odpoveď. Skúste to znova.",
    interrupted: "Počítač Bota {{name}} neodpovedal. Skúste to znova.",
  },
  leave: "Odísť teraz",
  leaveFailed: "{{name}} správu nedostal. Ak zostane v hovore, odoberte ho sami.",
  open: "Otvoriť poznámky",
  close: "Zavrieť",
  again: "Napísať poznámky",
  againFailed: "Písanie sa nepodarilo spustiť. Skúste to znova.",
  loadOne: "Nepodarilo sa načítať tento hovor.",
  gone: "Tento hovor tu už nie je.",
  summary: "Zhrnutie",
  decisions: "Rozhodnutia",
  tasks: {
    title: "Úlohy",
    footer: "Kartu na nástenke vidí každý, kto tam pracuje. Je na nej, kto si úlohu vzal.",
    nobody: "Nikto nebol menovaný",
    outside: "{{who}}, mimo tohto pracovného priestoru",
    add: "Pridať kartu",
    added: "Na nástenke",
    all_one: "Pridať {{count}} kartu",
    all_few: "Pridať {{count}} karty",
    all_many: "Pridať {{count}} karty",
    all_other: "Pridať {{count}} kariet",
    failed: "Kartu sa nepodarilo pridať. Skúste to znova.",
  },
  card: {
    who: "Vzal si: {{name}}",
    when: "Kedy: {{when}}",
    from: "Z poznámok z hovoru: {{title}}",
  },
  words: {
    title: "Čo zaznelo",
    footer: "Uchováva sa do {{date}} len pre vás. Záloha urobená predtým to stále obsahuje.",
    forget: "Odstrániť slová",
    ask: "Odstrániť, čo zaznelo?",
    body: "Poznámky zostávajú. Potom sa už nedajú napísať znova.",
    failed: "Slová sa nepodarilo odstrániť.",
  },
  delete: {
    action: "Odstrániť tento hovor",
    ask: "Odstrániť tento hovor?",
    body: "Jeho poznámky a slová sa natrvalo odstránia. Karty, ktoré ste pridali, zostávajú.",
    failed: "Hovor sa nepodarilo odstrániť.",
    done: "Hovor odstránený",
  },
};
