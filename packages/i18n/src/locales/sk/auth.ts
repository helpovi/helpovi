import type { Translated } from "../../translation";

export const auth: Translated = {
  signIn: "Prihlásiť sa",
  signOut: "Odhlásiť sa",
  welcomeBack: "Vitajte späť",
  signInHint: "Ste tu prvýkrát? Požiadajte toho, kto nainštaloval Helpovi, o odkaz s pozvánkou.",
  ownerTitle: "Nastavte Helpovi",
  ownerIntro:
    "Okrem vás tu zatiaľ nikto nie je. Tento pracovný priestor môžete spravovať a pozývať doň ďalších.",
  dataMissing:
    "Ak v tomto Helpovi už firma bola, zastavte sa: jej údaje nie sú pripojené k tomuto serveru.",
  dataMissingCheck:
    "Potom tu nevytvárajte účet. Pripojte zväzok alebo priečinok s firmou znova do /opt/data a reštartujte Helpovi. Firma sa vráti v pôvodnom stave. Ak ide o nový Helpovi, pokračujte nižšie.",
  dataLost:
    "Tento server si neuchováva údaje. Po aktualizácii alebo výmene servera sa všetko v ňom stratí. Pred vytvorením účtu pripojte do /opt/data pomenovaný zväzok alebo priečinok.",
  ownerCode: "Inštalačný kód",
  ownerCodeHint: "Kód z konca inštalácie alebo HELPOVI_OWNER_CODE, ak Helpovi beží v kontajneri.",
  ownerCodeMissing: "Zadajte inštalačný kód",
  invitedTitle: "Máte pozvánku",
  invitedIntro:
    "Vytvorte si účet a začnite pracovať s Botmi v tomto pracovnom priestore. Jeho vlastníci si môžu prečítať, čo im píšete.",
  createAccount: "Vytvoriť účet",
  toSignIn: "Prejsť na prihlásenie",
  unreachable: "S Helpovi sa teraz nedá spojiť.",
  name: "Meno",
  email: "E-mail",
  password: "Heslo",
  submitting: "Odosiela sa…",
  invalidEmail: "Zadajte platnú e-mailovú adresu",
  shortName: "Použite aspoň 2 znaky",
  shortPassword: "Použite aspoň 8 znakov",
  signInWithPasskey: "Prihlásiť sa prístupovým kľúčom",
  signInWithPassword: "Prihlásiť sa heslom",
  orPassword: "Alebo použite e-mail a heslo",
  passkeyWaiting: "Čaká sa na váš prístupový kľúč…",
  createAccountWithPasskey: "Vytvoriť účet s prístupovým kľúčom",
  createAccountWithPassword: "Vytvoriť účet s heslom",
  usePasswordInstead: "Použiť radšej heslo",
  usePasskeyInstead: "Použiť radšej prístupový kľúč",
  code: {
    title: "Zadajte kód",
    body: "Otvorte svoju overovaciu aplikáciu a zadajte šesť číslic, ktoré ukazuje pre tento pracovný priestor.",
    label: "Šesťmiestny kód",
    backupTitle: "Zadajte záložný kód",
    backupBody:
      "Použite niektorý z kódov, ktoré ste si uložili pri zapnutí aplikácie. Každý funguje raz.",
    backupLabel: "Záložný kód",
    useBackup: "Použiť záložný kód",
    useApp: "Použiť overovaciu aplikáciu",
    trust: "V tomto zariadení 30 dní nežiadať kód",
    submit: "Pokračovať",
    checking: "Kontroluje sa…",
  },
  passkeyNotHere: "Na tejto adrese prístupové kľúče nefungujú, preto bude mať tento účet heslo.",
};
