import type { Translated } from "../../translation";

export const auth: Translated = {
  signIn: "Přihlásit se",
  signOut: "Odhlásit se",
  welcomeBack: "Vítejte zpět",
  signInHint: "Jste tu poprvé? O odkaz s pozvánkou požádejte toho, kdo nainstaloval Helpovi.",
  ownerTitle: "Nastavte Helpovi",
  ownerIntro:
    "Zatím tu nikdo jiný není. Tento pracovní prostor můžete spravovat a zvát do něj další lidi.",
  dataMissing:
    "Jestli tento Helpovi už měl firmu, zastavte se tady: její data nejsou k tomuto serveru připojená.",
  dataMissingCheck:
    "V tom případě tu nevytvářejte účet. Znovu připojte na /opt/data svazek nebo složku, ve které firma byla, a restartujte Helpovi. Firma se vrátí tak, jak byla. Jestli je tento Helpovi nový, pokračujte níže.",
  dataLost:
    "Tento server si svá data neuchovává. Po aktualizaci nebo výměně serveru se všechno ztratí. Než vytvoříte účet, připojte na /opt/data pojmenovaný svazek nebo složku.",
  ownerCode: "Instalační kód",
  ownerCodeHint: "Kód, který se ukázal na konci instalace. V kontejneru je to HELPOVI_OWNER_CODE.",
  ownerCodeMissing: "Zadejte instalační kód",
  invitedTitle: "Máte pozvánku",
  invitedIntro:
    "Vytvořte si účet a pracujte s Boty v tomto pracovním prostoru. Jeho vlastníci si mohou přečíst, co jim píšete.",
  createAccount: "Vytvořit účet",
  toSignIn: "Přejít na přihlášení",
  unreachable: "Helpovi teď neodpovídá.",
  name: "Jméno",
  email: "E-mail",
  password: "Heslo",
  submitting: "Odesílání…",
  invalidEmail: "Zadejte platnou e-mailovou adresu",
  shortName: "Zadejte aspoň 2 znaky",
  shortPassword: "Zadejte aspoň 8 znaků",
  signInWithPasskey: "Přihlásit se přístupovým klíčem",
  signInWithPassword: "Přihlásit se heslem",
  orPassword: "Nebo použijte e-mail a heslo",
  passkeyWaiting: "Čeká se na přístupový klíč…",
  createAccountWithPasskey: "Vytvořit účet s přístupovým klíčem",
  createAccountWithPassword: "Vytvořit účet s heslem",
  usePasswordInstead: "Použít raději heslo",
  usePasskeyInstead: "Použít raději přístupový klíč",
  code: {
    title: "Zadejte kód",
    body: "Otevřete ověřovací aplikaci a zadejte šest číslic, které ukazuje pro tento pracovní prostor.",
    label: "Šestimístný kód",
    backupTitle: "Zadejte záložní kód",
    backupBody:
      "Použijte jeden z kódů, které máte uložené od zapnutí aplikace. Každý funguje jednou.",
    backupLabel: "Záložní kód",
    useBackup: "Použít záložní kód",
    useApp: "Použít ověřovací aplikaci",
    trust: "Na tomto zařízení se 30 dní na kód neptat",
    submit: "Pokračovat",
    checking: "Ověřování…",
  },
  passkeyNotHere: "Přístupové klíče na této adrese nefungují, takže tento účet bude mít heslo.",
};
