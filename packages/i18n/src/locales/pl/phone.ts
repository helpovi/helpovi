import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Zalogowano jako {{name}}",
    workspaces: "Twoje obszary robocze",
    remove: "Usuń z tego telefonu",
    connected: "Pod adresem {{host}} jest Novogent.",
    offline: "{{host}} nie odpowiada. Sprawdź połączenie i czy serwer jest włączony.",
    serverTooOld: {
      title: "Ten obszar roboczy wymaga aktualizacji",
      body: "Na {{host}} działa starszy Novogent, niż obsługuje ta aplikacja. Właściciel może go zaktualizować w przeglądarce: Ustawienia, Serwer.",
    },
    appTooOld: {
      title: "Ta aplikacja wymaga aktualizacji",
      reopen:
        "Na {{host}} działa nowszy Novogent i jest tam aktualizacja. Zamknij aplikację i otwórz ją ponownie.",
      install:
        "Na {{host}} działa nowszy Novogent, niż obsługuje ta aplikacja. Zainstaluj najnowszą aplikację i otwórz ją ponownie.",
    },
  },
  signIn: {
    title: "Zaloguj się do {{host}}",
    waiting: "Zaloguj się tam i zatwierdź ten kod. Aplikacja zaloguje się sama.",
    wrongPassword: "Błędny adres e-mail lub hasło.",
    tooMany: "Zbyt wiele prób. Poczekaj minutę i spróbuj ponownie.",
    denied: "Logowanie odrzucono w przeglądarce.",
    expired: "Kod wygasł przed zatwierdzeniem. Spróbuj ponownie.",
    failed: "Logowanie się nie powiodło. Sprawdź połączenie i spróbuj ponownie.",
  },
  pair: {
    scan: "Skanuj kod",
    where:
      "Na komputerze, na którym masz zalogowane konto, otwórz Ustawienia, Logowanie i bezpieczeństwo, i wyświetl kod.",
    body: "Kontynuuj tylko, jeśli kod pochodzi z twojego Novogent i właśnie go skanujesz.",
    noCamera:
      "Aplikacja nie może używać aparatu. Pozwól na to w ustawieniach telefonu albo wpisz adres.",
    unreachable:
      "{{host}} nie odpowiada. Sprawdź, czy telefon jest online i może się z nim połączyć.",
    used: "Ten kod wygasł lub był już użyty. Wyświetl nowy i zeskanuj go.",
    other:
      "Ten kod jest dla innego konta na {{host}}. Żeby zmienić konto na tym telefonie, najpierw się tam wyloguj.",
    failed: "Logowanie się nie powiodło. Spróbuj ponownie.",
  },
  lock: {
    title: "Blokada aplikacji",
    body: "Po powrocie aplikacja prosi o twarz, odcisk palca lub kod, a przełącznik aplikacji ukrywa jej zawartość.",
    bodyAndroid:
      "Po powrocie aplikacja prosi o twarz, odcisk palca lub blokadę ekranu. Przełącznik aplikacji ukrywa jej zawartość, a zrzuty ekranu aplikacji są wyłączone.",
    noPasscode: "Najpierw ustaw blokadę ekranu w ustawieniach telefonu.",
    locked: "Novogent jest zablokowany",
    unlock: "Odblokuj",
    ask: "Odblokuj Novogent",
  },
  files: {
    from: "Skąd?",
    library: "Zdjęcia i filmy",
    camera: "Zrób zdjęcie",
    documents: "Pliki",
    paste: "Wklej obraz",
    noPicture: "W schowku nie ma obrazu.",
    noCamera: "Aplikacja nie może używać aparatu. Pozwól na to w ustawieniach telefonu.",
    notRead: "Nie udało się odczytać tego pliku. Spróbuj ponownie.",
    sending: "{{percent}}%",
    share: "Zapisz lub udostępnij",
    shareNamed: "Zapisz lub udostępnij plik {{name}}",
    openElsewhere: "Otwórz w innej aplikacji",
    noApp: "Żadna aplikacja na tym telefonie nie otwiera pliku {{name}}.",
    refused: "Nie możesz otworzyć tego pliku.",
    options: "Filtruj i sortuj",
    seek: "Pozycja w pliku {{name}}",
    zoom: "Rozsuń palce lub dotknij dwa razy, żeby przyjrzeć się bliżej.",
  },
  push: {
    blocked:
      "Telefon blokuje powiadomienia Novogent. Zezwól na nie w ustawieniach telefonu, a potem włącz tę opcję.",
    noPush: "Nie udało się zarejestrować telefonu do powiadomień w Google Play. Spróbuj później.",
    general: "Masz nowości. Otwórz Novogent, żeby je zobaczyć.",
    sending: "Wysyłanie odpowiedzi",
    failed: "Nie przyjęto twojej odpowiedzi. Otwórz Novogent, żeby odpowiedzieć.",
    gone: "Tego, czego dotyczyło to powiadomienie, już tu nie ma.",
    channel: {
      requests: "Prośby i decyzje",
      messages: "Wiadomości",
      calls: "Nieodebrane połączenia",
      routines: "Rutyny",
      company: "Praca i budżet",
    },
  },
  progress: {
    channel: "Boty przy pracy",
    stopping: "Zatrzymywanie",
    failed: "Nie udało się zatrzymać. Otwórz Novogent",
  },
  board: {
    choose: "Wybierz",
  },
  chat: {
    select: "Zaznacz tekst",
    selectHint: "Przytrzymaj słowo i przeciągnij do ostatniego, które chcesz.",
    emojiHint: "Wpisz dowolne emoji z klawiatury.",
  },
  groups: {
    link: {
      title: "Ten telefon nie zna tego obszaru roboczego",
      body: "Link należy do {{host}}. Dodaj ten obszar roboczy, zaloguj się do niego i otwórz link ponownie.",
    },
  },
  cards: {
    frameAsks: "Pozwolić tej stronie działać dalej?",
    frameOpens: "Otworzyć ten adres?",
    frameSends: "Wysłać to do Bota?",
    frameYes: "Dalej",
  },
  company: {
    moveUnder: "Przenieś pod kogoś innego",
    moved: "Teraz {{name}} podlega: {{to}}.",
    movedToTop: "Teraz {{name}} nie podlega nikomu.",
  },
  abilities: {
    toApp: "Wracasz do aplikacji, żeby dokończyć logowanie do {{service}}.",
    openApp: "Otwórz aplikację",
    shareCode: "Zapisz lub udostępnij kod",
    codeName: "kod",
    shareFailed: "Nie udało się udostępnić kodu. Spróbuj ponownie.",
  },
  settings: {
    textSize: "Dopasowuje się do rozmiaru tekstu w ustawieniach telefonu.",
    otherPerson: "Tam zalogowała się inna osoba. Zaloguj się na swoje konto.",
    passkeyInBrowser: "Otwiera ten obszar roboczy w przeglądarce telefonu.",
    pairAnother: "Zaloguj inny telefon bez wpisywania adresu i hasła.",
    sendLink: "Wyślij link",
    openPhoneSettings: "Otwórz ustawienia telefonu",
    notifyAlways:
      "Novogent daje ci znać, gdy Bot kończy, potrzebuje cię lub ma nowości z rutyny, nawet gdy aplikacja jest zamknięta.",
    notifyWhileOpen:
      "Novogent daje ci znać, gdy Bot kończy, potrzebuje cię lub ma nowości z rutyny, gdy aplikacja jest otwarta. Po jej zamknięciu nic tu nie dotrze.",
    notifyUnsupported:
      "Ten telefon nie ma usług Google Play, które przenoszą powiadomienia, więc żadne tu nie dotrą.",
    menuHint: "Przenieś stronę lub grupę przyciskiem opcji. Ukryte strony zostają w „Więcej”.",
    menuEmpty: "Nie ma jeszcze stron. Przenieś tu którąś jej przyciskiem opcji.",
    menuAllShown: "Wszystkie strony są w menu.",
    moveTo: "Przenieś do: {{name}}",
    colour: {
      title: "Wybierz kolor",
      use: "Użyj tego koloru",
      hue: "Odcień",
      saturation: "Nasycenie",
      brightness: "Jasność",
    },
  },
  voice: {
    micDenied:
      "Aplikacja nie może używać mikrofonu. Pozwól na to w ustawieniach telefonu. Nadal możesz pisać.",
    paused: "Dźwięk zajęło coś innego na telefonie. Rozmowa jest zawieszona.",
    resume: "Wróć do rozmowy",
    speed: "Szybkość odtwarzania {{speed}}",
    tooLong: "To nagranie jest za długie, żeby odtworzyć je tutaj. Otwórz je z Plików.",
    gestures:
      "Dotknij, żeby kliknąć, przytrzymaj dla prawego przycisku i przeciągnij, żeby zaznaczyć. Dwa palce przewijają, a ściąganie i rozsuwanie przybliża.",
    whole: "Pokaż cały ekran",
  },
  apps: {
    saves: "Zapisać ten plik?",
    noMicrophone:
      "Aplikacja nie może używać mikrofonu. Pozwól na to w ustawieniach telefonu i spróbuj ponownie.",
  },
  server: {
    workspaceThere:
      "Ten obszar roboczy otwiera się tylko na komputerze, który jest serwerem. Skonfiguruj tam w ustawieniach dostęp zdalny, żeby otworzyć go tutaj.",
    copyCode: "Kopiuj kod",
    codeCopied: "Skopiowano",
    sendThere: "Wyślij na inne urządzenie",
    leavingPhone:
      "Ten telefon straci obszar roboczy pod adresem {{address}}. Potem otwórz go tutaj pod adresem {{next}}.",
    leavingPhoneThere:
      "Ten telefon straci obszar roboczy. Potem będzie się on otwierać tylko na komputerze, który jest serwerem, pod adresem http://localhost:{{port}}.",
    elsewhere: "Novogent przenosi się pod nowy adres. Za chwilę otwórz go tam.",
    onlyThere:
      "Novogent otwiera się teraz tylko na komputerze, który jest serwerem. Użyj tam tego adresu.",
    notThereYet:
      "Z tego telefonu nic jeszcze nie odpowiada pod nowym adresem. Spróbuj ponownie za chwilę.",
  },
  notFound: {
    title: "Ta strona nie istnieje",
    home: "Przejdź na początek",
  },
};
