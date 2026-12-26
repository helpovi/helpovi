import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Notatki dla {{company}}",
  notice:
    "Dzień dobry, jestem asystentem AI firmy {{company}} i robię notatki z tej rozmowy dla osoby, która mnie o to poprosiła. Czytam napisy Google i nie nagrywam dźwięku ani obrazu. Jeśli notatki nie mają powstawać, usuń mnie z rozmowy.",
  title: "Notatki ze spotkań",
  untitled: "Rozmowa w Google Meet",
  intro:
    "Wyślij Bota {{name}} na rozmowę w Google Meet, którą zaczynasz lub na którą masz zaproszenie. Potem znajdziesz tu streszczenie, decyzje i zadania.",
  loadError: "Nie udało się wczytać twoich spotkań.",
  setUp: {
    title: "Przygotuj Bota {{name}} do rozmów",
    body: "{{name}} potrzebuje dodatku Google Meet do Hermes Agent i własnej przeglądarki. Pobieranie trwa kilka minut i nic nie kosztuje.",
    action: "Skonfiguruj",
    working: "Przygotowywanie do rozmów. Trwa to kilka minut i możesz wyjść z tej strony.",
    failed:
      "Konfiguracja się nie zakończyła. Sprawdź, czy serwer ma połączenie i wolne miejsce, i spróbuj ponownie.",
    failedStart: "Nie udało się zacząć konfiguracji.",
    owner: "Najpierw musi to skonfigurować właściciel. Wystarczy jedno naciśnięcie na tej stronie.",
  },
  unfit: {
    title: "{{name}} nie może tu dołączać do rozmów",
    body: "Jego komputer albo zainstalowana na nim wersja dodatku Google Meet z tym nie działa. Aktualizacja Novogent może to przywrócić.",
  },
  away: "Komputer Bota {{name}} teraz nie odpowiada, więc Bot nie może dołączyć do rozmowy.",
  noRight:
    "Możesz tu czytać swoje notatki. Żeby wysłać Bota {{name}} na rozmowę, musisz mieć prawo zlecać mu pracę.",
  start: {
    title: "Notuj rozmowę",
    link: "Link do Google Meet",
    linkHint: "Jedna rozmowa naraz, na przykład meet.google.com/abc-defg-hij",
    language: "Język rozmowy",
    action: "Notuj",
    failed: "Nie udało się wysłać Bota {{name}} na rozmowę. Spróbuj ponownie.",
    refused: {
      link: "To nie jest link do rozmowy w Google Meet. Skopiuj go z zaproszenia albo z samej rozmowy.",
      busy: "Jakiś Bot jest już tu na czyjejś rozmowie. Notatki powstają tylko z jednej rozmowy naraz.",
      held: "{{name}} ma wstrzymaną pracę albo wykorzystany budżet na ten miesiąc.",
      notReady:
        "{{name}} nie ma jeszcze gotowości do rozmów. Za chwilę zajrzyj na tę stronę ponownie.",
    },
  },
  upcoming: {
    title: "Z twojego kalendarza",
    footer: "Rozmowy w ciągu najbliższych 24 godzin. Wybierz jedną i naciśnij „Notuj”.",
    none: "Brak rozmów w Google Meet w ciągu najbliższych 24 godzin.",
    failed: "Nie udało się odczytać kalendarza.",
    connect: "Połącz swój Kalendarz Google",
    connectNote: "Wtedy wybierzesz tu rozmowę zamiast wklejać link.",
  },
  facts: {
    title: "Zanim zaczniesz",
    notice:
      "{{name}} najpierw pisze na czacie rozmowy, że robi notatki. Jeśli nie może, wychodzi i nie robi żadnych.",
    enters:
      "Dołącza pod nazwą, która mówi, że robi notatki, i ktoś w rozmowie musi go wpuścić. Po {{minutes}} minutach czekania wychodzi.",
    server:
      "Google Meet może nie wpuścić serwera z centrum danych. Jeśli tak się stanie, zobaczysz to tutaj.",
    source:
      "Notatki powstają z napisów samego Google, więc imię, nazwa lub liczba mogą być błędne. Dźwięk ani obraz nie są nagrywane.",
    kept: "Słowa z rozmowy są przechowywane przez {{days}} dni, tylko dla ciebie, a potem usuwane. Usługa AI Bota {{name}} czyta je raz, żeby napisać notatki.",
  },
  list: {
    title: "Twoje rozmowy",
    footer:
      "Widzisz je tylko ty. Notatki zostają, dopóki ich nie usuniesz albo Bot nie zostanie usunięty na zawsze.",
    empty: "Nie ma jeszcze rozmów.",
  },
  stage: {
    starting: "Dołączanie do rozmowy",
    waiting: "Czeka na wpuszczenie",
    joined: "Informowanie osób w rozmowie",
    noting: "Notuje",
    notingFor_one: "Notuje od minuty",
    notingFor_few: "Notuje od {{count}} minut",
    notingFor_many: "Notuje od {{count}} minut",
    notingFor_other: "Notuje od {{count}} minuty",
    writing: "Pisze notatki",
    done: "Notatki są gotowe",
    failed: "Notatki nie powstały",
    empty: "Nikt nic nie powiedział, więc nie ma notatek",
    ended: "Zakończona",
  },
  hint: {
    waiting: "Wpuść go z rozmowy. Jego nazwa mówi tam, że robi notatki.",
    captions: "Napisy Google się nie włączyły, więc na razie nic nie jest zapisywane.",
    language: "Napisy Google pozostają w innym języku niż wybrany.",
  },
  reason: {
    nobody: "Nikt nie wpuścił Bota {{name}} w ciągu {{minutes}} minut, więc wyszedł.",
    refused:
      "Google Meet lub gospodarz nie wpuścił Bota {{name}}. Może się tak zdarzyć, gdy jego komputer to serwer w centrum danych.",
    notice: "{{name}} nie może pisać na czacie rozmowy, więc wyszedł i nie zrobił notatek.",
    over: "Wszyscy wyszli z rozmowy.",
    left: "{{name}} wychodzi przed końcem rozmowy.",
    removed: "Ktoś usunął Bota {{name}} z rozmowy.",
    long: "{{name}} wychodzi po {{hours}} godzinach, bo to najdłuższy czas w jednej rozmowie.",
    unfit: "Dodatek Google Meet się zmienił i {{name}} nie może już się przedstawić. Nie dołącza.",
    failed: "Utracono połączenie z rozmową.",
  },
  trouble: {
    held: "{{name}} ma wstrzymaną pracę albo wykorzystany budżet na ten miesiąc. Słowa są zachowane, więc możesz spróbować ponownie.",
    signedOut:
      "Usługa AI Bota {{name}} nie ma do tego logowania. Słowa są zachowane, więc możesz spróbować ponownie.",
    model: "Usługa AI Bota {{name}} nie dała przydatnej odpowiedzi. Spróbuj ponownie.",
    interrupted: "Komputer Bota {{name}} nie odpowiedział. Spróbuj ponownie.",
  },
  leave: "Wyjdź teraz",
  leaveFailed: "{{name}} nie dostaje wiadomości. Jeśli zostanie, usuń go z rozmowy samodzielnie.",
  open: "Otwórz notatki",
  close: "Zamknij",
  again: "Napisz notatki",
  againFailed: "Nie udało się zacząć pisania. Spróbuj ponownie.",
  loadOne: "Nie udało się wczytać tej rozmowy.",
  gone: "Tej rozmowy już tu nie ma.",
  summary: "Streszczenie",
  decisions: "Decyzje",
  tasks: {
    title: "Zadania",
    footer: "Kartę na tablicy widzi każdy, kto tam pracuje. Widać na niej, kto wziął zadanie.",
    nobody: "Nikogo nie wskazano",
    outside: "{{who}}, spoza tego obszaru roboczego",
    add: "Dodaj kartę",
    added: "Na tablicy",
    all_one: "Dodaj {{count}} kartę",
    all_few: "Dodaj {{count}} karty",
    all_many: "Dodaj {{count}} kart",
    all_other: "Dodaj {{count}} karty",
    failed: "Nie udało się dodać karty. Spróbuj ponownie.",
  },
  card: {
    who: "Bierze to: {{name}}",
    when: "Kiedy: {{when}}",
    from: "Z notatek z rozmowy: {{title}}",
  },
  words: {
    title: "Co powiedziano",
    footer:
      "Przechowywane do {{date}}, tylko dla ciebie. Kopia zapasowa zrobiona wcześniej nadal to zawiera.",
    forget: "Usuń słowa",
    ask: "Usunąć to, co powiedziano?",
    body: "Notatki zostają. Potem nie będzie można ich napisać ponownie.",
    failed: "Nie udało się usunąć słów.",
  },
  delete: {
    action: "Usuń tę rozmowę",
    ask: "Usunąć tę rozmowę?",
    body: "Jej notatki i słowa znikną na zawsze. Dodane karty zostaną.",
    failed: "Nie udało się usunąć rozmowy.",
    done: "Usunięto rozmowę",
  },
};
