import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "Adres e-mail",
  open: "Adres e-mail Bota {{name}}",
  none: "Nie ma jeszcze",
  intro:
    "Przekaż e-mail do Bota {{name}}, napisz nad nim, czego chcesz, a odpowiedź wróci w tym samym wątku, tylko do ciebie. Tę pracę znajdziesz też tutaj, w aplikacji.",
  loadError: "Nie udało się wczytać adresu e-mail.",
  notSetUp: {
    title: "{{name}} nie ma jeszcze adresu e-mail",
    body: "Właściciel może go skonfigurować, używając skrzynki, którą już masz.",
  },
  address: {
    copy: "Kopiuj adres",
    copied: "Skopiowano",
    contact: "Zapisz jako kontakt",
    looked: "Sprawdzono {{when}}",
    soon: "Skrzynka zostanie sprawdzona w ciągu minuty.",
    behind: "Skrzynka: {{mailbox}}",
  },
  mine: {
    counts: "E-maile wysłane z {{addresses}} zaczynają pracę.",
    none: "Żaden z twoich e-maili jeszcze nie zaczyna pracy. Najpierw potwierdź adres, z którego piszesz.",
    open: "Twoje adresy e-mail",
  },
  trouble: {
    signIn: "Skrzynka nie przyjmuje już hasła. Poczta czeka w niej, dopóki nie wpiszesz nowego.",
    unreachable: "Nie można teraz połączyć się ze skrzynką. Poczta czeka w niej.",
    channel:
      "Ten Bot odpowiada teraz na pocztę jak w komunikatorze. Wyłącz tam e-mail albo usuń ten adres.",
    missing: "Zniknęły dane logowania do skrzynki. Skonfiguruj adres ponownie.",
  },
  setUp: {
    title: "Użyj skrzynki, którą masz",
    change: "Zmień skrzynkę",
    note: "Wybierz skrzynkę, która należy do tego Bota, na przykład nową, założoną dla niego. {{name}} czyta tylko nową pocztę wysłaną na jej adres, a resztę zostawia w spokoju.",
    mailbox: "Skrzynka",
    mailboxHint: "Adres, którym się do niej logujesz",
    invalid: "Wpisz cały adres, na przykład ada@company.com.",
    password: "Hasło do niej",
    passwordHint:
      "Gmail, iCloud, Yahoo i większość usług z dwuetapowym logowaniem wymaga tu hasła aplikacji. Tworzysz je w ustawieniach bezpieczeństwa skrzynki.",
    imap: "Serwer poczty przychodzącej (IMAP)",
    smtp: "Serwer poczty wychodzącej (SMTP)",
    serverHint: "Twoja usługa poczty podaje oba na swoich stronach pomocy.",
    other: "Ludzie piszą na inny adres",
    otherHint:
      "Tylko gdy poczta na ten adres trafia do tej skrzynki, na przykład adres przekierowania z twojej domeny. W innym przypadku zostaw puste.",
    submit: "Skonfiguruj",
    working: "Logowanie do skrzynki. Może to potrwać minutę.",
    done: "{{name}} ma teraz adres e-mail.",
    failed: "Nie udało się skonfigurować. Spróbuj ponownie.",
  },
  refused: {
    signIn: "Skrzynka nie przyjęła tego adresu i hasła.",
    unreachable: "Serwer poczty nie odpowiedział. Sprawdź nazwy obu serwerów.",
    channel:
      "Jakiś Bot już odpowiada w tej skrzynce jak w komunikatorze. Najpierw wyłącz tam e-mail.",
    missing: "Nie udało się zapisać danych logowania. Spróbuj ponownie.",
    receiver:
      "Ta skrzynka nie pokazuje jeszcze, kto naprawdę wysłał e-mail, więc fałszerz mógłby zlecić Botowi pracę. Wyślij do niej co najmniej trzy e-maile z dwóch różnych usług pocztowych i spróbuj ponownie. Jeśli tak zostanie, wybierz skrzynkę innej usługi.",
    taken: "Inny Bot już dostaje tę pocztę. Wybierz inny adres.",
  },
  turnOff: {
    action: "Usuń adres",
    title: "Usunąć adres?",
    body: "{{name}} nie czyta już poczty ani na nią nie odpowiada, a hasło skrzynki zostaje tu usunięte. Skrzynka zachowuje pocztę.",
    confirm: "Usuń",
    done: "Usunięto adres.",
    failed: "Nie udało się usunąć. Spróbuj ponownie.",
  },
  others: {
    title: "Poczta od innych",
    note: "Ta poczta niczego nie uruchomiła i nikt nie dostał odpowiedzi. Jest na liście przez 30 dni.",
    empty: "Nie przyszła żadna inna poczta.",
    loadError: "Nie udało się wczytać pozostałej poczty.",
    noSubject: "Bez tematu",
    reason: {
      unknown: "Nikt tutaj nie potwierdził tego adresu",
      automated: "Wysłane automatycznie, na przykład odpowiedź o nieobecności",
      unproven: "Nie udało się zweryfikować nadawcy",
      rights: "Ta osoba nie może zlecać Botowi pracy",
      large: "Większy niż {{size}} MB",
      many_one: "Ponad {{count}} e-mail od tej osoby w ciągu godziny",
      many_few: "Ponad {{count}} e-maile od tej osoby w ciągu godziny",
      many_many: "Ponad {{count}} e-maili od tej osoby w ciągu godziny",
      many_other: "Ponad {{count}} e-maila od tej osoby w ciągu godziny",
    },
    add: "Dodaj nadawcę",
    addTitle: "Czyj to adres?",
    addNote:
      "{{address}} dostanie e-mail z linkiem. Gdy ta osoba otworzy go tutaj, po zalogowaniu, poczta z tego adresu będzie zaczynać pracę. Ten e-mail nie zostanie obsłużony, więc poproś o ponowne wysłanie.",
    person: "Osoba",
    choose: "Wybierz osobę",
    send: "Wyślij link",
    sent: "Link jest w drodze na {{address}}.",
    delete: "Usuń",
    deleteLabel: "Usuń e-mail „{{subject}}”",
    deleted: "Przeniesiono do kosza skrzynki.",
    onlyHere: "Usunięto z tej listy. Sam e-mail nadal jest w skrzynce.",
    deleteFailed: "Nie udało się usunąć. Spróbuj ponownie.",
  },
  my: {
    title: "Twoje adresy e-mail",
    row: "Poczta, którą wysyłasz do Bota z jednego z nich, zaczyna pracę",
    intro:
      "Bot z adresem e-mail pracuje nad tym, co mu przekazujesz. Uznaje e-mail za twój tylko wtedy, gdy przychodzi z adresu potwierdzonego tutaj. Jego treść zostaje w twoim czacie, a nadawca i temat są przechowywane przez 90 dni, żeby następny e-mail z tego wątku trafił w to samo miejsce.",
    loadError: "Nie udało się wczytać twoich adresów.",
    empty: "Nie masz jeszcze potwierdzonego adresu.",
    confirmed: "Potwierdzony",
    waiting: "Czeka, aż otworzysz link",
    remove: "Usuń",
    removeLabel: "Usuń {{address}}",
    removed: "{{address}} nie zaczyna już pracy.",
    removeFailed: "Nie udało się usunąć. Spróbuj ponownie.",
    label: "Dodaj adres",
    hint: "Dostaniesz e-mail z linkiem, który działa przez dobę.",
    add: "Wyślij link",
    sent: "Link jest w drodze na {{address}}.",
    again: "Wyślij ponownie",
    confirmTitle: "Potwierdź swój adres",
    confirmBody:
      "Poczta z adresu, na który wysłano ten link, będzie zaczynać pracę pod twoim imieniem. Potwierdź tylko, jeśli to ty prosisz o ten link albo właściciel wysłał go dla ciebie.",
    confirm: "Potwierdź",
    done: "Poczta z {{address}} zaczyna teraz pracę.",
    expired:
      "Ten link jest za stary, był już użyty albo wysłano go na konto innej osoby. Poproś o nowy poniżej.",
    confirmFailed: "Nie udało się potwierdzić. Spróbuj ponownie.",
  },
  link: {
    noMailbox:
      "Żaden Bot, do którego możesz pisać, nie ma jeszcze adresu e-mail, więc nie ma czym wysłać linku.",
    tooMany: "Na razie to za dużo adresów lub linków. Spróbuj za godzinę albo usuń któryś.",
    taken: "Ten adres jest już potwierdzony dla jakiegoś konta.",
    unsent: "Nie udało się wysłać e-maila. Sprawdź adres i spróbuj ponownie.",
    failed: "Nie udało się wysłać linku. Spróbuj ponownie.",
  },
  notice: {
    list: "Poczta w twoim imieniu",
    title: {
      unproven: "Przyszedł e-mail w twoim imieniu i nie udało się go zweryfikować",
      unknown: "E-mail w twoim imieniu niczego nie uruchomił",
      automated: "Automatyczny e-mail w twoim imieniu niczego nie uruchomił",
      rights: "Nie możesz zlecać Botowi {{name}} pracy e-mailem",
      large: "Twój e-mail był za duży dla Bota {{name}}",
      many: "Od ciebie do Bota {{name}} poszło w ciągu godziny wiele e-maili",
      read: "{{name}} nie może odczytać twojego e-maila",
      work: "{{name}} nie kończy pracy z twojego e-maila",
      unsent: "Odpowiedź Bota {{name}} na twój e-mail mogła nie dotrzeć",
    },
    body: {
      unproven:
        "Nic nie ruszyło i nikt nie dostał odpowiedzi. Jeśli to twój e-mail, wpisz adres Bota {{name}} w polu „Do” i wyślij ponownie. Jeśli już tam był, twoja usługa poczty nie dała dowodu, że to ty, więc napisz z innego swojego adresu. Jeśli to nie twój e-mail, ktoś użył twojego adresu.",
      unknown: "Wyślij go ponownie z potwierdzonego adresu.",
      automated:
        "Nie trzeba nic robić, chyba że to twój własny e-mail. Wtedy wyślij go ponownie jako nową wiadomość.",
      rights: "Poproś właściciela o prawo do zlecania temu Botowi pracy i wyślij ponownie.",
      large:
        "Przyjmowana jest poczta do {{size}} MB. Wyślij ją z mniejszymi plikami albo dodaj je w czacie.",
      many_one:
        "Ten e-mail przekroczył limit {{count}} na godzinę i nie został obsłużony. Wyślij go później.",
      many_few:
        "Ten e-mail przekroczył limit {{count}} na godzinę i nie został obsłużony. Wyślij go później.",
      many_many:
        "Ten e-mail przekroczył limit {{count}} na godzinę i nie został obsłużony. Wyślij go później.",
      many_other:
        "Ten e-mail przekroczył limit {{count}} na godzinę i nie został obsłużony. Wyślij go później.",
      read: "Nie ma go już w skrzynce albo nie udało się ponownie zweryfikować nadawcy. Wyślij go jeszcze raz.",
      work: "Otwórz czat, żeby zobaczyć, dokąd doszła praca, albo wyślij e-mail ponownie.",
      unsent: "Nie wysłano jej drugi raz. Możesz ją przeczytać w czacie.",
    },
    line: "„{{subject}}” na {{address}}, {{when}}",
    seen: "Gotowe",
    seenFailed: "Nie udało się tego odłożyć. Spróbuj ponownie.",
  },
  chat: {
    line: "E-mail, nadawca: {{name}}: {{subject}}",
    noSubject: "E-mail, nadawca: {{name}}",
    files: "Razem z nim: {{files}}",
  },
  letter: {
    answer: "{{name}} odpowiada na to w Novogent. Cała rozmowa: {{url}}",
    confirmSubject: "Potwierdź swój adres e-mail w Novogent",
    confirm:
      "Dzień dobry,\n\njeśli potwierdzisz {{address}}, możesz przekazywać z niego pocztę do Bota {{name}} i tu dostawać odpowiedź.\n\nOtwórz ten link po zalogowaniu na swoje konto Novogent. Działa przez dobę:\n{{url}}\n\nJeśli nie wiesz, o co chodzi, nie rób nic.",
  },
};
