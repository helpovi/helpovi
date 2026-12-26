import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Prihlásený účet: {{name}}",
    workspaces: "Vaše pracovné priestory",
    remove: "Odobrať z tohto telefónu",
    connected: "Na adrese {{host}} je Novogent.",
    offline: "Adresa {{host}} neodpovedala. Skontrolujte pripojenie alebo či je server zapnutý.",
    serverTooOld: {
      title: "Tento pracovný priestor treba aktualizovať",
      body: "Na adrese {{host}} beží starší Novogent, než s akým táto aplikácia funguje. Vlastník ho môže aktualizovať na webe v Nastavenia > Server.",
    },
    appTooOld: {
      title: "Túto aplikáciu treba aktualizovať",
      reopen:
        "Na adrese {{host}} beží novší Novogent a má aktualizáciu. Zavrite aplikáciu a otvorte ju znova.",
      install:
        "Na adrese {{host}} beží novší Novogent, než s akým táto aplikácia funguje. Nainštalujte najnovšiu aplikáciu a otvorte ju znova.",
    },
  },
  signIn: {
    title: "Prihlásenie na {{host}}",
    waiting: "Prihláste sa tam a schváľte tento kód. Aplikácia sa prihlási sama.",
    wrongPassword: "E-mail alebo heslo je nesprávne.",
    tooMany: "Priveľa pokusov. Počkajte minútu a skúste to znova.",
    denied: "Prihlásenie bolo v prehliadači odmietnuté.",
    expired: "Kód vypršal skôr, ako bol schválený. Skúste to znova.",
    failed: "Prihlásenie sa nepodarilo. Skontrolujte pripojenie a skúste to znova.",
  },
  pair: {
    scan: "Naskenovať kód",
    where:
      "Na počítači, kde ste prihlásení, otvorte Nastavenia, Prihlásenie a zabezpečenie a zobrazte kód.",
    body: "Pokračujte, len ak ste práve naskenovali kód z vlastného Novogentu.",
    noCamera:
      "Aplikácia nesmie používať fotoaparát. Povoľte to v nastaveniach telefónu alebo zadajte adresu.",
    unreachable:
      "Adresa {{host}} neodpovedala. Skontrolujte, či je telefón online a či sa k nej dostane.",
    used: "Tento kód vypršal alebo sa už použil. Zobrazte nový a naskenujte ho.",
    other:
      "Tento kód patrí inému účtu na {{host}}. Ak chcete na tomto telefóne zmeniť účet, najprv sa tam odhláste.",
    failed: "Prihlásenie sa nepodarilo. Skúste to znova.",
  },
  lock: {
    title: "Zámok aplikácie",
    body: "Pri návrate do aplikácie sa pýta tvár, odtlačok prsta alebo kód a v prepínači aplikácií je jej obsah skrytý.",
    bodyAndroid:
      "Pri návrate do aplikácie sa pýta tvár, odtlačok prsta alebo zámka obrazovky. V prepínači aplikácií je obsah skrytý a snímky obrazovky aplikácie sú vypnuté.",
    noPasscode: "Najprv nastavte v telefóne zámku obrazovky.",
    locked: "Novogent je zamknutý",
    unlock: "Odomknúť",
    ask: "Odomknite Novogent",
  },
  files: {
    from: "Odkiaľ?",
    library: "Fotky a videá",
    camera: "Odfotiť",
    documents: "Súbory",
    paste: "Vložiť obrázok",
    noPicture: "V schránke nie je obrázok.",
    noCamera: "Aplikácia nesmie používať fotoaparát. Povoľte to v nastaveniach telefónu.",
    notRead: "Súbor sa nepodarilo prečítať. Skúste to znova.",
    sending: "{{percent}} %",
    share: "Uložiť alebo zdieľať",
    shareNamed: "Uložiť alebo zdieľať: {{name}}",
    openElsewhere: "Otvoriť v inej aplikácii",
    noApp: "V tomto telefóne nie je aplikácia, ktorá otvorí {{name}}.",
    refused: "Tento súbor nesmiete otvoriť.",
    options: "Filtrovať a zoradiť",
    seek: "Poloha v súbore {{name}}",
    zoom: "Priblížte dvoma prstami alebo dvojitým klepnutím.",
  },
  push: {
    blocked:
      "Telefón blokuje upozornenia Novogentu. Povoľte ich v nastaveniach telefónu a potom to tu zapnite.",
    noPush: "Tento telefón sa nemohol prihlásiť na upozornenia cez Google Play. Skúste to neskôr.",
    general: "Máte novinky. Otvorte Novogent a pozrite si ich.",
    sending: "Odosiela sa vaša odpoveď",
    failed: "Vaša odpoveď sa neprijala. Otvorte Novogent a odpovedzte tam.",
    gone: "To, čoho sa toto upozornenie týkalo, tu už nie je.",
    channel: {
      requests: "Žiadosti a rozhodnutia",
      messages: "Správy",
      calls: "Zmeškané hovory",
      routines: "Rutiny",
      company: "Práca a rozpočet",
    },
  },
  progress: {
    channel: "Pracujúce Boty",
    stopping: "Zastavuje sa",
    failed: "Nepodarilo sa zastaviť. Otvorte Novogent",
  },
  board: {
    choose: "Vybrať",
  },
  chat: {
    select: "Vybrať text",
    selectHint: "Podržte slovo a potiahnite po posledné, ktoré chcete.",
    emojiHint: "Napíšte ľubovoľný emoji z klávesnice.",
  },
  groups: {
    link: {
      title: "Tento telefón ten pracovný priestor nepozná",
      body: "Odkaz patrí adrese {{host}}. Pridajte ten pracovný priestor, prihláste sa doň a odkaz otvorte znova.",
    },
  },
  cards: {
    frameAsks: "Nechať túto stránku pokračovať?",
    frameOpens: "Otvoriť túto adresu?",
    frameSends: "Poslať toto Botovi?",
    frameYes: "Pokračovať",
  },
  company: {
    moveUnder: "Presunúť pod niekoho iného",
    moved: "{{name}} teraz spadá pod: {{to}}.",
    movedToTop: "{{name}} teraz nespadá pod nikoho.",
  },
  abilities: {
    toApp: "Vraciate sa do aplikácie, aby sa dokončilo prihlásenie do služby {{service}}.",
    openApp: "Otvoriť aplikáciu",
    shareCode: "Uložiť alebo zdieľať kód",
    codeName: "kód",
    shareFailed: "Kód sa nepodarilo zdieľať. Skúste to znova.",
  },
  settings: {
    textSize: "Riadi sa veľkosťou písma v nastaveniach telefónu.",
    otherPerson: "Prihlásil sa tam niekto iný. Prihláste sa sami.",
    passkeyInBrowser: "Otvorí tento pracovný priestor v prehliadači telefónu.",
    pairAnother: "Prihláste ďalší telefón bez písania adresy a hesla.",
    sendLink: "Poslať odkaz",
    openPhoneSettings: "Otvoriť nastavenia telefónu",
    notifyAlways:
      "Novogent dá vedieť, keď Bot skončí, potrebuje vás alebo má novinku z rutiny, aj keď je zavretý.",
    notifyWhileOpen:
      "Novogent dá vedieť, keď Bot skončí, potrebuje vás alebo má novinku z rutiny, kým je aplikácia otvorená. Po jej zavretí sem nič nepríde.",
    notifyUnsupported:
      "Tento telefón nemá služby Google Play, ktoré doručujú upozornenia, preto sem žiadne neprídu.",
    menuHint:
      "Stránku alebo skupinu presuniete tlačidlom s možnosťami. Skryté stránky zostávajú v ponuke Ďalšie.",
    menuEmpty: "Zatiaľ žiadne stránky. Presuňte sem niektorú tlačidlom s možnosťami.",
    menuAllShown: "Všetky stránky sú v ponuke.",
    moveTo: "Presunúť do: {{name}}",
    colour: {
      title: "Vyberte farbu",
      use: "Použiť túto farbu",
      hue: "Odtieň",
      saturation: "Sýtosť",
      brightness: "Jas",
    },
  },
  voice: {
    micDenied:
      "Aplikácia nesmie používať mikrofón. Povoľte to v nastaveniach telefónu. Stále môžete písať.",
    paused: "Zvuk prevzalo niečo iné v telefóne. Hovor je pozastavený.",
    resume: "Pokračovať v hovore",
    speed: "Rýchlosť prehrávania {{speed}}",
    tooLong: "Táto nahrávka je na prehratie tu pridlhá. Otvorte ju zo Súborov.",
    gestures:
      "Klepnutím kliknete, podržaním kliknete pravým tlačidlom a potiahnutím vyberiete. Dva prsty posúvajú a roztiahnutím priblížite.",
    whole: "Zobraziť celú obrazovku",
  },
  apps: {
    saves: "Uložiť tento súbor?",
    noMicrophone:
      "Aplikácia nesmie používať mikrofón. Povoľte to v nastaveniach telefónu a skúste to znova.",
  },
  server: {
    workspaceThere:
      "Tento pracovný priestor sa otvára len na vlastnom počítači servera. Ak ho chcete otvoriť tu, nastavte tam v nastaveniach vzdialený prístup.",
    copyCode: "Kopírovať kód",
    codeCopied: "Skopírované",
    sendThere: "Poslať na iné zariadenie",
    leavingPhone:
      "Tento telefón príde o pracovný priestor na adrese {{address}}. Potom ho tu otvorte na adrese {{next}}.",
    leavingPhoneThere:
      "Tento telefón príde o pracovný priestor. Potom sa bude otvárať len na vlastnom počítači servera, na adrese http://localhost:{{port}}.",
    elsewhere: "Novogent sa sťahuje na novú adresu. O chvíľu ho otvorte tam.",
    onlyThere:
      "Novogent sa teraz otvára len na vlastnom počítači servera. Túto adresu použite tam.",
    notThereYet:
      "Na novej adrese sa z tohto telefónu zatiaľ nič neozýva. O chvíľu to skúste znova.",
  },
  notFound: {
    title: "Táto stránka neexistuje",
    home: "Prejsť na začiatok",
  },
};
