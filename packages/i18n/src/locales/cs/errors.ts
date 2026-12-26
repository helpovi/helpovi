import type { Translated } from "../../translation";

export const errors: Translated = {
  signUpClosed:
    "Nový účet jde vytvořit jen na pozvání. O odkaz požádejte toho, kdo nainstaloval Novogent.",
  invitationInvalid:
    "Tento odkaz s pozvánkou nefunguje. Zkontrolujte, jestli je zkopírovaný celý, nebo si vyžádejte nový.",
  invitationExpired: "Tato pozvánka vypršela. Vyžádejte si nový odkaz.",
  invitationUsed: "Tato pozvánka už byla použitá. Vyžádejte si nový odkaz.",
  invitationRevoked: "Tato pozvánka byla zrušená. Vyžádejte si nový odkaz.",
  ownerCodeInvalid:
    "Tento instalační kód nesouhlasí. Použijte ten, který se ukázal na konci instalace.",
  invitationNotPending: "Tuto pozvánku už nejde zrušit.",
  accountClosed: "Tento účet zrušil vlastník. Požádejte ho, aby ho znovu otevřel.",
  wrongCredentials: "E-mail nebo heslo není správné.",
  emailTaken: "Účet s tímto e-mailem už existuje. Přihlaste se k němu.",
  passwordTooShort: "Toto heslo je příliš krátké.",
  passwordTooLong: "Toto heslo je příliš dlouhé.",
  wrongPassword: "Heslo není správné.",
  passwordAlreadySet: "Tento účet už heslo má. Pokud ho chcete změnit, načtěte stránku znovu.",
  passkeyCancelled:
    "Okno pro přístupový klíč se zavřelo. Zkuste to znovu, až se vám to bude hodit.",
  passkeyWrongAddress:
    "Přístupové klíče fungují jen na hlavní adrese tohoto pracovního prostoru. Otevřete Novogent tam, nebo použijte heslo.",
  passkeyExists: "Toto zařízení už přístupový klíč k tomuto účtu má.",
  passkeyNotRecognized:
    "Tento přístupový klíč tu už není zaregistrovaný. Přihlaste se heslem a pak přidejte nový.",
  passkeyUnsupported: "Toto zařízení neumí uložit přístupový klíč. Použijte místo něj heslo.",
  signUpExpired: "Registrace trvala příliš dlouho a vypršela. Začněte znovu.",
  sessionNotFresh: "Než to změníte, z bezpečnostních důvodů se znovu přihlaste.",
  wrongCode: "Tento kód není správný. Zadejte ten, který aplikace ukazuje teď.",
  wrongBackupCode: "Tento záložní kód není správný, nebo už byl použitý.",
  codeExpired: "Zadání kódu trvalo příliš dlouho. Přihlaste se znovu.",
  codeTries: "Příliš mnoho špatných kódů. Přihlaste se znovu.",
  codeLocked: "Příliš mnoho špatných kódů. Počkejte 15 minut a zkuste to znovu.",
  tooMany: "Příliš mnoho pokusů. Chvíli počkejte a zkuste to znovu.",
  forbidden: "Váš účet tohle nesmí. Požádejte vlastníka.",
  unknown: "Něco se pokazilo. Zkuste to znovu.",
  page: "Tuto stránku se nepodařilo otevřít.",
  pageUpdated: "Novogent se aktualizoval. Načítání nové verze…",
  pageRetry: "Načíst znovu",
  noPage: "Na této adrese nic není.",
  noPageBody: "Odkaz může být starý, nebo mu kus chybí.",
  noPageAction: "Přejít na Boty",
};
