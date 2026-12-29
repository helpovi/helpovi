import type { Translated } from "../../translation";

export const auth: Translated = {
  signIn: "Zaloguj się",
  signOut: "Wyloguj się",
  welcomeBack: "Witaj ponownie",
  signInHint:
    "Pierwszy raz tutaj? Poproś o link z zaproszeniem osobę, która zainstalowała Helpovi.",
  ownerTitle: "Skonfiguruj Helpovi",
  ownerIntro:
    "Jesteś tu pierwszą osobą. Możesz zarządzać tym obszarem roboczym i zapraszać innych.",
  dataMissing:
    "Jeśli ten Helpovi miał już firmę, przerwij: jej dane nie są połączone z tym serwerem.",
  dataMissingCheck:
    "W takim razie nie zakładaj tu konta. Podłącz z powrotem pod /opt/data wolumin lub folder, w którym była firma, i uruchom Helpovi ponownie. Firma wróci w takim stanie, w jakim była. Jeśli to nowy Helpovi, przejdź dalej.",
  dataLost:
    "Ten serwer nie przechowuje swoich danych. Wszystko na nim przepada, gdy serwer zostanie zaktualizowany lub zastąpiony. Zanim założysz konto, podłącz pod /opt/data nazwany wolumin lub folder.",
  ownerCode: "Kod konfiguracji",
  ownerCodeHint: "Kod wyświetlony na końcu instalacji, a w kontenerze wartość HELPOVI_OWNER_CODE.",
  ownerCodeMissing: "Wpisz kod konfiguracji",
  invitedTitle: "Masz zaproszenie",
  invitedIntro:
    "Utwórz konto, żeby pracować z Botami w tym obszarze roboczym. Jego właściciele mogą czytać to, co do nich piszesz.",
  createAccount: "Utwórz konto",
  toSignIn: "Przejdź do logowania",
  unreachable: "Teraz nie można połączyć się z Helpovi.",
  name: "Imię",
  email: "E-mail",
  password: "Hasło",
  submitting: "Chwileczkę…",
  invalidEmail: "Wpisz prawidłowy adres e-mail",
  shortName: "Wpisz co najmniej 2 znaki",
  shortPassword: "Wpisz co najmniej 8 znaków",
  signInWithPasskey: "Zaloguj się kluczem dostępu",
  signInWithPassword: "Zaloguj się hasłem",
  orPassword: "Albo użyj adresu e-mail i hasła",
  passkeyWaiting: "Oczekiwanie na klucz dostępu…",
  createAccountWithPasskey: "Utwórz konto z kluczem dostępu",
  createAccountWithPassword: "Utwórz konto z hasłem",
  usePasswordInstead: "Użyj hasła",
  usePasskeyInstead: "Użyj klucza dostępu",
  code: {
    title: "Wpisz kod",
    body: "Otwórz aplikację uwierzytelniającą i wpisz sześć cyfr, które pokazuje dla tego obszaru roboczego.",
    label: "Kod z sześciu cyfr",
    backupTitle: "Wpisz kod zapasowy",
    backupBody: "Użyj jednego z kodów zapisanych przy włączaniu aplikacji. Każdy działa raz.",
    backupLabel: "Kod zapasowy",
    useBackup: "Użyj kodu zapasowego",
    useApp: "Użyj aplikacji uwierzytelniającej",
    trust: "Nie pytaj o kod na tym urządzeniu przez 30 dni",
    submit: "Dalej",
    checking: "Sprawdzanie…",
  },
  passkeyNotHere: "Klucze dostępu nie działają pod tym adresem, więc to konto będzie mieć hasło.",
};
