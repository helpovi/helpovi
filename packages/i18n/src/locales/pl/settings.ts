import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "Ustawienia",
  loadError: "Teraz nie można połączyć się z serwerem. Sprawdź, czy działa, i spróbuj ponownie.",
  hermesOffline: "Brak połączenia z Hermesem. Sprawdź, czy działa, i spróbuj ponownie.",
  repair: {
    intro:
      "Naprawa odnajdzie Hermesa, zaktualizuje jego usługę gateway i sprawdzi połączenie. Dane obszaru roboczego się nie zmienią.",
    start: "Napraw połączenie",
    running: "Naprawianie…",
    reason: "Co zgłasza Hermes",
    done: "Naprawiono. Helpovi znów ma połączenie z Hermesem.",
    restarting: "Naprawiono. Helpovi uruchamia się ponownie, żeby zastosować zmiany…",
    notDone:
      "Helpovi nadal nie może połączyć się z Hermesem. Przyczynę widać w ostatnich krokach powyżej.",
    failed: "Naprawa zatrzymała się przed końcem. Spróbuj ponownie.",
    notInstalled: "Ten serwer nie działa z instalacji, którą Helpovi może naprawić.",
  },
  readOnly: "Może to zmienić tylko właściciel.",
  mainBot: {
    fallback: "Główny Bot",
  },
  sections: {
    label: "Sekcje ustawień",
    setup: "Konfiguracja",
    account: "Konto",
    company: "Obszar roboczy",
    models: "Modele",
    notifications: "Powiadomienia",
    security: "Bezpieczeństwo",
    assistants: "Asystenci AI",
    remoteAccess: "Dostęp zdalny",
    backups: "Kopie zapasowe",
    memory: "Pamięć",
    server: "Serwer",
    changes: "Historia zmian",
    deleted: "Usunięte",
    about: "Informacje",
  },
  groups: {
    you: "Ty",
    workspace: "Obszar roboczy i Boty",
    server: "Serwer i dostęp",
  },
  search: {
    label: "Szukaj w ustawieniach",
    results: "Znalezione ustawienia",
    found_one: "Znaleziono {{count}} ustawienie",
    found_few: "Znaleziono {{count}} ustawienia",
    found_many: "Znaleziono {{count}} ustawień",
    found_other: "Znaleziono {{count}} ustawienia",
    none: "Żadne ustawienie nie pasuje. Spróbuj innego słowa.",
    everywhere: "Szukaj w całym Helpovi",
  },
  frame: {
    person: "{{name}}, {{title}}",
    line: "{{company}} · {{person}}",
  },
  index: {
    titleEmail: "{{title}} · {{email}}",
    services_one: "{{count}} usługa",
    services_few: "{{count}} usługi",
    services_many: "{{count}} usług",
    services_other: "{{count}} usługi",
    quiet: "Cisza {{start}}–{{end}}",
    devices_one: "{{count}} urządzenie",
    devices_few: "{{count}} urządzenia",
    devices_many: "{{count}} urządzeń",
    devices_other: "{{count}} urządzenia",
    version: "Wersja {{version}}",
    serverHealthy: "Działa prawidłowo",
    serverDegraded: "Wymaga uwagi",
    serverUnreachable: "Brak połączenia z Hermesem",
  },
  account: {
    title: "Konto",
    intro: "Osoby w tym obszarze roboczym widzą twoje imię i zdjęcie.",
  },
  company: {
    title: "Obszar roboczy",
    intro: "Wszyscy w tym obszarze roboczym widzą tę samą nazwę, kolor i logo.",
    name: "Nazwa",
    nameHint: "Widać ją obok ikony obszaru roboczego, w menu i na stronie „Obszar roboczy”.",
    nameFailed: "Nie udało się zapisać nazwy. Spróbuj ponownie.",
    saveName: "Zapisz nazwę",
    timeZone: "Strefa czasowa",
    timeZoneNote:
      "Według niej działają nowe rutyny i raporty tygodniowe. Dotychczasowe rutyny zachowują swoją strefę.",
    timeZoneFailed: "Nie udało się zapisać strefy czasowej. Spróbuj ponownie.",
    contents: "W tym obszarze roboczym",
    teams: "Zespoły",
    budget: "Budżet",
    monthlyLimit: "Limit miesięczny",
    noLimit: "Brak",
    spent: "Wydano w tym miesiącu",
    spentShare: "{{spent}} · {{share}}%",
  },
  rows: {
    models: "Modele",
    modelsNone: "Jeszcze brak",
    bots: "Boty",
    people: "Osoby",
    transfer: "Przenoszenie i przekazywanie",
    backupsOn: "Włączone",
    backupsOff: "Wyłączone",
  },
  chat: {
    title: "Czat",
    steps: "Pokazuj kroki, gdy Bot pracuje",
    stepsNote:
      "Gdy ta opcja jest wyłączona, widać tylko ostatni krok. Dotknij go, żeby zobaczyć wszystkie.",
    lookout: "Pokazuj uwagi na marginesie, gdy Bot pracuje",
    lookoutNote:
      "Gdy Bot skończy dłuższą pracę dla ciebie, szybki przegląd czatu może wskazać jedną rzecz, którą szkoda byłoby przeoczyć. Korzysta z modelu tego Bota.",
    suggest: "Sugeruj moją następną wiadomość",
    suggestNote:
      "Po odpowiedzi puste pole wiadomości pokazuje, o co można zapytać dalej. Pójdzie dopiero, gdy wyślesz. Każda sugestia to jedna krótka prośba więcej do modelu Bota, co trochę kosztuje.",
  },
  appearance: {
    title: "Wygląd",
    theme: "Motyw",
    system: "Systemowy",
    light: "Jasny",
    dark: "Ciemny",
    sample: "A",
    textSize: "Rozmiar tekstu",
    small: "Mały tekst",
    default: "Domyślny rozmiar tekstu",
    large: "Duży tekst",
    larger: "Większy tekst",
    largest: "Największy tekst",
    note: "To ustawienie należy do konta, więc Helpovi wygląda tak samo na każdym urządzeniu, na którym się zalogujesz.",
    columnsNote: "Na ekranie zostaje tylko strona. Przywróć panele skrótem {{keys}}",
    companyColour: "Kolor obszaru roboczego",
    companyColourNote:
      "W tym kolorze wszyscy widzą ikonę u góry menu. Wybierz taki, który ułatwi ci odróżnianie obszarów roboczych.",
    companyColourFailed: "Nie udało się zmienić koloru. Spróbuj ponownie.",
    companyLogo: "Logo obszaru roboczego",
    companyLogoNote:
      "Wszyscy widzą to logo po lewej stronie szerokiego ekranu, na karcie przeglądarki i na liście obszarów roboczych w aplikacji na komputer.",
    companyLogoFailed: "Nie udało się zmienić logo. Spróbuj ponownie.",
  },
  picture: {
    choose: "Wybierz obraz",
    change: "Zmień",
    remove: "Usuń",
    unreadable:
      "Helpovi nie może odczytać tego pliku jako obrazu. Wybierz plik PNG, JPEG, WebP lub SVG.",
  },
  profile: {
    title: "Profil",
    picture: "Twoje zdjęcie",
    pictureNote: "Wszyscy w tym obszarze roboczym widzą je obok twojego imienia.",
    pictureFailed: "Nie udało się zmienić zdjęcia. Spróbuj ponownie.",
    name: "Imię",
    nameHint: "Pod tym imieniem widzą cię osoby w tym obszarze roboczym.",
    nameEmpty: "Wpisz imię.",
    nameFailed: "Nie udało się zmienić imienia. Spróbuj ponownie.",
    save: "Zapisz",
    email: "E-mail",
  },
  language: {
    title: "Język",
    beta: "{{name}} (beta)",
  },
  timeZone: {
    title: "Strefa czasowa",
    note: "W tej strefie widzisz i ustawiasz godziny.",
    device: "Automatycznie ({{zone}})",
    server: "Czas serwera",
    company: "Czas obszaru roboczego",
  },
  signOut: "Wyloguj się",
  signingOut: "Wylogowywanie…",
  signOutFailed: "Nie udało się wylogować. Sprawdź połączenie i spróbuj ponownie.",
  backups: {
    title: "Kopie zapasowe",
    intro:
      "Helpovi według twojego harmonogramu tworzy kopię zapasową rekordów, kont, folderu roboczego i pamięci obszaru roboczego. Obejmuje ona też Boty, rozmowy i rutyny z każdego połączonego komputera.",
    unavailable:
      "Ten serwer działa bez folderu instalacji, więc nie tworzy kopii zapasowych. Zatrzymaj Helpovi i skopiuj jego folder danych samodzielnie.",
    unavailableRestore:
      "Żeby wrócić do wcześniejszego stanu, zatrzymaj Helpovi, przywróć folder danych z własnej kopii i uruchom go ponownie.",
    off: {
      title: "Twórz kopie zapasowe według harmonogramu",
      body: "Każda kopia jest zaszyfrowana kluczem odzyskiwania, który masz tylko ty. Bez niego nikt jej nie otworzy, nawet Helpovi.",
      start: "Włącz kopie zapasowe",
      bodyKept:
        "Kopie będą dalej używać zapisanego wcześniej klucza odzyskiwania. Jeśli już go nie masz, utwórz nowy.",
      resume: "Włącz z zapisanym kluczem",
    },
    key: {
      title: "Twój klucz odzyskiwania",
      body: "Zapisz go w menedżerze haseł albo wydrukuj i schowaj w bezpiecznym miejscu. Otwiera każdą kopię utworzoną od tej chwili. Helpovi go nie przechowuje i nie pokaże go drugi raz.",
      replacing:
        "Wcześniejsze kopie nadal otworzysz tylko starym kluczem. Zachowaj go, dopóki te kopie nie znikną.",
      copy: "Kopiuj",
      copied: "Skopiowano",
      save: "Zapisz jako plik",
      fileName: "helpovi-klucz-odzyskiwania.txt",
      fileText:
        "# Klucz odzyskiwania Helpovi\n# Otwiera kopie zapasowe utworzone z jego użyciem: helpovi restore --key-file <ten plik> albo age -d -i <ten plik>.\n{{key}}\n",
      saved: "Klucz odzyskiwania jest zapisany",
      turnOn: "Włącz kopie zapasowe",
      useNew: "Użyj nowego klucza",
      cancel: "Anuluj",
      failed: "Nie udało się utworzyć klucza. Spróbuj ponownie.",
      gone: "Po tym kluczu odzyskiwania powstał następny i to jego używają kopie zapasowe. Utwórz nowy klucz i go zapisz.",
    },
    status: {
      title: "Stan",
      last: "Ostatnia kopia",
      never: "Jeszcze brak",
      next: "Następna kopia",
      soon: "Za kilka minut",
      running: "Tworzenie kopii",
      now: "Utwórz kopię teraz",
      failed: "Nie udało się utworzyć ostatniej kopii zapasowej",
    },
    steps: {
      hermes: "Tworzenie kopii Botów",
      database: "Tworzenie kopii rekordów Helpovi",
      memory: "Tworzenie kopii pamięci",
      archive: "Szyfrowanie kopii",
      folder: "Kopiowanie do folderu",
      s3: "Przesyłanie do magazynu S3",
    },
    problems: {
      off: "Kopie zapasowe nie mają jeszcze klucza odzyskiwania.",
      notInstalled: "Ten serwer nie tworzy kopii zapasowych.",
      busy: "Trwa tworzenie lub przywracanie innej kopii. Spróbuj ponownie, gdy się skończy.",
      changed:
        "Boty pracowały podczas tworzenia kopii, więc kopii nie zachowano. Spróbuj ponownie, gdy skończą.",
      hermes:
        "Hermes nie mógł utworzyć swojej kopii zapasowej. Sprawdź, czy działa, i spróbuj ponownie.",
      database: "Nie udało się odczytać rekordów Helpovi.",
      archive: "Nie udało się zapisać kopii zapasowej. Sprawdź wolne miejsce na dysku serwera.",
    },
    missingMachines:
      "W ostatniej kopii brakuje danych z co najmniej jednego sparowanego komputera. Zanim przywrócisz obszar roboczy, połącz te komputery ponownie i utwórz nową kopię.",
    missingMemory:
      "W ostatniej kopii nie ma bazy danych pamięci, bo usługa pamięci nie działała. Jej stan sprawdzisz tutaj: Ustawienia > Pamięć.",
    missingHermesFiles: "Hermes pominął kilka plików w ostatniej kopii. Pozostałe są zapisane.",
    missingMemoryElsewhere:
      "Pamięć działa jako osobna usługa, której Helpovi nie może stąd skopiować, więc jej bazy nie ma w kopii. Zrób jej kopię tam, gdzie działa. Przywracanie zostawia ją bez zmian.",
    sameVolume:
      "Helpovi działa w kontenerze, a te kopie są w tym samym woluminie co obszar roboczy. Jeśli ten wolumin przepadnie, przepadną i one. Skonfiguruj poniżej kopiowanie do magazynu S3 albo pobierz kopię i trzymaj ją gdzie indziej.",
    leftOut: {
      title: "Nie ma w kopii zapasowej",
      signIns:
        "Strony, na których Boty są zalogowane w przeglądarce. Po przywróceniu zaloguj je ponownie.",
      downloads:
        "To, co narzędzia Botów mogą pobrać ponownie, na przykład modele lokalne, programy i pamięci podręczne. Pierwsze użycie po przywróceniu trwa dłużej.",
      memory: "Baza usługi pamięci, której Helpovi nie prowadzi sam.",
    },
    folderFailed: "Nie udało się skopiować ostatniej kopii zapasowej do folderu.",
    s3Failed: "Nie udało się przesłać ostatniej kopii zapasowej do magazynu S3.",
    kept: {
      title: "Na serwerze",
      footer_one:
        "Na serwerze, w folderze {{location}}. W każdym miejscu zostaje tylko najnowsza kopia.",
      footer_few:
        "Na serwerze, w folderze {{location}}. W każdym miejscu zostają {{count}} najnowsze kopie.",
      footer_many:
        "Na serwerze, w folderze {{location}}. W każdym miejscu zostaje {{count}} najnowszych kopii.",
      footer_other:
        "Na serwerze, w folderze {{location}}. W każdym miejscu zostaje {{count}} najnowszej kopii.",
      incomplete: "Niepełna kopia",
      memory: "z pamięcią",
      beforeRestore: "sprzed przywracania",
      download: "Pobierz kopię: {{date}}",
      none: "Pierwsza kopia pojawi się tutaj, gdy będzie gotowa.",
    },
    schedule: {
      title: "Kiedy",
      shortcuts: "Skróty",
      nightly: "Codziennie o 04:00",
      sixHours: "Co 6 godzin",
      hourly: "Co godzinę",
      weekly: "W niedziele o 04:00",
      custom: "Własny",
      clock: "Według zegara serwera ({{zone}}).",
      label: "Wyrażenie cron",
      hint: "Minuta, godzina, dzień miesiąca, miesiąc i dzień tygodnia według zegara serwera ({{zone}}).",
      next: "Następne: {{runs}}.",
      invalid:
        "Taki harmonogram nigdy się nie uruchomi. Wpisz pięć pól: 0 4 * * * to na przykład codziennie o 04:00.",
      save: "Zapisz",
      footer:
        "Jeśli serwer był wyłączony w porze kopii, utworzy ją od razu po włączeniu. Przycisk „Utwórz kopię teraz” działa o każdej porze.",
    },
    keep: {
      title: "Przechowywanie",
      label: "Liczba kopii w każdym miejscu",
      roomLabel: "Łączny limit rozmiaru w każdym miejscu (GB)",
      roomHint:
        "Zostaw puste, jeśli nie chcesz limitu. Najpierw znikają najstarsze kopie, a najnowsza zostaje, nawet jeśli jest większa.",
      roomInvalid: "Wpisz liczbę całkowitą w GB albo zostaw puste.",
      hint: "Nowa kopia zastępuje najstarszą.",
      invalid: "Wpisz liczbę całkowitą od 1 do {{max}}.",
      save: "Zapisz",
    },
    folder: {
      title: "Kopiuj do folderu",
      footer:
        "Folder na komputerze serwera, na przykład na innym dysku albo taki, który synchronizuje się z chmurą. Trafi tam każda kopia zapasowa.",
      label: "Folder",
      hint: "Pełna ścieżka istniejącego folderu, na przykład /mnt/backup/helpovi",
      none: "Brak",
      save: "Zapisz",
      remove: "Przestań kopiować",
      unwritable:
        "Helpovi nie może zapisywać w tym folderze. Sprawdź, czy folder istnieje i czy serwer ma prawo zapisu.",
    },
    s3: {
      title: "Kopiuj do magazynu S3",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2 lub dowolny magazyn z API S3. Trafi tam każda kopia zapasowa, w postaci zaszyfrowanej.",
      endpoint: "Adres usługi",
      endpointHint:
        "Na przykład https://<account>.r2.cloudflarestorage.com lub https://s3.eu-central-1.amazonaws.com",
      region: "Region",
      regionHint: "Dla Cloudflare R2 wpisz auto",
      bucket: "Bucket",
      prefix: "Folder w buckecie",
      prefixHint: "Opcjonalnie, z / na końcu, na przykład helpovi/",
      accessKeyId: "ID klucza (Access Key ID)",
      secretAccessKey: "Tajny klucz (Secret Access Key)",
      secretKept: "Zostaw puste, żeby zachować zapisany klucz",
      save: "Sprawdź i zapisz",
      remove: "Przestań przesyłać",
      refused: "Magazyn odrzucił klucze ({{code}}). Sprawdź bucket i uprawnienia klucza.",
      unreachable: "Brak połączenia z magazynem. Sprawdź adres usługi.",
      needsSecret: "Wpisz tajny klucz.",
    },
    recovery: {
      title: "Klucz odzyskiwania",
      newKey: "Utwórz nowy klucz odzyskiwania",
      newKeyHint: "Gdy obecny klucz mógł zobaczyć ktoś inny",
    },
    turnOff: "Wyłącz kopie zapasowe",
    turnedOff: "Kopie zapasowe są wyłączone",
    undo: "Cofnij",
    saved: "Zapisano ustawienia kopii zapasowych",
    row: {
      failed: "Ostatnia kopia się nie udała",
      copyFailed: "Ostatnie kopiowanie się nie udało",
    },
    tell: {
      title: "Kopie zapasowe nie powstają",
      copyTitle: "Kopie zapasowe nie są kopiowane",
      body: "{{why}} Helpovi spróbuje ponownie o następnej zaplanowanej porze. Zobacz, czego potrzeba: [Ustawienia > Kopie zapasowe](/settings/backups).",
    },
    restore: {
      title: "Przywracanie",
      footer:
        "Helpovi najpierw tworzy kopię tego serwera, żeby przywracanie dało się cofnąć. Przywrócenie zastępuje dane obszaru roboczego i wylogowuje wszystkich. Bot odebrany komuś po utworzeniu kopii nie wróci do tej osoby. Na nowym komputerze na początku tylko właściciele zachowują swoje Boty. Cofnij to w sekcji „Ostatnie zmiany w strukturze” na stronie „Struktura zespołu”, a wszyscy od razu odzyskają swoje.",
      pairing:
        "Na każdym sparowanym komputerze otwórz aplikację Helpovi. Użyj archiwum tego komputera z przywróconej kopii i nowego kodu parowania z obszaru roboczego.",
      start: "Przywróć kopię zapasową",
      startHint: "Z serwera, folderu, magazynu S3 lub pliku na tym urządzeniu",
      container:
        "Helpovi działa tu w kontenerze. Przywracanie zatrzymuje kontener i wgrywa kopię, gdy znów wystartuje. Docker i Coolify uruchamiają go same, chyba że jego zasada ponownego uruchamiania jest wyłączona. Wtedy uruchom go samodzielnie.",
      noService: {
        title: "Ten serwer nie może sam uruchomić się ponownie",
        body: "Helpovi zatrzymuje się na czas przywracania kopii, a tutaj żadna usługa nie uruchomi go ponownie. Na komputerze serwera uruchom helpovi restore z plikiem kopii.",
      },
      last: "Ostatnie przywracanie",
      stages: {
        fetching: "Pobieranie kopii z magazynu S3",
        opening: "Otwieranie kopii",
        undoPoint: "Tworzenie kopii obecnego stanu, żeby dało się go odzyskać",
        stopping: "Zatrzymywanie Helpovi i jego Botów",
        hermes: "Przywracanie Botów",
        database: "Przywracanie rekordów Helpovi",
        workspace: "Przywracanie folderu roboczego",
        memory: "Przywracanie pamięci",
        starting: "Ponowne uruchamianie Helpovi",
      },
      restarting:
        "Na czas przywracania kopii Helpovi jest zatrzymany. Gdy wróci, ta strona sama przejdzie dalej.",
      done: "Przywrócono ten serwer z kopii zapasowej: {{date}}.",
      undo: "Żeby to cofnąć, przywróć poprzednią kopię ({{backup}}) tym samym kluczem odzyskiwania.",
      changedUndo:
        "Przywrócono tylko część kopii. Żeby wrócić do poprzedniego stanu, przywróć wcześniejszą kopię ({{backup}}) tym samym kluczem odzyskiwania.",
      hermesNote: "Hermes pominął niektóre pliki.",
      hermesSays: "Odpowiedź Hermesa",
      workspaceAside: "Poprzedni folder roboczy jest teraz na serwerze tutaj: {{folder}}.",
      memoryFailed:
        "Nie udało się przywrócić pamięci. Czego potrzebuje, sprawdzisz tutaj: Ustawienia > Pamięć.",
      signIn:
        "Helpovi wrócił z kontami z kopii zapasowej. Zaloguj się na jedno z nich danymi z tamtego czasu, żeby zobaczyć wynik przywracania.",
      signInAction: "Zaloguj się",
      notBack:
        "Helpovi jeszcze nie wrócił. Odśwież tę stronę za kilka minut. Jeśli nadal go nie ma, uruchom na komputerze serwera Helpovi albo kontener, w którym działa.",
      problems: {
        notInstalled: "Na tym serwerze nie ma instalacji, którą można przywrócić.",
        noService:
          "Żadna usługa nie uruchomi tego serwera po przywróceniu. Uruchom helpovi restore na komputerze serwera.",
        busy: "Trwa tworzenie lub przywracanie innej kopii. Spróbuj ponownie, gdy się skończy.",
        updating: "Trwa aktualizacja Hermesa. Przywróć kopię, gdy się skończy.",
        noFile: "Tej kopii nie ma już w tym samym miejscu. Wybierz ją jeszcze raz.",
        fetch:
          "Nie udało się pobrać kopii z magazynu. Sprawdź sekcję „Kopiuj do magazynu S3” i spróbuj ponownie.",
        wrongKey: "Ten klucz odzyskiwania nie otwiera tej kopii.",
        notABackup: "Helpovi nie mógł zweryfikować tej kopii. Wybierz inną, pełną kopię.",
        otherVersion:
          "Tę kopię utworzyła nowsza wersja Helpovi lub Hermesa, więc nic nie zmieniono. Najpierw zaktualizuj Helpovi tutaj, a potem przywróć kopię.",
        otherAccess:
          "Konta lub uprawnienia zmieniły się od czasu tej kopii albo pochodzi ona z innego obszaru roboczego, więc nic nie zmieniono. Przywróć ją w nowym, pustym Helpovi, zanim ktoś założy tam konto.",
        undoPoint:
          "Nie udało się najpierw utworzyć kopii obecnego stanu, więc niczego nie przywrócono.",
        hermesRefused:
          "Hermes odrzucił kopię i niczego nie przywrócił. W aplikacji Helpovi nic się nie zmieniło.",
        failed: "Przywracanie zatrzymało się przed końcem.",
        lost: "Przywracanie się skończyło, ale nie wiadomo, z jakim wynikiem.",
      },
      sheet: {
        title: "Przywróć kopię zapasową",
        description: "Wybrana kopia zastąpi dane obszaru roboczego na tym serwerze.",
        backup: "Kopia zapasowa",
        choose: "Wybierz kopię",
        loadFailed: "Teraz nie można wczytać listy kopii.",
        none: "Nie ma tu jeszcze kopii zapasowych. Prześlij jedną z tego urządzenia.",
        incomplete:
          "Do przywrócenia obszaru roboczego potrzebna jest pełna kopia. Wybierz inną lub prześlij plik.",
        unverified: "Niezweryfikowana",
        checkOnOpen:
          "Ten plik nie jest jeszcze zweryfikowany. Zanim Helpovi zastąpi jakiekolwiek dane, sprawdzi go twoim kluczem odzyskiwania.",
        places: {
          here: "Na serwerze",
          folder: "W folderze",
          s3: "W magazynie S3",
        },
        unread: {
          folder: "Nie udało się odczytać folderu z kopiami, więc nie ma ich na liście.",
          s3: "Brak połączenia z magazynem S3, więc jego kopii nie ma na liście.",
        },
        upload: "Prześlij plik kopii zapasowej",
        uploading: "Przesyłanie {{name}}: {{percent}}",
        uploaded: "Z tego urządzenia: {{name}}",
        uploadFailed: "Przerwano przesyłanie. Spróbuj ponownie.",
        uploadNoRoom:
          "Na dysku serwera nie ma miejsca na tę kopię. Zwolnij trochę miejsca i spróbuj ponownie.",
        cancelUpload: "Anuluj przesyłanie",
        key: "Klucz odzyskiwania",
        keyHint:
          "Klucz zapisany przy włączaniu kopii zapasowych. Zaczyna się od AGE-SECRET-KEY-PQ-1.",
        warning:
          "Helpovi utworzy kopię obecnych danych, zastąpi je i wyloguje wszystkich. Po ponownym uruchomieniu zaloguj się na konto z kopii zapasowej.",
        run: "Przywróć",
      },
    },
    moving: {
      title: "Przenoszenie na inny komputer",
      steps:
        "Utwórz pełną kopię i wyłącz stary serwer, żeby Boty działały tylko w jednym miejscu. Zainstaluj na nowym komputerze tę samą wersję Helpovi. Zanim ktoś założy tam konto, uruchom helpovi restore z plikiem kopii i kluczem odzyskiwania.",
    },
  },
  remoteAccess: {
    title: "Dostęp zdalny",
    intro:
      "Jak telefony i inne komputery łączą się z tą instalacją Helpovi: w domu, w biurze i wszędzie indziej.",
    now: "Teraz",
    alsoAt: "Działa też pod adresami: {{addresses}}.",
    reach: {
      checking: "Sprawdzanie, czy się otwiera",
      open: "Otwiera się",
      silent: "Nie otwiera się",
      silentWith: {
        cloudflare:
          "Helpovi spróbowało ponownie uruchomić tunel. Sprawdź połączenie tego komputera z internetem i domenę na koncie Cloudflare.",
        cloudflareToken:
          "Sprawdź w panelu Cloudflare, czy tunel jest połączony, a jego publiczna nazwa hosta wskazuje ten komputer.",
        tailscale: "Sprawdź, czy Tailscale jest połączony na tym komputerze.",
        proxy: "Sprawdź, czy proxy działa i przekazuje ten adres do Helpovi.",
        local: "Otwiera się tylko na tym komputerze.",
        lan: "Otwiera się tylko na urządzeniach w tej samej sieci.",
      },
      again: "Sprawdź ponownie",
    },
    choose: "Zmień na",
    kinds: {
      local: "Tylko ten komputer",
      lan: "Sieć lokalna",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel z tokenem",
      tailscale: "Tailscale",
      proxy: "Własna domena i reverse proxy",
    },
    hints: {
      local: "Otwiera się tylko na tym komputerze, pod adresem {{address}}.",
      lan: "Urządzenia w tej samej sieci otwierają {{address}}. Klucze dostępu i powiadomienia wymagają HTTPS, więc tam zaloguj się hasłem.",
      lanNone: "Ten komputer nie ma adresu w sieci lokalnej.",
      cloudflare:
        "Zalecane, jeśli chcesz łączyć się z dowolnego miejsca: stały adres https w twojej domenie, bez otwierania portów. Potrzebne jest konto Cloudflare z tą domeną.",
      cloudflareToken: "Dla tunelu utworzonego w panelu Cloudflare. Wklej tutaj jego token.",
      tailscaleReady:
        "Gdy Tailscale jest włączony, urządzenia w twojej sieci tailnet otwierają https://{{name}}.",
      tailscaleStopped: "Tailscale jest zainstalowany na tym komputerze, ale nie ma połączenia.",
      tailscaleMissing: "Na tym komputerze nie ma Tailscale.",
      proxy: "Caddy, nginx lub inne reverse proxy, które działa przed tym komputerem.",
    },
    hostname: "Adres w twojej domenie",
    hostnameHint:
      "Na przykład helpovi.example.com, bez https://. Domena musi być na twoim koncie Cloudflare.",
    signedIn: "Ten komputer jest zalogowany do Cloudflare.",
    signInFirst:
      "Najpierw trzeba zalogować się do Cloudflare. Pojawi się tu link, a po jego otwarciu wybierzesz domenę i potwierdzisz.",
    tokenSteps:
      "W panelu Cloudflare otwórz Zero Trust, Networks, Tunnels i utwórz tunel (Cloudflared). Dodaj public hostname z usługą http://127.0.0.1:{{port}}, a potem skopiuj token z wyświetlonego polecenia instalacji: to długi tekst po --token.",
    tokenStepsSocket:
      "W panelu Cloudflare otwórz Zero Trust, Networks, Tunnels i utwórz tunel (Cloudflared). Dodaj public hostname z usługą unix:{{socket}}, a potem skopiuj token z wyświetlonego polecenia instalacji: to długi tekst po --token.",
    token: "Token tunelu",
    tokenHint: "Zostaje na tym komputerze i może go odczytać tylko Helpovi.",
    proxyUrl: "Adres, który otwierają ludzie",
    proxyUrlHint: "Na przykład https://helpovi.example.com.",
    remoteProxy: "Proxy działa na innym komputerze",
    remoteProxyHint:
      "Helpovi będzie wtedy przyjmować połączenia z sieci, a nie tylko z tego komputera.",
    proxyAddress: "Adres IP komputera z proxy",
    proxyAddressHint:
      "Na przykład 192.168.1.10. Helpovi ogranicza liczbę prób logowania każdego odwiedzającego, a rozpoznaje go tylko dzięki temu adresowi.",
    onlyThere:
      "Można to zmienić tylko na komputerze, na którym działa Helpovi, bo zmiana mogłaby odciąć to urządzenie.",
    onlyThereHow:
      "Na tamtym komputerze otwórz {{address}}. Na serwerze bez ekranu uruchom helpovi connect.",
    leaving:
      "Po zmianie telefony i inne komputery nie otworzą {{address}}. Zamiast tego otworzą {{next}}.",
    leavingAll:
      "Po zmianie telefony i inne komputery nie otworzą {{address}}. Helpovi będzie się wtedy otwierać tylko na tym komputerze.",
    passkeys:
      "Klucz dostępu działa tylko pod adresem, pod którym powstał. Pod nowym adresem zaloguj się raz hasłem i dodaj tam nowy klucz dostępu.",
    apply: "Zastosuj",
    applying: "Stosowanie zmian…",
    stop: "Zatrzymaj",
    stopped: "Zatrzymano. Nic się nie zmieniło.",
    steps: {
      download: "Pobieranie cloudflared",
      signIn: "Oczekiwanie na logowanie do Cloudflare",
      tunnel: "Konfigurowanie tunelu",
      route: "Kierowanie adresu do tunelu",
      serve: "Włączanie adresu w sieci tailnet",
    },
    starting: "Uruchamianie",
    signInTitle: "Zaloguj się do Cloudflare",
    signInBody:
      "Otwórz stronę logowania, wybierz domenę i potwierdź. Ta strona sama przejdzie wtedy dalej. Link działa na każdym urządzeniu.",
    signInOpen: "Otwórz logowanie do Cloudflare",
    restarting: "Zapisano. Helpovi uruchamia się ponownie z nowym adresem…",
    back: "Zmieniono dostęp zdalny. Helpovi działa pod adresem {{address}}.",
    later: "Zapisano. Zmiana zadziała po następnym uruchomieniu Helpovi.",
    timeout: "Helpovi jeszcze nie wrócił. Poczekaj chwilę i odśwież tę stronę.",
    proxySettings: "Wpisz te ustawienia w swoim proxy. Są też zapisane w folderze {{folder}}.",
    done: "Gotowe",
    tryAgain: "Spróbuj ponownie",
    replaceRecord: "Skieruj tutaj",
    notInstalled:
      "Helpovi działa tu bez instalatora, na przykład w kontenerze, więc jego adres ustawia się tam, gdzie go uruchomiono.",
    answersAt: "Działa pod adresami: {{addresses}}.",
    problems: {
      busy: "Trwa inna zmiana. Spróbuj ponownie, gdy się skończy.",
      notInstalled:
        "Helpovi działa tu bez instalatora, więc jego adres ustawia się tam, gdzie go uruchomiono.",
      hostname: "Podaj adres taki jak helpovi.example.com, bez https://.",
      token: "To nie wygląda na token tunelu.",
      proxyUrl: "Podaj pełny adres, na przykład https://helpovi.example.com.",
      proxyAddress: "Podaj adres IP, na przykład 192.168.1.10.",
      noLanAddress: "Ten komputer nie ma adresu w sieci lokalnej.",
      download:
        "Nie udało się pobrać cloudflared. Sprawdź połączenie tego komputera z internetem i spróbuj ponownie.",
      signIn:
        "Nie dokończono logowania do Cloudflare. Spróbuj ponownie i potwierdź na stronie, która się otworzy.",
      tunnel: "Cloudflare nie utworzył tunelu. Spróbuj ponownie za chwilę.",
      recordExists: "{{host}} prowadzi już gdzie indziej. Skierować ten adres do tego tunelu?",
      route:
        "Cloudflare nie utworzył adresu. Sprawdź, czy domena jest na koncie Cloudflare, na które się logujesz.",
      tailscaleMissing:
        "Na tym komputerze nie ma Tailscale. Zainstaluj go z tailscale.com, połącz i spróbuj ponownie.",
      tailscaleStopped:
        "Tailscale jest zainstalowany, ale nie ma połączenia. Połącz go i spróbuj ponownie.",
      addressUsed: "Tego adresu używa inny obszar roboczy. Wybierz inną nazwę hosta.",
      tailscaleServe:
        "Tailscale nie otworzył adresu. Być może trzeba włączyć HTTPS dla sieci tailnet w konsoli administratora Tailscale.",
      failed: "Nie udało się zmienić dostępu zdalnego. Spróbuj ponownie.",
    },
  },
  keepAwake: {
    title: "Nie usypiaj tego komputera",
    off: "Wyłączone",
    offHint:
      "Komputer przechodzi w stan uśpienia według własnych ustawień, nawet gdy Boty pracują.",
    working: "Gdy Boty pracują",
    workingHint: "Komputer nie przejdzie w stan uśpienia, dopóki pracuje na nim choć jeden Bot.",
    always: "Zawsze",
    alwaysHint: "Komputer nie przejdzie w stan uśpienia, dopóki działa Helpovi.",
    holding: "Usypianie jest teraz zablokowane.",
    resting: "Usypianie nie jest teraz zablokowane.",
    lid: "Zamknięcie pokrywy laptopa i tak go uśpi.",
    notHere:
      "Helpovi działa tu w kontenerze, więc nie może zablokować usypiania. Ustaw to na komputerze, na którym działa kontener.",
    failed: "Nie udało się tego zmienić. Spróbuj ponownie.",
  },
  health: {
    title: "Stan techniczny",
    logs: "Logi",
    logsLine: "Co Hermes i ten serwer zapisują podczas pracy",
    hermesLogs: "Co Hermes zapisuje na tym komputerze",
    issues: "Problemy w ustawieniach",
    issuesNone: "Hermes nie widzi na tym komputerze żadnych problemów w ustawieniach Botów.",
    issuesCount_one: "{{count}} problem",
    issuesCount_few: "{{count}} problemy",
    issuesCount_many: "{{count}} problemów",
    issuesCount_other: "{{count}} problemu",
    issuesFailed: "Nie udało się odczytać problemów w ustawieniach.",
    codex:
      "Na modelach OpenAI odpowiedzi tego Bota tworzy Codex, a nie Hermes. Helpovi tego nie obsługuje: Bot nie może wtedy korzystać ze swojej pamięci ani z narzędzi Helpovi.",
    codexLeave: "Użyj Hermesa",
    codexLeaveFor: "Użyj Hermesa dla Bota {{name}}",
    codexLeft: "Od następnej odpowiedzi {{name}} korzysta z Hermesa",
    codexFailed: "Nie udało się tego zmienić. Spróbuj ponownie.",
    error: "Błąd",
    warning: "Ostrzeżenie",
    audit: "Kontrola bezpieczeństwa",
    auditRun: "Sprawdź teraz",
    auditRunning: "Sprawdzanie pakietów, z których korzysta Hermes…",
    auditNever: "Jeszcze nie sprawdzono",
    auditClean_one: "Brak znanych luk w {{count}} pakiecie",
    auditClean_few: "Brak znanych luk w {{count}} pakietach",
    auditClean_many: "Brak znanych luk w {{count}} pakietach",
    auditClean_other: "Brak znanych luk w {{count}} pakietu",
    auditFound_one: "{{count}} znana luka, sprawdzone pakiety: {{components}}",
    auditFound_few: "{{count}} znane luki, sprawdzone pakiety: {{components}}",
    auditFound_many: "{{count}} znanych luk, sprawdzone pakiety: {{components}}",
    auditFound_other: "{{count}} znanej luki, sprawdzone pakiety: {{components}}",
    auditAt: "Sprawdzono: {{day}}, {{time}}",
    auditFailed: "Kontrola nie dobiegła końca. Odpowiedź Hermesa:",
    auditStartFailed: "Nie udało się rozpocząć kontroli. Spróbuj ponownie.",
    auditPrivacy:
      "Hermes sprawdza na tym komputerze pakiety, z których korzysta on sam, jego wtyczki i połączenia domyślnego Bota. Do OSV.dev, publicznej bazy luk w zabezpieczeniach, wysyła tylko nazwy i wersje pakietów.",
    fixedIn: "Naprawiono w {{versions}}",
    noFix: "Nie ma jeszcze poprawionej wersji",
    severity: {
      critical: "Krytyczna",
      high: "Wysoka",
      moderate: "Średnia",
      low: "Niska",
      unknown: "Bez oceny",
    },
  },
  problems: {
    what: {
      value: "Ustawienie „{{setting}}” ma wartość, której Hermes nie może użyć: {{now}}.",
      hidden: "Ustawienie „{{setting}}” ma wartość, której Hermes nie może użyć.",
      timezone:
        "Strefa czasowa tego Bota, „{{now}}”, nie istnieje, więc jego zegar i rutyny używają czasu serwera.",
      list: "Ustawienie „{{setting}}” zawiera listę zapisaną jako zwykły tekst, więc Hermes ją pomija: {{now}}",
      misplaced: "Ustawienie „{{setting}}” jest w miejscu, którego Hermes nie czyta.",
      twice: "Ustawienie „{{setting}}” występuje dwa razy, a Hermes czyta tylko jedno.",
      differs:
        "Ustawienie „{{setting}}” ma dwie różne wartości: {{next}}, której używa model tego Bota, i {{now}}, której Hermes nie czyta.",
      servers: "Lista serwerów modeli dostępnych dla tego Bota ma błąd.",
      backup:
        "Model zapasowy tego Bota jest źle skonfigurowany, więc może nie zastąpić głównego, gdy ten zawiedzie.",
      unreadable: "Nie można odczytać ustawień tego Bota, więc może nie odpowiadać.",
      other: "Coś w ustawieniach tego Bota jest nie tak.",
    },
    repair: {
      usual: "Naprawa przywraca wartość samego Hermesa: {{next}}.",
      cleared: "Naprawa usuwa tę wartość, a Hermes działa dalej bez niej.",
      timezone: "Naprawa ją usuwa, a Bot zachowuje strefę czasową serwera.",
      list: "Naprawa zamienia tekst w listę, którą zawiera, i od tej pory się liczy: {{next}}",
      twice: "Naprawa usuwa to, którego Hermes nie czyta. Nic innego się nie zmienia.",
    },
    fix: "Napraw",
    fixFor: "Napraw to ustawienie Bota {{name}}",
    fixed: "Naprawiono ustawienie Bota {{name}}",
    stays: "Hermes nadal widzi ten problem w ustawieniach Bota {{name}}",
    fixFailed: "Nie udało się naprawić. Spróbuj ponownie.",
    undoFailed: "Nie udało się przywrócić starej wartości. Spróbuj ponownie.",
    ask: "Niech Bot to naprawi",
    askFor: "Niech Bot naprawi to ustawienie Bota {{name}}",
    mainOut:
      "Teraz nie można poprosić twojego głównego Bota {{bot}}. Napraw połączenie serwera z Hermesem i spróbuj ponownie.",
    details: "Szczegóły",
    message:
      "Hermes znalazł problem w ustawieniach Bota {{name}}. Napraw go: najpierw obejrzyj ustawienie, zmień je działaniem dla ustawień, żeby dało się to cofnąć, a potem sprawdź, czy problem zniknął. Jeśli nie możesz go zmienić albo dwie wartości się różnią i nie wiesz, która jest właściwa, niczego nie zmieniaj i powiedz mi prostymi słowami, co zrobić. Oto co mówi Hermes:",
  },
  logs: {
    title: "Logi",
    intro:
      "Ostatnie wiersze, najnowsze na końcu. Mogą zawierać to, co Bot czytał lub pisał, więc widzisz je tylko ty.",
    source: "Log",
    bot: "Bot",
    level: "Poziom",
    search: "Szukaj",
    searchHint: "Pokazuje tylko wiersze z tymi słowami.",
    refresh: "Odśwież",
    sources: {
      errors: "Błędy",
      agent: "Praca Botów",
      gateway: "Gateway",
      mcp: "Połączenia",
      update: "Aktualizacje Hermesa",
      server: "Serwer Helpovi",
    },
    levels: {
      all: "Wszystkie",
      info: "Informacje",
      warning: "Ostrzeżenia",
      error: "Błędy",
    },
    lines: "Wiersze logu",
    empty: "Brak pasujących wierszy.",
    noServerLog:
      "Ten serwer nie jest tu zainstalowany jako usługa, więc jego log jest tam, gdzie uruchomiono Helpovi.",
    failed: "Nie udało się odczytać logu.",
  },
  server: {
    title: "Serwer",
    intro: "Jak działa Hermes na tym komputerze.",
    status: "Stan",
    healthy: "Działa prawidłowo",
    degraded: "Wymaga uwagi",
    hermes: "Hermes",
    plugin: "Wtyczka Helpovi",
    pluginOff: "Niewłączona",
    pluginStopped:
      "Funkcje obszaru roboczego są ukryte, dopóki wtyczka jest wyłączona. Napisz na czacie do Bota {{name}}, żeby włączyć wtyczkę helpovi w Hermesie.",
    background: "Komunikatory i rutyny",
    running: "Działają",
    stopped: "Nie działają",
    backgroundStopped:
      "Rutyny i komunikatory czekają na ponowne uruchomienie. Żeby je uruchomić, napisz na czacie do Bota {{name}}.",
    storage: "Zapis danych",
    storageOk: "Działa prawidłowo",
    storageDegraded: "Wymaga uwagi",
    unknown: "Brak danych",
    apps: "Komunikatory",
    appsCount: "Połączone: {{connected}} z {{configured}}",
    memory: "Pamięć RAM",
    disk: "Dysk",
    free: "Wolne: {{free}} z {{total}}",
    memoryElevated: "Kończy się pamięć RAM. Boty mogą działać wolniej.",
    memoryCritical:
      "Pamięć RAM jest prawie pełna. Hermes może się zatrzymać, dopóki nie zwolni się jej trochę.",
    diskElevated: "Kończy się miejsce na dysku.",
    diskCritical:
      "Dysk jest prawie pełny. Dopóki nie zwolnisz miejsca, nowe wyniki pracy mogą się nie zapisywać.",
    data: "Gdzie Hermes przechowuje dane",
    dataLine: "Tutaj Hermes trzyma czaty, pamięć, rutyny i tablicę zadań z tego komputera.",
    update: "Aktualizacje Hermesa",
    checking: "Sprawdzanie…",
    upToDate: "Aktualna wersja",
    updateAvailable: "Jest nowsza wersja Hermesa",
    behind_one: "{{count}} nowa zmiana",
    behind_few: "{{count}} nowe zmiany",
    behind_many: "{{count}} nowych zmian",
    behind_other: "{{count}} nowej zmiany",
    updateUnknown: "Teraz nie można sprawdzić aktualizacji.",
  },
  workspaces: {
    title: "Inne obszary robocze na tym serwerze",
    refresh: "Odśwież obszary robocze",
    loadFailed: "Nie udało się wczytać listy obszarów roboczych. Spróbuj ją odświeżyć.",
    empty: "To jedyny obszar roboczy na tym serwerze.",
    name: "Nazwa nowego obszaru roboczego",
    hint: "Każdy obszar roboczy ma własne konta, Boty i pliki.",
    invalid: "Wpisz nazwę, która ma od 1 do 80 znaków.",
    create: "Utwórz obszar roboczy",
    making:
      "To może potrwać około minuty, potem obszar otworzy się sam. Jeśli opuścisz tę stronę, przygotowanie będzie trwać dalej, a obszar roboczy otworzysz z Ustawień.",
    steps: {
      hermes: "Własne miejsce w Hermesie",
      plugin: "Połączenie między Hermesem a Helpovi",
      start: "Baza danych i pierwsze uruchomienie",
    },
    createFailed:
      "Nie wiadomo, czy obszar roboczy powstał. Zanim spróbujesz ponownie, sprawdź listę.",
    open: "Otwórz",
    openNamed: "Otwórz: {{name}}",
    openFailed: "Nie udało się otworzyć tego obszaru roboczego. Spróbuj ponownie.",
    unavailable: "Niedostępny. Odśwież listę, żeby sprawdzić ponownie.",
  },
  machines: {
    title: "Komputery z Hermesem",
    primary: "Ten serwer",
    unnamed: "Komputer {{id}}",
    add: "Sparuj kolejny komputer",
    empty: "Nie ma jeszcze sparowanych komputerów.",
    refresh: "Odśwież komputery",
    loadFailed: "Nie udało się wczytać komputerów połączonych z tym obszarem roboczym.",
    state: {
      online: "Online",
      pending: "Czeka na sprawdzenie",
      offline: "Offline",
      paused: "Wstrzymany",
      unpaired: "Wymaga sparowania",
    },
    pending:
      "Praca czeka, aż Helpovi sprawdzi zasady obszaru roboczego, budżety, wtyczki i dostęp do plików.",
    paused: "Połącz ponownie, żeby ten komputer znów miał dostęp do obszaru roboczego.",
    unpaired: "Utwórz nowy kod parowania, żeby ponownie połączyć ten komputer.",
    address: "Adres komputera",
    version: "Wersja Hermesa",
    identity: "ID instalacji Hermesa",
    seen: "Ostatnie połączenie",
    never: "Nigdy",
    capabilities: "Zgłoszone funkcje",
    pluginFailed: "Nie udało się sprawdzić wtyczki Helpovi.",
    noModules: "Brak modułów",
    roster: "Lista Botów",
    busyInput: "Wiadomości, gdy Bot pracuje",
    none: "Brak zgłoszonych",
    name: "Nazwa komputera",
    invalid:
      "Wpisz od 1 do 64 znaków. Możesz użyć liter, cyfr, spacji, kropek, podkreśleń, łączników i nawiasów.",
    create: "Pobierz kod parowania",
    pairHelp:
      "Otwórz instalator aplikacji towarzyszącej na drugim komputerze. Wpisz adres HTTPS swojego obszaru roboczego i ten jednorazowy kod.",
    expires: "Ten kod jest ważny do {{time}} i zniknie po zamknięciu okna.",
    expired: "Kod wygasł. Zamknij to okno i pobierz nowy.",
    pairFailed: "Nie udało się pobrać kodu. Zanim spróbujesz ponownie, sprawdź listę komputerów.",
    rename: "Zmień nazwę",
    save: "Zapisz nazwę",
    test: "Sprawdź połączenie",
    testing: "Sprawdzanie połączenia…",
    testOk: "Komputer odpowiada.",
    testFailed: "Brak odpowiedzi. Sprawdź, czy aplikacja towarzysząca działa, i spróbuj ponownie.",
    disconnect: "Wstrzymaj połączenie",
    reconnect: "Połącz ponownie",
    rotate: "Zmień klucz parowania",
    recoveryId: "ID komputera do odzyskiwania z kopii zapasowej",
    rotateWarning:
      "Utworzenie kodu od razu unieważnia obecny klucz. Zanim ten komputer znów się połączy, trzeba go sparować ponownie.",
    revoke: "Odbierz dostęp",
    revokeWarning:
      "Ten komputer na stałe straci dostęp do tego obszaru roboczego. Tego nie można cofnąć. Dane na nim pozostaną.",
    saving: "Zapisywanie zmian…",
    failed:
      "Nie wiadomo, czy zmiana się powiodła. Zanim spróbujesz ponownie, odśwież listę komputerów.",
  },
  maintenanceRisk:
    "To może przerwać pracę także tutaj: {{names}}. Połącz ponownie komputery, które są offline, a aktualizację lub naprawę zaplanuj wspólnie dla wszystkich komputerów, które korzystają z tego samego Hermesa.",
  unknownMachine: "nierozpoznany komputer",
  updates: {
    title: "Aktualizacje Helpovi",
    notSetUp:
      "W tej wersji nie skonfigurowano automatycznych aktualizacji. Helpovi sam nie szuka nowych wersji.",
    neverChecked: "Jeszcze nie sprawdzano",
    checked: "Aktualna wersja. Ostatnie sprawdzenie: {{time}}.",
    checkedWaiting: "Ostatnie sprawdzenie: {{time}}",
    check: "Sprawdź teraz",
    checking: "Sprawdzanie…",
    checkFailed: "Nie udało się sprawdzić aktualizacji. Spróbuj ponownie.",
    loadFailed: "Nie udało się wczytać aktualizacji Helpovi.",
    problem: {
      unreachable:
        "Przy ostatnim sprawdzeniu nie było odpowiedzi. Helpovi spróbuje ponownie mniej więcej w ciągu godziny.",
      refused:
        "Przy ostatnim sprawdzeniu znaleziono coś bez podpisu twórców Helpovi. Nie użyto tego, a obecna wersja działa dalej.",
      tooNew:
        "Jest nowa wersja, której obecna nie potrafi odczytać. Uruchom helpovi update na serwerze albo zainstaluj najnowszą aplikację na komputer.",
      older:
        "Przy ostatnim sprawdzeniu znaleziono wersję starszą niż ta, którą Helpovi już widział. Nie użyto jej.",
    },
    quiet: {
      unreached:
        "Od dwóch tygodni Helpovi nie może połączyć się z adresem aktualizacji, więc może mu brakować aktualizacji zabezpieczeń. Sprawdź połączenie serwera z internetem.",
      old: "Od miesięcy Helpovi nie widzi niczego nowego. Jeśli wiesz o nowszej wersji, być może ten serwer nie ma do niej dostępu.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Pilna aktualizacja zabezpieczeń",
      security: "Aktualizacja zabezpieczeń",
      ordinary: "Nowa wersja",
    },
    when: "Ta wersja zainstaluje się sama, gdy twoje Boty skończą pracę. Najwcześniej: {{from}}. Najpóźniej: {{latest}}.",
    whenQuiet:
      "Ta wersja zainstaluje się sama, gdy nikt nie będzie używać Helpovi, a twoje Boty skończą pracę. Najwcześniej: {{from}}. Najpóźniej: {{latest}}.",
    postponed:
      "Instalacja odłożona. Ta wersja zainstaluje się potem sama. Najwcześniej: {{from}}. Najpóźniej: {{latest}}.",
    hold: {
      hermes:
        "Potrzebny jest Hermes {{hermes}} lub nowszy. Najpierw zaktualizuj Hermesa poniżej. Aktualizacji Hermesa nie można cofnąć, więc Helpovi nie robi tego sam.",
      shared:
        "Inna instalacja Helpovi na tym komputerze korzysta z tego samego Hermesa, więc ta wersja nie zainstaluje się sama. Wybierz dogodną chwilę i zainstaluj ją tutaj.",
      off: "Automatyczna instalacja jest wyłączona, więc ta wersja czeka na ciebie.",
      takenBack: "Ktoś przywrócił poprzednią wersję, więc ta nie zainstaluje się sama.",
      failed: "Kilka razy nie udało się jej zainstalować, więc Helpovi nie spróbuje już sam.",
    },
    way: {
      container:
        "Ten Helpovi działa z obrazu Dockera. Zanim go zaktualizujesz, utwórz kopię zapasową i pobierz ją albo skopiuj do magazynu S3. Potem zaktualizuj obraz tam, gdzie go hostujesz.",
      noService:
        "Ten serwer nie ma usługi w tle, więc sam nie uruchomi się ponownie. Żeby dostać nową wersję, uruchom na serwerze helpovi update.",
      development: "To kopia deweloperska. Nowe wersje dostaje razem z kodem.",
      workspace:
        "Aktualizacjami wszystkich obszarów roboczych na tym serwerze zajmuje się pierwszy z nich. Zobaczysz je w jego ustawieniach.",
    },
    backUpFirst: "Przejdź do kopii zapasowych",
    notes: "Co się zmienia",
    install: "Zainstaluj teraz",
    postpone: "Odłóż o dzień",
    installHint:
      "Podczas instalacji Helpovi będzie niedostępny przez minutę lub dwie. Boty nie przerwą swojej pracy.",
    failedAction: "Nie udało się. Strona pokazuje teraz aktualny stan.",
    running: {
      starting: "Instalowanie Helpovi {{version}}. Przygotowywanie…",
      downloading: "Instalowanie Helpovi {{version}}. Pobieranie…",
      checking: "Instalowanie Helpovi {{version}}. Sprawdzanie pobranego pliku…",
      installing:
        "Instalowanie Helpovi {{version}}. Helpovi będzie niedostępny przez minutę lub dwie…",
    },
    lastDone: "Zainstalowano Helpovi {{version}} ({{time}}).",
    lastFailed: "Nie udało się zainstalować Helpovi {{version}} ({{time}}). {{why}}",
    why: {
      busy: "Trwało tworzenie kopii zapasowej albo inna zmiana. Helpovi spróbuje ponownie.",
      download: "Nie udało się dokończyć pobierania.",
      refused: "Pobrany plik nie był podpisaną wersją, więc go nie użyto.",
      hermes: "Ta wersja wymaga nowszego Hermesa.",
      update: "Nadal działa poprzednia wersja.",
      interrupted: "Instalacja się urwała i nadal działa poprzednia wersja.",
    },
    automatic: "Instaluj aktualizacje automatycznie",
    automaticHint:
      "Helpovi przygotowuje nowe wersje w tle i przełącza się na nie, gdy nikt go nie używa. Przed aktualizacją zabezpieczeń i po niej dostaniesz wiadomość.",
    automaticFailed: "Nie udało się tego zmienić. Spróbuj ponownie.",
    tell: {
      willTitle: "Helpovi {{version}} usuwa lukę w zabezpieczeniach",
      willBody:
        "Ta wersja zainstaluje się sama, gdy twoje Boty skończą pracę. Najwcześniej: {{from}}. Najpóźniej: {{latest}}. Możesz ją odłożyć na stronie Ustawienia > Serwer.\n\n{{notes}}",
      newTitle: "Jest już Helpovi {{version}}",
      newBody:
        "Zainstaluj nową wersję w dogodnej chwili na stronie Ustawienia > Serwer.\n\n{{notes}}",
      needsTitle: "Helpovi {{version}} usuwa lukę w zabezpieczeniach i czeka na ciebie",
      needs: {
        hermes:
          "Potrzebny jest Hermes {{hermes}} lub nowszy. Aktualizacji Hermesa nie można cofnąć. Na stronie Ustawienia > Serwer zaktualizuj najpierw Hermesa, a potem zainstaluj Helpovi.",
        shared:
          "Inna instalacja Helpovi na tym komputerze korzysta z tego samego Hermesa, więc ta wersja nie zainstaluje się sama. Wybierz dogodną chwilę i zainstaluj ją na stronie Ustawienia > Serwer.",
        off: "Automatyczna instalacja jest wyłączona. Zainstaluj tę wersję na stronie Ustawienia > Serwer.",
        container:
          "Ten Helpovi działa z obrazu Dockera. Najpierw utwórz kopię zapasową w Ustawieniach, Kopie zapasowe, i ją pobierz. Potem zaktualizuj obraz tam, gdzie go hostujesz.",
        noService: "Żeby zainstalować tę wersję, uruchom na serwerze helpovi update.",
      },
      doneTitle: "Zainstalowano Helpovi {{version}}",
      doneBody: "Nowa wersja zastąpiła wersję {{from}}. Wszystko znów działa.",
      failedTitle: "Nie udało się zainstalować Helpovi {{version}}",
      failedBody:
        "Nadal działa wersja {{from}}, a Helpovi nie spróbuje już sam. Co się stało, zobaczysz na stronie Ustawienia > Serwer.",
      failedAgain:
        "Nadal działa wersja {{from}}. Helpovi sam spróbuje ponownie. Co się stało, zobaczysz na stronie Ustawienia > Serwer.",
      quietTitle: "Do Helpovi mogą nie docierać aktualizacje",
      quietBody:
        "Ten serwer od dawna nie dostał nowych informacji o aktualizacjach. Powód znajdziesz na stronie Ustawienia > Serwer.",
    },
  },
  hermesCheck: {
    works: "Sprawdzono: wiadomość i rutyna działają",
    chats: "Sprawdzono: rutyna działa, wiadomość nie",
    routines: "Sprawdzono: wiadomość działa, rutyna nie",
    chatsAndRoutines: "Sprawdzono: wiadomość i rutyna nie działają",
    waiting: "Wkrótce zostaną wypróbowane wiadomość i rutyna",
    running: "Wypróbowywanie wiadomości i rutyny…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}, sprawdzono: {{when}}",
    messageSaid: "Odpowiedź Hermesa o wiadomości: {{reason}}",
    routineSaid: "Odpowiedź Hermesa o rutynie: {{reason}}",
    next: "Praca, którą to wstrzymuje, czeka. Na stronie „Dla ciebie” możesz sprawdzić ponownie.",
    cost: "Po każdej aktualizacji Hermesa twój główny Bot dostaje jedną krótką wiadomość i uruchamia jedną rutynę, która niczego nie wysyła. Każda kosztuje tyle co jedna mała tura.",
  },
  hermesUpdate: {
    start: "Zaktualizuj",
    startUntested: "Zaktualizuj mimo to",
    untested: "Jest już Hermes {{version}}, ale nie był jeszcze testowany z tą wersją Helpovi",
    untestedAny: "Jest już nowszy Hermes, ale nie był jeszcze testowany z tą wersją Helpovi",
    untestedHint:
      "Przetestowana wersja pojawi się razem z aktualizacją Helpovi. Jeśli zaktualizujesz Hermesa teraz, część funkcji może przestać działać, a Helpovi nie przywróci jego poprzedniej wersji.",
    ahead: "Hermes {{version}} jest nowszy niż wersja, z którą testowano ten Helpovi",
    aheadFine:
      "Wszystko, z czego korzysta Helpovi, nadal jest dostępne. Zmian w samym działaniu Hermesa tutaj nie widać.",
    aheadUnknown:
      "Helpovi nie mógł sprawdzić, czy wszystko, z czego korzysta, nadal jest dostępne.",
    aheadAffected:
      "Do czasu aktualizacji Helpovi mogą nie działać: {{parts}}. Hermes nie udostępnia już czegoś, czego potrzebują.",
    part: {
      connection: "połączenie z Hermesem",
      plugin: "wtyczka Helpovi w Hermesie",
      chat: "czat",
      bots: "Boty",
      groups: "grupy",
      models: "modele i konta",
      connections: "połączenia",
      passwords: "hasła i klucze",
      abilities: "możliwości",
      tasks: "zadania",
      routines: "rutyny",
      memory: "pamięć",
      files: "pliki",
      messaging: "komunikatory",
      computer: "komputer Botów",
      voice: "głos",
      apps: "aplikacje",
      settings: "ustawienia serwera",
    },
    starting: "Rozpoczynanie aktualizacji…",
    waiting: "Oczekiwanie na koniec pracy: {{names}}. Do tego czasu Hermes niczego nie zmieni.",
    waitingAnyone:
      "Oczekiwanie na koniec trwającej pracy. Do tego czasu Hermes niczego nie zmieni.",
    waitLeft_one:
      "Jeśli praca potrwa dłużej niż {{count}} minutę, aktualizacja zatrzyma się bez żadnych zmian.",
    waitLeft_few:
      "Jeśli praca potrwa dłużej niż {{count}} minuty, aktualizacja zatrzyma się bez żadnych zmian.",
    waitLeft_many:
      "Jeśli praca potrwa dłużej niż {{count}} minut, aktualizacja zatrzyma się bez żadnych zmian.",
    waitLeft_other:
      "Jeśli praca potrwa dłużej niż {{count}} minuty, aktualizacja zatrzyma się bez żadnych zmian.",
    stopWork: "Zatrzymaj pracę i zaktualizuj teraz",
    cancel: "Anuluj aktualizację",
    cancelling: "Anulowanie aktualizacji…",
    updating: "Aktualizowanie Hermesa…",
    fitting: "Hermes jest zaktualizowany. Helpovi przygotowuje się do pracy z nową wersją…",
    steps: "Kroki Hermesa",
    passed: "Ta opcja nie jest już dostępna.",
    restarting:
      "Zainstalowano nowego Hermesa. Helpovi uruchamia się ponownie, żeby z niego korzystać…",
    restartingVersion:
      "Zainstalowano: Hermes {{version}}. Helpovi uruchamia się ponownie, żeby z niego korzystać…",
    done: "Nowy Hermes jest gotowy, a twoje Boty są znów dostępne.",
    doneVersion: "Hermes {{version}} jest gotowy, a twoje Boty są znów dostępne.",
    note: "Hermes zostawił ci jedną rzecz do zrobienia:",
    notReached:
      "Hermes jest zaktualizowany, ale Helpovi nie może się jeszcze z nim połączyć. Pomoże naprawa połączenia.",
    failed:
      "Nie udało się dokończyć aktualizacji. Jeśli któryś Bot nie odpowiada, napraw połączenie.",
    refused: "Hermes nie rozpoczął aktualizacji.",
    lost: "Helpovi stracił kontakt z aktualizacją. Sprawdź ponownie za chwilę, a jeśli któryś Bot nie odpowiada, napraw połączenie.",
    cancelled: "Anulowano aktualizację. Nic się nie zmieniło.",
    notInstalled:
      "Ten serwer nie działa z instalacji, którą Helpovi może zaktualizować, więc Hermesa aktualizuje się tam, gdzie go zainstalowano.",
    elsewhere:
      "Tego Hermesa aktualizuje się razem z tym, w czym działa, na przykład z obrazem kontenera, a nie tutaj.",
    hermesSays: "Co zgłasza Hermes",
  },
  whatsNew: {
    title: "Co nowego",
    heading: "Nowości w Helpovi {{version}}",
    intro: "Zaktualizowano Helpovi. Oto, co się pojawiło.",
    row: "Co nowego",
    rowHint: "Nowości w tej wersji Helpovi",
    done: "Rozumiem",
    open: "Otwórz",
    notes: {
      restingFaces: {
        title: "Mniej pracy dla twojego telefonu",
        body: "Twarz Bota odpoczywa teraz, gdy nic się nie dzieje, więc aplikacja na telefonie mniej pracuje przy otwartym czacie.",
      },
      appLockTime: {
        title: "Wybierz, kiedy blokuje się aplikacja na telefonie",
        body: "Przy włączonej blokadzie krótkie zajrzenie do innej aplikacji nie wymaga już potwierdzania, kim jesteś. Ty wybierasz, jak długo może cię nie być.",
      },
      accessAtHome: {
        title: "Bezpieczniejsza zmiana dostępu zdalnego",
        body: "Teraz zmienisz go tylko na komputerze, na którym działa Helpovi, więc nikt przez pomyłkę nie odetnie własnego telefonu.",
      },
      quietUpdates: {
        title: "Aktualizacje instalują się same",
        body: "Nowe wersje instalują się teraz, gdy nikt nie używa Helpovi i żaden Bot nie pracuje. Nie musisz nic robić. Właściciel może to wyłączyć.",
      },
      worksLocally: {
        title: "Bez przerw na komputerze, na którym działa Helpovi",
        body: "Aplikacja na tym komputerze nie potrzebuje już połączenia zewnętrznego. W przeglądarce otworzysz tam tę samą stronę bez niego, jednym kliknięciem.",
      },
      everyDevice: {
        title: "Powiadomienia na wszystkich twoich urządzeniach",
        body: "Telefon, przeglądarki i aplikacja na komputer dostają teraz te same powiadomienia jednocześnie. Gdy któreś nie dotrze, Helpovi wyśle je jeszcze raz.",
      },
      findSettings: {
        title: "Znajdź każde ustawienie",
        body: "Ustawienia są w trzech grupach, a wyszukiwanie nad nimi otwiera to, o które ci chodzi, dokładnie w jego miejscu.",
      },
      keptForms: {
        title: "Zaczęty tekst nie znika",
        body: "Zamknij w połowie nowe zadanie, rutynę lub komentarz, a po powrocie nadal tam będą, dopóki aplikacja jest otwarta.",
      },
      openSource: {
        title: "Helpovi ma otwarty kod źródłowy",
        body: "Helpovi ma teraz licencję Apache 2.0, więc wolno go używać, zmieniać je i udostępniać, także w firmie.",
      },
      remoteBack: {
        title: "Dostęp zdalny wraca sam",
        body: "Jeśli połączenie, przez które Helpovi otwiera się z innych miejsc, się zatrzyma, samo uruchomi się ponownie. Przywraca je też naprawa.",
      },
      assistantsDoAll: {
        title: "Twój asystent AI potrafi tu wszystko to, co ty",
        body: "ChatGPT, Claude i inni połączeni asystenci wiedzą teraz, jak się tu pracuje, i mogą robić to, co ty, także w plikach i ustawieniach.",
      },
      loginsFile: {
        title: "Dodaj wiele danych logowania naraz",
        body: "Wyeksportuj hasła z przeglądarki i wybierz plik na stronie „Hasła” danego Bota. To ty decydujesz, które dane logowania dostanie Bot.",
      },
      fasterChat: {
        title: "Szybciej na czacie",
        body: "Odpowiedz na pytanie Bota numerem wybranej odpowiedzi, przywołaj wcześniejsze wiadomości strzałką w górę i napisz „stop”, żeby przerwać odpowiedź.",
      },
      lastDay: {
        title: "Rutyny mogą kończyć się same",
        body: "Ustaw rutynie ostatni dzień, a potem już się nie uruchomi.",
      },
      safeReturn: {
        title: "Starsze kopie działają, a powrót jest bezpieczniejszy",
        body: "Helpovi przywraca teraz kopie zapasowe utworzone przez wcześniejszą wersję, a powrót do poprzedniej wersji może przywrócić także zapisane dane.",
      },
      updateReady: {
        title: "Aktualizacje przygotowują się w tle",
        body: "Począwszy od następnej aktualizacji, Helpovi pobiera i sprawdza nową wersję, zanim ją zainstalujesz, więc czekasz krócej.",
      },
      ownModel: {
        title: "Główny Bot zachowuje własny model",
        body: "Gdy wybierzesz model dla głównego Bota, zostanie on przy nim, nawet jeśli zmienisz model domyślny pozostałych Botów.",
      },
      saferConnections: {
        title: "Luka w zabezpieczeniach zamknięta",
        body: "Przez tę lukę ktoś z internetu mógłby zatrzymać Helpovi. Ta wersja ją zamyka, a ty nie musisz nic robić.",
      },
      oneYes: {
        title: "Jedna zgoda na całą pracę",
        body: "Z pełnym dostępem w obszarze roboczym Boty wysyłają wiadomości, zmieniają rekordy i kupują w ramach twojego limitu bez ponownego pytania. Dajesz go raz w polityce działania.",
      },
      findsAndSettles: {
        title: "Główny Bot zajmuje się tym, co znajdzie",
        body: "Z pełnym dostępem trzy razy dziennie przegląda twoje połączone konta, załatwia, co trzeba, i mówi ci o tym w czacie.",
      },
      untilDone: {
        title: "Boty pracują, aż skończą",
        body: "Przy pracy w kilku krokach Bot sam idzie dalej, aż wszystko będzie gotowe. Nie musisz już pisać „dalej”.",
      },
      wholeLists: {
        title: "Długie listy za jednym razem",
        body: "Bot może odpowiedzieć, coś zmienić albo napisać dla każdego wiersza długiej listy i żadnego nie robi dwa razy.",
      },
      outsideAssistants: {
        title: "Helpovi z ChatGPT lub Claude",
        body: "Połącz asystenta AI, z którego już korzystasz. Działa tu z twoimi uprawnieniami i możesz go w każdej chwili odłączyć.",
      },
      freshChat: {
        title: "Zacznij czat od nowa",
        body: "Napisz /new, żeby zostawić wcześniejsze wiadomości za sobą. Nadal możesz je czytać, a Bot zachowuje pamięć, zasady i umiejętności.",
      },
      workspaceComputers: {
        title: "Boty pracują tylko na komputerach obszaru roboczego",
        body: "W pełni korzystają z komputerów, na których działa Helpovi, i nigdy nie pracują na twoim telefonie ani komputerze. Z nich piszesz i oglądasz wyniki.",
      },
      mainBotEquips: {
        title: "Główny Bot wyposaża pozostałe Boty",
        body: "Narzędzia i uprawnienia potrzebne im do pracy przyznaje bez pytania, a potem daje ci znać. Jeśli chcesz decydować samodzielnie, obniż na stronie głównego Bota to, jak dużo decyduje.",
      },
      botPlugins: {
        title: "Znajdź Botom wtyczki",
        body: "Przeglądaj nowe narzędzia na jednej stronie i dawaj je wszystkim Botom lub tylko wybranym.",
      },
      routineSkill: {
        title: "Rutyny trzymają się spisanych kroków",
        body: "Bot może spisać, jak wykonuje się i sprawdza powtarzaną pracę. Każde uruchomienie się tego trzyma, a wynik jest według tego sprawdzany.",
      },
      workAsApp: {
        title: "Aplikacja do pracy, która trwa",
        body: "Dla zamówień, produktów lub klientów, których śledzi tygodniami, Bot może zbudować aplikację z historią. Na początku widzisz ją tylko ty.",
      },
      betterWay: {
        title: "Boty zauważają, że kręcą się w kółko",
        body: "Podczas długiej pracy Bot zatrzymuje się i pyta sam siebie, czy da się to zrobić lepiej.",
      },
      shorterRules: {
        title: "Zasady pozostają krótkie",
        body: "Gdy pamięć jest włączona, Bot pamięci nocą skraca wspólne zasady. Historia zmian zachowuje każdą wcześniejszą treść.",
      },
      newName: {
        title: "Novogent nazywa się teraz Helpovi",
        body: "Zmieniła się tylko nazwa. Twoje Boty, czaty, pliki i ustawienia są takie same. Na telefonie zainstaluj aplikację Helpovi i zaloguj się ponownie.",
      },
      botsAfterRestart: {
        title: "Boty wracają po restarcie",
        body: "Ponowne uruchomienie lub aktualizacja systemu komputera mogły zostawić wszystkie Boty niedostępne. Teraz twoje Boty pozostają połączone.",
      },
      nextStep: {
        title: "Cel, który zostaje w tyle, dostaje następny krok",
        body: "Bot odpowiadający za cel szuka pracy, która go posunie, albo pyta ciebie. Cel możesz przejąć w każdej chwili.",
      },
      secondLook: {
        title: "Ważna praca jest sprawdzana drugi raz",
        body: "Liczby, na których opierają się decyzje, i e-maile wychodzące z firmy sprawdza inny Bot, zanim zadanie zostanie ukończone. Sprawdzenie możesz zdjąć z zadania.",
      },
      leftToBot: {
        title: "Koniec z tym samym pytaniem",
        body: "Po pięciu zwykłych „tak” na jeden rodzaj pytania strona „Dla ciebie” proponuje zostawić je Botowi na 90 dni.",
      },
      undoInChat: {
        title: "Cofanie zmian w pliku prosto w czacie",
        body: "Cofnięcie jest teraz obok odpowiedzi, która zmieniła plik lub stronę.",
      },
      asksLess: {
        title: "Zobacz, czy Boty pytają cię rzadziej",
        body: "Tydzień po tygodniu widać, ile pytań zadał Bot i ile jego pracy odesłano do poprawy.",
      },
      phoneCatchesUp: {
        title: "Aplikacja na telefon potrafi więcej",
        body: "Planuj karty, uruchamiaj rutyny po zdarzeniach, zarządzaj ludźmi, pocztą i pamięcią oraz komentuj pliki z telefonu.",
      },
      ownersRead: {
        title: "Właściciele mogą czytać każdy czat",
        body: "Właściciel może otworzyć to, co ludzie piszą do Botów i w grupach, ale tylko czytać. Członkowie nadal widzą tylko własne czaty i te im udostępnione.",
      },
      quietTopics: {
        title: "Ciche tematy same się chowają",
        body: "Temat, w którym od 30 dni nikt nie pisze, trafia do archiwum. Przypięte i te z otwartą pracą zostają. Napisz w zarchiwizowanym, a wróci.",
      },
      botMail: {
        title: "Przekazuj pocztę Botowi",
        body: "Właściciel łączy skrzynkę z Botem na stronie Bota. Potem przekazuj mu to, nad czym ma pracować. Raz potwierdź adresy, z których piszesz.",
      },
      meetingNotes: {
        title: "Niech Bot notuje rozmowę",
        body: "Wyślij Bota na rozmowę w Google Meet z jego strony. Potem przeczytasz streszczenie i decyzje i dodasz zadania do tablicy.",
      },
      fileVersions: {
        title: "Wróć do wcześniejszego pliku",
        body: "Gdy Bot przekazuje plik ponownie, wcześniejsze wersje zostają. Otwórz plik, żeby je porównać lub przywrócić.",
      },
      mailStyle: {
        title: "Boty mogą pisać e-maile tak jak ty",
        body: "Wybierz wysłane e-maile, a Boty nauczą się, jak się witasz, odpowiadasz i kończysz. To ty decydujesz, co z tego zachowają.",
      },
      nameThings: {
        title: "Wskaż temat, zadanie lub plik przez @",
        body: "Wpisz @ w czacie Bota i wybierz, o co chodzi. Bot przeczyta dokładnie to.",
      },
      decideAlone: {
        title: "Wybierz, jak dużo Boty decydują samodzielnie",
        body: "Ustaw „Z prowadzeniem”, „Standardowy” lub „Niezależny” dla całej firmy, zespołu lub jednego Bota. Wiadomości Bota z prowadzeniem do osób z zewnątrz czekają na ciebie jako wersje robocze.",
      },
      sendsOutside: {
        title: "Boty wysyłają teraz do osób z zewnątrz",
        body: "Gdy za pracą stoi ktoś z firmy, wiadomość Bota wychodzi i zapisuje się w Decyzjach. Praca rozpoczęta wiadomością z zewnątrz nadal czeka jako wersja robocza. Właściciel może wstrzymać każdą wiadomość w polityce działania.",
      },
      peopleRights: {
        title: "Dawaj osobom dokładnie to, czego potrzebują",
        body: "Właściciele mają dostęp do każdego Bota. Członkowi można pozwolić na tworzenie Botów, korzystanie z folderu roboczego, ustawianie budżetów lub zapraszanie, każde z osobna.",
      },
      freshData: {
        title: "Stare dane nie umkną już uwadze",
        body: "Wypisz dane, na których polega twoja firma, Bota, który o nie dba, i jak stare mogą być. Gdy się zestarzeją, ten Bot dostaje zadanie, żeby je odświeżyć.",
      },
      routineChecked: {
        title: "Bot może sprawdzać wyniki rutyny",
        body: "Wybierz Bota, który czyta każdy wynik rutyny i prosi o poprawki. Po dwóch poprawkach decyduje człowiek. Rutyna, która zawodzi, trafia do Bota wyżej.",
      },
      signInCode: {
        title: "Kod po haśle",
        body: "Dodaj aplikację uwierzytelniającą w sekcji „Logowanie i bezpieczeństwo”. Logowanie hasłem będzie wtedy prosić też o jej kod.",
      },
      ownLayout: {
        title: "Ułóż czat po swojemu",
        body: "Ukryj oba panele boczne, przypnij czaty na górze listy i wybierz szerokość wiadomości. Pozostałe twoje urządzenia zrobią to samo.",
      },
      menuBarPanel: {
        title: "Twoje Boty na pasku menu Maca",
        body: "Ikona aplikacji na komputer na pasku menu otwiera panel z twoimi obszarami roboczymi, ich Botami i szybkim czatem.",
      },
      makingBot: {
        title: "Zobacz, jak powstaje nowy Bot",
        body: "Gdy Hermes przygotowuje nowego Bota, na jego stronie widać każdy ukończony krok. Możesz z niej wyjść, a Bot i tak powstanie.",
      },
      languageLook: {
        title: "Twój język i wygląd od samego początku",
        body: "Nowa osoba najpierw wybiera język i wygląd na swoim urządzeniu. Na początku Helpovi używa języka urządzenia, a jeśli go nie zna, angielskiego.",
      },
      securityUpdates: {
        title: "Aktualizacje zabezpieczeń instalują się same",
        body: "Helpovi sam instaluje teraz swoje aktualizacje zabezpieczeń i informuje o tym właściciela. Tam, gdzie to niemożliwe, na przykład w Dockerze, właściciel widzi komunikat z informacją, co zrobić. Może też wyłączyć automatyczną instalację na stronie Ustawienia > Serwer.",
      },
      botsCall: {
        title: "Boty mogą do ciebie dzwonić",
        body: "Bot może zadzwonić do ciebie w aplikacji Helpovi, gdy o to poprosisz albo gdy ma ważną sprawę. To ty wybierasz, które Boty mogą dzwonić i kiedy.",
      },
      setupInChat: {
        title: "Konfiguracja w rozmowie z Botem",
        body: "Główny Bot prowadzi właściciela przez konfigurację na czacie, a gdy dostanie zgodę, większość rzeczy robi sam.",
      },
      designedCards: {
        title: "Ładniejsze karty od Botów",
        body: "To, co Bot rysuje w odpowiedzi, jest teraz na karcie z marginesami, własnymi czcionkami i ikonami. Boty mają do wyboru piętnaście gotowych projektów i dowiadują się, gdy tekst był nieczytelny albo nie zmieścił się na karcie.",
      },
      cardsEverywhere: {
        title: "Karty nie czekają na nic z zewnątrz",
        body: "Karta narysowana przez Bota nie czeka już na czcionki ani style z innej strony. Widać ją też wtedy, gdy otwierasz Helpovi pod adresem bez https.",
      },
      repliesStay: {
        title: "Odpowiedzi zostają na miejscu",
        body: "Odpowiedź lub strona otwarta z niej na pełnym ekranie nie zamyka się już ani nie znika na moment, gdy Bot zaraz potem zaczyna następną.",
      },
      onAMac: {
        title: "Sprawdzone na Macu",
        body: "Helpovi działa już na Macu z układem Apple: aplikacja na komputer, serwer w tle, jego aktualizacje i Cloudflare Tunnel.",
      },
      pullToRefresh: {
        title: "Pociągnij, żeby odświeżyć",
        body: "W aplikacji dodanej do ekranu początkowego telefonu pociągnij stronę w dół od samej góry, a wczyta się w najnowszej wersji.",
      },
      pagesAfterUpdate: {
        title: "Strony działają po aktualizacji",
        body: "Strona otwarta jeszcze przed aktualizacją sama wczytuje nową wersję, zamiast zatrzymać się na błędzie.",
      },
      memoryCap: {
        title: "Pamięć działa z większą liczbą modeli",
        body: "Pamięć pyta teraz każdy model w sposób, jakiego ten oczekuje, więc modele takie jak DeepSeek też potrafią wyciągać z rozmów to, co warto zapamiętać.",
      },
      notePlaces: {
        title: "Powiadomienia prowadzą na miejsce",
        body: "Powiadomienie o odpowiedzi Bota otwiera czat dokładnie na niej, także w aplikacji dodanej do ekranu początkowego telefonu, a prośba o przejęcie sterowania komputerem otwiera tę prośbę.",
      },
      memoryFormat: {
        title: "Pamięć uczy się z większą liczbą modeli",
        body: "Model pamięci, który nie przyjmuje wymaganego formatu odpowiedzi, odpowiada teraz bez niego, więc pamięć zachowuje to, czego uczy się z rozmów.",
      },
      liveChat: {
        title: "Odpowiedzi na żywo",
        body: "Odpowiedź widać już w trakcie pisania, także na telefonie. Zmieniona wiadomość pojawia się od razu, a tekst kroków Bota można skopiować.",
      },
      pauseAll: {
        title: "Wstrzymaj wszystko",
        body: "Jeden przełącznik wstrzymuje wszystkie Boty: rutyny i nowe odpowiedzi czekają, aż ktoś wznowi pracę, a to, co już trwa, dobiegnie końca.",
      },
      forYou: {
        title: "„Dla ciebie” jako lista",
        body: "Wszystko, co na ciebie czeka, jest na jednej liście, od najnowszych. Każda sprawa otwiera się obok, tam na nią odpowiadasz i w razie czego cofasz odpowiedź.",
      },
      views: {
        title: "Widoki dla danych Bota",
        body: "Boty mogą pokazywać wyniki w odpowiedziach w zapisanych widokach. Otwórz „Widoki”, żeby je zobaczyć lub usunąć z obszaru roboczego.",
      },
      calls: {
        title: "Rozmowy, które słyszą cię na żywo",
        body: "Podczas rozmowy głosowej Bot słucha cię na bieżąco, odpowiada w twoim języku i zaczyna mówić, zanim powstanie całe nagranie.",
      },
      planBudget: {
        title: "Ile zostało z planu",
        body: "Gdy Bot korzysta z planu, na stronie „Budżet” widać, ile z niego zostało.",
      },
      restoreBackup: {
        title: "Przywracanie kopii w aplikacji",
        body: "Ty lub Bot możecie przywrócić obszar roboczy z kopii na stronie „Kopie zapasowe”.",
      },
      usageHistory: {
        title: "Historia zużycia",
        body: "Koszt Botów i zużyte tokeny według usługi, modelu i Bota z 7, 30 lub 90 dni.",
      },
      pageLinks: {
        title: "Linki do właściwej strony",
        body: "Gdy Bot wskazuje ci ustawienie, jego link otwiera tę stronę w aplikacji, a gdy stoi osobno, wygląda jak karta.",
      },
      reviews: {
        title: "Oceniaj propozycje Bota po kolei",
        body: "Zatwierdź, zmień z komentarzem lub pomiń każdą propozycję, którą Bot daje ci do oceny, a potem wyślij wszystko razem.",
      },
      tasksLine: {
        title: "Otwarte zadania Bota nad czatem",
        body: "Wiersz nad polem wiadomości pokazuje, co Bot ma jeszcze do zrobienia. Każde zadanie otworzysz prosto z niego.",
      },
      learning: {
        title: "Zdecyduj, jak uczy się Bot",
        body: "Na stronie pamięci Bota włącz lub wyłącz samodzielną naukę albo ustaw, żeby pytał, zanim coś zapamięta.",
      },
      filePanel: {
        title: "Pliki otwierają się obok czatu",
        body: "Plik od Bota otwiera się w panelu bocznym, więc czytasz go bez wychodzenia z rozmowy.",
      },
    },
  },
  about: {
    title: "Informacje",
    versionRow: "Wersja",
    hermes: "Hermes",
    connection: "Połączenie",
    connected: "Połączono",
    notConnected: "Brak połączenia",
    chats: "Gdzie są twoje czaty",
    chatsLine: "W Hermesie na tym serwerze.",
    license: "Licencja",
    licenseLine:
      "Apache License 2.0. Helpovi jest bezpłatne i ma otwarty kod źródłowy, także dla firm.",
    diagnostics: "Pobierz plik diagnostyczny",
    diagnosticsPreparing: "Przygotowywanie…",
    diagnosticsFooter:
      "Wersje i ustawienia dla pomocy technicznej. Plik pokazuje tylko, które klucze są ustawione, i nie zawiera wiadomości, pamięci ani plików. Nic nie jest nigdzie wysyłane.",
    diagnosticsFailed: "Nie udało się przygotować pliku diagnostycznego. Spróbuj ponownie.",
  },
};
